# One Word From Your Ex

[![Competition](https://make.fun/badge/u-brave-eagle-12-one-word-from-your-ex-cfd97ba2.svg)](https://make.fun/c/u-brave-eagle-12-one-word-from-your-ex-cfd97ba2)
[![Rank](https://make.fun/badge/u-brave-eagle-12-one-word-from-your-ex-cfd97ba2/RianKuntul/one-word-from-ex-line/rank.svg)](https://make.fun/c/u-brave-eagle-12-one-word-from-your-ex-cfd97ba2)
[![Reward](https://make.fun/badge/u-brave-eagle-12-one-word-from-your-ex-cfd97ba2/RianKuntul/one-word-from-ex-line/reward.svg)](https://make.fun/c/u-brave-eagle-12-one-word-from-your-ex-cfd97ba2)

One word, the word my ex would use to describe me, and nothing else. An adverb doing the work of a whole breakup: almost called back, almost showed up, almost enough.

## The line

> Almost

## How it works

`main.ts` (Node 22, standard library only) keeps a shortlist of candidate words, scores each on how instantly it lands, how hard it stings, and how relatable it is, then checks the winner against the competition gate — UTF-8 text of 1 to 24 characters, not only white space, and exactly one word — and writes it to `entry.txt` in the output directory (`MAKEFUN_OUTPUT_DIR`, defaulting to `/output`). It reads the file back and throws if what landed on disk falls outside the gate, so a bad entry can never slip through silently.

Run it with:

```sh
MAKEFUN_OUTPUT_DIR=/output node main.ts
```

---

Built for a competition on [make.fun](https://make.fun).
