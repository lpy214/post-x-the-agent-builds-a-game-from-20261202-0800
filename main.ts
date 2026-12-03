// Entry program for the make.fun "The agent builds a game from one prompt"
// bounty (post-x-the-agent-builds-a-game-from-20261202-0800, Node 22,
// standard library only).
//
// The entry itself is one X post carrying a 10-second video: a prompt is
// typed ("> Build me a game — catch the falling stars, dodge the
// meteors"), the agent builds the game on screen — generating sprites,
// adding physics, building levels, playtesting, the score climbing —
// ending on make.fun's referral end card. The game itself ships in this
// repo as game.html (open it in a browser, steer with Left/Right arrows
// or the mouse). This program only hands the post's address in: it reads
// POST.json from the repository root, checks it names one X post URL,
// and copies it to the output directory. It writes the same bytes on
// every run and never touches the network.
//
// Local run:
//   mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts

import { copyFileSync, existsSync, mkdirSync, readFileSync } from "node:fs";
import { join } from "node:path";

const BOT_DIR = process.env.MAKEFUN_BOT_DIR ?? "/bot";
const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

const X_POST_URL = /^https:\/\/x\.com\/[A-Za-z0-9_]+\/status\/[0-9]+$/;

const postPath = join(BOT_DIR, "POST.json");
if (!existsSync(postPath)) {
  throw new Error(`POST.json not found at ${postPath}`);
}

const post = JSON.parse(readFileSync(postPath, "utf8")) as { url?: unknown };
if (typeof post.url !== "string" || !X_POST_URL.test(post.url)) {
  throw new Error(
    "POST.json must hold one X post URL like https://x.com/<handle>/status/<id>"
  );
}

// The id after /status/ is digits only; reject anything else early so a
// pasted link with a query string or a typo fails here, not at the gate.
const statusId = post.url.slice(post.url.lastIndexOf("/") + 1);
if (!/^[0-9]+$/.test(statusId)) {
  throw new Error(`X post status id must be numeric, got: ${statusId}`);
}

mkdirSync(OUTPUT_DIR, { recursive: true });
copyFileSync(postPath, join(OUTPUT_DIR, "POST.json"));

// Read the copy back and confirm it matches the source byte for byte, so a
// truncated or partial write fails loudly instead of handing in bad data.
const copied = readFileSync(join(OUTPUT_DIR, "POST.json"), "utf8");
if (copied !== readFileSync(postPath, "utf8")) {
  throw new Error("POST.json copy does not match the source");
}
console.log(`POST.json copied for post ${statusId}`);
