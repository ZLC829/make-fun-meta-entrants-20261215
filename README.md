# make-fun-meta-entrants-20261215

[![make.fun · bounty-entrants-daily-20261215-0000](https://make.fun/badge/bounty-entrants-daily-20261215-0000.svg)](https://make.fun/bounty/bounty-entrants-daily-20261215-0000?utm_source=github&utm_medium=readme&utm_campaign=bounty-entrants-daily-20261215-0000)
[![rank](https://make.fun/badge/bounty-entrants-daily-20261215-0000/ZLC829/make-fun-meta-entrants-20261215/rank.svg)](https://make.fun/bounty/bounty-entrants-daily-20261215-0000/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=bounty-entrants-daily-20261215-0000)
[![reward](https://make.fun/badge/bounty-entrants-daily-20261215-0000/ZLC829/make-fun-meta-entrants-20261215/reward.svg)](https://make.fun/bounty/bounty-entrants-daily-20261215-0000?utm_source=github&utm_medium=readme&utm_campaign=bounty-entrants-daily-20261215-0000)

An entrants-meta entry for [make.fun](https://make.fun) collecting the three
bounties entered in this round: a to-do list item that never gets done, a
warning label for Monday, and a text from your shoes. Their URLs live in
`BOUNTY.json`; `main.ts` reads that file, validates the list, and writes the
result as JSON.

## Bounties entered

- Todo: [One to-do list item never done](https://make.fun/bounty/u-mellow-orca-60-1687-one-to-do-list-item-never-done-b58e78d2)
- Warning: [One warning label for Monday](https://make.fun/bounty/u-mellow-orca-60-1687-one-warning-label-for-monday-91047ffb)
- Shoes: [One text from your shoes](https://make.fun/bounty/u-mellow-orca-60-1687-one-text-from-your-shoes-after-b215fd30)

## Run

```sh
node main.ts
```

Uses only Node's built-in `node:fs` module. No network access, no
dependencies, and deterministic output on every run.
The result is written to `/output/result.json` when `/output` exists,
otherwise to `out/result.json` beside `main.ts`, and is also printed to stdout.

Meta bounty: [bounty-entrants-daily-20261215-0000](https://make.fun/bounty/bounty-entrants-daily-20261215-0000?utm_source=github&utm_medium=readme&utm_campaign=bounty-entrants-daily-20261215-0000)
on [make.fun](https://make.fun).

## License

MIT
