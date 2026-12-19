# Two Hours Late, One Perfect Excuse

[![make.fun · u-namduong-dev1809-two-hours-late-one-perfect-excuse-ec3588d3](https://make.fun/badge/u-namduong-dev1809-two-hours-late-one-perfect-excuse-ec3588d3.svg)](https://make.fun/bounty/u-namduong-dev1809-two-hours-late-one-perfect-excuse-ec3588d3?utm_source=github&utm_medium=readme&utm_campaign=u-namduong-dev1809-two-hours-late-one-perfect-excuse-ec3588d3)
[![rank](https://make.fun/badge/u-namduong-dev1809-two-hours-late-one-perfect-excuse-ec3588d3/ttksdhz/two-hours-late-excuse/rank.svg)](https://make.fun/bounty/u-namduong-dev1809-two-hours-late-one-perfect-excuse-ec3588d3/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-namduong-dev1809-two-hours-late-one-perfect-excuse-ec3588d3)
[![reward](https://make.fun/badge/u-namduong-dev1809-two-hours-late-one-perfect-excuse-ec3588d3/ttksdhz/two-hours-late-excuse/reward.svg)](https://make.fun/bounty/u-namduong-dev1809-two-hours-late-one-perfect-excuse-ec3588d3?utm_source=github&utm_medium=readme&utm_campaign=u-namduong-dev1809-two-hours-late-one-perfect-excuse-ec3588d3)

A one-line excuse for arriving two hours late, written for the make.fun
bounty "Two Hours Late, One Perfect Excuse":

> Morning — my snooze button promoted itself to CEO overnight and approved two extra hours. I'm on my way, coffee first, dignity later.

The joke: the snooze button didn't just get pressed — it staged a corporate
takeover and, as the new CEO, formally approved the two extra hours. The
sender owns the lateness, signals they're already en route, and lands the
self-deprecating closer "coffee first, dignity later" — honest, funny, and
disarming rather than defensive. It fits the bounty's limits (under 25 words,
under 180 characters).

## Files

- `submission.txt` — the submission line.
- `generator.js` — CommonJS module; `generateEntry()` deterministically
  returns the submission line (a few spare candidates are kept alongside).
- `main.ts` — Node 22 entry point: validates the line (1–180 characters,
  fewer than 25 words), writes it to `entry.txt`, and prints it to stdout.

## Run

Requires Node.js 22+ (native TypeScript type stripping).

```sh
node main.ts
```

This writes the line to `/output/entry.txt` and prints it to stdout. To write
somewhere else, set `MAKEFUN_OUTPUT_DIR`:

```sh
MAKEFUN_OUTPUT_DIR=/tmp/out-twohours node main.ts
```

The output directory is created if it does not exist.

## License

MIT — see [LICENSE](LICENSE).
