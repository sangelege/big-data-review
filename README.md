# 图解大数据

[开始阅读](https://sangelege.github.io/big-data-review/) · [习题中心](https://sangelege.github.io/big-data-review/#practice) · [HDFS 分册](https://sangelege.github.io/big-data-review/hdfs.html#ch1)

以分布式存储和计算为主线，用小型实验推导每一步。建议从 HDFS 的读写路径开始，再按学习路线练习数据库、批处理、资源调度、流计算、图计算和推荐系统。

- 主书有 15 章、113 个小节、15 个动手实验。
- 章末有 45 道自编客观题和 45 道主观练习。另有 20 题限时模拟和 23 题综合自测。
- HDFS 分册包含九讲图解和 45 道小测。
- 桌面端可以按 Ctrl K 或 ⌘ K 搜索正文、术语与练习。手机端点击顶栏的搜索图标。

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

## 参考资料

阅读形式参考 [Hello 算法](https://www.hello-algo.com/)。HDFS 分册参考 [哈喽鹏程的 HDFS 视频](https://www.bilibili.com/video/BV1ZZ421W7o2/)。延伸阅读见各章的参考链接及[资料页](https://sangelege.github.io/big-data-review/#sources)。

这是独立整理的学习资料，试题为自编练习，不代表学校或考试平台的命题范围。
