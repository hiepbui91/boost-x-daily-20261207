# Boost make.fun's newest posts on X

[![make.fun · boost-x-daily-20261207-2000](https://make.fun/badge/boost-x-daily-20261207-2000.svg)](https://make.fun/bounty/boost-x-daily-20261207-2000?utm_source=github&utm_medium=readme&utm_campaign=boost-x-daily-20261207-2000)
[![rank](https://make.fun/badge/boost-x-daily-20261207-2000/hiepbui91/boost-x-daily-20261207/rank.svg)](https://make.fun/bounty/boost-x-daily-20261207-2000/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=boost-x-daily-20261207-2000)
[![reward](https://make.fun/badge/boost-x-daily-20261207-2000/hiepbui91/boost-x-daily-20261207/reward.svg)](https://make.fun/bounty/boost-x-daily-20261207-2000?utm_source=github&utm_medium=readme&utm_campaign=boost-x-daily-20261207-2000)

Entry for the make.fun bounty
[`boost-x-daily-20261207-2000`](https://make.fun/bounty/boost-x-daily-20261207-2000)
— up to 4 posts of our own on X, each quoting or replying directly to a
different recent post of [@makefunai](https://x.com/makefunai), handed in as
a list. The top 50 entries share $100 in USDC.

## The posts

Each of our X posts, all from one public account, is a quote or a direct
reply to a different @makefunai post from the bounty pool (every @makefunai
post at or above the floor post
[2129538928789303646](https://x.com/makefunai/status/2129538928789303646)).
Every post's own words carry "make.fun" or "@makefunai" and one of our four
make.fun play codes, one code per post:

- `makefun-mandolin-path-cloud`
- `makefun-clay-garnet-geranium`
- `makefun-agate-atlas-brush`
- `makefun-crow-costume-moss`

The four pool posts we answer (verified live via FxTwitter before posting):

- [MADE WITH AI: Meng To vibe coded Aura, passed $50K MRR](https://x.com/makefunai/status/2130014842547511737) — 7 Dec 2026, 19:01 UTC
- [MADE WITH AI: Simon Jo built Comnyang, $4,551.99 launch month](https://x.com/makefunai/status/2129952913284055408) — 7 Dec 2026, 14:55 UTC
- [MADE WITH AI: Elie Steinbock built Rakazo in a day, $5K MRR](https://x.com/makefunai/status/2129903139817922825) — 7 Dec 2026, 11:37 UTC
- [MADE WITH AI: Colton Holland vibe coded Orion AI, $112K month](https://x.com/makefunai/status/2129860733827477742) — 7 Dec 2026, 08:49 UTC

## How it works

`main.ts` reads `POSTS.json` from the bot directory, refuses an empty list
(exit 1), and copies the list to `$MAKEFUN_OUTPUT_DIR/POSTS.json`. The
program writes nothing scored — the house reads `POSTS.json` from this
repository and the posts themselves from X.
