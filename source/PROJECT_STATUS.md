# Threadline — competition and release status

**Competition:** Reddit's Game of the Day Hackathon 2026  
**Devpost project:** https://devpost.com/software/threadline-rebuild-the-thread  
**Demo post:** https://www.reddit.com/r/threadlinepuzzle/comments/1y7mazw/threadline_daily_conversation_puzzle/  
**Devvit app:** https://developers.reddit.com/apps/threadline-daily  
**Repository:** https://github.com/Global-IDo1/threadline-daily

## Submitted entry

- Devpost entry is formally **SUBMITTED** (project ID 1324140).
- Devpost Additional Info is complete (5/5).
- Feedback Award is selected.
- The official Developer Feedback Survey was submitted; Google Forms confirmed the response was recorded.
- The Devpost entry remains the original submitted entry; no second account or duplicate project was created.
- The test subreddit remains `r/threadlinepuzzle`; the app stays a private playtest upload and has not been submitted for public app publishing.
- Independent player engagement is still the main competition weakness.

## Current release: 0.0.4

On 29 November 2026, Devvit CLI 0.15.6 confirmed:
- Authenticated account: `u/Careless_Werewolf148`.
- Private upload automatically assigned version `0.0.4`.
- Five new WebView assets uploaded and upload completed successfully.
- `devvit install threadlinepuzzle threadline-daily@0.0.4` completed successfully.
- `devvit list installs threadlinepuzzle` returned `threadline-daily (v0.0.4)`.

The existing test installation has therefore been upgraded from 0.0.3 to 0.0.4. The Devvit app was not publicly published.

## Game

Threadline is an original Reddit-native daily conversation reconstruction game. A UTC-selected daily scenario has three parent comments and three detached replies; players reconnect each reply to the parent it answers.

Version 0.0.4 includes:
- Thirty hand-authored daily scenarios with deterministic UTC rotation.
- Touch-first controls and answer explanations.
- One ranked attempt per signed-in Reddit account per UTC day.
- Server-measured timing, accuracy-first scoring, streaks and a subreddit-local leaderboard.
- Guest play without a ranked result.
- **Community Reconstruction:** after a signed-in user completes their ranked attempt, the UI reveals anonymous subreddit-wide parent choices per reply, average correct connections, accuracy, and community majority correctness.

## Community data behavior

- The existing daily Redis NX attempt claim is the deduplication guard: one ranked submission contributes at most once per Reddit account per UTC day.
- Redis `incrBy` and sorted-set `zIncrBy` update anonymous aggregate counts.
- Aggregate records contain counts and parent-option labels, not usernames.
- `/api/community` requires sign-in and a completed attempt; the distribution is not exposed before submission.
- Guests do not contribute.
- Community keys expire after 35 days and are isolated to the subreddit installation.
- Historical 0.0.3 attempts are not backfilled. Aggregates begin with ranked submissions made after 0.0.4 was installed.
- No votes, comments, users, or leaderboard scores have been fabricated.

## Validation

GitHub Actions run [46247292974](https://github.com/Global-IDo1/threadline-daily/actions/runs/46247292974) completed successfully on Node.js 24.18.0:
- Dependencies: passed
- Unit tests: 9/9 passed
- TypeScript: passed
- ESLint: passed
- Vite production build: passed

Tablet-side validation in the isolated workspace also passed on Node.js 24.17.0:
- Unit tests: 9/9 passed
- TypeScript: passed
- ESLint: zero errors; two non-blocking Fast Refresh warnings
- Vite production build: passed

The tablet runs Node.js 24.17.0, below the declared 24.18.0 minimum. The release-line CI check was therefore also completed on Node.js 24.18.0. Devvit CLI uploaded 0.0.4 and installed it in `r/threadlinepuzzle`.

## Remaining evidence

The attempted Android screen capture for the updated post returned an error, so a fresh visual playthrough of 0.0.4 has **not** been confirmed. The previous native Reddit playtest on 0.0.3 completed 3/3 in 19 seconds, but that is not a validation of the new Community Reconstruction UI. The owner's 29 November ranked attempt was already used before 0.0.4, so it was not repeated and is not included in new community aggregates.

The remaining high-value evidence is:
1. Open the existing demo post in the native Reddit app and confirm the 0.0.4 UI renders.
2. Let genuine independent players complete the next daily puzzle and verify their anonymous counts appear.
3. Record a real screen capture under 60 seconds and add it to the existing Devpost entry.
4. Update the Devpost description with the verified 0.0.4 Community Reconstruction feature before the deadline.

No prize outcome is known or guaranteed. A working upgraded build does not establish broad player adoption or a judging result.
