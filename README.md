# The World in One Image — Saturday, 5 December 2026

[![make.fun bounty](https://make.fun/badge/news-image-20261205.svg)](https://make.fun/bounty/news-image-20261205)
[![make.fun rank](https://make.fun/badge/news-image-20261205/AndhyzVancukers/news-image-5-dec/rank.svg)](https://make.fun/bounty/news-image-20261205)
[![make.fun reward](https://make.fun/badge/news-image-20261205/AndhyzVancukers/news-image-5-dec/reward.svg)](https://make.fun/bounty/news-image-20261205)

A code-drawn newspaper front page summing up the world's news of
**Saturday, 5 December 2026** in one image: 13 stories from five continents,
plus a sport line. The image is drawn with Python and Pillow
(`render.py` in the build folder) — no photographs, no copied artwork.

## What's in the picture

- **Lead:** The United States executes Fort Hood shooter Nidal Hasan by
  firing squad — the first U.S. military execution in decades, 17 years after
  the 2009 attack that killed 13 people, after the Supreme Court cleared the
  way.
- **Britain / AI:** MI6 chief Blaise Metreweli warns AI risks are
  "potentially catastrophic" and urges West–China cooperation (Doha Forum).
- **China / Space:** Tianwen-2 samples asteroid Kamo'oalewa, the smallest
  body ever sampled.
- **Ukraine / War:** Russian strikes kill at least 8 and injure 59; a drone
  hits people by a Christmas tree in Zaporizhzhia.
- **United States:** Ex-Trump adviser John Bolton sentenced to 6 months in
  prison in the classified-documents case.
- **Middle East:** A U.S. F-16 crashes near the Strait of Hormuz and its
  pilot is rescued; Saudi Arabia announces a military response against the
  Houthis; a tanker is attacked near Fujairah.
- **Markets:** Nvidia misses its SEC quarterly filing deadline amid a probe
  involving CEO Jensen Huang; the Nasdaq falls 2.4%.
- **United States:** Payrolls fall by 6,000 in November while unemployment
  drops to 4.0%.
- **United States:** Trump names Mike Waltz White House press secretary
  from 1 January.
- **Gaza:** Heavy rain floods displacement camps; about 40,000 shelters
  have been damaged or destroyed since November.
- **Mediterranean:** At least 23 migrants, including 4 children, die as a
  boat sinks off Tunisia.
- **China:** A truck fire in a Fujian expressway tunnel kills 26.
- **Health / Africa:** HIV prevention drug lenacapavir reaches Zambia at
  about $40 per person per year — a twice-yearly injection, nearly 100%
  effective.
- **Sport:** Isack Hadjar takes his first Formula 1 pole position at the
  Abu Dhabi Grand Prix.

## How it runs

`main.ts` (Node 22, standard library only) reads `entry.png` from its own
directory, checks that it is a real PNG of at most 1 MiB and 1024×1024
pixels, then copies it byte-for-byte to
`$MAKEFUN_OUTPUT_DIR/entry.png` (default `/output`) and verifies the copy
is identical. Run it locally with:

```sh
mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts
```

## License

MIT — see [LICENSE](LICENSE).
