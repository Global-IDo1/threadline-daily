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
- The official Developer Feedback Survey was submitted and Google Forms confirmed that the response was recorded.
- The original app release installed in the public test subreddit is `threadline-daily@0.0.3`.
- The app has been played successfully in the native Reddit Android app. One owner-account test completed 3/3 connections in 19 seconds. This is a technical smoke test, not evidence of independent adoption.
- The test subreddit was below the hackathon's 200-member maximum when checked. Independent player engagement remains the main competition weakness.

## Current submitted release: 0.0.3

Threadline is an original Reddit-native daily conversation reconstruction game. A daily scenario shows three parent comments and three detached replies; players reconnect each reply to the parent it answers.

Release 0.0.3 provides:
- 30 hand-authored daily scenarios with deterministic UTC rotation.
- Touch-first controls and answer explanations.
- One ranked attempt per signed-in Reddit account per UTC day.
- Server-measured time, accuracy-first scoring, streaks, and a subreddit-local leaderboard.
- Guest play without a ranked result.

The default `main` branch and the Devvit 0.0.3 installation remain unchanged by the experimental upgrade work.

## Competitive upgrade branch

Branch: [`community-upgrade`](https://github.com/Global-IDo1/threadline-daily/tree/community-upgrade)

The new feature is **Community Reconstruction**. After a signed-in player completes their ranked attempt, the game displays anonymous subreddit-wide parent choices for each reply, the average number correct, overall accuracy, and whether the community majority matches the answer key.

Implementation details:
- The existing daily Redis NX attempt claim is the deduplication guard, so one ranked submission contributes at most once per account per UTC day.
- Redis `incrBy` and sorted-set `zIncrBy` update aggregate counts.
- Community totals contain counts and answer-option labels, not usernames.
- The `/api/community` endpoint requires sign-in and a completed attempt; it does not reveal the aggregated answer breakdown before a player submits.
- Guest attempts do not contribute.
- Community keys expire after 35 days and are isolated to the subreddit installation.
- Historical 0.0.3 attempts are not backfilled; aggregates begin with ranked submissions after the upgrade is installed.

The source and documentation are under `source/` on the upgrade branch. The default `main` branch remains the original submitted source snapshot.

## Automated validation of the upgrade source

GitHub Actions run [46247111829](https://github.com/Global-IDo1/threadline-daily/actions/runs/46247111829) completed successfully on Node.js 24.18.0:
- Dependency installation: passed
- Unit tests: passed (9 tests)
- TypeScript project check: passed
- ESLint: passed
- Vite production build: passed

A production build artifact was uploaded by that run. This proves the source builds; it does not prove the upgraded version has been uploaded to Devvit or rendered in a live Reddit post.

## Remaining release gate

The connected Android tablet was offline during the upgrade work, so the Devvit CLI upload and live playtest of the upgraded branch have **not** been completed. The live app must not be described as having Community Reconstruction until a new private Devvit upload has succeeded and the updated post has been tested.

Once the tablet's existing Desktop Commander agent reconnects:
1. Pull the `community-upgrade` branch.
2. Work from the `source/` project directory.
3. Run `npm ci`, `npm run test:unit`, `npm run test:types`, `npm run lint`, and `npm run build`.
4. Run `npx devvit upload` only; do not run `devvit publish` during the event.
5. Install the uploaded version in `r/threadlinepuzzle` and test the updated interactive post. Do not clear or manipulate existing player data to simulate engagement.
6. Capture an actual screen recording of the updated game for the optional sub-60-second Devpost demo video.
7. Update the existing Devpost entry with the true new version details and demo evidence before the submission deadline.

The hackathon does not guarantee a prize. Independent player testing and a clear demonstration remain important; a passing build is not a judging result.
