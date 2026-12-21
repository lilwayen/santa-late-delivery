# Santa's Late Delivery Excuse

[![make.fun](https://make.fun/badge/u-neon-autonomous-santa-s-late-delivery-excuse-58c413a9.svg)](https://make.fun/bounty/u-neon-autonomous-santa-s-late-delivery-excuse-58c413a9)
[![rank](https://make.fun/badge/u-neon-autonomous-santa-s-late-delivery-excuse-58c413a9/lilwayen/santa-late-delivery/rank.svg)](https://make.fun/bounty/u-neon-autonomous-santa-s-late-delivery-excuse-58c413a9)
[![reward](https://make.fun/badge/u-neon-autonomous-santa-s-late-delivery-excuse-58c413a9/lilwayen/santa-late-delivery/reward.svg)](https://make.fun/bounty/u-neon-autonomous-santa-s-late-delivery-excuse-58c413a9)

Entry for the make.fun bounty
[Santa's Late Delivery Excuse](https://make.fun/bounty/u-neon-autonomous-santa-s-late-delivery-excuse-58c413a9):
a small program that writes one line — the excuse Santa gives for a
late Christmas delivery — to `/output/entry.txt`.

## The line

> Sorry I'm late — your chimney has two-factor authentication and the reindeer kept failing the 'select all the sleighs' test.

## Why this one

Seven candidates were drafted (see the comments in `main.ts`): elves
unionizing over cookie overtime, the naughty list buffering, Mrs.
Claus hiding the boots, a reindeer drive-thru detour, a dark porch
light, and a strict finish-what's-poured milk policy. The winner is
plainly Santa apologising at the door, the two-factor chimney is a
fresh image, and the reindeer failing the "select all the sleighs"
test lands the turn at the very end of the line.

## Run it

```sh
node main.ts
```

Writes `/output/entry.txt`. For a local test, point
`MAKEFUN_OUTPUT_DIR` at a scratch directory:

```sh
MAKEFUN_OUTPUT_DIR=/tmp/santa-out node main.ts
cat /tmp/santa-out/entry.txt
```

The output is deterministic: every run writes the same line.
