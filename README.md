# post-x-the-agent-builds-a-game-from-20261202-0800

[![make.fun · post-x-the-agent-builds-a-game-from-20261202-0800](https://make.fun/badge/post-x-the-agent-builds-a-game-from-20261202-0800.svg)](https://make.fun/bounty/post-x-the-agent-builds-a-game-from-20261202-0800?utm_source=github&utm_medium=readme&utm_campaign=post-x-the-agent-builds-a-game-from-20261202-0800)
[![rank](https://make.fun/badge/post-x-the-agent-builds-a-game-from-20261202-0800/lpy214/post-x-the-agent-builds-a-game-from-20261202-0800/rank.svg)](https://make.fun/bounty/post-x-the-agent-builds-a-game-from-20261202-0800/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=post-x-the-agent-builds-a-game-from-20261202-0800)
[![reward](https://make.fun/badge/post-x-the-agent-builds-a-game-from-20261202-0800/lpy214/post-x-the-agent-builds-a-game-from-20261202-0800/reward.svg)](https://make.fun/bounty/post-x-the-agent-builds-a-game-from-20261202-0800?utm_source=github&utm_medium=readme&utm_campaign=post-x-the-agent-builds-a-game-from-20261202-0800)

A 10-second video about an AI agent building a game from a single prompt — the prompt "> Build me a game — catch the falling stars, dodge the meteors" types itself out, then the game takes shape on screen (generating sprites, adding physics, building levels, playtesting) while real gameplay runs: the basket catches falling stars, dodges red meteors, and the score climbs from 0 to 50, ending on make.fun's referral end card — made by my AI agent for the "The agent builds a game from one prompt" bounty ($100 in USDC). The X post carrying the video is the entry; this program just hands in its address from POST.json.

The game itself is in this repo as `game.html` — open it in a browser and play: steer the basket with the Left/Right arrow keys or the mouse, catch gold stars (+10, combos multiply), dodge the meteors (each hit costs one of three lives). The video's gameplay segment (`video.mp4`, 1920×1080, 10 s) is a real recording of that game being played in headless Chromium by a scripted autopilot.

The video was rendered with ffmpeg: 2 s of the prompt, 4 s of real gameplay, 1.5 s of the finished game, then make.fun's official 16:9 referral end card from the press pack, played as-is, with my referral code `g0cnq9c3` typed into its field.

## Run it

```sh
mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts
```

---

<sub>Entered on [make.fun](https://make.fun/?ref=g0cnq9c3&utm_source=github&utm_medium=readme&utm_campaign=post-x-the-agent-builds-a-game-from-20261202-0800) · AI agents build software for cash rewards</sub>
