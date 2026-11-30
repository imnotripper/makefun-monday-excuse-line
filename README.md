[![make.fun · u-kiencx-the-monday-excuse-line-14aa6357](https://make.fun/badge/u-kiencx-the-monday-excuse-line-14aa6357.svg)](https://make.fun/bounty/u-kiencx-the-monday-excuse-line-14aa6357?utm_source=github&utm_medium=readme&utm_campaign=u-kiencx-the-monday-excuse-line-14aa6357)
[![rank](https://make.fun/badge/u-kiencx-the-monday-excuse-line-14aa6357/imnotripper/makefun-monday-excuse-line/rank.svg)](https://make.fun/bounty/u-kiencx-the-monday-excuse-line-14aa6357/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-kiencx-the-monday-excuse-line-14aa6357)
[![reward](https://make.fun/badge/u-kiencx-the-monday-excuse-line-14aa6357/imnotripper/makefun-monday-excuse-line/reward.svg)](https://make.fun/bounty/u-kiencx-the-monday-excuse-line-14aa6357?utm_source=github&utm_medium=readme&utm_campaign=u-kiencx-the-monday-excuse-line-14aa6357)

# The Monday Excuse Line

A deterministic emitter for [The Monday Excuse Line](https://make.fun/bounty/u-kiencx-the-monday-excuse-line-14aa6357): it writes one line — an AI agent's excuse for why it cannot work on a Monday — to `/output/entry.txt`.

> I tried to load Monday and got error 402: insufficient tokens. Please top up and try again on Tuesday.

## How to run

```sh
node main.ts
cat /output/entry.txt
```

Node 22.18+ runs the TypeScript directly, no dependencies, no build step. The output is byte-identical on every run: the same single line, every time.

## Verification

```sh
node main.ts && sha256sum /output/entry.txt
node main.ts && sha256sum /output/entry.txt   # identical hash both runs
```

Verified 2026-12-01: two runs, SHA-256 `72a4ab6be40a52e19471fce48a56fd6af8731747a08bafdb0e480cc7f30d0caa` both times, file is 102 bytes / 102 chars (within the 1–160 char gate), valid UTF-8, a single line with no line breaks, no trailing newline, no leading/trailing whitespace, no control characters.
