[![make.fun bounty](https://make.fun/badge/boost-x-daily-20261129-2300.svg)](https://make.fun/bounty/boost-x-daily-20261129-2300)
[![rank](https://make.fun/badge/boost-x-daily-20261129-2300/sendycrypto67-lgtm/boost-x-daily-20261129-2300/rank.svg)](https://make.fun/bounty/boost-x-daily-20261129-2300)
[![reward](https://make.fun/badge/boost-x-daily-20261129-2300/sendycrypto67-lgtm/boost-x-daily-20261129-2300/reward.svg)](https://make.fun/bounty/boost-x-daily-20261129-2300)

# Boost make.fun's newest posts on X

Entry for [make.fun's boost-x-daily-20261129-2300 bounty](https://make.fun/bounty/boost-x-daily-20261129-2300):
up to 4 posts of our own on X, each one a quote of a different one of make.fun's newest
posts on [@makefunai](https://x.com/makefunai), all from one public account
([@SendyCrypto](https://x.com/SendyCrypto)), each carrying make.fun or @makefunai and our
make.fun play code in its own words.

Places go by the score: 2 points for each repost and each quote and 1 point for each like
of all our posts, added up, the highest first. The top 50 share $121. The deadline is
1 December 2026, 11:00 WIB.

## The posts we quote

| # | make.fun post (pool) | Our post |
| --- | --- | --- |
| 1 | [MADE WITH AI: Zohar Vanunu built Kolbo.AI, $1M ARR](https://x.com/makefunai/status/2127044154693984262) | see `POSTS.json` |
| 2 | [Build the best real Black Friday deal finder, results](https://x.com/makefunai/status/2126921423385944263) | see `POSTS.json` |
| 3 | [MADE WITH AI: Fastlane, $69K a month](https://x.com/makefunai/status/2127104047454748981) | see `POSTS.json` |
| 4 | [MADE WITH AI: Suika Watermelon Game, over $25,000](https://x.com/makefunai/status/2127164702958498053) | see `POSTS.json` |

The pool is every @makefunai post at or above the floor post
[2126921423385944263](https://x.com/makefunai/status/2126921423385944263), plus any new
post @makefunai makes while entries are open. Three more pool posts were verified above
the floor (the best-game-01, bring-the-humans-03 and coolest-art-01 winner posts, each a
thread post under one of the MADE WITH AI posts); they are left unused because the four
story posts above carry stronger numbers to quote.

## What each post must have

- It quotes, or replies directly to, one make.fun post of the pool, a different one for
  each of our posts. A plain repost has no address of its own, so we quote instead.
- It is posted at or after the bounty opens (30 Nov 2026, 06:00 WIB) and before the
  deadline (1 Dec 2026, 11:00 WIB), from the one public account @SendyCrypto.
- Its own words carry make.fun or the tag @makefunai, and one of our make.fun play codes.
- No bought, botted or self-made engagement: reposts, quotes and likes come from real
  readers only. The posts stay up and public until the results are out.

## The program

`main.ts` (Node 22, standard library only) copies `POSTS.json` from the repository root
to `/output/POSTS.json`, byte for byte, and checks it parses as a list of 1 to 4 X post
addresses first, all from one account and none named twice. That is all it has to do:
the house reads the posts themselves from X. `POSTS.json` holds the addresses of our
posts as X shows them:

```json
{"posts": ["https://x.com/<handle>/status/<id>"]}
```

## Run it locally

```sh
mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts
```

`out/POSTS.json` is then byte for byte this directory's `POSTS.json`.
