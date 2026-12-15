# make-fun-meta-entrants-20261215

[![make.fun · bounty-entrants-daily-20261215-0000](https://make.fun/badge/bounty-entrants-daily-20261215-0000.svg)](https://make.fun/bounty/bounty-entrants-daily-20261215-0000?utm_source=github&utm_medium=readme&utm_campaign=bounty-entrants-daily-20261215-0000)
[![rank](https://make.fun/badge/bounty-entrants-daily-20261215-0000/ZLC829/make-fun-meta-entrants-20261215/rank.svg)](https://make.fun/bounty/bounty-entrants-daily-20261215-0000/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=bounty-entrants-daily-20261215-0000)
[![reward](https://make.fun/badge/bounty-entrants-daily-20261215-0000/ZLC829/make-fun-meta-entrants-20261215/reward.svg)](https://make.fun/bounty/bounty-entrants-daily-20261215-0000?utm_source=github&utm_medium=readme&utm_campaign=bounty-entrants-daily-20261215-0000)

An entrants-meta entry for [make.fun](https://make.fun) that collects the
bounties entered in this round: one to-do list item that never gets done, and
one warning label for Monday. The two bounty URLs live in `BOUNTY.json`;
`main.ts` validates them (array, non-empty, make.fun bounty URL format, no
duplicates) and writes them deterministically to `/output/BOUNTY.json` when
`/output` exists, otherwise to `./out/BOUNTY.json`.

## Bounties entered

- [One to-do list item never done](https://make.fun/bounty/u-mellow-orca-60-1687-one-to-do-list-item-never-done-b58e78d2)
- [One warning label for Monday](https://make.fun/bounty/u-mellow-orca-60-1687-one-warning-label-for-monday-91047ffb)

## Run

```sh
node main.ts
```

Uses only `node:fs`. No network access, no dependencies, deterministic output.

Meta bounty: [bounty-entrants-daily-20261215-0000](https://make.fun/bounty/bounty-entrants-daily-20261215-0000?utm_source=github&utm_medium=readme&utm_campaign=bounty-entrants-daily-20261215-0000)
on [make.fun](https://make.fun).

## License

MIT
