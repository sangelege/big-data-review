const vTraces=[
 ["纸票一张","手工录入","支付流水","图文评论","温度序列","多源数据"],
 ["持续拍摄","Volume","Velocity","Variety","两次剐蹭","Value"],
 ["奶茶一杯","行与列","JSON 键","配料列表","图像像素","识别特征"],
 ["排队记录","昨天 60 人","哪里慢","明天几人","增开几窗","对比等待"],
 ["冰饮↑ 伞↑","促销有效？","共同因素","同天气比较","随机分配","再谈因果"],
 ["同单两条","字段合法","相同单号","保留一笔","按天求和","对照流水"],
 ["上月日志","月末批量","逐条预警","反复训练","好友连边","按需搭配"],
 ["35 ℃","接入网关","传输读数","弹性资源","比较阈值","宿舍提醒"],
 ["100 份","各领一组","同时处理","最慢一组","单人签字","并行＋串行"],
 ["网页集","数据片","分散保存","词到文档","匹配文档","返回结果"],
 ["搜索词","分块保存","YARN","词 → 1","同词相加","写回文件"],
 ["3 × 40 GB","三台节点","移动程序","就近读取","付网络代价","几 KB 结果"],
 ["MRv1","JobTracker","TaskTracker","RM / NM","AM","Container"],
 ["一台机器","多个 JVM","本地或远程","独立进程","一台 DN","无异机容灾"],
 ["列目录","file / hdfs","默认 FS","两棵目录树","名称目录","数据目录"],
 ["检查环境","核对路径","仅限新建","启动服务","进程＋读写","沿用元数据"],
 ["1 TB","3 TB","3.9 TB","每台 4 TB","向上取整","累积再除"],
 ["检查版本","核对 FS","查目录","写入成功","等分配","检查日志"],
 ["130 MiB","剩下 66","剩下 2","尾块 2","每块三份","共 390 MiB"],
 ["/log/d1","文件条目","B7 → B3","B7 有两处","D1 或 D3","按序读取"],
 ["FsImage","Edits","最新目录","DN 上线","重建位置","合并快照"],
 ["客户端","机架 A","跨到 B","回到 A","仅 B1 可读","恢复冗余"],
 ["偏移 60","两块位置","先读 4 MiB","还差 8 MiB","备选副本","共读 12 MiB"],
 ["建文件","取得地址","收到包","转发包","末端处理","逆序确认"],
 ["note.txt","mkdir","put","ls","cat","get"],
 ["4 项","跳过 .abc","去掉 logs","a 再 c","流只开一次","依次追加"],
 ["11 个字节","n = 8","写前八位","n = 3","写前三位","n = −1"],
 ["全天订单","扫描各行","038","目标区间","取出一行","比对金额"],
 ["o38","info","price","金额字节","无优惠券","按列获取"],
 ["o38","info","price","18→16→15","限制时间","选择版本"],
 ["按窗口查","窗口号","日期前缀","字节顺序","写入集中","分散与扫描"],
 ["00 至 99","00 至 29","30 至 69","含起点","不含终点","70 进右区"],
 ["空缓存","ZooKeeper","旧版 ROOT","旧版 META","业务 Region","下次直达"],
 ["128 MiB","1 KiB","2¹⁷","一层展开","再乘 2¹⁷","2³⁴ 个分区"],
 ["orders","写一格","取一行","含开始键","不含结束键","遍历区间"],
 ["改价格","预写日志","MemStore","HFile","合并文件","合并各层"],
 ["可靠支付","灵活配料","查询模式","数据规模","事务边界","分别评估"],
 ["80 ＋ 20","65 ＋ 20","65 ＋ 35","总额 100","两步生效","检查提交点"],
 ["订单号","按键查询","嵌套结构","按族组织","好友相连","沿边找人"],
 ["甲乙均 1","通信中断","甲剩 0","乙看到 1","旧值或拒绝","C 与 A"],
 ["网络模型","不计分区","保一致性","保可用性","读写策略","注明前提"],
 ["成功收款","推送积分","暂未显示","状态可变","防止重记","最终一致"],
 ["山顶头像","自己看见","不会倒退","建立因果","设备变化","副本追平"],
 ["A B C D E","ABC 新","DE 旧","DE 可避开","必遇新值","R＋W＞N"],
 ["菜单文档","配料数组","一处更新","跨记录约束","分布式事务","核对能力"],
 ["云主机","运行环境","数据库软件","托管实例","表与权限","业务逻辑"],
 ["菜品照片","对象存储","支付记录","关系事务","大范围扫描","低频历史"],
 ["金额查询","LVS","Proxy","选择实例","执行 SQL","返回金额"],
 ["备份请求","Controller","目标机器","传递指令","Agent","更新结果"],
 ["并发连接","分发连接","RabbitMQ","ZooKeeper","Mnesia","各司其职"],
 ["甲接收","乙追赶","疑似掉线","阻止旧写","乙接管","核对差异"],
 ["三家食堂","划分数据","按键分流","冗余保存","控制开销","比较负载"],
 ["EC2","EBS","S3","关系数据库","仓库查询","责任边界"],
 ["表与容量","记录起点","两小时搬运","追赶变更","数量与金额","转移流量"],
 ["五家食堂","各读本店","菜品与份数","同菜汇合","逐项求和","写入结果"],
 ["时间店菜量","按店统计","按菜统计","数量作值","同键一组","总量守恒"],
 ["提交作业","全局调度","节点执行","四个 Map","报告状态","补一次尝试"],
 ["输入路径","9 个块","生成切片","4 个 Split","键值记录","4 个 Map"],
 ["红 蓝 绿","0 1 0","收集记录","80 MiB","区内排键","写本地盘"],
 ["a c","a b","a a b c","a 有两个 1","遍历求和","a2 b1 c1"],
 ["茶饭茶 饭面茶","六个 1","同词相加","收齐各词","茶3 饭2 面1","总数 6"],
 ["R 与 S","连接列 B","R 或 S","同一用户","组合标签","A B C"],
 ["2 4 6 与 20","金额与 1","保留笔数","12/3 与 20/1","32 与 4","均值 8"],
 ["名称服务","块服务","提交应用","等待容器","处理分区","检查瓶颈"],
 ["目录快照","最新操作","合并镜像","持续追赶","旧主停写","备用转正"],
 ["同一组 DN","订单目录","独立块池","课程目录","独立块池","组合视图"],
 ["4 M ＋ 4 R","4 R 空闲","统一调度","GiB","vcores","满足两者"],
 ["提交","全局分配","启动 AM","应用协调","申请容器","启动进程"],
 ["A 先到","B 等待","队列保障","暂时借用","分配份额","归还资源"],
 ["每张收据","食堂＋菜","销量合计","按食堂分","销量降序","各取三名"],
 ["按用途分","核账资源","批量训练","即时返回","观察争用","记录延时"],
 ["ID","ACCEPTED","RUNNING","定位容器","看尝试号","查最终状态"],
 ["收款确认","一笔 o38","一年订单","批量读取","汇总趋势","区分负荷"],
 ["15 元","原始事件","去重订单","窗口合计","展示指标","核对金额"],
 ["SELECT","orders","Metastore","文件目录","解码规则","行与列"],
 ["按天存","30 个目录","限定一天","保留 1 个","所需字段","汇总当天"],
 ["15 元","8 元与 7 元","一菜一行","窗口菜名","明细金额","8＋7＝15"],
 ["100 行","120 行","140 行","重复 20","重建 120","仍为 120"],
 ["接收查询","表的位置","分发片段","各机取数","聚合交换","汇总结果"],
 ["夜间作业","预制日报","临时提问","看扫描量","比较延时","按需选择"],
 ["102 行","剔除 1 行","剩 100 行","变成 105","查重复匹配","复核再发"],
 ["反复读取","构造数据","第一次算","保留分区","命中复用","释放占用"],
 ["输入行","flatMap","map","词与 1","reduceByKey","触发执行"],
 ["应用程序","拆解作业","取得资源","执行进程","处理分区","回报进度"],
 ["Application","Action","Job","Stage","Partition","Task"],
 ["原始金额","分转元","保留有效","血缘可追","D2 离线","恢复缺片"],
 ["输入 RDD","计划 map","计划 filter","cache","开始求值","检查命中"],
 ["结果分区 13","9 → 13","7 → 9","8 → 10","追踪交换","两上游＋一末端"],
 ["四个分区","切词","词与 1","局部聚合","两个分区","共六个 Task"],
 ["应用包","spark-submit","部署模式","Jobs","Stages","Tasks"],
 ["一笔付款","进入系统","增量统计","界定范围","十秒一帧","每日结算"],
 ["120 / 秒","排队等候","100 / 秒","每秒多 20","低于 100","消化积压"],
 ["支付成功","写消息","按主题","Broker","独立进度","积分与库存"],
 ["订单主题","分区 0","分区 1","各有编号 7","下一位置","从提交点读"],
 ["订单消息","接入源","Tuple","检查字段","按店累计","输出汇总"],
 ["逻辑图","集群协调","节点管理","工作进程","执行线程","逻辑任务"],
 ["A 的两笔","可能拆开","按 A 同路","发给全部","汇向一处","按状态选"],
 ["收到 o38","加 15 分","没有 ACK","等待超时","又到 o38","只加一次"],
 ["到达速率","解析能力","算子吞吐","落库上限","反向压力","限制入口"],
 ["有界","无界","拆字段","keyBy","按键累加","持续或最终"],
 ["A 为 15","B 为 6","选中 A","取出 15","15 ＋ 7","A 为 22"],
 ["5　10　6","甲和乙","15 与 6","茶和饭","11 与 10","均为 21"],
 ["12:04","网络传输","延迟两分","12:06","[00,05)","按事件统计"],
 ["三分钟","每分钟开","[02,05)","[03,06)","[04,07)","影响三窗"],
 ["8","减 2","进度 6","已触发","允许补算","清理点 8"],
 ["累计 15","保存位置","变成 22","程序故障","回到 15","再得 22"],
 ["编写算子","构建图","JobManager","TaskManager","并行执行","按键保存"],
 ["支付流","两个实例","重分区","同键同路","局部繁忙","查键分布"],
 ["食堂路口宿舍","S A B T","连边","单向可达","道路分钟","总和最小"],
 ["四个点","出边列表","A 和 T","四行四列","B → A","比较疏密"],
 ["一位学生","直接好友","好友的好友","局部遍历","全校排名","反复更新"],
 ["上轮信件","计算候选","更新距离","发给邻居","等待本轮","下轮取信"],
 ["S 为 0","S → A","S → B","1 ＋ 2","4 ＋ 1","3 ＋ 1"],
 ["已知距离","邻居来信","取最小值","有改进吗","发新候选","检查在途"],
 ["距离问题","路径和","取最小","影响力","沿出边分","聚合贡献"],
 ["节点集合甲","节点集合乙","进程内传递","网络传输","按目标合并","检查负载"],
 ["算完第 10 轮","一致快照","11 至 13","14 中断","回到 10","从 11 重算"],
 ["改善菜单","目标群体","记录点击","定义曝光","统一周期","安排试验"],
 ["全校热榜","菜品特征","同学喜好","时间地点","留出新菜","观察选择"],
 ["每人一行","每菜一列","购买填 1","UserCF","ItemCF","过滤排序"],
 ["饭 茶","饭 茶 汤","交集 2","并集 3","2 ÷ 3","比较 0.2"],
 ["饭与茶","两位同学","饭茶汤面","留下汤面","汤 2 面 1","首选汤"],
 ["100 与 400","10 与 20","10%","5%","合计 6%","甲比例高"],
 ["时间与路径","拆出字段","有效下单","明细去重","每小时人数","画时间趋势"],
 ["98 和 100","起点 97","1 比 3","起点 0","98 比 100","差 2 份"],
 ["读者任务","折线趋势","柱长比较","散点关系","区间频数","单位与来源"],
 ["历史行为","四个月","划定边界","用户与品牌","下月购买","核对配对"],
 ["5 条记录","分清动作","3 次购买","甲茶与乙茶","甲茶算一次","2 对"],
 ["预测 4","实际 3","命中 2","多报 2","漏报 1","2 ÷ 4"],
 ["2 对","3 对","2 / 3","2 / 4","4 / 7","约 57.1%"],
 ["茶与饭","茶与面","交集 1","茶饭面","只留茶","核对茶面"],
 ["历史行为","买过的品牌","能否再买","最近 K 天","保留近期","对照下月"],
 ["点击与收藏","1 与 3","旧 1 新 2","共 9 分","9 不大于 9","9 大于 8"],
 ["两人两维","甲乙坐标","差 3 和 4","距离 7","距离 5","近者优先"],
 ["甲乙丙","选乙","留下汤","汤 2 面 1","只猜甲汤","F1 为 2/3"]
];
const vFormulas=["a*b","24*a*b","a*b","U(a/b)","a-b","a*b","a*b","M(0,a-b)*10","20+U(a/b)","U(a/b)","U(a/b)","a*b","D(a/b)","m(a,b)","a*b","a*b","U(a*b*39/40)","a*D(8/b)","3*U(a/b)","a*U(b/64)","a+b-1","M(0,a-b)","M(0,a+b-64)","M(0,a-b)","2*a*b","a*b","U(a/b)*b-a","a*b","a*b","m(a,b)","a*b","U((a+1)/b)","4*a+b","D(a*1024/b)**2","M(0,b-a)","a%b","U(a/3)+b","a>=b?a-b:a","a*b","M(0,a-b)","M(0,D(a/2)+1-M(0,a-b))","a*b","M(0,b-a)","M(0,a+b-5)","m(a,b)","U(a/b)","7*a*b","U(a/b)","a*b","60*M(0,a-b)","a+b","a*b","a*b*30","U(a/b)","a*b","a*b","a+b","U(a/b)","U(a*b/100)","a*b","a*(b-1)","a*b","L((a*b+20)*100/(b+1))","a+U(b/2)","U(a/b)","a*b","m(D(a/3),D(b/2))","D(M(0,a-4)/b)","U(a/b)","a*m(b,3)","D(a*b/100)","a+b","a*b","a*(b-1)","a*b","50*M(0,a-b)","a*(b-1)","a+2*b","a*b","a*(b-1)","a*(b-1)","a*(b-1)","a*b","a*D(b/2)","U(a/b)","a*b","a*b","2*a+b","a+b","M(a,b)+3","a*b","U(a/b)","a*b","M(0,a-b)","2*M(0,a-b)","a*b","a*b","a*b","m(150,200,a,b)","a*b","a*b","a*(b-1)","D(a/b)*b","U(a/b)","a-b","a+b","a*b","m(a,b)","a+b+1","a*a*b","a*b","a*b","m(a+1,b+2,8)","a*b","L(100*a/b)","a*b","M(0,b-a)","L(100*m(a,b)/a)","M(0,a-b)","a*b","L(100*a/(a+b))","M(0,a-b)","L(10000*m(a,b)/a)","a*(b-1)","M(0,a-b)","U(a/b)","M(0,a-b)","a*b","L(100*a/(a+b))","L(400/(4+a+b))","a+b+3","M(1,a-b+1)","a+6*b","a*a+b*b","M(0,a-b)"];

// Each frame has a short, hand-written on-canvas annotation.
// The full explanation also lives in static, keyboard-reachable prose.
const vPanel=new Map();
const vFilmDraw=(f,i)=>{
 const keys=f.stages.map(x=>x[0]),vals=vTraces[(f.n-1)*9+f.k-1],code=f.n*100+f.k;
 const state=(d,col=vGreen)=>vPulse(d,col,1.5,5);
 const active=(j,el)=>j===i?'<g class="v-born">'+el+'</g>':el;
 const chip=(x,y,j,w=174,h=78)=>{
  let hot=i===j,past=i>j;
  return active(j,vR(x-w/2,y-h/2,w,h,hot?vLeaf:vPaper,10,hot?vGreen:vFog,hot?2.5:1.5)+vT(x,y-9,(j+1)+'  '+keys[j],16,hot?vGreen:vSub,710)+vT(x,y+20,j>i?'⋯':vals[j],vFit(vals[j],w-13,20),vInk,650)+(past?vC(x+w/2-11,y-h/2+11,3.3,vGreen):''))
 };
 let art='';
 if(vPanel.has(code))art=vPanel.get(code)(i,vals,keys,f);
 else if(f.kind==='时'||f.kind==='尺'){
  const x=j=>70+j*92;
  art=vPath('M46 127H552',vFog,4)+vSolidArrow(551,127,571,127,vSub);
  if(i)art+=vPath('M70 127H'+x(i),vGreen,4)+state('M'+x(i-1)+' 127h92');
  for(let j=0;j<6;j++){
   let odd=j%2===1,t=x(j),l=t+(j===0?23:j===5?-23:0);
   art+=vPath('M'+t+' 127V'+(odd?159:95),j<=i?vGreen:vSub,1.5)+vC(t,127,i===j?10:6,j<=i?vGreen:vPaper,j<=i?vGreen:vSub,2)+chip(l,odd?198:56,j,168,78)
  }
 }else if(f.kind==='表'||f.kind==='算'){
  art+=vR(23,15,550,231,vPaper,12,vFog)+vPath('M238 16V246',vFog,1.6);
  for(let j=0;j<6;j++){
   let y=35+j*38,hot=j===i,txt=j<=i?vals[j]:'';
   if(j)art+=vPath('M33 '+(y-19)+'H563',vFog,1.4);
   art+=active(j,(hot?vR(25,y-18,546,36,vLeaf,5):'')+vT(48,y+6,two(j+1),15,j<=i?vGreen:vSub,650)+vT(85,y+7,keys[j],17,hot?vGreen:vInk,620,'start')+vT(413,y+7,txt,19,vInk,hot?730:560));
   if(hot)art+=state('M223 '+y+'H293')+vSolidArrow(290,y,300,y)
  }
 }else if(f.kind==='环'||f.kind==='云'||f.kind==='图'){
  const pts=[[93,54],[300,54],[507,54],[507,203],[300,203],[93,203]];
  for(let j=0;j<6;j++){
   let [x,y]=pts[j],[px,py]=pts[(j+5)%6];
   let d=f.kind==='云'?'M300 129L'+x+' '+y:'M'+px+' '+py+'L'+x+' '+y;
   art+=(j===i&&(i||f.kind==='云'))?state(d):vDash(d,j===0||j>i?vSub:vGreen)
  }
  art+=vC(300,129,29,vPaper,vFog)+vSymbol(f.n,300,129,40);
  for(let [j,[x,y]] of pts.entries())art+=chip(x,y,j,164,78);
 }else if(f.kind==='选'||f.kind==='并'){
  for(let j=0;j<6;j++){
   let x=155+j%2*290,y=47+Math.floor(j/2)*85,hot=i===j;
   if(j%2===1)art+=(hot?state('M268 '+y+'h65'):vDash('M268 '+y+'h65',j<=i?vGreen:vFog));
   art+=chip(x,y,j,227,71)
  }
 }else{
  for(let j=0;j<6;j++){
   let x=96+(j<3?j:5-j)*204,y=j<3?65:196;
   if(j){let d=j===3?'M504 104V157':'M'+(x+(j<3?-120:120))+' '+y+'h'+(j<3?36:-36);
    art+=i===j?state(d):vDash(d,j<=i?vGreen:vSub)}
   art+=chip(x,y,j,168,89)
  }
  art+=vSymbol(f.n,43,131,33)+vT(77,137,short[f.n],16,vSub,580,'start')
 }
 return vSvg(600,262,f.title+'，第 '+(i+1)+' 步。'+keys[i]+'，'+vals[i],art,'v-frame-svg')
};
function vFit(s,w=132,max=18){
 return Math.min(max,Math.floor(w/Array.from(String(s)).reduce((v,t)=>v+(/[ -~]/.test(t)?.61:1),0)))
}
function vAnimate(f){
 const root=$('#vFilm'),tr=vTraces[(f.n-1)*9+f.k-1];
 let i=vMark(f.route).frame||0,interval,playing=false,speed=1;
 root.innerHTML=`<div class="v-topline"><b>六步图解　/　<span data-count></span></b><button type="button" class="v-clear" data-home>↺ 从头看</button></div><div class="v-screen"></div><div class="v-handle"><button type="button" aria-label="上一步" data-prev>←</button><button type="button" data-play class="v-action">▶ 播放</button><button type="button" aria-label="下一步" data-next>→</button><input type="range" aria-label="选择动画步骤" min="0" max="5" step="1"><select aria-label="播放速度"><option value=".5">0.5×</option><option selected value="1">1×</option><option value="1.5">1.5×</option><option value="2">2×</option></select></div><div class="v-caption" aria-live="polite"></div><div class="v-reel">${f.stages.map(([k],j)=>`<button type="button" data-step="${j}"><small>${two(j+1)}</small>${k}</button>`).join('')}</div>`;
 const el=sel=>root.querySelector(sel),play=el('[data-play]');
 const pause=()=>{clearInterval(interval);if(playing)el('svg')?.pauseAnimations?.();playing=false;play.textContent=i===5?'↻ 重播':'▶ 播放'};
 const paint=(j,remember=true)=>{
  i=Math.min(5,Math.max(0,j));
  if(i===5||!playing)pause();
  const [k]=f.stages[i],desc=f.say[i];
  el('[data-count]').textContent=two(i+1)+' / 06';
  el('.v-screen').innerHTML=vFilmDraw(f,i);
  el('input').value=i;el('input').setAttribute('aria-valuetext',(i+1)+' '+k);
  el('[data-prev]').disabled=i===0;el('[data-next]').disabled=i===5;
  el('.v-caption').innerHTML=`<strong>${esc(k)}　·　${esc(tr[i])}</strong><p>${fmt(desc)}</p>`;
  root.querySelectorAll('[data-step]').forEach((b,t)=>b.setAttribute('aria-pressed',t===i));
  if(remember)vUpdate(f,{frame:i,done:vMark(f.route).done||i===5})
 };
 const begin=()=>{clearInterval(interval);if(i===5)paint(0);playing=true;el('svg')?.unpauseAnimations?.();play.textContent='Ⅱ 暂停';interval=setInterval(()=>paint(i+1),6400/speed)};
 const step=j=>{pause();paint(j)};
 el('input').oninput=e=>step(+e.target.value);
 el('select').onchange=e=>{speed=+e.target.value;if(playing)begin()};
 play.onclick=()=>playing?pause():begin();
 el('[data-prev]').onclick=()=>step(i-1);el('[data-next]').onclick=()=>step(i+1);el('[data-home]').onclick=()=>step(0);
 root.querySelectorAll('[data-step]').forEach(b=>b.onclick=()=>step(+b.dataset.step));
 $$('[data-vframe]').forEach(b=>b.onclick=()=>{step(+b.dataset.vframe);$('#play').scrollIntoView({block:'start'});play.focus({preventScroll:true})});
 const onHide=()=>{if(document.hidden)pause()};
 document.addEventListener('visibilitychange',onHide);
 vStop=()=>{pause();document.removeEventListener('visibilitychange',onHide);vStop=()=>{}};
 paint(i,false)
}



// Technical plates for the course's worked examples.
const vPin=(x,y,t,active=false,sz=20)=>vC(x,y,sz,active?vLeaf:vPaper,active?vGreen:vSub,1.8)+vT(x,y+6,t,17,active?vGreen:vInk,680);
const vFoot=t=>vT(300,240,t,vFit(t,545,19),vInk,670);
function vTransit(path,i,j,flip=false,col=vGreen){
 return i===j?vPulse(path,col,1.8,6):i>j?vPath(path,col,3):vDash(path,vFog)
}
function vBoxFlow(labels,i,pre=0){
 let n=labels.length,w=552/n;
 return vMany(n,j=>{let x=24+(j+.5)*w;
 return (j?vTransit('M'+(x-w*.68)+' 115h'+w*.36,i,j+pre):'')+vR(x-w*.37,70,w*.74,90,i===j+pre?vLeaf:vPaper,9,i>=j+pre?vGreen:vFog,1.6)+vT(x,122,labels[j],vFit(labels[j],w*.7,19),vInk,660)})
}
vPanel.set(106,(i,t)=>vChip(100,74,168,'o38 · 付款')+vChip(100,155,168,'o38 · 重传',i<2?vPaper:vFog)+(i>=2?vPath('M21 155h158',vRed,3):'')+vTransit('M184 74L268 112',i,1)+(i<2?vTransit('M184 155L268 112',i,1):vDash('M184 155L268 112',vRed))+vSpace(268,76,130,78,'按订单号',i>=2?'保留一行':'待检查',i>=2)+vTransit('M398 115h55',i,3)+vSpace(453,76,125,78,'日报',i>=4?'1 笔':'等待',i>=4)+vFoot(t[i]));
vPanel.set(206,(i,t)=>{
 const local=i<1;
 return vSpace(17,79,135,75,'客户端','/demo',true)+vTransit('M152 112Q212 112 265 55H326',i,0)+vTransit('M152 116Q212 116 265 163H326',i,1)+vSpace(326,18,252,74,'file:///demo','本机　a',local)+vSpace(326,126,252,74,'hdfs://主机/demo',i>=4?'NN 元数据  /  DN 块':'集群　b',!local)+vFoot(t[i])
});
vPanel.set(207,(i,t)=>{
 let x=vBoxFlow(['Java','配置','初建','启动','核验'],i);
 return x+vPath('M300 45v20',i===5?vRed:vSub,2)+vT(300,32,i===5?'重启时跳过格式化':'仅限全新命名空间',17,vRed,650)+(i===5?vPath('M263 78l74 76M337 78l-74 76',vRed,4)+vPulse('M520 161V191H410V163',vGreen,1.9):'')+vFoot(t[i])
});
vPanel.set(208,(i,t)=>{
 let a=[1,3,3.9,3.9,3.9,3.9][i];
 return vT(32,39,'新增空间 / TB',18,vSub,580,'start')+vMany(4,j=>vR(33+j*133,81,126,72,vFog,5)+(a>j?vR(33+j*133,81,126*Math.min(a-j,1),72,j===3?vSun:vLeaf,5)+vT(33+j*133+62,124,j===3?'0.9':1,22,vInk,700):'')+vT(162+j*133,184,j+1,17,vSub))+vFoot(['净增 1 TB','三份合计 3 TB','另加 30% 得 3.9 TB','每台能提供 4 TB','一周需 1 台','104 周共 405.6 TB，需 102 台'][i])
});
vPanel.set(209,(i,t)=>vBoxFlow(['客户端','HDFS','YARN'],i<2?0:i<4?1:2)+vT(300,42,['检查环境','默认文件系统','元数据服务','数据节点','资源调度','应用日志'][i],19,vGreen,700)+vFoot(t[i]));
vPanel.set(301,(i,t)=>{
 let s=vT(28,28,'一个文件　/　130 MiB',18,vInk,650,'start')+vR(28,46,546,18,vFog,4);
 for(let j=0;j<3;j++){
  let w=[64,64,2][j],x=28+[0,64,128][j]*4.2;
  if(i>j)s+=vR(x,46,w*4.2-2,18,[vGreen,vBlue,vSun][j],2)+vPath('M'+(x+w*2.1)+' 65L'+(110+j*190)+' 99',vSub,1.3);
  for(let r=0;r<(i>=4?3:1);r++)s+=vR(27+190*j,96+r*37,166,31,i>j?(j===2?vSun:vLeaf):vPaper,5,vFog,1.3)+vT(110+190*j,118+r*37,i>j?'B'+(j+1)+'  ·  '+w+' MiB':'…',17,i>j&&j===2?'#393112':vInk,670)
 }
 return s+vFoot(t[i])
});
vPanel.set(302,(i,t)=>{
 let art=vSpace(14,73,142,82,'/log/d1','文件条目',true);
 for(let [j,row] of [['D1','D3'],['D2','D3']].entries()){
  const y=60+110*j;art+=vTransit('M156 114L232 '+y,i,2)+vChip(286,y,108,j?'②  B3':'①  B7',i>=2?vLeaf:vPaper);
  for(let k=0;k<2;k++)art+=vTransit('M340 '+y+'H380L444 '+(y-24+k*48),i,3)+vChip(503,y-24+k*48,118,row[k],i>=4&&j+k===0?vSun:vPaper,i>=4&&j+k===0?'#41341f':vInk)
 }
 return art+vFoot(i===5?'读完 B7 后再接 B3':t[i])
});
vPanel.set(303,(i,t)=>vSpace(18,20,169,69,'FsImage','目录基线',i===0)+vSpace(18,127,169,69,'Edits','操作增量',i===1)+vTransit('M187 55L265 90',i,2)+vTransit('M187 160L265 125',i,2)+vSpace(265,73,136,77,'内存中',i>=2?'最新目录':'待重建',i>=2)+vSpace(451,73,138,77,'DN',i>=3?'报告块号':'等注册',i>=3)+vTransit('M451 110H402',i,4)+(i===5?vPulse('M330 73V18H187V42',vBlue,2):'')+vFoot(t[i]));
vPanel.set(304,(i,t)=>{
 let art='';
 for(let j=0;j<2;j++){
  let x=24+j*286;art+=vR(x,21,266,176,vPaper,10,vFog,2)+vT(x+133,55,'机架 '+(j?'B':'A')+(!j&&i===4?'　已断开':''),18,!j&&i===4?vRed:vInk,680);
  for(let k=0;k<2;k++){
   let cx=x+73+120*k,on=j?i>=2&&!k||i===5:k?i>=3:i>=1;
   art+=vSymbol(2,cx,101,62)+vChip(cx,161,95,(j?'B':'A')+(1+k),!j&&i===4?vFog:on?vLeaf:vPaper,on?vGreen:vSub);
   if(!j&&i===4)art+=vPath('M'+(cx-36)+' 67l72 69m0 -69l-72 69',vRed,3)
  }
 }
 return art+(i===2?vPulse('M97 90Q240 10 383 90',vBlue,2):i===3?vPulse('M383 90Q300 16 217 90',vBlue,2):i===5?vPulse('M383 114H503',vGreen,2):'')+vFoot(i===5?'示意恢复后的新布局，实际按策略补建':t[i])
});
vPanel.set(305,(i,t)=>{
 let art=vChip(300,33,173,'NameNode',i<2?vLeaf:vPaper)+vR(28,89,150,91,vPaper,9,vFog)+vSymbol(1,103,118,42)+vT(103,164,'客户端',18,vInk,680);
 art+=vTransit('M92 89V33H213',i,0)+vTransit('M245 49L151 89',i,1);
 for(let k=0;k<3;k++){
  let y=46+67*k;
  art+=vChip(506,y,147,['D1　块 1','D2　块 2','D3　块 2'][k],i===k+2?vLeaf:vPaper);
  let path='M433 '+y+'Q291 '+y+' 178 '+(106+k*26);
  if(k===1&&i>=3)art+=vDash(path,vRed)+vPath('M324 100l22 22m0 -22l-22 22',vRed,3.5);
  else if(i>=k+2)art+=vTransit(path,i,k+2)
 }
 return art+vFoot(['open(path)','获取两块的候选位置','[60, 64)　4 MiB','D2 校验失败，仍需 8 MiB','D3 补齐 [64, 72)','当前位置 72 MiB　·　关闭流'][i])
});
vPanel.set(306,(i,t)=>{
 let art=vChip(300,28,173,'NameNode',i<2?vLeaf:vPaper)+vTransit('M64 91V28H213',i,0)+vTransit('M244 44L81 91',i,1);
 for(let j=0;j<4;j++){
  let x=65+j*156;
  art+=vSpace(x-51,91,102,82,['客户端','D1','D2','D3'][j],i===5?'确认':!j?'发包':i>j?'收包':'等待',i>j||!j);
  if(j)art+=vTransit('M'+(x-105)+' 133h54',i,j+1,false,vBlue)
 }
 art+=i===5?vPulse('M533 173V202H65V173',vGreen,2.8,6):vDash('M533 173V202H65V173',vFog);
 return art+vFoot(i===5?'D3 → D2 → D1 → 客户端，包出队':t[i])
});
vPanel.set(307,(i,t)=>{
 const cmd=['本地 note.txt','hdfs dfs -mkdir /study','hdfs dfs -put note.txt /study/','hdfs dfs -ls /study','hdfs dfs -cat /study/note.txt','hdfs dfs -get /study/note.txt copy.txt'][i];
 return vDataCard(110,99,'本地',i===5?'copy.txt':'note.txt',1,true)+vDataCard(490,99,'HDFS',i===0?'空':i===1?'/study':'/study/note.txt',3,i>0)+(i===2?vPulse('M182 99H418'):i>2?vPulse('M418 99H182'):vDash('M182 99H418'))+vT(300,84,t[i],18,vGreen,670)+vFoot(cmd)
});
vPanel.set(308,(i,t)=>{
 let a=['c.txt','a.txt','b.abc','logs/'];if(i>=3)a.sort();
 let draw=vMany(4,j=>{
  let x=84+j*143,k=a[j],gone=k==='b.abc'&&i>0||k==='logs/'&&i>1;
  return vChip(x,64,120,k,gone?vFog:vPaper,gone?vSub:vInk)+(gone?vPath('M'+(x-50)+' 64h100',vRed,2.5):i===5?vPulse('M'+x+' 80L300 158',vGreen,j+1.5):'')
 });
 return draw+vSpace(165,137,270,68,'结果文件',i===5?'a.txt  →  c.txt':i===4?'已打开':'未打开',i>=4)+vFoot(t[i])
});
vPanel.set(309,(i,t)=>{
 let s=vT(28,36,'缓冲区容量　8 字节',18,vInk,670,'start');
 for(let j=0;j<8;j++){
  let fresh=i===1||i===2||i>=3&&i<5&&j<3;
  s+=vR(26+j*69,63,63,66,fresh?vLeaf:vFog,6)+vT(57+j*69,103,i?String.fromCharCode(65+j+(i>=3&&j<3?8:0)):'·',23,fresh?vGreen:vSub,720)
 }
 return s+vT(300,181,'已输出　'+(i>=4?'ABCDEFGHIJK':i>=2?'ABCDEFGH':'空'),20,vInk,620)+vFoot(i===3?'D 至 H 是残留字节':t[i])
});



// Indexing, consistency, repartitioning, DAGs and time
vPanel.set(405,(i,t)=>{
 let art=vT(30,45,'00',18,vInk)+vT(570,45,'99',18,vInk)+vR(30,91,540,66,vLeaf,4);
 for(let j=0;j<100;j++)art+=vR(30+5.4*j,91,4.2,66,j>=70&&i>=2?vBlue:j>=30&&i>=1?vGreen:vFog,1);
 for(let k of [30,70])if(i>=(k===30?1:2))art+=vT(32+5.4*k,66,k,19,vInk,650)+vPath('M'+(30+5.4*k)+' 78v95',vInk,2);
 return art+(i===5?vPath('M410 169l-9 18h18Z',vRed,1.4,vSun):'')+vFoot(t[i])
});
vPanel.set(502,(i,t)=>{
 let art=vSpace(28,50,185,123,'账户甲',i>=1?'65 元':'80 元',i>=1)+vSpace(387,50,185,123,'账户乙',i>=2?'35 元':'20 元',i>=2);
 return art+(i===1?vPulse('M213 115H300'):i===2?vPulse('M213 115H387'):vDash('M213 115H387'))+vChip(300,85,112,'15 元')+vFoot(i===1?'中间态尚未提交，不能仅保留扣款':t[i])
});
vPanel.set(504,(i,t)=>{
 const a=+!(i>=2);
 return vDataCard(102,112,'窗口甲','库存 '+a,15,true)+vDataCard(498,112,'窗口乙','库存 1',15,i<3)+(i?vDash('M174 110H426',vRed)+vPath('M281 91l38 38m0 -38l-38 38',vRed,4):vPulse('M174 110H426'))+(i>=4?vChip(300,168,192,'返回旧值 / 拒绝'):vT(300,168,'通信链路',16,vSub))+vFoot(t[i])
});
vPanel.set(505,(i,t)=>{
 const points=[[300,40],[125,188],[475,188]];
 let art='';
 for(let j=0;j<3;j++){
  let [x,y]=points[j],[x1,y1]=points[(j+1)%3],on=i===[1,3,2][j];
  art+=on?vPulse('M'+x+' '+y+'L'+x1+' '+y1):vPath('M'+x+' '+y+'L'+x1+' '+y1,vSub,2);
  const label=['CA','AP','CP'][j],chosen=['','CA','CP','AP'][i]===label;
  art+=vChip((x+x1)/2,(y+y1)/2,74,label,chosen?vLeaf:vPaper,chosen?vGreen:vInk)
 }
 return art+points.map(([x,y],j)=>vPin(x,y,['C','A','P'][j],true,24)).join('')+vFoot(t[i])
});
vPanel.set(508,(i,t)=>{
 let s=vT(30,31,'副本',17,vSub,670,'start');
 for(let j=0;j<5;j++){
  let x=79+j*110,fresh=i>0&&j<3,read=i>=3&&(j>2||i>3&&j===2);
  s+=vSpace(x-46,53,92,90,'ABCDE'[j],fresh?'新':'旧',fresh)+(read?vChip(x,173,90,'读取',fresh?vSun:vPaper,fresh?'#3c2c18':vInk):'')
 }
 return s+vFoot(i===5?'W = 3，R = 3，至少重合一台':t[i])
});
vPanel.set(703,(i,t)=>vSpace(18,75,121,76,'Client','提交',i===0)+vTransit('M139 112h67',i,1)+vSpace(206,72,151,81,'JobTracker','全局调度',i===1||i===4)+vTransit(i===4?'M426 59L357 101':'M357 101L426 59',i,i===4?4:2)+vTransit('M357 126L426 166',i,i===5?5:2)+vSpace(426,18,154,83,'TaskTracker',i===4?'M1 失败':'M1 · M2',i===2||i===3)+vSpace(426,125,154,83,'TaskTracker',i===5?'M3 M4 M1′':'M3 · M4',i===5)+vFoot(t[i]));
vPanel.set(704,(i,t)=>vT(29,37,'物理存储',17,vSub,580,'start')+vMany(9,j=>vR(30+j*60,52,56,44,i>0?vLeaf:vFog,5)+vT(58+j*60,80,'B'+j,16,vInk,660))+vT(29,133,'逻辑切片　·　仅示意数量',17,vSub,580,'start')+vMany(4,j=>vR(30+j*135,149,131,41,i>=3?vGreen:vFog,5)+vT(95+j*135,176,i>3?'Map '+j:'Split '+j,17,i>=3?'#fff':vInk,650))+vFoot(t[i]));
vPanel.set(705,(i,t)=>{
 let s='';
 for(let k=0;k<2;k++){
  let y=59+k*106;
  s+=vT(18,y+5,'M'+(1+k),17,vSub,700,'start')+vSpace(424,y-35,156,70,'分区 '+k,i?k?'蓝':'红 ／ 绿':'待分配',i>0);
  for(let j=0;j<3;j++){
   let x=80+j*62,z=[vRed,vBlue,vGreen][j],dy=59+j%2*106;
   if(i)s+=vPulse('M'+(x+14)+' '+y+'C272 '+y+' 330 '+dy+' 424 '+dy,z,1.8+.45*j);
  }
 }
 for(let k=0;k<2;k++)for(let j=0;j<3;j++)s+=vC(80+62*j,59+k*106,19,[vRed,vBlue,vGreen][j])+vT(80+62*j,65+k*106,j,17,'#fff',700);
 if(i>=2)s+=vR(31,207,538,12,vFog,4)+vR(31,207,[0,0,220,430,430,100][i],12,vGreen,4)+vPath('M461 200v23',vRed,2.5);
 return s+vFoot(t[i])
});
vPanel.set(706,(i,t)=>{
 const data=i<2?['a','c',...(i?['a','b']:[])]:['a','a','b','c'];
 let s=vT(25,27,'输入片段',17,vSub,600,'start');
 for(let [j,k] of data.entries()){
  let x=j*134+98,d={a:113,b:300,c:484}[k];
  if(i>=3)s+=vPulse('M'+x+' 87L'+d+' 153',k==='a'?vGreen:vBlue,1.9);
  s+=vChip(x,67,110,'('+k+', 1)',k==='a'?vLeaf:vPaper)
 }
 for(let j=0;j<3;j++)s+=vChip(113+j*185,170,152,i<3?'待分组':i<5?['a   [1, 1]','b   [1]','c   [1]'][j]:['a → 2','b → 1','c → 1'][j]);
 return s+vFoot(t[i])
});
vPanel.set(707,(i,t)=>{
 let art='';
 for(let j=0;j<6;j++){
  let k=[0,1,0,1,2,0][j],x=66+j*92,tx=116+k*184;
  if(i>=3&&!(i>=2&&j===2))art+=vPulse('M'+x+' 85Q'+x+' 122 '+tx+' 153',[vGreen,vBlue,vRed][k],2+j*.2);
  art+=vChip(x,61,81,i>=2&&j===2?'—':'茶饭面'[k]+(i?i>=2&&j===0?' 2':' 1':''),vPaper)
 }
 for(let j=0;j<3;j++)art+=vChip(116+j*184,170,138,['茶','饭','面'][j]+(i>=4?'　'+[3,2,1][j]:''),i>=4?vLeaf:vPaper);
 return art+vT(150,22,'M1',16,vSub)+vT(439,22,'M2',16,vSub)+vFoot(t[i])
});
vPanel.set(709,(i,t)=>vSpace(30,24,186,76,'甲　2 4 6',i>=2?'(12, 3)':'3 笔',true)+vSpace(30,125,186,76,'乙　20',i>=2?'(20, 1)':'1 笔',true)+vTransit('M216 62L348 113',i,4)+vTransit('M216 164L348 113',i,4)+vSpace(348,70,212,88,'总金额与总笔数',i<4?'等待':i===4?'(32, 4)':'32 ÷ 4 = 8',i>=4)+vFoot(i===3?'(4 + 20) ÷ 2 丢掉了两组笔数':t[i]));
vPanel.set(805,(i,t)=>vBoxFlow(['Client','RM','AM','NM'],[0,1,2,2,2,3][i])+(i===4?vPulse('M367 70V30H231V70'):i===5?vPulse('M464 160V190H540V160'):'')+vFoot(t[i]));
vPanel.set(906,(i,t)=>vMany(7,j=>vR(32+j*77,68,71,93,j<5?vLeaf:j===5&&i>0?vGreen:j===6&&i>=2&&i<4?vSun:vFog,6)+(j<5||j===5&&i>0||j===6&&i>=2&&i<4?vT(67+j*77,122,'20',19,j===5?'#fff':j===6?'#3a3017':vInk,680):''))+vT(300,39,'每格 20 行',18,vSub)+vFoot(t[i]));
vPanel.set(1005,(i,t)=>{
 let a='';
 for(let j=0;j<3;j++){
  let y=41+68*j;
  for(let k=0;k<3;k++){
   let x=100+k*200,off=i===4&&j===1&&k===2;
   if(k)a+=vTransit('M'+(x-135)+' '+y+'h70',i,i===5&&j===1?5:k);
   a+=vChip(x,y,130,off?'丢失':['输入','map','filter'][k]+' '+j,off?vSun:i>=k?vLeaf:vPaper,off?'#41311e':vInk)
  }
 }
 return a+vFoot(i===5?'沿依赖恢复分区 1':t[i])
});
vPanel.set(1006,(i,t)=>{
 let s=vBoxFlow(['输入','map','filter','cache','count'],i<4?i:4);
 if(i>=4)s+=vPulse('M79 68V43H520V68',vGreen,2.8);
 if(i===5)s+=vPulse('M411 159V194H520V159',vBlue,1.7);
 return s+vFoot(i<4?'仅记录依赖　·　'+t[i]:t[i])
});
vPanel.set(1007,(i,t)=>{
 let a='';
 const p=[[120,62,7],[282,62,9],[482,62,13],[120,150,8],[282,150,10],[482,150,'…']];
 for(let [u,v,step] of [[0,1,2],[1,2,1],[3,4,3],[4,5,3]]){
  let [x,y]=p[u],[l]=p[v];a+=vSolidArrow(x+30,y,l-30,y,i>=step?vGreen:vFog);
  if(i===step)a+=vPulse('M'+(l-30)+' '+y+'H'+(x+30),vBlue,1.7)
 }
 for(let [j,[x,y,z]] of p.entries())a+=vPin(x,y,z,i>=[2,1,0,3,3,3][j],28);
 if(i>=4){
  a=vR(274,10,308,191,vPaper,13,i===5?vGreen:vFog,2)+vT(428,36,'Stage 2　·　结果阶段',17,vInk,690);
  for(let j=0;j<2;j++){
   const y=76+j*79;
   a+=vSpace(15,y-33,132,65,'Stage '+j,'上游 '+(1+j),i===5)+vPulse('M147 '+y+'H278',j?vBlue:vGreen,1.9)+vT(212,y-10,'Shuffle',15,vSub,640);
   for(let k=0;k<3;k++){
    let x=325+k*104;if(k)a+=vSolidArrow(x-76,y,x-29,y,vGreen);
    a+=vPin(x,y,[[7,9,13],[8,10,'…']][j][k],!j,25)
   }
  }
  return a+vFoot(i===4?'概念图　·　两处独立的上游交换':'2 个上游阶段 + 1 个结果阶段 = 3')
 }
 return a+vFoot(i?'蓝点逆向回看　·　'+t[i]:'沿依赖回看结果分区 13')
});
vPanel.set(1008,(i,t)=>{
 let a='';
 for(let j=0;j<4;j++){
  let x=84+144*j;
  for(let k=0;k<2;k++)if(i>=4)a+=vPulse('M'+x+' 82L'+(167+k*266)+' 153',k?vBlue:vGreen,1.8+j*.25);
  a+=vChip(x,65,120,i<3?'分区 '+j:'局部 '+j,i>=3?vLeaf:vPaper)
 }
 for(let k=0;k<2;k++)a+=vChip(167+k*266,170,185,'输出 '+k,i>=4?vLeaf:vPaper);
 return a+vFoot(t[i])
});
vPanel.set(1202,(i,t)=>vSpace(39,64,220,102,'窗口 A',i>=4?'22 元':'15 元',i!==1)+vSpace(341,64,220,102,'窗口 B',i?'6 元':'0 元',i===1)+vT(300,31,i>=2?'A 的下一笔为 7 元':'按键维护各自的状态',18,vSub,650)+(i===4?vPulse('M149 38V67'):'')+vFoot(t[i]));
vPanel.set(1205,(i,t)=>{
 let s=vPath('M48 191H553',vSub,2)+vMany(8,j=>vT(49+j*71,214,'0'+j,16,vSub));
 for(let j=0;j<3;j++)if(i>j+1||i<2&&j===0)s+=vR(49+(j+2)*71,28+j*52,213,39,vLeaf,4,vGreen)+vT(129+j*71,54+j*52,'窗 '+(1+j),17,vGreen,680);
 return s+vPath('M368.5 17V185',vRed,3)+vC(368.5,18,6,vRed)+vFoot(t[i])
});
vPanel.set(1305,(i,t)=>{
 const p=[[71,112],[258,45],[258,177],[527,112]],a=['0','∞','∞','∞'];if(i>=1)a[1]=i>=3?'3':'4';if(i>=2)a[2]='1';if(i>=4)a[3]=i>=5?'4':'5';
 let s='';
 for(let [j,[u,v,w]] of [[0,1,4],[0,2,1],[2,1,2],[1,3,1],[2,3,7]].entries()){
  let [x,y]=p[u],[l,h]=p[v],d=Math.atan2(h-y,l-x),dx=Math.cos(d)*33,dy=Math.sin(d)*33,focus=i===j+1&&j<4||i===5&&j===3;
  s+=vSolidArrow(x+dx,y+dy,l-dx,h-dy,focus?vGreen:vSub)+(focus?vPulse('M'+(x+dx)+' '+(y+dy)+'L'+(l-dx)+' '+(h-dy)):'')+vPin((x+l)/2,(y+h)/2,w,false,15)
 }
 return s+p.map(([x,y],j)=>vPin(x,y,'SABT'[j]+' '+a[j],a[j]!=='∞',30)).join('')+vFoot(t[i])
});
vPanel.set(1408,(i,t)=>{
 let base=i===1||i===2?97:0;return vPath('M80 28V189H547',vSub,2)+vT(55,194,base,17,vSub,630)+vMany(2,j=>{
  let x=177+j*210,v=98+j*2,h=136*(v-base)/(100-base);
  return vR(x-53,189-h,106,h,j?vBlue:vGreen,3)+vT(x,180-h,v,18,vInk,720)
 })+vFoot(t[i])
});
for(let code of [1503,1504])vPanel.set(code,(i,t)=>vC(220,110,99,vPaper,vBlue,2.2)+vC(377,110,99,'none',vGreen,2.2)+vT(183,64,'预测',17,vBlue,660)+vT(418,64,'真实',17,vGreen,660)+vT(187,113,'甲饭',18,vInk)+vT(187,146,'丙茶',18,vInk)+vT(419,113,'甲面',18,vInk)+vT(299,104,'甲茶',17,vGreen,720)+vT(299,132,'乙汤',17,vGreen,720)+(i>=2?vPath('M298 52Q337 110 298 168Q260 110 298 52Z',vGreen,2.7):'')+vFoot(t[i]));



// Visual comparisons. Green is the relevant resource, amber an unresolved condition.
vPanel.set(205,(i,t)=>{
 let s=vR(35,16,530,191,vPaper,16,vSub,1.8)+vT(300,46,'一台物理机',17,vSub,630);
 if(i<2)return s+vSpace(142,67,316,101,'本地模式',i?'一个 JVM':'运行环境',true)+vFoot(t[i]);
 return s+vSpace(52,69,153,100,'客户端',i===2?'file / hdfs':'JVM 1',true)+vSpace(222,69,153,100,'NameNode','JVM 2',i>=3)+vSpace(392,69,153,100,'DataNode',i>=4?'一个数据节点':'JVM 3',i>=3)+(i===5?vPath('M39 194L559 23',vRed,3):'')+vFoot(t[i])
});
vPanel.set(506,(i,t)=>{
 let s=vDataCard(96,109,'收银系统','已付款',1,true)+vDataCard(506,109,'积分商城',i===5?'已入账':'未增加',15,i===5);
 s+=vTransit('M168 109H430',i,1)+vChip(299,74,174,i>=4?'重试同一事件':'异步消息',vPaper,vInk);
 if(i===4)s+=vPulse('M168 109H430',vBlue,1.6,6);
 if(i===2||i===3)s+=vC(306,109,11,vSun,vInk,1.6)+vT(299,156,'暂时不一致',18,vRed,650);
 return s+vFoot(t[i])
});
vPanel.set(507,(i,t)=>{
 let a='';
 for(let j=0;j<3;j++){
  let x=105+195*j,b=j===0||i===5||j===1&&i>=2;
  a+=vT(x,39,['当前设备','已同步副本','新设备'][j],17,vSub,610)+vR(x-69,59,138,124,b?vLeaf:vPaper,15,vFog,2);
  if(b)a+=vG(x,110,vPath('M-43 17L-16 -22L0 1L13 -10L43 17Z',vGreen,2.4,vPaper)+vC(23,-22,8,vSun));
  else a+=vG(x,110,vMany(3,k=>vPath('M-41 '+(k*10-10)+'q10 -9 20 0t20 0t20 0t20 0',vBlue,2)));
  a+=vT(x,164,b?'山顶':'海边',16,vInk,650)
 }
 return a+vFoot(t[i])
});
vPanel.set(1003,(i,t)=>{
 let a=vSpace(22,71,135,77,'Driver','主程序',i>=1)+vSpace(220,14,174,69,'集群管理器','提供资源',i>=2)+vSpace(429,67,150,91,'Executor','执行进程',i>=3);
 a+=vTransit('M124 71V49H220',i,2)+vTransit('M394 49H505V67',i,3);
 a+=vTransit('M157 114H429',i,4,false,vBlue)+vT(292,105,'下发任务 →',16,vBlue,640);
 a+=vTransit('M505 158V190H90V148',i,5)+vT(300,181,'← 状态与结果',16,vGreen,650);
 return a+vFoot(t[i])
});
vPanel.set(1004,(i,t)=>{
 let art=vChip(300,25,204,'Application',vLeaf,vGreen);
 for(let j=0;j<2;j++){
  let x=158+284*j;
  art+=vTransit('M300 41L'+x+' 65',i,1)+vChip(x,82,215,j?'保存 → Job 2':'count → Job 1',i>=2?vLeaf:vPaper);
  for(let k=0;k<2;k++){
   let a=x-65+130*k;
   art+=vDash('M'+x+' 98L'+a+' 127')+vChip(a,140,114,'Stage '+(2*j+k),i>2?vLeaf:vPaper);
   if(i>=4)art+=vMany(3,h=>vR(a-52+h*36,173,31,23,i>4?vGreen:vFog,4))
  }
 }
 return art+vFoot(i<3?t[i]:'示意层级　·　阶段内按待算分区安排任务')
});
// Map-side joins, messaging and a graph computation round
vPanel.set(708,(i,t)=>{
 let s=vT(87,32,'R 订单',17,vSub,650)+vT(515,32,'S 标签',17,vSub,650);
 for(let j=0;j<5;j++){
  let left=j<2,x=left?87:515,y=left?88+j*66:70+(j-2)*52;
  if(i>=3)s+=vPulse('M'+x+' '+y+'L300 119',left?vGreen:vBlue,1.7+.2*j);
  s+=vChip(x,y,136,(left?'A':'C')+(left?j+1:j-1)+(i>0?' · B':''),left?vLeaf:vPaper)
 }
 if(i>=4)s+=vMany(6,k=>vR(222+k%3*54,85+Math.floor(k/3)*45,49,41,vPaper,5,vFog)+vT(246+k%3*54,111+Math.floor(k/3)*45,'A'+(1+Math.floor(k/3))+'C'+(k%3+1),16,vInk,680));
 else s+=vPin(300,119,'B',i>0,33);
 return s+vFoot(i===5?'2 × 3 ＝ 6 个组合':t[i])
});
vPanel.set(804,(i,t)=>{
 let art=vT(35,34,i<2?'固定类型槽位':'通用资源池',18,vInk,640,'start');
 for(let j=0;j<8;j++){
  let x=40+j%4*133,y=65+Math.floor(j/4)*70;
  art+=vR(x,y,122,54,j>3&&i<2?vFog:vLeaf,7,vPaper)+vT(x+61,y+34,i<2?j<4?'Map':i===1?'空闲':'Reduce':['','','资源','内存','核数','容器'][i]+' '+(j+1),17,vInk,660)
 }
 return art+vFoot(i>1?'按实际需求组合资源　·　'+t[i]:t[i])
});
vPanel.set(904,(i,t)=>{
 let art='';
 for(let j=0;j<30;j++){
  let x=23+j%10*56,y=34+Math.floor(j/10)*57;
  art+=vR(x,y,50,46,j===2&&i>=2?vGreen:i>2?vFog:vPaper,7,vFog)+vT(x+25,y+30,two(j+1),18,j===2&&i>=2?'#fff':vSub,620)
 }
 return art+vFoot(i<3?t[i]:'示例只保留第 03 天，跳过 29 个分区')
});
vPanel.set(1102,(i,t)=>{
 let art=vT(106,46,i<4?'到达 120 / 秒':'示例 60 / 秒',18,vBlue,670)+vT(496,184,'服务能力 100 / 秒',17,vGreen,640);
 art+=vPulse('M34 85H155V119H194',vBlue,i<4?1:2)+vPath('M194 27V196H389V27',vInk,2.7)+vPulse('M390 159H561',vGreen,1.5);
 let h=[8,25,47,115,70,0][i];
 return art+vR(197,194-h,189,h,vLeaf,3)+vT(292,60,'排队区',18,vSub,640)+vFoot(t[i])
});
vPanel.set(1104,(i,t)=>{
 let s=vT(32,28,'订单主题　/　两条分区日志',17,vInk,680,'start');
 for(let j=0;j<2;j++){
  let y=66+j*66;
  s+=vT(47,y+28,'P'+j,17,vInk,680);
  for(let m=0;m<8;m++){
   let on=m===4&&i>2||m===5&&i===5;
   s+=vR(89+60*m,y,56,43,on?vSun:i>j?vLeaf:vPaper,5,vFog)+vT(117+60*m,y+28,m+3,17,on?'#43311c':vInk,670)
  }
 }
 if(i>3)s+=vPath('M415 182v18',vGreen,3)+vPath('M406 195l9 -13 9 13',vGreen,3);
 return s+vFoot(i>=4?'已处理到 7　·　下次读取 8':t[i])
});
vPanel.set(1107,(i,t)=>{
 let art=vChip(90,63,117,'A　15')+vChip(90,157,117,'A　7');
 for(let j=0;j<2;j++){
  art+=vSpace(435,20+j*98,140,86,'计数 '+j,['等待','分散','同键','广播','全局','按字段'][i],i>0);
  if(i){
   const targets=i===3?[0,1]:[i===1?j:0];
   for(let k of targets)art+=vPulse('M149 '+(63+94*j)+'L435 '+(63+98*k),j?vBlue:vGreen,1.9+j*.4)
  }
 }
 return art+vFoot(t[i])
});
vPanel.set(1203,(i,t)=>{
 let a='';
 for(let j=0;j<3;j++){
  let y=47+j*65,k=i<3?+(j===2):+(j===1);
  a+=vChip(105,y,175,['甲 · 茶 · 5','甲 · 饭 · 10','乙 · 茶 · 6'][j]);
  if(i)a+=vPulse('M193 '+y+'L388 '+(69+88*k),k?vBlue:vGreen,1.7+j*.21)
 }
 for(let k=0;k<2;k++)a+=vSpace(388,33+k*88,189,72,i<3?'甲乙'[k]+'店':'茶饭'[k],i<2||i===3?'待求和':i<3?[15,6][k]+' 元':[11,10][k]+' 元',i>0);
 return a+vFoot(t[i])
});
vPanel.set(1204,(i,t)=>{
 let s=vT(37,29,'同一笔订单　/　两种时钟',18,vInk,640,'start')+vR(40,97,260,57,vLeaf,2)+vR(300,97,260,57,vFog,2)+vT(170,132,'00 至 05 前',17,vInk,660)+vT(430,132,'05 至 10 前',17,vInk,660);
 s+=vPath('M248 97V67',vGreen,2)+vT(235,57,'发生 04',17,vGreen,710);
 if(i>=1)s+=vPulse('M248 73Q312 75 352 166',vBlue,2.1);
 if(i>=3)s+=vT(375,194,'处理 06',17,vBlue,710);
 return s+vFoot(t[i])
});
vPanel.set(1206,(i,t)=>{
 let x=k=>46+k*56;
 let s=vR(x(0),88,280,50,vLeaf,0)+vT(173,121,'窗口 [0,5)',18,vGreen,690)+vMany(10,j=>vT(x(j),165,j,17,vSub));
 if(i>=3)s+=vR(x(5),88,168,50,vSun,0)+vT(x(6.5),121,'保留状态',17,'#43321b',660);
 let w=x(i===5?8:i<2?8:6);
 s+=vPath('M'+w+' 55V139',vBlue,3)+vT(w,39,i<2?'已见 8':'水位 '+(i===5?8:6),17,vBlue,670);
 if(i>=4)s+=vChip(x(4),54,114,'o38 · 4')+vPath('M270 70V93',vGreen,2);
 return s+vFoot(t[i])
});
vPanel.set(1301,(i,t)=>{
 let a='',p=[[71,111],[261,43],[261,174],[523,111]];
 if(i>=2)for(let [u,v,w] of [[0,1,4],[0,2,1],[2,1,2],[1,3,1],[2,3,7]]){
  let [x,y]=p[u],[l,h]=p[v],d=Math.atan2(h-y,l-x),dx=Math.cos(d)*33,dy=Math.sin(d)*33,hot=i===5&&u*10+v!==1&&u*10+v!==23;
  a+=i===2?vPath('M'+x+' '+y+'L'+l+' '+h):vSolidArrow(x+dx,y+dy,l-dx,h-dy,hot?vGreen:vSub);
  if(hot)a+=vPulse('M'+(x+dx)+' '+(y+dy)+'L'+(l-dx)+' '+(h-dy));
  if(i>=4)a+=vPin((x+l)/2,(y+h)/2,w,false,14)
 }
 return a+p.map(([x,y],j)=>vPin(x,y,i?'SABT'[j]:['食堂','路口','路口','宿舍'][j],true,30)).join('')+vFoot(t[i])
});
vPanel.set(1302,(i,t)=>{
 let a=vT(18,34,'出边清单',18,vSub,620,'start');
 for(let j=0;j<4;j++){
  a+=vChip(146,67+40*j,242,'SABT'[j]+'  →  '+(i?['A(4)　B(1)','T(1)','A(2)　T(7)','∅'][j]:'…'),j===2&&i>1?vLeaf:vPaper);
  if(i>2){
   a+=vT(366+53*j,34,'SABT'[j],16,vSub,620)+vT(319,74+40*j,'SABT'[j],16,vSub,620);
   for(let k=0;k<4;k++){
    let val=[['·',4,1,'·'],['·','·','·',1],['·',2,'·',7],['·','·','·','·']][j][k];
    a+=vR(342+53*k,50+j*40,48,35,i>=4&&j===2&&k===1?vLeaf:vPaper,5,vFog)+vT(366+53*k,74+j*40,val,16,vInk,630)
   }
  }
 }
 return a+vFoot(t[i])
});
vPanel.set(1404,(i,t)=>{
 let art=vC(219,109,94,vPaper,vBlue,2)+vT(168,69,'甲',18,vBlue,680);
 if(i)art+=vC(342,109,94,'none',vGreen,2.6)+vT(379,69,'乙',18,vGreen,680)+vT(378,129,'汤',19,vInk,600);
 art+=vT(280,103,'饭',18,vInk,680)+vT(280,137,'茶',18,vInk,680);
 if(i>1)art+=vPath('M280 40Q345 109 280 178Q214 109 280 40Z',vGreen,2.5);
 if(i>3)art+=vT(517,110,'2 / 3',25,vInk,690);
 return art+vFoot(t[i])
});
vPanel.set(1406,(i,t)=>{
 let art='';
 for(let j=0;j<2;j++){
  const y=36+90*j,w=j?400:100;
  art+=vT(30,y+27,j?'乙':'甲',17,vInk,670)+vR(62,y,w,39,vFog,4)+(i?vR(62,y,j?20:10,39,j?vBlue:vGreen,3):'')+vT(62,y+63,(i?(j?20:10)+' 次点击 / ':'')+w+' 次曝光',16,vSub,560,'start');
  if(i>=2+j)art+=vT(528,y+28,j?'5%':'10%',21,vInk,680)
 }
 return art+vFoot(t[i])
});
vPanel.set(1508,(i,t)=>{
 let s=vPath('M105 19V191H488',vSub,2);
 if(i>0)s+=vPin(175,167,'甲',true,21)+vPin(401,47,'乙',true,21);
 if(i>=2)s+=vT(284,190,'差 3',16,vSub,630)+vT(441,114,'差 4',16,vSub,650);
 if(i>=3)s+=vPath('M197 167H401V69',vBlue,3);
 if(i>=4)s+=vPulse('M194 157L381 58',vGreen,2.3)+vT(277,87,'直线 5',17,vGreen,640);
 return s+vFoot(t[i])
});



// The opening lesson of each chapter starts with familiar objects.
vPanel.set(101,(i,t)=>{
 let s=vR(23,24,129,168,vPaper,10,vFog,2)+vT(88,53,'南窗食堂',18,vInk,710)+vDash('M36 68H139')+vT(88,96,'饭　¥10',17,vSub)+vT(88,122,'茶　¥  5',17,vSub)+vPath('M34 135H141',vFog,2)+vT(88,168,'¥ 15.00',20,vGreen,680);
 s+=vTransit('M152 109H213',i,1);
 if(i<3){
  s+=vR(213,50,361,122,vPaper,10,vFog,2)+vR(223,61,341,45,vLeaf,5)+vMany(3,k=>vT(281+114*k,90,['时间','窗口','金额'][k],17,vGreen,690)+vT(281+114*k,146,i?['12:04','南窗','15 元'][k]:'—',20,vInk,640));
  if(i===2)s+=vPath('M225 159H563',vGreen,3)+vC(546,138,5,vGreen)
 }else{
  for(let j=0;j<3;j++){
   const y=43+66*j;
   let pict=[vSymbol(1,242,y,41),vR(221,y-17,43,34,vLeaf,5,vGreen,2)+vC(253,y-7,5,vSun)+vPath('M225 '+(y+12)+'l12 -17 11 14 4 -5 8 9',vGreen,2),vR(237,y-20,10,31,vPaper,6,vInk,2)+vC(242,y+11,9,vSun,vInk,2)+vPath('M242 '+(y-12)+'v22',vRed,3)][j];
   if(i>=j+2)s+=vR(211,y-28,184,56,vPaper,8,vFog)+pict+vT(323,y+6,['支付一行','照片一张','温度 4℃'][j],17,vInk,610)+vTransit('M395 '+y+'L492 109',i,5)
  }
  s+=vC(535,109,42,vLeaf,vGreen,1.7)+vSymbol(14,535,109,61)
 }
 return s+vFoot(t[i])
});
vPanel.set(102,(i,t)=>{
 let s='';
 for(let j=0;j<3;j++)s+=vG(101+j*193,67,vR(-80,-45,160,94,vPaper,11,vFog,2)+vR(-67,-33,134,55,vLeaf,6)+vDash('M-64 -6H64')+vR(-46+15*j,-26,44,16,vBlue,5)+vR(6-7*j,2,39,16,vSun,5)+vC(-60,36,4,vRed)+vT(5,40,'CAM 0'+(j+1),14,vSub,680));
 s+=vT(26,150,i>1?'持续写入　·　24 小时':'一天录像',16,vSub,660,'start')+vMany(24,j=>vR(26+j*23,163,19,31,i>=4&&[6,16].includes(j)?vSun:i>0?vGreen:vFog,3));
 if(i===5)s+=vPath('M173 194v21m230 -21v21',vRed,2.6);
 return s+vFoot(['三台摄像机','总量随机位和时长增加','每秒都产生新数据','视频、时间与文字记录','只发生两次剐蹭','筛选两个时段回看'][i])
});
vPanel.set(103,(i,t)=>{
 let s=vSpace(19,68,150,91,'奶茶一杯','订单 o38',true);
 for(let j=0;j<3;j++){
  let y=43+67*j,show=i>=[1,2,4][j];
  s+=vTransit('M169 113L257 '+y,i,[1,2,4][j])+vR(257,y-28,322,56,show?vLeaf:vPaper,8,vFog,1.6)+vT(417,y+6,show?['o38　奶茶　¥ 8',i>=3?'配料 → [珍珠, 布丁]':'键名 → 对应的值',i===5?'提取金额 → 8 元':'照片 → 像素矩阵'][j]:['表格','JSON','图像'][j],18,vInk,640)
 }
 return s+vFoot(t[i])
});
vPanel.set(201,(i,t)=>{
 let s=vDataCard(88,115,'网页集','document',1,true);
 for(let j=0;j<3;j++){
  let y=42+69*j;
  s+=vTransit('M160 115L235 '+y,i,1)+vChip(301,y,132,i>=2?'节点 '+(j+1):'片 '+(j+1),i===4&&j===1?vSun:vPaper,i===4&&j===1?'#44321a':vInk);
  if(i>=3)s+=vTransit('M367 '+y+'L457 115',i,3)
 }
 return s+vSpace(457,75,126,83,'索引',i>=4?'茶 → 2':'词 → 页',i>=3)+vFoot(t[i])
});
vPanel.set(202,(i,t)=>{
 let s=vChip(109,47,174,'茶　饭　茶',vPaper)+vTransit('M109 63V124',i,1)+vSpace(22,124,173,82,'HDFS','输入文件',i>=1)+vSpace(233,13,153,70,'YARN','分配资源',i>=2);
 if(i>1)s+=vTransit('M310 83V123',i,2);
 s+=vTransit('M195 165H232',i,3)+vSpace(232,124,155,82,'Map',i>=3?'茶1 饭1 茶1':'词频',i>=3)+vTransit('M387 165H430',i,4)+vSpace(430,124,149,82,'Reduce',i>=4?'茶2 饭1':'按词求和',i>=4);
 if(i===5)s+=vPulse('M505 124V63',vBlue,1.6)+vChip(505,46,141,'输出文件',vLeaf,vGreen);
 return s+vFoot(t[i])
});
vPanel.set(401,(i,t)=>{
 let art=vT(112,27,'全天订单',16,vSub,620)+vT(465,27,'定位记录',16,vSub,620);
 for(let j=0;j<5;j++){
  let y=57+j*34,hot=i>=2&&j===3;
  art+=vR(31,y-15,161,29,hot?vGreen:vPaper,5,vFog)+vT(111,y+5,'订单 0'+(35+j),16,hot?'#fff':vInk,640)
 }
 if(i===1)art+=vPulse('M216 43V206',vBlue,2.8);
 if(i>=2)art+=vChip(463,79,189,'Get　038',vLeaf,vGreen);
 if(i>=3)art+=vPulse('M369 79Q266 79 192 159',vGreen,2.4);
 if(i>=4)art+=vPulse('M192 159H369',vBlue,1.5)+vChip(463,159,189,'金额　15 元');
 return art+vFoot(t[i])
});
vPanel.set(501,(i,t)=>{
 let art=vDataCard(107,112,'付款','库存与扣款',1,i===0||i===4)+vDataCard(495,112,'菜单','图片与配料',15,i===1);
 if(i>=2)art+=vDash('M179 112H423')+vSpace(221,63,157,95,['','','访问方式','增长情况','一致性要求','分别选择'][i],['','','点查或整份','容量与热点','事务边界','验证配置'][i],true);
 return art+vFoot(t[i])
});
vPanel.set(601,(i,t)=>{
 let art=vT(156,32,'自管主机',17,vInk,660)+vT(437,32,'托管数据库',17,vInk,660);
 for(let j=0;j<5;j++)for(let k=0;k<2;k++){
  let x=k?310:33,y=184-j*34;
  let known=i>=[0,1,2,4,5][j],managed=k&&j<=2&&i>=3;
  art+=vR(x,y,244,30,managed?vLeaf:known?vPaper:vFog,4,vFog)+vT(x+122,y+21,['主机','运行环境','引擎维护','数据权限','业务逻辑'][j]+(managed?'　·　托管':''),16,managed?vGreen:vInk,630)
 }
 return art+vFoot(t[i])
});
vPanel.set(701,(i,t)=>{
 let art='';
 for(let j=0;j<5;j++){
  let y=33+j*40;
  art+=vChip(88,y,141,'食堂 '+(1+j)+(i>1?'　茶':''));
  if(i>=2)art+=vPulse('M159 '+y+'L256 113',j%2?vBlue:vGreen,1.5+j*.35)
 }
 art+=vSpace(256,71,135,85,'茶',i>=3?'同一分组':'目标菜品',i>=3);
 if(i>=4)art+=vPulse('M391 113H457')+vSpace(457,71,127,85,'总份数',i===5?'写出结果':'逐项累加',true);
 return art+vFoot(t[i])
});
vPanel.set(801,(i,t)=>{
 let art='';
 for(let j=0;j<5;j++){
  let x=70+j*115;
  if(j)art+=vTransit('M'+(x-72)+' 110h29',i,j);
  art+=vR(x-44,50,88,127,i===j?vLeaf:vPaper,10,i===j?vGreen:vFog,1.7)+vSymbol([4,3,1,8,10][j],x,88,47)+vT(x,148,['目录','读写','提交','排队','执行'][j],18,vInk,680)
 }
 return art+vFoot(t[i])
});
vPanel.set(901,(i,t)=>{
 let s=vT(137,32,'在线交易',18,vInk,650)+vT(448,32,'分析查询',18,vInk,650);
 for(let j=0;j<40;j++){
  let x=27+j%5*45,y=50+Math.floor(j/5)*19;
  s+=vR(x,y,42,15,j===17&&i>=1?vSun:vFog,3)+vR(x+310,y,42,15,i>2&&j%5!==4?vGreen:vFog,3)
 }
 if(i===5)s+=vDash('M291 25V207',vSub);
 return s+vFoot(t[i])
});
vPanel.set(1001,(i,t)=>{
 let s=vDataCard(88,111,'订单文件','持久存储',3,true)+vDataCard(505,111,'训练任务','第 '+(i>=4?2:1)+' 轮',10,i>=2);
 s+=vTransit('M160 83Q301 6 433 83',i,2);
 let ok=i===3||i===4;
 s+=vSpace(224,118,157,79,'缓存区',i===5?'已释放':ok?'保留分区':'未填充',ok);
 if(ok)s+=vPulse(i===3?'M433 137Q411 151 381 151':'M381 151Q411 151 433 137',vBlue,1.4);
 return s+vFoot(t[i])
});
vPanel.set(1101,(i,t)=>{
 let s=vPath('M39 147H565',vSub,2);
 for(let j=0;j<10;j++)s+=vR(41+j*52,99,45,40,j<=Math.round(i*2.25)?vLeaf:vPaper,6,vFog)+vT(64+j*52,125,j<=Math.round(i*2.25)?'+'+(j+1):'…',17,vInk,640);
 if(i>2)s+=vPath('M41 78V64H556V78',vGreen,2.5)+vT(298,44,'观察时段　10 秒',17,vGreen,650);
 if(i>3)s+=vT(300,183,'10 条事件　·　快照合计 55',18,vInk,650);
 return s+vFoot(t[i])
});
vPanel.set(1201,(i,t)=>{
 let s=vSpace(17,22,143,74,'昨日文件','有终点',true)+vSpace(17,128,143,74,'今天的流','持续到达',i>0);
 for(let j=0;j<2;j++)s+=vTransit('M160 '+(59+j*106)+'L233 110',i,2);
 s+=vSpace(233,66,143,90,'同一逻辑',i<3?'解析':i===3?'按键':'累加',i>=2)+vTransit('M376 110H432',i,4)+vSpace(432,66,146,90,'输出',i===5?'最终 / 持续':'等待',i>=5);
 return s+vFoot(t[i])
});
vPanel.set(1401,(i,t)=>{
 const vals=['改进菜单','看到菜单','实际下单','下单比例','同一周期','选择版本'];
 let s=vT(300,35,vals[i],21,vInk,670);
 for(let j=0;j<20;j++){
  let x=55+j%10*54,y=80+Math.floor(j/10)*68,on=i>=2&&j<5;
  s+=vC(x,y,11,on?vSun:i?vLeaf:vPaper,vInk,1.6)+vR(x-15,y+16,30,25,on?vGreen:i?vLeaf:vPaper,8,vInk,1.6)
 }
 return s+vFoot(i>=3?'例　5 人下单 ÷ 20 人看到 ＝ 25%':t[i])
});
vPanel.set(1501,(i,t)=>{
 let s=vT(235,36,'历史行为',18,vInk,660)+vT(506,36,'验证月份',18,vSub,660);
 for(let j=0;j<5;j++){
  let x=31+109*j;
  s+=vR(x,59,100,113,i&&j<4?vLeaf:i>=4&&j===4?vSun:vPaper,9,vFog)+vT(x+50,98,'第 '+(j+1)+' 月',18,i>=4&&j===4?'#2e2813':vInk,690)+vT(x+50,145,j<4?'记录':i<3?'封存':i===3?'预测':'核对',16,i>=4&&j===4?'#2e2813':vInk,580)
 }
 if(i>=2)s+=vPath('M463 49V194',vRed,2.9);
 return s+vFoot(t[i])
});



// A discrete function plot, direct manipulation and fresh mental practice.
// Plot samples never determine an answer. Always evaluate the exact input pair.
const vFmt=n=>Number(n).toLocaleString('zh-CN');
function vEquation(f,a,b){
 const formula=vFormulas[(f.n-1)*9+f.k-1];
 return formula.replace('a>=b?a-b:a',a>=b?'a-b':'a').replace(/[abUDLMm]/g,c=>({a,b,U:'向上取整',D:'向下取整',L:'四舍五入',M:'最大值',m:'最小值'})[c]).replaceAll('**2','²').replaceAll('*',' × ').replaceAll('/',' ÷ ').replaceAll('%',' 取余 ').replaceAll('+',' ＋ ').replaceAll('-',' − ').replaceAll(',','，')+' = '+f.calc(a,b)
}
function vExperiment(f){
 const root=$('#vLab');
 let pair=f.base.slice(0,2),axis=0,seed=7777+f.n*901+f.k*57,trial=vVariant(f,seed,[f.base]);
 root.innerHTML=`<div class="v-summary"><span>${esc(f.result)}？</span><output></output></div><div class="v-variables">${f.inputs.map(([k,d,h,l],j)=>`<div><label for="v-value${j}">${esc(k)}</label><div class="v-pair"><input aria-label="调节${esc(k)}" data-j="${j}" type="range" step="1" min="${l}" max="${h}" value="${d}"><input id="v-value${j}" data-z="${j}" class="v-num" type="number" step="1" min="${l}" max="${h}" value="${d}" inputmode="numeric"></div></div>`).join('')}</div><div class="v-plotbar"><div class="v-ops">${f.inputs.map(([k],j)=>`<button type="button" data-axis="${j}">${esc(k)}</button>`).join('')}</div><button type="button" data-initial class="v-clear">↺ 复原</button></div><div class="v-graph"></div><p class="v-exact"></p><p class="v-shift"></p><details><summary>怎么列式</summary><p>${esc(f.hint)}</p><p class="v-formula"></p></details><div class="v-guess"><b>换一组数，先自己算</b><p class="v-trial"></p><div class="v-trialbar"><input type="text" inputmode="text" aria-label="输入整数答案" placeholder="你的答案" autocomplete="off"><button type="button" data-tally class="v-action">核对</button><button type="button" data-another>换一题</button></div><div role="status"></div></div>`;
 const el=s=>root.querySelector(s),g=el('.v-graph'),answer=el('.v-trialbar input'),status=el('[role=status]');
 const update=(remember=false)=>{
  const [a,b]=pair,v=f.calc(a,b),[name,initial,max,min]=f.inputs[axis],span=max-min;
  for(let j=0;j<2;j++){
   el('[data-j="'+j+'"]').value=pair[j];el('[data-z="'+j+'"]').value=pair[j];
   el('[data-axis="'+j+'"]').setAttribute('aria-pressed',axis===j)
  }
  const xs=Array.from(new Set([...Array.from({length:Math.min(span,200)+1},(_,i)=>min+Math.round(i*span/Math.min(span,200))),pair[axis],initial])).sort((a,b)=>a-b);
  const val=x=>axis===0?f.calc(x,b):f.calc(a,x),values=xs.map(val);
  let low=Math.min(0,...values),high=Math.max(...values,0);
  if(low===high)high++;
  const x=k=>120+438*(k-min)/span,y=t=>171-137*(t-low)/(high-low);
  let px=x(pair[axis]),py=y(v);
  let path='',dots='';
  for(let [i,z] of xs.entries()){
   let X=x(z),Y=y(values[i]);path+=(i?'L':'M')+X+' '+Y;
   if(span<29)dots+=vC(X,Y,3,vPaper,vGreen,2)
  }
  let art=vDash('M120 34H558',vFog)+vDash('M120 171H558',vFog)+vPath('M120 34V171',vSub,1.3)+vPath('M120 '+y(0)+'H558',vSub,1.4);
  for(let highlow of [low,high])art+=vT(110,y(highlow)+6,vFmt(highlow),vFit(vFmt(highlow),104,16),vSub,620,'end');
  if(low<0&&high>0&&y(0)>57&&y(0)<146)art+=vT(110,y(0)+5,'0',15,vSub,550,'end');
  art+=vPath(path,vGreen,2.8)+dots+vDash('M'+px+' 171V'+py,vBlue)+vC(px,py,9,vSun,vInk,2.6)+vT(120,202,min,16,vSub,620)+vT(558,202,max,16,vSub,620)+vT(334,202,name,vFit(name,294,17),vInk,650);
  g.innerHTML=vSvg(600,218,name+'为'+pair[axis]+' 时，结果 '+v,art,'v-curve');
  el('output').textContent=vFmt(v);
  el('.v-exact').textContent='固定'+f.inputs[1-axis][0]+'为 '+pair[1-axis]+'，拖动图上的点观察变化。'+(span>200?'连线为抽样示意，数字按实际输入计算。':'连线仅帮助看趋势，只取整数点。');
  const gap=v-f.base[2];
  el('.v-shift').textContent='初始结果 '+vFmt(f.base[2])+'　·　'+(gap===0?'当前与初始相同':(gap>0?'增加 ':'减少 ')+vFmt(Math.abs(gap)));
  el('.v-formula').textContent=vEquation(f,a,b);
  if(remember&&!vMark(f.route).tried&&(a!==f.base[0]||b!==f.base[1])){vUpdate(f,{tried:true});vBar()}
 };
 function change(j,v){axis=j;let [,,h,l]=f.inputs[j];pair[j]=Math.max(l,Math.min(h,Math.round(v)));update(true)}
 root.querySelectorAll('[data-j]').forEach(el=>el.oninput=()=>change(+el.dataset.j,+el.value));
 root.querySelectorAll('[data-z]').forEach(el=>{
  el.onchange=()=>Number.isFinite(el.valueAsNumber)?change(+el.dataset.z,+el.value):update();
  el.onkeydown=e=>{if(e.key==='Enter')el.blur()}
 });
 root.querySelectorAll('[data-axis]').forEach(el=>el.onclick=()=>{axis=+el.dataset.axis;update()});
 el('[data-initial]').onclick=()=>{pair=f.base.slice(0,2);axis=0;update()};
 const move=e=>{let r=g.getBoundingClientRect(),t=Math.min(1,Math.max(0,((e.clientX-r.left)*600/r.width-120)/438)),[,,max,min]=f.inputs[axis];change(axis,min+t*(max-min))};
 g.onpointerdown=e=>{if(e.button!==0)return;g.setPointerCapture(e.pointerId);move(e)};
 g.onpointermove=e=>{if(g.hasPointerCapture(e.pointerId))move(e)};
 function ask(){
  el('.v-trial').textContent=vExample(f,trial[0],trial[1])+'。'+f.result+'？';
  answer.value='';status.textContent=''
 }
 let attempts=0;
 function check(){
  const t=answer.value.trim().replaceAll('−','-').replaceAll(/[,，]/g,'');
  if(!/^-?\d+$/.test(t)){status.textContent='请填写一个整数。';return}
  const hit=Number(t)===trial[2];attempts++;
  status.textContent=(hit?'答对了。':attempts<2?'再试一次。'+f.hint:'再看一遍代入过程。')+(hit||attempts>=2?vEquation(f,...trial):'')
 }
 el('[data-another]').onclick=()=>{trial=vVariant(f,++seed,[f.base,trial]);attempts=0;ask();answer.focus()};
 el('[data-tally]').onclick=check;answer.onkeydown=e=>{if(e.key==='Enter')check()};
 ask();update()
}
