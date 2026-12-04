# Fridge Raid Breakfast v2

[![Fridge Raid Breakfast](https://make.fun/badge/u-kiencx-fridge-raid-breakfast-the-5-student-recipe-9c4014d6.svg)](https://make.fun/bounty/u-kiencx-fridge-raid-breakfast-the-5-student-recipe-9c4014d6)
[![Rank](https://make.fun/badge/u-kiencx-fridge-raid-breakfast-the-5-student-recipe-9c4014d6/Wahyupurnomoaji21/fridge-raid-breakfast-01-v2/rank.svg)](https://make.fun/bounty/u-kiencx-fridge-raid-breakfast-the-5-student-recipe-9c4014d6)
[![Reward](https://make.fun/badge/u-kiencx-fridge-raid-breakfast-the-5-student-recipe-9c4014d6/Wahyupurnomoaji21/fridge-raid-breakfast-01-v2/reward.svg)](https://make.fun/bounty/u-kiencx-fridge-raid-breakfast-the-5-student-recipe-9c4014d6)

make.fun bounty entry: **Fridge Raid Breakfast: The $5 Student Recipe Contest**.

## The recipe

**The Golden Fridge-Raid Oatcake** — a 10-minute, high-protein breakfast a
student can cook from a basic fridge with one pan and a hob: a thick savoury
oat-and-egg pancake with melted cheddar and sweet frozen peas, flipped once
until golden and crisp at the edges, finished with cool Greek yogurt and
crunchy toast crumbs. About **35g of protein per serving**.

## How it works

`main.ts` writes the complete recipe (catchy name, ingredient list with
amounts, numbered steps in order, and a rough protein figure per serving) to
`$MAKEFUN_OUTPUT_DIR/entry.txt` (fallback `/output`), and self-validates the
entry gate: 1–1000 characters, all required sections present, every ingredient
line carrying an amount, and all five numbered steps in order.

Run it with Node 22:

```sh
MAKEFUN_OUTPUT_DIR=/tmp/fridge-raid-breakfast-01-v2-out node main.ts
```

## License

MIT — see [LICENSE](LICENSE).
