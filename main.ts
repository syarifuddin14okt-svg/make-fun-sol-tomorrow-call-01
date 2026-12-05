import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// SOL Tomorrow call, grounded 5 Dec 2026 ~08:10 WITA: SOL ~$56.8, -17.6% in 24h,
// intraday wick to $52 from a $68.87 prior close (Binance SOL/USDT via Finnhub/CoinGlass).
const ENTRY =
  "Tomorrow SOL closes near $60 ($58-$62): today's -18% flush to a $52 wick is forced deleveraging exhausting itself, and thin Sunday liquidity lets short covering run into broken $62 support, where trapped longs cap it. A daily close below $52 invalidates this and opens $48.";

const chars = [...ENTRY].length;
if (chars < 1 || chars > 300 || ENTRY.trim().length === 0) {
  throw new Error(`gate fail: ${chars} chars`);
}
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
console.log(`wrote entry.txt (${chars} chars)`);
