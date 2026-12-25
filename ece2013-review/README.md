# ECE2013 人工智能期末复习

[从第一张图开始](ECE2013-Guide.md)　·　[下载离线包](https://raw.githubusercontent.com/Novakru/ZJU-assignment-reports/review-advanced-ai/ece2013-review/ECE2013-offline.zip)　·　[双面速查表](cheatsheet.pdf)　·　[LaTeX 源码](cheatsheet.tex)

范围按 Fall 2026 的《Final Review》六部分编排。手册把课件里的题图、公开课的例题和中文图解放在同一条学习路线上。先跟着 12 张图走一遍，再合上讲解，做 [12 道自测](ECE2013-Guide.md#十二题自测)。[答案](ECE2013-Guide.md#答案与回看)里可以点编号回到相应的讲解。

| 速查表 | 手册 | 从哪里入手 |
| --- | --- | --- |
| A · 01–02 | [搜索与约束](ECE2013-Guide.md#01-路线搜索) | 比较同一张图的三条路，再给地图删颜色 |
| A · 03–04 | [博弈](ECE2013-Guide.md#03-博弈树) | 手算剪掉哪两片叶子，再读同时行动的收益矩阵 |
| A · 05–06 | [概率与学习](ECE2013-Guide.md#05-贝叶斯分类) | 从报雨天数到 Stanford 三条影评，再跟 Berkeley 算一次纠错 |
| B · 07–08 | [概率图模型](ECE2013-Guide.md#07-贝叶斯网络) | 把证据固定住，接着看第二天的伞怎样改变判断 |
| B · 09–10 | [决策与学习](ECE2013-Guide.md#09-马尔可夫决策) | 决定要不要拿奖金退出，再对着方格改一个 Q 值 |
| B · 11–12 | [语言模型](ECE2013-Guide.md#11-语言模型) | 从一句话能看见哪些词，讲到谁在评价生成的摘要 |

**Typora**　解压后打开 `ECE2013-Guide.md`。让 `figures` 文件夹和手册保持在一起。公式单独成行，阅读不依赖开启行内公式。参考链接附在对应的例题和难点旁，离线也能学完正文。

**打印**　A4 纵向，实际大小 100%，每面一页，双面长边翻转。修改源码后在同一目录执行 `xelatex cheatsheet.tex`。当前 PDF 使用微软雅黑、TeX Gyre Heros 和 Libertinus Math。换字体编译后请检查分页。

**资料与数字**　R 指期末复习 PDF 页码。例图按题意重绘，讲解和自测按课程记号整理。第 07 节复算 R41 的条件概率，第 08 节分列两套雨伞数据。遇到题面改数，以题面为准。
