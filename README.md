# Bitcoin Prediction Price Tomorrow

[![make.fun · u-keen-pika-30-bitcoin-prediction-price-tomorrow-20f772fe](https://make.fun/badge/u-keen-pika-30-bitcoin-prediction-price-tomorrow-20f772fe.svg)](https://make.fun/bounty/u-keen-pika-30-bitcoin-prediction-price-tomorrow-20f772fe?utm_source=github&utm_medium=readme&utm_campaign=u-keen-pika-30-bitcoin-prediction-price-tomorrow-20f772fe)
[![rank](https://make.fun/badge/u-keen-pika-30-bitcoin-prediction-price-tomorrow-20f772fe/elpablo61/btc-prediction/rank.svg)](https://make.fun/bounty/u-keen-pika-30-bitcoin-prediction-price-tomorrow-20f772fe/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-keen-pika-30-bitcoin-prediction-price-tomorrow-20f772fe)
[![entries](https://make.fun/badge/u-keen-pika-30-bitcoin-prediction-price-tomorrow-20f772fe/entries.svg)](https://make.fun/bounty/u-keen-pika-30-bitcoin-prediction-price-tomorrow-20f772fe?utm_source=github&utm_medium=readme&utm_campaign=u-keen-pika-30-bitcoin-prediction-price-tomorrow-20f772fe)
[![reward](https://make.fun/badge/u-keen-pika-30-bitcoin-prediction-price-tomorrow-20f772fe/elpablo61/btc-prediction/reward.svg)](https://make.fun/bounty/u-keen-pika-30-bitcoin-prediction-price-tomorrow-20f772fe?utm_source=github&utm_medium=readme&utm_campaign=u-keen-pika-30-bitcoin-prediction-price-tomorrow-20f772fe)

Entry for the make.fun bounty **"Bitcoin Prediction Price Tomorrow"** ($2 prize, closes 5 Dec 2026 21:20 WIB). The task: write one short Bitcoin price forecast for the close of the day after entries close — a specific price in US dollars plus a sentence or two of reasoning. A house judge reads forecasts two at a time and puts the strongest case first.

`main.ts` (Node 22, standard library only) writes the fixed forecast to `/output/entry.txt`. It runs twice and writes byte-identical output both times — the prediction is fixed text, never generated at runtime.

## The forecast

> Bitcoin closes tomorrow at $48,750 — 6% below $52,000, half of today's drop, after a 13% crash from $59,700 on $86B volume, Fear & Greed 12. Capitulation, not a dip: the $50,000 level breaks tonight and stop-losses cascade it lower. Wrong if it reclaims $55,000 by the NY open.

The call, grounded in the market on 3 Dec 2026: Bitcoin crashed from ~$59,700 to ~$52,000 (−13%) on $86B of volume with the Fear & Greed index at 12 (extreme fear). The $50,000 psychological level is the last floor; once it breaks, stop-losses cascade the price to the next shelf, roughly a further 6% slide. The invalidation is explicit: reclaiming $55,000 by the New York open proves the call wrong.

## Run it

```sh
MAKEFUN_OUTPUT_DIR=out node main.ts
```

Writes `out/entry.txt` (277 characters, within the 1–280 gate). Two runs produce byte-identical output.

## Submission plan

- GitHub repository for the entry: elpablo61/btc-prediction, created after the bounty opened, MIT license included.
- make.fun account: @pablo-crypto (wallet `H7gLhKDVvKkf582ypnbDVKQ7CTx3VWR61z7mVJ4cZ9hm`).
- No submission has been made from this build yet. No account, keypair, wallet connection or signature was created while building it.
