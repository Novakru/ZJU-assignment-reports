# 《工程前沿之机器人》文献核对单

基于 main 的 ieee-no-logo 模板。进入本目录用 XeLaTeX 编译 survey.tex 两遍，将 survey.pdf 命名为 22671064蒋佳豪.pdf。参考文献编号对应下表，PDF 中点击文献编号后的资料标识可打开来源。

2026-12-29 按讲座线索定向查找原文，采用叙述性综述。以 RT-2、Isaac Gym 为起点，按技能选择、双臂装配、初始滑移、残差控制和仿真迁移补充研究。ACT、SayCan 和 RT-2 使用会议正式版，对照 RSS 与 PMLR 出版页的引文信息。SayCan 和 RT-2 的 PDF 首页按字母排列署名，此处按 PMLR 官方 BibTeX 排序。其余论文以所列 arXiv 版本核对，图号及页码均按实际引用版本。另检索 site:press.bmwgroup.com Figure 02 Spartanburg 90000 parts 2026、site:arxiv.org tactile slip detection GelSight incipient slip Dong、site:arxiv.org residual reinforcement learning robot control Johannink。排除题文不符、无法核定出处的材料。以下供本人逐项复核，不代表已由学生签核。

|编号|原文|核对位置与范围|
|---|---|---|
|1|[Zhao 等，Learning Fine-Grained Bimanual Manipulation with Low-Cost Hardware](https://www.roboticsproceedings.org/rss19/p016.html)|[RSS 2023 正式版第 7–8 页](https://www.roboticsproceedings.org/rss19/p016.pdf#page=7)，图 7、表 II、Tasks 中 Slot Battery 和 Put On Shoe。核对双臂分工、穿鞋的释放条件与各阶段成功率。|
|2|[BMW Group to deploy humanoid robots in production in Germany for the first time](https://newsroom.bmwgroup.com/global/bmw-group-to-deploy-humanoid-robots-in-production-in-germany-for-the-first-time)|美国 Spartanburg 试点段，约 1250 小时、超过 9 万件。厂商记录，未给出逐次失败数。|
|3|[Ichter 等，Do As I Can, Not As I Say](https://proceedings.mlr.press/v205/ichter23a.html)|[正式版第 5–7 页](https://proceedings.mlr.press/v205/ichter23a/ichter23a.pdf#page=5)，图 3、表 1–2 和第 4.2 节。七类指令共 101 条。新增抽屉技能的 21 条另计。|
|4|[Zitkovich 等，RT-2](https://proceedings.mlr.press/v229/zitkovich23a.html)|[正式版第 7、17–18 页](https://proceedings.mlr.press/v229/zitkovich23a/zitkovich23a.pdf#page=17)。符号任务、附录 G 的图 9 与物体动力学失效分析。|
|5|[Maintaining Grasps within Slipping Bound by Monitoring Incipient Slip](https://arxiv.org/pdf/1810.13381v1)|第 1、5–6 页，10 种物品、240 次、检测准确率 86.25%。|
|6|[Residual Reinforcement Learning for Robot Control](https://arxiv.org/pdf/1812.03201v2)|第 5 页图 3(a)，转角变化时 2/20 与 15/20。|
|7|[Isaac Gym: High Performance GPU-Based Physics Simulation for Robot Learning](https://arxiv.org/pdf/2108.10470v2)|第 1、5–6 页，GPU 仿真与张量接口。|
|8|[Learning to Walk in Minutes Using Massively Parallel Deep Reinforcement Learning](https://arxiv.org/pdf/2109.11978v3)|第 5–6、8 页，摩擦随机化、真机指令限速。|
|9|[ASAP: Aligning Simulation and Real-World Physics for Learning Agile Humanoid Whole-Body Skills](https://arxiv.org/pdf/2502.01143v3)|图 2、真机实验及第 12 页，踝部四自由度、两台 G1 受损。|

## 讲座与个人分析

作者已确认讲座涉及以下内容。第 I 节工业应用与三级控制，第 II 节 RT-2，第 III 节柔性传感器标定，第 IV 节 Isaac Gym。未采用未核实的 IDC 数值、开源机型规格、控制频率或现场问答。文献中的具体实验数据不归于嘉宾。开篇回弹情境、卸载前后高度分解、独立复检和同一试次配对比较均为文章分析设想。

## 编写工具

使用 XeLaTeX、IEEEtran 和文献综述技能整理证据。技能说明见 [T. Kassis 等，Scientific Agent Skills，2026](https://arxiv.org/abs/2609.00065v2)，仅作工具记录。

## 图表、数据与署名

两组实机图片遵循 [PMLR 出版协议第 2–3 条](https://proceedings.mlr.press/pmlr-license-agreement.html) 和 [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/)。下列图片的著作权归原作者，保留其许可与署名。

- 图 1 的 saycan-setup.png 节选自 B. Ichter 等，[Do As I Can, Not As I Say: Grounding Language in Robotic Affordances](https://proceedings.mlr.press/v205/ichter23a.html)，PMLR 205, 2023，原图 3。仅裁去外围文字，保留厨房、物体、机器人与图像视野。
- 图 1 的 [TikZ 源码](planning.tex) 内含原表 2 分组数值，按执行降幅排序。各行依次为行号、类别、指令数、实验室规划与执行、现场规划与执行。按实验室减去现场计算百分点差，零值直接标 0。按指令数对现场七个整数百分数加权，规划为 7979/101 ≈ 79.0%，执行为 5915/101 ≈ 58.6%。原表 Total 行为 81% 和 60%，原文未说明这一差异。复算值只用于核对，不替换论文中的合计。
- 图 2 的 rt2-marker.png 与 rt2-banana.png 节选自 B. Zitkovich 等，[RT-2: Vision-Language-Action Models Transfer Web Knowledge to Robotic Control](https://proceedings.mlr.press/v229/zitkovich23a.html)，PMLR 229, 2023，原图 9。按原顺序裁出左右序列，在正文中用中文标出任务。
- 图 3 的 [TikZ 源码](contact.tex) 为本文原绘，两幅剖面对应式（2）的测量时刻，图形尺寸不表示真实位移。
- 表 I 依照 [ACT 正式版第 8 页表 II](https://www.roboticsproceedings.org/rss19/p016.pdf#page=8) 的实机列重排。表 II 的末列为本文建议。复现时需保留三个 PNG 和两个绘图源文件。
