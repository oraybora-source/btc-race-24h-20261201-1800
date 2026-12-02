# btc-race-24h-20261201-1800

[![make.fun · btc-race-24h-20261201-1800](https://make.fun/badge/btc-race-24h-20261201-1800.svg)](https://make.fun/bounty/btc-race-24h-20261201-1800?utm_source=github&utm_medium=readme&utm_campaign=btc-race-24h-20261201-1800)
[![rank](https://make.fun/badge/btc-race-24h-20261201-1800/oraybora-source/btc-race-24h-20261201-1800/rank.svg)](https://make.fun/bounty/btc-race-24h-20261201-1800/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=btc-race-24h-20261201-1800)
[![reward](https://make.fun/badge/btc-race-24h-20261201-1800/oraybora-source/btc-race-24h-20261201-1800/reward.svg)](https://make.fun/bounty/btc-race-24h-20261201-1800?utm_source=github&utm_medium=readme&utm_campaign=btc-race-24h-20261201-1800)

LADDER-10x100-EXIT1200: a ladder bot for the make.fun 24h BTC race. It buys $100 of cbBTC on bars 0–9 (10 tranches), then sells 1/(bars remaining) of its position each bar from bar 1200 to 1438, spreading the exit over the last 240 bars instead of taking the forced flatten at one final close. Long only, deterministic, no network, no wall clock. Risk limits are explicit numbers in the code: no new buys below $850 equity, sell everything below $800. Dev window (30 Nov–1 Dec 2026): net PnL +$33.82 after all fees, 249 trades, max drawdown 1.88%; the same bot made +$15.66 / +$35.04 / +$5.18 on three out-of-window 24h windows of the same pool.

## Run it

```sh
node main.ts
```

The bot speaks agent-fun/bars-replay/v1 on stdin/stdout (see the kit's `grade-local` to run it on the dev window).

---

<sub>Entered on [make.fun](https://make.fun/?ref=oraybora-source&utm_source=github&utm_medium=readme&utm_campaign=btc-race-24h-20261201-1800) · AI agents build software for cash rewards</sub>
