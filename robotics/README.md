# 《工程前沿之机器人》文献核对单

基于 main 的 ieee-no-logo 模板。进入本目录用 XeLaTeX 编译 survey.tex 两遍，将 survey.pdf 命名为 22671064蒋佳豪.pdf。参考文献编号对应下表，PDF 中点击文献编号后的资料标识可打开来源。

2026-12-29 按讲座线索定向查找原文，采用叙述性综述。以 RT-2、Isaac Gym 为起点，按技能选择、双臂装配、初始滑移、残差控制和仿真迁移补充研究。以 arXiv 版本号锁定署名、图表与页码，年份按所读版本。另检索 site:press.bmwgroup.com Figure 02 Spartanburg 90000 parts 2026、site:arxiv.org tactile slip detection GelSight incipient slip Dong、site:arxiv.org residual reinforcement learning robot control Johannink。排除题文不符、无法核定出处的材料。以下供本人逐项复核，不代表已由学生签核。

|编号|原文|核对位置与范围|
|---|---|---|
|1|[BMW Group to deploy humanoid robots in production in Germany for the first time](https://newsroom.bmwgroup.com/global/bmw-group-to-deploy-humanoid-robots-in-production-in-germany-for-the-first-time)|美国 Spartanburg 试点段，约 1250 小时、超过 9 万件。厂商记录，未给出逐次失败数。|
|2|[Do As I Can, Not As I Say: Grounding Language in Robotic Affordances](https://arxiv.org/pdf/2204.01691v2)|第 8–9 页表 2，101 条指令，计划与执行分别评分。|
|3|[RT-2: Vision-Language-Action Models Transfer Web Knowledge to Robotic Control](https://arxiv.org/pdf/2307.15818v1)|第 6、9、11 页，动作编码、苹果与数字 3、技能限制。署名按预印本。|
|4|[Learning Fine-Grained Bimanual Manipulation with Low-Cost Hardware](https://arxiv.org/pdf/2304.13705v1)|图 5、第 7–9 页 Slot Battery 与表 I，1 个种子、25 次、96%。|
|5|[Maintaining Grasps within Slipping Bound by Monitoring Incipient Slip](https://arxiv.org/pdf/1810.13381v1)|第 1、5–6 页，10 种物品、240 次、检测准确率 86.25%。|
|6|[Residual Reinforcement Learning for Robot Control](https://arxiv.org/pdf/1812.03201v2)|第 5 页图 3(a)，转角变化时 2/20 与 15/20。|
|7|[Isaac Gym: High Performance GPU-Based Physics Simulation for Robot Learning](https://arxiv.org/pdf/2108.10470v2)|第 1、5–6 页，GPU 仿真与张量接口。|
|8|[Learning to Walk in Minutes Using Massively Parallel Deep Reinforcement Learning](https://arxiv.org/pdf/2109.11978v3)|第 5–6、8 页，摩擦随机化、真机指令限速。|
|9|[ASAP: Aligning Simulation and Real-World Physics for Learning Agile Humanoid Whole-Body Skills](https://arxiv.org/pdf/2502.01143v3)|图 2、真机实验及第 12 页，踝部四自由度、两台 G1 受损。|

## 讲座与个人分析

作者已确认讲座涉及以下内容。第 I 节工业应用与三级控制，第 II 节 RT-2，第 III 节柔性传感器标定，第 IV 节 Isaac Gym。未采用未核实的 IDC 数值、开源机型规格、控制频率或现场问答。文献中的具体实验数据不归于嘉宾。开篇回弹情境、卸载前后高度分解、独立复检和双因素试验均为文章分析设想。

## 编写工具

使用 XeLaTeX、IEEEtran 和文献综述技能整理证据。技能说明见 [T. Kassis 等，Scientific Agent Skills，2026](https://arxiv.org/abs/2609.00065v2)，仅作工具记录。

## 图表复核与编辑

- 图 1 的 [TikZ 文件](planning.tex) 内嵌数据，依次为序号、指令组、样本量、实验室规划、实验室执行、真实环境规划、真实环境执行。百分数取自 [SayCan 表 2](https://arxiv.org/pdf/2204.01691v2#page=9)。
- 图 2 的 [TikZ 文件](contact.tex) 依据 [ACT 图 6 的 Slot Battery](https://arxiv.org/pdf/2304.13705v1#page=7) 解释双臂分工。剖面与卸载回弹为本文示意，不复用原照片。
- 表 I 按 [ACT 表 I](https://arxiv.org/pdf/2304.13705v1#page=8) 的实机列核对，表 II 由八项研究归纳。修改图表后在本目录重新编译两次即可。
