# Threadline — community-signal upgrade

## Baseline
- Devpost project: https://devpost.com/software/threadline-rebuild-the-thread
- Current submitted/live test version: 0.0.3.
- Existing demo post and subreddit remain unchanged.
- The original 30-puzzle daily rotation, server-side timer, one ranked attempt per Reddit user per UTC day, result explanations, streak and leaderboard are preserved.

## Upgrade candidate
- Branch: `community-signal-upgrade`.
- Adds an anonymous per-subreddit/per-day distribution of parent choices for each reply.
- Counts are recorded only after the existing atomic one-attempt claim succeeds.
- Guests do not affect the community distribution.
- The aggregate contains counters only, not usernames, and remains hidden until at least three distinct ranked players have completed that day's puzzle.
- Community results are shown only after the current player has submitted their own ranked attempt.
- The daily leaderboard remains separate and accuracy-first.

## Validation and deployment state
- Added unit tests for the three-player privacy threshold, anonymised vote totals, percentages, and deterministic tie ordering.
- Automated CI is configured to run unit tests, TypeScript project checks, lint and a production Vite build on Node.js 24.18.0.
- This is source-only until CI passes and the candidate is uploaded/playtested in Reddit.
- No new Devvit upload, Devpost edit, synthetic vote, or fabricated engagement has been made.
- The authenticated tablet/Termux session is currently offline. Do not change the existing live build until a verified Devvit upload and native Reddit playtest are possible.