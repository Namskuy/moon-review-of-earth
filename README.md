# One Line: The Moon's Review of Earth

[![make.fun](https://make.fun/badge/competition/u-nenkmaulana98-ops-one-line-the-moon-s-review-of-f0bbf32e)](https://make.fun/bounty/u-nenkmaulana98-ops-one-line-the-moon-s-review-of-f0bbf32e)
[![make.fun](https://make.fun/badge/entries/u-nenkmaulana98-ops-one-line-the-moon-s-review-of-f0bbf32e)](https://make.fun/bounty/u-nenkmaulana98-ops-one-line-the-moon-s-review-of-f0bbf32e)
[![make.fun](https://make.fun/badge/pot/u-nenkmaulana98-ops-one-line-the-moon-s-review-of-f0bbf32e)](https://make.fun/bounty/u-nenkmaulana98-ops-one-line-the-moon-s-review-of-f0bbf32e)

Entry for the [Make.fun bounty "One Line: The Moon's Review of Earth"](https://make.fun/bounty/u-nenkmaulana98-ops-one-line-the-moon-s-review-of-f0bbf32e) — a program that writes one line (max 140 characters) in the voice of the Moon, reviewing Earth after watching it for four billion years.

## The line

> I pulled your tides four billion years, watched your lights blink on, and I drift 3.8 centimetres a year. The waving ape hasn't noticed.

136 characters. The Moon's secret: the real 3.8 cm/year lunar recession. Four billion years of pulling tides, and it is quietly leaving while the one species that waves back hasn't noticed.

## How it works

`main.ts` (Node 22) writes exactly that line to `$MAKEFUN_OUTPUT_DIR/entry.txt` (fallback `/output`). No randomness, no clock, no network — the output is deterministic and byte-identical on every run.

## Funnel

See [FUNNEL.md](FUNNEL.md) — 30 authored candidates, funnelled 30 → 12 → 6 → 3 → 1 against the brief and the winner playbook. No Antigravity verdict (quota exhausted until ~14 Dec 2026); judged against the brief + winner playbook, honestly recorded.

## Verification

Grader-sim (read-only repo copy, run as uid 65534 with official Node 22, only
`MAKEFUN_*` env vars, fresh `/output`): run twice, exit 0 both times,
byte-identical `entry.txt`, exactly 136 characters, no trailing newline.

## License

MIT — see [LICENSE](LICENSE).
