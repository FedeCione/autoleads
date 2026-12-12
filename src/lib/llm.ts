import type { ChatCompletionCreateParamsNonStreaming } from 'groq-sdk/resources/chat/completions';

type ChatMessage = { role: 'system' | 'user' | 'assistant'; content: string };

type CompletionBody = Pick<
  ChatCompletionCreateParamsNonStreaming,
  | 'model'
  | 'temperature'
  | 'max_completion_tokens'
  | 'reasoning_effort'
  | 'include_reasoning'
  | 'response_format'
> & { messages: ChatMessage[] };

export type CreateCompletion = (
  body: CompletionBody,
) => PromiseLike<{ choices: { message: { content: string | null } }[] }>;

/**
 * Tried in order. Providers retire models with little notice and the free tier
 * has per-model limits, so one model must never be able to take the demo down.
 */
export const MODEL_CHAIN: string[] = [
  'openai/gpt-oss-120b',
  'qwen/qwen3.8-27b',
  'openai/gpt-oss-20b',
];

// Reasoning tokens count against this budget, so it is larger than the answer.
const MAX_COMPLETION_TOKENS = 1200;

/**
 * Asks each model in turn until one returns content that `parse` accepts.
 * Resolves to `null` when every model fails; each failure is logged.
 */
export async function completeJson<T>({
  create,
  messages,
  temperature,
  parse,
}: {
  create: CreateCompletion;
  messages: ChatMessage[];
  temperature: number;
  parse: (content: string) => T | null;
}): Promise<T | null> {
  for (const model of MODEL_CHAIN) {
    try {
      const completion = await create({
        model,
        messages,
        temperature,
        max_completion_tokens: MAX_COMPLETION_TOKENS,
        response_format: { type: 'json_object' },
        ...(model.startsWith('openai/gpt-oss')
          ? { reasoning_effort: 'low' as const, include_reasoning: false }
          : {}),
      });
      const content = completion.choices[0]?.message.content;
      const result = content ? parse(content) : null;
      if (result !== null) return result;
      console.error(`[llm] ${model} returned unusable content`);
    } catch (err) {
      console.error(`[llm] ${model} failed:`, err instanceof Error ? err.message : err);
    }
  }
  return null;
}
