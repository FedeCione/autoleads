import { describe, expect, it, vi } from 'vitest';
import { MODEL_CHAIN, completeJson, type CreateCompletion } from './llm';

const messages = [{ role: 'user' as const, content: 'hola' }];
const parse = (raw: string) => (raw.startsWith('{') ? raw : null);

function reply(content: string | null) {
  return { choices: [{ message: { content } }] };
}

describe('completeJson', () => {
  it('returns the first model answer without calling the others', async () => {
    const create = vi.fn<CreateCompletion>().mockResolvedValue(reply('{"a":1}'));

    expect(await completeJson({ create, messages, temperature: 0, parse })).toBe('{"a":1}');
    expect(create).toHaveBeenCalledTimes(1);
    expect(create.mock.calls[0][0].model).toBe(MODEL_CHAIN[0]);
  });

  it('moves on when a model was retired by the provider', async () => {
    const create = vi
      .fn<CreateCompletion>()
      .mockRejectedValueOnce(new Error('404 model_decommissioned'))
      .mockResolvedValueOnce(reply('{"ok":true}'));

    expect(await completeJson({ create, messages, temperature: 0, parse })).toBe('{"ok":true}');
    expect(create.mock.calls.map(([body]) => body.model)).toEqual(MODEL_CHAIN.slice(0, 2));
  });

  it('moves on when the answer is empty or does not parse', async () => {
    const create = vi
      .fn<CreateCompletion>()
      .mockResolvedValueOnce(reply(null))
      .mockResolvedValueOnce(reply('not json'))
      .mockResolvedValueOnce(reply('{"third":true}'));

    expect(await completeJson({ create, messages, temperature: 0, parse })).toBe('{"third":true}');
  });

  it('returns null when every model fails', async () => {
    const create = vi.fn<CreateCompletion>().mockRejectedValue(new Error('429'));

    expect(await completeJson({ create, messages, temperature: 0, parse })).toBeNull();
    expect(create).toHaveBeenCalledTimes(MODEL_CHAIN.length);
  });

  it('only sends reasoning options to the models that accept them', async () => {
    const create = vi.fn<CreateCompletion>().mockRejectedValue(new Error('500'));
    await completeJson({ create, messages, temperature: 0, parse });

    for (const [body] of create.mock.calls) {
      expect('reasoning_effort' in body).toBe(body.model.startsWith('openai/gpt-oss'));
    }
  });
});
