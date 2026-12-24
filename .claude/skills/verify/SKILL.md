---
name: verify
description: Check a change to AutoLeads end to end, locally and on its Vercel preview, before merging. Use after changing anything under src/ or the samples, and before merging a PR.
---

# Verify a change

Run from the repo root. Show what each step printed, and say plainly what failed.

## 1. The checks

`pnpm lint && pnpm test && pnpm build` (the build type-checks). CI runs the same on
the PR; both must pass.

## 2. Locally, end to end

1. Start the build in the background on a free port: `pnpm start -p 3100`.
   `GROQ_API_KEY` comes from `.env.local`; without it the API answers `[DEMO MODE]`.
2. Drive it from a separate headless browser (`playwright-cli -s=local open`, never
   Fede's attached Brave):
   - `/` goes to `/es` or `/en`, and both pages show the samples by score.
   - One inquiry in each language comes back with a score, its priority (70+ alta,
     40-69 media, under 40 baja), and a reply in the inquiry's language, with "vos"
     in Spanish and no placeholders.
   - An empty inquiry is refused.

   Each inquiry spends one of the 15 an hour, and Groq's free quota, so send few.
   Exercise what the change touched.
3. Take screenshots at 1280 px and at phone width, and look at them.

## 3. On the preview

Vercel builds a preview of the PR's branch. Its URL is in `gh pr checks` (the Vercel
row). Repeat the parts of step 2 that the change touched. If the preview answers
401 with Vercel's login page, it is protected: tell Fede instead of logging in.

After the merge, check `https://autoleads-six.vercel.app` the same way.

## 4. Clean up

Stop the server (find its PID with `netstat -ano | grep :3100`, then
`taskkill //PID <pid> //T //F`) and run `playwright-cli -s=local close`.
