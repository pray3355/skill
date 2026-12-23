# Lemo-Opuscar

**99 种影片风格，交给你的编程 agent。挑一个风格，带上你的故事，agent 用代码把整支片做出来。**

[▶ 打开中文画廊](https://lemomo-ai.github.io/lemo-opuscar/zh/) · [English README](README.md) · [English gallery](https://lemomo-ai.github.io/lemo-opuscar/) · 官方仓库：[github.com/lemomo-ai/lemo-opuscar](https://github.com/lemomo-ai/lemo-opuscar) · 作者 Lemomo（[@lemomo_ai](https://x.com/lemomo_ai)）

**本插件为 Claude 专用。** 这一版经 Claude Fable 5.2 审计和改进，风格是按 Claude Opus 5.5 调出来的；Claude Fable、Opus、Sonnet 都能用，推理强度（effort）建议选 **high**（在 Claude Code 里输入 `/effort high`）。其他模型适配度不高，不保证做出同样的效果，请谨慎使用；用别的引擎改编风格时要说明这一点。

**这一份已经打包在 skill 文件夹里。** 完整的库（指南、`core/`、`styles/`）就在这里，`SKILL.md` 是入口：它把 `$LIB` 设为这个文件夹，列出已装好的 setup 和本地限制（比如 Playwright 的 Chromium、配音/音乐包）。上游的插件/clone 安装、更新和卸载步骤在 `readme-catalogue-and-upstream.md`，不是这一份的运行方式。做片子的工作流规则在 `AGENTS.md`，开工前先读它。

## 怎么用

1. **挑一个风格。** 在[画廊](https://lemomo-ai.github.io/lemo-opuscar/zh/)里按画面像什么去找，或者按你要做的东西搜：科普、发布、新闻、MV。本地索引是 `styles/README.md`。
2. **看它的 demo。** 每个风格都有一支用代码做的短片，风格页里还有静帧、适合做什么，以及 agent 会照着做的 `STYLE.md`。
3. **告诉你的 agent。** 用一句话说，风格用中文名、英文名或文件夹名都行；还可以加上时长、旁白的声音，或者你自己的照片和音乐：

```text
用霓虹灯管风格给我做一支关于我家咖啡园的片子。
用油画厚涂风格做一支 30 秒的片子，讲我家那只每天在窗台等我下班的橘猫。
用点云测绘风格做一支 40 秒的片子，讲我们镇后山那座废弃的采石场，数据用公开的激光扫描。
```

还没想好也没关系：上游装成 skill 时，输入 `/lemo-opuscar:lemo-opuscar` 直接启动。它先问你用什么语言，再问这次想做什么：用库里的风格做片、把风格改成你自己的，或者用你存过的风格。它开工前只问你一次：主题里它定不了的事；你有没有自己的**配音、音乐或其他素材**；要不要先看**分镜故事板**（要看的话，它会停一次，给你看用真实风格画出来的关键镜头；不看就直接做完成片）。

然后 agent 会读三份指南，像一个小工作室一样开工。指南是英文写给 agent 看的，你用中文跟它说就行，片子的配音和字幕默认跟你用的语言一致。

| 文件 | 给 agent 的东西 |
|---|---|
| [`DIRECTOR.md`](DIRECTOR.md) | 怎么导：故事、声音、节奏、镜头、表演、自检 |
| [`TECHNIQUE.md`](TECHNIQUE.md) | 怎么做：逐帧渲染、配音、配乐、混音 |
| `styles/<风格>/STYLE.md` | 这个风格长什么样、听起来什么样；故事由你定 |

每一支片子都是 agent 写代码导演、作画、配乐、混音的：Canvas 和 WebGL 页面逐帧渲染，用免费采样库写的原创配乐，TTS 语音合成配音。不用视频生成，也不用素材库画面——例外是剪辑纪实类用真实影像、文件和数据剪成的风格，以及下面三种人物靠你提供的生图工具画的 ✦ 风格。

## 开始之前

- 一支片子 agent 大约要做 **30–60 分钟**，token 用量不小。
- 需要 **Node 20+、ffmpeg 7+ 和 Python 3.11+**（或 [uv](https://docs.astral.sh/uv/)），其余由 agent 安装。Ubuntu 24.04 自带的 ffmpeg 是 6.1，版本太旧，请换成[静态版](https://johnvansickle.com/ffmpeg/)。
- **三种风格的人物要用生图工具画，需要你自己提供**（黑白漫画分格、文字闪切、搞笑历史卡通，在[风格索引](styles/README.md)里标 ✦）：登录了能生图账号的 [Codex CLI](https://github.com/openai/codex)，或者你手上别的生图工具。没有的话这三个风格没法开始；其余风格都用不到。
- **默认输出 1920×1080、24 fps**（有些风格自带帧率，比如 30 fps），其他尺寸可以指定。竖屏 9:16 不是默认，构图要为它重新导演。

## 改成你自己的风格

每个人想要的都不一样：有自己的品牌色、logo、IP 和账号调性。你可以把库里的风格改成只属于你的，或者从空白做一个库里没有的，走的就是往库里加新风格的流程。一句话直接说：「我想把**浮世绘**风格改成我自己的版本」或者「从空白开始，做一个黑板粉笔画的风格，暖一点、慢一点」。五步：一个问题一个问题定方案，看汇总点头，先看一张用真实代码画的风格图（改库里风格的，左边原版、右边你的并排），一支 15–30 秒的 demo 片，满意了再固化。固化以后风格存在 `~/lemo-my-styles/<名字>/`，像库里的风格一样叫它的名字，挑风格时排在最前面；库更新、重装 skill、卸载都不会动它们。全文见 [`MY-STYLES.md`](MY-STYLES.md) 和 `readme-catalogue-and-upstream.md`。

## 风格

99 种风格，按画面像什么分成 15 类。中文名、文件夹、中文 demo 片名和时长见 `readme-zh-catalogue.md`；英文名和画廊链接见 `readme-catalogue-and-upstream.md` 与 `styles/README.md`。

1. **剪辑纪实**（8）— 用真实影像、文件和数据剪成：字幕新闻、新闻片、蒙太奇、电视包装。
2. **绘画插画**（5）— 一笔一笔画出来的画面：蜡笔、水彩、油画、钢笔淡彩、彩铅。
3. **速写板书**（7）— 边讲边画：白板、黑板粉笔、马克笔、视觉笔记、火柴人。
4. **传统工艺**（7）— 老手艺的样子和节奏：水墨、皮影、浮世绘、剪纸、彩窗、金箔。
5. **印刷版画**（8）— 油墨压进纸里：孔版、网点、木刻、铜版、丝印、拼贴。
6. **平面排版**（8）— 平面图形和字当主角：瑞士网格、片头字幕、象形符号、剪影。
7. **线稿图解**（8）— 干净的线稿讲清东西怎么运转：蓝图、剖视、说明书、爆炸图。
8. **卡通动画**（6）— 经典卡通画风的角色：30 年代橡皮管、80 年代赛璐璐、情景喜剧、漫画分格。
9. **电子游戏**（4）— 游戏的画面和节奏：像素 RPG、2.5D 像素、微游戏、综艺。
10. **胶片录像**（5）— 媒介本身的质感：默片、录像带、CRT 终端、胶片直刻、双重曝光。
11. **屏幕界面**（6）— 在屏幕里讲：发布会、实机界面、全息、表格、桌面卡片。
12. **发光线条**（5）— 用光画出来的画面：霓虹灯管、电路走线、萤火、流线、示波器。
13. **立体微缩**（8）— 真 3D 场景和小世界：积木、立体书、移轴小城、玻璃、微缩景观。
14. **仪器实证**（8）— 透过仪器看：卫星、激光扫描、显微镜、X 光、热成像，每个数字都有出处。
15. **数据地图**（6）— 把数字和地方画出来：图表、地图、实物数据、模型、模拟。

库里还有 **OPUSCAR 98**（1927–2025，6 分 31 秒，一个 Clawd 走过 98 部最佳影片，每一部换成贴合那部电影的画风）和每到星数里程碑做的感谢片；中文链接和片名见 `readme-zh-catalogue.md`。

## 关于

**Lemomo**，更多信息见其 [GitHub 主页](https://github.com/lemomo-ai)。**这不是一个 awesome 合集。** 这里的片子都是作者自己用 Claude Opus 5.5 做的，只有两种风格来自外部贡献：孟菲斯微缩景观（[@EianLu](https://x.com/EianLu) 提供）和蜡笔立体世界（[@2nd1st](https://github.com/2nd1st) 提供）。

## 授权

**LemoLab × Claude Opus 5.5** 出品。哪个文件适用哪种协议，以 [`LICENSE`](LICENSE) 为准；各协议全文在 [`LICENSES/`](LICENSES)，[`REUSE.toml`](REUSE.toml) 按文件逐一列出同样的规则，细节见 `readme-catalogue-and-upstream.md`。简单说：

- **代码**：[MIT 协议](LICENSES/MIT.txt)。`core/`、`tools/`、`styleboard/` 里的代码，`plugin/` 里的脚本，各样片的代码，以及随这些代码一起的数据、配置和 `CREDITS`（像素小人录屏的代码画出的 Clawd 和 Claude 应用界面不在此授权内，见 [`LICENSE`](LICENSE)）。
- **文档**：[CC BY-NC 4.0](https://creativecommons.org/licenses/by-nc/4.0/deed.zh-hans)。全部 Markdown 文件（各风格的 `STYLE.md`、`DEMO.md`，各份指南等）和生图提示词。可以非商用地转载和改编；须署名 **Lemo-Opuscar by Lemomo (LemoLab)**，附本仓库链接和协议链接，改动过的须注明。在这个协议之外，另外给你和与你一起做这支片子的人（员工、外包、客户）一项全球范围、免版税、非独占、不可撤销的许可：为了做自己的片子（商用片、给客户做的片子都算）阅读、照做、复制和改编这些文档，并把文档或改编后的版本放进你为这支片子交付的项目文件；把风格改成你自己的风格也算在内。这项额外许可不包括在上述人员和交付文件之外把文档或改编后的版本分享给别人，也不包括出售；除此之外的任何商用都需要商用授权：[lemomo.studio@gmail.com](mailto:lemomo.studio@gmail.com)。**不要分享或出售风格文档。**
- **样片视频及其海报、静帧、字幕，以及由样片做成的图片**（`styles/`、`docs/`、画廊页和 Releases 中的）：[CC BY 4.0](https://creativecommons.org/licenses/by/4.0/deed.zh-hans)，项目有权授权的部分可转载、改编和商用，署名同上。其中的第三方影像、照片、卫星图、音乐和地图沿用各自的授权（见该片的 `CREDITS`）；OPUSCAR 98、感谢片和像素小人录屏里的 Clawd 是 Anthropic 的角色，不在此授权内；片中出现的第三方产品界面、名称和 logo 也不在此授权内。
- **两种外部贡献的风格**：条款相同，作者已书面同意，商用授权也包括在内。署名时连作者一起写：*Memphis Diorama by EianLu, in Lemo-Opuscar by Lemomo (LemoLab)*、*Crayon World 3D by 2nd1st, in Lemo-Opuscar by Lemomo (LemoLab)*。
- **你用本库做出的片子**：归你自己，可以商用，无须署名、无水印（愿意写一句「用 Lemo-Opuscar 制作」作者会很高兴）；片子里用到的第三方素材沿用各自的条款，你在自己片子里使用的素材由你负责。
- **第三方素材**：沿用各自的授权：`core/fonts/` 里的字体（OFL）、`core/assets/polyhaven/` 里的 Poly Haven 模型和贴图（CC0）、工具包下载的采样库（见 [`core/audio/INSTRUMENTS.md`](core/audio/INSTRUMENTS.md)），以及各样片里的影像、照片、数据、地图和音乐（见各样片的 `CREDITS`）。复用前请核对原始来源的许可条件。
- **有六段配音不在 CC BY 4.0 范围内**：黑板粉笔、电路板、桌面卡片穿梭、等距小人场景、刮版画长镜头的旁白（微软 Edge TTS，在线服务），以及电视新闻包装的旁白（豆包 TTS，受火山引擎条款约束）。不要把配音抽出来或用到别的作品里；复用旁白须依据对应服务条款或另行取得许可，整片分享也适用。你自己的片子请用 Kokoro（默认）或你有权使用的声音。
- **2.0.0 的授权变化**：从 2.0.0 起用 Claude Fable 5.2 全面更新了风格库，更新后的文档改用 CC BY-NC 4.0（如上）；代码仍是 MIT，你做的片子仍归你。2.0.0 之前已发布的版本（包括已有的 fork）仍按原来的协议。为什么改：有人把风格库打包进收费产品出售；改授权是为了让它对所有人保持免费。

## Detail Files

- `readme-zh-catalogue.md` — 99 种风格的中文目录（中文名、文件夹、中文 demo 片名与时长，按 15 类），中文画廊与原 README 图片路径规律，OPUSCAR 98 与感谢片的中文链接，上游最新消息（2026-10-22 至 2026-11-26），中文版示例图、协议链接和 LemoLab 其他项目。用中文名选风格、查 demo 片名/时长或中文链接时用 `muse.read` 打开。
- `readme-catalogue-and-upstream.md` — 英文全目录（名称、文件夹、画廊链接），自定义风格五步全文，上游安装/更新/卸载命令，OPUSCAR 98 与感谢片，授权细节（含商用授权范围与排除项）。选风格、改风格、查上游 setup 或授权问题超出上面摘要时打开。
- `SKILL.md` — 这一份打包副本在这里实际怎么运行（`$LIB`、setup 状态、本地限制）。做任何片子先打开。
- `AGENTS.md` — 做片子的工作流规则（风格清单、brief、treatment 先行、文件放哪）。
- `DIRECTOR.md` / `TECHNIQUE.md` / `MY-STYLES.md` — 制作中 agent 照着做的导演、搭建和自定义风格指南。
- `styles/README.md` — 本地风格索引；`styles/<slug>/STYLE.md` — 一种风格的固定规则。
- `peta-gaya.md` — 本地评估（2026-12-14）：哪些风格适合这个用户竖屏 1080×1920 的 Remotion + three.js 流程，63 bisa、29 adaptasi、7 sulit。给用户推荐风格时打开。
- `ringkasan.md` — 本地分析（2026-12-14）：内容、授权、setup 脚本安全性和与用户流程的契合度。
- `LICENSE` / `LICENSES/` / `REUSE.toml` — 权威授权文本，逐文件。
