# 图解大数据

[跟着一笔午餐订单学大数据](https://sangelege.github.io/big-data-review/#journey) · [课件重点](https://sangelege.github.io/big-data-review/#focus) · [分讲题库](https://sangelege.github.io/big-data-review/#drills) · [配套视频](https://sangelege.github.io/big-data-review/#library) · [图解 HDFS](https://sangelege.github.io/big-data-review/hdfs.html#ch1)

[![南窗食堂的一笔订单，怎样从付款记录变成一张报表](assets/journey.svg)](https://sangelege.github.io/big-data-review/#journey)

中午 12 点 04 分，你在食堂南窗付了 15 元。手机没有收到回执，又发了一次。报表会记成 30 元吗？如果写入文件的机器中途断开，怎样知道订单是否已经送达？

这本书用虚构订单 o38 串起 15 章。零基础读者可以从[第一笔记录](https://sangelege.github.io/big-data-review/#lesson01-01)开始，也可以直接试试下面三个实验。

| 试一试 | 操作 | 想一想 |
| --- | --- | --- |
| [文件写入](https://sangelege.github.io/big-data-review/#ch3/studio) | 断开 DN2，再按步推进 | 数据到达最后一台机器时，客户端能立刻删掉待确认的包吗？ |
| [Shuffle](https://sangelege.github.io/big-data-review/#ch7/studio) | 先在本地求和，再换分区 | 少传了一条记录，南窗合计为什么仍然相同？ |
| [迟到的付款](https://sangelege.github.io/big-data-review/#ch12/studio) | 改变水位线和允许迟到时间 | 同一笔迟到的付款，什么时候还能更新原窗口？ |

## 怎样读

- **交互精读**　每章九讲，共 135 讲。每讲有一段六步图解、三个思考问题、一个双参数实验和五道随堂题。810 个图解步骤可以播放、暂停、调速、放大或逐步回看。部分图解使用共用的流程、时间轴和对照图，其余采用专门绘制的技术插图。
- **订单实验**　每章主图都有动手目标和提示。完成后可以在[订单存根](https://sangelege.github.io/big-data-review/#journey/passport)上看到印记。各讲的例题另给条件，实验都在浏览器中模拟。
- **随堂练习**　共 405 道辨析和 270 道计算，含答案与推导。改变一次实验参数并答对五题即完成本讲。错题可以回到原讲解重练。
- **正文速查**　保留原书 113 个小节、15 个综合实验、45 道客观题、45 道主观练习、20 题模拟卷、23 题综合自测，以及独立 HDFS 分册。按 Ctrl K 或 ⌘ K 可搜索全文。
- **留一份讲义**　在[使用说明](https://sangelege.github.io/big-data-review/#journey/support)保存完整 Markdown，或在各章九讲目录下保存单章。讲义只包含公开的精读课文、练习与参考资料，便于长期离线查阅。

## [老师划的重点](https://sangelege.github.io/big-data-review/#focus)

封面和目录的金色星标对应课件明确标注。每个专题有分步例题、互动推演、5 道客观题和 1 道主观题。新增的 72 道专项题均为自编，两套常规题库共用专项进度。课件里的重点用于复习排序，不能据此推定考试范围。

| 课件位置 | 专题内容 | 题数 |
| --- | --- | ---: |
| [第 2 章 · 17 页](https://sangelege.github.io/big-data-review/#focus/group2) | 2.3.4 Hadoop 配置与启动 | 12 |
| [第 3 章 · 1–2 页](https://sangelege.github.io/big-data-review/#focus/group3) | 整章，尤其 3.6 读写和 3.7 编程 | 24 |
| [第 5 章 · 25、32 页](https://sangelege.github.io/big-data-review/#focus/group5) | 5.5 CAP、BASE、最终一致性 | 12 |
| [第 7 章 · 13、16、25 页](https://sangelege.github.io/big-data-review/#focus/group7) | 7.2 体系结构、7.3 流程与 Shuffle | 12 |
| [第 10 章 · 20、41–42 页](https://sangelege.github.io/big-data-review/#focus/group10) | 10.3 Spark 运行架构、RDD 和阶段划分 | 12 |

[12 题考前混练](https://sangelege.github.io/big-data-review/#focusMix) 从每个专题抽 1 题，优先选错题和未做题。可以中途离开并继续作答。核对后查看分数，从错题直接跳到对应讲解。混练复用专项题，不重复计算题量。

## 本机资料

网站内置自编练习，可直接学习。仓库不提供其他课程的原题、机器字幕、课件和个人学习记录。

如果你已有配套的本机资料文件，点首页右上角的「本机导入」，选取本机的 JSON 文件。导入后在习题中心使用本机题库，在 HDFS 分册用字幕检索。切换题库会保留各自的作答进度。

导入只在浏览器中处理。默认按当前标签页会话保存，若勾选保留选项则写入本机浏览器存储。请在个人设备上操作，浏览器存储不等于加密保险箱。在「本机资料」中可以移除题库和字幕。学习进度和主观题草稿另行保存在浏览器中，可从「学习记录」导出备份。请自行保管导入和备份文件，避免提交进公开仓库。

## 本地运行

使用现代浏览器打开网站即可。若要在本机调试，进入该仓库并用 Python 3 启动静态服务器。

```sh
python -m http.server 8000 --bind 127.0.0.1
```

打开 [本机预览](http://127.0.0.1:8000/)。主书入口为 `index.html`，分册入口为 `hdfs.html`，脚本和样式位于 `assets/`。无需后端服务或第三方统计脚本。

## 维护与检查

主书在浏览器里直接运行。练习和图解的基础数据在 `assets/voyage-data.js`，插图和订单实验在 `assets/voyage-art.js`，逐步演示与数值实验在 `assets/voyage-films.js`，精读页面与讲义导出在 `assets/voyage.js`。原书和新增内容共用搜索、进度和错题机制。维护题目时请保留旧编号，并同时核对题目条件、计算公式和解析。

在仓库根目录执行 `node tests/check.mjs` 即可离线校验课程结构、示意图、参数边界、答案编号和参考链接格式。修改交互后还应在浏览器中检查手机宽度、键盘操作、错题复练和记录恢复。

## 来源与设计参考

[配套视频与资料](https://sangelege.github.io/big-data-review/#library)按章列出[哈喽鹏程](https://space.bilibili.com/605017590)的相关公开视频和参考阅读。取材范围以各章说明为准，图计算另列 Pregel 论文和 GraphX 指南。历史架构及课件例图按教学情境解释，产品细节以相应版本的官方文档为准。

阅读与交互设计受 [Hello 算法](https://www.hello-algo.com/)、[Red Blob Games](https://www.redblobgames.com/)、[CPU Land](https://cpu.land/) 和 [Bartosz Ciechanowski](https://ciechanow.ski/) 的启发。图解、订单案例及公开练习为独立编写，课件重点用于学习排序，不能据此推定考试范围。
