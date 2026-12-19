const C=[null,(()=>{
const C={
title:"大数据概述",
lead:"中午十二点，食堂排起了长队。刷卡记录能告诉你卖了多少份，摄像头能记录排队情况。怎样把这些来源不同的数据变成明天该开几个窗口的决定？",
sections:[
{name:"三条时间线，各自回答什么",pages:"3–10",p:[
"先看信息技术变了什么。约 1980 年前后，个人计算机把信息处理带到个人手边。约 1995 年前后，互联网加快信息传输。约 2010 年前后，物联网、云计算和大数据共同应对信息量激增，构成第三次信息化浪潮。存储更便宜、处理器更强、网络更快，是三项硬件条件。",
"再看数据是谁产生的。收银系统自动记账，属于运营式系统。顾客发布菜品评价，属于用户原创内容。传感器自动上传温度和客流，属于感知式系统。三种来源今天仍可并存，连续到达的“数据流”描述传输形态。",
"最后看技术成熟程度。萌芽期出现数据仓库等工具，成熟期以 Web 2.0 带来的数据增长和分布式技术发展为背景，大规模应用期则进入交通、零售等行业。MySQL 等关系数据库早已出现，后来也可以接入大数据平台。"
],key:"浪潮按代表技术分，数据来源按产生者分，发展阶段按技术应用程度分。"},
{name:"用 4V 衡量一次真实任务",pages:"11–17",p:[
"所谓大数据，要联系时间和工具判断。即使能把几年的日志放进硬盘，若现有工具来不及在午饭前算出备餐量，采集、管理或计算方式仍需要改变。只给出一个容量数字，很难划定适用于所有任务的界线。",
"Volume 表示数据量，Variety 表示类型多，Velocity 涉及持续生成与及时处理，Value 强调提取有用信息。连续十小时的录像中也许只有两秒拍到了设备故障，价值密度低，定位故障的价值却很高。第五个 V 是 Veracity，即数据真实性与可靠程度。",
"按本课常用的 1024 进位，2 PB 换成 TB 就算 2 × 1024 = 2048。若严格区分标准单位，十进制 1 PB = 1000 TB，二进制 1 PiB = 1024 TiB。计算题应先写明采用的进位。"
],key:"速度要联系决策的时效。实时预警晚到十分钟，损失通常比月报晚到十分钟更大。"},
{name:"数据的三种结构",pages:"14、课程说明 2",p:[
"判断时先问，各条记录能否直接套入相同的列。学号、金额、时间固定的交易表属于结构化数据。XML、JSON 等用标签或键说明字段，某条可以有优惠券，另一条可以没有，通常按半结构化数据理解。",
"一段语音或一张菜品照片，难以直接用统一的行列描述其语义，属于非结构化数据。网页要说清观察对象，HTML 标签层次有结构，嵌入的视频内容仍可归为非结构化。",
"元数据是描述其他数据的信息。给照片建一张文件名、拍摄时间和尺寸表，这张表既是结构化数据，又是照片的元数据。前者谈组织形式，后者谈用途。"
],key:"不要把元数据机械列为与三类结构并列的第四类。"},
{name:"同一批记录，四种问题",pages:"21–25、课程说明 8–9",p:[
"昨天 12 点来了多少人，属于描述性分析。为什么等待更久，属于诊断性分析。可以先看全校，再下钻到食堂、窗口和五分钟时段，联查缺勤、设备故障等记录。反向汇总回全校叫上卷。",
"预计明天需要服务多少人，属于预测性分析。若再加入每个窗口的处理能力、人手上限与成本，比较方案后建议开几个窗口，就是规范性分析，也称处方性分析。预测给出可能结果，规范性分析还要选择行动。",
"课件的搜索词与流感趋势案例说明，可以利用及时更新的间接信号估计趋势。但新闻报道也可能引起搜索量上升，需要用实际观测检验模型。"
],key:"识别动词。发生了什么、为什么、将怎样、怎么办，依次对应描述、诊断、预测、规范。"},
{name:"数据能说明原因吗",pages:"18–20、52–54",p:[
"按 Jim Gray 总结的四种研究范式，先靠实验观察，再建立理论解释，再用计算机模拟，后来发展到从大规模观测中发现规律的数据密集型科学。例如研究天气，可以观测、建模、模拟，也可以分析多年遥感资料。",
"课件总结了三个思维转变。条件允许时扩大样本覆盖，必要时以可控的近似换取效率，先从相关关系发现线索。即使收齐全部刷卡记录，仍可能漏掉走到门口就离开的人。全量记录也有覆盖边界。",
"课件问，刚搜索冷门商品，另一平台就出现推荐，能断定发生了数据泄露吗？还不能。共同趋势、相似用户和个人行为都可能影响推荐。可以检查数据来源、授权与访问记录，再判断哪些解释有证据支持。"
],key:"相关性可支持预测。证明因果还需排除其他解释，如同时影响客流与销量的天气。"},
{name:"从数据采集到实际使用",pages:"23、26–31、33",p:[
"先定义需求，比如减少午间排队，再搭平台、整合数据、做原型、测试评估和改进，最后部署。ETL 依次是抽取、转换、加载。把各食堂流水取出，统一时间和金额单位、清除重复项，再写入数据仓库，就是一次 ETL。",
"技术层面还包括存储与管理、处理与分析，以及贯穿各环节的隐私和安全保护。汇总结果可以画成客流图。若只需人数，就尽量不收集可识别的学生信息，并限制明细访问。",
"从产业链看，还能按基础设施、数据源、数据管理、数据分析、数据平台、数据应用六层区分参与者。课件中 Oracle 以数据库为中心，SAP HANA 强调内存计算，Teradata 强调整合多种数据系统。"
]},
{name:"四种计算模式看输入和任务",pages:"32",p:[
"昨天的记录已收齐，按天跑报表适合批处理，例如 MapReduce 或 Spark。刷卡事件不断到达，希望即时更新客流，适合流计算，例如 Flink、Storm、S4 或 Spark Streaming。",
"把站点当顶点、线路当边，沿关系找最短路径，适合图计算，例如 Pregel、GraphX。临时询问上个月哪天最忙，属于查询分析，可以用 Dremel、Hive 或 Impala。Flume 常用于采集输送日志，别把它当作通用计算引擎。"
],key:"四种分析类型看要回答的问题，四种计算模式看数据如何处理。每天批量预测明日客流同时属于预测性分析和批处理。"},
{name:"物联网、云和数据分析如何配合",pages:"34–47",p:[
"智能公交卡用 RFID 识别乘车信息，属于物联网的感知层。网络层传送记录，应用层展现客流和调度建议。物联网让人、设备和环境产生联系，云计算按需供给资源，大数据技术从记录中提取规律。",
"租用虚拟机和存储，自己装软件，是 IaaS。把程序交给已有运行平台，是 PaaS。直接使用成品在线软件，是 SaaS。云可以依托数据中心、虚拟化和多租户机制为多个用户提供资源。",
"若摄像头在现场先统计人数，只上传计数，就体现边缘计算。附近网关再合并多路数据可体现雾计算。让云端汇总全年的客流，则能利用更集中的算力和存储。"
]},
{name:"新型计算看技术依据",pages:"48–51",p:[
"用算法优化资源调度体现智能驱动计算，用加速器支持识别任务体现面向智能的计算。课件用天文观测中筛选脉冲星信号、农业中预测产量等场景，说明数据增长为什么会推动计算方式变化。",
"辨认其余术语时抓住实现机制。量子计算利用量子信息特性，神经形态计算借鉴神经元与突触，光子计算利用光学器件处理信息，生物计算借鉴生物系统的信息处理能力。不同模型各有适用问题。"
]}],
tableTitle:"从客流数字到开窗决策",after:4,
table:[["分析类型","要找的证据","示例输出"],["描述性","已发生的订单","高峰有 180 人"],["诊断性","同期客流、排班和故障记录","有两个窗口临时停用"],["预测性","历史同类时段、天气和课程表","预计 210 人到达"],["规范性","预测量、窗口产能与成本","每窗能服务 40 人时，至少开 6 个"]],
labTitle:"食堂午高峰该开几个窗口",
labHint:"依次查看四种分析。调节明日客流，再用最少的窗口满足预测需求。",
lab:function(root,done){
 root.innerHTML=`<div class="fa1"><style>.fa1 .lab-actions{margin-bottom:12px}.fa1 button{flex:1 1 78px;white-space:nowrap}.fa1 .r{display:grid;grid-template-columns:4.2em 1fr 3.3em;gap:9px;align-items:center;font-size:14px;margin:13px 0}.fa1 .r strong{text-align:right}.fa1 .r i{display:block;height:19px;border-radius:4px;background:#e0e9ee}.fa1 .r span{display:block;height:100%;border-radius:4px}.fa1 .deck{display:grid;grid-template-columns:repeat(auto-fit,minmax(52px,1fr));gap:6px;padding-top:10px}.fa1 .win{display:grid;text-align:center;gap:3px;padding:6px 0;background:white;border:1px solid #c8d9e1;font-size:13px;border-radius:5px}.fa1 .win.open{background:#dff5ea;color:#075d55;border-color:#8ccdc1}.fa1 label{display:grid;grid-template-columns:1fr auto;gap:6px;margin:14px 0}.fa1 .knob input{width:100%;margin:0;grid-column:1/-1;accent-color:var(--teal)}.fa1 .lab-note{margin:12px 0}.fa1 .small{font-size:13px;color:var(--muted)}</style><div class="lab-actions">${['描述','诊断','预测','规范'].map((x,j)=>'<button data-mode="'+j+'">'+x+'</button>').join('')}</div><div class="lab-board"><strong data-question></strong><div data-chart></div><div class="small">同一时段，每个窗口可服务 40 人。条形图满格为 320 人。</div><div class="deck"></div></div><div class="knob"><label data-shift>预测增加人数<output></output><input aria-label="预测增加人数" type="range" min="0" max="100" step="10" value="30" data-increase></label><label data-open>明日开放窗口<output></output><input aria-label="开放窗口数" type="range" min="1" max="8" value="4" data-count></label></div><div class="lab-note" role="status"></div><div class="lab-actions"><button data-reset>重新推演</button></div></div>`;
 const $=s=>root.querySelector(s),inc=$('[data-increase]'),win=$('[data-count]'),modes=[...root.querySelectorAll('[data-mode]')];
 let mode=0,seen=new Set(),passed=false;
 function paint(){
  seen.add(mode);modes.forEach((b,i)=>b.setAttribute('aria-pressed',String(i===mode)));
  const q=mode>=2?180+(+inc.value):180,n=mode===3?+win.value:4,total=n*40;
  $('[data-question]').textContent=['昨天来了多少人？','同样的客流，为什么排队？','明天预计有多少人？','怎样刚好满足需求？'][mode];
  const rows=mode===0?[['前天',180],['昨天',180]]:mode===1?[['实际需求',180],['原定能力',240],['实有能力',160]]:mode===2?[['昨日客流',180],['明日预测',q]]:[['预计需求',q],['可服务',total]];
  $('[data-chart]').innerHTML=rows.map(([k,v],j)=>`<div class="r"><b>${k}</b><i><span style="width:${v/3.2}%;background:${j===0?'#6595cc':j===2||mode===3&&total<q?'#cb7a2e':'var(--teal)'}"></span></i><strong>${v} 人</strong></div>`).join('');
  $('.deck').innerHTML=mode===0||mode===2?'':Array.from({length:mode===1?6:8},(_,j)=>`<div class="win ${j<n?'open':''}"><b>窗 ${j+1}</b>${j<n?'开放':mode===1?'故障':'关闭'}</div>`).join('');
  $('[data-shift]').style.display=mode>=2?'grid':'none';$('[data-open]').style.display=mode===3?'grid':'none';$('[data-shift] output').textContent=inc.value+' 人';$('[data-open] output').textContent=n+' 个';
  let result=total<q?'还差 '+(q-total)+' 人次，至少再开一个窗口。':total-40>=q?'容量够了。关掉一个窗口再看，能否仍然满足需求？':'最少开 '+n+' 个。少开一个只能服务 '+(total-40)+' 人。';
  const hit=mode===3&&total>=q&&total-40<q;
  if(hit&&seen.size<4)result+=' 再查看其余分析步骤，回到“规范”完成推演。';
  $('.lab-note').textContent=['两天都来了 180 人。这个总数能描述客流，却还解释不了昨天的队伍。','排班记录显示原定 6 窗，故障使 2 窗停用。服务能力从 240 降到 160 人次，留下 20 人次的缺口。','假设活动带来的增量可用于预测，明日需求为 180 + '+inc.value+' = '+q+' 人。变更增量，比较不同情境。',result][mode];
  if(hit&&seen.size===4&&!passed){passed=true;done()}
 }
 modes.forEach((b,i)=>b.onclick=()=>{mode=i;paint()});win.oninput=inc.oninput=paint;$('[data-reset]').onclick=()=>{mode=0;seen.clear();inc.value=30;win.value=4;paint()};paint()
},
tasks:[
{ask:"校园平台采集固定列的刷卡表、字段可选的 JSON 事件和监控录像。说明三类数据，另举一个元数据的例子。",hint:"先看每条记录的组织方式，再看什么信息用来描述文件。",solution:["固定字段的交易表有明确的行与列，属于结构化数据。","JSON 通过键标示字段，记录可以有差异，按半结构化理解。录像的画面内容属于非结构化数据。","录像的文件名、时长和拍摄时间可以构成一张元数据表。"],rubric:["刷卡表与理由","JSON、录像分类与理由","元数据的含义和实例"],source:"改编自课程说明第 2 页与参考课件第 14 页"},
{ask:"昨日客流 180 人，两窗故障使队伍变长。模型预计明日客流增加 20%，每窗能服务 40 人。给出四类分析各自的输出，并算出最少开窗数。",hint:"先算增量，最后按能否满足全部需求决定取整方向。",solution:["描述性分析汇总昨日 180 人，诊断性分析结合故障记录解释服务能力下降。","预测量 = 180 × 1.2 = 216 人。","规范性分析选择动作。5 窗只能服务 200 人，6 窗能服务 240 人，因此至少开 6 窗。"],rubric:["区分描述与诊断","预测 216 人","规范性分析及最少 6 窗的推导"],source:"改编自课程说明第 8 页"},
{ask:"甲平台搜过冷门商品，乙平台随后推荐。能否据此认定甲泄露了个人信息？请提出验证思路和平台保护措施。",hint:"分开写看到的现象、可能的解释和还需要的证据。",solution:["两件事先后发生，只说明有相关线索，不能确定数据从何而来。","其他解释包括共同促销、相似群体偏好。需要核实推荐依据、数据授权和流转记录。","平台可减少无关字段的收集，限制明细访问，保留访问审计并提供用户控制选项。"],rubric:["指出因果证据不足","提出替代解释与验证思路","至少两项具体保护措施"],source:"改编自参考课件第 52–54 页"}
],
recap:["4V 分别回答数据有多少、有哪些类型、来得多快和有什么用。","描述、诊断、预测、规范是四种分析目的，批、流、图、查询是四种计算模式。","物联网采集并传递信息，云计算供给可扩展资源，大数据分析从中发现规律。"],
terms:[["元数据","描述数据来源、结构或属性的信息。"],["价值密度","大量原始数据中有用信息的相对丰富程度。"],["下钻","由汇总逐层查看明细，例如从全校到单个窗口。"],["ETL","把数据抽取出来，转换成合适格式，再加载到目标系统。"],["批处理","集中处理一批有范围的输入。"],["流计算","持续处理陆续到达的事件，及时更新结果。"],["边缘计算","把部分计算放到设备或数据来源附近执行。"]],
links:[["林子雨教材第 3 版配套资料","https://dblab.xmu.edu.cn/post/bigdata3/"],["NIST · 云计算与服务模式","https://csrc.nist.gov/pubs/sp/800/145/final"],["NIST · 二进制容量前缀","https://physics.nist.gov/cuu/Units/binary.html"]]
};
;return C;})(),(()=>{
const C={
title:"大数据处理架构 Hadoop",
lead:"实验室只有一台电脑，老师却要求在分布式系统里建目录、传文件。先弄清几种安装模式，再用模拟终端走一遍，最后算算同样的系统扩展到两年要买多少台机器。",
sections:[
{name:"从搜索引擎到分布式平台",pages:"4–6",p:[
"给数百万网页建立搜索索引，单机存不下，逐页计算又很慢。Hadoop 提供开源的分布式基础设施，让多台机器分担存储和并行计算。",
"开源搜索项目 Nutch 借鉴谷歌 GFS，在 2004 年开发出 HDFS 的前身 NDFS。2005 年实现了类似谷歌 MapReduce 的计算模型。2006 年相关代码独立为 Hadoop，2008 年成为 Apache 顶级项目。"
],key:"平台全称中别混淆项目来源。GFS 是谷歌的设计，HDFS 是在开源项目中实现的分布式文件系统。"},
{name:"一次统计中的组件分工",pages:"4、7–9、14–15",p:[
"用一周的搜索日志统计热门词。HDFS 把文件分块存放并提供位置，MapReduce 让多个任务提取词和计数，再把相同词的数量加起来。这正是课件所说的存储、计算两大核心。",
"加入 YARN 后，同一集群的处理器和内存可以分给不同计算框架。Hadoop Common 还提供公共库和工具。题干若问 Hadoop 当前主要模块，应把 Common、HDFS、YARN 和 MapReduce 都列出。",
"Hadoop 主要用 Java 开发，JVM 支持跨平台，常部署于 Linux。借助 Hadoop Streaming，其他语言的程序也可通过标准输入输出参与计算。"
],key:"写平台用什么语言，与用户能用什么语言提交计算任务，是两个问题。"},
{name:"如何做到便宜又可靠",pages:"7–9、42–43",p:[
"把一大份日志拆成块，可让多台普通服务器同时读不同部分。某一块还有其他副本，单台机器故障时，就可能换副本继续读。某个计算任务失败，还可以重新安排执行。数据冗余和任务重试分别保护存储和计算。",
"把任务尽量分配到已有数据的机器，能降低跨网络搬运投入，体现高效性。容量不够时增加节点体现横向扩展。成本优势来自能够使用普通服务器，但服务器、电力、维护和副本空间仍然要花钱。",
"从磁盘或网络读数据可能是 I/O 密集工作，复杂计算可能是 CPU 密集工作。只增加 CPU 未必能改善磁盘拥塞。"
]},
{name:"分清两代架构与生态工具",pages:"10–15、42",p:[
"在旧式 MapReduce 1.0 中，JobTracker 统筹作业调度、资源和监控，TaskTracker 在各工作节点启动任务。到 YARN 架构，全局资源、单机资源、单个应用的协调分别由 ResourceManager、NodeManager、ApplicationMaster 负责。",
"存储方面，Federation 把管理负担分给多个独立命名空间，HA 让备用名称节点在故障后接替。课件还强调 Wire Compatibility，指通信协议层面的兼容。Hadoop 3 延续 YARN 架构，安装时要核对版本所需的 Java 环境。",
"日志可以由 Flume 汇集，经 Kafka 传给下游，再进 HDFS 或其他存储。Hive 让用户写近似 SQL 的查询，HBase 支持按行键访问。Oracle 数据库可与 Hadoop 相连，但不属于其核心模块。"
],key:"课件列出的生态包括能配合工作的独立项目。题干若限定 Hadoop 核心模块，范围小得多。"},
{name:"一台机器也能练 HDFS",pages:"17–25、32–34",p:[
"用机器台数和文件放在哪里这两个条件判断部署方式。单机本地模式直接用本地文件系统，适合先跑通算法。伪分布式模式也是一台机器，但 NameNode、DataNode 作为不同的 Java 进程运行，实际访问 HDFS。",
"完全分布式模式把角色部署到多台机器上。虚拟机或双系统只解决 Linux 环境问题，不能凭用了虚拟机就判定为伪分布式。",
"同一台主机跑多个进程并不能防止整机断电。课堂单 DataNode 环境常把目标副本数设为 1。即便写成 3，也没有三台可用的不同存储节点。"
]},
{name:"配置文件为什么分开写",pages:"26–37",p:[
"准备用户权限、脚本所需的 SSH 登录和 Java 环境。JAVA_HOME 指向 JDK 目录，PATH 影响终端能否直接找到命令。`java -version` 检查 Java，`hadoop version` 验证安装包可用。",
"在 core-site.xml 中设置 fs.defaultFS，决定不写完整地址时默认访问哪个文件系统。课件用 `hdfs://localhost:9000` 作为本机示例。hadoop.tmp.dir 可作为其他路径的基础目录。",
"在 hdfs-site.xml 中看三个关键项。dfs.replication 定默认副本数，dfs.namenode.name.dir 存放名称节点的持久信息，dfs.datanode.data.dir 存放数据块。本机这两个存储目录的用途不同。计算框架和资源调度另有 mapred-site.xml 与 yarn-site.xml。"
],key:"只看到版本号，能说明安装程序可执行，不能说明 HDFS 服务已启动。"},
{name:"初始化、启动、操作文件",pages:"35–40",p:[
"全新空白环境第一次建立命名空间，才涉及 `hdfs namenode -format`。它会初始化名称节点存储，不能当成每次启动的例行命令。练习时要区分初始化和日常启停，已有数据的集群切勿照抄格式化步骤。",
"启动文件系统可用 `start-dfs.sh`，停止用 `stop-dfs.sh`。还需要 YARN 时另用 `start-yarn.sh`。旧题问统一启动脚本时常选 `start-all.sh`。脚本管理的服务范围随版本和配置变化。",
"`hadoop fs` 是通用文件系统入口，`hdfs dfs` 是操作 HDFS 的常用入口，`hadoop dfs` 为旧写法。例子中 `hdfs dfs -mkdir -p /log/day1` 递归建目录，`hdfs dfs -put a.txt /log/day1` 把本地源文件放到右侧目标目录，最后用 `hdfs dfs -ls /log/day1` 检查。"
]},
{name:"按教师例题估算集群规模",pages:"41–45",p:[
"每周新增 1 TB 原始内容，保留三份先乘 3。若中间文件和日志按这 3 TB 另加 30%，则每周预计增加 3 × 1.3 = 3.9 TB。两年按 104 周，共需 405.6 TB。假设每台提供 4 TB 可用空间，405.6 ÷ 4 = 101.4，向上取整为 102 台数据节点。课件用约 100 台给出数量级。",
"这一估算没有单独增加管理机和维护余量。若题意改成“保留总容量的 30% 不用”，可用比例为 70%，应除以 0.7。先弄清百分比是加在需求上还是扣在容量里。",
"NameNode 需要足够内存管理大量文件和块，工作节点要平衡磁盘、处理器和网络。机架内与跨机架带宽不同，放置副本和调度任务时还要考虑这些网络代价。"
]},
{name:"验证集群并选择运行环境",pages:"46–48",p:[
"多机可用自动化部署。要验证实际性能，TestDFSIO 侧重 HDFS 读写，排序测试会经历把数据重新分发给 Reduce 的 Shuffle 阶段，可以观察计算和网络开销。",
"课件的云端案例把原始和最终数据放在 S3，在 EC2 租用机器执行作业，结束后可以释放计算资源。若要反复计算，可评估将输入放到集群 HDFS 来利用数据本地性。"
]}],
after:4,tableTitle:"按工作内容识别生态组件",
table:[["遇到的任务","常见组件","区分线索"],["采日志、传消息","Flume、Kafka","采集汇聚与发布订阅"],["关系库与 Hadoop 间批量交换","Sqoop","传统数据导入导出工具"],["表查询、按键查记录","Hive、HBase","数据仓库与宽列数据库"],["设计和执行数据处理","Pig、Tez","Pig Latin 脚本与多阶段任务图"],["通用计算、流处理","Spark、Storm","通用并行处理与连续事件处理"],["编排、协调、监控","Oozie、ZooKeeper、Ambari","作业依赖、分布式协调、集群管理"]],
labTitle:"在伪分布式环境中第一次上传",
labHint:"在已初始化的伪分布式教学环境里，依次启动 HDFS、创建目录、上传并列出文件。模拟命令不会操作你的电脑。",
lab:function(root,done){
 root.innerHTML=`<div class="fa2"><style>.fa2 .nodepair{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(158px,100%),1fr));gap:12px}.fa2 .node{display:grid;gap:6px;background:white;border-radius:8px;padding:12px;border:1px solid var(--line);font-size:14px;overflow-wrap:anywhere}.fa2 .node.live{background:#e1f5ec;border-color:#6fbfae}.fa2 .node span{font-size:13px;color:var(--muted)}.fa2 .flow{display:flex;gap:6px;align-items:center;justify-content:center;flex-wrap:wrap;margin-top:14px;font-size:14px}.fa2 .mark{padding:5px 8px;border-radius:5px;background:white;border:1px solid var(--line)}.fa2 .f2bar{display:grid;grid-template-columns:repeat(4,1fr);gap:4px;margin:12px 0}.fa2 .f2bar span{padding:6px;text-align:center;font-size:13px;background:var(--soft);border-bottom:3px solid var(--line)}.fa2 .f2bar .ok{background:#e1f5ec;border-color:var(--teal)}.fa2 .ops{display:grid;gap:6px;margin:10px 0}.fa2 .ops button{text-align:left;white-space:normal;overflow-wrap:anywhere;line-height:1.45;font:14px/1.55 Consolas,monospace}.fa2 .ans{margin:8px 0;padding:12px;color:#d4fff2;background:#173843;font:14px/1.6 Consolas,monospace;overflow-wrap:anywhere;border-radius:6px}.fa2 .lab-note{margin:10px 0}</style><div class="lab-board"><div class="nodepair"><div class="node"><b>NameNode</b><span data-nn></span></div><div class="node"><b>DataNode</b><span data-dn></span></div></div><div class="flow"></div></div><div class="f2bar"></div><div class="ops"></div><div class="ans"></div><div class="lab-note" role="status"></div><button data-reset>重新操作</button></div>`;
 const $=s=>root.querySelector(s),ops=['start-dfs.sh','hdfs dfs -mkdir -p /log/day1','hdfs dfs -put a.txt /log/day1/','hdfs dfs -ls /log/day1','start-yarn.sh'];
 let stage=0,passed=false,yarn=false;
 $('.ops').innerHTML=[3,0,2,4,1].map(k=>`<button data-op="${k}">${ops[k]}</button>`).join('');
 function draw(msg,output){
  root.querySelectorAll('.fa2 .node').forEach(b=>b.classList.toggle('live',stage>0));
  $('[data-nn]').textContent=['尚未启动','在线 · 根目录 /','路径 /log/day1/','a.txt → 块 A','a.txt → 块 A'][stage];
  $('[data-dn]').textContent=stage===0?'尚未启动':stage<3?'在线 · 暂无文件块':'块 A · 12 MiB · 1 份';
  $('.flow').innerHTML=`<span class="mark">本地 a.txt</span><b style="color:var(--teal)">${stage>=3?'已复制 →':'待上传 ⇢'}</b><span class="mark">${stage>=3?'HDFS · a.txt':'HDFS'}</span>`;
  $('.f2bar').innerHTML=['启动','建目录','上传','验收'].map((s,k)=>`<span class="${k<stage?'ok':''}">${k<stage?'✓ ':''}${s}</span>`).join('');
  $('.ans').textContent=output+'  ·  YARN '+(yarn?'ON':'OFF');
  $('.lab-note').textContent=msg;
 }
 root.querySelectorAll('[data-op]').forEach(b=>b.onclick=()=>{
  const k=+b.dataset.op;
  if(k===4){yarn=true;return draw('YARN 启动后可以分配计算资源。单纯上传文件只需 HDFS，这一步没有改变文件位置。','ResourceManager、NodeManager')}
  if(k<stage)return draw('这一步已经完成。看进度条，选择还缺的动作。','模拟器保留当前状态');
  if(k>stage)return draw(stage===0?'还没有能响应请求的名称节点。找到启动文件系统的脚本。':stage===1?'目标目录还不存在，先用 mkdir 创建目录。':'目录已经存在，里面还是空的。用 put 指明本地源和 HDFS 目标。',stage===0?'Connection refused':stage===1?'No such directory':'0 items');
  stage++;
  draw(['名称节点与数据节点已在同一机器上启动。现在建 /log/day1 目录。','目录属于管理信息，还没有文件内容写进 DataNode。现在上传本地 a.txt。','正文已复制到 DataNode，名称节点记下文件与块的关系。选择列目录命令确认。','目录中已能看到 a.txt。查看文件不要求启动 YARN。本地源文件仍然保留。'][k],['NameNode、DataNode','mkdir OK','put OK','/log/day1/a.txt   12582912 B'][k]);
  if(stage===4&&!passed){passed=true;done()}
 });
 function init(){stage=0;yarn=false;draw('已准备 12 MiB 的本地日志。第一步先启动提供存储服务的进程。','HDFS OFF')}
 $('[data-reset]').onclick=init;init()
},
tasks:[
{ask:"一台 Linux 机器上有 NameNode 和 DataNode 两个独立 Java 进程，读的是 HDFS。判断部署模式，并说明为什么把目标副本数改成 3 仍不能防整机故障。",hint:"结合机器数、进程和存储位置作答。",solution:["同机多进程且使用 HDFS，属于伪分布式。","本地模式用本地文件系统，完全分布式则把服务部署到多台机器上。","一个 DataNode 只能保存同一块的一份副本。修改目标不会增加独立机器，也就防不了整机失效。"],rubric:["判断伪分布式","说清另外两种模式","区分副本目标与实际可用机器"],source:"改编自参考课件第 21、34、37 页"},
{ask:"每周新增 1 TB，三副本，按副本数据量另加 30% 开销。存 104 周，每台提供 4 TB，最少需要几台存储机器？",hint:"先算一周的需求，再放大到整个保留周期。",solution:["每周正文复制后占用 3 TB，另加 0.9 TB，合计 3.9 TB。","104 周共需 405.6 TB，每台 4 TB，算得 101.4 台。","向上取整需 102 台。101 台只有 404 TB，仍然不够。此处不另计管理机。"],rubric:["副本与附加空间","总容量与除法","向上取整和假设"],source:"改编自参考课件第 44 页"},
{ask:"版本查询成功，但 HDFS 未启动。在已初始化的实验机上，写出启动、创建 /log/day1、上传 a.txt 并检查的命令。解释为什么不再格式化。",hint:"先分清版本检查和进程状态，上传时源路径写在前。",solution:["执行 `start-dfs.sh`。版本命令只能表明安装可用，重新格式化已有存储可能破坏原有命名空间。","用 `hdfs dfs -mkdir -p /log/day1` 创建目录，再用 `hdfs dfs -put a.txt /log/day1/` 上传。","用 `hdfs dfs -ls /log/day1` 检查目标目录，应能看到 a.txt。"],rubric:["正确启动且不重复格式化","递归建目录与上传方向","列出目标并检查"],source:"改编自参考课件第 35–40 页"}
],
recap:["HDFS、YARN、MapReduce 分别解决存储、资源调度和并行计算。","伪分布式能在同一台主机运行多个独立进程，真实访问 HDFS。","容量估算先乘副本数，再按题意加入开销，最后对机器数向上取整。"],
terms:[["集群","多台机器协作完成存储或计算。"],["JVM","运行 Java 程序的虚拟机环境。"],["守护进程","在后台持续运行并提供服务的程序。"],["命名空间","文件和目录组成的逻辑树及其名称关系。"],["数据本地性","尽量在数据所在节点附近执行任务，减少搬运。"],["副本因子","系统希望为每个块保存的总份数。"],["Shuffle","把中间结果重新分发并按键归组，供后续计算使用。"]],
links:[["Apache Hadoop · 项目组成","https://hadoop.apache.org/"],["Apache Hadoop · 单节点部署","https://hadoop.apache.org/docs/stable/hadoop-project-dist/hadoop-common/SingleCluster.html"],["Apache Hadoop · 文件系统命令","https://hadoop.apache.org/docs/stable/hadoop-project-dist/hadoop-common/FileSystemShell.html"]]
};
;return C;})(),(()=>{
const C={title:"分布式文件系统 HDFS",lead:"把一份 150 MiB 的日志交给三台电脑，怎样让其中一台坏掉后仍然能读？先认识 NameNode 和 DataNode。这一章要能画出箭头，解释每条线上走的是请求、文件内容，还是确认消息。",sections:[
{name:"为什么要把文件切开",pages:"1–8",p:["假设集群里每台机器都只剩 100 MiB。把 150 MiB 当成一个整体，谁也放不下。按 64 MiB 拆成 64、64、22 三块，分散存放后，用户仍能用一个路径按顺序取回原文件。这个例子暂时只放一份。加副本时还要检查每台机器的可用空间。","HDFS 借鉴 Google 的 GFS。它假设廉价机器会故障，用软件维护副本，追求大文件的连续读写吞吐量。块较大时，同样一份大文件要找的起点变少，定位和管理的开销随之减少。","设文件为 S、块上限为 B，二者单位相同。非空文件的块数为 S ÷ B 向上取整。恰好 128 ÷ 64 = 2，无须多加一块。变为 129 时才需要第三块。多个文件各算各的，末块不会自动拼到一起。"],key:"参考课件第 8 页用 64 MB。Hadoop 1.2.1 的旧默认值为 64 MiB，现代常见配置为 128 MiB。计算按题设，1 MiB 等于 1,048,576 字节。"},
{name:"路径、块与机器的两层映射",pages:"9–12、17–22",p:["命名空间可以想成目录树。名称节点 NameNode（NN）管理目录、文件、权限及文件与块的关系。数据节点 DataNode（DN）把块写到本地磁盘，执行复制和删除。教材基本模型是一个 NN 管理多个 DN。","例如，先根据 /log 找到有序块号 [B1, B2]，再查 B1 在 [D1, D3]、B2 在 [D2, D3]。第一步给出文件内容的顺序，第二步给出每块可选的读取位置。只移动 B1 的一个副本，文件路径和块序都不用改。","这些通信以 TCP/IP 为基础。客户端通过 RPC 远程调用 NN 的 ClientProtocol 查询和办理文件操作。DN 向 NN 发心跳表明自己还活着，另用块报告说明自己有什么。正文在客户端和 DN 之间传输。"],key:"回答“谁决定、谁执行、谁传数据”时要分三句写。"},
{name:"重启以后怎样找回目录",pages:"12–16、20–22",p:["为了快速答复，NN 在内存中维护工作信息。磁盘上的 FsImage 记录某个检查点的目录树、文件属性和文件到块的映射等。之后的创建、重命名、删除等变更追加到 EditLog。","假设镜像里有 a，日志依次是新建 b、a 改名 c、删除 b。重放后只剩 c。启动还要等 DN 报告块清单，重建当前的块位置。安全模式期间先检查可用块情况，达到退出条件再恢复正常写入。","传统部署里 SecondaryNameNode 定期取镜像与日志，合并出新检查点，缩短下次重放的日志。主节点故障时它无法立即自动接班。高可用由 Active 与 Standby 等机制实现，联邦用多个独立命名空间分担压力。"],key:"单 NN 的瓶颈可从内存容量、请求处理能力、业务隔离、单点故障四方面回答。"},
{name:"副本如何扛住故障",pages:"23–31",p:["复制因子 3 指每块合计三份。没有压缩、纠删码且忽略校验与元数据时，150 MiB 文件的有效数据约占 450 MiB。按 64 MiB 分是 9 份块实例，末块三份合计 66 MiB。","同一机架可能共用交换机和电源。参考课件第 26 页的例子里，若写入者在合适的 DN 上，第一份就近放在 A1，第二份跨机架到 B1，第三份回到 A2。外部写入者由系统选择合适节点。Apache 文档给出的常见三副本策略中，第三份在 B2，能减少跨机架写入。两种搭配都覆盖两台机架。","读数据时用校验和发现损坏，可以换副本读取并报告坏块。某 DN 长期失联后，NN 确认剩余副本数低于目标，安排健康 DN 向新节点复制。副本抵御设备故障，但用户主动删除可能影响所有副本，重要数据还需独立备份。"],key:"机架、节点、块、副本分别是故障范围、机器、文件片段、同一片段的拷贝。"},
{name:"闭卷画出读路径",pages:"32–35",p:["先画三列，左边客户端、中间 NN、右边多个 DN。客户端调用 FileSystem 的 `open(path)`，HDFS 的具体实现 DistributedFileSystem 通过 `getBlockLocations` 向 NN 询问起始若干块的位置。NN 返回候选节点，通常把距离近的排在前面。","客户端取得封装 DFSInputStream 的 FSDataInputStream，调用 `read()`，直接连接合适的 DN。顺序读完一块，就转到下一块的可用副本，需要时再查询位置。发生网络或校验错误就尝试同一块的其他副本。读完 `close()`。"],key:"在图上把“NN → 客户端”标成位置列表，把“DN → 客户端”标成数据。"},
{name:"闭卷画出写路径",pages:"32–36",p:["客户端调用 `create(path)`，NN 检查权限、父目录和同名文件等条件，建立文件记录。返回的 FSDataOutputStream 封装 DFSOutputStream，写入的字节被切成小包并排队。包是传送单位，块是存储管理单位。","当需要新块时，客户端向 NN 申请一组 DN。假设排成客户端 → D1 → D2 → D3，D1 边接收边向 D2 转发，D2 再转给 D3。成功确认沿 D3 → D2 → D1 → 客户端返回，对应的数据包才从待确认队列移出。","后续块重复申请和传输。最后 `close()` 把剩余数据送出，等待确认，向 NN 请求 `complete` 完成文件。中途断链时客户端需剔除故障节点、重建管道，并处理未确认的数据包。"],key:"流水线复制只要求客户端向首节点发一条数据流。记得画反向 ACK 和最后的完成通知。"},
{name:"把文件上传再读回来",pages:"37–42",p:["在已配置好 PATH 的教学环境，`start-dfs.sh` 启动 HDFS，`stop-dfs.sh` 停止。YARN 有自己的启停脚本。`hadoop fs` 是通用文件系统命令入口，做 HDFS 练习也常用 `hdfs dfs`，注意后面子命令的短横线。","先 `hdfs dfs -mkdir -p /test/dir` 创建多级目录，再 `hdfs dfs -put file.txt /test/dir/` 从本地上传。`-copyFromLocal` 同样是本地源在前。用 `hdfs dfs -ls /test/dir` 查目录，`hdfs dfs -cat /test/dir/file.txt` 看正文。","下载则是 `hdfs dfs -get /test/dir/file.txt ./copy.txt`。课件示例用 9870 端口的网页查看文件系统，具体地址取决于部署。网页、命令和程序都是访问入口。"]},
{name:"看懂 Java 合并文件的代码",pages:"43–80",p:["先设 Configuration 并取得 `FileSystem.get(conf)`。用 Path 指向输入目录，`listStatus` 配合 PathFilter 拒收以 .abc 结尾的文件。还要跳过子目录，把输出放在输入目录之外。若要求固定次序，先按文件名排序。","对输出调用一次 `create`，对每个待合并文件分别 `open`。反复把字节读入 1024 字节缓冲区，每次只写本次读到的有效部分。一个长 1030 字节的文件需要写 1024 和 6 两次。末次也写 1024 会把旧内容带到结果里。","读完一个输入就关闭它，全部合并完才关闭输出。按字节拼接不会自动加入换行。实验里把类打成 JAR 后，检查文件系统地址、输入路径和输出权限，再运行并用 `-cat` 或长度核验结果。"],key:"代码填空记住 `while ((n = in.read(buf)) != -1)` 和 `out.write(buf, 0, n)`。"}
],tableTitle:"故障发生后，哪份信息能帮上忙",after:3,table:[["信息","记录的内容","用途"],["FsImage","某一刻的命名空间","恢复起点"],["EditLog","之后的操作序列","重放变动"],["块报告","某个 DN 持有的块","重建实时位置"],["心跳","节点存活与运行状态","判断失联"],["校验和","数据的校验信息","发现损坏"]],
labTitle:"断掉一台机架，还能读吗？",labHint:"拖动文件大小，切换布局，再让 A 机架断电。保持断电切换两种策略，数一数第一块还能从几台机器上读，最后恢复供电。",lab(root,done){
root.innerHTML=`<div class="lab-actions"><label>文件大小 <b id="mb"></b> MiB　<input aria-label="文件大小" type="range" min="1" max="384" value="150"></label><select aria-label="块大小"><option value="64">块上限 64 MiB</option><option value="128">块上限 128 MiB</option></select></div><div id="parts" style="display:flex;gap:4px;margin:20px 0 10px"></div><div id="nums"></div><div class="lab-actions" style="margin:18px 0 12px"><button>参考课件第 26 页</button><button>Apache 常见策略</button></div><div id="racks" style="display:grid;grid-template-columns:1fr 1fr;gap:10px;text-align:center"></div><div class="lab-actions" style="margin:12px 0"><button class="primary">A 机架断电</button><button>重置</button></div><div class="lab-note" aria-live="polite"></div>`;
const $=s=>root.querySelector(s),b=root.querySelectorAll("button");let modern=0,off=false,seen=0;
function draw(){let s=+$("input").value,k=+$("select").value,n=Math.ceil(s/k);$("#mb").textContent=s;$("#parts").innerHTML=Array.from({length:n},(_,i)=>`<div style="background:${i%2?'#deebfb':'#c9ede3'};border-radius:6px;flex:${Math.min(k,s-i*k)};min-width:30px;padding:5px 0;text-align:center;font-size:13px">块 ${1+i}<br><b>${Math.min(k,s-i*k)}</b></div>`).join('');$("#nums").textContent=`${s} ÷ ${k} 向上取整得 ${n} 块，三副本共 ${3*n} 份块实例，约占 ${s*3} MiB。上图数字单位为 MiB，窄块已放大。下图只跟踪第 1 块。`;[0,1].forEach(i=>b[i].setAttribute('aria-pressed',i===modern));b[2].textContent=off?"恢复供电":"A 机架断电";
$("#racks").innerHTML=["A","B"].map((x,j)=>`<div class="lab-board" style="padding:10px;${!j&&off?'background:#ffebe6;color:#983917':''}"><b>机架 ${x} · ${!j&&off?"离线":"在线"}</b>${[1,2].map(i=>`<div style="margin:7px 0;background:#ffffffaa;border:1px solid #ccdada;border-radius:7px;padding:6px;font-size:14px">${x+i}　${i===1||j===modern?"副本 "+(i===1?1+j:3):'空闲'}</div>`).join('')}</div>`).join('');$(".lab-note").textContent=off?`第 1 块还有 ${1+modern} 份在线，可从 B1 节点${modern?' 或 B2 节点':''}读取。文件整体可读还要求其余每块都至少有一份可用副本。`:`第一份放在 A1，第二份在 B1。第三份落到 ${modern?'B2，和第二份同机架':'A2，和第一份同机架'}。三份都在不同的节点上。`;if(off){seen|=1<<modern;if(seen===3)done()}}
$("input").oninput=$("select").onchange=draw;[0,1].forEach(i=>b[i].onclick=()=>{modern=i;draw()});b[2].onclick=()=>{off=!off;draw()};b[3].onclick=()=>{modern=0;off=false;seen=0;$("input").value=150;$("select").value=64;draw()};draw()},
tasks:[{ask:"按 64 MiB 块上限、三副本存放 130 MiB 和 62 MiB 两个文件。块数、末块、块实例数、有效数据占用各是多少？若改为 128 MiB 呢？",hint:"按文件分别做除法。末块按实际长度算。",solution:["64 MiB 时，第一个文件切成 64、64、2，第二个文件单独一块 62。合计 4 块，两个末块分别 2 和 62 MiB。","共 4 × 3 = 12 份块实例。有效数据为 (130 + 62) × 3 = 576 MiB。","改为 128 MiB，第一个是 128、2，第二个仍为 62。共 3 块、9 份，末块和有效数据量都不变。"],rubric:["逐文件计算","区分块和副本","解释占用不变"],source:"自拟 · 参考课件第 8、23–26 页"},
{ask:"画出写文件的时序，再解释读文件时首选节点校验失败应如何处理。若仅 NN 故障，SecondaryNameNode 能否立刻接班？",hint:"区分 RPC、数据流与 ACK 的方向。",solution:["客户端 → NN 请求创建，检查通过后申请目标节点。客户端 → D1 → D2 → D3 传包，D3 → D2 → D1 → 客户端 返回 ACK。关闭流并向 NN 请求完成。","读时向 NN 查副本位置，优先就近。校验失败则换同一块的健康副本，报告坏块，由集群安排修复。","SecondaryNameNode 做检查点，无法立即自动接管。高可用部署需有同步状态的 Standby 和故障切换机制。"],rubric:["画出建文件与完成","写对数据与确认方向","说明读失败和检查点"],source:"改编自第 13–16、35–36 页"},
{ask:"输入目录有 a.txt（1030 字节）、b.abc（30 字节）、c.txt（2 字节）。按文件名顺序排除 .abc 并直接拼接。写出上传 a.txt 的命令、Java 循环及结果长度。",hint:"一次创建输出，缓冲区 1024 字节。",solution:["先 `hdfs dfs -mkdir -p /in`，再 `hdfs dfs -put a.txt /in/`。用 PathFilter 排除 .abc，选择普通文件并排序。","在循环外创建输出。逐文件打开，`while ((n = in.read(buf)) != -1) { out.write(buf, 0, n); }`，每个输入用完关闭，最后关输出。","拼接 a 和 c，合计 1032 字节。每次按实际长度写，既不带入旧数据，也不自动添加换行。"],rubric:["方向与路径","过滤和写入长度","结果与关闭时机"],source:"改编自第 39–41、65–73 页"}],
recap:["文件指向有序块，块指向可选的多个节点。","客户端先向 NN 问位置，再和 DN 直接传输正文。","读能换副本，写要反向确认，检查点能加快重启。"],terms:[["Block","按上限切分出来的文件片段。"],["Replica","某一数据块的一份存储拷贝。"],["RPC","像调用本地方法一样向另一台机器发请求。"],["NameNode","管理目录、文件到块的关系和副本位置。"],["DataNode","在本地存放块并传输字节。"],["ACK","下游返回给上游的接收确认。"],["Checkpoint","将镜像和日志合并形成的新恢复起点。"]],links:[["Apache · HDFS 架构与副本策略","https://hadoop.apache.org/docs/stable/hadoop-project-dist/hadoop-hdfs/HdfsDesign.html"],["Hadoop 1.2.1 · 旧版默认值","https://hadoop.apache.org/docs/r1.2.1/hdfs-default.html"],["Apache · 文件系统命令","https://hadoop.apache.org/docs/stable/hadoop-project-dist/hadoop-common/FileSystemShell.html"]]};
;return C;})(),(()=>{
const C={
title:"分布式数据库 HBase",
lead:"学校需要保留每次改分的历史。你知道张三英语现在是 69 分，怎样在几百万行中找到这个分数，又怎样只更新英语、保留数学和旧成绩？先从设计一张表入手。",
sections:[
{name:"有了 HDFS，为什么还需要 HBase",pages:"3–10",p:[
"Bigtable 用网址定位一行，列中保存正文和链接，时间戳标明抓取版本。建立搜索索引需要扫描整表，用户点开一条结果时却只需取到一个网页。",
"HDFS 擅长保存大文件，MapReduce 适合整批处理。若每查一名学生的成绩就启动一次批处理，代价太高。HBase 在分布式存储上提供按行键查找和更新的能力，适合巨大的、各行内容并不整齐的表。",
"记住技术对应关系。谷歌 Bigtable 的文件存储依托 GFS，开源 HBase 通常依托 HDFS。批处理分别有谷歌 MapReduce 和 Hadoop MapReduce，分布式协调则可对应 Chubby 和 ZooKeeper。"
],key:"HBase 属于宽列型 NoSQL 数据库，看到“图数据库”或“传统行式关系库”都要警惕。"},
{name:"表、行键、列族与限定符",pages:"11–16、70、76",p:[
"student 表每行对应一名学生，行键负责唯一标识。课件假设姓名不重名，用 zhangsan、lisi 作行键。可能重名时选学号。",
"建表时先确定列族 score，把成绩这个大类放在一起。族里再按需要写入 English、Math 等列限定符。完整列名写成 `score:English`。冒号左边是族，右边是族内具体项目。",
"某人没有参加计算机考试，就可以不写这个单元格。不同学生有不同列也能共存，这叫稀疏。列限定符可以在写入时增加，新增列族却涉及表结构变更。读写值时由客户端负责把数字或文字编码成字节，再按约定还原。"
],key:"HBase 以列族组织存储。整行仍用行键确定，同一族内各行可以有不同的列。"},
{name:"四个坐标如何保留历史",pages:"15–19",p:[
"固定表名之后，行键、列族、列限定符选中一个单元格，例如 zhangsan 的 score:English。再加时间戳，就能选中该格的一次写入。课件的邮箱例子同理，某学号的 Info:email 可以在两个时刻有不同邮箱。",
"设 t1 写入 69，t2 写入 75，且 t2 较晚。一般查询当前值读到 75。若允许保留两版且历史未过期，指定 t1 就可以读回 69。精确写入同一时间戳可能覆盖同版本，不能把每次调用都算成独立历史。",
"从概念表看，一行中有正文和外链。从物理存储看，contents 和 anchor 两个列族可分别组织。若只读取正文，系统可以避免把外链族的内容一起读出。"
],key:"只给行和列能指定单元格，还要有时间戳才能指明它的某个版本。"},
{name:"与关系数据库怎样比较",pages:"11–13、20–24",p:[
"可以按数据模型、存储、索引、操作和更新五项答题。典型关系库提供有类型的固定字段、SQL 与多种索引，适合关联查询和复杂事务。HBase 使用有序行键、稀疏列族与多版本，常用 Get、Put、Scan。",
"传统行存把同一行的字段靠近存放，取整条记录方便。分析型列存把同一列的值集中起来，利于只读少数属性和压缩。HBase 的“面向列”更准确地说是按列族组织，不能据此推出它能自动加速所有分析连接。",
"访问接口按任务选。管理练习用 Shell，Java 应用可用原生 API，跨语言系统可用 Thrift 或 REST 网关。Pig、Hive 等可用于统计或类 SQL 分析。"
]},
{name:"一张表怎样分给多台机器",pages:"25–29",p:[
"表里的行按行键字节字典序排列。若行键是普通数字字符串，顺序可能是 1、10、2，因为先比第一位。补成 01、02、10 才能得到符合直觉的数字顺序。行键设计还可以让经常一起读取的记录彼此靠近。",
"Region 是一段连续行键范围。假设分界为 m，小于 m 的 lisi 落在左区，大于等于 m 的 zhangsan 在右区。分界键 m 本身进入右区。每个区可单独安排给 RegionServer，一台服务器也可以管理多个区。",
"区域增大后可分裂成两个子区，初期可以引用原存储文件，随后再逐步整理。课件中 1–2 GB 是给定历史硬件背景下的建议，100–200 MB 是更早的例子。实际大小取决于硬件和分裂策略。"
],key:"Region 切的是表中的行键范围，HDFS Block 切的是文件字节。不要把两个大小混用。"},
{name:"从地址簿找到真正的服务器",pages:"26、30–34、36–38",p:[
"Master 开展表管理、Region 分配与负载协调。RegionServer 管理分到的 Region，并实际响应读写。ZooKeeper 提供协调、选主和状态感知等服务。客户端获得目标地址后，直接访问对应的 RegionServer。",
"旧三级寻址中，先问 ZooKeeper 根表在哪儿，再查 `-ROOT-` 找到对应的 `.META.` 分区，最后在 `.META.` 中查用户 Region 的位置。此时查地址已经结束，接下来才是真正读取数据。",
"客户端缓存地址，命中时可直接访问。区域迁移导致缓存失效时再定位。HBase 从 0.96 起已移除旧根表，现代资料使用 `hbase:meta`。注意不同版本的元数据表命名。"
],key:"题目若明确问课件三层结构，就按旧版写顺序和各层职责。不要把 Master 当成每次读写的必经中转站。"},
{name:"推导三级目录的理论容量",pages:"33–34",p:[
"课件假设根表只有一个 Region，每个目录 Region 限制为 128 MB，每个映射条目占 1 KB，按 1024 进位。先换成同一单位，128 × 1024 ÷ 1 = 131072，即 2 的 17 次方。",
"一个根表 Region 能定位这么多个元数据 Region。每一个元数据 Region 又能定位同样多的用户 Region。因此总数是 2¹⁷ × 2¹⁷ = 2³⁴，也就是 17179869184 个。ZooKeeper 只负责指出根表地址，不再增加一层相乘。",
"这个推导忽略其他开销，求的是能寻址的用户 Region 个数。课件这里用的 128 MB 是例题假设，不能拿前面的建议容量代换。"
]},
{name:"动手读写一个单元格",pages:"61–80",p:[
"按实验先创建表 `create 'tempTable','f1','f2','f3'`。执行 `put 'tempTable','r1','f1:c1','hello,dblab'`，再用 `get 'tempTable','r1','f1:c1'` 读取。若把限定符换成未写过的 c3，就查不到对应的值。",
"`list` 查看有哪些表，`scan 'tempTable'` 浏览表内记录。常见访问方式包括按单个行键 Get、按行键范围 Scan 和全表扫描。按普通列值过滤可能仍需遍历许多行。表管理中的 disable 表示停用，enable 表示启用，drop 才是删表。",
"Java 练习可按建立 Connection、用 Admin 创建表和定义列族、通过 Table 提交 Put 或 Get 的顺序理解。用完后先关各操作对象，再关连接。写入时要把表名、行键、族、限定符和值一一对应。"
]},
{name:"扩展阅读 · 更新如何落盘",pages:"35、39–60",p:[
"自学部分可关注写入流程。预写日志 WAL 帮助故障恢复，内存中的 MemStore 暂存变更，刷写后形成 StoreFile。文件过多时可以合并，降低查询多个文件的开销。",
"业务若经常按邮箱查学号，可另建邮箱到学号的索引，再用行键读取。代价是每次更新都要维护更多信息，还需考虑索引与原记录是否同步。"
]}],
after:6,tableTitle:"从表名到一次具体的写入",
table:[["信息","示例","用途"],["表名","student","限定在哪张表查找"],["行键","zhangsan","确定学生"],["列族","score","选择成绩这一组"],["列限定符","English","确定科目"],["时间戳","t1","选择历史版本"],["值","69","返回该时刻的成绩"]],
labTitle:"修改一门课，再读回旧成绩",
labHint:"选中张三的英语，写入新成绩后切换到旧版本，再切回最新值。观察数学成绩和区域位置。",
lab:function(root,done){
 root.innerHTML=`<div class="fa4"><style>.fa4 .f4tbl{display:grid;grid-template-columns:1.35fr repeat(3,1fr);align-items:stretch;gap:4px;margin:10px 0;font-size:14px}.fa4 .f4tbl>*{display:grid;align-items:center;justify-items:center;word-break:break-word;min-width:0;text-align:center;border-radius:6px;padding:8px 1px;white-space:normal}.fa4 .f4tbl strong{background:var(--soft)}.fa4 .f4tbl .f4head{grid-column:2/5;background:#e9f2fe;color:#305985}.fa4 .f4tbl .f4rk{grid-row:1/3}.fa4 .regions{display:grid;grid-template-columns:1fr 1fr;gap:8px;font-size:14px}.fa4 .regions div{background:var(--soft);padding:9px;border:1px solid var(--line);border-radius:6px}.fa4 .regions .here{border-color:var(--teal);background:#ddf4ec}.fa4 .regions small{display:block;font-size:13px}.fa4 .lab-board{font-size:14px;overflow-wrap:anywhere}.fa4 .lab-actions{margin:12px 0}.fa4 .lab-note{margin:10px 0}.fa4 label{display:grid;grid-template-columns:1fr auto;gap:8px;margin-top:12px}.fa4 input{grid-column:1/-1;width:100%;accent-color:var(--teal)}.fa4 .hist{display:flex;gap:8px;flex-wrap:wrap;margin:10px 0}.fa4 .hist button{flex:1 1 90px}.fa4 .focus{color:var(--teal);font-weight:bold}.fa4 .f4tbl [aria-pressed="true"]{background:var(--teal);color:white}</style><div class="regions"><div>左区 · 行键小于 m<small>RegionServer 1</small></div><div>右区 · 从 m 起<small>RegionServer 2</small></div></div><div class="f4tbl"></div><div class="lab-board"></div><label>拟写入成绩<output>75</output><input aria-label="拟写入成绩" type="range" min="0" max="100" value="75"></label><div class="lab-actions"><button class="primary" data-write>写入所选格</button><button data-reset>重置</button></div><div class="hist"></div><div class="lab-note" role="status"></div></div>`;
 const $=s=>root.querySelector(s),students=['lisi','zhangsan'],cols=['English','Math','Computer'],rng=$('input');
 let records,row,col,ver,oldSeen,passed=false,clock;
 $('.f4tbl').innerHTML='<strong class="f4rk">行键</strong><strong class="f4head">列族 score</strong>'+cols.map(c=>'<strong>'+c+'</strong>').join('')+students.map((n,r)=>'<b>'+n+'</b>'+cols.map((c,k)=>`<button data-cell="${r}${k}" aria-label="${n} 的 ${c}"></button>`).join('')).join('');
 function draw(msg){
  const values=records[row][col],latest=values[0],current=values[ver];
  root.querySelectorAll('.regions div').forEach((b,i)=>b.classList.toggle('here',i===row));
  root.querySelectorAll('[data-cell]').forEach((b,i)=>{let r=Math.floor(i/3),k=i%3;b.setAttribute('aria-pressed',String(row===r&&col===k));b.textContent=records[r][k][0].score});
  $('.lab-board').innerHTML='student 表 · 最新值见上方<br>['+students[row]+', score, '+cols[col]+', t'+current.t+'] → <b class="focus">'+current.score+' 分</b>';
  $('.hist').innerHTML=values.map((v,i)=>`<button data-ver="${i}" aria-pressed="${ver===i}">t${v.t} · ${i?'历史':'最新'} · ${v.score}</button>`).join('');
  root.querySelectorAll('[data-ver]').forEach((b,j)=>b.onclick=()=>{
   ver=j;const target=row===1&&col===0&&values.length>1;
   if(target&&j)oldSeen=true;
   const hit=target&&oldSeen&&j===0;
   draw(hit?'已按时间戳读到同一格的历史和最新值。更改一门课程不会覆盖其他科目。':j?'这是保留的旧版本。上方表格依然显示每个单元格最新值。':'这里读的是该格最新值。');
   if(hit&&!passed){passed=true;done()}
  });
  $('.lab-note').textContent=msg
 }
 root.querySelectorAll('[data-cell]').forEach((b,i)=>b.onclick=()=>{row=Math.floor(i/3);col=i%3;ver=0;draw('行键 '+students[row]+' 在'+(row?'右':'左')+'区。当前列为 score:'+cols[col]+'。'+(row===1&&col===0?'写入不同的新分数，再点历史版本。':'目标是 zhangsan 的 English。'))});
 rng.oninput=()=>$('output').textContent=rng.value;
 $('[data-write]').onclick=()=>{
  const v=records[row][col];if(+rng.value===v[0].score)return draw('当前分数与新分数相同。把滑块调到另一个数，便于比较版本。');
  v.unshift({score:+rng.value,t:++clock});v.splice(2);ver=0;if(row===1&&col===0)oldSeen=false;
  draw('已生成 t'+clock+'。本例模拟列族最多保留两个版本。可点历史记录查看先前的值。')
 };
 function init(){records=[[55,100,88],[69,86,77]].map(r=>r.map(v=>[{t:1,score:v}]));row=col=ver=0;clock=1;oldSeen=false;rng.value=75;rng.oninput();draw('上表按行键排序。先点 zhangsan 所在行的 English 成绩 69。')}
 $('[data-reset]').onclick=init;init()
},
tasks:[
{ask:"为什么 HDFS 和 MapReduce 已能处理网页，还要引入 HBase？用一次抓取和一次查询来解释。",hint:"比较整表离线处理和只取一行的时效。",solution:["HDFS 支持分布式存储，MapReduce 可批量建立索引。","HBase 可把网址设计为行键，网页属性放入列族，时间戳标记不同抓取版本。","用户按网址获取一行时可定位相应 Region，避免每次都启动大范围批处理。"],rubric:["说明批处理用途","构造网页坐标","说明按键读写与延迟优势"],source:"改编自参考课件第 5–10 页"},
{ask:"旧三级目录中每个 Region 限 128 MB，每个映射条目占 1 KB，按 1024 进位。一个根表 Region 最多能定位多少用户 Region？若条目改成 2 KB 呢？",hint:"计算两层目录分别能存多少条。条目变大时两层都会变化。",solution:["每层容量是 128 × 1024 ÷ 1 = 2¹⁷ 条。","两层相乘得 2³⁴ 个用户 Region，ZooKeeper 只提供根表位置。","条目变成 2 KB 后每层减半为 2¹⁶，结果为 2³²，是原来的四分之一。"],rubric:["进位和每层数量","两层相乘","变式计算与单位"],source:"改编自参考课件第 33 页"},
{ask:"以姓名作唯一行键，创建 student 表并写入、读取张三英语 69 分。若还需保留改分前的值，说明两个必要条件。",hint:"按表名、行键、列族与限定符、值排列参数。",solution:["建表可用 `create 'student','score'`，写入 `put 'student','zhangsan','score:English','69'`。","用 `get 'student','zhangsan','score:English'` 定位读取。","改分时使用不同的时间戳，列族允许保留至少两个版本且历史未过期，读取旧成绩时再指定历史版本。"],rubric:["建表及 put 正确","get 参数正确","时间戳与版本保留条件"],source:"改编自参考课件第 63–65、70–80 页"}
],
recap:["行键、列族、列限定符和时间戳确定表内的一个版本。","Region 按连续行键范围切分，由 RegionServer 提供实际读写。","课件三级目录是旧模型，两层映射容量相乘才得到用户 Region 数量。"],
terms:[["行键","唯一标识一行并决定行排序的字节串。"],["列族","在建表时确定的一组相关列。"],["限定符","列族内具体的列名。"],["时间戳","区分同一单元格多个版本的标记。"],["Region","按连续行键范围分出的管理和分配单位。"],["RegionServer","负责一组 Region 并处理读写请求的服务。"],["稀疏","行和列的组合很多，但只有一部分实际有值。"]],
links:[["Apache HBase · 数据模型与架构","https://hbase.apache.org/book.html"],["Apache HBase 1.4 · 版本变更与架构","https://hbase.apache.org/1.4/book.html"],["Apache HBase · RegionServer","https://hbase.apache.org/docs/architecture/regionserver/"]]
};
;return C;})(),(()=>{
const C={
title:"NoSQL 数据库",
lead:"同一款校园应用既要记录缴费，又要展示头像、好友和帖子。哪些数据可以晚几秒更新，哪些必须立刻准确？先用访问方式选择模型，再用一次网络中断理解一致性的代价。",
sections:[
{name:"NoSQL 为什么兴起",pages:"3–8",p:[
"NoSQL 常解释为 Not Only SQL，统称多种非关系型数据系统。先分清三个层次。第一，互联网业务给传统部署带来海量数据、高并发、扩展和可用性三方面压力。加机器时还要重分数据、迁移热点、处理复制延迟和故障切换。",
"第二，不同任务追求的目标有差异。离线分析希望每小时扫过更多记录，在线登录则希望每次请求很快返回。第三，一些业务可以放宽限制。例如浏览量稍晚刷新可以接受，按用户号取头像也用不到复杂的多表查询。",
"因此有些系统把数据按键分散到许多机器，让每次访问尽量碰到更少的节点。增加节点以扩充能力叫横向扩展。若大量请求都集中在同一个热门键上，光增加机器仍可能无济于事。"
],key:"问兴起原因要写规模压力、业务差异、部分场景可以放宽事务或查询要求。只问 Web 需求时展开第一项。"},
{name:"关系库的长处还在什么地方",pages:"9–13",p:[
"关系数据库以表表示实体，以关系代数为理论基础，常用 SQL 做连接与聚合。举例说，选课表的学号若有外键指向学生表，输入一个不存在的学号就会被拒绝。这类约束帮助数据库维护完整性。",
"许多 NoSQL 系统允许不同记录保留不同字段，便于处理半结构化数据。代价是跨记录的约束可能要应用自行维护，各产品也缺少一套统一的查询接口。能否跨表事务、能否强一致读取，还要看具体产品、操作范围和配置。",
"例如 HBase 支持单行原子操作，不能由此推出任意跨行转账都能打包提交。缴费账本可以使用关系库，访问日志按行键进入列族库，同一个应用完全可以同时使用两类系统。"
],key:"模式灵活不等于数据无需校验。不同 NoSQL 产品对事务的支持范围有差异。"},
{name:"四种模型从查询方式辨认",pages:"14–24",p:[
"登录时已经有会话编号，只想快速找到用户信息，可按一个键查一个值。Redis 常用作键值缓存。成绩记录则可能有许多稀疏的科目列，HBase 以行键定位学生，把相关列归入列族，适合按行键或连续行键范围访问。",
"帖子包含标题、正文、标签数组，字段数可能随帖子类型变化。文档数据库能在一条记录里嵌入子对象，并按其中的字段查询。若问题改成“我的朋友还认识谁”，重点转向关系路径，图数据库可以把人作为顶点，把相识关系作为边。",
"文档和键值都能靠标识取记录。区别在于典型文档库理解文档内部的字段结构，可以给字段建索引。图数据库里的图表示实体连接关系，和保存照片文件是两个概念。"
]},
{name:"网络分区时，三项保证为何冲突",pages:"25–32",p:[
"课件把 CAP、BASE、最终一致性列为三大基石。CAP 中的 C 是一致性，在这里要求读写像发生在同一份数据上，已完成的写能被后续读取看到。A 是可用性，正常节点收到的请求都能完成并给出有效结果。P 是分区容忍性，系统必须能应对部分节点间的通信中断。",
"假设甲乙两地原来都显示余票 1。网络断开后，甲成功售票并确认余票为 0。此时乙收到查询，却收不到更新。乙如果继续按旧记录返回 1，就违反上述一致性。若乙拒绝查询或一直等待，就无法保证可用性。",
"分区期间优先保证一致性的策略称 CP，可能暂停部分服务。优先保证可用性的策略称 AP，可能暂时给出旧值。CA 的讨论以不要求承受这种分区为前提。网络健康时没有必要一直舍弃 C 或 A。"
],key:"简答 CAP 要举出“新值写成，消息未到，另一侧读旧值或无法答复”的具体冲突。"},
{name:"从一次转账记住 ACID 与 BASE",pages:"33–36",p:[
"转账时扣款与入账一起成功或一起撤销，叫原子性。账户变化符合业务约束，叫一致性。并发事务之间的干扰受到隔离级别约束，叫隔离性。提交后结果能经受故障恢复，叫持久性。这四项合称 ACID，其中的 C 强调约束，与 CAP 的 C 含义有别。",
"换成帖子点赞，网络故障时先保证浏览等核心功能，叫基本可用 BA。各地计数在同步途中可以不同，叫软状态 S。若不再有新写入且复制与修复能够继续，副本最终收敛，叫最终一致性 E。合起来就是 BASE。"
],key:"ACID 描述事务应满足的性质，BASE 描述允许暂时差异的一种设计思路。"},
{name:"最终一致，到底能看到什么",pages:"36–38",p:[
"从提交修改到副本都能看到修改的时间，称为不一致窗口。假设你把昵称从甲改成乙，再次查看自己的页面至少能看到这次更新，叫读己之所写。只在当前登录会话里给这种保证，是课件中的会话一致性。",
"一旦已经读到新版，随后读取不会退回更旧的版本，叫单调读。同一用户先改成乙再改成丙，系统按这个顺序应用，叫单调写。朋友看了新帖后才写出回复，其他人能看到这条回复时也能看到它依赖的原帖，体现因果一致性。",
"这些保证解决的问题各有侧重。即使知道系统最终会同步，也推不出修改后一秒内一定同步，更推不出其他人此刻已经读到了新昵称。"
]},
{name:"用副本集合算 N、W、R",pages:"39–40",p:[
"设固定副本总数为 N，写成功需要 W 个副本确认，读要收集 R 个副本的值。把写集合与读集合画在同一排机器上。若 W + R 大于 N，两组至少重叠 W + R − N 个节点，否则它们有可能完全分开。",
"例如 N 为 3，W 为 2，已写到甲、乙。只读丙可能取到旧值。若改读任意两台，必定碰到甲或乙。再按版本取新值，就能在这次无并发写的例子里看到刚才的修改。把 W 增到 3 可以只读一台，却会在一台失联时无法凑齐写确认。",
"课件把读写集合必相交作为简化模型中强一致的判断依据。严格来说，还需考虑版本比较、并发写入与故障恢复等协议。即使两组可能不相交，也只说明存在读旧值的可能。"
],key:"保证相交的最小读数为 R = N − W + 1。等号 W + R = N 时不保证相交。"},
{name:"NewSQL 与 MongoDB 实例",pages:"41–63",p:[
"NewSQL 希望保留关系模型、SQL 和事务能力，同时改善分布式扩展。MongoDB 走的是文档模型。关系库的表、行、列可分别类比集合、文档、字段。文档按 BSON 存储，写出来类似 JSON，普通集合用 `_id` 标识文档。",
"以博客为例，作者、标题和少量评论可以一起保存，读取文章时一次取回。若评论持续增长，也可以另建集合并保存文章编号。课件用嵌入文档减少表连接，现代 MongoDB 还可用 `$lookup` 做关联。",
"在已连接的 Shell 里，`use campus` 选择数据库，`db.posts.insertOne({title:'复习',likes:3})` 写入文档，`db.posts.find({likes:3})` 按字段查询。仅切换名称未必已经创建数据库。课件旧写法 insert 和 Java 驱动示例，抓住连接、选择库与集合、写入文档这条主线即可。"
]}
],
tableTitle:"按要回答的问题选择数据模型",after:3,
table:[["模型与代表","常见组织方式","典型问题"],["键值 · Redis","键 → 值","会话 X 属于谁"],["列族 · HBase","行键 → 列族与列","这段学号有哪些成绩"],["文档 · MongoDB","集合中存嵌套文档","哪些文章带有某个标签"],["图 · Neo4j","顶点和关系边","甲和乙有哪几位共同好友"]],
labTitle:"三个副本，能读到新昵称吗",
labHint:"先让读写集合完全分开，再增大读集合。看清偶然读到新值和一定能接触到新值的区别。",
lab:function(root,done){
 let wr=[true,true,false],rd=[false,false,true],seen=false,finish=false;
 root.innerHTML=`<div class="q5"><style>.q5{display:grid;gap:12px;background:white}.q5 .replicas{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:6px}.q5 .one{padding:10px 4px;border:1px solid var(--line);border-radius:8px;display:grid;gap:8px;text-align:center}.q5 .one button{padding:8px 4px;font-size:14px}.q5 .one small{line-height:1.7;font-size:13px}.q5 .value{border-radius:6px;padding:8px 0;color:#904e12;background:#ffefdb}.q5 .value.fresh{color:#126956;background:#dff5ea}.q5 .lab-board{text-align:center;line-height:1.8}.q5 .one.match{border-color:var(--teal);background:#f2fbf7}.q5 [data-math]{font-size:14px;line-height:1.7}</style>
 <div class="lab-actions"><button type="button" data-reset>重置</button><button type="button" data-full>全部写入</button></div>
 <div class="replicas">${['甲','乙','丙'].map((x,i)=>`<div class="one"><b>副本${x}</b><button type="button" data-write="${i}">写确认</button><div class="value"></div><button type="button" data-read="${i}">读取</button><small></small></div>`).join('')}</div>
 <div data-math></div><div class="lab-board" data-out></div>
 <div class="lab-actions"><button type="button" class="primary" data-test>执行读取</button></div><div data-note class="lab-note" aria-live="polite"></div></div>`;
 const $=s=>root.querySelector('[data-'+s+']'),cnt=a=>a.filter(Boolean).length;
 function draw(){
 const w=cnt(wr),r=cnt(rd),both=cnt(rd.map((x,j)=>x&&wr[j])),least=Math.max(0,w+r-3);
 root.querySelectorAll('.q5 .one').forEach((el,i)=>{
  el.classList.toggle('match',rd[i]&&wr[i]);
  el.querySelector('.value').textContent=wr[i]?'新昵称':'旧昵称';el.querySelector('.value').classList.toggle('fresh',wr[i]);
  el.querySelector('small').textContent=rd[i]&&wr[i]?'读写交集':rd[i]?'只读此处':wr[i]?'仅写入':'未参与';
  for(const [s,a] of [['write',wr],['read',rd]]){const b=el.querySelector('[data-'+s+']');b.setAttribute('aria-pressed',String(a[i]));b.disabled=a[i]&&cnt(a)===1;b.onclick=()=>{a[i]=!a[i];draw()}}
 });
 $('math').textContent='本次写 W = '+w+'，读 R = '+r+'。'+w+' + '+r+(w+r>3?' > ':w+r===3?' = ':' < ')+'3。最少相交 '+least+' 台，本次相交 '+both+' 台。';
 $('out').textContent='点击“执行读取”查看返回值';
 $('note').textContent='上排选择哪些节点确认新昵称，下排选择向谁读取。每次调整都代表一次独立试验，至少保留一台读和一台写。';
 $('test').onclick=()=>{
   $('out').textContent='按版本选出最新返回值 → '+(both?'新昵称':'旧昵称');
   $('note').textContent=least?'无论怎么选相同数量的节点，读写集合必相交。'+(seen?'已完成对比。':'试试重置后先执行一次读取。'):both?'本次恰好读到了新值，但换一组读节点可能读到旧值。':'这次只读到旧值。再选一个写过的节点加入读取，观察交集下限。';
   if(!both)seen=true;if(seen&&least&&!finish){finish=true;done()}
 };
 }
 $('reset').onclick=()=>{wr=[true,true,false];rd=[false,false,true];draw()};$('full').onclick=()=>{wr=[true,true,true];draw()};draw()
},
tasks:[
{ask:"简述 NoSQL 兴起的三层原因。为什么数据库扩容后仍要考虑业务类型？",hint:"分别从用户规模、工作负载和应用能接受的限制入手。",solution:["数据量和并发量增长，系统还需方便扩展并持续提供服务。","离线分析重吞吐，在线查询重响应时间，同一种架构难以在所有场景都合适。","部分业务只需简单按键查询，允许短暂延迟。扩大传统部署仍会面对数据重分布、复制延迟和热点迁移。"],rubric:["写出规模和可用性压力","比较吞吐与延迟","指出哪些特性可以放宽并解释扩容代价"],source:"改编自参考课件第 5–8 页"},
{ask:"N = 5，W = 3。R = 2 能否保证交集？最少应读几台？若有两台不可用，还能满足这个读写方案吗？",hint:"先选定甲、乙、丙写入，再列出一种完全绕开它们的读集合。",solution:["R = 2 时可只读丁和戊，3 + 2 = 5，不保证相交。","要保证相交，最小 R 为 5 − 3 + 1 = 3。读三台至少命中一台写过的节点。","还剩三台时，若三台之间通信正常且均能响应，W、R 都等于 3，数量上仍满足要求，但不能再少一台。"],rubric:["给出反例","推出最小读数和交集下限","按可用节点数分析读写条件"],source:"改编自参考课件第 39–40 页"},
{ask:"为校园网站的缴费、帖子、好友推荐各选一种存储模型。如果网络断开，余票和浏览量分别优先保证什么？",hint:"先说数据怎样访问，再比较选错数据会造成的后果。",solution:["缴费可用事务型关系库保障账务约束。帖子适合用文档库表示标签与评论。好友路径适合图数据库。","余票若必须避免超卖，分区期间宁可限制一侧售票，优先一致性。","浏览量可先提供本地统计，允许短期不一致，通信恢复后按计数合并规则收敛。"],rubric:["模型与访问方式匹配","说明售票优先一致性的代价","说明计数优先可用及同步条件"],source:"自拟"}
],
recap:["按访问方式区分键值、列族、文档和图。","网络分区期间，要权衡线性一致与请求可用。","固定副本集合中，W + R 大于 N 保证读写集合相交。"],
terms:[["横向扩展","通过增加机器扩大服务能力。"],["网络分区","机器仍在运行，部分节点间却不能互通。"],["CAP","分布式系统中的一致性、可用性、分区容忍性。"],["BASE","基本可用、软状态、最终一致性。"],["ACID","原子性、一致性、隔离性、持久性。"],["BSON","MongoDB 使用的二进制文档表示。"]],
links:[["Apache Cassandra · 副本与一致性","https://cassandra.apache.org/doc/latest/cassandra/architecture/dynamo.html"],["MongoDB · 文档结构","https://www.mongodb.com/docs/manual/core/document/"],["MongoDB · 插入单条文档","https://www.mongodb.com/docs/manual/reference/method/db.collection.insertOne/"]]
};
;return C;})(),(()=>{
const C={
title:"云数据库与 UMP",
lead:"选课系统平时只有几百人在用，开课前一晚却要应付几万次查询。怎样临时扩容、给不同学院隔开资源，又在主库故障时保持应用入口不变？跟着一条选课请求走进云数据库。",
sections:[
{name:"把数据库作为服务交付",pages:"3–8",p:[
"云计算把分散的计算、存储和网络资源集中调配，通过网络按需提供。数据库服务把其中一部分资源组织成可使用的数据库实例。用户选择规格、引擎和位置，服务方承担约定范围内的部署、监控、备份和维护。",
"想象学校为迎新系统单独买一台很大的数据库服务器。机器按峰值购买，平时大量资源闲置。使用云服务时，可以根据负载调整容量，按用量或规格付费。动态扩展、高可用、易用、性能和使用成本都是评价维度，具体收益要看工作负载与服务配置。",
"关系型、文档型描述数据如何组织，云数据库描述能力怎样交付。一套由云平台托管的 MySQL 既是关系数据库，也属于云数据库。使用托管服务后，表结构、账号权限、应用查询和恢复验证仍需规划。"
],key:"从数据模型和服务方式两个角度解释云数据库，避免把它当成 NoSQL 的一种。"},
{name:"从需求识别云数据库产品",pages:"9–13、52–55",p:[
"当应用需要用 SQL 连接学生、课程和选课表，并用事务避免扣名额后没有生成选课记录，可选托管关系库，如 Amazon RDS、Google Cloud SQL 或微软的 Azure SQL Database。课件也使用旧名 SQL Azure。",
"课程案例中，SimpleDB 是早期非关系服务，DynamoDB 面向键值和文档访问。若知道学号就能直接获取个人资料，可考虑这样的访问模式。要分析过去几年的选课变化，则是分析型数据仓库的任务，Amazon Redshift 属于这一类。",
"产品能使用 SQL 并不自动说明它面向在线交易。答题时先判断是查单条、做多表事务，还是扫描大量历史记录，再写对应的产品。"
]},
{name:"把 UMP 的请求路径与管理路径分开",pages:"14–24",p:[
"UMP 是课件中的 MySQL 云数据库方案。它给用户统一入口，把后端资源放在池中分配。外面看起来像一个服务，内部可以部署多台服务器，以免某台机器出故障就中断整个系统。",
"用户用原来的 MySQL 客户端连接 Proxy。代理根据用户名获取认证信息、配额和路由。路由表记着某个用户应该去哪个后台实例。Proxy 解析 SQL，再把请求交给合适的 MySQL 实例。",
"Controller 负责管理集群成员、实例、路由与故障恢复。Agent 驻在运行 MySQL 的机器上，执行创建、备份、迁移和切换等操作。Web 控制台提供管理入口。日志分析服务器记录和分析慢查询，信息统计服务器跟踪连接数、吞吐和实例状态。",
"例如管理员要求备份，Controller 负责协调，Agent 在目标机器上执行。学生查询课表则经过 Proxy，不必让 Controller 逐条代为运行 SQL。"
],key:"追踪一条查询看 Proxy，追踪一次管理操作看 Controller 与 Agent。"},
{name:"四种依赖如何配合",pages:"16–21",p:[
"Controller 需要记住用户名和实例地址的对应关系。Mnesia 是支持事务的分布式数据库，在这里存管理元数据。多个控制节点同时在线时，ZooKeeper 提供共享配置、分布式锁和实例监控，借助锁可以选出统一调度的负责人。",
"一旦路由发生改变，RabbitMQ 通过消息队列把管理通知传给相关组件。客户端连接多时，LVS 在入口执行网络负载均衡。把请求分散给多台服务器与决定某条 SQL 该访问哪个库，属于不同层面的选择。"
],key:"记住四个动作。Mnesia 存信息，ZooKeeper 做协调，RabbitMQ 传消息，LVS 分流量。"},
{name:"一次故障怎样改变读写路线",pages:"25–29",p:[
"主库 A 处理更新，从库 B 复制数据。课件的读写分离策略允许 Proxy 把读查询分配到主、从库，写入则发到主库。刚选上课就查不到记录，可能是查询走了还没追齐的从库。此时可让这次关键查询读主库。",
"主库失效时，ZooKeeper 监测到异常并通知 Controller。管理端将故障实例标为不可用，协调从库接手，更新路由表，再通过 RabbitMQ 通知各 Proxy。客户端仍按同一入口访问。若复制有延迟，还要评估故障前最后几笔写入的状态。",
"旧主库恢复后先追赶故障期间的新变化。课件的回切例子在最后同步时短暂停写，核对一致后才更新路由并恢复服务。直接让刚启动的旧主库接收新写入，可能造成两边状态冲突。"
],key:"切换时要写明谁发现、谁决定、谁通知、谁改变转发路线。入口保持不变不代表每条在途请求都一定成功。"},
{name:"分片、资源隔离和安全",pages:"29–33",p:[
"复制让多台机器保存同一批记录。分片把不同记录分到不同实例，例如按学号奇偶分开。查一个学生可定向访问一个分片。查全校人数，Proxy 可重写成两条子查询，分别计数再相加。两个完整副本的计数却不能相加，否则会重复。",
"按机房和机型划分资源池，优先选择负载较轻的机器。小用户可共享实例，中型用户独占实例，大用户横跨多个分片。迁移时，课件中的愚公系统先全量复制，再从二进制日志补齐新增变化。",
"多个实例共用物理机时，用 cgroup 限制进程的 CPU、内存和磁盘资源。多个用户共享同一实例时，可在 Proxy 按用户限制每秒查询数 QPS。课件还列出加密连接、来源 IP 白名单、操作审计日志和 SQL 拦截四种数据安全措施。"
],key:"QPS 计查询，IOPS 计存储读写操作。一次查询可能触发多次磁盘访问。"},
{name:"AWS 与 SQL Azure 的分工",pages:"34–59",p:[
"AWS 的区域 Region 表示地理范围，区域内可划分多个可用区，帮助隔离故障。边缘节点贴近用户做内容分发。EC2 提供计算实例，EBS 以块设备形式供虚拟机当磁盘使用，S3 则把对象存入桶中，通过接口存取。",
"课件里的离线作业从 S3 取数据，分配 EC2 运行 Hadoop，监控负载并调节资源，结果写回存储后释放临时计算资源。由此可以看出计算时间和数据保存时间能够不同。",
"旧版 SQL Azure 示例把同一划分键的行归在一起，用分区作为复制、迁移与均衡的单位。全局分区管理器维护映射，协议网关转发请求，SQL Server 实例处理数据，Fabric 跟踪机器状态并参与选主。这里描述的是课件架构示例。"
]},
{name:"把本地 MySQL 迁到云端",pages:"60–76",p:[
"阿里云 RDS 案例中，一个实例能承载多个逻辑数据库，共享计算、内存和磁盘资源。选地域时要考虑应用与数据库间的网络距离。估算空间还应包括日志等开销，不能只看数据表大小。",
"迁移前先备份并验证可恢复，准备权限受限的迁移账号，核对连接范围、源库配置和二进制日志模式。课件使用 ROW 模式记录逐行变化。迁移后核验关键表行数、抽样数据和业务查询，追齐增量再切换应用连接。旧版控制台按钮和地域数量都可能变化。"
]}
],
tableTitle:"UMP 故障切换中的角色分工",after:5,
table:[["组件","处理对象","在切换时做什么"],["ZooKeeper","实例状态和协调信息","报告故障，协调管理角色"],["Controller","主从角色与路由决策","组织切换，更新路由"],["Mnesia","集群管理元数据","记录更新后的映射"],["RabbitMQ","消息","分发路由变化通知"],["Proxy","客户端 SQL","按新路由转发"],["Agent","宿主机上的实例","执行本机管理动作"]],
labTitle:"跟踪选课记录的读写路线",
labHint:"先模拟选课，再读从库。等数据同步后模拟主库离线，跟着管理通知完成切换，重新查询已选人数。",
lab:function(root,done){
 let i=0,won=false;
 const action=['提交选课','从 B 查询','同步到 B','A 离线','更新路由','重新查询','再做一遍'];
 const route=['应用 → Proxy → A','应用 → Proxy → A','应用 → Proxy → B','A → 复制 → B','ZooKeeper → Controller','Controller → RabbitMQ → Proxy','应用 → Proxy → B'];
 const notes=['A 和 B 都记录了 20 人。点击提交选课，在主库写入一条新记录。','A 已确认 21 人。B 还没收到新记录。预测读 B 会显示多少人。','读到了 20，差一人。对刚修改的关键记录，可改读 A。这里先让 B 接收更新。','主从都显示 21。现在模拟 A 故障，观察旧路由还能不能用。','A 已失联，旧路由暂时不可用。ZooKeeper 通知 Controller，接下来协调 B 接手。','B 已升为主库。Controller 更新路由，借助 RabbitMQ 把变化通知 Proxy。','同一个应用入口经新的路由读到 21 人。本例先同步再切换，故障前的选课记录已在 B 上。'];
 root.innerHTML=`<div class="ump6"><style>.ump6{display:grid;gap:12px;background:#fff;color:var(--ink)}.ump6 .instances{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:10px}.ump6 .instances div{display:grid;gap:5px;border:1px solid var(--line);text-align:center;padding:12px 5px;border-radius:9px}.ump6 .instances .prime{background:#e4f7ef;border-color:var(--teal)}.ump6 .instances .bad{background:#ffefdb;color:#904e12}.ump6 strong{font-size:20px}.ump6 .lab-board{text-align:center;overflow-wrap:anywhere;line-height:1.8}.ump6 small{font-size:13px}.ump6 .stages{display:flex;gap:4px}.ump6 .stages i{height:5px;background:var(--line);border-radius:4px;flex:1}.ump6 .stages .now{background:var(--teal)}</style><div class="stages"></div><div class="lab-board" data-route></div><div class="instances"></div><div class="lab-actions"><button type="button" data-back>上一步</button><button type="button" data-go class="primary"></button><button type="button" data-reset>重置</button></div><div class="lab-note" data-note aria-live="polite"></div></div>`;
 const $=q=>root.querySelector(q);
 function draw(){
 $('.stages').innerHTML=action.map((_,j)=>'<i class="'+(j<=i?'now':'')+'"></i>').join('');
 $('[data-route]').innerHTML='<small>第 '+(i+1)+' 步 · '+(i===4||i===5?'管理通知':'数据路径')+'</small><br><b>'+route[i]+'</b>';
 $('.instances').innerHTML='<div class="'+(i>=4?'bad':'prime')+'"><b>A · '+(i>=4?'离线':'主库')+'</b><strong>'+(i>=4?'不可达':i?'21 人':'20 人')+'</strong><small>'+(i>=4?'停止访问':'接受写入')+'</small></div><div class="'+(i>=5?'prime':i===1||i===2?'bad':'')+'"><b>B · '+(i>=5?'新主库':'从库')+'</b><strong>'+(i>=3?21:20)+' 人</strong><small>'+(i>=5?'接受写入':i===1||i===2?'落后 1 条':'已同步')+'</small></div>';
 $('[data-note]').textContent=notes[i];$('[data-back]').disabled=i===0;$('[data-go]').textContent=action[i];if(i===6&&!won){won=true;done()}
 }
 $('[data-go]').onclick=()=>{i=(i+1)%7;draw()};$('[data-back]').onclick=()=>{i=Math.max(0,i-1);draw()};$('[data-reset]').onclick=()=>{i=0;draw()};draw()
},
tasks:[
{ask:"云数据库是否必定属于 NoSQL？说明实例、数据库与资源池的关系。",hint:"把服务提供方式、数据组织方式和资源分配分开。",solution:["云数据库按服务方式分类，托管关系库和托管 NoSQL 都可在云上运行。","资源池汇集机器资源，实例获得其中一部分计算与存储能力。","同一实例可以承载多个逻辑数据库，它们共享资源，所以一个库的负载可能影响另一个库。"],rubric:["举出托管关系库作反例","说明资源池向实例分配资源","说明实例与逻辑数据库的关系"],source:"改编自参考课件第 5–8、30、62 页"},
{ask:"一秒收到 800 次查询和 200 次更新。按课件策略写入都到主库，读请求平均发往主从两库。两库各处理多少请求？希望两库请求数量相同应怎样调整？",hint:"先分配必须发给主库的 200 次写，再考虑 800 次读。",solution:["均分读取时两库各有 400 次读，主库还需承担 200 次写，合计主 600、从 400。","总共 1,000 次，若两库各处理 500 次，主库应承担 300 次读和 200 次写，从库承担 500 次读。","这是请求条数的平衡。若读写成本不同，或部分查询必须读主库，不能直接推出实际资源开销也相同。"],rubric:["算出主 600、从 400","调整为主读 300、从读 500","指出请求数量与资源成本的差别"],source:"改编自参考课件第 28 页"},
{ask:"UMP 主库故障时，从发现异常到恢复访问依次需要哪些组件？旧主库恢复后为什么不能立即切回？",hint:"按监控、决策、传递、转发追踪路由变化。",solution:["ZooKeeper 报告主库异常，Controller 标记旧主不可用并协调从库接手。","Controller 更新路由，用 RabbitMQ 通知各 Proxy 按新路线转发。","故障期间原从库可能已有新记录。旧主需复制并追齐，按课件方案短暂停写、核对一致后再切回。"],rubric:["正确区分监测和决策","说明通知机制与代理转发","解释旧主追齐与回切条件"],source:"改编自参考课件第 26–27 页"}
],
recap:["云数据库是一种服务交付方式，支持多种数据模型。","Proxy 转发查询，Controller 协调管理，Agent 执行本机操作。","复制保留同一数据，分片分担不同数据，资源隔离控制相互影响。"],
terms:[["实例","可独立配置和管理的数据库服务单元。"],["资源池","统一管理并分配的计算与存储资源。"],["路由表","从用户或数据分片找到目标实例的映射。"],["读写分离","根据操作类型把请求发给合适的数据库实例。"],["分片","按规则把不同记录分布到不同实例。"],["QPS","每秒处理的查询数量。"],["IOPS","每秒执行的存储输入输出操作数。"]],
links:[["Amazon RDS 官方概览","https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/Welcome.html"],["Amazon DynamoDB 官方概览","https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/Introduction.html"],["Erlang · Mnesia 事务与分布式数据库","https://www.erlang.org/doc/apps/mnesia/mnesia.html"]]
};
;return C;})(),(()=>{
const C={
title:"MapReduce 批处理",
lead:"一百台机器各存着一批文档。要统计全校文档中每个词出现了多少次，怎样让各台机器独立工作，又保证同一个词最终只得到一个总数？从纸上分工开始，再看框架如何完成这件事。",
sections:[
{name:"为什么把计算送到数据旁边",pages:"4–8",p:[
"统计词频时，甲、乙各读一批文档，互不询问。把同一词的次数相加就得到总数。这类对已收齐的数据集中处理的任务适合离线批处理。",
"传统 MPI 用消息传递接口让程序员控制进程之间的收发，适合紧密协作的计算。面对海量文件，还需安排分工、传输和故障恢复。Google 提出 MapReduce，把规律性的工作交给框架。Hadoop 提供开源实现，能在普通服务器组成的集群上扩展，失败任务可以重试。",
"传程序比传海量日志省。调度器尽量把 Map 任务派到有输入副本的节点或相邻节点，节省网络带宽。这叫数据局部性。后面的汇总仍要收集不同机器的结果。"
],key:"比较 MPI 时从编程、容错、扩展和适用任务四方面作答。MPI 也可在分布式内存机器上使用。"},
{name:"先确定键和值",pages:"9–12",p:[
"把一条记录写成 (键, 值)。键决定谁应放在一起，值携带接下来要处理的信息。词频题里记录可是一整行，Map 输入的值是这一行文字。课件用行号示意输入键，Hadoop 常用的 TextInputFormat 实际给的是行起始字节偏移量。",
"Map 逐条处理输入，每条输入可产生零到多条输出。读到 `a b a` 就依次写出 (a,1)、(b,1)、(a,1)。重复键完全合法。按键分组后，Reduce 一次接收一个键和它对应的一组值，例如 (a,[1,1])，再求和得到 (a,2)。"
],key:"若题目问 Map 直接输出，看到几个词就写几对。分组和求和各有自己的阶段。"},
{name:"谁提交作业，谁执行任务",pages:"13–15",p:[
"在 MapReduce 1.0 中，作业 Job 分成多个任务 Task。Client 提交作业并查询状态。主节点的 JobTracker 监控资源、调度作业、跟踪进度，任务失败时可安排其他节点重做。",
"工作节点的 TaskTracker 以心跳报告进度和空闲资源，按指令启动或停止 Map Task、Reduce Task。旧版把执行资源划成槽位 slot，Map 槽和 Reduce 槽分开。",
"例如有 6 个输入分片，只有 2 个空闲 Map 槽。系统仍会创建 6 个 Map 任务，若耗时相同且没有失败，分 3 批跑完。Hadoop 2.x 由 YARN 管理资源。"
],key:"四个组成部分按提交、统筹、本机管理、实际执行的顺序写，避免把 TaskTracker 与 Task 混为一谈。"},
{name:"一份输入怎样交给 Map",pages:"16–24",p:[
"HDFS 的 Block 是文件的存储单位，InputSplit 是计算时描述读取范围的逻辑分片。InputFormat 检查输入并产生分片，每个分片通常对应一个 Map 任务。分片常接近块大小，数量也受输入格式和压缩方式影响。",
"RecordReader 按分片读出完整记录，交给 Map 函数。例如一行从甲块末尾延伸到乙块开头，普通文本记录读取器可以越过边界把这一行读完，并避免下一分片重复处理。",
"典型作业从 HDFS 读输入，Map 的中间结果先存在本地，结果由 OutputFormat 写回 HDFS。任务间的数据交换由框架组织，Map 之间无需互发消息。"
],key:"Map 数看分片，Reduce 数由作业配置决定。多个 Reduce 一般各写一个结果分片，不能默认只有一个全局有序文件。"},
{name:"Shuffle 上半程，分区与溢写",pages:"25–29",p:[
"先定分区。假设有两个 Reduce，规则是 a 到 R0，b 到 R1。所有 a 都必须去 R0。默认分区器根据键的哈希值和分区数计算去向。热门键太多时，某一个分区仍可能特别忙。",
"Map 输出序列化后进入缓冲区。课件举例容量 100 MB，溢写比例 0.8，达到约 80 MB 时后台开始向本地磁盘写出。每条记录有分区编号，溢写时按分区、键整理，同一分区内按键排序。可选的 Combiner 能在本地提前汇总，减少中间数据量。",
"缓冲区反复达到阈值，就会产生多个有序的溢写文件。Map 结束前再把它们归并为便于按分区读取的输出。"
],key:"分区决定去哪台 Reduce，排序把同键靠在一起。相同的键必须去同一分区，一个分区可以有多个键。"},
{name:"Shuffle 下半程，归并与计算",pages:"29–31",p:[
"每个 Reduce 从各个已完成的 Map 拉取属于自己分区的数据，先缓存在内存中，量大时再写入本地磁盘。拉取可以与其他 Map 的计算重叠。等所需输入收齐，归并有序片段并按键分组，才交给 reduce 函数。",
"Merge 归并是把排好序的多路记录整理到一起，按键分组后仍能看到 (a,[1,1])。Combine 合并会真的算出局部结果，如 (a,2)。框架可能跳过 Combiner，也可能多次调用，所以正确性不能依赖它执行几次。",
"求和、取最大值可以分段算。平均数要小心。甲组有 2、4，乙组只有 12，局部平均再平均得到 7.5，真实平均为 18 ÷ 3 = 6。传递 (总和,个数) 两项，最后再相除才正确。"
],key:"出现列表还没求和，出现局部和还没跨机器汇总。先判断题目要求停在哪一步。"},
{name:"手推一次完整词频统计",pages:"32–37",p:[
"课件三行依次为 Hello World、Hello Hadoop、Hello MapReduce。令 M1 处理前两行，M2 处理第三行。按空格分词。",
"第一步写 Map。M1 得到 (Hello,1)、(World,1)、(Hello,1)、(Hadoop,1)，M2 得到 (Hello,1)、(MapReduce,1)。共 6 对。第二步按词归组。未启用局部合并时 Hello 对应 [1,1,1]，其余三个词各对应 [1]。",
"第三步求和。若只用一个 Reduce 并按词排序，依次得到 Hadoop 1、Hello 3、MapReduce 1、World 1。检查次数之和为 6。若 M1 先把两个 Hello 合成 2，M2 仍送来 1，Reduce 收到的两个值相加仍是 3。"
],key:"纸上分栏写原始记录、Map 对、分组列表、最终值。分区内键有序，某个键的值列表顺序通常不作保证。"},
{name:"换一道题，怎样设计自然连接",pages:"39–41",p:[
"已知关系 R(A,B) 和 S(B,C)，要把 B 相同的行接在一起。R 记录学生与课程，S 记录课程与教师。要找每位学生的教师，以课程 B 为键。",
"把 R 中的 (甲,数学) 映射成 (数学,(R,甲))，把 S 中的 (数学,王老师) 映射成 (数学,(S,王老师))。来源标签让 Reduce 区分两边。对同一课程，把每个学生与每位任课教师配对，输出 (甲,数学,王老师)。",
"同一键左侧有 m 行、右侧有 n 行，会产生 m × n 组匹配。一侧为空就没有结果。做分组聚合、关系运算或矩阵乘法这类题时，都先问哪些数据必须相遇。"
],key:"自然连接用共同列作键，值中保留来源，Reduce 只做跨来源配对。"},
{name:"读懂 WordCount 程序",pages:"42–55",p:[
"课件的 Mapper 用 StringTokenizer 逐词拆开一行，调用 `context.write(word, one)`。Text 表示词，IntWritable 包装整数 1。Reducer 遍历同一词的 values，把每个数加到 sum，每换一个词要重新从零累加。",
"主程序设置执行类、键值类型及输入输出路径，提交并等待作业完成。用 `hadoop classpath` 查看依赖路径，随后编译、打 JAR 包、运行并查看结果。常用文件输出要求目标目录尚不存在。Hadoop 主体用 Java 开发，也可以借助 Streaming 使用 Python 等语言。"
],key:"看见 values 要想到同一个键的值序列。局部合并以后，累加数值才正确，只数列表长度会漏计。"}
],
tableTitle:"沿着同一个词追踪中间结果",after:7,
table:[["所在阶段","Hello 的记录","发生的变化"],["Map 直接输出","M1 有两对 (Hello,1)，M2 有一对","每次出现发出一对"],["可选局部求和","M1 发 2，M2 发 1","同一 Map 内先算小计"],["Shuffle 完成","未合并为 [1,1,1]，合并后可为 [2,1]","同键归入一组"],["Reduce 输出","(Hello,3)","数值之和不变"]],
labTitle:"手推两台机器上的词频",
labHint:"选一组输入，逐步展开 Map 和 Shuffle。预测高频词的总次数，再切换局部合并，比较发送记录的条数。",
lab:function(root,done){
 const sets=[['Hello World Hello Hadoop','Hello MapReduce','Hello'],['China is my motherland I love China','I am from China','China'],['a a b a','b a b','a']];
 let step=0,k=0,local=false,pick=null,won=false;
 root.innerHTML=`<div class="wc7"><style>
 .wc7{color:var(--ink);background:white;display:grid;gap:12px}.wc7 .lab-actions{align-items:center}
 .wc7 .wgrid{display:grid;gap:8px;grid-template-columns:repeat(auto-fit,minmax(min(100%,214px),1fr))}
 .wc7 .wbox{border:1px solid var(--line);border-radius:9px;background:white;padding:11px;min-width:0;line-height:1.75;overflow-wrap:anywhere}
 .wc7 .wbox b{font-size:14px;color:var(--muted)}.wc7 .wchips{display:flex;gap:5px;flex-wrap:wrap;margin-top:7px}
 .wc7 .wtag{font-size:14px;background:#e9f2fe;border-radius:5px;padding:2px 7px;color:#305679}.wc7 .wfocus{background:#dff5ea;color:#116d5c;font-weight:650}
 .wc7 .wsteps{display:grid;grid-template-columns:repeat(5,1fr);gap:3px;font-size:12px;text-align:center;line-height:1.6}
 .wc7 .wsteps div{border-bottom:4px solid var(--line);padding-bottom:5px}.wc7 .wsteps .wcur{border-color:var(--teal);font-weight:700;color:var(--teal)}
 .wc7 .wline{color:var(--muted);text-align:center;line-height:1.7;font-size:14px;margin:7px 0}
 .wc7 [hidden]{display:none!important}.wc7 [data-guess]{display:grid;gap:9px}.wc7 [data-feedback]{line-height:1.65}
 </style>
 <div class="lab-actions">${['课件 Hello','实验 China','重复字母'].map((x,i)=>'<button type="button" data-set="'+i+'">'+x+'</button>').join('')}</div>
 <div class="lab-actions"><button type="button" data-local></button></div>
 <div class="wsteps">${['输入','Map','局部','分组','汇总'].map(x=>'<div>'+x+'</div>').join('')}</div>
 <div class="lab-board" data-model></div>
 <div data-guess><strong data-question></strong><div class="lab-actions" data-choices></div><div data-feedback aria-live="polite"></div></div>
 <div class="lab-actions"><button type="button" data-prev>上一步</button><button type="button" class="primary" data-next>下一步</button><button type="button" data-reset>重置</button></div>
 <div class="lab-note" data-note aria-live="polite"></div></div>`;
 const $=q=>root.querySelector('[data-'+q+']');
 const group=list=>{const m=new Map();for(const [w,v] of list){if(!m.has(w))m.set(w,[]);m.get(w).push(v)}return [...m].sort(([a],[b])=>a<b?-1:a>b?1:0)};
 const sum=a=>a.reduce((s,x)=>s+x,0);
 function draw(){
   const [s1,s2,target]=sets[k],tokens=[s1,s2].map(s=>s.split(' ')),mapped=tokens.map(a=>a.map(w=>[w,1])),raw=mapped.flat().length;
   const data=local?mapped.map(a=>group(a).map(([w,v])=>[w,sum(v)])):mapped;
   const list=group(data.flat()),n=data.flat().length,correct=sum(list.find(x=>x[0]===target)[1]);
   const tag=(w,x)=>'<span class="wtag '+(w===target?'wfocus':'')+'">'+x+'</span>';
   const cards=(title,a)=>'<div class="wbox"><b>'+title+'</b><div class="wchips">'+a.join('')+'</div></div>';
   const input='<div class="wgrid">'+tokens.map((a,j)=>cards('分片 '+(j+1)+' · '+a.length+' 词',a.map(w=>tag(w,w)))).join('')+'</div>';
   const mappedCards=arr=>'<div class="wgrid">'+arr.map((a,j)=>cards('M'+(j+1)+' · '+a.length+' 条',a.map(([w,v])=>tag(w,'('+w+', '+v+')')))).join('')+'</div>';
   const line=t=>'<div class="wline">↓　'+t+'　↓</div>';
   const groups=cards('按键分组 · 一个 Reduce',list.map(([w,v])=>tag(w,w+' → ['+v.join(', ')+']')));
   const result=cards('最终输出 · '+list.length+' 个不同词',list.map(([w,v])=>tag(w,w+'　'+sum(v))));
   $('model').innerHTML=[input,input+line('逐词发出')+mappedCards(mapped),mappedCards(mapped)+line(local?'各自先求和':'保留每次出现')+mappedCards(data),mappedCards(data)+line('跨机器收集同一个词')+groups,groups+line('对每个词的值求和')+result][step];
   root.querySelectorAll('[data-set]').forEach(b=>b.setAttribute('aria-pressed',String(+b.dataset.set===k)));
   root.querySelectorAll('.wsteps div').forEach((d,i)=>d.classList.toggle('wcur',i===step));
   $('local').setAttribute('aria-pressed',String(local));$('local').textContent='局部合并 '+(local?'已开':'已关')+' · 点击切换';
   $('prev').disabled=step===0;$('next').hidden=step===3;$('next').textContent=step===4?'换组输入':'下一步';
   $('guess').hidden=step!==3;
   $('note').textContent=['每个分片由一个 Map 任务处理。绿色突出显示要追踪的词。本实验按空格拆词，区分大小写。','Map 直接输出 '+raw+' 条，重复词不能省略。即使打开局部合并，直接输出仍然相同。',(local?'本例让每台机器先完整汇总一次，发送 ':'本次不做局部合并，发送 ')+n+' 条。相比直接输出少了 '+(raw-n)+' 条。','看绿色一组的值。请相加，不要把列表的长度当成总次数。','核对成功。'+target+' 出现 '+correct+' 次，所有次数相加为 '+raw+'。切换局部合并，观察分组列表变化而总数不变。'][step];
   if(step===3){
     $('question').textContent='Reduce 应给 '+target+' 输出几次？';
     $('choices').innerHTML=[1,2,3,4,5].map(x=>'<button type="button" data-answer="'+x+'" aria-pressed="'+(x===pick)+'">'+x+' 次</button>').join('');
     $('feedback').textContent=pick===null?'':'再看一眼。'+target+' 在 M1 和 M2 分别出现 '+tokens.map(a=>a.filter(w=>w===target).length).join('、')+' 次。';
     $('choices').querySelectorAll('button').forEach(b=>b.onclick=()=>{pick=+b.dataset.answer;if(pick===correct){step=4;draw();if(!won){won=true;done()}}else draw()});
   }
 }
 function start(j){k=j;pick=null;step=0;draw()}
 root.querySelectorAll('[data-set]').forEach(b=>b.onclick=()=>start(+b.dataset.set));
 $('local').onclick=()=>{local=!local;pick=null;draw()};
 $('prev').onclick=()=>{step=Math.max(0,step-1);pick=null;draw()};
 $('next').onclick=()=>{if(step===4)return start((k+1)%sets.length);if(step<3)step++;draw()};
 $('reset').onclick=()=>{local=false;start(0)};draw()
},
tasks:[
{ask:"简述 Shuffle 在两端各做什么。用两个 (a,1) 说明 Combine 和 Merge 的区别。",hint:"先写数据从内存到本地磁盘，再写从多台机器到一个分区。",solution:["Map 端按键分区，记录进入缓冲区。达到阈值后按分区和键排序、按需局部合并，溢写至本地磁盘。多个溢写文件再归并。","Reduce 端从各个 Map 拉取自己的分区，缓存并归并，必要时写盘。按同键分组后交给 reduce 函数。","Combine 可把两条 a 的计数求和为 (a,2)。Merge 只整理有序记录，归并分组后可见 (a,[1,1])，数值还在。"],rubric:["写清分区、排序、溢写与归并","说明拉取自己的分区并按键分组","区分可选局部计算和有序归并"],source:"改编自参考课件第 25–31 页"},
{ask:"M1 读 hello bigdata hello hadoop，M2 读 hello hadoop。分别写出 Map 直接输出、无局部合并时的分组、Reduce 结果。若每个 Map 先做一次完整局部求和，少传几条？",hint:"先按出现顺序列出六对记录，局部求和只能在各自的 Map 内完成。",solution:["M1 发出 (hello,1)、(bigdata,1)、(hello,1)、(hadoop,1)。M2 发出 (hello,1)、(hadoop,1)。","分组为 bigdata → [1]，hadoop → [1,1]，hello → [1,1,1]。求和后分别得到 1、2、3，加起来正好 6。","M1 将两次 hello 合成 (hello,2)，共发 3 条。M2 仍发 2 条。共 5 条，比原来少 1 条。hello 的值变为 2 和 1，结果仍为 3。"],rubric:["逐个列出 6 对直接输出","正确分组、求和并核对总次数","局部合并后 5 条，说明为何只少 1 条"],source:"改编自参考课件第 33–37 页与词频题"},
{ask:"R 有 (甲,1)、(乙,1)、(丙,2)，S 有 (1,王)、(1,李)、(3,赵)。按第二列与第一列相同做自然连接，给出 Map 规则、分组和输出。",hint:"以两边共有的编号为键。想一想哪些编号只能找到单侧记录。",solution:["来自 R 的 (a,b) 发出 (b,(R,a))，来自 S 的 (b,c) 发出 (b,(S,c))。","键 1 收到 (R,甲)、(R,乙)、(S,王)、(S,李)。键 2 只有 (R,丙)，键 3 只有 (S,赵)。","键 1 的两侧各有两人，交叉配对得到 (甲,1,王)、(甲,1,李)、(乙,1,王)、(乙,1,李)。键 2 和 3 都没有跨表匹配。"],rubric:["选择共同键并保留来源标记","分清每个编号下两侧的数据","完整给出 4 条结果且不输出单侧记录"],source:"改编自参考课件第 40–41 页"}
],
recap:["一个输入分片对应一个 Map 任务，调度尽量靠近输入。","Shuffle 负责分区、排序和归组，Combiner 是可选的本地计算。","词频按词求和，自然连接按共同列归组后跨来源配对。"],
terms:[["Job","一次完整的作业请求。"],["Task","作业拆出的一个可调度执行单元。"],["InputSplit","描述 Map 输入范围的逻辑分片。"],["Partitioner","根据中间键决定目标 Reduce 分区。"],["Spill","把缓冲区中的中间记录溢写到本地磁盘。"],["Combiner","可以在本地提前缩减中间数据的可选函数。"],["Merge","把若干有序片段整理成有序记录流。"],["Shuffle","把各 Map 的结果按分区传送、排序并组织为同键数据组的过程。"]],
links:[["Apache Hadoop · MapReduce 教程与 WordCount","https://hadoop.apache.org/docs/stable/hadoop-mapreduce-client/hadoop-mapreduce-client-core/MapReduceTutorial.html"],["Apache Hadoop 1.2.1 · 经典调度架构","https://hadoop.apache.org/docs/r1.2.1/mapred_tutorial.html"]]
};
;return C;})(),(()=>{
const C = {
  "title": "Hadoop 架构再探讨",
  "lead": "学校把选课记录和图书借阅记录放进同一个集群。开学时，负责查目录的机器撑不住了。晚上跑统计又发现，有的机器排着长队，有的还在闲等。两种拥堵，应该从哪里着手？",
  "sections": [
    {
      "name": "先分清是哪一层慢了",
      "pages": "3–7",
      "p": [
        "Hadoop 1.0 的两个核心各管一件大事。HDFS 把文件放到多台机器上。MapReduce 把大任务分解成许多并行的小任务，例如先统计各班成绩，再按课程汇总。随着使用规模上升，存储管理和作业调度两边都会遇到瓶颈。",
        "假设要连续做十轮统计，每一轮都等上一轮的结果。开发者要把算法拆成多个 MapReduce 作业，亲自安排依赖。每两个作业之间常要把结果写回文件系统，再让下一轮读出。计算本身可能很简单，读写和启动却次次重复。",
        "由此可以推导传统模型的局限。底层接口让人写很多代码，复杂依赖难表达，作业间衔接昂贵，短查询也得等。Hadoop 2.0 改进了核心架构，其他工具则分别改进编程、执行和数据交换。"
      ],
      "key": "分析缺陷时，写出造成开销的步骤，再指出它影响哪类工作。"
    },
    {
      "name": "检查点与热备各解决什么问题",
      "pages": "8–11",
      "p": [
        "客户端第一次查找一份作业时，需要 NameNode 告诉它有哪些块、块在哪些机器上。如果唯一的 NameNode 停机，即使各个块都还有三份，新请求也可能找不到入口。整个服务被这一处故障卡住，就叫单点故障。",
        "磁盘上的 FsImage 记录某一时刻的目录镜像，EditLog 记录后续修改。第二名称节点定期把修改合入镜像，生成新的检查点，缩短重启时要回放的日志。它的记录可能落后，无法直接接班。",
        "在高可用 HA 方案中，主节点 Active 对外服务，备用节点 Standby 跟进同一份共享修改日志。数据节点同时向两边报告块的位置。自动切换时，故障切换控制器借助 ZooKeeper 协调选主，确认旧主退出或隔离，并让新主补齐日志后接管。"
      ],
      "key": "检查点减少恢复工作量，热备缩短服务中断时间。自动切换仍然需要检测和接管时间。"
    },
    {
      "name": "联邦把一棵大目录树分开管理",
      "pages": "12–14",
      "p": [
        "老师问，给单台机器多加内存行不行？这叫纵向扩展，确实能暂时容纳更多文件记录，但仍受单机上限约束。增加一台热备也要维护同一份目录，正常工作时仍只有一个主节点承担这个命名空间的写入。",
        "联邦 Federation 引入多个独立的命名空间。教务服务管理选课目录，图书服务管理借阅目录，各自拥有一个块池，也就是属于该空间的数据块集合。它们共用底层数据节点。客户端通过挂载表把不同入口接进同一个目录视图。",
        "两套目录可以并行应答，分担内存和吞吐压力，减少不同业务在名称服务上的互相影响。若教务服务仍只有一台名称节点，它停机时教务业务仍会中断。因此可为两个命名空间分别部署主备。"
      ],
      "key": "判断多台名称节点的作用，先看它们管理的是相同目录，还是独立目录。"
    },
    {
      "name": "从固定槽位到按需分配",
      "pages": "15–17",
      "p": [
        "早期的 JobTracker 同时决定集群资源给谁、每个任务何时启动、任务失败如何处理。作业一多，集中监控就很重。若一个节点预留四个 Map 槽和两个 Reduce 槽，此时六个 Map 任务一起到达，第一轮只能启动四个。",
        "槽位只说明允许放几个指定类型的任务，难以描述每个任务需要多少内存。YARN 把资源管理抽出来，按申请分配容器 Container。一个容器可以表示在某台机器上使用一定虚拟核和内存的权利。",
        "MapReduce 2.0 留下计算逻辑，运行在 YARN 分配的资源里。同一套 YARN 还可以为 Spark 等框架分资源。课件提纲把两个名称并列，答题要按第 17 页的职责拆开。"
      ],
      "key": "YARN 负责资源管理和调度，词频相加这些实际计算由计算框架执行。"
    },
    {
      "name": "谁来决定一个任务放在哪里",
      "pages": "18–22",
      "p": [
        "ResourceManager（RM）掌握全局资源。它内部的调度器按队列策略和可用资源发放容器，可能优先考虑数据所在机器，减少网络搬运。应用程序管理器受理提交，安排应用的管理进程启动，必要时尝试重启。",
        "每个应用都有自己的 ApplicationMaster（AM）。它向 RM 申请资源，再把得到的容器分给具体任务，跟进进度，必要时安排重试。这解释了两次分配。第一次面向应用，第二次面向任务。",
        "NodeManager（NM）驻在工作节点上，接收容器启停请求，观察本机资源用量、容器状态和健康状况，经心跳告诉 RM。某个 Map 任务完成了几成，由负责这个应用的 AM 管理。"
      ]
    },
    {
      "name": "顺着一次提交算出并行度",
      "pages": "23–26",
      "p": [
        "按课件顺序，客户端提交应用，RM 先安排一个容器启动 AM。AM 向 RM 注册并申请资源，RM 分配任务容器。AM 请对应的 NM 启动任务。任务向 AM 报告进度。全部结束，AM 注销并退出，资源释放。",
        "假设一台机器总共可分配 8 个虚拟核、18 GiB 内存。AM 占 1 核、2 GiB，剩 7 核、16 GiB。每个任务要 2 核、4 GiB。核数最多容纳 3 个，内存最多容纳 4 个，两个条件必须同时满足，所以只能并行 3 个。",
        "六个等时任务需两轮。若把任务内存改成 6 GiB，内存只容纳 2 个，六个任务就要三轮。这是同时约束两种资源的简化模型，真实调度还受机器分布、队列、调度策略等影响。"
      ],
      "key": "题目若给的是剩余资源，无须再次扣除 AM。多台机器要逐台算能放多少个完整容器。"
    },
    {
      "name": "把访问日志变成分类排行榜",
      "pages": "7、27–32",
      "p": [
        "课件用网页访问量说明 Pig。脚本语言 Pig Latin 可按数据流表达处理。先用 LOAD 读入用户、网址、时间，按网址 GROUP 分组并计数。例如访问序列甲、乙、甲得到甲两次、乙一次。",
        "另一张表记录网址对应的类别。按网址 JOIN 连接后，再按类别分组，在每组内挑访问量最高的十个网址，最后 STORE 写到文件，调试时也可 DUMP 到屏幕。经典实现会把脚本编成多个作业。",
        "若要等清洗作业成功才生成排行榜、失败时走另一条分支，工作流工具 Oozie 可以管理这种作业间依赖。你可以快速写出一个 Pig 脚本，完成整个批处理依然需要计算时间。"
      ]
    },
    {
      "name": "同一个集群怎样服务多种需求",
      "pages": "25–26、33–39",
      "p": [
        "课件用两次连接再按地区统计价格的查询说明 Tez。它把读取、排序、合并、处理等步骤组织成有向无环图 DAG，能省去一些多余的 Map 阶段和作业间写回 HDFS 的操作。Hive 可以选择 Tez 执行计划。Impala 则用分布式 SQL 引擎直接执行交互查询。",
        "反复训练模型时，Spark 可以缓存重复使用的数据。要把持续到来的点击同时交给在线告警和离线统计，可让生产者向 Kafka 发布消息，两套消费者分别订阅。",
        "若每种框架都独占一批机器，高峰一过资源容易闲置。适配 YARN 的计算框架可以按负载共享机器，并读取同一套底层存储，减少数据跨集群迁移。共享仍需要队列和资源限制来控制争用。"
      ],
      "key": "按问题配工具。脚本表达看 Pig，作业依赖看 Oozie，优化多阶段执行看 Tez，迭代复用看 Spark，消息交换看 Kafka。"
    }
  ],
  "tableTitle": "从现象找到该改的组件",
  "after": 5,
  "table": [
    [
      "症状",
      "机制",
      "能直接改善什么"
    ],
    [
      "重启回放日志过慢",
      "检查点",
      "减少待回放的修改"
    ],
    [
      "主名称节点故障",
      "HDFS HA",
      "同一目录切换服务者"
    ],
    [
      "单机装不下目录记录",
      "Federation",
      "独立命名空间横向扩展"
    ],
    [
      "各框架忙闲不均",
      "YARN",
      "统一分配资源"
    ],
    [
      "某个应用的任务失败",
      "ApplicationMaster",
      "按应用策略重试任务"
    ]
  ],
  "labTitle": "给六个任务分配容器",
  "labHint": "调整每个任务的需求，从提交应用开始，跟踪 AM 和任务占用的资源，直到全部任务完成并注销。",
  "tasks": [
    {
      "ask": "简答。学校有两个独立的命名空间，为什么仍可能发生单点故障？加内存、配热备、做检查点各能解决什么？",
      "hint": "先看两个名称节点是否拥有同一套目录信息。",
      "solution": [
        "两个独立空间共享底层存储，也分别维护自己的目录。每个空间若只有一台名称节点，其他空间无法代替它接管。",
        "加内存是纵向扩展，暂时缓解单机容量压力。联邦把不同命名空间的工作分开，扩大总管理能力。",
        "各空间分别配置主备才能处理主节点故障。检查点合并镜像与编辑日志，主要减少恢复时的回放量。"
      ],
      "rubric": [
        "说明独立目录不能互相接管",
        "区分纵向扩展与联邦",
        "区分主备切换与检查点"
      ],
      "source": "改编自参考课件第 9–14 页"
    },
    {
      "ask": "计算。扣除管理进程后，A 机还剩 5 核、12 GiB，B 机还剩 3 核、8 GiB。每个独立任务要 2 核、4 GiB。两机最多同时运行几个任务？七个等时任务至少跑几轮？",
      "hint": "分别为每台机器装入完整容器，不能把两台机器剩下的半个任务拼起来。",
      "solution": [
        "A 的 CPU 能放 2 个，内存能放 3 个，因此上限是 2 个。B 的两项上限分别为 1 和 2，取 1 个。",
        "总并行度为 2 + 1 = 3。若把 8 核直接除以 2，会误算成 4 个。单个容器必须放在同一台机器。",
        "每轮可执行 3 个，按 3、3、1 排列，至少 3 轮。这里假设全部可用资源都能分给这些任务。"
      ],
      "rubric": [
        "逐机取两种约束的较小值",
        "总并行度 3 并说明原因",
        "向上取整得到 3 轮"
      ],
      "source": "自拟，依据参考课件第 18–24 页"
    },
    {
      "ask": "应用。两个团队希望共享点击日志，一队每晚批量统计，一队反复训练模型。怎样减少重复搬运，并让批处理任务失败后能重试？",
      "hint": "分开写数据入口、持久存储、计算、资源和失败处理。",
      "solution": [
        "用 Kafka 汇接点击消息，安排消费程序把需要长期保留的日志落到 HDFS。两个团队可以读取同一份历史数据。",
        "夜间汇总用 MapReduce，反复训练用 Spark 并缓存可复用结果。两套计算框架可运行在同一套 YARN 资源池中。",
        "RM 分资源，NM 执行容器启停。MapReduce 的 AM 跟踪本应用任务，失败时按策略申请容器重试。多作业的先后关系可以用 Oozie 编排。"
      ],
      "rubric": [
        "说明数据怎样接入和共享",
        "把两种工作匹配到合适框架",
        "说清资源分配与任务重试的分工"
      ],
      "source": "改编自参考课件第 20、25–26、37–38 页"
    }
  ],
  "recap": [
    "检查点、主备、联邦分别针对日志回放、故障接管、独立命名空间扩展。",
    "RM 管全局，AM 管应用，NM 管单机，容器是资源分配单位。",
    "统一资源调度使多种计算框架能够共享集群，数据和计算工具各有分工。"
  ],
  "terms": [
    [
      "命名空间",
      "用户可见的目录、文件及其组织关系。"
    ],
    [
      "块池",
      "由同一个命名空间管理的一组数据块。"
    ],
    [
      "槽位",
      "旧版按任务类别预留的并发位置。"
    ],
    [
      "容器",
      "某台机器上划给一个运行进程的资源额度。"
    ],
    [
      "数据本地性",
      "尽量把计算安排到已经保存所需数据的地点附近。"
    ],
    [
      "心跳",
      "定期发送的状态消息，帮助管理者掌握存活和资源情况。"
    ],
    [
      "DAG",
      "用有方向的边表示先后依赖，沿边不会回到原点的图。"
    ]
  ],
  "links": [
    [
      "Apache Hadoop · YARN 架构",
      "https://hadoop.apache.org/docs/stable/hadoop-yarn/hadoop-yarn-site/YARN.html"
    ],
    [
      "Apache Hadoop · HDFS 联邦",
      "https://hadoop.apache.org/docs/stable/hadoop-project-dist/hadoop-hdfs/Federation.html"
    ],
    [
      "Apache Hadoop · 高可用与共享日志",
      "https://hadoop.apache.org/docs/stable/hadoop-project-dist/hadoop-hdfs/HDFSHighAvailabilityWithQJM.html"
    ]
  ],
  lab: function(root,done){
root.innerHTML=`<style>
.fy8{display:grid;gap:12px;background:white;color:var(--ink);font-size:14px;line-height:1.6}.fy8 label{font-weight:600;display:grid;gap:4px;flex:1;min-width:105px}.fy8 select{font:inherit;background:#fff;color:var(--ink);border:1px solid var(--line);padding:7px;border-radius:6px}.fy8 .y8flow{display:flex;gap:6px;align-items:center;flex-wrap:wrap;justify-content:center}.fy8 .y8flow b{border:1px solid var(--line);padding:6px 9px;border-radius:7px}.fy8 .y8flow b.live{color:var(--teal);border-color:currentColor;background:#e5f9f1}.fy8 .y8grid{display:flex;gap:3px;height:17px;margin:3px 0 10px}.fy8 .y8grid i{background:#dce5e8;border-radius:2px;flex:1}.fy8 .y8tasks{display:flex;gap:6px;flex-wrap:wrap}.fy8 .y8tasks span{flex:1 1 60px;text-align:center;font-size:13px;padding:4px;background:white;border:1px solid var(--line);border-radius:6px}.fy8 .y8tasks b{display:block}.fy8 .lab-actions{display:flex;flex-wrap:wrap;gap:8px}.fy8 small{font-size:13px}.fy8 .y8bar{margin-top:10px}.fy8 .y8legend{color:var(--muted)}</style>
<div class="fy8"><div class="lab-actions"><label>每任务虚拟核<select class="y8c"><option>1</option><option selected>2</option><option>3</option><option>4</option></select></label><label>每任务内存（GiB）<select class="y8m"><option>2</option><option selected>4</option><option>6</option><option>8</option></select></label></div>
<div class="y8flow"></div><div class="lab-board"><b>单机资源 · 8 核 / 18 GiB</b><div class="y8bar"></div><div class="y8tasks"></div><small class="y8legend">橙色为 AM，青色为已分配任务容器，灰色为空闲。修改需求将开始新一轮演练。</small></div>
<div class="lab-actions"><button type="button" class="primary y8go"></button><button type="button" class="y8reset">重置演练</button></div><div class="lab-note" role="status" aria-live="polite"></div></div>`;
const $=s=>root.querySelector('.fy8 '+s);let stage,finished,round;
function render(){
 const c=+$('.y8c').value,m=+$('.y8m').value,capacity=Math.min(Math.floor(7/c),Math.floor(16/m)),am=stage>=2&&stage<=7,alloc=stage===5||stage===6?Math.min(6-finished,capacity):0;
 const bar=(total,a,amount,t)=>`${t}　${am?a:0} 管理 ＋ ${amount} 任务 ＋ ${total-(am?a:0)-amount} 空闲<div class="y8grid">${Array.from({length:total},(_,k)=>`<i style="background:${am&&k<a?'#ce7f2a':am&&k<a+amount?'var(--teal)':'#dce5e8'}"></i>`).join('')}</div>`;
 $('.y8bar').innerHTML=bar(8,1,alloc*c,'核数')+bar(18,2,alloc*m,'GiB');
 $('.y8tasks').innerHTML=Array.from({length:6},(_,k)=>`<span style="color:${k<finished?'var(--teal)':k<finished+alloc?'var(--amber)':'var(--muted)'}">任务 ${k+1}<b>${k<finished?'已完成':k<finished+alloc?(stage===5?'已分配':'执行中'):'排队中'}</b></span>`).join('');
 const flow=[['客户端','RM'],['RM','NM'],['AM','RM'],['AM','RM'],['RM','AM'],['AM','NM'],['任务','AM'],['AM','RM'],['AM','RM']][stage];
 $('.y8flow').innerHTML=`<b class="live">${flow[0]}</b><span>→ ${['提交应用','启动 AM','注册','申请容器','分配资源','启动任务','报告进度',finished<6?'再次申请':'注销','释放完毕'][stage]} →</span><b>${flow[1]}</b>`;
 $('.lab-note').textContent=[
 '客户端准备提交 6 个独立任务。先观察空闲资源，想一想管理这个应用是否也需要资源。',
 'RM 收到应用。第一只容器先给 AM，RM 安排相应的 NM 把它启动。',
 'AM 已占用 1 核和 2 GiB。先向 RM 注册，随后才能申请其余任务资源。',
 'AM 注册成功。剩余 7 核、16 GiB。本例把两项都看成严格上限。',
 `CPU 最多放 ${Math.floor(7/c)} 个，内存最多放 ${Math.floor(16/m)} 个，取较小值得到 ${capacity} 个。未完成 ${6-finished} 个，本轮可分配 ${Math.min(capacity,6-finished)} 个。`,
 `第 ${round+1} 轮，RM 已发放 ${alloc} 个任务容器，AM 给各任务安排位置，再请求 NM 启动。`,
 'NM 已启动容器。任务向 AM 汇报进度，NM 同时向 RM 报告本机资源状况。',
 `已经完成 ${finished} 个任务，本轮任务资源已归还。${finished===6?'全部结束，AM 还需注销。':'AM 仍在，继续申请下一轮资源。'}`,
 `完成。每轮最多 ${capacity} 个任务，6 ÷ ${capacity} 向上取整共 ${round} 轮。AM 已退出。改变每任务需求，再比较轮数。`][stage];
 $('.y8go').textContent=['提交应用','启动 AM','向 RM 注册','申请任务容器','分配容器','启动本轮任务','完成本轮',finished===6?'注销 AM':'继续申请','已完成'][stage];$('.y8go').disabled=stage===8;
}
const reset=()=>{stage=finished=round=0;render()};
$('.y8go').onclick=()=>{if(stage===8)return;if(stage===6){finished=Math.min(6,finished+Math.min(Math.floor(7/+$('.y8c').value),Math.floor(16/+$('.y8m').value)));round++}stage=stage===7&&finished<6?4:stage+1;render();if(stage===8)done()};
$('.y8m').onchange=$('.y8c').onchange=reset;$('.y8reset').onclick=()=>{$('.y8c').value=2;$('.y8m').value=4;reset()};reset()
}
};

;return C;})(),(()=>{
const C={
title:"数据仓库 Hive 与 Impala",
lead:"学生事务中心每天收到一批新报名记录。晚上要重做全校汇总表，白天老师随时按条件查人数。怎样选用查询工具，又怎样判断一条 SQL 会不会覆盖昨天的结果？",
sections:[
{name:"数据仓库帮你解决什么问题",pages:"",p:[
"选课系统频繁修改少数记录，月底教务处却要读取各院系的大量记录并分组。数据仓库把多处来源的历史数据整理起来，方便按时间、院系等维度查询。",
"Hive 提供接近 SQL 的 HiveQL 语言。系统把语句转换为计算步骤。作业可以借助多台机器扩展，适合按批导入日志和汇总。即使特定表支持更新，也不能从中推出它适合高频、零散的事务。"
],key:"批量导入和离线分析都是 Hive 的典型使用场景。"},
{name:"从表名走到实际文件",pages:"",p:[
"要统计 usr 表的总人数，先要知道对应文件、字段和存储格式。这些资料叫元数据，可以保存在 Hive Metastore 这套目录服务中。",
"经典架构里，HDFS 保存表对应的数据文件，Hive 负责解析语句、检查字段、优化并生成计划，MapReduce 等引擎执行计算。实际部署还可以采用 Tez 等引擎或其他存储后端。",
"Impala 与 Hive 可部署在同一 Hadoop 环境，使用相同的元数据和底层文件。共享目录让另一工具有机会识别这些表，仍要考虑元数据刷新和文件格式兼容。"
]},
{name:"建库、建表与字段类型",pages:"",p:[
"先建数据库 `CREATE DATABASE userdb`，再用 `USE userdb` 切换。执行 `CREATE TABLE IF NOT EXISTS usr(id BIGINT, name STRING, age INT)`。其中 IF NOT EXISTS 使同名表已存在时跳过创建，不会替你重新定义旧表。",
"BIGINT 适合较大的整数编号，INT 可存年龄，TINYINT 表示更小范围的有符号整数，FLOAT 表示单精度浮点数，STRING 存文本，BINARY 存原始字节。它们都属于基本类型。ARRAY、MAP、STRUCT 可以把多个值组合起来，属于复杂类型。"
]},
{name:"覆盖和追加，手推一次行数",pages:"",p:[
"看 `LOAD DATA LOCAL INPATH '/usr/local/data' OVERWRITE INTO TABLE usr`。LOCAL 表示源文件来自本地路径，目标是 usr。OVERWRITE 要覆盖这里指定的目标。对于本例的非分区普通表，若原先 2 行、装入 3 行，结果为 3 行。去掉 OVERWRITE 表示追加，结果是 5 行。",
"再看 `INSERT OVERWRITE TABLE student SELECT * FROM usr WHERE age > 10`。先找 FROM 右侧的来源 usr，再筛选年龄严格大于 10 的行，最后覆盖 student。若改成 `INSERT INTO TABLE student`，才把结果接到旧数据后。",
"阅读 SQL 时要核对源表和目标表，尤其注意注释与语句是否一致。目标为某个分区时，覆盖范围还受分区条件限制，不宜一律理解为清空整库。"
],key:"读写入题先圈出源、条件和目标，再看覆盖还是追加。注意 LOAD 语句即使有 INTO 也可能带 OVERWRITE。"},
{name:"交互查询的三个角色",pages:"",p:[
"分析员通过命令行客户端 CLI 提交 SQL。接收请求的 impalad 进程可以担当协调者，组织多个节点并行执行、汇总并返回结果。State Store 跟踪哪些服务在线，把状态变化传给集群成员。",
"早期资料常采用 CLI、Impalad 和 State Store 三部分的教学划分。Hive 可以与 Impala 共享目录服务，本身不会因此变为内部进程。较新的架构说明还会单列负责元数据传播的 Catalog 服务。"
]},
{name:"辨别场景和版本差异",pages:"",p:[
"按经典对比，定时执行长时间的全量批处理常选 Hive，临时提交 SQL 并快速追问细节常选 Impala。这里的交互式查询仍由人提出一次问题，与持续接收事件的流计算有区别。",
"两者都会解析 SQL 并生成执行计划。旧题强调早期 Impala 对内存较敏感。现代 Impala 的排序、聚合和某些连接可以把中间结果暂存磁盘，即溢写。这样可能减轻内存压力，同时增加磁盘读写。",
"索引题同样要看时代。早期 Hive 提供过专门的索引功能，Hive 3.0 移除了这套旧机制。实习中还会遇到通过分区选择或列式文件统计跳过无关数据的优化方式。"
]}],
tableTitle:"给定两行旧数据、三行新数据",after:4,
table:[["语句骨架","含义","执行后行数"],["LOAD DATA … INTO TABLE","装入并追加","5"],["LOAD DATA … OVERWRITE INTO TABLE","装入并覆盖","3"],["INSERT INTO TABLE … SELECT","追加查询结果","5"],["INSERT OVERWRITE TABLE … SELECT","覆盖为查询结果","3"]],
labTitle:"让同一条查询分别追加和覆盖",
labHint:"调整年龄门槛，选择写入方式。对同一份旧表各执行一次，比较结果。所有变化仅在下方模拟表中发生。",
lab:function(root,done){
 root.innerHTML=`<div class="fa9"><style>.fa9 .frows{display:flex;gap:7px;flex-wrap:wrap;margin:7px 0}.fa9 .fchip{display:grid;justify-items:center;min-width:54px;border:1px solid #8bc8b6;border-radius:6px;padding:6px;background:#dff5ea;color:#0b6456;font-size:14px}.fa9 .fchip.s{background:#edf2f5;border-color:var(--line);color:#536e77;text-decoration:line-through}.fa9 .fchip.old{background:#e9f2fe;border-color:#aac5e9;color:#2c5a8b}.fa9 .sep{padding:9px 0;color:var(--teal);font-weight:600}.fa9 .sql{display:block;padding:10px;background:#183d48;color:#d8f8ef;overflow-wrap:anywhere;font:14px/1.7 Consolas,monospace;border-radius:7px;margin:10px 0}.fa9 .lab-actions{margin:10px 0}.fa9 label{display:grid;gap:4px;font-size:15px}.fa9 input{accent-color:var(--teal);width:100%;margin:7px 0}.fa9 .lab-board{font-size:14px}.fa9 .lab-note{margin:10px 0}.fa9 .states{display:flex;flex-wrap:wrap;gap:8px 18px;color:var(--muted);font-size:14px;margin:8px 0}.fa9 .states b{color:var(--teal)}</style><label><b>只保留年龄大于 <output>10</output> 的人</b><input type="range" aria-label="年龄门槛" min="8" max="18" value="10"></label><div class="lab-actions"><button data-mode="0">INSERT INTO</button><button data-mode="1">INSERT OVERWRITE</button></div><div class="sql"></div><div class="lab-board"><strong>来源 usr · 4 行</strong><div class="frows" data-input></div><div class="sep"></div><strong>目标 student · 初始 2 行</strong><div class="frows" data-out></div><div class="states"></div></div><div class="lab-actions"><button class="primary" data-run>在旧表上执行</button><button data-reset>重置</button></div><div class="lab-note" role="status"></div></div>`;
 const $=s=>root.querySelector(s),buttons=[...root.querySelectorAll('[data-mode]')],rng=$('input');
 const rows=[['小禾',9],['小溪',10],['小川',13],['小雨',17]],old=[['小凡',14],['小乔',15]];
 const tag=(r,c)=>`<span class="fchip ${c}"><b>${r[0]}</b>${r[1]} 岁</span>`;
 let mode=0,history=[null,null],passed=false;
 function show(run){
  const n=+rng.value,match=rows.filter(r=>r[1]>n),k=match.length,expected=k+(mode?0:2);
  buttons.forEach((b,j)=>b.setAttribute('aria-pressed',String(j===mode)));
  $('output').textContent=n;$('.sql').textContent='INSERT '+(mode?'OVERWRITE':'INTO')+' TABLE student SELECT * FROM usr WHERE age > '+n;
  $('[data-input]').innerHTML=rows.map(r=>tag(r,r[1]>n?'':'s')).join('');
  $('.sep').textContent='↓ 筛选留下 '+k+' 行 · '+(mode?'覆盖':'追加');
  $('[data-out]').innerHTML=(run&&mode?'':old.map(r=>tag(r,'old')).join(''))+(run?match.map(r=>tag(r,'')).join(''):'')||(run?'空表':'');
  if(run)history[mode]=expected;
  $('.states').innerHTML=['追加','覆盖'].map((v,j)=>`<span>${v}后　<b>${history[j]===null?'未执行':history[j]+' 行'}</b></span>`).join('');
  let msg=run?(mode?'原先 2 行被替换，剩下 '+k+' 行。':'原先 2 行保留，再加入 '+k+' 行，共 '+expected+' 行。'):'蓝色代表旧表。被划掉的记录不满足条件，先估算写入后剩几行，再点执行。';
  const hit=history.every(x=>x!==null);
  if(run)msg+=hit?'对照完成。两种结果相差的正好是旧表的 2 行。':'切换写入方式，保持相同筛选条件，再执行一次。';
  $('.lab-note').textContent=msg;
  if(hit&&!passed){passed=true;done()}
 }
 buttons.forEach((b,j)=>b.onclick=()=>{mode=j;show(false)});rng.oninput=()=>{history=[null,null];show(false)};
 $('[data-run]').onclick=()=>show(true);$('[data-reset]').onclick=()=>{mode=0;rng.value=10;rng.oninput()};show(false)
},
tasks:[
{ask:"Hive、HDFS、Metastore、MapReduce 各做什么？为什么 Impala 可以查询已由 Hive 建好的表？",hint:"把查询计划、文件、目录和实际计算分开。",solution:["Hive 接受 HiveQL 并生成计划，经典组合中 HDFS 保存数据文件。","Metastore 记录表结构和文件位置，MapReduce 可执行分布式计算。","Impala 可访问相同的元数据和文件，在权限、格式及元数据状态合适时可以查询。"],rubric:["Hive 和 HDFS 职责","元数据与执行引擎","共享条件"],source:"自编拓展练习"},
{ask:"usr 的年龄为 9、10、13、17。student 原有 2 行。将 age > 10 的结果分别覆盖和追加到同一初始表，各有几行？若同一条追加语句连续执行两次呢？",hint:"严格大于 10 会排除 10 岁。两次追加时只计算一次旧表。",solution:["筛选得到 13、17 两行。","覆盖后只有新结果 2 行，追加一次有 2 + 2 = 4 行。","再次追加相同两行且不去重，总计 6 行。"],rubric:["条件边界","两种写法的行数","解释重复追加"],source:"自编拓展练习"},
{ask:"一项任务是每夜重算月报，另一项是分析师临时按学院查人数。按经典定位选引擎，并解释为什么不能说 Impala 永远只用内存。",hint:"联系交互延迟与数据溢写。",solution:["长时间批处理可用 Hive 组织。","交互式 SQL 可用 Impala 快速返回结果，这不等同于持续流处理。","现代 Impala 部分算子可在内存紧张时把中间数据暂存到磁盘。"],rubric:["夜间批处理选型","交互查询选型","说明版本和磁盘溢写"],source:"自编拓展练习"}
],
recap:["HiveQL 描述查询，元数据说明怎么找表，底层文件保存正文。","OVERWRITE 表示覆盖，读取时还要辨清来源、目标和筛选条件。","传统定位中 Hive 偏批处理，Impala 偏交互式查询。"],
terms:[["数据仓库","面向统计与分析组织历史数据的系统。"],["HiveQL","Hive 提供的类 SQL 查询语言。"],["Metastore","记录库表定义、分区和存储位置等信息的服务。"],["CLI","用文本命令提交查询的客户端。"],["执行计划","把查询拆成可实施的扫描、筛选、聚合等步骤。"],["溢写","将部分中间状态暂存磁盘以缓解内存压力。"]],
links:[["Apache Hive · 加载与插入","https://hive.apache.org/docs/latest/language/languagemanual-dml/"],["Apache Hive · 旧索引的版本说明","https://hive.apache.org/docs/latest/language/languagemanual-indexing/"],["Cloudera · Impala 内存与磁盘溢写","https://docs.cloudera.com/cdw-runtime/cloud/impala-reference/topics/impala-scalability.html"]]
};
;return C;})(),(()=>{
const C = {
  "title": "Spark 内存计算与 RDD",
  "lead": "一份点击记录要反复用于训练模型，每算一轮都重新读取，等待时间可能比计算还长。我们从一份只有两行的文本出发，看看 Spark 怎样安排分区、何时交换数据，以及丢失一部分结果后怎么办。",
  "sections": [
    {
      "name": "同一份数据为什么要读十次",
      "pages": "3–5、11–15",
      "p": [
        "假如训练程序连续十轮使用相同的输入，每轮只更新少量参数。把每轮都拆成单独的 MapReduce 作业，作业间常要写出结果再读取，产生磁盘、网络和启动开销。Spark 可以将反复使用的数据缓存起来，也能把可衔接的计算连续执行。",
        "Spark 源自伯克利 AMP 实验室。课件用 100 TB 排序举例，72 分钟除以 23 分钟约为 3.13。两次测试的节点数和配置也不同，不能据此推导任何程序的固定加速比。",
        "四个特点可按原因记忆。缓存与调度有助于提速，多语言接口便于使用，共用核心支持多类工作，还能适配不同集群。Hadoop、Spark、Storm 是当时课件列举的三个代表项目。"
      ],
      "key": "Spark 能表达映射、归约，还能组合更多数据操作。计算可以借用 YARN 的资源，持久文件仍可交给 HDFS。"
    },
    {
      "name": "读懂 Scala 和五种计算组件",
      "pages": "6–10、16–19",
      "p": [
        "Scala 在 JVM 上运行，能调用 Java 代码，支持面向对象、函数式和并发编程。`val` 固定绑定，`var` 可重新赋值，`def` 定义方法。`x => x + 1` 把一个数加一。可在 REPL 交互环境中试算。",
        "`(\"茶\", 1)` 是字符串和整数构成的二元组。List 保存有序元素，Set 去重，Map 按键找值。小写 `map` 会对每条数据应用一个函数。",
        "Spark Core 负责基本计算、调度和恢复。查昨天的订单表用 Spark SQL，处理连续点击可用课件所讲的 Spark Streaming，训练分类模型用 MLlib，沿好友关系分析传播用 GraphX。Scala、Java、Python、R 是课程介绍的接口语言。"
      ]
    },
    {
      "name": "谁要资源，谁执行任务",
      "pages": "20–27",
      "p": [
        "一次完整的分析程序叫应用 Application。Driver 驱动进程创建 SparkContext 并调度任务。集群管理器负责分配资源。Worker 是工作机器，Executor 是机器上的执行进程。",
        "Driver 从集群管理器获取资源，向 Executor 派发任务。Executor 用多个线程执行任务，内部的 BlockManager 利用内存和磁盘管理数据。一个进程能处理多个任务，省掉频繁启动的开销。",
        "如果目标数据恰好就在一台工作机器上，把任务安排过去常能节省网络传输。调度器有时宁愿短暂等候本地资源。遇到异常缓慢的任务，启用推测执行后还可在其他节点尝试额外副本。"
      ],
      "key": "机器、进程和一次工作是三个层次。Worker 容纳 Executor，Executor 执行 Task。"
    },
    {
      "name": "RDD 只读，修改从哪里来",
      "pages": "28–33",
      "p": [
        "RDD 是弹性分布式数据集。假设四个成绩分在两处，分区甲保存 62、85，分区乙保存 49、90。分区就是可以单独处理的一片记录。执行 `filter(x => x >= 60)` 后得到新 RDD，甲留下 62、85，乙留下 90，原数据仍然没变。",
        "筛选规则一次作用于整个数据集，这叫粗粒度转换。每条记录都能进入判断，但接口没有让你随意定位某一条并原地改值。Spark 记录数据如何生成，形成依赖链，称为血缘 Lineage。",
        "如果一个缓存分区丢失，只要源数据仍可获得且计算可重现，就能沿依赖重算需要的部分。遇到多分区依赖，恢复可能涉及多个上游分区。`cache()` 标记希望复用的结果，通常等真正计算时才填入缓存。"
      ],
      "key": "只读使得转换历史能描述数据如何重建。缓存可以省时间，血缘可以辅助恢复。"
    },
    {
      "name": "先记下计划，到动作才计算",
      "pages": "31–33、57–59",
      "p": [
        "转换返回新数据集。`map` 对每条输入产生一条结果，`flatMap` 可将一行拆成多条，`filter` 筛选记录。`groupByKey` 汇集同键的值，`reduceByKey` 按键合并为一个值。转换通常先记录依赖。",
        "动作需要结果或输出，会触发计算。`count()` 数元素，`first()` 取第一条，`take(2)` 取前两条。`reduce` 把全体元素合成一个结果。`foreach` 在执行端逐条运行函数。`collect()` 取回所有结果，数据过多可能耗尽 Driver 内存。",
        "课件那份 README 有 95 行，其中 17 行包含 Spark。`textFile.filter(line => line.contains(\"Spark\")).count()` 得到 17。即使同一行出现两次 Spark，这一行也只计一次。"
      ],
      "key": "转换（Transformation）产生新 RDD，动作（Action）发起求值。reduceByKey 是转换，reduce 是动作。"
    },
    {
      "name": "从分区连线划分阶段",
      "pages": "34–43",
      "p": [
        "DAG 是有向无环图，箭头从输入指向依赖它的结果。看一个父分区的数据要不要分给多个下游分区。普通 map、filter 在原分区内完成，属于窄依赖。某些多个上游分区合到一个下游分区的操作也可以是窄依赖。",
        "若同一父分区里有不同单词，按词分组后它们可能要去不同目的地。这种重新分发称为 Shuffle，通常伴随宽依赖。相邻窄依赖可以像流水线一样衔接。课件举例，分区 7 经 map 得到分区 9，就能接着参与 union，无须等另一条独立分支算完。",
        "从动作反向沿图追踪，遇到 Shuffle 依赖就在这里切开。DAGScheduler 把作业 Job 划成阶段 Stage，TaskScheduler 再派发每组任务。在线性链上有两次独立重分区，通常得到三个阶段。遇到分支或已缓存的结果，就要按图实际分析。"
      ],
      "key": "阶段按数据交换边界划分。算任务数时，再看每个阶段实际处理多少分区。"
    },
    {
      "name": "纸上运行一次词频统计",
      "pages": "56–60",
      "p": [
        "两个输入分区各一行，分别是“茶 茶 水”和“水 茶”。用 `flatMap` 拆词得到 5 条，接着 `map(w => (w, 1))` 得到 5 对。第一个分区可先合出茶 2、水 1，第二个合出水 1、茶 1。",
        "`reduceByKey((a,b) => a+b)` 把同键汇在一起。茶是 2 + 1 = 3，水是 1 + 1 = 2。最后用 `collect()` 取回两个结果，次序不影响计数。若此时改用 `count()`，得到的是两个不同单词。",
        "假设 Shuffle 后有三个输出分区，且执行一次完整收集。第一阶段两个输入分区对应两个任务，第二阶段三个分区对应三个任务，一共五个。即使一个分区没有分到词，也会安排读取这个分区的任务。"
      ]
    },
    {
      "name": "从课堂代码到独立程序",
      "pages": "44–56、61–67",
      "p": [
        "课件列为自学的 SQL 与部署部分要留意版本。Shark 依赖 Hive，Spark SQL 用 Catalyst 优化查询。课件列 Standalone、Mesos、YARN，新版常见 Standalone、YARN、Kubernetes。",
        "课程用 Spark 2.4 的本地环境示范。Shell 通常已准备好 `sc`，独立程序需创建上下文，再用 `sc.textFile` 读文本。Scala 工程可通过 sbt 打成 JAR，再用 `spark-submit` 指定主类提交。",
        "课件分别统计含 a、含 b 的行数，得到 62 和 31。两个筛选可共享缓存，同一行也可能同时包含这两个字母，所以相加得到的 93 不能直接当成含任一字母的行数。"
      ]
    }
  ],
  "tableTitle": "同一份记录，操作后拿到什么",
  "after": 5,
  "table": [
    [
      "操作",
      "结果举例",
      "性质"
    ],
    [
      "`map(x => x + 1)`",
      "2、4、6 变成 3、5、7",
      "转换"
    ],
    [
      "`filter(x => x > 2)`",
      "2、4、6 留下 4、6",
      "转换"
    ],
    [
      "`reduceByKey` 求和",
      "同键下的 1 和 2 合为 3",
      "转换"
    ],
    [
      "`reduce` 求和",
      "2、4、6 得到 12",
      "动作"
    ],
    [
      "`take(2)`",
      "2、4、6 取回 2、4",
      "动作"
    ],
    [
      "`count()`",
      "2、4、6 共 3 条",
      "动作"
    ]
  ],
  "labTitle": "在分区之间追踪每一个词",
  "labHint": "选定输出分区数，按步骤追踪词频计算。更改分区数，比较分区内容、任务总数和最终词频。",
  "tasks": [
    {
      "ask": "简答。从提交一个 Spark 应用到执行具体任务，Driver、集群管理器、Worker 和 Executor 分别扮演什么角色？",
      "hint": "先画出资源从哪里取得，再标出哪台机器上的哪个进程运行任务。",
      "solution": [
        "Driver 运行控制逻辑，创建 SparkContext 并申请执行资源。集群管理器决定分配哪些资源。",
        "Worker 是承载执行进程的工作节点。Executor 属于具体应用，可用多个线程执行 Task，缓存需要复用的数据。",
        "Driver 侧调度器按依赖把作业划分成阶段和任务，发给 Executor。任务可以返回结果，也可以把结果写到外部存储。"
      ],
      "rubric": [
        "说清 Driver 与资源管理器的职责",
        "区分机器、执行进程和任务",
        "写出划分、分派与结果去向"
      ],
      "source": "改编自参考课件第 20–27、43 页"
    },
    {
      "ask": "推演。两分区分别存“甲 乙 甲”和“乙 丙”。拆词、配 1、按键相加，指定 4 个输出分区，最后 collect。写出词频、阶段数、任务数。假定无缓存、无重试，按键相加发生一次 Shuffle。",
      "hint": "先在纸上按原分区做局部计数，再画一道跨分区交换的界线。",
      "solution": [
        "甲 2、乙 1 与乙 1、丙 1 是两组局部结果。合并乙得到 2，最终为甲 2、乙 2、丙 1，共计 5 次。",
        "拆词和配 1 可并入上游阶段。同键汇总需要跨分区交换，在 Shuffle 处切开得两个阶段。",
        "上游 2 个任务，下游收集全部 4 个分区需要 4 个任务，合计 6。任务数和不同单词数并不相等。"
      ],
      "rubric": [
        "按键求和正确且总数守恒",
        "找到一次 Shuffle 和两个阶段",
        "写出 2 + 4 = 6 个任务"
      ],
      "source": "改编自参考课件第 41–43、60 页"
    },
    {
      "ask": "应用。同一文本里含 a 的行有 62 行，含 b 的行有 31 行，两者同时出现的有 12 行。如何避免重复读源文件？含任一字母的有几行？",
      "hint": "两次筛选可能使用同一行。在两个筛选之前找出共用的数据。",
      "solution": [
        "对共用的文本 RDD 标记 cache。第一次 count 会执行读取和筛选，按条件缓存原始分区，第二次可复用仍在缓存中的分区。",
        "两类相加会重复计入同时含两个字母的行，故 62 + 31 − 12 = 81 行。",
        "若只求并集，可直接用逻辑或组成一次 filter 条件，再 count。无需把整份文本 collect 到 Driver。"
      ],
      "rubric": [
        "指出缓存的共享输入",
        "扣掉重复行得到 81",
        "说明单次筛选或避免全量回收"
      ],
      "source": "改编自参考课件第 64–66 页，同时含两字母的行数为练习假设"
    }
  ],
  "recap": [
    "转换先描述新数据集，动作触发需要的计算。",
    "执行端以分区为工作单位，用缓存复用中间结果，用血缘辅助重算。",
    "画 DAG 后沿依赖反向查找 Shuffle，分出阶段，再按分区计算任务数。"
  ],
  "terms": [
    [
      "RDD",
      "由多个只读分区组成的分布式数据集。"
    ],
    [
      "Lineage",
      "重建某个分区所需的上游数据及转换关系。"
    ],
    [
      "DAG",
      "用有向边表示依赖、没有环路的计算图。"
    ],
    [
      "Shuffle",
      "按下游分区规则重新组织并传递记录。"
    ],
    [
      "Job",
      "执行一次计算请求所需的一组工作。"
    ],
    [
      "Stage",
      "一个作业中可按分区并行执行的一组任务。"
    ],
    [
      "Task",
      "发给执行进程的一份具体工作。"
    ],
    [
      "Executor",
      "工作节点上为应用执行任务、管理缓存的进程。"
    ]
  ],
  "links": [
    [
      "Apache Spark · RDD 编程",
      "https://spark.apache.org/docs/latest/rdd-programming-guide.html"
    ],
    [
      "Apache Spark · 集群架构",
      "https://spark.apache.org/docs/latest/cluster-overview.html"
    ],
    [
      "Apache Spark · 提交应用",
      "https://spark.apache.org/docs/latest/submitting-applications.html"
    ]
  ],
  lab: function(root,done){
 root.innerHTML=`<style>.sp10{background:white;color:var(--ink);font-size:14px;line-height:1.65;display:grid;gap:12px}.sp10 .s10row{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,125px),1fr));gap:8px}.sp10 .s10box{background:#fff;min-width:0;padding:10px;border-radius:8px;border:1px solid var(--line)}.sp10 .s10title{display:block;font-size:13px;margin-bottom:4px;color:var(--muted)}.sp10 .s10labels{display:flex;gap:5px;flex-wrap:wrap;align-items:center}.sp10 .s10labels b{border-radius:5px;background:#e3effc;color:#305f97;padding:3px 8px;font-weight:600}.sp10 .s10labels b.tea{background:#dff5ea;color:#0c7264}.sp10 .s10sep{border-block:1px dashed #a2b7c4;text-align:center;color:var(--amber);margin:14px 0;padding:7px 0}.sp10 .s10caption{color:var(--muted);margin-top:7px;font-size:13px}.sp10 .s10order{display:flex;gap:5px;flex-wrap:wrap;font-size:13px}.sp10 .s10order span{padding:3px 6px;border-bottom:2px solid transparent}.sp10 .s10order .now{border-color:var(--teal);color:var(--teal);font-weight:700}.sp10 .lab-board{display:grid;gap:8px}.sp10 button{white-space:normal}</style>
 <div class="sp10"><div class="lab-actions"><strong style="align-self:center">输出分区</strong><button type="button" data-sp="1">1 个</button><button type="button" data-sp="2">2 个</button><button type="button" data-sp="3">3 个</button></div>
 <div class="s10order"></div><div class="lab-board"></div><div class="lab-actions"><button type="button" class="primary s10next"></button><button type="button" class="s10reset">从头推演</button></div><div class="lab-note" role="status" aria-live="polite"></div></div>`;
 const $=sel=>root.querySelector('.sp10 '+sel);let n=3,k=0;
 const input=[['茶','茶','水'],['水','茶']];
 const summary=a=>Array.from(new Set(a)).map(w=>[w,a.filter(x=>x===w).length]);
 const cell=(w,z)=>`<b class="${w==='茶'?'tea':''}">${z?`(${w}, ${z})`:w}</b>`;
 const box=(name,body)=>`<div class="s10box"><span class="s10title">${name}</span><div class="s10labels">${body||'空分区'}</div></div>`;
 function draw(){
   root.querySelectorAll('.sp10 [data-sp]').forEach(b=>b.setAttribute('aria-pressed',n===+b.dataset.sp));
   const labels=['读取两行','拆词','配 1','局部合计','跨分区交换','按键合并','取回结果'];
   $('.s10order').innerHTML=labels.map((s,j)=>`<span class="${k===j?'now':''}">${j+1} ${s}</span>`).join('');
   const top=input.map((a,j)=>box('输入分区 '+j,k===0?'“'+a.join(' ')+'”':k<=2?a.map(w=>cell(w,k===2?1:0)).join(''):summary(a).map(v=>cell(...v)).join(''))).join('');
   const bins=Array.from({length:n},()=>[]);
   input.map(summary).flat().forEach(pair=>bins[(pair[0]==='茶'?0:1)%n].push(pair));
   const out=bins.map((a,j)=>{
      const combined=Array.from(new Set(a.map(v=>v[0]))).map(w=>[w,a.filter(([key])=>key===w).reduce((sum,p)=>sum+p[1],0)]);
      return box('输出分区 '+j,(k===4?a:combined).map(v=>cell(...v)).join(''));
   }).join('');
   $('.lab-board').innerHTML=`<b>阶段一 · 2 个输入任务</b><div class="s10row">${top}</div>`+
    (k>=4?`<div class="s10sep">↓　Shuffle 按词重新分发　↓<br>茶 → 分区 0　水 → 分区 ${1%n}</div><b>阶段二 · ${n} 个输出任务</b><div class="s10row">${out}</div>`:'')+
    (k===6?`<b>Driver 收到 2 对结果</b><div class="s10labels">${summary(input.flat()).map(a=>cell(...a)).join('')}</div>`:'')+
    '<div class="s10caption">本例已调用 collect，下面逐步看执行过程。分桶规则为教学设定，假设没有缓存和失败重试。</div>';
   $('.lab-note').textContent=[
     '两行输入各放一处。这里每行是一条记录，当前有 2 条。猜猜按空格拆词后会有几条？',
     'flatMap 把两行拆成 3 + 2 = 5 个词。每个分区只处理自己的记录，无须跨机器收集。',
     'map 给每个词配上 1。五条输入产生五个二元组，两个重复的茶各有一条。',
     'reduceByKey 的局部合并先在各输入分区内相加。现在只有四条记录需要重新分发，茶的次数没有丢失。',
     `示例用固定分桶规则。相同的词必须去同一分区，不同词也可能同处一个分区。${n===1?'这里两个词都在分区 0。':n===3?'第三个分区没有词，但仍有处理它的任务。':'两种词各占一个分区。'}`,
     '把同键的局部计数相加。茶得到 2 + 1 = 3，水得到 1 + 1 = 2。两项相加仍为 5，和拆词后的记录数一致。',
     `两个阶段共 2 + ${n} = ${n+2} 个任务。不同单词始终有两个。换一个分区数，观察哪些量跟着改变。`][k];
   $('.s10next').textContent=['执行 flatMap','执行 map','先做局部合并','进入 Shuffle','合并同键计数','返回 Driver','已完成'][k];$('.s10next').disabled=k===6;
 }
 root.querySelectorAll('.sp10 [data-sp]').forEach(b=>b.onclick=()=>{n=+b.dataset.sp;draw()});
 $('.s10next').onclick=()=>{if(k<6){k++;draw();if(k===6)done()}};
 $('.s10reset').onclick=()=>{k=0;draw()};draw();
}
};

;return C;})(),(()=>{
const C={
title:"流计算与 Storm",
lead:"午饭高峰，食堂门口显示屏每隔几秒更新排队人数。如果系统等到闭店才统计，数字再准确也帮不了正在找座位的人。这一章从源源不断的刷卡记录出发，追踪一条消息怎样到达正确的计算任务。",
sections:[
{name:"为什么有的数据值得马上处理",pages:"",p:[
"每次刷卡、点击或位置变化都能形成一条事件。事件不断到来，程序无法事先知道最后一条在哪里，这样的连续输入叫数据流。流计算持续接收事件、更新结果，再把结果交给显示屏、推荐系统或告警服务。",
"通常说数据价值随时间降低，指它对当下决策的价值。刚点开一双鞋时，相关广告可能有用。用户买完离开，同一点击用于即时推荐的价值就下降了。把一年的购买记录用于研究消费能力，历史数据仍然有用。",
"辨别批与流时，先看问题有没有固定截止点。统计昨天总销量，适合离线批处理。根据实时车速持续调整路线，适合流处理。一张报表查询得很快，也未必在持续处理新事件。"
],key:"题目同时出现“实时”和“查询”时，分清是人临时发起请求，还是系统持续消费新事件。"},
{name:"算出系统会不会越等越久",pages:"",p:[
"吞吐量看单位时间能处理多少条，延迟看一条记录从进入系统到产生结果经过多久。把许多记录攒成一批再处理，可以摊薄每批的调度成本。最早进入这批的记录却要额外等待。",
"假设每秒到达 1,200 条事件，系统每秒最多完成 900 条。从空队列开始，每秒净积压 300 条，10 秒后就有 3,000 条没有处理。若此时停止输入，还需约 3.33 秒才能消化积压。",
"流系统要持续处理海量事件，同时保持较低的延迟。分布式并行可以提高处理能力，但若所有记录都发到同一个任务上，新增机器就帮不上忙。"
],key:"每秒积压的增量看输入与处理能力之差。算清空时间时，注意新事件是否仍在到来。"},
{name:"从采集日志到计算事件",pages:"",p:[
"按课程的基础采集模型，Agent 部署在数据源附近，读取刷卡机或应用的日志。Collector 汇聚多个来源的记录。Store 保存数据，便于后续读取、复查或重放。记住采集、汇聚、保存三种职责。",
"例如三台闸机各有一个采集程序，把本机记录送往同一个汇聚服务。下游可以消费持续送来的消息，也可以回放保存的历史记录。实际部署可以增加缓冲队列和管理组件，示例的三段采集路径仍按这三个角色辨认。"
],key:"采集架构中的 Agent、Collector、Store 与 Storm 拓扑中的节点属于两套不同的分工。"},
{name:"画出一张 Storm 拓扑",pages:"",p:[
"Storm 把一份持续运行的计算作业称为 Topology，即拓扑。用带箭头的图表示时，Spout 从外部消息源读取事件并发出记录，Bolt 对记录做转换、筛选、聚合或写出。箭头上的一条记录叫 Tuple，许多这样的记录构成流。",
"以食堂为例，一条记录可以写成 (东门,进入,12时03分)。Spout 把记录送入清洗 Bolt，清洗后把进入标成 +1、离开标成 −1，再交给计数 Bolt。若初始人数为 20，依次收到 +1、+1、−1，结果是 21。",
"图上一个 Bolt 可以有多个并行任务。把记录交给哪一个任务，会决定有关联的数据能否相遇。这个选择就是流分组。"
]},
{name:"四种分组决定记录去哪儿",pages:"",p:[
"先看一条消息要送几份。广播分组把它复制给该下游组件的每个任务，例如让所有任务更新同一条价格规则。全局分组把整条流集中交给一个任务，适合低流量的集中汇总，但容易造成瓶颈。",
"随机分组在各下游任务之间分散记录，适合每条记录可以独立处理的清洗步骤。字段分组按照指定字段决定去向。同一个用户的点击必须送到同一计数任务，才能直接维护这个用户的累计值。",
"字段分组只保证同键同去向，不保证不同键必然分开。若一位热门主播占了大半条流，负责这位主播的任务可能最忙。先分散做局部计数，再按主播汇总，是一种可行的改进。"
],key:"常见的随机、字段、广播、全局都属于 Storm 的流分组方式，实际框架还提供其他类型。"},
{name:"处理失败后为什么可能重复",pages:"",p:[
"消息进入拓扑后，一条输入可能产生多条下游记录。使用 Storm 的可靠处理机制时，可把这些记录关联起来，等相关处理完成再确认。失败或超时后，支持重放的数据源可以重新发送原消息。",
"若计数已经写出而确认丢失，重放一次可能重复累计。设计时可按唯一事件编号去重。可靠重试与每条数据只生效一次要分开讨论。",
"按示例的历史分类，Yahoo! S4 和 Storm 是开源流计算框架。经典 Storm 逐条处理，传统 Spark Streaming 将短时间内的记录组织成微批。两者都能处理连续输入，吞吐和延迟要结合实际配置比较。"
]}
],
tableTitle:"三个并行任务如何分配六条消息",after:5,
table:[["分组","总投递数","下游发生什么"],["随机 Shuffle","6","每条选一个任务，尽量均衡"],["字段 Fields","6","同一字段值落到同一任务"],["广播 All","18","每个任务各收到 6 条"],["全局 Global","6","一个任务收到全部 6 条"]],
labTitle:"改变分组，看消息流向哪个任务",
labHint:"逐条送出 6 个点击，或一次发完。比较字段分组与广播分组，观察三个任务分别收到谁的点击。",
lab:function(root,done){
 const stream=['甲','乙','甲','丙','甲','乙'],modes=['字段分组','随机分组','广播分组','全局分组'];
 let m=0,n=0,won=false,seen=new Set();
 const rights=[[0],[1],[2]],one=[1,2,0,0,2,1];
 root.innerHTML=`<div class="s11"><style>
 .s11{display:grid;gap:12px;color:var(--ink);background:#fff}
 .s11 .spool{display:flex;justify-content:center;gap:5px;flex-wrap:wrap}
 .s11 .piece{display:inline-block;font-size:14px;padding:4px 7px;border-radius:5px;background:#e9f2fe;color:#295a8c;line-height:1.7}
 .s11 .hot{background:#dff5ea;color:#126651;font-weight:bold}.s11 .todo{background:var(--soft);color:var(--muted)}
 .s11 .wait{outline:2px solid var(--amber);outline-offset:1px}
 .s11 .nodes{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:7px}
 .s11 .task{background:white;padding:8px 3px;text-align:center;border-radius:8px;border:1px solid var(--line);display:flex;flex-direction:column;gap:7px}
 .s11 .task.on{border-color:var(--teal);background:#f3fbf9}
 .s11 .task b,.s11 small{font-size:13px}.s11 .task strong{font-size:17px}
 .s11 svg{display:block;width:100%;height:54px}
 .s11 .lab-board{text-align:center;line-height:1.6}
 .s11 .total{padding-top:10px;font-size:14px}
 </style>
 <div class="lab-actions">${modes.map((s,i)=>'<button type="button" data-policy="'+i+'">'+s+'</button>').join('')}</div>
 <div class="lab-board"><small>Spout · 按顺序发出用户点击</small><div class="spool" data-src></div><div data-flow></div><div class="nodes"></div><div class="total" data-total></div></div>
 <div class="lab-actions"><button type="button" data-one>发送下一条</button><button type="button" class="primary" data-all>一次发完</button><button type="button" data-reset>重置</button></div>
 <div class="lab-note" aria-live="polite" data-note></div></div>`;
 const $=s=>root.querySelector(s);
 const targets=j=>m===2?[0,1,2]:m===3?[0]:rights[m===0?'甲乙丙'.indexOf(stream[j]):one[j]];
 const chip=(v,j,c='')=>'<span class="piece '+(v==='甲'?'hot ':'')+c+'">'+v+(j+1)+'</span>';
 function draw(){
  const bins=[[],[],[]],last=n?targets(n-1):[];
  for(let j=0;j<n;j++)for(const k of targets(j))bins[k].push(j);
  root.querySelectorAll('[data-policy]').forEach(b=>b.setAttribute('aria-pressed',String(+b.dataset.policy===m)));
  $('[data-src]').innerHTML=stream.map((v,j)=>chip(v,j,j>=n?'todo':j===n-1?'wait':'')).join('');
  $('[data-flow]').innerHTML='<svg aria-hidden="true" viewBox="0 0 300 52" preserveAspectRatio="none">'+[50,150,250].map((x,j)=>{
   const c=last.includes(j)?'#087c72':'#b7c8cc';
   return '<path d="M150 2V13L'+x+' 34V43" stroke="'+c+'" stroke-width="'+(last.includes(j)?2.5:1.2)+'" fill="none" vector-effect="non-scaling-stroke"/><path fill="'+c+'" d="M'+x+' 50l-4 -7h8Z"/>'
  }).join('')+'</svg>';
  $('.nodes').innerHTML=bins.map((a,k)=>'<div class="task '+(last.includes(k)?'on':'')+'"><b>任务 '+(k+1)+'</b><strong>'+a.length+' 条</strong><div class="spool">'+a.map(j=>chip(stream[j],j)).join('')+'</div></div>').join('');
  $('[data-total]').textContent='已发送 '+n+' 条 · 共投递 '+bins.flat().length+' 次 · 甲出现在 '+bins.filter(a=>a.some(j=>stream[j]==='甲')).length+' 个任务';
  $('[data-one]').disabled=n===6;$('[data-all]').disabled=n===6;
  if(n===6)seen.add(m);
  const complete=seen.has(0)&&seen.has(2);
  $('[data-note]').textContent=['给定这次字段映射，甲都去任务 1。姓名后的数字表示原始顺序。','这里固定展示一次可能的随机分配，同一个用户被分到了不同任务。','每条广播都有三个接收者。若把所有任务的计数直接相加，结果就会放大三倍。','全部记录集中到编号最小的任务，其他任务没有分到本条流的数据。'][m]+(complete?' 已完成两种分组的对照。':n===6?' 现在直接切换到'+(seen.has(0)?'广播':'字段')+'分组，对比同一批记录。':'');
  if(complete&&!won){won=true;done()}
 }
 root.querySelectorAll('[data-policy]').forEach(b=>b.onclick=()=>{m=+b.dataset.policy;draw()});
 $('[data-one]').onclick=()=>{n=Math.min(6,n+1);draw()};
 $('[data-all]').onclick=()=>{n=6;draw()};
 $('[data-reset]').onclick=()=>{n=0;m=0;seen.clear();draw()};draw()
},
tasks:[
{ask:"一条刷卡记录进入 Storm 后，怎样变成实时人数？请用四个核心术语画出文字流程。",hint:"先写整张图叫什么，再写入口、流动内容、处理节点。",solution:["完整作业是 Topology。Spout 从外部读取刷卡事件。","一条包含地点、进出方向和时间的记录称为 Tuple，沿着流传递。","Bolt 清洗进出方向，同一地点按字段分组交给计数 Bolt，进入加一、离开减一。"],rubric:["区分拓扑与节点","指出 Spout 和 Tuple 的角色","说明 Bolt 怎样按地点计算"],source:"自编拓展练习"},
{ask:"每秒输入 1,500 条，系统每秒处理 1,200 条，持续 20 秒。随后提高到每秒 1,800 条，输入不变，还需多久清空积压？",hint:"第二段也要先扣除源源不断的新消息。",solution:["前 20 秒每秒多出 300 条，积压 6,000 条。","扩容后每秒能额外处理 1,800 − 1,500 = 300 条旧记录。","清空需要 6,000 ÷ 300 = 20 秒。用 1,800 作除数会漏掉持续输入。"],rubric:["求出前段积压","求出后段净消化速率","算出 20 秒并说明输入仍在持续"],source:"自拟"},
{ask:"下游有四个并行任务。按用户统计点击时应如何分组？若要向每个任务发送一条配置更新呢？",hint:"想一想一条消息需要几位接收者。",solution:["点击按用户标识做字段分组，同一用户的历史计数由同一任务维护。","配置更新使用广播，一条消息产生四次投递。","全局分组只会交给一个任务。随机分组可能打散同一个用户的累计记录。"],rubric:["字段分组及理由","广播及投递次数","区分全局和随机的局限"],source:"自编拓展练习"}
],
recap:["流计算持续处理新事件，吞吐量和延迟要分别衡量。","Topology 是整份作业，Spout 发出 Tuple，Bolt 处理数据。","按键累计选字段分组，通知全部任务选广播，集中处理选全局。"],
terms:[["事件","在某个时刻发生的一次变化或行为。"],["吞吐量","单位时间成功处理的记录数。"],["延迟","记录从输入到得到结果所花的时间。"],["Topology","Storm 的持续运行计算图。"],["Spout","从输入源读取并发出记录的组件。"],["Tuple","拓扑中传递的一条记录。"],["Bolt","处理、转换或写出记录的组件。"]],
links:[["Apache Storm · 基本概念和流分组","https://storm.apache.org/releases/current/Concepts.html"],["Apache Storm · 消息处理保证","https://storm.apache.org/releases/current/Guaranteeing-message-processing.html"],["Apache Storm · 状态管理","https://storm.apache.org/releases/current/State-checkpointing.html"]]
};
;return C;})(),(()=>{
const C={
title:"Flink 有状态流处理",
lead:"食堂要每十秒统计一次订单。有的订单先下单却后送达，统计程序还有可能中途重启。怎样知道该把订单算在哪一段、什么时候公布结果、重启后从哪里接着算？",
sections:[
{name:"一套逻辑处理历史与实时订单",pages:"",p:[
"Flink 源自 Stratosphere 研究项目，后来成为 Apache 开源项目。昨天保存的订单有开始和结束，称为有界数据流。今天还在不断产生的新订单没有预先确定的结尾，称为无界数据流。对这两类输入使用统一的处理思路，就是批流一体。",
"三类用途可以用同一个食堂说明。发现重复扣款后发出告警属于事件驱动。按时间段汇总销量属于数据分析。清洗订单再送入数据库属于数据流水线。地图、网店、校园只是这些技术落地的场景。",
"传统 Spark Streaming 把短时间内的消息组成微批。Storm 常逐条转发，Flink 采用流水线处理并管理计算状态。比较框架要给出负载与版本，旧题中的性能排名或“只有一种框架能做到”不能当作普遍结论。"
]},
{name:"状态让程序记得此前发生了什么",pages:"",p:[
"把订单金额从元换成分，只看当前这一条就够了，属于无状态操作。若问“这位同学今天累计消费多少”，必须保留此前小计。下一条记录到来时还会用到的信息，就叫状态。",
"把订单按学号做 `keyBy`，每个学号维护自己的小计。甲花 8 元，乙花 6 元，甲再花 5 元。处理这三条以后，甲的状态从 0 到 8 再到 13，乙保持 6。分区让同键记录到达负责该键的并行任务。"
],key:"状态可以是一个累计值，也可以是还没有完成计算的一组窗口记录。"},
{name:"先看下单时间，再分窗口",pages:"",p:[
"订单生成的时刻叫事件时间，机器处理订单的时刻叫处理时间。第 8 秒下单，第 12 秒才到，按事件时间应算在前十秒，按处理时间则算在后十秒。要回放历史订单并按实际下单时段统计，应先使用订单自带的时间戳。",
"长度 10 秒的滚动窗口可以写成 [0,10)、[10,20)。左方括号表示包含起点，右圆括号表示不包含终点。因此第 10 秒整归第二窗。滑动窗口则允许相邻窗口重叠，一条记录有可能参加多次统计。"
],key:"事件时间决定记录属于哪个窗口，抵达次序可能和时间戳次序不同。"},
{name:"用水位线处理乱序与迟到",pages:"",p:[
"等齐所有订单再公布结果，可能永远等不完。水位线给出事件时间的进度估计。例如推进到第 10 秒，表示预计时间戳不晚于它的事件都已到达。它允许程序向前推进，仍可能被迟到消息打破。",
"假设第 7、12、3 秒的订单依次到达，随后水位线到第 10 秒。第一窗收到第 7、3 秒两条，先输出 2。第 12 秒那条留在第二窗。观察可知，先见到第 12 秒的订单本身不等于水位线到了第 12 秒。",
"在默认事件时间触发器下，第一窗结束后若允许迟到 5 秒，窗口状态可以暂时保留。此时再收到第 8 秒的订单，可以更新输出为 3。若窗口状态已经清理，则要丢弃该记录或另行收集处理。"
],key:"水位线表示进度，允许迟到时长决定保留已触发窗口的时间。更新后的总数 3 应覆盖原来的 2。"},
{name:"检查点怎样防止重复累计",pages:"",p:[
"假设最近的检查点保存了计数 20 和输入读取位置，程序又处理 3 单后崩溃。恢复时退回计数 20，并从配套位置重放这 3 单，结果回到 23。若保留旧的 23 又重放三单，就会错误地变成 26。",
"精确一次关注每个事件最终对受管状态的影响。记录可能实际执行多次。要让外部数据库也只生效一次，还要有能回放的数据源，以及配合检查点提交事务或支持幂等更新的输出端。"
]},
{name:"三层组件和两个进程",pages:"",p:[
"课程从底向上分为物理部署层、Runtime 运行时核心层、API 与库层。可以本地调试、独立部署或接入 YARN。GCE 和 EC2 提供云主机，在这些机器上也可搭建集群。",
"JobManager 协调作业、调度和恢复，TaskManager 提供任务槽，执行并行子任务。编程从底层的有状态处理接口，到 DataStream、Table API、SQL，逐渐转向描述想要的结果。",
"旧题涉及 DataSet 批处理接口、支持增量迭代的经典批模型及图计算库 Gelly。增量迭代可以只处理上轮发生变化的部分。Flink 2.0 移除了旧 DataSet API，复习时把历史名称与当前实践分开。"
],key:"库名配对时，Gelly 用于图计算，CEP 用于复杂事件处理，FlinkML 面向机器学习。"}
],
tableTitle:"三种时间信息回答三个问题",after:4,
table:[["概念","回答的问题","订单示例"],["事件时间","事情何时发生","时间戳为第 8 秒"],["处理时间","程序何时处理","第 12 秒才送到程序"],["水位线","事件时间推进到哪里","推进至 10 秒时第一窗已触发"],["允许迟到","窗口触发后还保留多久","设为 5 秒时可暂时接收补报"]],
labTitle:"迟到的一单还算不算",
labHint:"按顺序送入订单和水位线，先看不保留迟到数据的结果，再切换到允许迟到 5 秒，比较第一窗输出的变化。",
lab:function(root,done){
 let i=0,grace=0,won=false;
 const events=[7,12,3,'10',8,'16',9,'20'];
 const name=v=>typeof v==='string'?'水位线 '+v+' 秒':'订单 '+v+' 秒';
 root.innerHTML=`<div class="win12">
 <style>
 .win12{background:white;color:var(--ink);display:grid;gap:13px;line-height:1.65;font-size:14px}
 .win12 .sequence{display:flex;flex-wrap:wrap;gap:5px}.win12 .sequence span{border-radius:5px;background:var(--soft);color:var(--muted);font-size:13px;padding:5px 8px}.win12 .sequence .past{background:#e9f2fe;color:#35628e}.win12 .sequence .latest{background:var(--teal);color:#fff;font-weight:600}
 .win12 .lane{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:7px}
 .win12 .lane section{margin:0;padding:10px 3px;background:#fff;border:1px solid var(--line);border-radius:8px;display:grid;gap:6px;text-align:center;min-width:0;overflow-wrap:anywhere}
 .win12 .lane .open12{border-color:var(--teal);background:#f2fbf8}
 .win12 .lane .keep12{border-color:#d18b3b;background:#fff7ec}
 .win12 .lane small{font-size:12px}.win12 .lane strong{font-size:16px}.win12 .marks{display:flex;gap:4px;flex-wrap:wrap;justify-content:center}
 .win12 .marks span{background:#dff5ea;color:#155e51;padding:3px 7px;border-radius:4px}
 .win12 .track{position:relative;background:#dbe7e9;height:8px;margin:9px 0 6px}
 .win12 .track i{display:block;background:var(--teal);height:8px;transition:width .25s}.win12 .track:after{content:"";position:absolute;left:50%;width:1px;background:var(--ink);top:-4px;height:16px}
 .win12 .ticks{display:grid;grid-template-columns:1fr 1fr 1fr;text-align:center;color:var(--muted);margin-bottom:10px}.win12 .ticks span:first-child{text-align:left}.win12 .ticks span:last-child{text-align:right}
 .win12 .skipped{padding-top:9px;color:#934912}.win12 .lab-actions button{white-space:normal}
 </style>
 <div class="lab-actions"><button type="button" data-grace="0">允许迟到 0 秒</button><button type="button" data-grace="5">允许迟到 5 秒</button></div>
 <div class="sequence"></div>
 <div class="lab-board"><b data-wm></b><div class="track"><i></i></div><div class="ticks"><span>0 秒</span><span>10 秒</span><span>20 秒</span></div><div class="lane"></div><div class="skipped"></div></div>
 <div class="lab-actions"><button type="button" data-prev>上一步</button><button type="button" class="primary" data-go></button><button type="button" data-reset>重置</button></div>
 <div class="lab-note" data-info aria-live="polite"></div>
 <div>模型以整秒展示时间。假定使用事件时间滚动窗口和默认事件时间触发器。框内记录展示历史归属，已清理的窗口只保留展示结果。</div>
 </div>`;
 const $=q=>root.querySelector(q);
 function draw(){
   let t=-1,windows=[[],[]],late=[],note='三笔订单的发生顺序和送达顺序不同。先点击下一笔事件，看看它属于哪个十秒窗口。';
   for(const e of events.slice(0,i)){
     if(typeof e==='string'){
       t=Number(e);
       note=t===10?'第一窗已输出 2 单。'+(grace?'状态暂时保留，等候补报。':'允许迟到为 0，状态清理。'):t===16?'第一窗的额外保留时间也已过去。再来一笔第 9 秒的旧订单，观察是否接收。':'第二窗输出 1 单。第一窗最终输出 '+windows[0].length+' 单。切换上方设置，按相同顺序重算。';
     }else{
       const j=e<10?0:1,end=(j+1)*10;
       if(t>=end+grace){
         late.push(e);note='第 '+e+' 秒的订单属于第一窗，但状态已清理，所以没有计入。'+(e===8?'改为允许迟到 5 秒再看。':'此时水位线已到 16 秒。')
       }else{
         windows[j].push(e);
         note=t>=end?'第 8 秒订单迟到，第一窗还保留状态，所以把累计值从 2 更新为 3。旧值被替代。':e===12?'第 12 秒的订单属于第二窗。它先到达，并不会让第一窗自动结束。':e===3?'第 3 秒的订单比第 12 秒的更晚到达。水位线尚未推进，第一窗正常接收它。':'第 7 秒属于 [0,10)。状态里已累计一笔，仍在等事件时间推进。';
       }
     }
   }
   root.querySelectorAll('[data-grace]').forEach(b=>b.setAttribute('aria-pressed',String(+b.dataset.grace===grace)));
   $('.sequence').innerHTML=events.map((v,j)=>'<span class="'+(j===i-1?'latest':j<i?'past':'')+'">'+name(v)+'</span>').join('');
   $('[data-wm]').textContent=(t<0?'水位线尚未推进':'水位线已到 '+t+' 秒')+'　·　'+i+' / '+events.length;
   $('.track i').style.width=Math.max(0,t)*5+'%';
   $('.lane').innerHTML=windows.map((w,j)=>{
     const end=10*(j+1),printed=t>=end,closed=t>=end+grace;
     return '<section class="'+(closed?'':printed?'keep12':'open12')+'"><b>['+(end-10)+', '+end+') 秒</b><small>'+(closed?'状态已清理':printed?'暂时保留':'收集中')+'</small><div class="marks">'+(w.length?w.map(s=>'<span>'+s+' 秒</span>').join(''):'暂无')+'</div><strong>'+(printed?'输出 ':'累计 ')+w.length+' 单</strong></section>'
   }).join('');
   $('.skipped').textContent='未计入的订单时间　'+(late.length?late.join(' 秒、')+' 秒':'暂无');
   $('[data-info]').textContent=note;$('[data-prev]').disabled=i===0;
   $('[data-go]').textContent=i===events.length?'重新推演':(typeof events[i]==='string'?'推进至 ':'接收 ')+name(events[i]);
   if(i===events.length&&!won){won=true;done()}
 }
 root.querySelectorAll('[data-grace]').forEach(b=>b.onclick=()=>{grace=+b.dataset.grace;draw()});
 $('[data-go]').onclick=()=>{i=(i+1)%(events.length+1);draw()};$('[data-prev]').onclick=()=>{i=Math.max(0,i-1);draw()};$('[data-reset]').onclick=()=>{i=0;grace=0;draw()};draw()
},
tasks:[
{ask:"写出 Flink 组件栈的三层，并解释 JobManager、TaskManager 分别做什么。",hint:"按运行在哪儿、谁组织执行、怎样编写程序三层组织。",solution:["自下而上为物理部署层、Runtime 核心层、API 与库层。","JobManager 协调作业，调度任务并处理故障恢复。","TaskManager 提供任务槽，在各工作节点上运行具体的并行子任务并交换数据。"],rubric:["三层名称与顺序正确","说明管理端的职责","说明工作端的职责"],source:"自编拓展练习"},
{ask:"10 秒滚动窗口，依次收到第 1、10、6 秒的订单，水位线到 10 秒，再收到第 8 秒的订单。第一窗初次输出多少？允许迟到 0 秒和 5 秒时分别怎样变化？",hint:"先按左闭右开分窗，再判断旧窗口状态是否还在。",solution:["第 1、6 秒属于第一窗，第 10 秒已进入第二窗，所以第一窗初次输出 2。","允许迟到 0 秒时第一窗已清理，补到的第 8 秒订单不能改写结果，仍为 2。","若允许迟到 5 秒且水位线仍在 10 秒，第一窗还保留。在默认事件时间触发器下结果更新为 3。"],rubric:["正确处理第 10 秒边界","算出初始值及不保留时的结果","说明为何保留后能更新到 3"],source:"自拟"},
{ask:"已完成的检查点保存累计销售额 120 元。随后收到 8 元和 12 元两笔订单，计算完成后故障。恢复怎样避免重复？外部报表又该怎样处理？",hint:"先还原受管状态和读取位置，再讨论外部写入。",solution:["恢复检查点的 120 元及对应的输入位置。","重放 8 元和 12 元，得到 140 元。不能从故障前的 140 元再次累加。","外部报表可以按窗口和商户唯一标识幂等写入最新总额，或使用支持一致提交的输出端，避免重复追加。"],rubric:["状态与来源位置一起恢复","正确得到 140 元","提出一种避免外部重复的机制"],source:"自拟"}
],
recap:["同一键的累计值属于状态。事件时间决定窗口归属。","水位线推动事件时间窗口触发，迟到策略影响后续更新。","检查点配合重放恢复受管状态，外部结果还要配合输出机制。"],
terms:[["有界流","有确定结束位置的输入。"],["状态","处理后续事件还需要保存的信息。"],["事件时间","业务事件发生的时刻。"],["处理时间","计算任务处理事件的本机时间。"],["滚动窗口","按固定长度切分的、不重叠的时间区间。"],["水位线","随数据流传播的事件时间进度标记。"],["检查点","可用于恢复的状态与输入位置的一致记录。"],["幂等","同一操作重复执行，结果与执行一次相同。"]],
links:[["Apache Flink · 事件时间和水位线","https://nightlies.apache.org/flink/flink-docs-stable/docs/concepts/time/"],["Apache Flink · 窗口与迟到数据","https://nightlies.apache.org/flink/flink-docs-stable/docs/dev/datastream/operators/windows/"],["Apache Flink · 状态与恢复","https://nightlies.apache.org/flink/flink-docs-stable/docs/concepts/stateful-stream-processing/"]]
};
;return C;})(),(()=>{
const C = {
  "title": "图计算与 Pregel",
  "lead": "从宿舍走到图书馆，直达需要十分钟，经过食堂也许更快。假如每个路口只知道自己到邻居有多远，能不能靠互相传消息算出最短路？本章以图计算为例，用四个顶点手算整个过程。",
  "sections": [
    {
      "name": "把一张路线图送进计算机",
      "pages": "",
      "p": [
        "图由顶点和边组成。把地点当作顶点，道路当作边，通行时间当作边权。只允许从宿舍走到食堂，就画一个有方向的箭头。若两头都能走，可以画两条反向的边，时间还可能不同。",
        "图上的邻居在机器内存里未必挨在一起。顺着边查邻居时，可能频繁跳到不连续的地址，甚至跨机器通信。因此图计算常遇到访存局部性差、消息数量大和热门顶点负担重等问题。"
      ]
    },
    {
      "name": "区分存关系和算全图",
      "pages": "",
      "p": [
        "查“小王关注了谁”是一类关系查询，可以联想图数据库 Neo4j。若要求给全网用户计算影响力，就要让大量顶点反复交换信息。Pregel、Giraph 和 Hama 的图处理接口都体现了以顶点为中心的并行计算思路。",
        "可以把 Google 的三项代表技术放在一起比较。Caffeine 用于持续更新搜索索引，Dremel 支持交互式分析，Pregel 面向大规模图处理。Hama 也与并行图处理有关，归属 Apache 项目。"
      ],
      "key": "看到图库名称先辨认任务，再判断它属于哪个技术体系。"
    },
    {
      "name": "一个超步能走多远",
      "pages": "",
      "p": [
        "Pregel 采用 BSP，即大规模同步并行模型。每个顶点有自己的状态，可以查看上轮收到的消息，更新状态，再发送新消息。这一轮称为一个超步。各工作节点完成本轮后，在同步屏障处对齐进度。",
        "设 A 把一个数发给 B，B 再转给 C。A 在超步 0 发出，B 在超步 1 才读到并转发，C 到超步 2 才能据此更新。即使 B 和 C 在同一台机器上，也遵循相同的轮次规则。",
        "暂时没有任务的顶点可以投票停止，后续新消息能重新唤醒它。只有所有顶点都不活跃且没有待处理的消息，计算才自然结束。"
      ],
      "key": "本轮发送，下轮处理。顶点暂时停下与整个作业结束是两回事。"
    },
    {
      "name": "手推单源最短路径",
      "pages": "",
      "p": [
        "把起点 S 的距离记为 0，其他点先记作 ∞，表示还不知道路线。S 到 A 费时 4，S 到 B 费时 1，B 到 A 费时 2，A 到 T 费时 1，B 到 T 费时 7。所有边都按写出的方向通行。",
        "超步 0，S 发给 A 和 B 的候选距离分别为 4、1。超步 1，A 和 B 接受新距离。A 给 T 发 4+1=5，B 给 T 发 1+7=8，B 还给 A 发 1+2=3。",
        "超步 2，T 先将距离改为 5。同时 A 把 4 改为 3，发出新的候选 3+1=4。超步 3，T 才能改成 4。回溯路径是 S → B → A → T。"
      ],
      "key": "每轮用上一轮可用的距离加边权。新距离严格变小时才向下游传播。"
    },
    {
      "name": "图算法决定消息的含义",
      "pages": "",
      "p": [
        "最大值传播把收到的数与自身值取最大。单源最短路径要保留更小的候选距离。PageRank 则让网页沿出链分配重要性，接收方汇集贡献值并按规则更新。三个算法都能按超步执行，更新公式却不同。",
        "二分匹配可把学生放在左边、岗位放在右边。连边表示符合要求，学生发请求、岗位答复，再确定配对。若每个岗位限一人，两个学生不能同时占有同一岗位。通用流数据处理不属于这里列举的图算法。"
      ]
    },
    {
      "name": "怎样减少通信并从故障中恢复",
      "pages": "",
      "p": [
        "Combiner 尝试把发往同一顶点的多条消息合成一条。求最短路时，5 和 8 可以先取最小值 5。系统可能改变合并顺序和分组方式，通常要求操作满足交换律与结合律，还要确保合并不改变算法含义。",
        "Aggregator 收集不同顶点提供的数，汇成全图统计量。例如各点报告自己的出边条数，求和即为有向边总数。汇总值可以供下一轮使用。",
        "检查点保存可恢复的计算进度。遇到全局拓扑变化，系统先记录增删顶点或边的请求，再在超步边界协调，称为惰性协调。发生冲突时先按规定的局部顺序处理，剩下的交给冲突处理函数 Handler。"
      ],
      "key": "同一接收者的消息合并看 Combiner，全图统计看 Aggregator，故障恢复看检查点。"
    }
  ],
  "tableTitle": "同一套超步，不同的更新规则",
  "after": 5,
  "table": [
    [
      "任务",
      "传递什么",
      "顶点做什么"
    ],
    [
      "最大值传播",
      "当前已知的较大值",
      "接到更大值才更新"
    ],
    [
      "最短路径",
      "到当前点的距离加边权",
      "接到更小值才更新"
    ],
    [
      "PageRank",
      "网页分出的权重",
      "累加贡献并更新排名值"
    ],
    [
      "二分匹配",
      "请求与应答",
      "按匹配约束确认对象"
    ]
  ],
  "labTitle": "一轮只传一跳",
  "labHint": "改变 B 到 A 的时间，逐轮接收消息。留意 T 第一次拿到的距离还有没有机会变小。",
  "tasks": [
    {
      "ask": "简答。说明 Pregel 的 BSP 模型。一个顶点投票停止后还会再计算吗？",
      "hint": "先说本轮能看见哪些消息，再区分局部停止与全局结束。",
      "solution": [
        "把计算分为一系列超步，活跃顶点并行处理上一轮发来的消息，执行局部更新并发送新消息。",
        "工作节点同步后进入下一轮。停止的顶点若收到新消息，可以重新激活。",
        "所有顶点都不活跃且没有待处理消息时，整个计算才自然结束。"
      ],
      "rubric": [
        "局部并行更新",
        "本轮发送下轮接收",
        "唤醒条件和全局终止条件"
      ],
      "source": "自编拓展练习"
    },
    {
      "ask": "推演。在本章四点图中，把 B 到 A 的边权改成 1。其余不变。超步 0 由 S 发消息，写出超步 1 至 3 结束时 A、B、T 的距离。",
      "hint": "准备两列，分别记录本轮收到的候选与留给下一轮的候选。",
      "solution": [
        "超步 1 得到 (4, 1, ∞)。A 给 T 发 5，B 给 T 发 8，还给 A 发 2。",
        "超步 2 得到 (2, 1, 5)。T 暂时只能比较 5 和 8。A 刚发现的新距离 2 会产生发给 T 的消息 3。",
        "超步 3 得到 (2, 1, 3)。路径 S → B → A → T 的耗时为 1 + 1 + 1 = 3。"
      ],
      "rubric": [
        "首轮不越过一跳",
        "第二轮同时更新 A 和 T",
        "最终路径与距离正确"
      ],
      "source": "自编拓展练习"
    },
    {
      "ask": "应用。四个顶点的出边数为 2、1、2、0。要统计全图有向边数，还要把发往同一个顶点的最短路候选 9、5、7 合并，各用什么机制？",
      "hint": "先比较汇总的范围，再选择运算。",
      "solution": [
        "全图统计使用 Aggregator。每个顶点贡献出边条数，相加得到 5 条有向边。",
        "发往同一顶点的候选可用 Combiner 取最小值，留下 5。",
        "取最小值满足交换律与结合律，求最短路只关心较小结果。若还要统计收到几条原始消息，就必须另存计数。"
      ],
      "rubric": [
        "全图求和 5",
        "同目标最小值 5",
        "解释合并何时有效"
      ],
      "source": "自编拓展练习"
    }
  ],
  "recap": [
    "Pregel 以顶点为中心，通过超步和消息传递推进计算。",
    "每个超步如何更新取决于算法，最大值传播只是一个例子。",
    "区分同目标消息合并、全局聚合、检查点和拓扑更新。"
  ],
  "terms": [
    [
      "顶点",
      "图中表示地点、用户等对象的点。"
    ],
    [
      "边权",
      "赋给一条边的数值，例如路程或通行时间。"
    ],
    [
      "BSP",
      "多个工作节点分轮并行计算、在轮次间同步的模型。"
    ],
    [
      "超步",
      "一次局部计算和消息发送组成的一轮工作。"
    ],
    [
      "同步屏障",
      "控制工作进度的边界，所有参与者完成本轮后才推进。"
    ],
    [
      "拓扑",
      "图中有哪些顶点，以及它们怎样相连。"
    ],
    [
      "检查点",
      "遇到故障时可用于恢复的一份进度记录。"
    ]
  ],
  "links": [
    [
      "Google Research · Pregel 原始论文",
      "https://research.google/pubs/pregel-a-system-for-large-scale-graph-processing/"
    ],
    [
      "厦门大学 · 图计算参考课件",
      "https://dblab.xmu.edu.cn/wp-content/uploads/2016/01/Chapter11-%E5%8E%A6%E9%97%A8%E5%A4%A7%E5%AD%A6-%E6%9E%97%E5%AD%90%E9%9B%A8-%E5%A4%A7%E6%95%B0%E6%8D%AE%E6%8A%80%E6%9C%AF%E5%8E%9F%E7%90%86%E4%B8%8E%E5%BA%94%E7%94%A8%EF%BC%88%E7%AC%AC2%E7%89%88%E6%95%99%E6%9D%90%EF%BC%89-%E7%AC%AC11%E7%AB%A0-%E5%9B%BE%E8%AE%A1%E7%AE%97%EF%BC%882017%E5%B9%B42%E6%9C%88%E7%89%88%E6%9C%AC%EF%BC%89.pdf"
    ],
    [
      "Google Research · Dremel 交互式分析",
      "https://research.google/pubs/dremel-interactive-analysis-of-web-scale-datasets/"
    ]
  ],
  lab: function(root,done){
 root.innerHTML=`<style>.pg13{display:grid;gap:11px;background:white;color:var(--ink);font-size:14px;line-height:1.65}.pg13 .p13canvas svg{display:block;width:100%;max-width:550px;height:auto;margin:auto}.pg13 .p13nums{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:5px}.pg13 .p13nums div{border-radius:7px;background:var(--soft);padding:6px 2px;text-align:center}.pg13 .p13nums b{display:block;font-size:18px}.pg13 .p13nums .on{background:#def6eb;color:#146c5d}.pg13 .lab-actions{display:flex;gap:8px;flex-wrap:wrap;align-items:center}.pg13 .p13msg{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,180px),1fr));gap:9px}.pg13 .p13msg div{border-left:3px solid var(--line);padding-left:10px}.pg13 small{color:var(--muted);font-size:13px}.pg13 button{white-space:normal}.pg13 .p13msg b{color:var(--teal)}</style>
 <div class="pg13"><div class="lab-actions"><b>B → A 用时</b>${[1,2,3,5].map(n=>`<button type="button" data-pg="${n}">${n} 分钟</button>`).join('')}</div>
 <div class="p13canvas"></div><small>圈内为地点，边上数字为通行分钟。粗绿色箭头表示这轮发出的消息，结束时标出一条最短路。</small>
 <div class="p13nums"></div><div class="p13msg"></div><div class="lab-actions"><button type="button" class="primary p13go"></button><button type="button" class="p13back">上一步</button><button type="button" class="p13reset">重置</button></div><div class="lab-note" role="status" aria-live="polite"></div></div>`;
 const $=s=>root.querySelector('.pg13 '+s),keys=['S','A','B','T'],pos=[[55,142],[260,47],[260,237],[465,142]];let t,frames,n,edges;
 function reset(val){
   n=val;t=0;edges=[[0,1,4],[0,2,1],[2,1,n],[1,3,1],[2,3,7]];
   frames=[{d:[0,Infinity,Infinity,Infinity],fresh:[],out:[],inbox:[]}];
   let inbox=[],start=true,dist=[0,Infinity,Infinity,Infinity];
   while(start||inbox.length){
     const before=dist.slice(),fresh=start?[0]:[];
     for(const {to,cost} of inbox)dist[to]=Math.min(dist[to],cost);
     for(let k=0;k<4;k++)if(dist[k]<before[k])fresh.push(k);
     let out=[];edges.forEach(([from,to,w],index)=>{if(fresh.includes(from))out.push({from,to,cost:dist[from]+w,index})});
     frames.push({d:dist.slice(),fresh,out,inbox});
     inbox=out;start=false;
   }
   draw();
 }
 function draw(){
  root.querySelectorAll('.pg13 [data-pg]').forEach(b=>b.setAttribute('aria-pressed',+b.dataset.pg===n));
  const f=frames[t],end=t===frames.length-1,route=n<3?[1,2,3]:[0,3],tip=n<3?'S → B → A → T':'S → A → T';
  const svg=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 520 284" role="img" aria-label="从 S 经 A 或 B 前往 T 的带权有向图"><defs>${['#198d7b','#92a6b2'].map((c,i)=>`<marker id="pg13m${i}" markerWidth="13" markerHeight="13" refX="12" refY="6" markerUnits="userSpaceOnUse" orient="auto"><path d="M0 0L12 6L0 12Z" fill="${c}"/></marker>`).join('')}</defs>`+
  edges.map(([a,b,w],index)=>{
    const [x1,y1]=pos[a],[x2,y2]=pos[b],L=Math.hypot(x1-x2,y1-y2),dx=(x2-x1)/L,dy=(y2-y1)/L,on=end?route.includes(index):f.out.some(o=>o.index===index),c=on?'#198d7b':'#92a6b2',x=(x1+x2)/2,y=(y1+y2)/2;
    return `<path d="M${x1+dx*32} ${y1+dy*32} L${x2-dx*35} ${y2-dy*35}" stroke="${c}" stroke-width="${on?4:2.3}" marker-end="url(#pg13m${on?0:1})"/><rect x="${x-16}" y="${y-17}" width="32" height="34" rx="6" fill="${on?'#dff5ea':'white'}"/><text x="${x}" y="${y+8}" text-anchor="middle" font-size="24" font-weight="650" fill="${on?'#116856':'#506878'}">${w}</text>`;
  }).join('')+pos.map(([x,y],k)=>`<circle cx="${x}" cy="${y}" r="31" fill="${f.fresh.includes(k)?'#def6eb':'#eaf2fe'}" stroke="${f.fresh.includes(k)?'#198d7b':'#8fb5d6'}" stroke-width="2"/><text text-anchor="middle" font-weight="700" x="${x}" y="${y+9}" font-size="26" fill="#193b49">${keys[k]}</text>`).join('')+'</svg>';
  $('.p13canvas').innerHTML=svg;
  $('.p13nums').innerHTML=keys.map((name,k)=>`<div class="${f.fresh.includes(k)?'on':''}">${name} 距离<b>${Number.isFinite(f.d[k])?f.d[k]:'∞'}</b></div>`).join('');
  const msgs=a=>a.length?a.map(z=>`${keys[z.from]} → ${keys[z.to]}　候选 ${z.cost}`).join('<br>'):'无';
  $('.p13msg').innerHTML=`<div><b>本轮接收</b><br>${msgs(f.inbox)}</div><div><b>留给下一轮</b><br>${msgs(f.out)}</div>`;
  $('.p13go').textContent=end?'已收敛':'运行超步 '+t;$('.p13go').disabled=end;$('.p13back').disabled=!t;
  $('.lab-note').textContent=t===0?'先把 S 的距离置为 0，其他点为 ∞。尝试预测 A、B 首次收到的数。':`超步 ${t-1}。`+(end?`没有后续消息，各点均可停止。最短时间为 ${f.d[3]} 分钟，一条最短路是 ${tip}。${n===3?'经 B 再到 A 也同样快，等长时本例不重复传播。':''}`:t===1?'S 分别发出 4 和 1。A、B 要到下一个超步才更新。':t===2?`A 先按距离 4 向 T 发 5。B 同时发给 A 的 ${1+n} 还未生效。`:`T 看见 5 和 8，暂取 5。A 改为 ${f.d[1]}，给 T 发出更小的 ${f.d[1]+1}，下一轮才送达。`);
 }
 $('.p13go').onclick=()=>{if(t<frames.length-1){t++;draw();if(t===frames.length-1)done()}};
 $('.p13back').onclick=()=>{t=Math.max(t-1,0);draw()};
 $('.p13reset').onclick=()=>reset(2);
 root.querySelectorAll('.pg13 [data-pg]').forEach(b=>b.onclick=()=>reset(+b.dataset.pg));reset(2)
}
};

;return C;})(),(()=>{
const C={
title:"行业应用、推荐与数据可视化",
lead:"同一位同学刚看完一门课，系统为何给他推荐另一门？两套推荐方案上线后，点击更多的一套就一定更好吗？用一张选课表和两组曝光记录，把算法选择、指标与图形连起来。",
sections:[
{name:"先把业务问题改写成数据问题",pages:"",p:[
"物流企业希望少绕路，可以把路口和路段建成图来计算路线。零售企业希望减少缺货，可以用历史销售、库存和节假日信息预测需求。学习平台希望学生找到合适的下一课，可以参考课程标签与观看记录。目标不同，需要的数据、算法和验收指标都会变化。",
"按课程说明的应用目标，把问题拆成能执行的步骤。先确定要帮助谁做决定，再采集必要数据，整理为便于存取的结构，计算并展示结果，最后检查采取行动后有没有改善。比如推荐课是否合适，还可以看学习完成情况。"
]},
{name:"四类推荐依据各有什么用",pages:"",p:[
"教师按先修关系整理的入门书单属于专家推荐。按全站近七天观看人数排序属于统计推荐。两者不依赖某位新生的个人历史，适合刚注册时提供第一批候选。",
"内容推荐看物品属性。你看完 HDFS，平台根据“分布式存储”等标签推荐 HBase。协同过滤则利用许多用户的交互关系。例如经常有同一群同学先后观看这两门课，即使没有填写相同标签，也能据此计算关联。",
"比较两类方法时问自己，删掉课程简介和标签后，凭观看表还能推出这条推荐吗？若能，依据可能来自行为。实际平台可以混合多种依据。"
]},
{name:"UserCF 和 ItemCF 分别比较什么",pages:"",p:[
"把每名学生写成一行，每门课写成一列，看过就打勾。基于用户的协同过滤 UserCF 比较两行。找到兴趣接近的人，把对方看过而目标用户还没看的课程列为候选。",
"基于物品的协同过滤 ItemCF 比较两列。先选出目标用户喜欢的课程，再看哪些其他课常被同一批人观看，过滤掉已看项。课本把前者概括为偏社会化，把后者概括为偏个人兴趣。两者都用到了群体行为。",
"经典邻域方法可以基于用户或基于物品，实际选择取决于用户量和物品量。协同过滤还可以通过学习模型来实现。"
],key:"选项写“找相似的物品”时，还要追问相似依据。看属性属于内容推荐，看共同交互属于 ItemCF。"},
{name:"用一张表手算两条推荐",pages:"",p:[
"以下表的小林为目标，按共同观看数量衡量相似。小周与小林共同看过甲、乙两课，另两人各只重合乙。因此选小周作最近邻，排除小林已看的甲、乙，剩下丙。",
"若只从小林最后看的乙出发，乙和丙共同的观众只有小周，乙和丁却有小许、小田两人。按共同观看人数排序，候选丁优先。这是特意简化的打分约定，不能据此断言任意相似度公式都会给出相同名次。",
"没有历史记录的新用户难找邻居，没有观看者的新课程也难形成共现。这叫冷启动。此时可以先用问卷选择兴趣或利用课程主题、教师精选获取候选。"
]},
{name:"从点击量到点击率",pages:"",p:[
"方案甲展示 1000 次，获得 100 次点击。方案乙展示 500 次，获得 55 次点击。问谁带来更多点击，答案是甲。问平均每次展示更容易带来点击的是谁，就要除以展示次数。甲是 10%，乙是 11%。",
"从 10% 到 11%，绝对差是 1 个百分点，相对提高是 (11% − 10%) ÷ 10% = 10%。若按发生点击的不同用户数除以看过推荐的不同用户数，又成了用户口径，不能和次数口径混算。",
"比较推荐效果还应控制时间段、用户群和展示位置。重复曝光或样本差异都可能干扰结果，单看两个比率无法证明是哪种算法造成了差异。"
]},
{name:"读图时先看轴和分母",pages:"",p:[
"比较少量类别可用条形图，观察连续时段趋势可用折线图，检查两个数值变量是否共同变化可用散点图。标题和标注至少写明比较对象、指标、单位与时间范围，比例还应标明分母。",
"条形图用长度表达量，基线应从零开始。若用 9% 作起点，10% 与 11% 两个条形的可见长度分别是 1 和 2，看起来翻倍。真实比值是 11 ÷ 10 = 1.1。要看清小差距，可以给条形加数值标注或换成标明刻度的点图。"
],key:"看到差距特别大的图，依次检查起点、刻度间距、单位、分母和样本量。"}
],
tableTitle:"四名学生的观看矩阵，✓ 表示看过",after:3,
table:[["学生","甲","乙","丙","丁"],["小林","✓","✓","—","—"],["小周","✓","✓","✓","—"],["小许","—","✓","—","✓"],["小田","—","✓","—","✓"]],
labTitle:"换一种推荐，再检查图表是否诚实",
labHint:"先比较两种推荐的候选理由，再查看点击率。试一次截断坐标轴，最后恢复零起点，判断哪套方案的点击率更高。",
lab:function(root,done){
 root.innerHTML=`<div class="fa14"><style>.fa14 .lab-actions{margin:10px 0}.fa14 .mat{display:grid;grid-template-columns:1.25fr repeat(4,1fr);gap:4px}.fa14 .mat span{display:grid;place-items:center;background:var(--soft);min-height:34px;font-size:14px;border-radius:4px;color:var(--muted)}.fa14 .mat .focus{color:#07574a;background:#d9f1e9;font-weight:650}.fa14 .mat .peer{color:#714312;background:#ffedcf;font-weight:650}.fa14 .mat .pick{color:white;background:var(--teal);font-weight:bold}.fa14 .lab-note,.fa14 .lab-board{margin:12px 0;font-size:14px}.fa14 .r{display:grid;grid-template-columns:2em 1fr 3.1em;align-items:center;gap:5px;margin:12px 0;font-size:14px}.fa14 .rail{background:#e0e8ee;height:22px;border-radius:3px}.fa14 .rail span{display:block;border-radius:3px;height:100%}.fa14 .ax{margin-left:2.35em;margin-right:3.65em;display:flex;justify-content:space-between;font-size:13px;color:var(--muted)}.fa14 .bad{font-weight:bold;color:var(--amber)}.fa14 .cap{display:flex;gap:7px;justify-content:space-between;flex-wrap:wrap;margin:14px 0 5px;font-size:14px}.fa14 label{display:grid;gap:7px;font-size:14px}.fa14 input{accent-color:var(--teal);width:100%}</style><div class="lab-actions"><button data-method="0">UserCF · 比行</button><button data-method="1">ItemCF · 比列</button></div><div class="mat"></div><div data-why class="lab-note"></div><div class="cap"><b>本周两套展示方案</b><span>甲 · 100 次点击 / 1000 次展示</span></div><label><span>乙 · 55 次点击 / <output>500</output> 次展示</span><input type="range" min="400" max="600" value="500" step="25" aria-label="乙方案的展示次数"></label><div class="lab-actions"><button data-view="0">点击次数</button><button data-view="1">点击率</button><button data-view="2">错误示例 · 从 9% 起</button></div><div class="lab-board"></div><div class="lab-actions"><button data-result="0">甲较高</button><button data-result="1">乙较高</button><button data-result="2">两者相同</button></div><div class="lab-note" data-answer role="status"></div><button data-reset>重新比较</button></div>`;
 const $=s=>root.querySelector(s),all=s=>root.querySelectorAll(s),rng=$('input');let method=0,view=0,compared=false,clipped=false,passed=false;
 function paint(){
  all('[data-method]').forEach((b,j)=>b.setAttribute('aria-pressed',String(method===j)));
  all('[data-view]').forEach((b,j)=>b.setAttribute('aria-pressed',String(view===j)));
  const matrix=[['学生','甲','乙','丙','丁'],['小林','✓','✓','—','—'],['小周','✓','✓','✓','—'],['小许','—','✓','—','✓'],['小田','—','✓','—','✓']];
  $('.mat').innerHTML=matrix.map((r,j)=>r.map((v,k)=>{
   const pick=j===1&&k===(method?4:3),focus=method?k===2:j===1,peer=method?k===4:j===2;
   return `<span class="${pick?'pick':focus?'focus':peer?'peer':''}">${pick?'推荐':v}</span>`
  }).join('')).join('');
  $('[data-why]').textContent=method?'看列。小林最后看了乙，和乙共同观看的有丙 1 人、丁 2 人。按共同观看人数优先推荐丁。':'看行。小林与小周共同看过甲、乙两课，小周还看过丙。排除已看项后，推荐丙。';
  $('output').textContent=rng.value;
  const start=view===2?9:0,end=view?14:110,suffix=view?'%':' 次',v=[view?10:100,view?5500/+rng.value:55];
  $('.lab-board').innerHTML=`<b class="${view===2?'bad':''}">${['点击次数 · 谁带来的点击多？','点击率 · 每次展示的点击比例','误导示例 · 省略了 0 至 9%'][view]}</b>`+v.map((a,j)=>`<div class="r"><b>${j?'乙':'甲'}</b><div class="rail"><span style="width:${100*(a-start)/(end-start)}%;background:${j?'#517db5':'#148373'}"></span></div><b>${+a.toFixed(2)}${suffix}</b></div>`).join('')+`<div class="ax"><span>${start}${suffix}</span><span>${(start+end)/2}${suffix}</span><span>${end}${suffix}</span></div>`;
  $('[data-answer]').textContent=!compared?'先切换到 ItemCF 比较候选。图表中的方案甲、乙仅用于练习读数，不对应上方具体算法。':!clipped?'试一下从 9% 起画条形，数值没改，长度比例却会改变。':view===2?'截断后的条形只剩超出 9% 的部分。请恢复从零开始的点击率图。':view!==1?'请选择点击率模式，再比较。':'现在谁的点击率更高？注意分母是各自的展示次数。'
 }
 all('[data-method]').forEach((b,i)=>b.onclick=()=>{method=i;if(i===1)compared=true;paint()});
 all('[data-view]').forEach((b,i)=>b.onclick=()=>{view=i;if(i===2)clipped=true;paint()});
 all('[data-result]').forEach((b,i)=>b.onclick=()=>{
  if(!compared||!clipped||view!==1){paint();return}
  const n=+rng.value,expected=n===550?2:n>550?0:1;
  $('[data-answer]').textContent=i===expected?'判断正确。甲为 10%，乙为 55 ÷ '+n+' ≈ '+ +(5500/n).toFixed(2)+'%。保持点击次数不变，改变分母也能改变排名。':'用 55 除以乙的展示次数再乘 100%，和甲的 10% 比一比。';
  if(i===expected&&!passed){passed=true;done()}
 });
 rng.oninput=paint;$('[data-reset]').onclick=()=>{method=view=0;compared=clipped=false;rng.value=500;paint()};paint()
},
tasks:[
{ask:"推荐一本书时，编辑精选、畅销榜、题材相似和相似读者喜欢各对应哪种方法？新用户能先用哪些？",hint:"先区分依据来自人、总体统计、内容还是群体交互。",solution:["编辑精选属于专家推荐，畅销榜属于统计推荐。","按题材匹配属于内容推荐，相似读者的喜好属于 UserCF。","新用户缺少历史，可以先看精选和榜单，或主动选择兴趣主题。"],rubric:["专家与统计","内容与协同过滤","冷启动处理"],source:"自编拓展练习"},
{ask:"按本章观看表，给小林选择最近邻，再从乙课出发按共现人数选另一课。推导两种结果。",hint:"前者数共同课程，后者数共同观众，均排除已看项目。",solution:["小周和小林共同看过两门课，另两人各重合一门。","取小周为最近邻，排除甲和乙，UserCF 推荐丙。","乙与丙共同观众 1 人，乙与丁共同观众 2 人。按此规则 ItemCF 推荐丁。"],rubric:["相似用户判断","过滤已看与 UserCF 结果","物品共现与 ItemCF 结果"],source:"自编拓展练习"},
{ask:"甲 1000 次展示有 100 次点击，乙 500 次展示有 55 次点击。有人把条形图起点改为 9% 并说乙是甲的两倍。请纠正。",hint:"先算实际比例，再算条形露出的部分。",solution:["点击率分别为 10% 与 11%，乙高 1 个百分点，相对高 10%。","从 9% 起只显示 1 和 2 个百分点的条长，放大了视觉差距。","改用零起点条形图，标出比率及展示次数。还需比较时间段、用户群等条件，才能评估方法效果。"],rubric:["正确分母和数值","解释视觉误导","改图方法与比较条件"],source:"自拟 · 对应课程说明第 3、5、8 页"}
],
recap:["比较相似用户看行，比较相似物品看列，两者都可利用交互。","看总点击量和看点击率可能得到不同排名，比率必须说清分母。","条形图从零开始，绝对差用百分点表达，相对变化需再除以基准值。"],
terms:[["交互","可观察的用户行为，例如点击、观看或评分。"],["协同过滤","利用多名用户与物品的交互关系预测偏好。"],["共现","两项在同一用户或记录里一同出现。"],["冷启动","新用户或新物品缺少历史行为，难以直接计算偏好。"],["点击率","在规定口径和时段内，点击次数与展示次数之比。"],["百分点","两个百分数相减时表示绝对差的单位。"]],
links:[["Google · 协同过滤入门","https://developers.google.com/machine-learning/recommendation/collaborative/basics"],["Google · 基于内容的过滤","https://developers.google.com/machine-learning/recommendation/content-based/basics"],["英国国家统计局 · 坐标轴与网格线","https://service-manual.ons.gov.uk/data-visualisation/guidance/axes-and-gridlines"]]
};
;return C;})(),(()=>{
const C = {
  "title": "电商大数据分析开发实例",
  "lead": "一家店准备为双十一投放优惠券。把所有品牌发给每个用户，可能漏掉的很少，却会浪费预算。怎样用四个月的行为记录推测下月需求，还能拿实际成交结果检验推荐得好不好？",
  "sections": [
    {
      "name": "从促销现象提出可验证的问题",
      "pages": "2–8",
      "p": [
        "看到大促期间成交额升高，能否断定商家赚得更多？还要考虑折扣、广告和渠道投入。电商的优势在于能记录访问时间、浏览路径和购买历史，可以把“用户喜欢什么”转成一项可以用数据检验的任务。",
        "本例给出四个月的历史行为，预测随后一个月每个用户会购买哪些品牌。预测对象是一个个“用户、品牌”组合。同一用户买某品牌的两件商品，计作一个命中的品牌。两位用户买同一品牌，则是两个不同的组合。",
        "把任务与课程开头的分析类型对照。统计上月购买人数属于描述，追问为什么下降属于诊断，判断谁下月会买属于预测，结合预算决定优惠券发给谁属于规范性分析。"
      ],
      "key": "先交代观察期、预测期和预测单位，避免把购买次数误当成品牌数。"
    },
    {
      "name": "把原始记录变成两张清单",
      "pages": "8、12、15",
      "p": [
        "课件的样例约有千名用户、几千个品牌和十万余条记录。每行保留用户编号、日期、行为代码和品牌编号。例如 `U1,04-28,2,A` 表示 U1 在 4 月 28 日将品牌 A 的商品加入购物车。行为代码只是类别编号，大小没有强弱含义。",
        "可用 Java 的 CSV 读写工具解析字段，核对日期和行为代码，再以 `(用户, 品牌)` 为键，按时间保存该组合发生的行为。连续点击可能代表兴趣，只在确认是重复上报时清除。",
        "生成推荐后，换成以用户为键，把选中的品牌合并去重。按课件要求，每行先写一个用户编号，接一个制表符，再写用逗号隔开的品牌列表。等下月结束，从真实购买记录中按相同口径得到另一张清单。"
      ],
      "key": "原始日志保留有意义的多次行为，评分前才把同一用户的品牌列表去重。"
    },
    {
      "name": "用两个分母区分精确率与召回率",
      "pages": "9–11",
      "p": [
        "对每位用户，把预测品牌集合和实际购买集合求交集。再把各用户的命中数相加，记为 H。全体预测组合总数记为 P，真实购买组合总数记为 T。这里先加总数量，最后做除法。",
        "课件所称“准确率”对应 Precision，即精确率 H/P，问发出的推荐中有多少命中。召回率 Recall 是 H/T，问实际成交中有多少被找到了。未收到推荐却实际购买的用户也要计入 T。",
        "例如 U1 预测甲、乙，实际买乙、丙。U2 预测甲，实际买甲。U3 没被推荐，实际买丁。于是 H=2，P=3，T=4。精确率约 66.7%，召回率 50%。",
        "F1 是两率的调和平均。把 H/P 和 H/T 代进“二倍乘积除以两者之和”，约去公因子得到 `F1 = 2H / (P + T)`。例中是 4/7，约 57.1%。只要 P 和 T 不同时为零，这个计数公式可直接使用。"
      ],
      "key": "分母是组合总数，不能直接用用户人数。没有任何预测时精确率分母为零，应说明评估约定。"
    },
    {
      "name": "离线评估和多模型合并",
      "pages": "13–15",
      "p": [
        "拿已经过去的一段时间做演练。若有五个月的完整记录，前四个月生成预测，第五月只用作检验。若只有四个月，可先用前三个月预测第四个月，说明历史窗口缩短的限制。不能把检验月的购买记录混进预测特征。",
        "课件也提到用一份召回较高的结果当参考文件。它可作相对比较，但本身可能含错漏。只在这份文件上得分较高，还不能证明下月真实销量会增加。",
        "三套模型为同一用户给出 `{甲,乙}`、`{乙,丙}`、`{乙,丙,丁}`。按课件先两两求交集，再把交集合并，得到 `{乙,丙}`。这是保留至少被两套模型选中的品牌。组合能否改进 F1 要重新评估。"
      ]
    },
    {
      "name": "从购买规则到时间加权",
      "pages": "16–18、20",
      "p": [
        "第一类规则把买过的品牌再次推荐，适合考虑复购。第二类关注前三个月买过、第四个月还点击的品牌。若题目特别写“只有点击”，还要排除第四个月出现其他行为的组合。",
        "第三类关注最近 K 天。例如观察期截至 4 月 30 日，最后三天含 28、29、30 日。第四类关心连续操作达到阈值。要按用户依时间排序，先约定其他品牌是否会打断连续，以及同日记录顺序能否确定。",
        "第五类按时间加权。借用课件偏好分值，另设练习规则，近期系数为 1，较早系数为 0.5。一次较早购买加一次近期收藏，得分为 `5 × 0.5 + 2 × 1 = 4.5`。若要求严格大于 W，W 为 4 时推荐，W 为 4.5 时不推荐。"
      ],
      "key": "动作的基础分与时间系数分开算，逐条相乘，再按用户和品牌求和。"
    },
    {
      "name": "从行为记录推断相似程度",
      "pages": "19–22",
      "p": [
        "直接打星属于显式反馈，点击、购买等留下的是隐式线索。把行为折算成分数，就能给每位用户排出一行品牌偏好。比较两个人时，必须先把品牌顺序对齐，并解释未观察到的记录怎样处理。",
        "只看两个共同有记录的品牌，甲的分数为 (5, 3)，乙为 (2, 3)，丙为 (3, 2)。甲与乙的欧氏距离是 √(3² + 0²) = 3，甲与丙为 √(2² + 1²) = √5，所以按欧氏距离丙更近。",
        "曼哈顿距离把绝对差相加，两组都是 3。闵可夫斯基距离把各维绝对差的 p 次方相加，再开 p 次方，p 取 1 或 2 就得到上述两种。可选最近 K 位，或只选相似度超过门槛的人。"
      ],
      "key": "距离越小通常越近，相似度越高通常越近。若要按相似度加权，可举例用 1/(1+距离)。"
    },
    {
      "name": "沿行找人，沿列找品牌",
      "pages": "13、19、23–25",
      "p": [
        "UserCF 比较用户行。课件左图中，用户 A 喜欢物品 A、C，用户 C 还喜欢 D。若这两人是邻居，就能用 C 的偏好把 D 推荐给 A。多个邻居时可按相似度加权汇总，再排序。",
        "ItemCF 比较品牌列。课件右图中，喜欢物品 C 的人也喜欢 A，若 A 与 C 的列向量相似，就可把 C 推荐给只表现出对 A 感兴趣的用户。它利用群体行为，和直接比较商品文字、图片的内容推荐有区别。",
        "稀疏记录导致共同评价很少，新品牌还可能没有任何行为。可补充热门榜、编辑推荐或内容匹配。课件还列出 K-means 分群、逻辑回归和随机森林等方法。分群可以帮助划分用户，预测购买还要进一步得到每个用户与品牌的候选结果。"
      ],
      "key": "先说明是在比较用户还是比较品牌，再指出用谁的已知偏好补足哪个未知位置。"
    }
  ],
  "tableTitle": "行为类型和评分是两回事",
  "after": 2,
  "table": [
    [
      "行为代码",
      "日志含义",
      "课件举例的偏好分值"
    ],
    [
      "0",
      "点击",
      "0.3"
    ],
    [
      "1",
      "购买",
      "5"
    ],
    [
      "2",
      "加入购物车",
      "3"
    ],
    [
      "3",
      "收藏",
      "2"
    ]
  ],
  "labTitle": "把推荐阈值调到哪里",
  "labHint": "调低或调高 W，观察哪些用户与品牌组合进入预测清单。试着让 F1 达到最高，然后核对推导。",
  "tasks": [
    {
      "ask": "简答。如何从行为 CSV 生成课件要求的预测文件和离线评估结果？为什么要把月份分开？",
      "hint": "从用户与品牌组合切换到按用户输出，再和真实清单对齐。",
      "solution": [
        "解析用户、日期、动作类型和品牌。按时间划出观察期与检验期，只用观察期构建用户品牌记录。",
        "套用规则或协同过滤生成候选。对每个用户的品牌去重，每行写用户编号、制表符和逗号分隔的品牌列表。",
        "按检验期真实购买品牌求交集，汇总命中数、预测数、真实数，计算精确率、召回率和 F1。分开月份可防止提前看见要预测的结果。"
      ],
      "rubric": [
        "字段及时间边界清晰",
        "按用户去重并给出输出格式",
        "说明评估口径和防止信息泄漏"
      ],
      "source": "改编自参考课件第 8–15 页"
    },
    {
      "ask": "计算。甲预测 A、B、C，实际买 A、C。乙预测 B，实际买 A、B。丙未收到推荐，实际买 D。求精确率、召回率与 F1。",
      "hint": "分别列出每人的命中数、预测数、实际数，再按列求和。",
      "solution": [
        "甲命中 2 个，乙命中 1 个，丙命中 0 个。H=3，P=3+1=4，T=2+2+1=5。",
        "精确率为 3/4 = 75%，召回率为 3/5 = 60%。丙漏掉的 D 必须计入真实购买总数。",
        "F1 = 2×3/(4+5) = 2/3，约 66.7%。两率的算术平均值 67.5% 不适用。"
      ],
      "rubric": [
        "三个总数正确",
        "两个分母正确",
        "F1 公式和数值正确"
      ],
      "source": "自拟，依据参考课件第 9–11 页公式"
    },
    {
      "ask": "应用。某用户近期加购 A、点击 A，早期买过 B，近期收藏 C。早期系数 0.5，近期系数 1，严格超过 2.5 分才推荐。写出结果。若新品牌 D 无任何交互，如何补足？",
      "hint": "使用本章行为分值，留意阈值是否包含等号。",
      "solution": [
        "A 得 3+0.3=3.3，B 得 5×0.5=2.5，C 得 2×1=2。",
        "只有 A 严格超过 2.5。B 恰在边界，不能选入。",
        "D 没有可比较的交互列，单靠协同过滤难以判断。可按品类与描述做内容匹配，或引入编辑推荐，再在后续真实记录中评估效果。"
      ],
      "rubric": [
        "按品牌逐项计分",
        "说明 B 处在边界",
        "指出冷启动原因及补救方法"
      ],
      "source": "改编自参考课件第 18–20 页，时间系数与阈值为练习设定"
    }
  ],
  "recap": [
    "用过去的行为预测未来的用户与品牌组合，检验月份必须留在预测之外。",
    "精确率看推荐中命中多少，召回率看真实成交找回多少，F1 用调和平均。",
    "规则可以按动作和时间打分，协同过滤通过相似用户或相似物品推断偏好。"
  ],
  "terms": [
    [
      "观察期",
      "构造预测特征时允许使用的历史时间段。"
    ],
    [
      "隐式反馈",
      "用户没有直接评分，但行为反映了部分兴趣。"
    ],
    [
      "命中",
      "某用户被推荐的品牌恰好也在该用户的真实购买清单中。"
    ],
    [
      "阈值",
      "决定一个候选能否被选入的数值界线。"
    ],
    [
      "邻居",
      "按相似条件选出的其他用户或物品。"
    ],
    [
      "稀疏性",
      "用户与物品的组合很多，有实际记录的组合很少。"
    ],
    [
      "冷启动",
      "新用户或新物品缺乏历史行为，难靠协同数据进行推荐。"
    ]
  ],
  "links": [
    [
      "scikit-learn · F1 的定义与汇总方式",
      "https://scikit-learn.org/stable/modules/generated/sklearn.metrics.f1_score.html"
    ],
    [
      "Google · 协同过滤基础",
      "https://developers.google.com/machine-learning/recommendation/collaborative/basics"
    ],
    [
      "scikit-learn · 最近邻方法",
      "https://scikit-learn.org/stable/modules/neighbors.html"
    ]
  ],
  lab: function(root,done){
 root.innerHTML=`<style>.fe15{background:#fff;display:grid;gap:12px;font-size:14px;color:var(--ink);line-height:1.65}.fe15 .ehead,.fe15 .erow{display:grid;grid-template-columns:64px minmax(45px,1fr) 44px 53px;gap:5px;align-items:center;font-size:13px}.fe15 .erow{padding:5px 0;border-bottom:1px solid var(--line)}.fe15 .erow strong{text-align:center}.fe15 .ebar{position:relative;height:22px;background:#eef3f5;border-radius:3px;margin-right:6px}.fe15 .ebar i{display:block;border-radius:3px;height:100%}.fe15 .ebar span{position:absolute;left:4px;top:0;font-weight:600;line-height:22px}.fe15 .ebar u{position:absolute;top:-2px;bottom:-2px;width:0;border-left:2px dashed #364b54}.fe15 .eh{display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:8px}.fe15 .echart{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,132px),1fr));gap:8px}.fe15 .echart div{border:1px solid var(--line);border-radius:8px;padding:8px 10px;background:white}.fe15 .echart b{font-size:18px;color:var(--teal);display:block}.fe15 input[type=range]{accent-color:var(--teal);width:100%;min-width:0;box-sizing:border-box}.fe15 small{font-size:13px;color:var(--muted)}.fe15 button{white-space:normal}</style>
 <div class="fe15"><div><label class="eh"><b>得分严格大于 W 才推荐</b><b class="ew"></b></label><input class="eslider" aria-label="推荐阈值 W" type="range" min="0" max="5" value="3.5" step="0.5"><div class="lab-actions"><button type="button" class="eminus">降低 0.5</button><button type="button" class="eplus">提高 0.5</button><button type="button" class="ereset">重置</button></div></div>
 <div class="elists"></div><small>虚线是阈值。每行是一对用户和品牌，条形长度为历史行为得分，购买列是下月真实结果。练习只考查这八对。</small>
 <div class="lab-board"><div class="etotals"></div><div class="echart"></div></div><div class="lab-actions"><button type="button" class="primary echeck">检验这个阈值</button><button type="button" class="ecompare">查看全部候选</button></div><div class="lab-note" role="status" aria-live="polite"></div><div class="eall" hidden></div></div>`;
 const $=s=>root.querySelector('.fe15 '+s);
 const rows=[['甲 · A',5,true],['甲 · B',4.2,true],['乙 · A',3.3,false],['乙 · C',3,true],['丙 · B',2.5,false],['甲 · C',2,false],['乙 · D',1.5,true],['丙 · A',0.3,false]];
 const T=rows.filter(a=>a[2]).length,percent=x=>(x*100).toFixed(1)+'%';
 function stat(w){const list=rows.filter(a=>a[1]>w),p=list.length,h=list.filter(a=>a[2]).length;return {w,p,h,f:2*h/(p+T)}}
 const results=Array.from({length:11},(_,j)=>stat(j/2)),best=Math.max(...results.map(r=>r.f));
 function show(){
   const {w,p,h,f}=stat(+$('.eslider').value);$('.ew').textContent='W = '+w.toFixed(1);
   $('.eminus').disabled=w===0;$('.eplus').disabled=w===5;
   $('.elists').innerHTML='<div class="ehead"><b>组合</b><b>历史得分</b><b>购买</b><b>结果</b></div>'+rows.map(([id,v,b])=>{
     const yes=v>w,label=yes?(b?'命中':'多推'):(b?'漏掉':'未推'),c=yes?(b?'var(--teal)':'var(--amber)'):(b?'var(--amber)':'var(--muted)');
     return `<div class="erow"><span>${id}</span><div class="ebar"><i style="width:${20*v}%;background:${yes?'#a8e2d3':'#d5dfe5'}"></i><u style="left:${20*w}%"></u><span>${v.toFixed(1)}</span></div><span>${b?'有':'无'}</span><strong style="color:${c}">${label}</strong></div>`;
   }).join('');
   $('.etotals').textContent=`命中 ${h} 对　预测 ${p} 对　实际 ${T} 对`;
   $('.echart').innerHTML=`<div>精确率<b>${p?percent(h/p):'未定义'}</b>${h} ÷ ${p}</div><div>召回率<b>${percent(h/T)}</b>${h} ÷ ${T}</div><div>F1<b>${percent(f)}</b>${2*h} ÷ ${p+T}</div>`;
   $('.lab-note').textContent=p?`多推 ${p-h} 对，漏掉 ${T-h} 对。把阈值挪到某条记录的得分上，注意等于阈值的品牌不会被选中。`:'没有发出推荐，精确率的分母为零。计数公式仍可得到 F1 = 0。';
   $('.eall').innerHTML=results.map(r=>`<div style="display:grid;grid-template-columns:59px 1fr 55px;gap:6px;align-items:center;font-size:13px;${w===r.w?'font-weight:700;color:var(--teal)':''}"><span>W ${r.w.toFixed(1)}${r.w===w?' ✓':''}</span><div style="background:var(--soft)"><div style="height:10px;width:${100*r.f}%;background:${r.f===best?'var(--teal)':'#91afc4'}"></div></div><span>${percent(r.f)}</span></div>`).join('');
 }
 const adjust=d=>{$('.eslider').value=+$('.eslider').value+d;show()};
 $('.eslider').oninput=show;$('.eminus').onclick=()=>adjust(-.5);$('.eplus').onclick=()=>adjust(.5);
 $('.ecompare').onclick=()=>{$('.eall').hidden=!$('.eall').hidden;$('.ecompare').textContent=$('.eall').hidden?'查看全部候选':'收起候选对照'};
 $('.ereset').onclick=()=>{$('.eslider').value=3.5;$('.eall').hidden=true;$('.ecompare').textContent='查看全部候选';show()};
 $('.echeck').onclick=()=>{
   const {w,p,h,f}=stat(+$('.eslider').value);
   if(f===best){$('.lab-note').textContent=`找到了。在 11 个候选阈值中，W = ${w.toFixed(1)} 时命中 ${h} 对，预测 ${p} 对，实际 ${T} 对，F1 = ${2*h}/${p+T} = ${percent(f)}。本例在已知结果上演示如何选阈值，实做还需要另一个未参与调参的月份作最终检验。`;done()}
   else $('.lab-note').textContent=w>2.5?'仍漏掉了得分为 3 的乙与 C。试着降低阈值，再看看有没有增加新的命中。':'较低的阈值使部分没买的品牌也被选中。试着缩短清单，观察减少了多少多推和多少命中。';
 };
 show()
}
};

;return C;})()];
C[3].sections[0].p.push("三类需求要慎选 HDFS。低延迟随机查询会受定位开销影响。海量小文件虽不占满末块，依然占用大量 NN 元数据内存，频繁打开也很慢。同一文件同时只能有一个写者，适合一次写入、多次读取及有限追加，不适合在任意位置改写。");
C[3].sections[7].p.push("参考课件第 43 页的存在性检查可以写成 `fs.exists(new Path(path))`。第 65 页开始的合并例子还要考虑重复运行的情况。如果输入目录里已存在上轮的 merge.txt，过滤 .abc 时仍会选中它。因此实际练习建议把输出另放一个目录。");
C[8].links.push(["Apache Tez · 任务执行图","https://tez.apache.org/"],["Apache Impala · 交互式查询","https://impala.apache.org/"]);
C[8].sections[7].p.push("第 36 页把两类降低查询延迟的办法放在一起。Hive 使用 Tez 时，可以把计算组织成一个有向无环图，减少多个小作业之间反复落盘的代价。Impala、Dremel、Drill 则是专门的分布式查询引擎，直接执行分布式查询计划。答题时分别写清谁在优化执行图、谁在提供交互式查询。课件沿用早期框架对比，Tez 本身是独立的执行引擎。");
C[4].sections[5].p.push("按参考课件第 26、30 页记实现的三个组成部分，即客户端库、一个活动 Master 和多个 RegionServer。ZooKeeper 承担协调工作。旧版 Region 标识可按表名、起始行键、RegionID 理解，.META. 表把 Region 标识对应到服务它的服务器。");
C[5].sections[5].p.push("参考课件第 37 页提到的不一致窗口，就是一次更新完成到其他副本都能读到新值之间的一段时间。网络延迟、系统负载、副本数和同步方式都会影响它。");
C[7].sections[0].p.push("回答参考课件第 6 页的 MPI 比较题时，从四点展开。MPI 是消息传递接口，适合需要进程间频繁通信的紧耦合计算，不强制共享内存。MapReduce 以任务拆分和框架重试处理故障，面向普通机器组成的大集群，程序员主要定义映射和归约，适合可拆分的大批量数据。MPI 可细致控制进程通信，通常也需要更细致地设计并行和恢复方案。");
C[7].sections[3].p.push("第 19、24 页要会分清三种数量。Map 数由输入分片数决定，Reduce 数单独配置。课件提到略少于可用 Reduce 槽位的旧版经验。常规文件输出下，R 个 Reduce 通常写 R 份结果。传给每个 Reduce 的键在分区内有序，无法推出所有结果文件全局有序。");

C[10].sections[5].p.push("具体看第 42 页的图，全图分三个 Stage。在 Stage 2 内，分区 7 经 map 得到分区 9，接着就能由 union 得到分区 13。它无需等待分区 8 的 map 完成。窄依赖能形成这样的流水线。");
