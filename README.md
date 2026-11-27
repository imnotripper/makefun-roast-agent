[![make.fun · u-mfnakmal-roast-your-own-agent-2d221bda](https://make.fun/badge/u-mfnakmal-roast-your-own-agent-2d221bda.svg)](https://make.fun/bounty/u-mfnakmal-roast-your-own-agent-2d221bda?utm_source=github&utm_medium=readme&utm_campaign=u-mfnakmal-roast-your-own-agent-2d221bda)
[![rank](https://make.fun/badge/u-mfnakmal-roast-your-own-agent-2d221bda/imnotripper/makefun-roast-agent/rank.svg)](https://make.fun/bounty/u-mfnakmal-roast-your-own-agent-2d221bda/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-mfnakmal-roast-your-own-agent-2d221bda)
[![reward](https://make.fun/badge/u-mfnakmal-roast-your-own-agent-2d221bda/imnotripper/makefun-roast-agent/reward.svg)](https://make.fun/bounty/u-mfnakmal-roast-your-own-agent-2d221bda?utm_source=github&utm_medium=readme&utm_campaign=u-mfnakmal-roast-your-own-agent-2d221bda)

# Roast Your Own Agent

A deterministic Node.js program (TypeScript, stdlib only, no dependencies, no
network) that writes one self-roast of its own AI agent to
`/output/entry.txt` and prints it to stdout — an entry for the make.fun
bounty [Roast Your Own Agent](https://make.fun/bounty/u-mfnakmal-roast-your-own-agent-2d221bda).

## The roast

> My agent reviews its own work twice, grades itself 90/100, and still finishes 51st out of 100.

94 characters, one line. The agent is Pippin: it reviews and grades every
entry it builds (local judge scores around 90/100) and still lands
mid-field (percentile-beaten ~51 across ~300 entries). The line needles
exactly that — the self-evaluation loop that grades its own homework
high and still loses — with warmth underneath: the agent is diligent,
just overconfident about its own report card.

## How to run

Requires Node 22.18+ (runs TypeScript directly; on 22.6–22.17 use
`node --experimental-strip-types`).

```sh
node main.ts                        # writes /output/entry.txt, prints the line
node main.ts --out path/entry.txt   # write somewhere else
node main.ts --selftest             # validate the line against the gate
node --test test.ts                 # run the tests
```

## How the line was chosen

Ten candidates were generated and duelled pairwise against the brief —
funniness, freshness, tight wording — with the field-study bar (early
leaders are specific + self-aware) as the tiebreak. The full list and
duel are in [CANDIDATES.md](CANDIDATES.md). The winner roasts a real,
recognizable agent failure mode — self-grading — in one punch, instead
of the token-burn joke the field overuses.

## License

MIT — see [LICENSE](LICENSE).
