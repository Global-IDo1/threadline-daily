# Threadline — Daily Thread Reconstruction

**A Reddit-native daily conversation puzzle with a subreddit-wide reconstruction.** Players reconnect three detached replies to their correct parent comments, then compare their reasoning with the anonymous choices made by the rest of the subreddit.

## Current release

- **Devvit version:** `0.0.4`
- **Upload:** private Devvit upload succeeded on 29 November 2026.
- **Installation:** Devvit CLI confirmed `threadline-daily (v0.0.4)` installed in `r/threadlinepuzzle`.
- **Publishing:** not submitted for public app review or public publishing.
- **Demo post:** https://www.reddit.com/r/threadlinepuzzle/comments/1y7mazw/threadline_daily_conversation_puzzle/
- **App listing:** https://developers.reddit.com/apps/threadline-daily
- **Devpost entry:** https://devpost.com/software/threadline-rebuild-the-thread

The 0.0.4 upload and installation are verified. A new visual playthrough of the updated post and independent tester results have not yet been verified. The original 0.0.3 build was previously played successfully in the native Reddit Android app.

## How the daily game works

Thirty original, hand-authored scenarios rotate deterministically by UTC date. Each puzzle contains three parent comments and three replies detached from their original places. Players reconnect each reply to the parent it logically answers, then see the correct thread and explanations.

Signed-in Reddit users get one ranked attempt per subreddit and UTC day. The server validates the full mapping, measures elapsed time, records the result, and updates a subreddit-local accuracy-first leaderboard and daily streak. Guests may play, but their results are not ranked.

## Community Reconstruction — new in 0.0.4

After a signed-in player completes their ranked attempt, the result view shows an anonymous breakdown of how the subreddit reconstructed each reply:

- Parent-choice distribution for each reply, including ties.
- Number of ranked players, average correct connections, and overall accuracy.
- Whether the community majority matched the answer key for each connection.

Each accepted ranked attempt contributes once, guarded by the existing atomic daily attempt claim. The aggregate stores counts and parent-option labels, not usernames. It is scoped to the subreddit installation and expires after 35 days. Guests are excluded. The `/api/community` endpoint requires sign-in and a saved daily attempt, so the aggregate is not exposed before the player finishes.

The first community aggregate starts with ranked submissions made after version 0.0.4 was installed. Earlier 0.0.3 attempts are not backfilled. This is a genuine aggregate of player submissions; no votes, comments, or engagement are fabricated.

## Why it belongs on Reddit

- The central mechanic depends on nested comment context rather than a generic trivia format.
- The subreddit itself becomes part of the score: players see where the community agreed or split.
- Results are spoiler-gated until after a player's own attempt.
- The Reddit comment section remains the natural place to discuss competing interpretations.
- UTC daily rotation, streaks, and shared subreddit results create a repeatable return loop.

## Technology

- Reddit Devvit Web Interactive Posts
- React + TypeScript + Vite
- Hono server routes
- Devvit Redis strings, sorted sets, counters, and atomic daily claims

No paid API, external database, or third-party runtime is required.

## Source layout

The current 0.0.4 source is in [`source/`](source/). See [source/README.md](source/README.md) for setup, data flow, privacy, and playtest instructions. The root-level `threadline-source-0.0.3.zip` is retained as an archive of the earlier submitted release; it is not the current 0.0.4 source.

## Quality checks

The upgrade passed two clean GitHub Actions runs on Node.js 24.18.0. The final run [46247292974](https://github.com/Global-IDo1/threadline-daily/actions/runs/46247292974) passed dependency installation, all 9 unit tests, TypeScript project check, ESLint, and Vite production build.

The tablet build on Node.js 24.17.0 also passed:
- 9/9 unit tests.
- TypeScript project check.
- ESLint with zero errors (two non-blocking React Fast Refresh warnings).
- Vite production build.

Devvit CLI 0.15.6 confirmed the upload and installation. The tablet uses Node.js 24.17.0, below the package's declared Node.js 24.18.0 minimum; clean CI was therefore run on the required 24.18.0 release line.

## Reproduce locally

Use Node.js 24.18.0 or newer.

```bash
cd source
npm ci
npm run test:unit
npm run test:types
npm run lint
npm run build
```

For a private playtest upload:

```bash
npx devvit login
npx devvit upload
npx devvit install <your-test-subreddit> threadline-daily@0.0.4
```

Do not run `devvit publish` as part of the hackathon playtest.

## Data and privacy

The personal daily attempt and leaderboard associate the ranked result with a Reddit username to enforce one attempt per day and display ranking. The community aggregate itself contains anonymous counters only. Data is isolated by subreddit installation. The server stores start timestamps for 24 hours, daily attempts/results and streaks for 90 days, leaderboard keys for 35 days, and Community Reconstruction aggregate keys for 35 days.

## Competition status

The Devpost entry is formally submitted and the developer feedback survey has been recorded. The app link and demo post are the same ones on the submitted entry. The next evidence worth adding is a real sub-60-second screen recording of 0.0.4 inside Reddit and feedback from independent players; the current 0.0.4 visual playthrough has not yet been verified.
