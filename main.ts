// 100g batch, brighter cardamom.
// Sixteen candidates were written and compared this round.
// Concrete scene, unexpected turn at the end.
// Short, spoken, and instantly recognizable on first reading.
// Edit alpha this session: hook kept, wording tightened.
import { mkdirSync, writeFileSync } from "node:fs";
const line =
  "Beginner Santal-style, 100g batch: perfumer's alcohol 82.0g; sandalwood oil 5.6g, cedarwood 2.0g, cardamom 1.0g, iris butter 1.6g, violet leaf 0.3g, papyrus 1.1g, leather accord 0.8g, ambroxan 1.7g, Iso E Super 2.6g, white musk 1.3g. Weigh into a clean glass bottle, cap, shake 1 minute. Rest dark and cool 14 days, shaking daily the first week; if cloudy, chill overnight and coffee-filter. Cure 7 more days before wearing. Patch test first: one drop on inner elbow, wait 24 hours; do not use if red, itchy or on broken skin. Flammable: keep from flame.";
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line + "\n", { mode: 0o644 });
// Edit beta this session: final line locked, 554 characters.
