# 音效与声音转场索引 / SFX and transitions

774 条：730 个 SFX + 44 个声音转场，68 类，时长 0.010–45.000s。逐项的 ID/试听链接、类别、时长、来源、许可与本地依据按来源包列在文末 Detail Files 的 12 个明细文件里。主索引（音乐、短音乐句、类别全表、覆盖边界）见 [INDEX.md](INDEX.md)。

## 怎么找 / How to search

优先用脚本检索，不要整表读入。在已安装 skill 目录下：

- `node scripts/audio-library.mjs search whoosh --limit 8`
- `node scripts/audio-library.mjs list --kind sfx|transition --category paper-book`
- `node scripts/audio-library.mjs show <id>`
- `node scripts/audio-library.mjs recommend --style B6 --beat opening --limit 3`
- `node scripts/audio-library.mjs export --ids <id,...> --out <dir>`

机器可读的同一数据（含标签、哈希、署名要求、QA）在 [catalog.json](catalog.json)，程序化筛选读它，不要整表读入上下文。核对某个具体 ID、某类别下全部条目或某条许可时，再打开对应明细文件或 grep 它。

44 个声音转场 = `ui-transition` 30（kenney-interface）+ `whoosh` 13（artisticdude-swishes）+ `erase` 1（fupi-erase）；其余 730 条为 SFX。最大的类别：`impact` 108、`ui-feedback` 70、`digital-game` 62、`keys-locks-door` 52、`paper-stationery` 44、`money-foley` 38、`general-misc` 37、`footstep` 33、`ui-transition` 30；68 类的完整计数在 [INDEX.md](INDEX.md) 的 SFX coverage 表。

## 许可 / Licenses

740 条 CC0-1.0（无强制署名）、28 条 CC-BY-4.0、6 条 CC-BY-3.0。标 CC BY 的 34 条须保留指定署名、许可链接与实际改动说明，指定署名文字见 [CREDITS.md](CREDITS.md)。需署名条目只来自 6 个来源包：antoine-nature 23 条与 horse-gallop 5 条为 CC-BY-4.0；bf-cartoon-bounce 1 条、joedeshon-slide-whistle 1 条、record-scratch 1 条、kevin-rimshot 3 条为 CC-BY-3.0。其余 28 个来源包全部 CC0-1.0。明细文件里每个来源包的来源链接与许可在该节开头写一次，该节全部条目相同（horse-gallop 5 条作者不同，逐条列出）。

## Detail Files

34 个来源包按 catalog.json 中 sfx+transition 的顺序分在 12 个明细文件里，都在 skill 根目录 `~/workspace/custom-skills/directing-stickman-videos/` 下，逐项列 ID/试听链接、类别、时长，节首给出来源与许可；未注明 CC BY 的均为 CC0-1.0。需要核对具体条目时用 `muse.read` 打开对应一个，或 grep 全部 `b-audio-library-sfx-*.md` 找 ID；日常选音用上面的脚本。

- [b-audio-library-sfx-01-kenney-interface.md](../../../../b-audio-library-sfx-01-kenney-interface.md) — kenney-interface 100 条：ui-feedback 70 + ui-transition 30。
- [b-audio-library-sfx-02-kenney-impact-a.md](../../../../b-audio-library-sfx-02-kenney-impact-a.md) — kenney-impact 上半 64 条：footstep 23 + impact 41。
- [b-audio-library-sfx-03-kenney-impact-b.md](../../../../b-audio-library-sfx-03-kenney-impact-b.md) — kenney-impact 下半 64 条，全部 impact。
- [b-audio-library-sfx-04-kenney-rpg-whoosh.md](../../../../b-audio-library-sfx-04-kenney-rpg-whoosh.md) — kenney-rpg 51、artisticdude-swishes whoosh 13、fupi-erase 1、kresiek-amb-outside 1。
- [b-audio-library-sfx-05-kenney-digital-antoine.md](../../../../b-audio-library-sfx-05-kenney-digital-antoine.md) — kenney-digital 62、aeva-boing 1、antoine-nature 23（CC-BY-4.0，需署名）。
- [b-audio-library-sfx-06-small-packs-a.md](../../../../b-audio-library-sfx-06-small-packs-a.md) — 小型包 A 共 23 条：antum-bicycle-horn 1、antum-fire 1、bart-squeak-toys 4、bf-cartoon-bounce 1（CC-BY-3.0）、expl0it3r-applause 1、ez-boings 3、isaiah-birds 1、joedeshon-slide-whistle 1（CC-BY-3.0）、kerzoven-cat 6、looneybits-car-door 2、looneybits-engine-start 2。
- [b-audio-library-sfx-07-owlish-a.md](../../../../b-audio-library-sfx-07-owlish-a.md) — owlish-home-202 A 67 条：camera-foley、cloth-foley、drinking-foley、keys-locks-door。
- [b-audio-library-sfx-08-owlish-b.md](../../../../b-audio-library-sfx-08-owlish-b.md) — owlish-home-202 B 65 条：kitchen-foley、household-misc、money-foley。
- [b-audio-library-sfx-09-owlish-c.md](../../../../b-audio-library-sfx-09-owlish-c.md) — owlish-home-202 C 70 条：paper-stationery、phone-foley、plastic-foley、velcro-foley。
- [b-audio-library-sfx-10-rubberduck-general-a.md](../../../../b-audio-library-sfx-10-rubberduck-general-a.md) — pauliuw-dog 9 + rubberduck-general-100-2 A 50 条（air-movement 到 metal-foley）。
- [b-audio-library-sfx-11-rubberduck-general-b.md](../../../../b-audio-library-sfx-11-rubberduck-general-b.md) — rubberduck-general-100-2 B 50 条（general-misc 到 wood-foley）。
- [b-audio-library-sfx-12-water-and-small-packs-b.md](../../../../b-audio-library-sfx-12-water-and-small-packs-b.md) — rubberduck-water-40 40 条 + 小型包 B 20 条：starninjas-crowd 1、supergeek-laughter 1、venn-evil-laugh 1、yaroslav-car-pass 1、ylmir-rain 4、horse-trotting 1、horse-gallop 5（CC-BY-4.0）、the-shop 2、record-scratch 1（CC-BY-3.0）、kevin-rimshot 3（CC-BY-3.0）。
- [INDEX.md](INDEX.md)（与本文件同目录）— 主索引：31 首背景音乐、85 条短音乐句、68 类完整计数、覆盖边界。选音乐或看类别全貌时用 `muse.read` 打开。
- [catalog.json](catalog.json)（与本文件同目录）— 全部素材机器可读目录：标签、时长、哈希、来源、许可与署名要求。程序化筛选时读，不要整表读入。
- [CREDITS.md](CREDITS.md)（与本文件同目录）— 需署名的音乐及音效的指定署名文字。用了 CC BY 素材、写成片署名/改动说明时用 `muse.read` 打开。
