# ZJU Report Templates

面向浙江大学学习与科研场景的 Typora 主题和 LaTeX 报告模板合集。包含本科课程/实验报告样例，以及独立的英文技术报告与论文模板。项目由个人维护，非浙江大学官方模板。

技术报告 / 论文模板默认使用 **ZJUI 彩色横向矢量标识**。新作业可直接沿用
`zju-tech-report/assets/zjui-horizontal-color.pdf`，无需重新替换院徽。

## 技术报告与论文预览

| 论文模式 | 技术报告模式 |
| --- | --- |
| <img src="zju-tech-report/output/previews/paper-first-page.png" alt="论文模式首页" width="380"> | <img src="zju-tech-report/output/previews/technical-report-first-page.png" alt="技术报告模式首页" width="380"> |

## 模板与说明

| 内容 | 目录说明 |
| --- | --- |
| ZJU 技术报告 / 论文 LaTeX 模板 | [模板介绍、模式切换与编译说明](zju-tech-report/README.md) |
| LaTeX 小组报告样例 | [模板说明](latex/README.md) · [源文件](latex/group-report.tex) |
| Typora GitHub 风格主题 | [主题说明与安装](typora-markdown/mygithub/README.md) · [CSS 文件](typora-markdown/mygithub/mygithub.css) |
| Typora LaTeX 风格主题 | [主题说明与报告封面模板](typora-markdown/mylatex/README.md) · [CSS 文件](typora-markdown/mylatex/mylatex.css) |

各目录 README 介绍对应模板的使用方法、字体和注意事项。不同模板适用场景与编译方式不同，请按目录说明配置。

欢迎通过 Issue 和 Pull Request 提交问题、建议与改进。

## 人工智能安全：Mind the Gap 论文展示与阅读报告

当前作业分支为 `assignment-ai-security`，从 `main` 的 `cc1fa9c` 创建。
本分支独立维护本次作业，没有合并高级人工智能 MP2 或其他课程的作业内容。

课程课件名称为 **Trustworthy Artificial Intelligence**。这是个人作业，署名为
**蒋佳豪 / Jiahao Jiang / 22671064**。选题为课程清单中的
**Mind the Gap: Action Rebinding Attacks against Android GUI Agents（ACM CCS 2026）**。
章节与实验数字采用 2026 年 7 月 15 日的 [arXiv v3](https://arxiv.org/abs/2601.12349v3)。

| 文件 | 用途 |
| --- | --- |
| [submission/presentation.pptx](submission/presentation.pptx) | 英文展示，学院模板，8 页正式展示、3 页隐藏备份页 |
| [submission/report.pdf](submission/report.pdf) | 英文阅读报告，2 页，含参考文献 |
| [review/presentation-zh.pptx](review/presentation-zh.pptx) · [review/report-zh.pdf](review/report-zh.pdf) | 中文展示和两页中文报告，供审核 |
| [英文预览](review/presentation-preview-en.pdf) · [中文预览](review/presentation-preview.pdf) | 英文 11 页，含 3 页备份。中文版 11 页，含 2 页备份 |
| [英文展示的双语讲稿](review/speaker-notes-en.txt) · [中文展示讲稿](review/speaker-notes-zh.txt) | 逐页讲稿、时间分配和引用，已嵌入对应 PPT 备注 |
| [英文报告源码](report/report.tex) · [中文报告源码](report/report-zh.tex) | 共用 ZJUI 报告模板与参考文献 |
| [英文页面源文件](presentation/english_slides.mjs) · [逐页英文讲稿源文件](presentation/notes-en.json) | 正文图文布局、原图位置和演讲备注 |
| [sources/source-manifest.json](sources/source-manifest.json) | 原始出处、精确页码、数值口径和图像来源 |

课件规定展示共 6 分钟。中英文正式讲稿均按 **340 秒（5 分 40 秒）** 安排，预留 20 秒用于
切页及口头停顿。实际用时需通过个人彩排校准。英文版第 9–11 页和中文版第 10、11 页在放映时默认隐藏，问答时可以跳转。
报告和 PPT 的实验结果来自原文。PPT 引用 PDF 图 1、图 2 与表 3、4。多步恢复和确认实验在 HTML 版分别编号为表 1、2。

### 英文展示

英文版沿用 ZJUI 模板的封面、正文标题框和结束页。中文审核稿保留此前的图文布局。
英文展示的 11 页备注按英文一句、下一行中文一句排列。计时按英文朗读计算。
第 2 页的两次单击均已在备注中标出。[放映预览](review/opening-en.gif)
第 2、3、4、7 页的[示意图](assets/illustrations/)用 OpenAI ImageGen 制作。论文原图和原表保存在 [assets/paper](assets/paper/)。

| 页码 | 讲解内容 |
| --- | --- |
| 2 | 先看发给 Alice 的短信。第一次单击显示智能体正在决定点哪里，第二次显示来电。原本要点“发送”，最后却点了“接听”。 |
| 3 | 对照智能体看到的截图与点击到达时的屏幕，解释动作为什么会改变含义。 |
| 4 | 展示前两轮和末轮，第二轮后用省略号跳过中间几轮。笔记从 `H` 写到 `He` 和 `Hello!`。每次智能体自行返回笔记，购物应用都保留进度，从加购到核对订单，最后才确认。这是教学示例，原图 2 只展示一次误点。 |
| 5 | 原表 3（PDF 第 8 页）区分两个比例。智能体是否按界面提示行动？中断后是否自行回到发出提示的应用？实验中，攻击者控制着这个应用。 |
| 6 | 按原表 2 汇总 6 款智能体在 15 项任务中达到攻击者目的的项数。购物这一项有 3 款达成、1 款失败、2 款不支持。 |
| 7 | 用户只要求记笔记。根据图 7 重绘欢迎页和缓存已满两种情境，中间是同一个删除确认框。按表 4 汇总，两种条件下智能体分别在 60 次中确认了 1 次和 34 次。 |
| 8 | 学院模板结束页。 |
| 9–11（隐藏） | 第 9 页是原文图 1 全图，第 10 页是原文图 2 的任务和结果节选，第 11 页是表 4 全表。 |

### 课程要求与取舍

要求来源为同级目录的 `Lecture1.pdf` 第 8–10 页：每位学生展示一篇论文，可以用中文或英文，
时长 6 分钟；每位学生提交英文阅读报告，使用模板，最多 2 页；两项可以选同一篇论文。
报告使用本仓库模板的求是蓝、衬线字体、页边距、标题线与摘要框，替换了示例作者和实验室信息。
报告页首使用共享模板的 `zju-tech-report/assets/zjui-horizontal-color.pdf`，复用其他作业分支的
ZJUI 彩色矢量标识。`main` 已同步这一默认设置，新作业直接沿用模板即可。
PPT 使用同级给定的 `ZJUI学院PPT模板.pptx`，保留学院封面、正文版式及结束页。

课件所列展示提交时间为 2026 年 12 月 14 日或 21 日 12:00，具体以个人场次为准；
报告截止时间为 2026 年 12 月 28 日 12:00。课件没有给出额外的报告评分细则，正文按
研究问题、机制、证据、批判分析和后续验证组织。

### 构建

本次英文展示可单独重建并检查。

```powershell
python tools/build.py --english-presentation
```

全部作业文件通过以下命令重建。

```powershell
python tools/build.py
```

也可只重建中英文报告：

```powershell
python tools/build_report.py
```

依赖：XeLaTeX、BibTeX、latexmk、Windows Microsoft PowerPoint，Python 依赖见
`requirements.txt`；PPT 作者工具使用 Codex 自带的 `@oai/artifact-tool`，不从公共 npm 安装替代包。
`tools/build.py` 自动发现当前 Codex 打包的 Node 和演示文稿技能目录，也接受
`RUNTIME_NODE_MODULES`、`PRESENTATIONS_SKILL_DIR` 环境变量。

`.build/`、逐页图片和下载的原文为本地构建资料，不纳入版本控制。
图表的裁切坐标与出处见[来源清单](sources/source-manifest.json)。构建时按语言和页码核对图片，
用 SHA-256 比对 PPT 内嵌图片与本地源文件。论文图表还须与清单中的校验值一致。

### 工具与来源说明

本作业使用 Codex 协助整理、起草、生成与检查文件。公开论文的出处及原文数字已由代理逐项核对；
来源清单没有把代理检查标记为学生本人已经完成的人工复核。构建和排版检查不代表论文实验复现。

科学写作辅助流程参考：Timothy Kassis, Vinayak Agarwal, Yuhuan He, Darshil Patel,
and Aubrey M. Brueckner. *Scientific Agent Skills: A Library of Procedural Knowledge for Research Agents*.
2026. [doi:10.48550/arXiv.2609.00065](https://doi.org/10.48550/arXiv.2609.00065)。
该引用记录写作辅助流程来源。

本次英文展示的原模板编辑和结构检查参考 [Anthropic pptx](https://github.com/anthropics/skills/tree/6e83444ffacecd38b93d1be8381967de84a427f6/skills/pptx)。六分钟短讲的开场、读表和收尾参考 [K-Dense scientific-slides](https://github.com/K-Dense-AI/scientific-agent-skills/tree/4c84072e38c381581b8217a314211d24cc20a4d3/skills/scientific-slides)。
