# IEEE 英文双栏作业模板（无 Logo）

[查看示例 PDF](report.pdf) · [返回模板首页](../README.md) · [带 ZJUI 标识的传统模板](../zju-tech-report/README.md)

适用于英文课程论文和小组实验报告。采用 IEEEtran 的 conference 模式、Letter 纸张和双栏正文，首页直接展示标题与署名。示例为一页，正文可自然扩展到多页。课程有指定格式时请以课程要求为准。

## 开始写作

1. 把 [report.tex](report.tex) 和 [authors.tex](authors.tex) 复制到同一新目录。两个文件即可编译示例。
2. 修改 report.tex 中的 `\reporttitle`。在 authors.tex 末尾按左上、右上、左下、右下填写 `\member{英文名}{学号}{邮箱}`。留空显示横线，邮箱中的下划线写成 `\_`。
3. 按实际人数调整作者栏。两人组保留第一行的两位成员，删除行末换行、行间距和第二行。单人可将整个作者表替换为 `\author{\member{姓名拼音}{学号}{邮箱}}`，使用英文字符。
4. 删除 Results and Discussion 前用于平衡示例双栏的 `\newpage`。替换摘要、关键词、正文、图表和文献占位内容。根据课程要求保留或删除 Team Responsibilities。
5. 单栏图片使用 `\includegraphics[width=\columnwidth]{figure.pdf}`。跨栏图片使用 `figure*` 环境并将宽度设为 `\textwidth`。

## 编译

在 Overleaf 中选择 report.tex 为主文件，编译器选 pdfLaTeX。也可使用包含 IEEEtran 的 TeX Live，在副本目录执行两次编译以更新引用。

~~~sh
pdflatex -halt-on-error report.tex
pdflatex -halt-on-error report.tex
~~~

生成的 report.pdf 是报告正文。仓库中的 preview.png 仅用于预览。

![双栏模板预览](preview.png)
