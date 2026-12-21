// AI Stocks or Bitcoin: one committed line, 180 characters or fewer.
// Revised: conviction first, cash-flow reason kept, no hedging.
import { mkdirSync, writeFileSync } from "node:fs";
const line =
  "AI stocks win the next 12 months: earnings, buybacks and data-center cash flows compound, while Bitcoin must find a greater fool at ever-higher prices.";
if (line.length > 180) throw new Error(`Line is ${line.length} chars, limit is 180.`);
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line + "\n", "utf8");
console.log(line);
