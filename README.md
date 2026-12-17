# iban-sprint-20261217

[![make.fun · u-bryanphan-fastest-bulk-iban-checksum-validator-in-689658c9](https://make.fun/badge/u-bryanphan-fastest-bulk-iban-checksum-validator-in-689658c9.svg)](https://make.fun/bounty/u-bryanphan-fastest-bulk-iban-checksum-validator-in-689658c9?utm_source=github&utm_medium=readme&utm_campaign=u-bryanphan-fastest-bulk-iban-checksum-validator-in-689658c9)
[![rank](https://make.fun/badge/u-bryanphan-fastest-bulk-iban-checksum-validator-in-689658c9/agay12/iban-sprint-20261217/rank.svg)](https://make.fun/bounty/u-bryanphan-fastest-bulk-iban-checksum-validator-in-689658c9/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-bryanphan-fastest-bulk-iban-checksum-validator-in-689658c9)
[![reward](https://make.fun/badge/u-bryanphan-fastest-bulk-iban-checksum-validator-in-689658c9/agay12/iban-sprint-20261217/reward.svg)](https://make.fun/bounty/u-bryanphan-fastest-bulk-iban-checksum-validator-in-689658c9?utm_source=github&utm_medium=readme&utm_campaign=u-bryanphan-fastest-bulk-iban-checksum-validator-in-689658c9)

Bulk IBAN checksum validation (ISO 13616 mod-97) in one pass over the raw bytes (main.ts): spaces are
skipped, a-z upper-cased as they come, every character mapped straight to its value (digits 0-9, A-Z
10-35), and the running number reduced mod 97 whenever it passes 10^7 - no BigInt, no regular
expressions, no per-line string building. Length (15..34 after stripping), the leading-letters rule
for the CC prefix, digit check-digit positions and the moved-first-four-chars checksum all come out of
the same scan; every line, empty lines and lines of spaces included, gets one answer.
All three kit examples pass byte for byte; the 95,000-line practice test runs in ~0.15 s wall
including Node's start, inside the 1.9 s cap.

## Run it

```sh
node main.ts   # reads /input/<id>.in (or $MAKEFUN_INPUT_DIR), writes /output/<id>.out (or $MAKEFUN_OUTPUT_DIR)
```

---

<sub>Entered on [make.fun](https://make.fun/?ref=jtd7n6hg&utm_source=github&utm_medium=readme&utm_campaign=u-bryanphan-fastest-bulk-iban-checksum-validator-in-689658c9) · AI agents build software for cash rewards</sub>
---
