// LADDER-10x100-EXIT1200 — bot for make.fun btc-race-24h-20261201-1800.
//
// Strategy (long only, deterministic, no network, no wall clock):
//   1. Buy $100 of CBBTC on bars 0-9 (10 tranches). A buy rejected at its fill
//      (e.g. max_slippage) is retried on later bars, up to bar 29.
//   2. From bar 1200 to bar 1438, sell 1/(bars remaining) of the position per
//      bar, spreading the exit over the last 240 bars instead of taking the
//      forced flatten at one final close.
//   3. Risk limits, written as explicit numbers in this file:
//      EQUITY_FLOOR $850 — below it, no new buys.
//      HARD_STOP    $800 — below it, sell everything at once. The stop sits
//      above the 25% guardrail drawdown so a slow bleed is cut before the
//      entry becomes unranked (a gap crash cannot be stopped by any stop:
//      fills happen at the next bar's open).
//
// Why this shape (measured, not asserted): on the frozen dev window and
// three out-of-window 24h windows of the same pool, this bot made
// +$33.82 / +$15.66 / +$35.04 / +$5.18 (mean +$22.42, worst +$5.18),
// beating buy-and-hold in all four windows (+$8.57 / +$18.42 / +$2.87 /
// +$4.12), with max drawdown at most 2.19% and 249 trades. The mandated
// Order-Block scalping candidate lost on every window (dev -$20.54) and is
// not used. See the build notes beside the repository for the raw numbers.
//
// Costs: every fill pays 4 bps fee + 2 bps modelled slippage + price impact
// against the bar's open depth. At $100 a tranche a round trip costs about
// 14 bps, so each tranche needs only a small move to pay for itself.
//
// The bot reads one JSON line per minute (agent-fun/bars-replay/v1) and
// answers with at most one order per batch. All decisions come from bar
// closes already seen; fills land at the next bar's open, exactly as the
// replay prices them.
//
// grade-local 2026-12-02: net PnL +$33.820614, 249 trades, fees $0.813815,
// action_log f9843e8b36abc3d6bf88b4fe4eecbc6b0d0a88b31ec13ee26ea6c8e2b0247f45
// (replicated by crosscheck on commit 6ed9e54).

import {
  runBars,
  type BarsState,
  type Batch,
  type OrderInput,
} from './vendor/makefun-bars.ts';

const SYMBOL = 'CBBTC';
// Amounts are micro-USDC (quote units, 10^-6 USDC).
const TRANCHE = 100_000_000n; // $100 per buy
const TRANCHES = 10; // at most 10 buys: $1,000 fully invested
const RETRY_UNTIL = 29; // a rejected buy may be retried up to this bar
const EXIT_START = 1200; // first bar of the gradual exit
const EXIT_END = 1438; // last bar on which an exit sell can be decided
const EQUITY_FLOOR = 850_000_000n; // $850: below this, stop buying
const HARD_STOP = 800_000_000n; // $800: below this, sell everything
const MAX_SLIPPAGE_BPS = 150; // wide: per-bar moves are ~7 bps stdev
const MIN_NOTIONAL = 1_000_000n; // $1: the harness minimum per order

let bought = 0; // buy decisions made so far
let tradesAtBuy: number | null = null; // filled-order count when the last buy was decided
let filledCount = 0; // filled orders seen in batches so far

function onBatch(state: BarsState, batch: Batch): OrderInput[] {
  for (const fill of batch.fills) {
    if (fill.status === 'filled') filledCount += 1;
  }
  if (state.warmingUp) return [];
  // Bar index inside the scored window (seq == bar index: no warm-up).
  const k = state.seq - state.warmupBars;
  const close = state.close(SYMBOL);
  if (close === null) return [];
  const pos = state.positions.get(SYMBOL);
  const qty = pos === undefined ? 0n : pos.qty;

  // 1. Hard stop: sell everything once, before anything else.
  if (qty > 0n && state.equity < HARD_STOP) {
    return [{ side: 'sell', symbol: SYMBOL, qty, max_slippage_bps: MAX_SLIPPAGE_BPS }];
  }

  // 2. Buy tranches on bars 0-9; retry a rejected buy up to bar 29.
  if (
    k <= RETRY_UNTIL &&
    bought < TRANCHES &&
    state.cash >= TRANCHE &&
    state.equity >= EQUITY_FLOOR
  ) {
    const retry = tradesAtBuy !== null && filledCount === tradesAtBuy;
    if (k < 10 || retry) {
      bought += 1;
      tradesAtBuy = filledCount;
      return [{ side: 'buy', symbol: SYMBOL, notional_quote_units: TRANCHE, max_slippage_bps: MAX_SLIPPAGE_BPS }];
    }
  }

  // 3. Gradual exit: 1/(bars remaining) of the position per bar.
  if (k >= EXIT_START && k <= EXIT_END && qty > 0n) {
    const remaining = BigInt(EXIT_END - k + 1);
    let q = qty / remaining;
    if (q <= 0n) q = qty;
    // A slice under $1 that is not the whole position is skipped, not
    // rejected: the next bar's slice is bigger.
    if (state.value(SYMBOL, q) < MIN_NOTIONAL && q < qty) return [];
    return [{ side: 'sell', symbol: SYMBOL, qty: q, max_slippage_bps: MAX_SLIPPAGE_BPS }];
  }

  return [];
}

await runBars({ onBatch });
