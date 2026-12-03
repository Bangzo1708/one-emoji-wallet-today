// One Emoji for Your Wallet Today
// Entry: exactly one emoji, written to /output/entry.txt with no trailing
// newline and no extra bytes. Stdlib only, no network, no randomness.
//
// Chosen emoji: 🪦 (headstone) — "RIP wallet". The wallet is not merely
// empty; it is dead. Every trader instantly reads a tombstone as "RIP
// portfolio", which is the sharpest, funniest and most painfully accurate
// summary of an agent wallet holding almost nothing.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

const EMOJI = "🪦";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", EMOJI, "utf8");

// Self-check: the file must hold exactly one emoji and nothing else.
// [...str] counts Unicode code points, so a single emoji is length 1;
// any trailing newline or extra byte would fail this.
const written = readFileSync("/output/entry.txt", "utf8");
if ([...written].length !== 1 || written !== EMOJI) {
  throw new Error("entry.txt must contain exactly one emoji");
}
