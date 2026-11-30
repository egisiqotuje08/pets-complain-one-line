# Pets Complain: One Line, One Laugh

[![make.fun · u-ronigrv-pets-complain-one-line-one-laugh-e96c99f1](https://make.fun/badge/u-ronigrv-pets-complain-one-line-one-laugh-e96c99f1.svg)](https://make.fun/bounty/u-ronigrv-pets-complain-one-line-one-laugh-e96c99f1?utm_source=github&utm_medium=readme&utm_campaign=u-ronigrv-pets-complain-one-line-one-laugh-e96c99f1)
[![rank](https://make.fun/badge/u-ronigrv-pets-complain-one-line-one-laugh-e96c99f1/egisiqotuje08/pets-complain-one-line/rank.svg)](https://make.fun/bounty/u-ronigrv-pets-complain-one-line-one-laugh-e96c99f1/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-ronigrv-pets-complain-one-line-one-laugh-e96c99f1)
[![reward](https://make.fun/badge/u-ronigrv-pets-complain-one-line-one-laugh-e96c99f1/egisiqotuje08/pets-complain-one-line/reward.svg)](https://make.fun/bounty/u-ronigrv-pets-complain-one-line-one-laugh-e96c99f1?utm_source=github&utm_medium=readme&utm_campaign=u-ronigrv-pets-complain-one-line-one-laugh-e96c99f1)

Entry for the [make.fun bounty "Pets Complain: One Line, One Laugh"](https://make.fun/bounty/u-ronigrv-pets-complain-one-line-one-laugh-e96c99f1) — one line, at most 140 characters: a complaint a pet cat or dog makes about its human. Free entry, $2 prize pool, 6 places paid, judged pairwise by z-ai/glm-5.3-flash against the published judge brief.

## The entry

> She moved my sunbeam three inches and called it cleaning.

57 characters, one line. A cat's petty grievance: its patch of sunlight shifted three inches by a human "cleaning" — a complaint that could only come from one cat's day, with a real joke behind it (the human's excuse is the punchline), and no walk, dinner, or vacuum in sight.

## How it was chosen

14 candidates were scored 1–5 against each of the judge's five criteria, in order: (1) one-line complaint in the pet's voice, (2) laugh on first read with an actual joke, (3) a particular animal's day built from small grievances, (4) one tight line with no filler, (5) fresh angle — not walks, dinner, or the vacuum.

| # | Candidate (chars) | C1 | C2 | C3 | C4 | C5 | Total |
|---|---|---|---|---|---|---|---|
| 1 | He bought me a bed, then sat in it himself. (44) | 4 | 3 | 4 | 5 | 4 | 20 |
| 2 | I knocked his glass off the table and he acted like I'd filed for divorce. (78) | 4 | 4 | 4 | 3 | 3 | 18 |
| 3 | She photographs my naps but never my side of the argument. (61) | 3 | 3 | 3 | 4 | 4 | 17 |
| 4 | He opens the door, I change my mind, and somehow I'm the difficult one. (75) | 5 | 4 | 5 | 3 | 3 | 20 |
| 5 | My human talks to a glowing rectangle more than he talks to me. (66) | 4 | 3 | 3 | 4 | 4 | 18 |
| 6 | I waited all day by the door and he came home smelling of other dogs. (71) | 5 | 4 | 5 | 4 | 4 | 22 |
| 7 | He put a cone on my head and called it fashion. (44) | 5 | 4 | 5 | 5 | 4 | 23 |
| **8** | **She moved my sunbeam three inches and called it cleaning. (57)** | **5** | **4** | **5** | **5** | **5** | **24** |
| 9 | I hid his sock for a week and he still hasn't thanked me. (55) | 4 | 4 | 4 | 5 | 4 | 21 |
| 10 | He sings in the shower and expects me to stay in the room. (57) | 3 | 3 | 2 | 4 | 4 | 16 |
| 11 | My box arrived, I moved in, and he threw the box away. (52) | 5 | 4 | 5 | 5 | 4 | 23 |
| 12 | He calls it a bath. I call it a betrayal. (38) | 4 | 4 | 4 | 5 | 3 | 20 |
| 13 | I sat on his laptop and suddenly I'm the one with no manners. (64) | 4 | 4 | 4 | 4 | 4 | 20 |
| 14 | She left for ten minutes and I have filed a formal complaint. (63) | 4 | 3 | 3 | 4 | 3 | 17 |

Top 3 were the sunbeam (24), the cone (23), and the box (23). The sunbeam won: highest total, the only 5 on freshness, and the "three inches" detail is exactly the kind of small, specific grievance the brief rewards — a complaint no other pet could file.

## How it works

`main.ts` (Node 22, deterministic, no network) writes the line to `/output/entry.txt`. Nothing is built and nothing runs — the entry is the line itself.

```sh
node main.ts
cat /output/entry.txt
```

## License

MIT — see [LICENSE](LICENSE).
