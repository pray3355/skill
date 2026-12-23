# B 模式声音素材库 / B audio library

已附带 774 个音效/声音转场、31 首背景音乐，另有 85 条短音乐句。可离线搜索、按 B1–B9 画风/剧情动作推荐并按需导出，无需账户或付费调用。优先用脚本检索（在已安装 skill 目录下）：`node scripts/audio-library.mjs recommend --style B6 --beat opening --limit 3`、`search whoosh --limit 8`、`list --kind music` / `list --category paper-book`、`show <id>`、`export --ids <id,...> --out <dir>`。逐项清单不在本页：见文末 Detail Files，不要整表读入。

音效为 730 个 SFX + 44 个声音转场（740 条 CC0、28 条 CC BY 4.0、6 条 CC BY 3.0）。85 条短音乐句不计入音效或完整配乐。编号变体是不同录音，不表示同样数量的剧情概念。

完整使用方法见 [声音库说明](../../references/b-audio-library.md)，逐项许可见 [catalog.json](catalog.json)，需署名的音乐及音效见 [CREDITS.md](CREDITS.md)。CC0 无强制署名；CC BY 3.0/4.0 需保留指定署名、许可链接与实际改动说明。素材商用/修改/再分发按各项许可执行。

没有独立统计当前热门榜单；以熟悉的喜剧配乐和适合故事的声音用途策展，禁止将每个文件标成“爆款音效”。没有把电影/游戏片段或来源不明梗音混入。

## 快速选曲 / Curated starting points

| 用途 | 候选 |
|---|---|
| Meme / 喜剧 / 小计谋 | Monkeys Spinning Monkeys · Sneaky Snitch · Fluffing a Duck · Meatball Parade · Merry Go |
| 温暖日常 / 咖啡馆 | Morning · BossaBossa · Easy Lemon · Impact Moderato |
| 恐怖 / 压力 / 侦查 | Classic Horror 1 · Darkest Child · Decisions · Investigations |
| 神话 / 古代氛围 / 史诗 | Temple of the Manes · Teller of the Tales · Five Armies · Hitman |
| 像素 / 街机 | Bit Quest · 8bit Dungeon Boss · Ambler |
| 白板 / 信息解释 | Cipher · Getting it Done · Easy Lemon |

先按故事试听，不默认给每条影片铺同一首音乐。

## 背景音乐 / Music

31 首全部为 CC-BY-4.0，需署名（见 [CREDITS.md](CREDITS.md)）。

| ID | 曲名 / Listen | 用途 | 时长 |
|---|---|---|---:|
| `bgm-carefree` | [Carefree](audio/music/bgm-carefree.mp3) | 日常说明、友善开场、积极结尾 | 205.1s |
| `bgm-classic-horror-1` | [Classic Horror 1](audio/music/bgm-classic-horror-1.mp3) | 诡异线索、悬念转折、低密度紧张感 | 90.6s |
| `bgm-fluffing-a-duck` | [Fluffing a Duck](audio/music/bgm-fluffing-a-duck.mp3) | 卡通失误、快速动作喜剧；原文件含两个小版本 | 67.4s |
| `bgm-heartbreaking` | [Heartbreaking](audio/music/bgm-heartbreaking.mp3) | 落空、失落、短暂情绪回落 | 96.0s |
| `bgm-investigations` | [Investigations](audio/music/bgm-investigations.mp3) | 疑点揭示、搞怪侦查、对白下的好奇感 | 93.5s |
| `bgm-local-forecast-elevator` | [Local Forecast - Elevator](audio/music/bgm-local-forecast-elevator.mp3) | 尴尬等待、冷面反转；源文件刻意做成劣质电梯广播音色 | 189.2s |
| `bgm-marty-gots-a-plan` | [Marty Gots a Plan](audio/music/bgm-marty-gots-a-plan.mp3) | 小聪明计划、铺垫到揭晓的动作喜剧 | 168.1s |
| `bgm-monkeys-spinning-monkeys` | [Monkeys Spinning Monkeys](audio/music/bgm-monkeys-spinning-monkeys.mp3) | 荒诞日常、轻喜剧动作、轻松反转 | 125.1s |
| `bgm-morning` | [Morning](audio/music/bgm-morning.mp3) | 温暖落点、平静叙述、安静晨间 | 153.3s |
| `bgm-scheming-weasel-faster` | [Scheming Weasel (faster version)](audio/music/bgm-scheming-weasel-faster.mp3) | 加速计划、快速蒙太奇、狡黠预备动作 | 89.1s |
| `bgm-sneaky-snitch` | [Sneaky Snitch](audio/music/bgm-sneaky-snitch.mp3) | 鬼祟计划、偷看、调查中的笑点 | 136.6s |
| `bgm-volatile-reaction` | [Volatile Reaction](audio/music/bgm-volatile-reaction.mp3) | 史诗冲突、紧张升级、短促战斗；旁白时需降音量 | 165.4s |
| `bgm-8bit-dungeon-boss` | [8bit Dungeon Boss](audio/music/bgm-8bit-dungeon-boss.mp3) | 像素战斗、关底对决、游戏失误笑点 | 172.0s |
| `bgm-ambler` | [Ambler](audio/music/bgm-ambler.mp3) | 短段落切换、轻快任务、90年代游戏式铺垫 | 46.3s |
| `bgm-bit-quest` | [Bit Quest](audio/music/bgm-bit-quest.mp3) | 像素冒险、探索、任务推进、游戏式解释 | 192.1s |
| `bgm-bossabossa` | [BossaBossa](audio/music/bgm-bossabossa.mp3) | 温暖咖啡馆、都市日常、较轻的爵士律动 | 167.3s |
| `bgm-cipher` | [Cipher](audio/music/bgm-cipher.mp3) | 知识解释、科技信息、工作流程、节奏蒙太奇 | 231.3s |
| `bgm-darkest-child` | [Darkest Child](audio/music/bgm-darkest-child.mp3) | 怪异童话、悬疑危机、隐约不安 | 238.7s |
| `bgm-decisions` | [Decisions](audio/music/bgm-decisions.mp3) | 选择前的压力、秘密揭示、低频悬念 | 88.6s |
| `bgm-easy-lemon` | [Easy Lemon](audio/music/bgm-easy-lemon.mp3) | 轻松解释、温和叙述、少抢对白的背景 | 126.4s |
| `bgm-five-armies` | [Five Armies](audio/music/bgm-five-armies.mp3) | 集结、战场、连续升级的史诗大场面 | 155.8s |
| `bgm-getting-it-done` | [Getting it Done](audio/music/bgm-getting-it-done.mp3) | 干净电子节奏、操作步骤、效率与完成感 | 209.8s |
| `bgm-hitman` | [Hitman](audio/music/bgm-hitman.mp3) | 强者登场、冲突升级、历史或神话动作场面 | 200.8s |
| `bgm-impact-moderato` | [Impact Moderato](audio/music/bgm-impact-moderato.mp3) | 松弛日常、暖色生活场景、慢节奏解释 | 75.7s |
| `bgm-jaunty-gumption` | [Jaunty Gumption](audio/music/bgm-jaunty-gumption.mp3) | 90年代游戏式轻快喜剧、信息列举、利落动作 | 118.4s |
| `bgm-meatball-parade` | [Meatball Parade](audio/music/bgm-meatball-parade.mp3) | 快速喜剧追逐、越忙越乱、轻快蒙太奇 | 204.9s |
| `bgm-merry-go` | [Merry Go](audio/music/bgm-merry-go.mp3) | 笨拙失误、老式闹剧、动作连锁反应 | 120.4s |
| `bgm-quirky-dog` | [Quirky Dog](audio/music/bgm-quirky-dog.mp3) | 古怪日常、繁琐办事、冷幽默蒙太奇 | 148.5s |
| `bgm-sneaky-adventure` | [Sneaky Adventure](audio/music/bgm-sneaky-adventure.mp3) | 诈骗小计划、潜行、一步步推进的小阴谋 | 73.4s |
| `bgm-teller-of-the-tales` | [Teller of the Tales](audio/music/bgm-teller-of-the-tales.mp3) | 古代故事开场、旅行、平静的历史叙述；古代感配乐而非历史考据复原 | 212.4s |
| `bgm-temple-of-the-manes` | [Temple of the Manes](audio/music/bgm-temple-of-the-manes.mp3) | 古代神庙、希腊神话氛围、神秘仪式；古代感配乐而非历史考据复原 | 155.6s |

## 音效类别 / SFX coverage

68 类、共 774 个文件。按类别检索：`node scripts/audio-library.mjs list --category <类别>`。

| 类别 文件数 | 类别 文件数 | 类别 文件数 |
|---|---|---|
| `air-movement` 3 | `ambience` 1 | `animal-cat` 6 |
| `animal-dog` 9 | `blade-action` 6 | `bubble-pop` 3 |
| `camera-foley` 3 | `cloth-foley` 7 | `cloth-leather` 11 |
| `comedy-boing` 5 | `comedy-horn` 1 | `comedy-laughter` 2 |
| `comedy-percussion` 3 | `comedy-squeak` 4 | `comedy-whistle` 1 |
| `construction-ambience` 1 | `crowd-applause` 1 | `crowd-shouting` 1 |
| `digital-game` 62 | `door-foley` 5 | `door-wood` 9 |
| `drinking-foley` 6 | `erase` 1 | `fire` 1 |
| `foliage-foley` 6 | `footstep` 33 | `footsteps` 9 |
| `footsteps-grass` 9 | `general-ambience` 4 | `general-misc` 37 |
| `glass-foley` 6 | `horse-hoof-foley` 6 | `household-misc` 3 |
| `impact` 108 | `indoor-appliance-ambience` 2 | `keys-locks-door` 52 |
| `kitchen-foley` 24 | `machine-ambience` 4 | `metal-foley` 8 |
| `metal-prop` 5 | `money` 2 | `money-foley` 38 |
| `nature-ambience` 2 | `nature-birds` 1 | `nature-stream` 3 |
| `object-foley` 2 | `paper-book` 8 | `paper-stationery` 44 |
| `phone-foley` 3 | `plastic-foley` 20 | `record-scratch` 1 |
| `slime-squish` 16 | `stone-foley` 3 | `switch-foley` 2 |
| `traffic-ambience` 1 | `ui-feedback` 70 | `ui-transition` 30 |
| `vehicle-door` 2 | `vehicle-engine` 2 | `vehicle-passby` 1 |
| `velcro-foley` 3 | `water-ambience` 8 | `water-splash` 15 |
| `weather-rain` 6 | `weather-storm` 2 | `weather-thunder` 1 |
| `whoosh` 13 | `wood-foley` 7 | |

## 短音乐句 / Musical stingers

85 条（Kenney Music Jingles，NES/HIT/PIZZI/SAX/STEEL 五组，全部 CC0-1.0）。这些是短落点/揭示候选，不是完整背景乐，不为每次切镜自动播放。

## 当前边界 / Coverage limits

- No clean cafe/restaurant walla without recognizable speech/music acquired in this gap-fill.
- No neutral quiet indoor roomtone acquired: available indoor beds are specifically drinks-fridge hum/drone.
- No horse whinny or complete carriage creak/wheel recording acquired; hoof Foley should not be labelled as carriage audio.
- No branded meme/film/audio rip; record scratch is a separately author-licensed original.

循环候选需试听接缝，来源标 loop 不代表任何剪点都无缝。技术解码不代替实际混音试听。原音频保留源电平，不能按源音量直接多层叠加。

## Detail Files

- [SFX-INDEX.md](SFX-INDEX.md)（与本文件同目录）— 774 条音效/声音转场的逐项清单：ID/试听链接、类别、时长、来源、许可。需要核对某个具体 ID、类别下的全部条目或某条的许可时，用 `muse.read` 打开或直接 grep 该文件；日常选音先用脚本 `search/list/show` 或 [catalog.json](catalog.json)。
- [STINGERS-INDEX.md](STINGERS-INDEX.md)（与本文件同目录）— 85 条短音乐句的逐项清单：ID/试听链接、时长、来源与许可。挑具体落点/揭示短句时用 `muse.read` 打开或 grep。
- [catalog.json](catalog.json)（与本文件同目录）— 全部素材的机器可读目录：标签、时长、哈希、来源、许可与署名要求。脚本检索的底层数据；需要程序化筛选时读它，不要整表读入上下文。
- [CREDITS.md](CREDITS.md)（与本文件同目录）— 需署名的音乐及音效的指定署名文字。用了 CC BY 素材、写成片署名/改动说明时用 `muse.read` 打开。
