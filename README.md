# 图解大数据

[开始阅读](https://sangelege.github.io/big-data-review/) · [全书讲义 PDF](https://sangelege.github.io/big-data-review/book/handbook.pdf) · [课件重点](https://sangelege.github.io/big-data-review/#priorities) · [下载离线包](https://github.com/sangelege/big-data-review/archive/refs/heads/main.zip)

图书馆里有十二把椅子，五把有人使用。为什么门口只显示五个空位？从一条被重复发送的消息出发，逐步学习存储、计算与故障排查。

全书 15 章面向接触过一点编程的初学者。每章以一个具体问题开篇，可以边读边播放图解，改变实验条件后自己推导结果。91 道章末综合题配有解题过程和自查说明。

## 选一章开始

| 章 | 本章要解决的问题 | 专题 |
| --- | --- | --- |
| 01 | [图书馆还剩几个空位？](https://sangelege.github.io/big-data-review/book/01.html) |  |\n| 02 | [跑通一个只有两行的作业](https://sangelege.github.io/big-data-review/book/02.html) | [课件重点](https://sangelege.github.io/big-data-review/book/02.html#modes) |\n| 03 | [一份录屏，六台电脑](https://sangelege.github.io/big-data-review/book/03.html) | [课件重点](https://sangelege.github.io/big-data-review/book/03.html#read) |\n| 04 | [在十亿行里，找回一个改过的读数](https://sangelege.github.io/big-data-review/book/04.html) |  |\n| 05 | [同一个座位，为什么还能选两次](https://sangelege.github.io/big-data-review/book/05.html) | [课件重点](https://sangelege.github.io/big-data-review/book/05.html#partition) |\n| 06 | [把器材库搬上云，借还还能继续吗](https://sangelege.github.io/big-data-review/book/06.html) |  |\n| 07 | [两台机器各算一半，为什么报表里有两行“过热”？](https://sangelege.github.io/big-data-review/book/07.html) | [课件重点](https://sangelege.github.io/big-data-review/book/07.html#split) |\n| 08 | [集群还剩 11 GiB，为什么申请 8 GiB 仍在等？](https://sangelege.github.io/big-data-review/book/08.html) |  |\n| 09 | [昨天卖了 128 元，报表怎么多出 90 元](https://sangelege.github.io/big-data-review/book/09.html) |  |\n| 10 | [同一份骑行记录，第二问还得从头算吗？](https://sangelege.github.io/big-data-review/book/10.html) | [课件重点](https://sangelege.github.io/big-data-review/book/10.html#rdd) |\n| 11 | [刚刚进站的三个人，为什么变成了四个](https://sangelege.github.io/big-data-review/book/11.html) |  |\n| 12 | [十点零四分的雨，十点零六分才报到](https://sangelege.github.io/big-data-review/book/12.html) |  |\n| 13 | [直达要 11 毫秒，绕三段却只要 5 毫秒](https://sangelege.github.io/big-data-review/book/13.html) |  |\n| 14 | [推荐栏的点击率从 14% 升到 24%，能换新版吗](https://sangelege.github.io/big-data-review/book/14.html) |  |\n| 15 | [四月三十日，交出五月的购买名单](https://sangelege.github.io/big-data-review/book/15.html) |  |\n
## 读法

- 从目录进入每章，点「全书」切换章节，按 Ctrl K 或 ⌘ K 搜索正文和例题。打开「独立练习」中的答题纸，可以先写推导，再对照解析，标记待重做。
- 打印当前章时会自动展开解析。整本 PDF 带书签和内部跳转，适合在平板上批注。交互实验请在浏览器打开。
- [第 3 章的值班现场](https://sangelege.github.io/big-data-review/book/03.html#incident)可以回放判断、导出交接记录。[第 15 章](https://sangelege.github.io/big-data-review/book/15.html)提供合成数据、Python 程序和可下载的预测文件。
- 练习和实验数据为教学示例。网页操作在浏览器内模拟。命令和代码需要与各节注明的环境及版本匹配。课件重点只用于学习排序。

## 离线与个人资料

下载离线包并解压，用现代浏览器打开 `index.html` 即可。视频和外部文档需要网络。各章末列出教材、技术文档和相关视频线索。前十四章可对照《大数据技术原理与应用》第 4 版，第十五章基于电商开发课程实践。

新书的阅读位置、字号、答题纸和自评仅存于当前浏览器。浏览器清理数据、无痕窗口、不同设备或本地文件的存储限制可能影响保留时间，请及时导出笔记。公开文件不包含个人信息、导入资料、课程原题或字幕原文。

[原版学习区](https://sangelege.github.io/big-data-review/classic.html#drills)保留 135 讲、原有自编题库和进度。[本机资料](https://sangelege.github.io/big-data-review/classic.html#practice)继续使用已有的本地导入方式。[HDFS 九讲分册](https://sangelege.github.io/big-data-review/hdfs.html#ch1)保留本机字幕检索。原版学习记录与新书答题纸分别保存。

## 本地运行与检查

在仓库目录运行 `python -m http.server 8000 --bind 127.0.0.1`，打开 [本机页面](http://127.0.0.1:8000/)。

- `index.html` 为封面与目录。`book/01.html` 至 `book/15.html` 为各章正文，同名 JS 和 CSS 文件承载专用实验与样式。
- `book/shared.js` 负责分步播放、目录、字号、答题纸和搜索。`book/lookup.js` 保存搜索和练习索引。修改标题、正文或习题时同步检查索引、原有题号和可打印讲义。
- `classic.html`、`hdfs.html` 和 `assets/` 保留旧版学习路径。`book/legacy.js` 让旧书签依旧可用。
- `node tests/edition.mjs` 检查新书目录、题目、链接、脚本和公开资料边界。`node tests/check.mjs` 检查原版内容和计算实验。布局、离线文件、动画控件和 PDF 另用浏览器核验。
