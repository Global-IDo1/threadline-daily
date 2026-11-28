# Devpost submission draft — Threadline

## Tagline
A daily puzzle about Reddit's superpower: putting the conversation back together.

## Inspiration
Reddit conversations are not flat comment streams. Context lives in the reply tree: who answered whom, which detail they picked up, and how one branch of a discussion unfolded. Threadline turns that structure into a tiny daily deduction game.

## What it does
Threadline rotates through 30 original, hand-authored mini-scenarios—more than four weeks of daily content before the first repeat. Each puzzle contains three parent comments and three replies detached from their original places. Players reconnect each reply to the parent it logically answers. The game checks the full mapping, explains every connection, measures time on the server, and records one accuracy-first result per Reddit user per UTC day on that subreddit’s leaderboard.

## How we built it
Threadline is built with Reddit Devvit Web, React, TypeScript, Vite and a Hono server. The client is a touch-first interactive post. The server selects a deterministic UTC daily puzzle, validates answer mappings, and stores best daily scores in Devvit Redis. The game does not require paid APIs or external services.

## What makes it Reddit-native
The gameplay uses nested conversation structure as its central mechanic. Players are encouraged to compare their reasoning in the Reddit comment section while avoiding spoilers for people who have not played. Each subreddit installation has its own community leaderboard.

## Challenges
The key design challenge was making a thread-tree puzzle usable on small touchscreens. Instead of drag-and-drop, each reply offers three clear, accessible tap targets; a parent can only be used once. A server-side timer prevents a client from claiming an artificially fast result, while a Redis transaction enforces the one-attempt rule and keeps the leaderboard consistent.

## What's next
More authored daily scenarios, additional thread shapes, and community-created puzzle packs with moderator review.

## Submission checklist
- [ ] App listing URL from developers.reddit.com/apps/...
- [ ] Public Reddit test post URL in a subreddit with fewer than 200 members
- [ ] Public demo video under 60 seconds (optional but recommended)
- [ ] Confirm Devpost account joined the hackathon
- [ ] Complete official developer feedback survey separately if seeking the feedback award
