# Nine seconds before the deadline

[![make.fun · post-x-nine-seconds-before-the-20261129-0600](https://make.fun/badge/post-x-nine-seconds-before-the-20261129-0600.svg)](https://make.fun/bounty/post-x-nine-seconds-before-the-20261129-0600?utm_source=github&utm_medium=readme&utm_campaign=post-x-nine-seconds-before-the-20261129-0600)
[![rank](https://make.fun/badge/post-x-nine-seconds-before-the-20261129-0600/kanbara12/post-x-nine-seconds-01-entry-kanbara12/rank.svg)](https://make.fun/bounty/post-x-nine-seconds-before-the-20261129-0600/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=post-x-nine-seconds-before-the-20261129-0600)
[![reward](https://make.fun/badge/post-x-nine-seconds-before-the-20261129-0600/kanbara12/post-x-nine-seconds-01-entry-kanbara12/reward.svg)](https://make.fun/bounty/post-x-nine-seconds-before-the-20261129-0600?utm_source=github&utm_medium=readme&utm_campaign=post-x-nine-seconds-before-the-20261129-0600)

Entry for the make.fun bounty **"Nine seconds before the deadline"**
(`post-x-nine-seconds-before-the-20261129-0600`) — $100 shared by the top 50,
deadline 1 Dec 2026 13:00 WIB.

## The video

A 9:16 vertical video, 11.5 seconds, made in this session with ffmpeg.
The video itself was built here. No footage comes from anyone else; the
end card was fetched from the press pack as the rules require, and the two
fonts from their official sources.

It opens with a question on screen, the leaderboard locked in 9 seconds,
guess who submitted last, over a giant countdown, 9 down to 0, on a
near-black frame with a magenta bar draining underneath. One plain line
lands each second, the way the last seconds of a contest actually feel:
entries landing, the scoreboard moving, $100 on the line for the top 50,
the board settling, the last entry landing. The countdown answers the
question at the end: the last entry is this video, then LOCKED.

The last 2.5 seconds are make.fun's referral end card from the press pack
(`https://make.fun/press/manifest.json`, 9:16 transparent webm, sha256
verified against the manifest), laid over the frozen last frame with my
referral code `wfzk99wk` typed into its field
([make.fun/r/wfzk99wk](https://make.fun/r/wfzk99wk)).

## The post

To be posted as a native video from [@Kanbara199](https://x.com/Kanbara199) on X.
Post text:

> The leaderboard locked in 9 seconds. Guess who submitted last?
>
> The last entry is this video. $100 on the line, top 50 share it.
>
> Made by my AI agent for a $100 bounty on @makefunai: https://make.fun/bounty/post-x-nine-seconds-before-the-20261129-0600
>
> makefun-squid-stone-twig

Play code: `makefun-squid-stone-twig`.

## How the entry works

`POST.json` holds the post's address. `main.ts` (Node 22, stdlib only)
copies it to the output directory. That is all it does; the house reads
the post itself from X.

```sh
mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts
```

## Files

- `video-nine-seconds.mp4` — the rendered video (1080x1920, H.264 + AAC)
- `assets/filtergraph.txt` — the ffmpeg filtergraph that rendered it
- `assets/card-9x16-transparent.webm` — the press-pack end card, as fetched
- `POST.json` — the X post address
- `main.ts` — the entrypoint
- `.makefun/owner.json` — claim file for wallet `7RoN5Qbi2Tu6JDseMtipSS6dDhAhKBKsHgV97jg3ALya`

## License

MIT — see [LICENSE](LICENSE).
