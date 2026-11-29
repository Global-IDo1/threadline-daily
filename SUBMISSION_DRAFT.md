# Devpost submission — Threadline: Rebuild the Thread

## Tagline
A daily Reddit-native game where you reconnect a conversation—and then see how the subreddit read it.

## Inspiration
Reddit conversations are not flat comment streams. Context lives in the reply tree: who answered whom, which detail they picked up, and how one branch of a discussion unfolded. Threadline turns that structure into a short daily deduction game and makes the community's different interpretations part of the reveal.

## What it does
Threadline rotates through 30 original, hand-authored mini-scenarios. Each daily puzzle contains three parent comments and three replies detached from their original places. Players reconnect each reply to the parent it logically answers. The game explains every connection, measures time on the server, and records one accuracy-first result per Reddit user per UTC day on that subreddit's leaderboard.

In the community-signal upgrade, each successful ranked attempt also contributes one anonymous choice for each reply. Threadline aggregates those choices per subreddit and day. Once three distinct ranked players have completed the puzzle, the game reveals the community read: the distribution of parent choices for every reply. The aggregate is not shown before a player submits their own attempt, and voter usernames are never included in the breakdown.

## How we built it
Threadline is built with Reddit Devvit Web, React, TypeScript, Vite and a Hono server. The client is a touch-first interactive post. The server selects a deterministic UTC daily puzzle, validates answer mappings, and stores daily scores and community counters in Devvit Redis. Redis SET NX enforces one ranked attempt per user per day; atomic hash increments collect anonymous choice totals. The game requires no paid APIs or external services.

## What makes it Reddit-native
The core mechanic is the nested comment structure itself. The post is the game board, the subreddit has its own leaderboard, and the anonymous post-play community read turns separate attempts into a shared conversation about how people interpreted the same thread. Players can then discuss the hardest connection in Reddit comments without spoiling the puzzle for people who have not played.

## Challenges
The central design challenge was making a thread-tree puzzle usable on small touchscreens. Instead of drag-and-drop, each reply offers three accessible tap targets; choosing an occupied parent swaps the assignments. A server-side timer prevents a client from claiming an artificially fast result, while Redis enforces the one-attempt rule. The community aggregate needed to be anonymous, scoped to a subreddit and UTC day, and unavailable until enough independent attempts existed to avoid presenting one person's result as a community signal.

## What's next
A larger authored puzzle bank, difficulty calibration from actual play data, additional accessibility checks, and moderator-reviewed community-created puzzle packs.

> Submission note: This text describes the upgrade candidate. Do not replace the live Devpost description until the upgraded version has passed CI, been uploaded to Devvit, and been verified in the Reddit test post.