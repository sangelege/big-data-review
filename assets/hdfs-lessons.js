const SINGLE=0,BASE="./",FOLDER="",FILES=[],ALL=[{"cid":1573584891,"part":"HDFS概述","duration":903,"recap":["分块使机器能分担容量，副本让同一块有多个读取来源。","大文件连续读写重吞吐量，按键频繁改写要考虑数据库。","小文件增多会加重元数据和任务调度负担，按天合并是一种改进办法。"]},{"cid":1573589866,"part":"HDFS架构","duration":510,"recap":["客户端先查 NameNode，再和 DataNode 直接传输字节。","心跳表示存活与状态，块报告说明各节点持有哪些块。","每块尚有可用来源时仍可读取，目标副本数不足时还需修复。"]},{"cid":1573593681,"part":"数据存储Block","duration":420,"recap":["块数向上取整。整除时末块是满块，有余数时末块大小就是余数。","三副本的典型布局跨两架、用三台机器，第二与第三份同架异机。","DataNode 的 .meta 主要保存块校验信息，NameNode 管理全局文件和块关系。"]},{"cid":1573602044,"part":"元数据存储","duration":837,"recap":["NameNode 持久保存文件和块的关系，节点位置可由块报告重建。","恢复目录时装入镜像，按序重放未合入镜像的日志。","非 HA 的第二名称节点做检查点，HA 中的备用名称节点可追齐日志后接管。"]},{"cid":1573606088,"part":"数据读写流程","duration":404,"recap":["先申请创建，按块请求目标位置，写完再关闭文件。","正文顺着数据节点流水线前进，确认信号沿相反方向返回。","读取时先查位置，每个逻辑块取一份健康副本，再按顺序还原。"]},{"cid":1573608892,"part":"HDFS安全模式","duration":283,"recap":["安全模式允许符合条件的读取，限制新建、修改和删除。","清点对象是达到最低副本要求的逻辑块。1,000 块的 99.9% 是 999 块。","启动时还要看观察期和其他条件。长期只读需排查节点、网络及名称节点资源。"]},{"cid":1573611762,"part":"HDFS高可用","duration":292,"recap":["联邦把不同命名空间分开管理，高可用给同一个命名空间准备备用节点。","共享编辑日志要取得多数派确认，备用节点通过回放记录跟进修改。","ZKFC 配合 ZooKeeper 完成选主，接管前需确认旧主退出并追平日志。"]},{"cid":1573616767,"part":"HDFS基本用法","duration":408,"recap":["上传 put、下载 get，都按先源后目标排列路径。","ls 查看内容，cp 复制，mv 移动或改名，rm 移除。","WebHDFS 创建文件时，常规流程先获取重定向地址，再把数据交给数据节点。"]},{"cid":1573625884,"part":"HDFS运维管理","duration":871,"recap":["report 看整体，fsck 查具体块，安全模式和配额能解释部分写入失败。","集群内磁盘利用率倾斜看 Balancer，大规模文件复制看 DistCp。","名称配额含目录自身，空间配额考虑副本，快照依赖原集群的数据块。"]}],BANK={};
{
const LESSON={
hook:"一周的日志，几台服务器才装得下？",
intro:"从每天新增的校园网日志出发，决定数据交给谁、要留几份、容量不够怎样扩展。最后比较两种文件组织方式，看看数据总量相同，工作量为什么可能不同。",
steps:[
{t:18,title:"先分清存储、调度和计算",why:"老师要统计各栋宿舍的上网流量，HDFS 会直接给出排名吗？",explain:[
"HDFS 的全称是 Hadoop Distributed File System，中文叫 Hadoop 分布式文件系统。它借鉴了谷歌 GFS 的设计。用户只需给出一个文件路径，底层的内容可以分散存放在多台机器上。",
"把任务拆开。HDFS 保存日志文件，YARN 协调各台机器提供的计算资源，MapReduce 可以按宿舍楼分组并汇总流量。试卷若问经典两大核心，答 HDFS 和 MapReduce。若再问资源管理，就想起 YARN。"
],key:"先看题目里的动作。存文件找 HDFS，分资源找 YARN，做批量汇总可以用 MapReduce。"},
{t:84,title:"一台装不下，就让多台分担",why:"三台各有 4 GiB 可用空间的机器，能一起存下一个 7 GiB 的文件吗？",explain:[
"先假设只存一份。单机最大容量是 4 GiB，整个文件塞不进去。HDFS 可把文件切成许多小段，称为块。把不同的块分放到三台机器上，三台合计有 12 GiB，容纳 7 GiB 就有了可能。",
"把一台机器的硬盘换大，叫纵向扩展。加机器来一起存，叫横向扩展。HDFS 能在普通服务器上横向扩展。这里 GiB 是容量单位，1 GiB 等于 1024 MiB，后面按这一换算计算。"
],key:"分块让单个文件能跨机器存放，增加节点可以扩大集群的总容量。"},
{t:151,title:"一份内容为什么要存三遍",why:"某台机器突然断电，文件只少一块也会读不完整，怎么办？",explain:[
"假设文件包含甲、乙两块。只存一份时，保存甲的机器坏了，乙读得出来也拼不回原文。把甲分别放在三台不同的机器上，乙也这样安排，单台故障时，每一块都还有其他来源。",
"三副本表示每块总共三份。7 GiB 的原始内容约需 21 GiB 的数据空间，还要考虑校验信息等额外开销。副本能应对部分硬件故障，但如果用户误删文件，删除也会作用于这些副本，还要另做快照或独立备份。"
],key:"分块决定切成几段，副本决定每段留几份。判断文件能否读取，要逐块检查。"},
{t:204,title:"为什么适合离线批处理",why:"昨晚的日志已经收齐，如何尽量少搬运数据？",explain:[
"把昨天零点到今天零点之前的记录固定为一批，处理时有明确的输入范围，就可以做批处理。Map 阶段可从每条记录提取楼栋和流量，同一楼栋的记录随后归组，由 Reduce 汇总。",
"HDFS 可以告诉计算框架各块在哪些机器上。某台机器本地有要读的块，又有空余算力，就尽量把任务放到那里。这样几十 GiB 的日志不必先通过网络集中搬到一台机器上。",
"这叫数据本地性，它是调度偏好，资源紧张时仍可能跨机器取数。批处理说的是对一批输入完成计算，不要求所有机器在每个瞬间都执行同一步。"
],key:"就近安排计算可以降低网络传输量，HDFS 提供位置信息，计算框架利用它。"},
{t:301,title:"区分容错、高可用和扩展",why:"数据还有好几份，为什么新用户仍可能打不开文件？",explain:[
"存储节点保存内容，管理节点负责告诉你去哪里读。存储节点坏了一台，还有其他副本可读，这是数据容错。若唯一的管理节点停机，即使内容完好，新客户端也可能取不到地址。",
"为管理节点配置能接替服务的备用节点，可以缩短故障中断时间，这叫高可用。增加存储节点以容纳更多数据，则体现扩展性。排查问题时，先辨认坏的是内容、管理服务，还是容量不足。"
],key:"数据有副本、管理服务能切换、容量能扩充，分别处理三种不同的问题。"},
{t:380,title:"吞吐量与等待时间",why:"能连续读出许多日志，为什么不一定适合查一位同学的实时余额？",explain:[
"吞吐量衡量每秒能传多少数据，延迟衡量一次请求要等多久。批量扫完整个月的日志，最关心总共多久扫完。刷卡买饭需要在很短时间内查到某个人的一条记录，对单次响应更敏感。",
"HDFS 优先照顾大文件的连续读写。同一个文件同一时刻通常只有一个写入者，不允许很多人同时改它的不同位置。但不同客户端可以同时写各自的文件，读取也可以并行。"
],key:"连续处理大批数据看吞吐量，单次请求是否迅速看延迟。单写者限制针对同一个文件。"},
{t:505,title:"小文件多，麻烦在哪里",why:"1 GiB 数据拆成 1024 个文件，内容没有增加，怎么会更慢？",explain:[
"假设每块最多装 128 MiB。一个 1 GiB 文件需要 8 个块。如果改成 1024 个各 1 MiB 的独立文件，每个非空文件至少有一块，总计 1024 个块。它们不会自动挤进同一个块。",
"管理节点要为更多文件和块维护信息，占用更多内存。逐个打开这些文件、安排许多小任务，也会增加额外工作。产生多少任务还受输入切分规则影响，不能直接把块数当作所有作业的任务数。",
"小文件不必占满一个块的上限。问题主要出在管理和处理开销。比如把同一天的大量日志先合并为较大文件，再按天保存，就能明显降低文件与块的数量。"
],key:"小文件的主要代价是元数据和调度开销。数据总量相等，文件数和块数可能相差很大。"},
{t:750,title:"可以追加，能否改中间一行",why:"昨天上传的日志中有一条记录写错了，可以直接改那几个字节吗？",explain:[
"HDFS 常用的方式是顺序写入，再反复读取。已有文件可以在支持的条件下向末尾追加内容，但不能像编辑本地表格那样任意覆盖中间几行。读者仍可以定位到指定位置读取。",
"批量纠错时，可先生成含正确记录的新文件，核对完整后再更换版本。若业务必须随时按一个键找出并更新某条记录，可以考虑 HBase 等数据库，由它在文件存储上提供记录级操作。"
],key:"随机读和随机改要分开。前者可定位，后者不属于 HDFS 普通文件的写入方式。"}
],
terms:[["集群","多台计算机协同工作，向用户提供一套服务。"],["块 Block","文件按顺序切出的数据段，可以分布在不同机器上。"],["副本","同一个块的另一份完整内容。副本因子 3 表示总共三份。"],["元数据","用来管理数据的信息，例如文件名、块顺序和可用位置。"],["批处理","选定一批边界明确的输入，集中计算结果。"],["数据本地性","有条件时，让任务在已有输入数据的机器上运行。"],["吞吐量","单位时间内处理的数据总量，例如每秒读取多少 MiB。"],["延迟","从提出请求到获得响应的等待时间。"]],
labTitle:"给校园网配置一周的日志存储",
labHint:"保持三副本，用最少的服务器装下 7 天日志，再把零散日志按天合并。",
lab:function(root,done){
 root.innerHTML='<div class="h1x"><style>.h1x .setup{display:flex;flex-wrap:wrap;gap:16px;align-items:center;margin:0 0 14px}.h1x .setup label,.h1x .setup fieldset{display:grid;align-content:start;gap:8px;flex:1 1 175px;margin:0;padding:0;border:0;min-width:0}.h1x .setup input{width:100%;accent-color:var(--teal);margin:0}.h1x .setup legend{padding:0;margin:0 0 6px}.h1x .setup b,.h1x .setup legend{font-size:14px;font-weight:650}.h1x .setup .lab-actions{gap:5px}.h1x .setup button{padding:7px 12px;min-width:36px}.h1x .summary{display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:5px;font-weight:700}.h1x .fleet{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(130px,100%),1fr));gap:8px;margin:12px 0}.h1x .machine{padding:10px;background:white;border:1px solid var(--line);border-radius:9px}.h1x .machine small{display:flex;align-items:center;justify-content:space-between;gap:4px;color:var(--ink);font-size:12px}.h1x .cells{display:grid;grid-template-columns:repeat(4,1fr);gap:3px;margin-top:7px}.h1x .cells i{height:20px;background:var(--line);border-radius:3px}.h1x .cells .filled{background:var(--teal)}.h1x .legend{font-size:13px;color:var(--muted);line-height:1.6}.h1x .meter{display:grid;grid-template-columns:5em 1fr auto;gap:8px;align-items:center;font-size:14px;margin:7px 0}.h1x .track{height:10px;border-radius:4px;background:var(--soft);overflow:hidden}.h1x .track span{display:block;height:100%;background:var(--teal);min-width:2px}.h1x .comp{margin:16px 0}.h1x .lab-note{margin:14px 0}.h1x .tight{display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;margin:16px 0 8px}</style><div class="setup"><label><b>保留天数　<output data-days>7</output> 天</b><input type="range" aria-label="日志保留天数" min="1" max="10" value="7" data-days-input></label><label><b>服务器　<output data-count>3</output> 台</b><input type="range" aria-label="服务器数量" min="1" max="10" value="3" data-count-input></label><fieldset><legend>每块保留几份</legend><div class="lab-actions"><button data-copy="1">1 份</button><button data-copy="2">2 份</button><button data-copy="3">3 份</button></div></fieldset></div><div class="lab-board"><div class="summary"><span data-need></span><span data-fit></span></div><div class="fleet"></div><div class="legend">每格 1 GiB，每台 4 GiB。青色是试放的数据，灰色是空位。每天新增 1 GiB，按均衡放置估算，忽略校验文件和预留空间。</div></div><div class="tight"><b>同样的数据，怎样组织？</b><div class="lab-actions"><button data-merge="0">每 1 MiB 一个文件</button><button data-merge="1">每天合并一次</button></div></div><div class="comp"></div><div class="lab-note" role="status"></div><button data-reset>重新试验</button></div>';
 const $=s=>root.querySelector(s),days=$('[data-days-input]'),count=$('[data-count-input]');
 let copies=3,merged=false,passed=false;
 function update(){
  const d=+days.value,n=+count.value,total=copies*d,space=4*n,fit=Math.min(total,space,n*d),min=Math.max(copies,Math.ceil(total/4)),good=n>=min;
  $('[data-days]').textContent=d;$('[data-count]').textContent=n;
  root.querySelectorAll('[data-copy]').forEach(b=>b.setAttribute('aria-pressed',String(+b.dataset.copy===copies)));
  root.querySelectorAll('[data-merge]').forEach(b=>b.setAttribute('aria-pressed',String(+b.dataset.merge===+merged)));
  $('[data-need]').textContent=d+' GiB × '+copies+' 份 = '+total+' GiB';
  $('[data-fit]').textContent='总空间 '+space+' GiB · '+(good?'够用':n<copies?'不同机器不足':'差 '+(total-space)+' GiB');
  $('[data-fit]').style.color=good?'var(--teal)':'var(--amber)';
  $('.fleet').innerHTML=Array.from({length:n},(_,i)=>{const used=Math.floor(fit/n)+(i<fit%n?1:0);return '<div class="machine"><small><b>节点 '+(i+1)+'</b><span>'+used+' / 4 GiB</span></small><div class="cells" aria-hidden="true">'+Array.from({length:4},(_,j)=>'<i class="'+(j<used?'filled':'')+'"></i>').join('')+'</div></div>'}).join('');
  const blocks=d*(merged?8:1024),files=merged?d:d*1024;
  $('.comp').innerHTML='<div class="legend">块上限 128 MiB，此方案有 '+files+' 个文件、'+blocks+' 个逻辑块。下图按同一尺度比较块数。</div>'+[false,true].map((m,i)=>'<div class="meter"><span>'+(m?'已合并':'分散存')+'</span><div class="track"><span style="width:'+(m?100/128:100)+'%;background:'+(m===merged?'var(--teal)':'#9aadb4')+'"></span></div><b>'+((m?8:1024)*d)+' 块</b></div>').join('');
  let advice=n<copies?'每个块需要 '+copies+' 台不同的机器。即使总容量有余，也得先满足这个条件。':!good?'每台只能装 4 GiB。试着增加服务器，直到所有副本都放得下。':n>min?'数据已经放下。还可以尝试减少服务器数量，找到刚好满足条件的方案。':'容量和机器数都符合要求，且用的是最少机器。';
  const hit=d===7&&copies===3&&n===6&&merged;
  if(d!==7||copies!==3)advice+=' 实验目标要求保留 7 天和 3 份副本。';
  else if(good&&n===6&&!merged)advice+=' 现在按天合并文件，看看块数怎样变化。';
  $('.lab-note').textContent=hit?'配置成功。5 台只有 20 GiB，6 台可放 24 GiB，刚好跨过 21 GiB 的需求。合并后块数从 7168 降到 56，原始内容和副本总量不变。':advice;
  if(hit&&!passed){passed=true;done()}
 }
 days.oninput=count.oninput=update;
 root.querySelectorAll('[data-copy]').forEach(b=>b.onclick=()=>{copies=+b.dataset.copy;update()});
 root.querySelectorAll('[data-merge]').forEach(b=>b.onclick=()=>{merged=!!+b.dataset.merge;update()});
 $('[data-reset]').onclick=()=>{days.value=7;count.value=3;copies=3;merged=false;update()};update();
},
quiz:[
{q:"日志已经存好。要给统计任务分配计算资源，首先想到哪个组件？",a:["HDFS","YARN","MapReduce"],correct:1,why:"资源分配由 YARN 协调。HDFS 管文件，MapReduce 可以表达和执行汇总逻辑。",step:0},
{q:"忽略额外开销，12 GiB 的原始数据统一采用三副本，需要多少数据空间？",a:["36 GiB","12 GiB","48 GiB"],correct:0,why:"每份完整内容共存三次，所以 12 × 3 = 36 GiB。48 GiB 是把原件额外多算了一次。",step:2},
{q:"把统计任务安排到恰好存有输入块的机器上，最直接的好处是什么？",a:["降低文件的副本数","缩小原始文件体积","减少跨机数据传输"],correct:2,why:"数据可以就近读取，节省网络传输。改变任务位置并不修改原文件和副本设置。",step:3},
{q:"把同一天的 1024 个小文件合并成一个大文件，通常直接减轻什么负担？",a:["单条记录的更新冲突","文件和块的管理负担","多副本的空间开销"],correct:1,why:"独立文件条目变少，块数也可能显著下降。若原始字节数和副本数不变，数据本身占用的空间仍近似相同。",step:6},
{q:"下面哪项工作最符合 HDFS 的主要设计目标？",a:["每晚扫描当天全部日志","随时改写订单中间一行","多人同时编辑同一文件"],correct:0,why:"整批顺序读写可发挥高吞吐优势。按记录随机改写、多写者同时编辑同一文件，都需要其他机制支持。",step:7}
],
recap:["分块使机器能分担容量，副本让同一块有多个读取来源。","大文件连续读写重吞吐量，按键频繁改写要考虑数据库。","小文件增多会加重元数据和任务调度负担，按天合并是一种改进办法。"],
sources:[["Apache Hadoop · HDFS 架构与设计目标","https://hadoop.apache.org/docs/stable/hadoop-project-dist/hadoop-hdfs/HdfsDesign.html"],["Apache Hadoop · YARN 资源管理","https://hadoop.apache.org/docs/stable/hadoop-yarn/hadoop-yarn-site/YARN.html"],["Apache Hadoop · MapReduce 教程","https://hadoop.apache.org/docs/stable/hadoop-mapreduce-client/hadoop-mapreduce-client-core/MapReduceTutorial.html"]]
};
;const EXTRA={
 title:"四条上网日志怎样变成两条汇总结果",
 after:4,
 frames:[
 "HDFS 保存两组日志。每一行依次记着时间、楼栋和用掉的流量。先猜一猜，南楼和北楼各用了多少 MiB？",
 "运行统计程序需要处理器和内存。YARN 为应用分配这些资源，图中的虚线表示资源分配，日志内容仍然在原处。",
 "Map 是逐条提取信息。两个任务各读自己负责的记录，把每行写成「楼栋，流量」，时间在这次计算中用不到。",
 "Shuffle 把相同楼栋的值送到同一组。顺着蓝线看，南楼的 3 和 4 来自不同任务，最终归到了一起。",
 "Reduce 对每一组分别求和。南楼用了 7 MiB，北楼用了 8 MiB。两个结果加起来和开头四条记录的流量总和一致。"
 ],
 draw:function(i){
 const h=331,desc=['两组日志等待统计','YARN 分配任务所需资源','Map 提取四组楼栋与流量','按楼栋归组','Reduce 汇总南楼七、北楼八 MiB'][i];
 const ink='#344854',line='#c7d5dd',paper='#fff',light='#f5f8fa',gray='#647681',g='#198d7b',green='#dff5ea',blue='#e9f2fe',b='#3976b4',orange='#ffefdb',o='#b46116';
 const box=(x,y,w,h,f=paper,c=line,r=6)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${f}" stroke="${c}" stroke-width="1.4"/>`;
 const txt=(x,y,s,c=ink,sz=16,w=500)=>`<text x="${x}" y="${y}" dy=".35em" fill="${c}" font-size="${sz}" font-weight="${w}" text-anchor="middle">${s}</text>`;
 const seg=(x,y,X,Y,c=line,d=0)=>`<line x1="${x}" y1="${y}" x2="${X}" y2="${Y}" stroke="${c}" stroke-width="1.7" ${d?'stroke-dasharray="5 4"':''}/>`;
 const arrow=(x,y,X,Y,c=gray,d=0)=>{const t=Math.atan2(Y-y,X-x);return seg(x,y,X-7*Math.cos(t),Y-7*Math.sin(t),c,d)+`<path d="M0 0L-9 -4.4V4.4Z" fill="${c}" transform="translate(${X} ${Y}) rotate(${t*180/Math.PI})"/>`};
 let s=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 660 ${h}" role="img" aria-label="${desc}" font-family="system-ui, Microsoft YaHei, sans-serif"><rect width="660" height="${h}" fill="white"/>`;
 const header=(x,y,w,t,active)=>box(x,y,w,35,active?green:light,active?g:line)+txt(x+w/2,y+17,t,active?g:ink,16,650);
 s+=header(12,12,179,'HDFS · 日志',i===0)+header(247,12,399,i?'YARN 已分配计算资源':'YARN · 等待申请',i===1);
 s+=txt(102,81,'时间 / 楼栋 / MiB',gray,15)+txt(315,81,'Map · 提取',i===2?g:ink,16,650)+txt(567,81,i===4?'Reduce · 求和':'按楼栋归组',i>=3?g:ink,16,650);
 if(i>=1)s+=arrow(315,48,315,66,i===1?g:gray,1)+arrow(567,48,567,66,i===1?g:gray,1);
 const data=[['08:05','南楼',3],['08:06','北楼',2],['08:07','南楼',4],['08:09','北楼',6]];
 for(let k=0;k<2;k++){
  const y=103+k*106;
  s+=box(12,y,179,90,i===0?green:paper,i===0?g:line)+seg(20,y+45,183,y+45);
  for(let j=0;j<2;j++){
   let [time,name,val]=data[k*2+j],cy=y+23+j*44;
   s+=txt(49,cy,time,gray,16)+txt(112,cy,name)+txt(165,cy,val,ink,17,600);
   if(i>=2){s+=box(247,cy-19,136,38,j?orange:blue,j?o:b)+txt(315,cy,name+'，'+val,j?o:b,16,600)}
  }
  if(i<2)s+=box(247,y,136,90,i?green:light,i?g:line)+txt(315,y+45,i?'已获资源':'等待资源',i?g:gray);
  s+=arrow(195,y+45,241,y+45,i===2?g:line);
  const c=k?o:b;
  s+=box(489,y,157,90,i===4?green:i===3?(k?orange:blue):light,i===4?g:i===3?c:line);
  if(i<3)s+=txt(567,y+45,'等待分组',gray);
  else s+=txt(567,y+24,k?'北楼':'南楼',i===4?g:c,17,650)+txt(567,y+60,i===3?(k?'[ 2, 6 ]':'[ 3, 4 ]'):(k?'2 + 6 = 8':'3 + 4 = 7'),ink,18,650);
 }
 if(i>=3){
  s+=arrow(388,126,483,126,b)+arrow(388,276,483,276,o)+arrow(388,170,483,233,o)+arrow(388,232,483,170,b);
 }else{s+=arrow(388,148,483,148,line,1)+arrow(388,254,483,254,line,1)}
 s+=txt(330,318,i===4?'校对总量　3 + 2 + 4 + 6 = 7 + 8 = 15 MiB':i>=2?'蓝色为南楼，橙色为北楼，流量单位为 MiB':'图中上、下两组日志可由两个任务分别处理',gray,15);
 return s+'</svg>';
 },
 tableTitle:"同样是 1 GiB，为什么管理成本相差很大",
 tableAfter:7,
 table:[["比较项","合成一个大文件","分成 1024 个小文件"],["单个文件大小","1024 MiB","1 MiB"],["文件条目数","1","1024"],["逻辑块数（每块上限 128 MiB）","8","1024"],["三副本的块副本数","24","3072"],["仅计算正文的副本总量","3 GiB","3 GiB"]],
 qa:[
 ["既然要靠近数据计算，为什么归组时还有网络传输？","任务可以在本机读日志，但两个任务都读到了南楼的数据。要合计南楼流量，散落的结果就要汇合。就近读能减少搬运原始日志的开销，后面仍可能交换中间结果。"],
 ["表里同样都是 3 GiB，为何集群还可能提前装不下？","正文的三份内容一样多，小文件却需要更多目录条目、块记录和本地校验文件。若 NameNode 的内存先吃紧，磁盘即使还有空间，新增文件也会变得困难。"],
 ["追加日志时，后来发现一行写错了怎么办？","可以在后面追加一条更正记录，并让统计程序识别更正关系。也可以离线整理出一个新版本文件。如果对同一条记录需要频繁按键修改，可考虑使用 HBase。"]
 ]
};
;LESSON.extra=EXTRA;LESSON.cap=deviceKit.subtitles?.[0]||[];BANK[1]=LESSON;
}
{
const LESSON={
hook:"一台数据节点掉线，文件还能读完吗？",
intro:"跟着一个 129 MiB 的文件走进 HDFS。你会先找出管理者和存储者，再亲手换一条读取路径，分清服务可用、文件可读和副本齐全三种状态。",
steps:[
{t:16,title:"先读懂架构图的三种角色",why:"一台电脑要打开集群里的文件，应该先联系谁？",explain:[
"运行读取程序的电脑扮演客户端。它知道路径，比如 /log/day1，却不知道内容分布在哪些机器上。第一步要向名称节点 NameNode 查询文件信息和可读取的位置。",
"数据节点 DataNode 在本机保存实际内容。拿到位置后，客户端直接从数据节点读取字节。画图时把“查地址”和“传正文”分成两条线，正文不需要经过名称节点转发。"
],key:"客户端先向 NameNode 查位置，再直接向 DataNode 取内容。"},
{t:52,title:"管理服务也要有人接替",why:"如果查询地址的服务本身坏了，多存几份文件有用吗？",explain:[
"只有一台 NameNode 时，存储节点可能都好好的，新客户端却查不到文件地址。这叫单点故障。配置高可用 HA 后，通常能看到一台正在提供服务的 Active 和一台或多台待命的 Standby。",
"备用节点平时同步管理信息。主节点故障后，要先确保旧主不再写入，备用节点追上最新记录，再由它接替服务。自动切换需要额外配置。备用名称节点与负责合并检查点的 SecondaryNameNode 也要分清。"
],key:"管理服务靠主备切换维持可用，文件内容靠块副本保留。两条保护路径各管一件事。"},
{t:122,title:"从文件到块，再到副本",why:"129 MiB 的文件切成两块，三副本下究竟有几个块？",explain:[
"设块大小上限为 128 MiB，先得到 A 块 128 MiB，再得到 B 块 1 MiB。对用户来说仍是一个文件。读出来时，只要按 A、B 的先后顺序拼接，就能还原这 129 MiB。",
"若副本因子为 3，A 会保留三份，B 也保留三份。文件的逻辑块数是 2，数据节点上的块副本共 6 份。一次正常读取各取一份即可，读完 A 不必再读取另外两份 A。"
],key:"按内容区分逻辑块，按实际存放次数计算副本。读完整文件需要每个逻辑块各有一份可读。"},
{t:239,title:"沿着一次上传看分工",why:"上传 10 GiB 的文件，会在 NameNode 里存下 10 GiB 的正文吗？",explain:[
"先算块数。1 GiB 等于 1024 MiB，10 GiB 就是 10240 MiB。按 128 MiB 分块，得到 80 个逻辑块。若全部达到三副本，则共有 240 份块副本，正文约占 30 GiB。",
"客户端先申请创建文件，再为要写入的块获取目标数据节点。数据沿节点之间的写入管道传递，逐步形成多个副本。客户端可以边读边写，无须事先在自己电脑上切出 80 个小文件。",
"NameNode 协调写入并维护目录、文件与块的关系。DataNode 才负责把各块的内容保存到磁盘。把这两种职责分开，大批正文就不必都挤过同一台管理节点。"
],key:"NameNode 负责批准和定位，DataNode 负责保存块，客户端组织实际传输。"},
{t:304,title:"两张表才能找回文件",why:"管理节点知道有 80 个块，为什么还需要知道每个块的编号和顺序？",explain:[
"第一张表回答“文件由谁组成”。例如 /log/day1 依次由 A、B 两块组成。若只知道共有两块，却不知道是哪两个块、谁排在前面，就无法还原原文件。文件到有序块列表的关系必须能持久恢复。",
"第二张表回答“这些块现在在哪儿”。例如 A 在节点 1、2、3，B 在节点 2、3、4。节点会更换，副本也会移动。NameNode 在内存中维护当前位置，并可根据 DataNode 的块报告重新建立这部分映射。"
],key:"文件到有序块列表决定怎样拼，块到数据节点列表决定去哪里取。"},
{t:372,title:"心跳和块报告分开记",why:"每次汇报自己还在线，都要把磁盘上的所有块名重发一遍吗？",explain:[
"心跳是数据节点发给名称节点的周期性状态消息，可以携带存储容量、负载等信息。常见配置中间隔为 3 秒。一次心跳迟到可能只是网络抖动，管理者要结合超时策略判断节点状态。",
"完整块报告列出节点拥有的块，增量报告补充新接收、删除等变化。视频把几种上报过程连在一起讲，做题要拆分。心跳频率与完整块报告频率各自配置，不会每隔 3 秒重发一整份块清单。"
],key:"判断存储节点是否活跃看心跳，重建块位置主要看块报告。"},
{t:444,title:"从掉线到补齐副本",why:"故障后文件还读得出来，为什么系统还要继续复制？",explain:[
"A 块原来在节点 1、2、3。节点 1 掉线，访问失败的客户端可以换到节点 2 或 3。此时 A 仍能读取，但在线副本只剩两份，和目标三份相比少了一份。",
"当管理节点确认副本不足，且有合适的目标机器和可用空间时，会安排健康节点把 A 复制到另一台机器。复制完成并上报之后，副本才算补齐。如果最后一份可用内容也丢了，单靠文件名和块编号无法重建正文。"
],key:"可读只需要每块至少一份可用，达到目标冗余则要看每块的健康副本数量。"}
],
terms:[["客户端 Client","发起文件操作的程序，负责查询地址并实际传输文件内容。"],["名称节点 NameNode","管理目录、文件属性、块顺序和副本位置的服务。"],["数据节点 DataNode","保存块并向客户端提供数据，同时向管理节点汇报状态。"],["高可用 HA","预先配置冗余管理服务及切换机制，缩短单点故障造成的停机时间。"],["Active / Standby","当前负责服务的主节点与随时准备接替的备用节点。"],["心跳 Heartbeat","数据节点周期发送的存活与状态消息。"],["块报告 Block Report","数据节点上报的块清单或相关变化，帮助管理者维护位置。"],["补副本","把已有的健康副本复制到符合要求的其他节点，恢复目标冗余。"]],
labTitle:"抢修一次中断的读取",
labHint:"先查询地址，再让节点 1 离线。点选其余节点，按 A、B 的顺序读回文件，最后补齐副本。",
lab:function(root,done){
 root.innerHTML='<div class="h2x"><style>.h2x .map{display:grid;grid-template-columns:1fr 1fr;gap:10px}.h2x .tile{padding:12px;background:#fff;border:1px solid var(--line);border-radius:10px;min-width:0}.h2x .tile b{font-size:15px}.h2x .sm{display:block;font-size:13px;line-height:1.6;color:var(--muted);overflow-wrap:anywhere}.h2x .parts{display:grid;grid-template-columns:1fr 1fr;gap:4px;margin-top:9px}.h2x .parts i{padding:6px 3px;text-align:center;border-radius:5px;font-size:13px;font-style:normal;font-weight:650;white-space:nowrap}.h2x .parts .empty{border:1px dashed #b8cbcf;color:var(--muted)}.h2x .a{color:#00645c;background:#c9eee8}.h2x .b{color:#714211;background:#ffebc7}.h2x .route{padding:9px 4px;text-align:center;line-height:1.5;font-size:13px;font-weight:600;color:var(--teal)}.h2x .grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(125px,100%),1fr));gap:8px}.h2x .grid button{background:#fff;display:grid;align-content:start;gap:5px;white-space:normal;text-align:left;padding:12px;min-width:0;line-height:1.4;color:var(--ink)}.h2x .grid .parts{margin:3px 0}.h2x .grid button:disabled{opacity:1;cursor:default}.h2x .grid button.dead{border-style:dashed;background:#f9f2e9}.h2x .grid button.dead .parts{opacity:.5;text-decoration:line-through}.h2x .grid button.used{border:1px solid var(--teal);box-shadow:inset 0 -3px var(--teal)}.h2x .grid button:not(:disabled):hover{border-color:var(--teal);background:#f2fffb}.h2x .health{display:flex;gap:5px 16px;flex-wrap:wrap;font-size:13px;line-height:1.7;margin-top:12px}.h2x .lab-note{margin:12px 0}.h2x .lab-actions{margin-top:12px}.h2x .lab-actions button:disabled{opacity:.5}.h2x .minor{font-size:13px;color:var(--muted);line-height:1.7;margin-top:10px}.h2x .tile .sm{margin-top:4px}.h2x{container-type:inline-size}@container(max-width:450px){.h2x .map{grid-template-columns:1fr}.h2x .grid{grid-template-columns:1fr 1fr}.h2x .grid button{padding:8px}.h2x .tile{padding:9px}}</style><div class="lab-board"><div class="map"><div class="tile"><b>客户端</b><span class="sm">/log/day1 · 129 MiB</span><div class="parts" data-buf></div></div><div class="tile"><b>NameNode</b><span class="sm" data-index></span></div></div><div class="route"></div><div class="grid"></div><div class="health"></div></div><div class="lab-actions"><button data-locate>① 查询地址</button><button data-down>② 节点 1 离线</button><button data-repair>④ 补齐副本</button><button data-reset>重新开始</button></div><div class="lab-note" role="status"></div><div class="minor">③ 直接点上图的节点读取。色块表示副本存在，宽度不代表大小。为了看清过程，这里把故障检测和自动补副本改成手动推进。</div></div>';
 const $=s=>root.querySelector(s),loc=$('[data-locate]'),down=$('[data-down]'),repair=$('[data-repair]'),fleet=$('.grid');
 let phase,read,last,passed=false,route;
 fleet.innerHTML=[1,2,3,4].map(n=>'<button data-node="'+n+'"></button>').join('');
 function draw(msg){
  const ac=phase<2?[1,2,3]:phase===2?[2,3]:[2,3,4],bc=[2,3,4];
  $('[data-index]').innerHTML=phase?'文件顺序　A → B<br>A 的位置　'+ac.join('、')+'<br>B 的位置　'+bc.join('、'):'点击查询，查看块的顺序和副本地址。';
  $('[data-buf]').innerHTML=['A','B'].map((v,i)=>'<i class="'+(read>i?v.toLowerCase():'empty')+'">'+(read>i?'✓ '+v:'待收 '+v)+'</i>').join('');
  $('.route').textContent=route;
  fleet.querySelectorAll('button').forEach((b,i)=>{
    const n=i+1,dead=n===1&&phase>=2,a=ac.includes(n)||dead,b2=bc.includes(n),next=read===0?'A':'B';
    b.disabled=dead||phase!==2||read===2;b.className=dead?'dead':last===n?'used':'';
    b.innerHTML='<b>节点 '+n+'</b><div class="parts"><i class="'+(a?'a':'empty')+'">'+(a?'A':'—')+'</i><i class="'+(b2?'b':'empty')+'">'+(b2?'B':'—')+'</i></div><span class="sm">'+(dead?'已离线':phase===2&&read<2?'尝试读取 '+next:phase===3&&n===4?'新收 A 副本':'在线')+'</span>';
  });
  $('.health').innerHTML='<b>A · 128 MiB　'+ac.length+'/3 份</b><b>B · 1 MiB　3/3 份</b><span>收到 '+[0,128,129][read]+' / 129 MiB</span>';
  loc.disabled=phase!==0;down.disabled=phase!==1;repair.disabled=phase!==2||read!==2;
  [loc,down,repair].forEach(x=>x.classList.toggle('primary',!x.disabled));
  $('.lab-note').textContent=msg;
 }
 function start(){phase=0;read=0;last=0;route='先向管理节点查询 /log/day1 的位置';draw('先看底部四台 DataNode。A 和 B 各有三份。客户端只知道文件名，需要先取回地址。')}
 loc.onclick=()=>{phase=1;route='客户端 ⇄ NameNode　查询并返回位置';draw('已经拿到 A、B 的地址，但还没有收到文件内容。现在让保存 A 的节点 1 离线，看看地址表有什么变化。')};
 down.onclick=()=>{phase=2;route='节点 1 心跳超时，管理节点更新可用位置';draw('A 的可用副本降到了两份。请点一台在线且持有 A 的机器，直接把 A 读到客户端。')};
 fleet.querySelectorAll('button').forEach(b=>b.onclick=()=>{
  const n=+b.dataset.node;
  if(phase!==2||read>=2||n===1)return;
  if(read===0&&n===4){route='节点 4 只有 B，客户端还需要 A';draw('这里暂时没有 A。看 NameNode 的位置表，换一台持有 A 的机器再试。');return}
  last=n;route='节点 '+n+' → 客户端　传送 '+(read===0?'A · 128 MiB':'B · 1 MiB');read++;
  draw(read===1?'客户端已有 A。现在点击任一持有 B 的在线节点，补上最后 1 MiB。可以沿用刚才的节点。':'129 MiB 已全部收到。A 只有两份可用，仍未达到目标。点“补齐副本”，让系统恢复三份。')
 });
 repair.onclick=()=>{phase=3;last=4;route='节点 2 → 节点 4　复制 A，再上报新位置';draw('抢修完成。A 和 B 现在各有三份在线副本。客户端在补副本之前就已经读完，说明能读和达到目标副本数是两件事。');if(!passed){passed=true;done()}};
 $('[data-reset]').onclick=start;start();
},
quiz:[
{q:"客户端已经拿到一组有效的块地址。下一步从哪里获取文件正文？",a:["向名称节点取数据","向资源管理器取数据","向数据节点取数据"],correct:2,why:"NameNode 管位置，DataNode 存储并传送实际字节。资源管理器负责计算资源，不负责返回文件块。",step:0},
{q:"配置正常的主备架构中，Active 故障后谁能接替管理服务？",a:["已同步的 Standby","最空闲的 DataNode","正在运行的客户端"],correct:0,why:"备用名称节点跟踪管理状态，具备切换条件时可接替。数据节点即便有全部文件内容，也没有完整管理职责。",step:1},
{q:"10 GiB 文件按 128 MiB 分块，副本因子为 3，逻辑块数和块副本总数分别是多少？",a:["80 和 80","80 和 240","240 和 720"],correct:1,why:"10 × 1024 ÷ 128 = 80。逻辑上仍是 80 块，每块存三份才得到 240 个块副本。",step:3},
{q:"名称节点重启后，要重新知道各台数据节点保存了哪些块，主要依靠什么？",a:["客户端的读写历史","每个文件的路径名","数据节点的块报告"],correct:2,why:"块报告提供实际存放信息。心跳侧重在线状态和资源情况，文件名本身也不能说明副本现在在哪。",step:5},
{q:"某文件包含 A、B 两块，目标三副本。A 有一份在线，B 有三份在线，其余条件正常。如何判断？",a:["文件可读，A 需补副本","文件不可读，先补齐 A","文件可读，无需再修复"],correct:0,why:"两块都还有来源，所以可以完整读取。A 已低于目标，必须尽快从最后一份健康内容复制，降低后续风险。",step:6}
],
recap:["客户端先查 NameNode，再和 DataNode 直接传输字节。","心跳表示存活与状态，块报告说明各节点持有哪些块。","每块尚有可用来源时仍可读取，目标副本数不足时还需修复。"],
sources:[["Apache Hadoop · HDFS 节点及通信","https://hadoop.apache.org/docs/stable/hadoop-project-dist/hadoop-hdfs/HdfsDesign.html"],["Apache Hadoop · 主备切换与共享编辑日志","https://hadoop.apache.org/docs/stable/hadoop-project-dist/hadoop-hdfs/HDFSHighAvailabilityWithQJM.html"],["Apache Hadoop 3.4.1 · HDFS 默认配置","https://raw.githubusercontent.com/apache/hadoop/rel/release-3.4.1/hadoop-hdfs-project/hadoop-hdfs/src/main/resources/hdfs-default.xml"]]
};
;const EXTRA={
 title:"一台数据节点失联后，缺少的副本怎样补回来",
 after:7,
 frames:[
 "四台 DataNode 都在给 NameNode 发送心跳，表示自己仍在运行。上方的管理者知道文件先读 A 再读 B，这里先不展开块的存放位置。",
 "把各台机器的块报告合起来，管理者就知道 A 在 1、2、3 号，B 在 2、3、4 号。报告传递的是块清单，正文仍留在下方。",
 "节点 1 长时间没有心跳，管理者在超时后把它排除出可用位置。A 少了一份，但只要能顺利读出 A 和 B，文件仍然完整可读。",
 "管理者发现 A 只剩两份，安排持有 A 的节点 2 补一份给节点 4。虚线向下表示下达任务，底部实线表示块内容的实际流向。",
 "节点 4 保存好 A 后，上报新增的块。管理者更新位置表。此时 A 和 B 都有三份在线副本，整个过程中没有把 A 的正文传给管理者。"
 ],
 draw:function(i){
 const h=337,desc=['各节点通过心跳报告存活','根据块清单重建位置','节点一掉线，A 只剩两份','节点二把 A 传到节点四','上报新位置，A 恢复三份'][i];
 const ink='#344854',line='#c7d5dd',paper='#fff',light='#f5f8fa',gray='#647681',g='#198d7b',green='#dff5ea',blue='#e9f2fe',b='#3976b4',orange='#ffefdb',o='#b46116';
 const box=(x,y,w,h,f=paper,c=line,r=6)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${f}" stroke="${c}" stroke-width="1.4"/>`;
 const txt=(x,y,s,c=ink,sz=16,w=500)=>`<text x="${x}" y="${y}" dy=".35em" fill="${c}" font-size="${sz}" font-weight="${w}" text-anchor="middle">${s}</text>`;
 const seg=(x,y,X,Y,c=line,d=0)=>`<line x1="${x}" y1="${y}" x2="${X}" y2="${Y}" stroke="${c}" stroke-width="1.7" ${d?'stroke-dasharray="5 4"':''}/>`;
 const arrow=(x,y,X,Y,c=gray,d=0)=>{const t=Math.atan2(Y-y,X-x);return seg(x,y,X-7*Math.cos(t),Y-7*Math.sin(t),c,d)+`<path d="M0 0L-9 -4.4V4.4Z" fill="${c}" transform="translate(${X} ${Y}) rotate(${t*180/Math.PI})"/>`};
 let s=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 660 ${h}" role="img" aria-label="${desc}" font-family="system-ui, Microsoft YaHei, sans-serif"><rect width="660" height="${h}" fill="white"/>`;
 const xs=[87,249,411,573],lost=i>=2;
 s+=box(14,10,632,98,light,line,9)+txt(113,34,'NameNode',ink,18,680)+txt(113,63,'文件顺序',gray,15)+txt(113,86,'A  →  B',ink,17,620);
 for(let k=0;k<2;k++){
  const y=19+k*39,active=i===1||(!k&&i>=2),warn=!k&&(i===2||i===3);
  s+=box(210,y,419,33,warn?orange:active?green:paper,warn?o:active?g:line,4);
  s+=txt(268,y+16,(k?'B':'A')+' 的位置',ink,15,620);
  s+=txt(419,y+16,!i?'待收集':k||i===4?'2、3、4':lost?'2、3':'1、2、3',warn?o:i?ink:gray,16,600);
  s+=txt(572,y+16,i?warn?'缺 1 份':'3 / 3 份':'—',warn?o:i?g:gray,15,600);
 }
 for(let k=0;k<4;k++){
   const x=xs[k],dead=!k&&lost,focus=i<=1||dead||i===3&&(k===1||k===3)||i===4&&k===3;
   const action=!i?'心跳':i===1?(k===0?'报告 A':k===3?'报告 B':'报告 A、B'):dead?'已超时':i===3&&k===1?'安排复制':i===4&&k===3?'新增 A':'';
   const c=dead?o:i===3?b:g;
   if(action){
    if(dead){s+=seg(x,114,x,177,o,1)+seg(x-6,122,x+6,134,o)+seg(x+6,122,x-6,134,o)}
    else if(i===3)s+=arrow(x,112,x,179,c,1);
    else s+=arrow(x,179,x,112,c,i===0);
    s+=box(x-55,137,110,22,paper,paper,0)+txt(x,148,action,c,15,600)
   }
   s+=box(x-73,184,146,90,dead?'#fff8f0':focus?green:light,dead?o:focus?g:line);
   s+=txt(x,207,'节点 '+(k+1)+(dead?' · 离线':''),dead?o:ink,16,620);
   const hasA=k!==3||i===4,hasB=k!==0;
   for(let v=0;v<2;v++){
    let here=v?hasB:hasA,xx=x+(v?31:-31),pending=i===3&&k===3&&!v;
    s+=box(xx-25,227,50,34,dead?light:here?(v?orange:blue):paper,dead?line:here?(v?o:b):line,4);
    s+=txt(xx,244,here?(v?'B':'A'):pending?'接收':'—',dead?gray:here?(v?o:b):pending?b:gray,pending?15:17,620);
    if(dead&&here)s+=seg(xx-24,260,xx+24,228,o)
   }
 }
 if(i===3){
  s+=`<path d="M218 274V305H542V289" fill="none" stroke="${b}" stroke-width="2"/>`+arrow(542,290,542,276,b);
  s+=box(305,291,150,27,paper,paper,0)+txt(380,304,'传输 A 的内容',b,16,650);
 }else s+=txt(330,305,['心跳回答「还在线吗？」','块报告回答「存了哪些块？」','A 还可以从节点 2 或节点 3 读取','','三台在线节点各有 A、B 两个块'][i],i===2?o:g,16,620);
 return s+'</svg>';
 },
 tableTitle:"沿着一次读取区分管理消息和文件内容",
 tableAfter:5,
 table:[["信息或数据","主要传递方向","解决的问题"],["路径与打开请求","客户端 → NameNode","有没有这个文件，有权读取吗？"],["有序块和候选位置","NameNode → 客户端","按什么顺序去哪里读？"],["文件正文","DataNode → 客户端","这一段的实际内容是什么？"],["心跳和状态","DataNode → NameNode","节点是否活跃，资源如何？"],["块报告","DataNode → NameNode","哪些块现存于这台机器上？"]],
 qa:[
 ["为何选节点 4 补 A，而不让节点 3 多放一份？","节点 3 已有 A。如果两份都挤在同一台机器上，一次掉线就会同时失去它们。图中只有节点 4 在线且没有 A，设它的剩余空间等条件合格，就可作为目标。"],
 ["客户端已经读到 A 了，它能代替集群补副本吗？","读到本地的字节只供应用使用。系统补副本要由管理者选择合适的存储节点，由数据节点之间复制并上报，其他客户端才能查询到这个新来源。"],
 ["修复刚完成，原来的节点 1 又恢复了怎么办？","如果旧副本仍然有效，上报后可能暂时有四份 A。系统会依据实际副本数、目标值和放置条件处理多余副本，不需要用户手动进入磁盘删文件。"]
 ]
};
;LESSON.extra=EXTRA;LESSON.cap=deviceKit.subtitles?.[1]||[];BANK[2]=LESSON;
}
{
const LESSON={
hook:"129 MiB 切成两块，末块占多大？",
intro:"先用三个数字算清逻辑块、末块和副本空间，再扮演一次分配节点的 NameNode。把同一块的三份内容放到机架上，亲眼检验断电后还能从哪里读。",
steps:[
{t:0,title:"文件按多大的单位切开",why:"一份文件存在许多台机器上，系统按什么单位安排存放？",explain:[
"HDFS 把文件划分为按顺序编号的块，英文叫 Block。块是文件分布和复制的基本单位。块的大小和一条日志有多长无关，记录甚至可能跨越块的边界。",
"本课使用常见的 128 MiB 作为每块的上限。配置项是 dfs.blocksize，128 MiB 等于 134217728 字节。旧题可能沿用早期的 64 MiB，实际考试计算时应优先采用题目明确给出的数值。"
],key:"先从题面找块大小，再做计算。128 MiB 是常见配置值，创建文件时可以指定其他大小。"},
{t:24,title:"块越大越好吗",why:"把一个文件从 128 MiB 一块，改成 64 MiB 一块，会多出文件吗？",explain:[
"拿一个 512 MiB 文件试算。按 128 MiB 切成 4 块，按 64 MiB 切成 8 块。文件路径仍然只有一个，改变的是内部块数。更多的块通常要维护更多块信息，管理开销也会上升。",
"块较大时，连续读取一次能覆盖更多字节，但按块切分的计算任务可能更少，每个任务承担的数据也更多。恰好一个块对应一个任务只是一种常见近似，实际任务数量还取决于计算框架怎样划分输入。"
],key:"文件数和内部块数要分开计算。调块大小需要兼顾管理开销和可并行处理的粒度。"},
{t:60,title:"末块只存实际剩余内容",why:"有一点余数就多算一块，那么它也会占满整个块的空间吗？",explain:[
"以 129 MiB 为例，前 128 MiB 用掉一个块，只剩 1 MiB，再单独放一块。多出来的是一个块记录。末块的文件正文仍只有 1 MiB，HDFS 不会用 127 MiB 的空白把它补满。",
"对非空文件，先把文件大小除以块上限，有余数就把整数商加一，这叫向上取整。末块大小等于文件大小减去前面完整块的总大小。256 MiB 恰好填满两块，末块是 128 MiB，不会出现第三个空块。",
"若每块都存三份，129 MiB 的文件有 2 个逻辑块、6 份块副本，正文占用约 129 × 3 = 387 MiB。估算时忽略校验和及文件系统开销。空文件通常只需目录项，数据块数为 0。"
],key:"非空文件的块数向上取整，末块按剩余字节计。估算副本正文空间时直接用原文件大小乘副本因子。"},
{t:140,title:"第一份放在哪台机器",why:"两台机器看上去都能存，怎样理解“就近”这个原则？",explain:[
"机架是把多台服务器放在一起的设备架。架内的机器通常能通过同一台交换机通信，跨机架通信需要经过更多网络设备。系统识别这种拓扑结构后，就能在安排副本时考虑通信路径和故障范围。",
"若写入程序本身运行在符合条件的数据节点上，常见默认策略优先选本机。若它在集群外，就会按网络位置和可用条件选合适节点。视频用“选空闲节点”说明取舍，但实际并不保证选中全局最空闲的机器。"
],key:"第一份尽量靠近写入者，还要满足节点状态、空间和存储策略等条件。"},
{t:246,title:"第二份跨机架，第三份换主机",why:"三份都在不同的机器上，为什么还要检查它们属于哪一个机架？",explain:[
"假设 A 架有 A1、A2 两台机器，B 架有 B1、B2。第一份先存在 A1，第二份可以选 B1。若 A 架的供电或交换机故障，B 架还有来源。把所有副本塞进同一架，整架故障时风险就会集中。",
"常见三副本写入策略把第三份放在第二份所在机架的另一台机器，例如 B2。这样三份跨两个机架，写入管道从 A1 到 B1 跨架一次，再从 B1 到 B2 在同架内传输。",
"这条规则讨论的是同一个块的三个副本。下一个逻辑块还要重新选位置。它也是有足够合格节点且正确配置机架信息时的典型策略，其他放置策略或资源不足时，实际分布可能不同。"
],key:"同一块的三份内容放在三台不同机器上，典型布局为一架一份、另一架两份。"},
{t:324,title:"在 DataNode 磁盘上找什么",why:"为什么在本地磁盘看到的是 blk 开头的文件，找不到上传时的名字？",explain:[
"客户端看到的路径属于 HDFS。数据节点把收到的块保存在本地文件系统，存储目录可通过 dfs.datanode.data.dir 配置。以 BP- 开头的目录对应块池，可以容纳很多 HDFS 文件的数据块。",
"本地形如 blk_825 的文件存放某块的实际字节，附近可能有 blk_825_1001.meta。后者主要含校验信息和相关头部，用于发现内容损坏。它无法告诉你整个 HDFS 文件由哪些块组成。",
"文件路径、权限和有序块列表由 NameNode 管理。看到名称相似的“元数据”，要先确认题目问的是整个文件系统的目录信息，还是数据节点上这一份块的校验信息。"
],key:"文件系统的管理信息看 NameNode。DataNode 本地的 blk 文件存数据，配套 .meta 文件主要存校验信息。"}
],
terms:[["MiB","二进制容量单位，1 MiB 等于 1024 × 1024 字节。"],["逻辑块","从原文件按顺序切出的独立数据段，同一段存三份仍算一个逻辑块。"],["副本因子","希望每一个逻辑块保留的副本总数。"],["向上取整","有余数就进一，恰好整除时保持原来的商。"],["机架 Rack","一组可能共用供电和网络设备的服务器，存在一起掉线的可能。"],["机架感知","让系统知道哪些节点同架，在选读写位置时考虑这种关系。"],["校验和","按数据计算出的检验值，读取时可用来发现内容损坏。"]],
labTitle:"切分文件，再给末块选三个位置",
labHint:"先调节文件大小看末块变化，再从写入者 A1 开始放置三份副本，最后模拟一个有副本的机架断电。",
lab:function(root,done){
 root.innerHTML='<div class="h3x"><style>.h3x{container-type:inline-size}.h3x .pair{display:grid;grid-template-columns:1fr 1fr;gap:10px 25px;align-items:start}.h3x .pair fieldset,.h3x .pair label{margin:0;padding:0;border:0;min-width:0}.h3x .pair b,.h3x .pair legend{font-size:14px;font-weight:650;margin:0 0 7px;padding:0;display:block}.h3x .pair input{display:block;width:100%;accent-color:var(--teal);margin:8px 0 12px}.h3x .pair button{padding:6px 9px;font-size:14px}.h3x .lab-board{margin:12px 0}.h3x .strip{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(118px,100%),1fr));gap:8px}.h3x .part{font-size:13px;line-height:1.6;color:var(--ink)}.h3x .slot{border-radius:4px;overflow:hidden;background:#dce6e9;height:18px;margin-bottom:3px}.h3x .slot span{display:block;height:100%;background:var(--teal);min-width:1px}.h3x .tail .slot span{background:#c58026}.h3x .tail{font-weight:700;color:var(--amber)}.h3x .numbers{border-top:1px solid var(--line);padding-top:9px;margin-top:10px;display:flex;gap:5px 15px;flex-wrap:wrap;font-size:14px;line-height:1.7}.h3x .sm{font-size:13px;line-height:1.65;color:var(--muted)}.h3x .racks{display:grid;grid-template-columns:repeat(3,1fr);gap:10px;margin:10px 0}.h3x .rack{padding:10px;background:var(--soft);border:1px solid var(--line);border-radius:10px;display:grid;gap:8px;min-width:0}.h3x .rack b{font-size:14px;display:flex;justify-content:space-between;gap:4px;flex-wrap:wrap}.h3x .rack small{font-size:12px;font-weight:400}.h3x .rack button{padding:8px 5px;line-height:1.55;font-size:14px;width:100%;min-width:0;white-space:normal}.h3x .rack button span{display:block;font-size:12px}.h3x .rack .lost{color:#85511c;background:#fff0dd;border:1px dashed var(--amber);text-decoration:line-through}.h3x .rack.offline{background:#fff6ea;border-style:dashed}.h3x .rack .power{padding:6px;font-size:13px;color:var(--amber)}.h3x .rack .power:disabled{opacity:.55}.h3x .pick{font-weight:650;font-size:15px}.h3x .lab-note{margin:12px 0}.h3x .route{font-size:14px;line-height:1.8;color:var(--teal);font-weight:650}.h3x .pair .lab-actions{gap:5px}@container(max-width:525px){.h3x .pair{grid-template-columns:1fr}.h3x .rack{padding:7px;gap:6px}.h3x .racks{gap:5px}.h3x .rack b,.h3x .rack .power{font-size:12px}.h3x .rack b{justify-content:center}.h3x .rack b small{width:100%;text-align:center}.h3x .rack button{padding:6px 1px}}</style><div class="pair"><label><b>文件大小　<output></output> MiB</b><input type="range" min="1" max="512" value="129" aria-label="文件大小，单位 MiB"></label><fieldset><legend>每块上限 · MiB</legend><div class="lab-actions"><button data-size="64">64</button><button data-size="128">128</button><button data-size="256">256</button></div></fieldset></div><div class="lab-actions"><button data-file="128">128 MiB</button><button data-file="129">129 MiB</button><button data-file="300">300 MiB</button></div><div class="lab-board"><div class="strip"></div><div class="numbers"></div><div class="sm">每条表示一个逻辑块，橙色标出末块，灰色仅表示未用的上限。按三副本估算正文，忽略其他开销。</div></div><div class="pick"></div><div class="sm">写入程序在 A1 上，各节点均有空间。请按典型三副本策略依次选择节点。</div><div class="racks"></div><div class="route"></div><div class="lab-note" role="status"></div><div class="lab-actions"><button data-clear>重新放置</button><button data-reset>恢复初始参数</button></div></div>';
 const $=s=>root.querySelector(s),rng=$('input'),all=s=>[...root.querySelectorAll(s)];
 let size=128,positions=[],off='',passed=false;
 $('.racks').innerHTML=['A','B','C'].map(r=>'<div class="rack" data-rack="'+r+'"><b>机架 '+r+' <small>在线</small></b>'+[1,2].map(i=>'<button data-host="'+r+i+'"></button>').join('')+'<button class="power" data-off="'+r+'"></button></div>').join('');
 function draw(msg){
  const f=+rng.value,count=Math.ceil(f/size),tail=f-(count-1)*size;
  $('output').textContent=f;
  all('[data-size]').forEach(b=>b.setAttribute('aria-pressed',String(+b.dataset.size===size)));
  all('[data-file]').forEach(b=>b.setAttribute('aria-pressed',String(+b.dataset.file===f)));
  $('.strip').innerHTML=Array.from({length:count},(_,i)=>{const last=i===count-1,len=last?tail:size;return '<div class="part '+(last?'tail':'')+'"><div class="slot" aria-hidden="true"><span style="width:'+100*len/size+'%"></span></div>块 '+(i+1)+' · '+len+' MiB</div>'}).join('');
  $('.numbers').innerHTML='<b>'+count+' 个逻辑块</b><span>'+count+' × 3 = '+count*3+' 份块副本</span><span>'+f+' × 3 = '+f*3+' MiB</span>';
  $('.pick').textContent='只看末块 '+count+' · '+tail+' MiB　｜　已放置 '+positions.length+' / 3 份';
  all('[data-rack]').forEach(r=>{const down=r.dataset.rack===off;r.classList.toggle('offline',down);r.querySelector('small').textContent=down?'已断电':'在线'});
  all('[data-host]').forEach(b=>{
   const name=b.dataset.host,idx=positions.indexOf(name),lost=off===name[0];
   b.disabled=positions.length===3||lost;
   b.setAttribute('aria-pressed',String(idx>=0&&!lost));b.className=lost?'lost':'';
   b.innerHTML=name+'<span>'+(idx<0?(name==='A1'?'写入者':'空闲'):'副本 '+(idx+1))+'</span>';
  });
  all('[data-off]').forEach(b=>{b.disabled=positions.length!==3;b.textContent=off===b.dataset.off?'恢复供电':'模拟断电';b.setAttribute('aria-label',b.dataset.off+' 架'+b.textContent)});
  const kept=positions.filter(k=>k[0]!==off);
  $('.route').textContent=off?'可用来源　'+kept.join('、')+'　｜　'+kept.length+' 份在线':'副本写入路径　'+(positions.join(' → ')||'等待选择第一台');
  $('.lab-note').textContent=msg;
 }
 function start(){positions=[];off='';draw('第一份优先靠近写入者。A1 本身就能存储，点它放置第一份。')}
 all('[data-host]').forEach(b=>b.onclick=()=>{
   const h=b.dataset.host,n=positions.length;
   if(n>=3)return;
   if(positions.includes(h))return draw('这台机器已经保存了一份相同的块。同机再放一份无法防备这台机器整体掉线，请换一台。');
   if(!n&&h!=='A1')return draw('这里假设写入者 A1 也是健康的数据节点。第一份先落在本机，节省这一次网络传输。');
   if(n===1&&h[0]==='A')return draw('这两台机器在同一机架。若 A 架断电，两份会同时不可用。第二份请跨到 B 架或 C 架。');
   if(n===2&&h[0]!==positions[1][0])return draw('本实验要求按典型写入管道放置。第三份留在第二份所在的 '+positions[1][0]+' 架，换一台机器，就能减少一次跨架传输。');
   positions.push(h);
   draw(['第一份完成。为了避免同架一起断电，请为第二份选择另一机架。','第二份完成。第三份要和第二份在同一架，但必须换一台机器。','三份已经分布在两架。点 A 架或存有另外两份的机架下方的“模拟断电”，检查还能从哪里读。'][n])
 });
 all('[data-off]').forEach(b=>b.onclick=()=>{
  if(positions.length!==3)return;
  off=off===b.dataset.off?'':b.dataset.off;
  const lost=positions.filter(p=>p[0]===off).length;
  if(!off)return draw('所有机架恢复供电，三份都可用。还可以换一个机架试试。');
  if(!lost)return draw('这个机架没保存所选块，三份仍在线。挑一个有副本的机架模拟断电，系统每次只让一架离线。');
  draw(off+' 架断电，少了 '+lost+' 份，末块还有 '+(3-lost)+' 份可读。判断整个文件是否完整，还要逐块检查。切换断电机架时，前一架会先恢复。');
  if(!passed){passed=true;done()}
 });
 rng.oninput=start;
 all('[data-size]').forEach(b=>b.onclick=()=>{size=+b.dataset.size;start()});
 all('[data-file]').forEach(b=>b.onclick=()=>{rng.value=+b.dataset.file;start()});
 $('[data-clear]').onclick=start;$('[data-reset]').onclick=()=>{rng.value=129;size=128;start()};start();
},
quiz:[
{q:"块上限为 128 MiB，300 MiB 的普通文件要分成几块，末块多大？",a:["2 块，44 MiB","3 块，44 MiB","3 块，128 MiB"],correct:1,why:"先装满两块，用掉 256 MiB。余下 44 MiB 还需要一块，因此总数为 3，最后一块只存 44 MiB。",step:2},
{q:"一个 256 MiB 的文件以 128 MiB 分块，副本因子为 3，实际有多少份块副本？",a:["2 份","3 份","6 份"],correct:2,why:"整除时恰好有 2 个逻辑块。每块各存 3 份，所以是 2 × 3 = 6 份，无须追加空块。",step:2},
{q:"将 512 MiB 的单个文件重新写入，块上限从 128 MiB 调为 64 MiB，结果如何？",a:["1 个文件，8 块","2 个文件，8 块","1 个文件，4 块"],correct:0,why:"512 ÷ 64 = 8。逻辑路径仍只有一个，增加内部块数和产生更多独立文件是两件事。",step:1},
{q:"典型三副本写入中，首份在 A1，第二份在 B1。各节点条件相同，第三份优先选哪台？",a:["同架的 A2","另一台 B2","第三架 C1"],correct:1,why:"第三份通常放在第二份所在的机架 B，且要换主机。B1 到 B2 不再跨机架，仍有 A、B 两架分担风险。",step:4},
{q:"数据节点本地 blk_825 旁的 .meta 文件，主要用来做什么？",a:["判断块内容是否损坏","记录用户的完整目录","列出所有副本的地址"],correct:0,why:"块的本地元信息包括校验数据。完整目录和副本地址由 NameNode 管理，不能靠这一份本地校验文件还原。",step:5}
],
recap:["块数向上取整。整除时末块是满块，有余数时末块大小就是余数。","三副本的典型布局跨两架、用三台机器，第二与第三份同架异机。","DataNode 的 .meta 主要保存块校验信息，NameNode 管理全局文件和块关系。"],
sources:[["Apache Hadoop · 副本放置与选择","https://hadoop.apache.org/docs/stable/hadoop-project-dist/hadoop-hdfs/HdfsDesign.html"],["Apache Hadoop 3.4.1 · 分块与存储配置","https://raw.githubusercontent.com/apache/hadoop/rel/release-3.4.1/hadoop-hdfs-project/hadoop-hdfs/src/main/resources/hdfs-default.xml"],["Apache Hadoop · 数据块校验信息说明","https://hadoop.apache.org/docs/current/hadoop-project-dist/hadoop-hdfs-client/build/source/hadoop-hdfs-project/hadoop-hdfs-client/target/api/org/apache/hadoop/hdfs/server/datanode/BlockMetadataHeader.html"]]
};
;const EXTRA={
 title:"追踪末块 C 的三份副本",
 after:5,
 frames:[
 "原文件有 300 MiB。按每块最多 128 MiB 分段，前两块共占 256 MiB，末块 C 剩下 44 MiB。条带的长度按真实比例绘制。",
 "只放大看末块 C。写入程序就运行在 A1 这台数据节点上，假设它有足够空间。采用典型的就近策略，第一份留在 A1。",
 "沿写入管道，C 从 A1 传到另一个机架的 B1。两架分别供电，这样一个机架断电时，另一个机架仍有 C 的来源。",
 "B1 把 C 继续传给同架的另一台主机 B2。下方 3 个 C 内容相同，合计 132 MiB。图里没有展开 A、B 两个逻辑块各自的副本。",
 "模拟机架乙断电。B1、B2 上的两份 C 同时不可访问，客户端仍可以向 A1 请求 44 MiB 的末块。断电不代表磁盘上的数据已经被删除。",
 "恢复机架乙，再停掉机架甲。现在 C 在 B1、B2 各有一份可用。要判断能否读完整个文件，还需逐块检查前面的 A 和 B。"
 ],
 draw:function(i){
 const h=340,desc=['300 MiB 切出两个满块和一个 44 MiB 末块','C 的第一份存入 A1','C 跨架传至 B1','第三份落在 B2','乙架断电后 C 剩一份在线','甲架断电后 C 剩两份在线'][i];
 const ink='#344854',line='#c7d5dd',paper='#fff',light='#f5f8fa',gray='#647681',g='#198d7b',green='#dff5ea',blue='#e9f2fe',b='#3976b4',orange='#ffefdb',o='#b46116';
 const box=(x,y,w,h,f=paper,c=line,r=6)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${f}" stroke="${c}" stroke-width="1.4"/>`;
 const txt=(x,y,s,c=ink,sz=16,w=500)=>`<text x="${x}" y="${y}" dy=".35em" fill="${c}" font-size="${sz}" font-weight="${w}" text-anchor="middle">${s}</text>`;
 const seg=(x,y,X,Y,c=line,d=0)=>`<line x1="${x}" y1="${y}" x2="${X}" y2="${Y}" stroke="${c}" stroke-width="1.7" ${d?'stroke-dasharray="5 4"':''}/>`;
 const arrow=(x,y,X,Y,c=gray,d=0)=>{const t=Math.atan2(Y-y,X-x);return seg(x,y,X-7*Math.cos(t),Y-7*Math.sin(t),c,d)+`<path d="M0 0L-9 -4.4V4.4Z" fill="${c}" transform="translate(${X} ${Y}) rotate(${t*180/Math.PI})"/>`};
 let s=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 660 ${h}" role="img" aria-label="${desc}" font-family="system-ui, Microsoft YaHei, sans-serif"><rect width="660" height="${h}" fill="white"/>`;
 const n=Math.min(3,i),fail=i===4?1:i===5?0:-1;
 s+=txt(330,19,'300 MiB 的文件',ink,17,650);
 const sizes=[128,128,44];
 let left=30;
 sizes.forEach((v,j)=>{
   let w=v*2;
   s+=box(left,40,w,40,j===2?green:i?light:blue,j===2?g:line,0)+txt(left+w/2,60,(j===2?'C':j?'B':'A')+' · '+v,j===2?g:i?gray:ink,16,620);
   left+=w
 });
 s+=txt(330,101,'逻辑块大小（MiB）　128 + 128 + 44 = 300',gray,15);
 for(let j=0;j<2;j++){
  const x=15+330*j,down=fail===j;
  s+=box(x,157,300,130,down?'#fff8f0':light,down?o:line,8);
  s+=txt(x+150,178,'机架'+(j?'乙':'甲')+(down?' · 断电':' · 在线'),down?o:ink,16,620);
  for(let k=0;k<2;k++){
   const cx=x+73+k*154,idx=j?k+2:k?0:1,filled=idx>0&&idx<=n;
   const color=down?gray:filled?g:line;
   s+=box(cx-54,198,108,75,down?light:filled?green:paper,color,6);
   s+=txt(cx,218,(j?'B':'A')+(k+1),down?gray:ink,16,650);
   s+=txt(cx,249,filled?'C · 44':'—',down?gray:filled?g:gray,17,650);
   if(filled&&down)s+=seg(cx-36,259,cx+36,239,o)
  }
 }
 if(i===0)s+=txt(330,132,'接下来只追踪末块 C',g,16,620);
 if(i===1)s+=arrow(88,118,88,153,g)+txt(192,132,'写入者位于 A1',g,16,620);
 if(i===2||i===3){
   const c=i===2?g:gray;
   s+=`<path d="M88 198V132H418V181" stroke="${c}" stroke-width="1.8" fill="none"/>`+arrow(418,181,418,195,c);
   s+=box(187,119,132,25,paper,paper,0)+txt(253,131,'跨机架传输',c,15,600);
   if(i===3)s+=arrow(475,247,514,247,g);
 }
 if(i>=4)s+=txt(330,132,i===4?'机架乙的两份暂不可用':'机架甲的一份暂不可用',o,16,620);
 const note=['每个方框是一台数据节点','第一份　A1 本地保存','第二份　A1 → B1','第三份　B1 → B2　·　同架异机','仍可读取 C　源自 A1','仍可读取 C　源自 B1 或 B2'];
 s+=txt(330,314,note[i],i?g:gray,17,620);
 return s+'</svg>';
 },
 tableTitle:"块上限 128 MiB 时，跨过分界点会发生什么",
 tableAfter:3,
 table:[["文件大小","逻辑块数","末块大小","三副本正文总量"],["127 MiB","1","127 MiB","381 MiB"],["128 MiB","1","128 MiB","384 MiB"],["129 MiB","2","1 MiB","387 MiB"],["256 MiB","2","128 MiB","768 MiB"],["257 MiB","3","1 MiB","771 MiB"],["300 MiB","3","44 MiB","900 MiB"]],
 qa:[
 ["A1、B1 是不是分别存着逻辑块 A、B？","这里的 A1、B1 是机器名。上图下半部只追踪 C，所以 A1 和 B1 存的是同一个末块的两份完整内容。实际机器上还可能有许多别的块。"],
 ["末块只有 1 MiB，能把下一个文件塞进它剩下的位置吗？","普通 HDFS 文件各自维护自己的块列表。两个独立的 1 MiB 文件一般各占一个逻辑块。若在写入前合成一个 2 MiB 文件，才可以只用一个块保存这两份内容。"],
 ["如果只有两台数据节点，还能设成三副本吗？","可以设置目标值为 3，但两台机器最多各放同一块的一份。即使文件写入成功且可以读取，也可能处于副本不足状态。还要有第三台合适的机器才能补齐。"]
 ]
};
;LESSON.extra=EXTRA;LESSON.cap=deviceKit.subtitles?.[2]||[];BANK[3]=LESSON;
}
{
const LESSON={
hook:"名称节点断电了，目录从哪里找回来？",
intro:"你刚把作业目录改了名，机房突然断电。跟着一次改名追踪内存、镜像和日志，再亲手做一次检查点，看看重启时究竟要重做几步。",
steps:[
{t:0,title:"先分清两种映射",why:"知道一个文件有三块，能把文件拼回去吗？",explain:[
"试着把文件想成分册图书。目录必须记得这本书由哪几册组成，以及先读哪一册。例如文件由 B7、B2、B9 依次组成。只写“三册”没有用，顺序一乱，读出来的内容就变了。",
"还要知道每一册在哪些书架上。NameNode（名称节点）在内存中维护文件到块的有序映射，以及块到 DataNode（数据节点）的当前位置。前者需要持久保存，后者能通过各数据节点报告的块清单重建。",
"心跳告诉管理者节点还活着，块报告才告诉它节点持有哪些块。两者的内容和发送时机不同，不能把心跳间隔当作每次完整清点所有块的间隔。"
],key:"文件到块的有序映射需要持久化，块到节点的实时位置可以重新汇报。"},
{t:80,title:"把一份目录分成两种记录",why:"改一个文件名，为什么还要用两个文件来记？",explain:[
"FsImage 是某个时点的完整目录镜像，记录文件路径、权限以及文件由哪些块组成等信息。磁盘里那份镜像可以暂时保留改名前的目录，用户在运行中的系统里已经能看见新名字。",
"每次变更都重写庞大的目录代价很高。HDFS 把创建、改名、删除之类的操作依次追加到编辑日志 Edits。比如先建立 /草稿，再改名为 /报告。日志只需写下变化，文件正文仍在 DataNode 上。"
],key:"镜像记下当时的状态，编辑日志按顺序记下后续变化。"},
{t:178,title:"重启时把变化重演一遍",why:"加载磁盘上的镜像，为什么看见的还是旧名字？",explain:[
"假设最近一次镜像里只有 /课程。之后用户新建 /草稿，又把 /草稿 改成 /报告。恢复时先装入旧镜像，再逐条执行这两条日志，最后得到 /课程 和 /报告。",
"如果先重放改名，系统找不到还未创建的目录。如果遗漏第二条，旧名字就会留下来。日志必须按顺序、没有缺口地重放。此后还要靠块报告恢复实际副本位置，才能正确安排文件读取。"
],key:"恢复目录时先装入有效镜像，再按事务顺序重放镜像之后的日志。"},
{t:213,title:"用检查点缩短恢复过程",why:"为什么运行越久，重启时可能要等越久？",explain:[
"如果最早的目录镜像一直没变，后续积累的每条修改都要在重启时重做。检查点把截至某个编号的修改合入镜像，生成一个更新的起点。假设积累了 500 次修改，前 480 次已合入新镜像，就只需再重放 20 次。",
"把文件名的前导零省掉后，fsimage_19 说明已经包含到事务 19，edits_1-19 是覆盖旧区间的日志段，edits_inprogress_20 从事务 20 开始接收新记录。恢复时别把前 19 条再算一遍。",
"检查点完成时，已经合入镜像的旧日志可以由系统按保留策略逐步清理。已被镜像覆盖和已经从磁盘删除是两件事，排查时不要手动删除这些文件。"
],key:"最后事务号减去镜像覆盖的事务号，就是这个连续编号示例中需重放的事务数。"},
{t:424,title:"单名称节点怎样合并",why:"制作检查点需要暂停用户的所有修改吗？",explain:[
"在常见的非高可用部署中，SecondaryNameNode（第二名称节点）取得镜像和已结束的日志段，在自己这边完成合并，再把新的镜像交回 NameNode。它能分担合并工作，但无法直接接管在线服务。",
"举个时间差的例子。合并以事务 21 作为截止位置，之后用户创建的 /照片 被记入新日志段，编号为 22。即使新镜像稍后才送回来，它也只覆盖到 21。把 22 留在新日志中，就不会漏掉 /照片。"
],key:"合并有明确的截止位置。并发的新操作继续写入后续日志段。"},
{t:537,title:"高可用集群如何共享日志",why:"主机坏了，接班的机器到哪里取得最近的改动？",explain:[
"在使用 QJM 的高可用系统中，Active 是当前服务的主名称节点，Standby 是准备接手的备用名称节点。仅把新日志留在主机上有风险，因此主机把变更送到一组 JournalNode（日志节点）。",
"三台日志节点中至少两台持久写入，才形成多数确认。五台要至少三台。奇数台常见的原因是节省机器，三台和四台都只能容忍一台日志节点失效后继续形成多数。",
"备用名称节点持续读取并应用共享日志，也承担检查点工作。它可能短暂落后，接手前必须追齐已提交的修改。数据节点还会向两边报告块位置，帮助新主机迅速提供服务。"
],key:"共享日志用于追齐修改，检查点用于减少重放，主备切换由高可用机制负责。"}
],
terms:[["元数据","描述目录、文件和数据块的管理信息。"],["持久化","把需要在断电后保留的信息可靠地写入存储。"],["FsImage","截至某个事务编号的文件系统命名空间镜像。"],["Edits","顺序追加的文件系统变更记录，可以分成多个日志段。"],["事务号 txid","为一条元数据变更日志标记先后次序的编号。"],["检查点","把已记录的变更合入镜像，形成更新的恢复起点。"],["SecondaryNameNode","在常见非 HA 架构中负责制作检查点的辅助角色。"],["JournalNode","在 QJM 架构中可靠保存共享编辑日志的服务。"]],
labTitle:"把目录从断电中恢复",
labHint:"选择检查点截在哪笔事务，再模拟重启。比较两种选择分别要重放几条日志。",
lab:function(root,done){
  const logs=['新建 /草稿','改名为 /报告','新建 /照片','删除 /课程'];
  const state=[['课程'],['课程','草稿'],['课程','报告'],['课程','报告','照片'],['报告','照片']];
  let cut=2,mode='live',at=4,finished=false;
  root.innerHTML=`<div class="m4">
  <style>
  .m4{display:grid;gap:15px;color:var(--ink)}
  .m4 .mlabel{font-size:13px;color:var(--muted);line-height:1.65}
  .m4 .mstage{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,205px),1fr));gap:12px}
  .m4 .mlog{display:grid;gap:6px;grid-template-columns:repeat(auto-fit,minmax(min(100%,128px),1fr));margin-top:9px}
  .m4 .mtx{border-radius:9px;padding:10px;background:#fff;display:grid;align-content:start;gap:3px;border-top:4px solid var(--line);font-size:13px}
  .m4 .mtx.done4{border-color:var(--teal);color:var(--teal);background:#e1f5ee}
  .m4 .mtx.next4{background:#fff4df;color:#864411;border-color:var(--amber)}
  .m4 .mtx small{font-size:12px}.m4 .mtx b{font-variant-numeric:tabular-nums}
  .m4 .mfolders{display:flex;gap:9px;flex-wrap:wrap;align-items:center;min-height:64px}
  .m4 .mfolder{display:inline-flex;align-items:center;gap:5px;font-size:14px;font-weight:600}
  .m4 .mfolder svg{width:24px;height:21px;flex-shrink:0;color:var(--teal)}
  .m4 .mbar4{display:flex;gap:5px;margin:10px 0}.m4 .mbar4 i{height:7px;border-radius:5px;flex:1;background:var(--line)}
  .m4 .mbar4 i.ok{background:var(--teal)}
  .m4 .mstage b{font-size:15px}.m4 .lab-actions{align-items:center}
  </style>
  <div class="mlabel">起点为事务 19，之后有 4 次目录变更。选择恢复起点即可模拟不同的检查点策略。</div>
  <div class="lab-actions" role="group" aria-label="选择检查点">${['保留旧镜像 19','合并到 20','合并到 21','合并到 22'].map((x,i)=>`<button type="button" data-cut="${i}">${x}</button>`).join('')}</div>
  <div class="mstage"><div class="lab-board" data-image></div><div class="lab-board" data-mem></div></div>
  <div class="lab-board" data-log></div>
  <div class="lab-actions"><button class="primary" type="button" data-go></button><button type="button" data-reset>重新开始</button></div>
  <div class="lab-note" aria-live="polite" data-note></div></div>`;
  const atEl=s=>root.querySelector('[data-'+s+']');
  const folders=idx=>'<div class="mfolders">'+(idx<0?'<span class="mlabel">内存已清空，等待加载</span>':state[idx].map(name=>`<span class="mfolder"><svg aria-hidden="true" viewBox="0 0 27 22"><path fill="currentColor" d="M1 3Q1 1 3 1H10L14 5H24Q26 5 26 7V19Q26 21 24 21H3Q1 21 1 19Z"/><path d="M3 8H24" stroke="#fff" stroke-width="1.4"/></svg>/${name}</span>`).join(''))+'</div>';
  function draw(){
    const live=mode==='live',end=mode==='end',need=4-cut;
    root.querySelectorAll('[data-cut]').forEach(b=>{b.setAttribute('aria-pressed',Number(b.dataset.cut)===cut?'true':'false');b.disabled=!live&&!end});
    atEl('image').innerHTML='<b>磁盘 · fsimage_'+(19+cut)+'</b>'+folders(cut)+'<div class="mlabel">包含到事务 '+(19+cut)+'，恢复需重放 '+need+' 条</div>';
    atEl('mem').innerHTML='<b>内存 · '+(live?'运行中':end?'目录已恢复':at<0?'模拟断电':'恢复中')+'</b>'+folders(at)+'<div class="mlabel">'+(at<0?'镜像和日志仍在磁盘上':'当前已应用到事务 '+(19+at))+'</div>';
    atEl('log').innerHTML='<strong>Edits · 变更顺序</strong><div class="mlog">'+logs.map((x,i)=>{
      const included=i<cut,applied=!live&&i<at,next=!live&&at===i;
      return `<div class="mtx ${included||applied?'done4':next?'next4':''}"><b>事务 ${i+20}</b><span>${x}</span><small>${included?'已在镜像':applied?'已重放':next?'下一条':'需重放'}</small></div>`;
    }).join('')+'</div><div class="mbar4" aria-hidden="true">'+logs.map((_,i)=>'<i class="'+(i<(live?cut:Math.max(0,at))?'ok':'')+'"></i>').join('')+'</div><div class="mlabel">'+(live?'镜像已覆盖 '+cut+' / 4 条后续变更':at<0?'等待恢复起点':'已重放 '+(at-cut)+' / '+need+' 条日志')+'</div>';
    atEl('go').textContent=live?'模拟重启':end?'换一种策略':at<0?'载入镜像 '+(19+cut):'重放事务 '+(20+at);
    atEl('note').textContent=live?'目录已更新到事务 23。假如现在重启，磁盘镜像里还缺哪几个变化？先看两个目录的差别。':end?'恢复成功。23 − '+(19+cut)+' = '+need+'，这次需要重放 '+need+' 条。若一直使用 19 号镜像，就要重放全部 4 条。目录恢复后，还要从块报告重建位置。':at===-1?'断电清空了内存。先读磁盘上的镜像，文件内容仍保存在数据节点。':at===cut?'镜像已装入。下一条事务号是 '+(20+at)+'，请先预测执行后会出现哪些目录。':'刚执行了“'+logs[at-1]+'”，还剩 '+(4-at)+' 条。观察目录名有没有变化。';
  }
  function start(k){mode='live';cut=k;at=4;draw()}
  root.querySelectorAll('[data-cut]').forEach(b=>b.onclick=()=>start(Number(b.dataset.cut)));
  atEl('reset').onclick=()=>start(2);
  atEl('go').onclick=()=>{
    if(mode==='end')return start(cut===0?3:0);
    if(mode==='live'){mode='restore';at=-1}else if(at<0){at=cut}else if(++at===4)mode='end';
    draw();if(mode==='end'&&!finished){finished=true;done()}
  };
  draw();
},
quiz:[
{q:"重启后，哪个信息主要靠各 DataNode 的块报告重建？",a:["文件对应哪些块及其顺序","某个块当前存在哪些节点","文件拥有者和文件访问权限"],correct:1,why:"块报告列出节点持有的块。路径、权限和文件的有序块列表需要从持久化的命名空间记录恢复。",step:0},
{q:"镜像已覆盖到事务 19，最后一笔提交的是 23。连续编号时应重放哪段？",a:["从 19 到 23","从 20 到 22","从 20 到 23"],correct:2,why:"事务 19 已经合入镜像。剩余 20、21、22、23 共四条，末尾那条也要执行。",step:3},
{q:"目录先建为 /草稿，接着改成 /报告。只读到创建操作，会看到什么？",a:["只有 /草稿","只有 /报告","两个名字都在"],correct:0,why:"创建让旧名字出现，改名才会替换它。故意停在两条操作之间，就能看出有序重放为何重要。",step:2},
{q:"制作截至 21 的检查点时又发生了事务 22，它应如何保存？",a:["等检查点生成后重新提交","先复制到所有数据节点中","记进后续日志段等待重放"],correct:2,why:"检查点有明确的覆盖范围。之后的变更继续记在新日志段，不得指望旧镜像已包含它们。",step:4},
{q:"使用 5 台 JournalNode 时，至少几台持久写入才有多数确认？",a:["至少 2 台","至少 3 台","至少 4 台"],correct:1,why:"五的一半是 2.5，大于 2.5 的最小整数是 3。这里计算的是共享日志的写入确认，与文件块副本数分开。",step:5}],
recap:["NameNode 持久保存文件和块的关系，节点位置可由块报告重建。","恢复目录时装入镜像，按序重放未合入镜像的日志。","非 HA 的第二名称节点做检查点，HA 中的备用名称节点可追齐日志后接管。"],
sources:[["Apache Hadoop · HDFS 用户指南与检查点","https://hadoop.apache.org/docs/stable/hadoop-project-dist/hadoop-hdfs/HdfsUserGuide.html"],["Apache Hadoop · QJM 高可用架构","https://hadoop.apache.org/docs/stable/hadoop-project-dist/hadoop-hdfs/HDFSHighAvailabilityWithQJM.html"],["Apache Hadoop · HDFS 架构与块报告","https://hadoop.apache.org/docs/stable/hadoop-project-dist/hadoop-hdfs/HdfsDesign.html"]]
};

;const EXTRA={
title:"检查点能覆盖到哪一条日志",
after:5,
frames:[
"从 19 号镜像开始。镜像把某一刻的目录完整保存下来，此时只有一个名为“课程”的目录。",
"20 号事务新建了目录“草稿”。事务号是修改的顺序编号。内存中的目录变了，磁盘镜像还停在 19。",
"21 号事务把“草稿”改名为“报告”。选定这一刻作为检查点的截止位置，把前两条变化合进旧镜像。",
"合并还在进行，用户又建了“照片”。第 22 条写进新日志段，进入当前目录，但没有进入正在制作的镜像。",
"新镜像生成，里面有“课程”和“报告”。注意绿色括线的终点，22 号事务仍然需要保留。",
"重启时从 21 号镜像出发，只重放第 22 条。三个目录全部找回，已经合入镜像的改名操作无须再做。"
],
draw:function(i){
 const ink='#344b58',teal='#137967',blue='#386699',amber='#9a5711',line='#cbd9de';
 const box=(x,y,w,h,bg,c)=>'<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="5" fill="'+bg+'" stroke="'+c+'" stroke-width="1.45"/>';
 const txt=(x,y,s,c=ink,w=500,sz=16)=>'<text x="'+x+'" y="'+y+'" text-anchor="middle" font-size="'+sz+'" font-weight="'+w+'" fill="'+c+'">'+s+'</text>';
 const path=(d,c,dash='')=>'<path d="'+d+'" stroke="'+c+'" fill="none" stroke-width="1.65" stroke-linejoin="round" stroke-dasharray="'+dash+'"/>';
 const down=(x,y,e,c)=>path('M'+x+' '+y+'V'+e+'m-5 -6 5 6 5 -6',c);
 const focus=Math.min(i,3);
 let svg='<svg xmlns="http://www.w3.org/2000/svg" role="img" aria-label="从事务 19 到 22 的目录变化和检查点" viewBox="0 0 660 333" font-family="system-ui, Microsoft YaHei, sans-serif">';
 const names=[['/课程'],['/课程','/草稿'],['/课程','/报告'],['/课程','/报告','/照片']];
 for(let k=0;k<4;k++){
   const x=16+161*k,m=x+72.5,reached=k<=focus,active=i===k,tail=k===3&&reached;
   const c=!reached?'#788b93':active?teal:tail?amber:blue;
   const fill=!reached?'#f6f8f9':active?'#dff5ea':tail?'#ffefdb':'#e9f2fe';
   svg+=txt(m,24,['旧镜像 19','事务 20','事务 21','事务 22'][k],c,650)+box(x,37,145,42,fill,reached?c:line)+txt(m,64,['载入目录','新建草稿','改名为报告','新建照片'][k],c);
   if(k<3)svg+=path('M'+(x+146)+' 58h13m-5 -4 5 4 -5 4',k<focus?blue:line);
   if(reached)svg+=down(m,81,100,c);
   svg+=box(x,105,145,88,'#fff',active?teal:line);
   if(!reached)svg+=txt(m,155,'尚未执行','#788b93',400,15);
   else names[k].forEach((v,q)=>{
     const newest=k>0&&q===names[k].length-1;
     const yy=155+(q-(names[k].length-1)/2)*25;
     svg+='<path d="M'+(m-43)+' '+(yy-13)+'h8l3 3h8v11h-19Z" fill="'+(newest?c:'#8195a3')+'"/>'+txt(m+13,yy,v,newest?c:ink,newest?650:450);
   });
 }
 if(i<2){
   svg+=down(88.5,197,236,blue)+box(16,241,145,65,'#e9f2fe',blue)+txt(88.5,267,'磁盘镜像 19',blue,650)+txt(88.5,291,'/课程',blue);
   svg+=txt(409,266,i===0?'目录以 19 为起点':'最新目录已经走到 20',ink,650,17)+txt(409,292,i===0?'下一条修改将进入编辑日志':'磁盘中仍要保留新增的第 20 条日志',ink,400,15);
 }else{
   svg+=path('M17 202v10h465v-10',teal,i<4?'5 3':'')+down(249.5,212,232,teal);
   svg+=box(16,237,467,76,'#dff5ea',teal)+txt(249.5,265,i<4?'以事务 21 为界合并中':'新镜像 21  ·  已覆盖 19 至 21',teal,650,17)+txt(249.5,294,'/课程　　/报告',teal);
   if(i>2){
     svg+=down(571.5,197,232,i===5?teal:amber)+box(499,237,145,76,i===5?'#dff5ea':'#ffefdb',i===5?teal:amber)+txt(571.5,265,i===5?'已重放 22':'另存日志 22',i===5?teal:amber,650)+txt(571.5,294,'新建 /照片',i===5?teal:amber);
     if(i===5)svg+=txt(491,282,'+',teal,700,18);
   }else svg+=txt(571.5,280,'下一段日志','#687d88',500,15);
 }
 return svg+'</svg>';
},
tableTitle:"恢复不同信息需要查什么",
tableAfter:3,
table:[["要找回的信息","主要来源","例子"],["目录树与权限","镜像和后续编辑日志","谁能进入 /课程"],["文件到块的顺序","镜像和后续编辑日志","先读 B7，再读 B2"],["块的当前位置","数据节点的块报告","B7 还在哪些机器上"],["文件实际内容","数据节点上的块副本","作业文档中的文字和图片"]],
qa:[
["有完整的块副本，丢了目录也能直接还原文件吗？","一般不能。知道机器上有 B2、B7 和 B9，仍无法从块编号判断哪些块属于同一个文件、拼接顺序是什么、文件名叫什么。目录镜像与编辑日志要单独保护。"],
["做检查点会让用户刚做的修改消失吗？","正常流程会给检查点划定边界。例如选定第 21 条后，新增的第 22 条继续进入后续日志。恢复时先取 21 号镜像，再执行第 22 条即可。"],
["三个日志节点有一台离线，原文件也少了一份副本吗？","日志节点保存的是目录变更。三台中有两台仍能确认，就有机会继续提交日志。作业文件还剩几份，要另外看保存它的数据节点是否可用。"]
]
};
;LESSON.extra=EXTRA;LESSON.cap=deviceKit.subtitles?.[3]||[];BANK[4]=LESSON;
}
{
const LESSON={
hook:"上传一份作业，谁把它送到三台机器？",
intro:"跟着 300 MiB 的作业文件从上传走到下载。把请求、文件内容和确认信号分开观察，再断开最近的数据节点，试试客户端能否换一条路读完。",
steps:[
{t:4,title:"先申请创建文件",why:"选好本地文件后，能直接把内容塞进某台机器吗？",explain:[
"想把作业存到 /tmp/file，客户端先向 NameNode（名称节点）申请创建文件。名称节点检查目标路径、用户权限以及同名文件的处理条件。如果你没有写入权限，这一步就会被拒绝。",
"申请成功，目录中就可以出现“正在写”的文件记录。计算机要先安排好这次写入，之后才能决定每个块放在哪里。此时名称节点收到了创建请求，还没有收到作业正文。"
],key:"创建文件要先过路径与权限检查，写入尚未完成时也有元数据。"},
{t:47,title:"文件怎样分成三个块",why:"300 MiB 文件分块后，最后一块要补齐吗？",explain:[
"MiB 是二进制容量单位。按视频的示例，每块最多 128 MiB。先放满两块，用掉 256 MiB。剩下 300 − 256 = 44 MiB，单独放进第三块。最后这块只需保存实际的 44 MiB 内容。",
"客户端沿着文件顺序发送数据，达到块边界再继续写下一块。用纸画成三块便于计算，实际传输可以边读边发，无须先在本地生成三个独立文件，也无须让名称节点替你切正文。"
],key:"非空文件的逻辑块数等于文件大小除以块大小后向上取整。"},
{t:86,title:"为一块选三台机器",why:"三块文件、三副本，究竟需要存几份？",explain:[
"客户端为第一块申请存储位置，NameNode 根据副本策略和可用节点返回一组目标。三副本表示每个逻辑块保留三份。三块合起来是 9 份块副本，忽略校验等开销，内容总量约为 300 × 3 = 900 MiB。",
"在常见的三副本策略中，若写入者所在机器也运行合格的数据节点，通常先选本机。第二份跨机架，第三份放在第二份所在机架的另一台机器上。这样断一整架仍可能保留数据。机器可用性、容量和配置会影响实际选择。"
],key:"逻辑块数决定要按顺序读几块，副本数决定每块要保留多少份。"},
{t:125,title:"让数据沿流水线前进",why:"客户端必须把同一块完整上传三次吗？",explain:[
"把三台 DataNode（数据节点）简写成 DN1、DN2、DN3。客户端把数据包交给 DN1，DN1 在本地处理的同时把包转给 DN2，DN2 再向 DN3 转发。相邻节点接力传输，形成一条写入流水线。",
"块是文件的逻辑分段，数据包是沿网络传送的较小单位。第一个包到 DN2 时，第二个包就能进入 DN1。这样无需等整块在第一台机器上写完，再从头发往下一台。"
],key:"每个块可以分成很多包，正文沿客户端 → DN1 → DN2 → DN3 传递。"},
{t:193,title:"沿原路收确认",why:"最后一台收到了数据，客户端就能认定整份文件写好了吗？",explain:[
"沿一条正常的三节点流水线看一个包。末端向上游回送确认，前一台还要结合自身处理的结果，再把确认传回去。客户端拿到成功的流水线确认，才能知道这一包在这条链上已被成功处理。",
"确认常写作 ACK。收到一次普通 ACK 的含义限于相应数据包的处理状态，不能据此推断整个文件已经关闭，也不能把它当成每台磁盘都完成强制刷盘的保证。"
],key:"正文顺向传递，ACK 反向返回。数据包被确认和文件写完有不同的完成条件。"},
{t:236,title:"继续写完并关闭",why:"文件的下一块也一定沿相同三台机器写入吗？",explain:[
"第一块写好后，客户端还要为后续块申请位置。第二块和第三块都按相同的流程走一遍，但每一块的目标节点列表可以不同。最后的 44 MiB 也需要按同样的副本策略保存。",
"所有块的数据发送完毕、必要的确认到达后，客户端关闭输出流，并向 NameNode 请求完成文件。名称节点从创建文件、分配块开始就在跟踪元数据，收尾时再检查完成条件，结束“正在写”的状态。"
],key:"分配位置按块进行，完成文件还需要最后的关闭与确认。"},
{t:302,title:"读取时找最近的可用副本",why:"读回 300 MiB 文件，为什么通常不用下载 900 MiB？",explain:[
"客户端向 NameNode 请求块信息，经过权限检查后，取得块的顺序以及各块的候选副本地址。系统会考虑网络拓扑距离，例如优先选择同一机架上的可用副本，以减少跨机架传输。",
"客户端直接从 DataNode 读取内容。如果最近的副本读不出来，可以换用同一块的其他有效副本。每块只要成功读回一份，按顺序得到 128、128、44 MiB，就能还原最初的 300 MiB。"
],key:"NameNode 提供位置，DataNode 返回内容。读取每个块通常只需一个健康副本。"}
],
terms:[["客户端","代表应用向 HDFS 发出请求并传输数据的程序。"],["MiB","二进制容量单位，1 MiB 等于 1,048,576 字节。"],["逻辑块 Block","文件按顺序划分的存储单位，每块可以有多个副本。"],["机架 Rack","放置一组服务器的设备架，在这里用来描述网络距离和共同故障风险。"],["数据包 Packet","在写入流水线中独立传送和确认的一段数据。"],["流水线 Pipeline","多个数据节点依次连接，边接收边转发数据的链路。"],["ACK","节点向上游返回的数据包处理结果，表示确认。"]],
labTitle:"追踪一个块的往返路径",
labHint:"推进写入流程，再切到读取并断开 DN1，观察正文会从哪里返回。两条路径都可回退重看。",
lab:function(root,done){
  let read=false,idx=0,fail=false,passed=false;
  const write=[
    ['申请创建','客户端提交文件路径和创建请求，NameNode 检查能否写入。','c n','M 16 20 H 48','ask'],
    ['取得目标','创建成功并申请第一个块的位置。本例的返回顺序是 DN1、DN2、DN3。','n c','M 48 20 H 16','ask'],
    ['发送数据包','看第一块中的一个包，客户端只需把它交给流水线的第一站 DN1。','c d1','M 16 20 V 80','send'],
    ['第一站转发','DN1 处理本地那一份，同时向另一机架的 DN2 转发。','d1 d2','M 16 80 H 50','send'],
    ['第二站转发','DN2 继续传给 DN3。此时正文已经走到末端，客户端还在等确认。','d2 d3','M 50 80 H 84','send'],
    ['末端确认','DN3 把该包的处理结果传回 DN2。此时流动的是 ACK。','d3 d2','M 84 80 H 50','ack'],
    ['逐级回传','DN2 结合自身和下游的结果，再沿原路返回 DN1。','d2 d1','M 50 80 H 16','ack'],
    ['客户端收确认','DN1 向客户端返回这一包的确认。一个包到这里走完，后面还有其他包和其他块。','d1 c','M 16 80 V 20','ack'],
    ['完成整个文件','其余数据包和块都已写完。客户端请求完成文件，NameNode 检查完成条件。','c n','M 16 20 H 48','ask']
  ];
  function frames(){return read?[
    ['查询块位置','客户端先向 NameNode 请求文件的块列表和副本位置，不经它下载文件正文。','c n','M 16 20 H 48','ask'],
    ['选择健康副本',fail?'候选位置中 DN1 不可用，客户端将尝试 DN2。DN3 也是候选。':'按本例的网络距离，DN1 最近。切换 DN1 的可用性，看看路线如何改变。','n c','M 48 20 H 16','ask'],
    ['直接请求数据',fail?'客户端跳过不可用的 DN1，直接向 DN2 请求第一块。':'客户端直接向最近的 DN1 请求第一块。',fail?'c d2':'c d1',fail?'M 16 20 V 48 L 50 55 V 80':'M 16 20 V 80','ask'],
    ['读回第一块',fail?'DN2 返回 B1 的内容。它与 DN1 原来的 B1 内容相同，不需要同时读取 DN3。':'DN1 直接把第一块传给客户端，NameNode 没有承载文件内容。',fail?'d2 c':'d1 c',fail?'M 50 80 V 55 L 16 48 V 20':'M 16 80 V 20','send'],
    ['按序读完','对 B2、B3 各选一个可用副本。客户端顺序得到 128 + 128 + 44 = 300 MiB，原文件读取完成。','c','','end']
  ]:write}
  root.innerHTML=`<div class="wf5">
  <style>
  .wf5{display:grid;gap:14px;color:var(--ink)}
  .wf5 .lab-actions{align-items:center}
  .wf5 .wlegend{font-size:13px;line-height:1.6;color:var(--muted)}
  .wf5 .wgraph{height:220px;position:relative;isolation:isolate}
  .wf5 .wnode{background:white;border:1px solid var(--line);border-radius:10px;position:absolute;transform:translate(-50%,-50%);text-align:center;font-size:clamp(12px,2.3vw,15px);line-height:1.45;padding:8px 0;width:23%;overflow-wrap:anywhere}
  .wf5 .wnode small{display:block;font-size:12px;color:var(--muted)}
  .wf5 .wnode.on5{border:2px solid var(--teal);color:var(--teal);background:#effcf7}
  .wf5 .wnode.off5{border:1px dashed var(--amber);background:#fff6ed;color:var(--amber)}
  .wf5 .wgraph svg{position:absolute;inset:0;width:100%;height:100%;z-index:-1}
  .wf5 .wdir{display:flex;flex-wrap:wrap;gap:5px 14px;justify-content:space-between;align-items:center;font-size:14px;line-height:1.7}
  .wf5 .wwire{stroke-dasharray:7 5;animation:move5 1.1s linear infinite}
  @keyframes move5{to{stroke-dashoffset:-24}}
  @media(prefers-reduced-motion:reduce){.wf5 .wwire{animation:none}}
  .wf5 .wprogress{display:flex;gap:4px;margin-top:8px}
  .wf5 .wprogress i{flex:1;height:5px;background:var(--line);border-radius:9px}
  .wf5 .wprogress i.filled{background:var(--teal)}
  .wf5 [hidden]{display:none!important}
  .wf5 .wblock{margin-top:10px;display:flex;gap:4px;align-items:stretch;font-size:13px;text-align:center}
  .wf5 .wblock span{background:#deebec;border-radius:6px;padding:7px 0;line-height:1.5;min-width:43px}
  .wf5 .wblock .wfilled{background:var(--teal);color:white}
  </style>
  <div class="lab-actions"><button type="button" data-write>写入</button><button type="button" data-read>读取</button><button type="button" data-fail hidden>断开 DN1</button></div>
  <div class="lab-board">
    <div class="wdir"><b data-title></b><span data-count></span></div><div class="wprogress" data-progress></div>
    <div class="wgraph" data-diagram></div>
    <div class="wdir" data-route></div>
    <div class="wblock" data-block></div>
  </div>
  <div class="lab-actions"><button type="button" data-back>上一步</button><button type="button" class="primary" data-go>下一步</button><button type="button" data-reset>从头演示</button></div>
  <div class="lab-note" data-note aria-live="polite"></div>
  <div class="wlegend">图中仅跟踪 B1 的一个代表性数据包。DN1 在机架甲，DN2、DN3 在机架乙。文件条按逻辑块标记当前进度，后两块合并演示。</div>
  </div>`;
  const el=k=>root.querySelector('[data-'+k+']');
  function draw(){
    const list=frames(),last=idx===list.length-1,[label,desc,path,line,kind]=list[idx];
    const names={n:'NameNode',d1:'DN1',d2:'DN2',d3:'DN3',c:'客户端'};
    const color=kind==='ack'?'#ae5a0e':kind==='send'?'#087c72':'#385f9a';
    const [a,b]=path.split(' ');
    const nodes=[['c',16,20,'本机'],['n',67,20,'名称节点'],['d1',16,80,fail&&read?'离线':'机架甲'],['d2',50,80,'机架乙'],['d3',84,80,'机架乙']];
    const legend={ask:'请求或位置',send:'文件正文',ack:'ACK 确认',end:'内容已读完'}[kind];
    el('write').setAttribute('aria-pressed',String(!read));el('read').setAttribute('aria-pressed',String(read));
    el('fail').hidden=!read;el('fail').textContent=fail?'恢复 DN1':'断开 DN1';
    el('title').textContent=label;el('count').textContent='第 '+(idx+1)+' / '+list.length+' 步';
    el('progress').innerHTML=list.map((_,i)=>'<i class="'+(i<=idx?'filled':'')+'"></i>').join('');
    el('diagram').innerHTML=`<svg aria-hidden="true" viewBox="0 0 100 100" preserveAspectRatio="none"><path d="M16 20 H65 M16 20 V80 H84" fill="none" stroke="#c3d2d4" stroke-width="1.6" vector-effect="non-scaling-stroke"/>${line?'<path class="wwire" d="'+line+'" stroke="'+color+'" fill="none" stroke-width="3.3" vector-effect="non-scaling-stroke"/>':''}</svg>`+
      nodes.map(([k,x,y,d])=>`<div style="left:${x}%;top:${y}%;width:${k==='n'?45:24}%;${(a===k||b===k)?'border-color:'+color+';color:'+color:''}" class="wnode ${a===k||b===k?'on5':''} ${k==='d1'&&fail&&read?'off5':''}"><b>${names[k]}</b><small>${d}</small></div>`).join('');
    el('route').innerHTML='<strong style="color:'+color+'">'+(b?names[a]+' → '+names[b]:'B1 + B2 + B3')+'</strong><span>'+legend+'</span>';
    el('block').innerHTML=[128,128,44].map((v,i)=>`<span class="${(last||(!i&&idx>=(read?3:2)))?'wfilled':''}" style="flex:${v}">B${i+1}<br>${v}</span>`).join('');
    el('note').textContent=desc+(last&&read&&!fail?' 试试断开 DN1 后再完成读取。':'');
    el('go').textContent=last?(read?(fail?'恢复节点再试':'断开 DN1 再读'):'转到读取'):'下一步';
    el('back').disabled=idx===0;
    if(read&&last&&fail&&!passed){passed=true;done()}
  }
  function change(r){read=r;idx=0;fail=false;draw()}
  el('write').onclick=()=>change(false);el('read').onclick=()=>change(true);
  el('reset').onclick=()=>change(false);
  el('fail').onclick=()=>{fail=!fail;idx=2;draw()};
  el('back').onclick=()=>{idx=Math.max(0,idx-1);draw()};
  el('go').onclick=()=>{if(idx<frames().length-1){++idx;draw()}else if(!read)change(true);else el('fail').click()};
  draw()
},
quiz:[
{q:"客户端对目标目录没有写权限，正常流程中最先在哪一步遇到问题？",a:["名称节点检查创建请求","数据节点转发第一批包","客户端接收最后的确认"],correct:0,why:"NameNode 先处理创建请求并检查权限。权限未通过时，尚未进入为这个文件传送正文的阶段。",step:0},
{q:"块大小改为 64 MiB，300 MiB 文件会有几块，最后一块多大？",a:["共 4 块，末块 44 MiB","共 5 块，末块 44 MiB","共 5 块，末块 64 MiB"],correct:1,why:"4 × 64 = 256，还剩 44 MiB，必须再分一个逻辑块。副本数不参与计算逻辑块数。",step:1},
{q:"正常三副本写入中，第一个数据包经过哪条路径？",a:["客户端 → 名称节点 → DN1 → DN2","客户端 → DN1 → 名称节点 → DN3","客户端 → DN1 → DN2 → DN3"],correct:2,why:"名称节点提供目标位置，传输正文时客户端先连接 DN1，流水线中的数据节点接力转发。",step:3},
{q:"正文经 DN1、DN2 到 DN3，成功确认的返回顺序是什么？",a:["DN1 → DN2 → DN3 → 客户端","DN3 → DN2 → DN1 → 客户端","DN3 → DN1 → DN2 → 客户端"],correct:1,why:"流水线上的 ACK 逐级反向传递，每一站综合自身和下游的处理结果。",step:4},
{q:"B1 的最近副本读失败，另有两份正常副本。下一步应怎样做？",a:["尝试 B1 的其他健康副本","跳过 B1 从第二块开始读","让名称节点转发 B1 正文"],correct:0,why:"要还原文件，每个逻辑块都要读到。可换用同一块的另一份副本，无需经过名称节点传送内容。",step:6}],
recap:["先申请创建，按块请求目标位置，写完再关闭文件。","正文顺着数据节点流水线前进，确认信号沿相反方向返回。","读取时先查位置，每个逻辑块取一份健康副本，再按顺序还原。"],
sources:[["Apache Hadoop · HDFS 架构、放置策略与流水线","https://hadoop.apache.org/docs/stable/hadoop-project-dist/hadoop-hdfs/HdfsDesign.html"],["Apache Hadoop · 客户端 DataStreamer 的发送与确认","https://raw.githubusercontent.com/apache/hadoop/rel/release-3.4.2/hadoop-hdfs-project/hadoop-hdfs-client/src/main/java/org/apache/hadoop/hdfs/DataStreamer.java"],["Apache Hadoop · 输出流与同步语义","https://hadoop.apache.org/docs/stable/hadoop-project-dist/hadoop-common/filesystem/outputstream.html"]]
};

;const EXTRA={
title:"一个数据包怎样完成三副本写入",
after:5,
frames:[
"客户端已经拿到三台数据节点的地址。先跟踪第一块中的一个小数据包，从客户端送到第一台数据节点 DN1。",
"DN1 在处理本地副本的同时，把包转给 DN2。客户端可以继续送出下一个包，图中只追踪刚才那一个。",
"DN2 把包传向 DN3。现在包到达了这条流水线的末端，客户端还在等待处理结果。",
"DN3 处理成功，向 DN2 发回 ACK，也就是这个包的确认消息。箭头开始反向。",
"DN2 结合自己的结果和 DN3 的确认，再将成功消息送给 DN1。这个环节回传的是状态信息。",
"DN1 汇总结果后，客户端收到了这个包的确认。其余数据包和块都写完，文件还需正常关闭。"
],
draw:function(i){
 const x=[72,244,416,588], names=['客户端','DN1','DN2','DN3'], sub=['发起写入','第一站','第二站','第三站'];
 const fg='#344b58',green='#147e6d',blue='#36679d',amber='#a35a14',grid='#c9d6df';
 const tx=(a,y,v,c=fg,b=500,s=16)=>'<text x="'+a+'" y="'+y+'" text-anchor="middle" font-size="'+s+'" font-weight="'+b+'" fill="'+c+'">'+v+'</text>';
 const rect=(a,y,w,h,c,s='none',r=5)=>'<rect x="'+a+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="'+r+'" fill="'+c+'" stroke="'+s+'" stroke-width="1.4"/>';
 const segment=(d,c,w=1.5,dash='')=>'<path d="'+d+'" stroke="'+c+'" stroke-width="'+w+'" fill="none" stroke-linecap="round" stroke-linejoin="round" stroke-dasharray="'+dash+'"/>';
 const dest=[1,2,3,2,1,0][i];
 let g='<svg xmlns="http://www.w3.org/2000/svg" role="img" aria-label="按时间自上而下，数据包向右传递，确认向左返回" viewBox="0 0 660 350" font-family="system-ui, Microsoft YaHei, sans-serif">';
 g+=rect(11,64+42*i,638,40,'#eefaf4');
 for(let j=0;j<4;j++){
   const on=dest===j;
   g+=rect(x[j]-60,6,120,50,on?'#dff5ea':'#f5f8fa',on?green:grid)+tx(x[j],27,names[j],on?green:fg,650,17)+tx(x[j],47,sub[j],on?green:'#58717d',400,14);
   g+=segment('M'+x[j]+' 57V311','#c7d4dd',1.5,'4 5');
 }
 for(let j=0;j<6;j++){
   const a=[0,1,2,3,2,1][j],b=[1,2,3,2,1,0][j],dir=j<3?1:-1,visible=j<=i,on=j===i;
   const c=on?green:!visible?grid:j<3?blue:amber,y=95+j*42,end=x[b]-dir*9;
   g+=tx(28,y-5,String(j+1).padStart(2,'0'),visible?c:'#9eafb9',on?700:500,14);
   if(!visible){g+=segment('M'+(x[a]+dir*7)+' '+y+' H'+end,c,1.4,'4 5');continue}
   g+=segment('M'+(x[a]+dir*6)+' '+y+' H'+end,c,on?3:2);
   g+='<path d="M'+end+' '+y+'l'+(-10*dir)+' -5v10Z" fill="'+c+'"/>';
   g+='<circle cx="'+x[a]+'" cy="'+y+'" r="4" fill="#fff" stroke="'+c+'" stroke-width="2"/><circle cx="'+x[b]+'" cy="'+y+'" r="5" fill="'+c+'"/>';
   const mid=(x[a]+x[b])/2;
   g+=tx(mid,y-10,j<3?'数据包':'确认 ACK',c,on?700:500,16);
   if(on){
     const u=j===0||j===5?502:172;
     if(j===0||j===5||j===2||j===3){
       g+=tx(u,y-6,['发送第一份','', '到达末端','确认开始返回','','客户端收到确认'][j],green,650,16);
     }
   }
 }
 g+=rect(13,319,634,27,'#f5f8fa')+tx(128,338,'时间向下 ↓',fg,550,15)+tx(326,338,'数据包向右 →',blue,550,15)+tx(534,338,'← 确认向左',amber,550,15);
 return g+'</svg>';
},
tableTitle:"读写同一个文件时的不同路径",
tableAfter:7,
table:[["环节","写入","读取"],["联系名称节点","申请创建，再申请块位置","请求文件的块与副本地址"],["与数据节点连接","先连流水线的第一站","为当前块选一个可用副本"],["正文传输方向","客户端发出，节点依次转发","数据节点直接发给客户端"],["三副本的意义","同一块要保存三份","顺利时每块只读一份"],["最后一步","写完全部块并完成文件","按序取得所需的文件内容"]],
qa:[
["为什么图里没有 NameNode？","这张图从已经选好三个目标节点开始。NameNode 在此前提供位置，文件结束时还要检查完成条件。它不用替用户中转每一个数据包。"],
["一次发一个包，后来的包要等前面那个确认回来吗？","正常的流水线允许连续发送多个包。比如第一个包正从 DN2 去 DN3，第二个包可能已经从 DN1 去 DN2。客户端会跟踪哪些包还没有被确认。"],
["读到一半 DN1 失联，需要把整份文件重读一遍吗？","通常可以换到同一个块的其他健康副本，按需要继续读取。例如 B1 已经读完，B2 的某个副本失效，客户端可改找 B2 的另一份，不必把 B1 再下载一次。"]
]
};
;LESSON.extra=EXTRA;LESSON.cap=deviceKit.subtitles?.[4]||[];BANK[5]=LESSON;
}
{
const LESSON={
hook:"有 998 块报了平安，能开始写了吗？",
intro:"NameNode 重启后能列目录，上传却失败。用 1,000 个逻辑块模拟开机清点，亲手跨过 99.9% 的门槛，再分辨正常等待、节点失联和磁盘空间告急。",
steps:[
{t:0,title:"先理解只读状态",why:"能看目录却不能创建文件，是我的账号被禁用了吗？",explain:[
"想象图书馆刚开门，管理员正在核对昨天的库存。已经确认位置的书可以查阅，增加、删除和改名先缓一缓。HDFS 的安全模式类似，是 NameNode 对文件系统采取的一种保护状态。",
"在安全模式下，常见的写入、删除和改名请求会被拒绝。只读操作仍受原有权限限制。就算可以列出文件名，如果还找不到文件某个块的有效副本，也可能读不完整。"
],key:"安全模式限制文件系统变更。允许读，并不保证每个文件都能完整读出。"},
{t:28,title:"数清哪些块算安全",why:"同一块有三份副本，三台机器都报告它，分子加几？",explain:[
"清点对象是不同的逻辑块。普通多副本文件中，某个块被报告的有效副本数达到设定的最低要求，这个块才计入安全块数。假设最低要求是一份，B7 的三份有效副本全部上报，分子仍只加一。",
"视频把它简称为“上报率”。做题时要区分安全块比例和节点在线比例。十台机器有九台在线，并不能直接推出九成块已安全。还得看缺席节点上的块有没有其他可用副本。"
],key:"启动清点关注满足最低副本要求的逻辑块占比，一块至多计一次。"},
{t:82,title:"算出 99.9% 的边界",why:"一千块里差一块和差两块，结果会不同吗？",explain:[
"沿用视频的 1,000 个逻辑块，设阈值为 0.999，也就是 99.9%。若只有 10 个块满足要求，比例为 10 ÷ 1,000 = 1%。若已有 998 个，则是 99.8%，还差一个安全块才能达标。",
"达到 999 个时，999 ÷ 1,000 = 99.9%，刚好满足块比例这一项。这个例子里不必等满 1,000 个。比例的分母是不同块的总数，不能再乘以目标副本数。"
],key:"本例门槛为 999 个安全块。达到块比例只是退出启动安全模式的一个条件。"},
{t:146,title:"重启为什么会等待",why:"目录镜像已经加载好了，还在等什么？",explain:[
"NameNode 启动后用镜像和编辑日志恢复文件目录。它知道文件应该由哪些块组成，还需要各 DataNode 上报实际持有的块，才能重建当前副本位置。等待清点属于启动时的正常流程。",
"当配置的块比例和最少在线数据节点数等条件都满足后，通常还有延长观察时间。Hadoop 3.4.2 的默认延长时间是 30 秒，可以配置。心跳是活性信号，完整块报告有自己的发送机制。",
"这里讨论启动时怎样退出安全模式。集群进入正常运行后，个别副本缺失通常会触发补副本等处理，不能仅凭比例下降就推断一定自动切回启动安全模式。"
],key:"先清点，再观察。开机短暂只读很常见，持续只读才需要进一步找原因。"},
{t:210,title:"分辨两种故障",why:"安全块数量不再增长，或者都齐了却仍只读，先查哪里？",explain:[
"一种情况是启动清点卡住。某台 DataNode 没正常启动，或网络故障阻碍块报告。如果它持有某些块唯一可用的副本，这些块就达不到最低要求。若其他节点还有足够副本，单台失联未必使清点失败。",
"另一种情况是 NameNode 自身的存储资源不足。例如保存元数据的磁盘卷可用空间低于保留要求，资源检查可以独立触发保护。即便已经知道所有块的位置，也不能据此认定写入环境正常。"
],key:"块清点未完成与名称节点资源不足是两条不同的诊断线索。"},
{t:253,title:"只读检查先行",why:"遇到长时间只读，我能用哪些信息区分原因？",explain:[
"管理员可用 `hdfs dfsadmin -safemode get` 查看状态，再用 `hdfs dfsadmin -report` 检查数据节点的在线情况与容量。对照名称节点日志，分辨安全块数量是增长还是停住。",
"刚重启且数量持续增长时，可先观察。若有失联节点，核对其进程、磁盘和网络。如果日志提示资源不足，检查 NameNode 的存储卷并交给管理员处理。不要靠强制退出或删除元数据文件来跳过检查。"
],key:"先查状态，再查节点和日志。确认根因之后才能决定如何恢复。"}
],
terms:[["安全模式 Safemode","NameNode 为保护文件系统而限制变更的状态。"],["安全块","这里指拥有足够有效副本、达到最低复制条件的普通逻辑块。"],["最低副本要求","启动清点把一个块算作安全时要求的最低有效副本数。"],["目标副本数","希望最终保留的副本份数，可能高于启动清点的最低要求。"],["块报告","DataNode 向 NameNode 汇报所持块的信息。"],["阈值","衡量安全块占比是否达标的配置值，本例取 0.999。"],["延长观察时间","启动清点条件满足后，继续等待其他块报告的一段时间。"]],
labTitle:"清点 1,000 个逻辑块",
labHint:"先观察 998 和 999 的差别，把时间快进 30 秒，再模拟上传。还可切换到两个故障场景排查原因。",
lab:function(root,done){
  let mode=0,n=998,issue=false,online=false,achieved=false;
  root.innerHTML=`<div class="sm6">
  <style>
  .sm6{display:grid;gap:13px;color:var(--ink)}
  .sm6 .lab-actions{align-items:center}
  .sm6 .sboard{display:grid;grid-template-columns:minmax(0,1.65fr) minmax(176px,1fr);gap:18px;align-items:center}
  .sm6 .srow{display:flex;align-items:center;justify-content:space-between;gap:5px 14px;flex-wrap:wrap;line-height:1.7;font-size:14px}
  .sm6 .srow strong{font-size:21px;font-variant-numeric:tabular-nums;color:var(--teal)}
  .sm6 .srow small,.sm6 .slegend{font-size:13px;color:var(--muted);line-height:1.6}
  .sm6 .sbox{display:grid;gap:7px;min-width:0}.sm6 .sbox svg{width:100%;display:block}
  .sm6 .sbox input{width:100%;min-width:0;margin:2px 0;accent-color:var(--teal)}
  .sm6 .sgate{display:grid;gap:4px;font-size:13px}
  .sm6 .sgate span{border-bottom:1px solid var(--line);display:flex;justify-content:space-between;gap:8px;flex-wrap:wrap;padding:7px 0;line-height:1.6}
  .sm6 .sflags{font-weight:bold;color:var(--amber)}.sm6 .sok{color:var(--teal)}
  .sm6 [hidden]{display:none!important}
  @container sm6 (max-width:550px){.sm6 .sboard{grid-template-columns:minmax(0,1fr)}}
  @media(max-width:640px){.sm6 .sboard{grid-template-columns:minmax(0,1fr)}}
  .sm6{container:sm6 / inline-size}
  </style>
  <div class="lab-actions" role="group" aria-label="模拟场景"><button type="button" data-mode="0">正常重启</button><button type="button" data-mode="1">节点失联</button><button type="button" data-mode="2">磁盘告警</button></div>
  <div class="slegend" data-case></div>
  <div class="lab-board sboard">
    <div class="sbox">
      <label class="srow"><span>安全块数 / 1,000</span><strong data-num></strong><input data-range type="range" aria-label="模拟安全块数" min="0" max="1000" step="1" value="998"></label>
      <div data-grid></div>
      <div class="slegend" data-remain></div>
      <div class="lab-actions" data-presets>${[10,998,999,1000].map(x=>'<button type="button" data-n="'+x+'">'+x+' 块</button>').join('')}</div>
    </div>
    <div class="sbox">
      <strong class="sflags" data-status></strong>
      <div class="sgate" data-flags></div>
      <div class="slegend">阈值 99.9% · 观察 30 秒<br>其他启动条件假设已满足。</div>
    </div>
  </div>
  <div class="lab-actions"><button type="button" data-fix></button><button type="button" data-time>快进 30 秒</button><button type="button" data-try>模拟上传</button><button type="button" data-reset>重试本场景</button></div>
  <div class="lab-note" aria-live="polite" data-note></div>
  <div class="slegend">仅模拟开机与故障诊断。快进代表观察期内条件持续达标。退出后可重试本场景，重新模拟启动。</div></div>`;
  const el=k=>root.querySelector('[data-'+k+']');
  const count=x=>root.querySelectorAll('[data-'+x+']');
  const cap=()=>issue&&mode===1?996:1000;
  function reset(i){
    mode=i;online=false;issue=i!==0;n=[998,996,1000][i];
    draw()
  }
  function draw(msg){
    const enough=n>=999,low=issue&&mode===2,missing=issue&&mode===1;
    count('mode').forEach(b=>b.setAttribute('aria-pressed',String(+b.dataset.mode===mode)));
    el('case').textContent=['调整已达到最低副本要求的块数，看看启动检查能否通过。','一台 DataNode 未能启动。假设有四个块仅在这台机器上有可用副本。','所有块的位置都已知，但 NameNode 的元数据存储卷出现空间告警。'][mode];
    el('num').textContent=n+' · '+(n/10).toFixed(1)+'%';
    el('range').max=cap();el('range').value=n;el('range').disabled=online||mode===2;
    el('range').setAttribute('aria-valuetext',n+' 个安全块');
    count('n').forEach(b=>{b.disabled=online||+b.dataset.n>cap()||mode===2;b.setAttribute('aria-pressed',String(+b.dataset.n===n))});
    let cells='';
    for(let j=0;j<1000;j++)cells+='<rect x="'+(j%50*10+0.6)+'" y="'+(Math.floor(j/50)*10+0.6)+'" width="8.8" height="8.8" rx="1.5" fill="'+(j<n?'#0b8277':'#d78532')+'"/>';
    el('grid').innerHTML='<svg viewBox="0 0 500 200" role="img" aria-label="'+n+' 个安全块，'+(1000-n)+' 个未达标块">'+cells+'</svg>';
    el('remain').textContent='每行 50 格 · 绿色已达标 '+n+' 格 · 橙色未达标 '+(1000-n)+' 格';
    el('status').textContent=online?'已退出 · 可写':low?'安全模式 · 资源不足':enough?'安全模式 · 观察中':'安全模式 · 等待报告';
    el('status').classList.toggle('sok',online);
    function flag(label,yes,ok,no){return '<span>'+label+'<b class="sflags '+(yes?'sok':'')+'">'+(yes?ok:no)+'</b></span>'}
    el('flags').innerHTML=flag('安全块比例',enough,'已达标','差 '+(999-n)+' 块')+flag('名称节点空间',!low,'正常','告警')+flag('持续观察',online,'已完成',enough&&!low?'还需 30 秒':'尚未开始')+flag('文件系统变更',online,'允许','只读保护');
    el('fix').hidden=!issue;el('fix').textContent=missing?'模拟节点恢复':'模拟管理员排除告警';
    el('fix').classList.toggle('primary',issue);
    el('time').disabled=online;
    el('time').classList.toggle('primary',enough&&!low&&!online);
    el('try').classList.toggle('primary',online);
    el('note').textContent=msg||(online?'观察期已完成。点“模拟上传”验证当前状态。':low?'安全块已达到 100%，但名称节点的存储资源也必须可靠。模拟管理员排除告警并重新检查后，再走启动观察流程。':missing?'这个场景最多确认 996 块。等待本身不能让失联的节点恢复，先模拟排除节点故障。':enough?'比例达到门槛。先试一次上传，再让时间经过 30 秒，比较两次结果。':'还差 '+(999-n)+' 个安全块。拖动滑块，或直接点击“999 块”，比较状态的变化。');
  }
  function set(x){if(!online&&mode!==2){n=Math.max(0,Math.min(x,cap()));draw()}}
  count('mode').forEach(b=>b.onclick=()=>reset(+b.dataset.mode));
  count('n').forEach(b=>b.onclick=()=>set(+b.dataset.n));
  el('range').oninput=e=>set(+e.target.value);
  el('fix').onclick=()=>{issue=false;n=1000;draw(mode===1?'节点恢复，包含缺失块在内的所有块都已达到最低要求。现在快进观察时间。':'假设管理员已修复存储问题并重新启动检查。当前块已达标，还需等待观察期。')};
  el('time').onclick=()=>{
    if(issue&&mode===2)return draw('30 秒过去了，名称节点的资源告警仍然存在。先排除告警。');
    if(n<999)return draw('30 秒过去了，仍然只有 '+n+' 个安全块。块比例不够时，延长观察期还没开始。'+(issue?'先恢复失联节点。':'尝试增加安全块数。'));
    online=true;draw()
  };
  el('try').onclick=()=>{
    if(online){draw('模拟上传获准。当前有 '+n+' 个安全块，资源状态正常，观察期也已完成。本例假设目标目录权限和写入条件都满足。');if(!achieved){achieved=true;done()}}
    else draw('模拟上传被安全模式拒绝。'+(issue&&mode===2?'需要处理名称节点的空间告警。':n<999?'安全块比例未达门槛，仍差 '+(999-n)+' 块。':'刚达到比例，仍在延长观察期内。'))
  };
  el('reset').onclick=()=>reset(mode);reset(0)
},
quiz:[
{q:"处于安全模式，已有权限且目标块可访问。哪项通常允许？",a:["为原有目录改名","删除现有的文件","读取现有的文件"],correct:2,why:"读操作可以进行。改名和删除会改变文件系统的命名空间，在安全模式下受到限制。",step:0},
{q:"最低副本要求为 1。三个节点只报告了相同的 B7 和 B8，安全块有几个？",a:["共计 2 个","共计 3 个","共计 6 个"],correct:0,why:"按不重复的逻辑块计数。尽管 B7、B8 各有三份副本，达到最低要求的逻辑块仍只有两个。",step:1},
{q:"共 1,000 个块，阈值 0.999，已有 998 个安全块。距离比例门槛还有多远？",a:["已经达到门槛","还差 1 个块","还差 2 个块"],correct:1,why:"门槛是 1,000 × 0.999 = 999。998 个占 99.8%，还差一个。达到比例后仍需核对其他条件。",step:2},
{q:"比例刚达标，其他资源正常，仍有 30 秒观察期。此刻应该如何理解？",a:["系统正在复制所有文件","系统已经完成启动检查","系统仍在安全模式之中"],correct:2,why:"比例达标后还有延长观察期。在本题的 30 秒经过前，写入仍可能因为安全模式被拒绝。",step:3},
{q:"所有块都已确认，日志却提示名称节点可用存储卷不足，下一步最合理的是？",a:["检查元数据存储卷空间","立即删除旧的镜像文件","继续等待更多块的报告"],correct:0,why:"资源保护可以独立触发。要检查名称节点的存储资源和日志，交由管理员处理，避免误删恢复所需的文件。",step:4}],
recap:["安全模式允许符合条件的读取，限制新建、修改和删除。","清点对象是达到最低副本要求的逻辑块。1,000 块的 99.9% 是 999 块。","启动时还要看观察期和其他条件。长期只读需排查节点、网络及名称节点资源。"],
sources:[["Apache Hadoop · HDFS 架构中的安全模式","https://hadoop.apache.org/docs/stable/hadoop-project-dist/hadoop-hdfs/HdfsDesign.html"],["Apache Hadoop · dfsadmin 命令说明","https://hadoop.apache.org/docs/stable/hadoop-project-dist/hadoop-hdfs/HDFSCommands.html"],["Apache Hadoop 3.4.2 · 默认阈值、延长时间与资源检查","https://raw.githubusercontent.com/apache/hadoop/rel/release-3.4.2/hadoop-hdfs-project/hadoop-hdfs/src/main/resources/hdfs-default.xml#L937-L986"]]
};

;const EXTRA={
title:"从启动清点到解除只读保护",
after:4,
frames:[
"名称节点刚重启，已从镜像和日志得知共有 1,000 个逻辑块。此时尚未收到块报告，先保持只读。",
"数据节点开始汇报。目前有 10 个块满足最低副本要求，安全块占比为 1%。同一个块有多份副本也只计一次。",
"安全块增加到 998 个，占 99.8%。放大最后十格，能看见达到第 999 格还差一格。",
"第 999 个块达到最低要求。假设其他条件均已满足，现在可以开始 30 秒的延长观察期，写入还要等一等。",
"安全块依然有 999 个。观察已过 15 秒，比例达标且资源正常，当前仍处于启动安全模式。",
"30 秒观察期结束，其他检查也通过，系统可以退出安全模式。最后一块还没有被确认，能否读到它仍需另查。"
],
draw:function(i){
 const n=[0,10,998,999,999,999][i],sec=[0,0,0,0,15,30][i],ready=n>=999,ok=i===5;
 const fg='#364e5c',muted='#5a7180',gr='#147965',amber='#995313',blue='#38679e',line='#cad8df';
 const text=(x,y,t,c=fg,w=500,sz=16,a='middle')=>'<text x="'+x+'" y="'+y+'" font-size="'+sz+'" font-weight="'+w+'" fill="'+c+'" text-anchor="'+a+'">'+t+'</text>';
 const rec=(x,y,w,h,f,s='none',r=4)=>'<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="'+r+'" fill="'+f+'" stroke="'+s+'" stroke-width="1.4"/>';
 const p=(d,c,w=1.5,dash='')=>'<path d="'+d+'" fill="none" stroke="'+c+'" stroke-width="'+w+'" stroke-linejoin="round" stroke-dasharray="'+dash+'"/>';
 let svg='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 660 333" role="img" aria-label="安全块 '+n+' 个，观察 '+sec+' 秒，'+(ok?'已退出安全模式':'处于只读保护')+'" font-family="system-ui, Microsoft YaHei, sans-serif">';
 svg+=text(20,29,'安全块  '+n+' / 1,000',fg,650,18,'start')+text(332,29,(n/10).toFixed(1)+'%',gr,700,21)+text(640,29,'目标  99.9%',blue,600,17,'end');
 svg+=rec(20,44,620,19,'#e7eef1','none',1);
 if(n)svg+=rec(20,44,620*n/1000,19,'#198d7b','none',1);
 svg+=rec(632,40,10,27,'none',blue,1);
 svg+=p('M632 68L20 107M642 68L640 107',blue,1.3,'4 4');
 svg+=rec(20,71,221,31,'#fff')+text(20,92,'放大末尾 10 格',blue,600,16,'start');
 for(let j=0;j<10;j++){
   const x=20+j*62.4,num=991+j,hit=num<=n,threshold=num===999;
   const c=hit?gr:threshold?amber:muted;
   svg+=rec(x,110,58.4,59,hit?'#dff5ea':threshold?'#ffefdb':'#f4f7f9',threshold?c:hit?'#80bbac':line)+text(x+29.2,133,num,c,threshold?700:500);
   if(hit)svg+=p('M'+(x+21)+' 151l6 6 11 -13',gr,2.5);
   else svg+=p('M'+(x+22)+' 151h14',threshold?amber:'#a8bac3',2.2);
 }
 const limit=20+8*62.4+29.2;
 svg+=p('M'+limit+' 188V173m-5 5 5 -5 5 5',ready?gr:amber,1.7);
 svg+=text(limit,207,'门槛 999',ready?gr:amber,650,15);
 svg+=text(20,196,ready?'比例已达标':'仍差 '+(999-n)+' 个安全块',ready?gr:amber,600,16,'start');
 svg+=text(232,196,'✓ 已确认　 — 待确认',muted,450,15,'start');
 svg+=p('M20 221H640',line,1.1);
 const boxes=[[20,176,'清点安全块',ready?'已达标':'正在清点'],[242,176,'延长观察',ready?sec+' / 30 秒':'尚未开始'],[464,176,'文件系统',ok?'恢复可写':'只读保护']];
 boxes.forEach(([x,w,name,status],k)=>{
   const active=k===0?!ready:k===1?ready&&!ok:ok;
   const bg=active?'#dff5ea':k===2?'#ffefdb':k===0||ready?'#e9f2fe':'#f4f7f9';
   const c=active?gr:k===2?amber:k===0||ready?blue:muted;
   svg+=rec(x,238,w,77,bg,active?gr:line,5)+text(x+w/2,265,name,c,550,16)+text(x+w/2,295,status,c,700,18);
   if(k<2)svg+=p('M'+(x+w+7)+' 276h31m-7 -6 7 6 -7 6',k===0&&ready||k===1&&ok?gr:line,2);
 });
 return svg+'</svg>';
},
tableTitle:"根据开机时的现象安排检查",
tableAfter:6,
table:[["观察到的现象","可能的解释","接下来检查什么"],["重启后只读，安全块持续增加","各节点仍在报告","观察数量变化和启动日志"],["数量卡在 998，目标为 999","部分块缺少有效副本","查看失联节点及其网络情况"],["刚达到 999，依然不能写","可能还在延长观察期","核对剩余时间与其他启动条件"],["全部块都已确认，仍报空间告警","名称节点存储资源不足","排查存放元数据的磁盘卷"],["安全模式已退出，个别用户仍被拒绝","可能另有权限或配额限制","核对报错、目标路径及账号"]],
qa:[
["末尾十格代表编号连续的十个真实数据块吗？","图里按确认先后依次填格，格子表示计数位置。比如格子 999 只说明已经确认了 999 个不同的块，无法据此推断最后一个块属于哪个文件。"],
["目标有三份副本，每个块都要凑齐三份才能算安全吗？","要看最低副本要求。若目标是三份、最低要求为一份，一个块有一份有效副本就可以计入安全块数。退出后仍可能需要补足另外两份。"],
["可以写入了，为何某份旧文件还读不出来？","通过启动检查代表集群整体达到设定条件。例如 1,000 个块中已有 999 个安全，最后一个仍可能没有可读副本。要读完恰好包含它的文件，仍需解决这个块的问题。"]
]
};
;LESSON.extra=EXTRA;LESSON.cap=deviceKit.subtitles?.[5]||[];BANK[6]=LESSON;
}
{
const LESSON = {
  "hook": "主节点突然断电，谁来接管目录？",
  "intro": "教学楼里所有作业都已存好，可负责查目录的服务器停了。先区分“目录太多”和“没人值班”，再亲手让备用节点接过工作，弄清切换前必须完成的检查。",
  "steps": [
    {
      "t": 0,
      "title": "为什么文件还在却打不开",
      "why": "多存几份作业，还不够安全吗？",
      "explain": [
        "你把作业分成三个块，每块都放了三份。此时即使一台数据节点停机，客户端仍有机会从其他副本取到数据。可如果第一次打开文件，第一步要先按路径查询文件由哪些块组成。",
        "名称节点 NameNode 保存目录、文件到块的对应关系，还要在内存里维护块的位置。目录项多到内存装不下，或者唯一的名称节点停机，新的文件访问都可能受阻。数据节点上的文件内容此时完全可能安然无恙。"
      ],
      "key": "数据副本保护块，名称服务也要有自己的容错方案。"
    },
    {
      "t": 41,
      "title": "联邦分担不同目录的压力",
      "why": "一台机器装不下所有目录，该怎么分工？",
      "explain": [
        "把教务和图书业务分别交给两个独立的名称服务，每个管理一套目录树，这种目录树连同文件名等信息称为命名空间。联邦机制 Federation 允许两套命名空间共用下面的数据节点。",
        "借助挂载表，可让用户看到 `/course` 和 `/library` 两个入口。各服务分别管理自己的块池。若两套目录规模相近，管理压力就能分散。仅把目录数量平均分配，未必能让每台机器的内存使用量相等。"
      ],
      "key": "联邦扩大可管理的规模，还能隔离不同业务的元数据请求。"
    },
    {
      "t": 103,
      "title": "高可用为同一目录准备接班人",
      "why": "管图书的节点能自动接手教务目录吗？",
      "explain": [
        "两个独立命名空间各有一份目录。如果教务的名称节点停了，负责图书业务的节点并没有教务目录的完整记录。教务仍需为自己的目录配置冗余，这就是高可用 HA 要解决的问题。",
        "典型的主备部署由一台 Active 处理请求，Standby 跟进同一份目录的变化。主节点退出后，健康的备用节点可以接班。做检查点的 SecondaryNameNode 单独使用时没有这样的热切换能力。"
      ],
      "key": "看两台机器管几份目录。不同目录分担压力，同一目录主备接班。"
    },
    {
      "t": 154,
      "title": "共享日志让备用节点追上进度",
      "why": "刚刚建好的目录，备用节点怎么知道？",
      "explain": [
        "建立 `/course/week7` 会产生一条元数据修改记录，也叫一条 edit。本集采用共享日志方案 QJM。主节点把记录写给一组 JournalNode 日志节点，等超过半数持久保存成功，才能确认这条修改已记录。",
        "例如有三台日志节点，至少两台写成功才行。备用节点持续读取日志并按顺序应用，接班前要补齐已提交的修改。数据节点也会向两边报告块的位置。作业文件的实际字节仍保存在数据节点上。"
      ],
      "key": "JournalNode 保存元数据的变化。三台需要两台确认，五台需要三台。"
    },
    {
      "t": 198,
      "title": "自动切换依靠监测和选举",
      "why": "旧主节点没有回应，谁决定新主节点？",
      "explain": [
        "配置自动切换后，每台名称节点所在的机器上还有一个控制进程，叫 ZKFC。它定期检查本机名称节点是否健康，并与协调服务 ZooKeeper 维持会话。主节点一侧的控制进程持有一把独占锁。",
        "假如主机断电，旧会话超时后，临时锁会释放。健康备用节点一侧的 ZKFC 可以竞争这把锁。拿到锁表明它获得了发起接管的资格。此刻还得确保旧主不会继续作为主节点提供服务。"
      ],
      "key": "ZKFC 监测和推动切换，ZooKeeper 提供协调与选主所需的独占锁。"
    },
    {
      "t": 239,
      "title": "接管前要防止两边同时当主",
      "why": "如果只是网络断了，旧主可能还活着吗？",
      "explain": [
        "网络异常时，另一台机器看不到旧主，并不能证明旧主已经关机。为避免两个主节点同时对外服务，切换时要确认旧主已退出，必要时做隔离。QJM 限制了共享日志的写入者，隔离还有助于避免旧主继续给出过时的读结果。",
        "新主接管前还要追平已提交的日志。下方实验把自动过程拆成几个能观察的动作。试着关掉两台日志节点，看看选主成功能不能替代日志多数派，再恢复一台并完成切换。"
      ],
      "key": "可靠接管既要有唯一的主节点，也要有追平的元数据。"
    }
  ],
  "terms": [
    [
      "命名空间",
      "一套可按路径查找的目录、文件及其组织关系。"
    ],
    [
      "Federation",
      "联邦。多个独立名称服务分担管理工作，可共享数据节点。"
    ],
    [
      "Active / Standby",
      "同一名称服务里对外工作的主节点和随时准备接班的备用节点。"
    ],
    [
      "JournalNode",
      "保存共享编辑日志的进程，常简写成 JN。"
    ],
    [
      "多数派",
      "成员数严格过半。三个成员需要两个，四个成员需要三个。"
    ],
    [
      "ZooKeeper",
      "维护会话和锁等少量协调信息的分布式服务。"
    ],
    [
      "ZKFC",
      "检查本地名称节点健康状况，参与选主并执行故障切换的进程。"
    ],
    [
      "隔离",
      "确保旧主无法继续以主节点身份干扰服务，也叫 fencing。"
    ]
  ],
  "labTitle": "让备用节点接管课堂目录",
  "labHint": "提交一条建目录记录，再模拟主机停机，推进自动切换。可点击日志节点试验少一台、少两台时的区别。",
  "quiz": [
    {
      "q": "目录项太多，名称节点内存吃紧，希望把教务和图书分开管理。优先考虑哪种架构？",
      "a": [
        "给数据块增加副本",
        "为名称服务配置联邦",
        "给同一目录加热备"
      ],
      "correct": 1,
      "why": "联邦让不同名称服务各管一部分业务。热备也要跟进同一套目录，额外的数据块副本还可能增加位置记录。",
      "step": 1
    },
    {
      "q": "有两个互相独立的名称服务，各只有一台 NameNode。教务一侧停机，会出现什么情况？",
      "a": [
        "图书节点自动接管教务",
        "两边文件内容全部丢失",
        "教务目录可能暂时不可用"
      ],
      "correct": 2,
      "why": "独立的名称服务可以各自工作。图书一侧没有教务的完整目录，教务要有自己的备用节点才能实现热切换。",
      "step": 2
    },
    {
      "q": "如果采用五台 JournalNode，至少几台确认才满足写入多数派？",
      "a": [
        "至少三台",
        "至少两台",
        "必须五台"
      ],
      "correct": 0,
      "why": "多数派要超过一半。五除以二得到 2.5，最少三台，因此最多允许两台不可用而仍有多数派。",
      "step": 3
    },
    {
      "q": "哪一项准确描述了自动故障切换中的职责？",
      "a": [
        "ZooKeeper 存全部文件块",
        "ZKFC 监测本机名称节点",
        "JournalNode 负责选主"
      ],
      "correct": 1,
      "why": "ZKFC 做健康检查并借助 ZooKeeper 参与选主。JournalNode 负责共享编辑日志，数据节点负责文件块。",
      "step": 4
    },
    {
      "q": "备用节点一侧已经取得独占锁，但还有已提交的修改未应用。此时应该怎么做？",
      "a": [
        "直接接受新的目录写入",
        "把文件内容改存到日志",
        "确认旧主退出并追平日志"
      ],
      "correct": 2,
      "why": "选举只决定谁有资格接班。还要保证旧主已退出或被隔离，且已提交的元数据修改没有遗漏。",
      "step": 5
    }
  ],
  "recap": [
    "联邦把不同命名空间分开管理，高可用给同一个命名空间准备备用节点。",
    "共享编辑日志要取得多数派确认，备用节点通过回放记录跟进修改。",
    "ZKFC 配合 ZooKeeper 完成选主，接管前需确认旧主退出并追平日志。"
  ],
  "sources": [
    [
      "Apache Hadoop · HDFS 联邦架构",
      "https://hadoop.apache.org/docs/stable/hadoop-project-dist/hadoop-hdfs/Federation.html"
    ],
    [
      "Apache Hadoop · 基于 QJM 的高可用",
      "https://hadoop.apache.org/docs/stable/hadoop-project-dist/hadoop-hdfs/HDFSHighAvailabilityWithQJM.html"
    ]
  ],
  lab: function(root,done){
  root.innerHTML=`<style>
  .ha7{display:grid;gap:14px;color:var(--ink);font-size:14px}.ha7 small{display:block;color:var(--muted);font-size:12px}
  .ha7 .h7nodes{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,180px),1fr));gap:10px}
  .ha7 .h7node,.ha7 .h7jn button{background:white;border:1px solid var(--line);border-radius:11px;padding:12px;text-align:left;min-width:0;color:var(--ink);line-height:1.65}
  .ha7 .h7node.live{border-color:var(--teal);box-shadow:inset 3px 0 var(--teal)}.ha7 .h7node.off,.ha7 .h7jn .off{border-style:dashed;background:var(--soft);color:var(--amber)}
  .ha7 .h7head{display:flex;flex-wrap:wrap;justify-content:space-between;gap:4px;align-items:center;margin-bottom:6px}.ha7 .h7head b{color:var(--teal)}
  .ha7 .h7jn{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:6px;margin-top:8px}
  .ha7 .h7jn button{text-align:center;padding:9px 3px;font-size:13px;white-space:normal}.ha7 .h7jn button:hover{border-color:var(--teal)}
  .ha7 .h7bar{display:flex;gap:4px;margin:6px 0}.ha7 .h7bar i{height:6px;background:var(--line);flex:1;border-radius:3px}.ha7 .h7bar i.on{background:var(--teal)}
  .ha7 .h7track{display:flex;gap:6px;align-items:center;flex-wrap:wrap;color:var(--muted);font-size:13px}.ha7 .h7track b{font-weight:500;border-bottom:2px solid transparent}.ha7 .h7track b[data-now]{color:var(--teal);border-bottom-color:currentColor;font-weight:700}
  .ha7 .lab-note{line-height:1.7;margin:0}.ha7 .h7coord{border-top:1px solid var(--line);padding-top:10px}.ha7 .lab-actions button{white-space:normal}
  </style><div class="ha7"><div class="h7track"></div><div class="lab-board" style="display:grid;gap:12px">
  <div class="h7nodes"></div><div class="h7coord"></div><div class="h7pool"></div>
  <small>教学模型只演示一次元数据修改。点击 JN 切换在线状态，恢复节点会在可用多数派下补齐日志。</small>
  </div><div class="lab-actions"><button class="primary h7next" type="button"></button><button type="button" class="h7reset">从头试一次</button></div>
  <div class="lab-note" role="status" aria-live="polite"></div></div>`;
  const $=sel=>root.querySelector('.ha7 '+sel), labels=['提交建目录记录','模拟 A 主机断电','等待会话过期','让 B 侧取得锁','确认旧主已退出','让 B 追平日志','由 B 接管','验证新目录'];
  let stage,online,latest,checked;
  function redraw(msg){
    const count=online.filter(Boolean).length, tx=stage>0?41:40;
    if(count>=2) latest=latest.map((x,i)=>online[i]?tx:x);
    $('.h7track').innerHTML=['写日志','主机故障','选出接班人','检查与同步','恢复服务'].map((s,i)=>`<b ${[0,1,2,2,3,3,3,4,4][stage]===i?'data-now':''}>${s}</b>`).join('<span aria-hidden="true">›</span>');
    const node=(name,state,num,desc)=>`<div class="h7node ${state==='Active'?'live':state==='停机'?'off':''}"><div class="h7head"><strong>名称节点 ${name}</strong><b style="color:${state==='停机'?'var(--amber)':'var(--teal)'}">${state}</b></div><small>${desc}</small><div class="h7bar"><i class="on"></i><i class="${num===41?'on':''}"></i></div>已应用到第 ${num} 条</div>`;
    $('.h7nodes').innerHTML=node('A',stage<2?'Active':'停机',tx,stage<2?'负责教务目录':stage<5?'等待确认退出':'已确认退出')+node('B',stage>=7?'Active':'Standby',stage>=6?41:40,stage>=7?'负责教务目录':stage>=6?'已追平，可接班':stage?'等待回放第 41 条':'已追平当前记录');
    $('.h7coord').innerHTML=`<strong>ZooKeeper 独占锁</strong>　${stage<2?'A 持有':stage===2?'A 会话尚未过期':stage===3?'已释放':'B 持有'}<small>${stage>=7?'新请求由 B 处理':stage>=2?'切换中，客户端等待名称服务恢复':'当前请求由 A 处理'}</small>`;
    $('.h7pool').innerHTML=`<div class="h7head"><strong>共享日志 · 已提交 ${tx} 条</strong><b style="color:${count>=2?'var(--teal)':'var(--amber)'}">${count}/3 在线 · ${count>=2?'达到多数':'不足多数'}</b></div><div class="h7jn">${online.map((on,i)=>`<button type="button" class="${on?'':'off'}" data-jn="${i}" aria-label="JN ${i+1} ${on?'在线，点击停机':'离线，点击恢复'}">JN ${i+1}<small>${on?'在线':'离线'}</small>第 ${latest[i]} 条</button>`).join('')}</div>`;
    $('.h7next').textContent=labels[stage]||'已验证目录';$('.h7next').disabled=stage===8;
    $('.lab-note').textContent=msg;
  }
  const reset=()=>{stage=0;online=[true,true,true];latest=[40,40,40];checked=false;redraw('A 和 B 都应用到了第 40 条记录。现在要建立 /course/week7。先点一台 JN 让它离线，试试剩下两台能否记录这次改动。')};
  $('.h7reset').onclick=reset;
  $('.h7pool').onclick=e=>{
    const btn=e.target.closest('button[data-jn]');if(!btn)return;const i=+btn.dataset.jn;online[i]=!online[i];
    const count=online.filter(Boolean).length;
    redraw(count>=2?'现有 '+count+' 台在线，满足 3 台中至少 2 台确认的条件。可以继续操作。':'日志节点未过半。已提交的记录不会因此撤销，但新修改无法确认，安全接管也会受阻。点离线的 JN 恢复。');
    $('.h7jn button[data-jn="'+i+'"]').focus();
  };
  $('.h7next').onclick=()=>{
    if(stage===8)return;
    if([0,5,6].includes(stage)&&online.filter(Boolean).length<2){redraw('操作暂停。至少恢复到两台日志节点在线，再试一次。ZooKeeper 的锁不能替代共享日志。');return}
    stage++;
    redraw(['','第 41 条建目录记录已获多数确认。B 暂时还没读到它。抓住这个时刻让 A 断电。','A 停机了。主机断电后会话超时需要时间，B 不能仅凭一次未响应就自称为主。','旧会话过期，独占锁已释放。B 侧 ZKFC 确认本机健康，准备竞争独占锁。','B 侧获得锁，但 B 的目录仍少一条。先确认旧主退出，避免两边同时提供服务。','本次已确认 A 断电。若无法确认，实际系统需要隔离机制。现在请 B 读取已提交的日志。','B 已经回放第 41 条，目录里出现了 /course/week7。接下来可以让它正式接管。','B 成为唯一的 Active。请代表学生向新主查询刚建立的目录。','查询成功，B 找到了 /course/week7。演练完成。日志保留了修改，独占锁和旧主退出检查保障了接班顺序。'][stage]);
    if(stage===8&&!checked){checked=true;done()}
  };
  reset();
}
};

;const EXTRA = {
  "title": "一次主备切换中，谁持有锁，谁掌握新目录",
  "after": 6,
  "frames": [
    "两个名称节点都处理到了第 40 条日志。A 负责对外服务，A 侧的控制进程持有 ZooKeeper 中的独占锁。这把锁标记着谁有资格当主。",
    "用户创建 week7 目录。A 把这次修改记为第 41 条日志，三台日志节点中已有两台确认，达到了多数。B 暂时还没有应用这条记录。",
    "A 断电，目录服务暂时中断。第 41 条日志仍保存在共享日志中，但 A 原有的会话尚未过期，B 先等待。",
    "A 的会话超时，原来的锁释放。B 侧的控制进程取得独占锁，准备发起切换。此时 B 本地仍然只有前 40 条记录。",
    "确认 A 已经退出后，B 从共享日志中读回并应用第 41 条记录。现在 B 的内存目录中也出现了 week7。",
    "B 成为新的主节点，客户端重新查询，找到了切换前创建的目录。旧主机仍处于停机状态。"
  ],
  "tableTitle": "按故障现象选择机制",
  "tableAfter": 3,
  "table": [
    [
      "遇到的问题",
      "优先考虑",
      "它解决了什么"
    ],
    [
      "单机装不下越来越大的目录树",
      "联邦 Federation",
      "不同名称服务分担元数据"
    ],
    [
      "名称节点停机后无人受理新请求",
      "高可用 HA",
      "同一命名空间由备用节点接管"
    ],
    [
      "存放作业的一块磁盘损坏",
      "数据块副本",
      "从其他位置读取，这些副本还能用于补齐缺失副本"
    ],
    [
      "名称节点重启要回放大量修改",
      "检查点 Checkpoint",
      "合并镜像和日志，缩短恢复过程"
    ]
  ],
  "qa": [
    [
      "两台电脑都接入了同一批数据节点，为什么还需要同步日志？",
      "数据节点只知道自己保存了哪些块。把 `/class/a` 改名为 `/class/b` 时，块内容可以完全不动。备用节点还得看到那条改名记录，才能按新路径找到文件。"
    ],
    [
      "一个集群可以同时用联邦和高可用吗？",
      "可以。例如教务、图书各有独立的命名空间，每个空间都部署一主一备。全校可以同时有两台主节点，但每台负责不同的命名空间。"
    ],
    [
      "三台日志节点只剩一台在线，还能靠备用节点继续写吗？",
      "即使备用节点完全健康，一台也达不到三台中的多数。此时要先恢复日志服务的可用性。切换名称节点无法补齐缺少的确认。"
    ]
  ],
  draw: function(i){
  const ink='#344857',muted='#627888',line='#c9d6df',pale='#f4f7f9',green='#198d7b',mint='#dff5ea',apple='#126b59',blue='#386a9f',ice='#e9f2fe',amber='#a85b12',sand='#ffefdb';
  const rect=(x,y,w,h,bg,stroke=line,r=8,extra='')=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${bg}" stroke="${stroke}" stroke-width="1.6" ${extra}/>`;
  const txt=(x,y,t,c=ink,size=16,weight=500)=>`<text x="${x}" y="${y}" text-anchor="middle" fill="${c}" font-size="${size}" font-weight="${weight}">${t}</text>`;
  const edge=(d,on)=>`<path d="${d}" fill="none" stroke="${on?green:line}" stroke-width="${on?2.7:1.7}" stroke-linejoin="round" stroke-linecap="round" ${on?'':'stroke-dasharray="5 5"'} marker-end="url(#ha7${on?'yes':'idle'})"/>`;
  const nn=(x,a)=>{
    const live=a?i<2:i===5,down=a&&i>=2,catchup=!a&&i===4;
    const state=live?'主节点':down?'已停机':'备用节点',fg=live||catchup?apple:down?amber:blue,c=x+91;
    return rect(x,112,182,106,live||catchup?mint:down?sand:ice,live||catchup?green:down?'#e7b57d':'#a6c7e8')+
    txt(c,140,`名称节点 ${a?'A':'B'}`,ink,18,650)+txt(c,170,state,fg,17,650)+
    txt(c,197,down?'不再响应请求':`已应用到第 ${(a?i>=1:i>=4)?41:40} 条`,fg,15);
  };
  const labels=[['等待新请求','目录同步'],['新建 week7','共享日志已确认'],['A 意外断电','等待会话过期'],['B 侧取得锁','暂不接收请求'],['B 补齐日志','确认旧主已退出'],['恢复服务','可以查到 week7']][i];
  const lockA=i<3;
  const lock=lockA?(i===2?'A 会话尚未过期':'A 侧持锁'):'B 侧持锁';
  let svg=`<svg xmlns="http://www.w3.org/2000/svg" role="img" aria-label="${labels.join('，')}" viewBox="0 0 660 340" font-family="system-ui, Microsoft YaHei, sans-serif"><defs>${[green,line].map((color,j)=>`<marker id="ha7${j?'idle':'yes'}" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto" markerUnits="userSpaceOnUse"><path d="M0 0L8 4L0 8Z" fill="${color}"/></marker>`).join('')}</defs>`;
  svg+=rect(215,10,230,71,i===2?sand:mint,i===2?'#e3b586':green)+txt(330,37,'ZooKeeper · 独占锁',ink,17,650)+txt(330,63,lock,i===2?amber:apple,16,600);
  svg+=edge('M214 46 H111 V108',i<2)+edge('M446 46 H549 V108',i>=3);
  svg+=nn(20,true)+nn(458,false);
  svg+=txt(330,154,labels[0],i===2?amber:apple,19,700)+txt(330,183,labels[1],muted,15);
  svg+=edge('M111 220 V292 H198',i===1)+edge('M462 292 H549 V222',i===4);
  svg+=txt(157,280,'写入日志',i===1?apple:muted,15)+txt(503,280,'读取日志',i===4?apple:muted,15);
  svg+=rect(202,241,256,90,pale)+txt(330,266,'共享日志 · JournalNode',ink,16,600);
  for(let j=0;j<3;j++){
    const newer=i>0&&j<2;
    svg+=rect(215+j*79,277,72,40,newer?mint:'#fff',newer?green:line,5)+txt(251+j*79,303,`#${newer?41:40}`,newer?apple:muted,17,650);
  }
  return svg+'</svg>';
}
};

;LESSON.extra=EXTRA;LESSON.cap=deviceKit.subtitles?.[6]||[];BANK[7]=LESSON;
}
{
const LESSON = {
  "hook": "作业在电脑里，怎么交到 HDFS？",
  "intro": "把本地的作业上传到班级目录，查看上传结果，再下载一份到本地核对。你会学会读懂一行命令，也能解释网页程序如何用两次请求把文件交给数据节点。",
  "steps": [
    {
      "t": 0,
      "title": "两种入口，同一份文件",
      "why": "没有写过程序，能先学哪一种方式？",
      "explain": [
        "先想象你在操作一台可以访问学校集群的电脑。电脑硬盘里有 `hw.txt`，远端 HDFS 有个 `/class` 目录。两个地方各有自己的文件清单，所以每次操作都要先确定源文件和目标地点。",
        "Shell 就是接收文本命令的操作界面，适合手动试验。若让课程网站自动提交作业，还可使用 WebHDFS 提供的 HTTP 接口。两种入口对应的文件内容和目录仍由同一套 HDFS 管理。"
      ],
      "key": "先分清本地与远端，再决定用命令行还是程序访问。"
    },
    {
      "t": 26,
      "title": "读懂命令开头的两个词",
      "why": "为什么资料里既有 hadoop fs 又有 hdfs dfs？",
      "explain": [
        "配置好客户端后，`hadoop fs -ls /class` 和 `hdfs dfs -ls /class` 都能列出 HDFS 班级目录。开头两个词调用文件系统 Shell，`-ls` 要求列出内容，最后说明查哪里。",
        "`hadoop dfs` 是旧式写法，练习时先固定用 `hdfs dfs`。特别留意操作名前的短横线。文件系统 Shell 还可以接入其他已经配置的文件系统，所以同样一条短路径命令最终访问哪里，取决于客户端配置。"
      ],
      "key": "一条命令按顺序读成“入口、操作、操作对象”。"
    },
    {
      "t": 94,
      "title": "区分复制、移动和删除",
      "why": "给作业改个名字，原来的名字还会留下吗？",
      "explain": [
        "用 `hdfs dfs -ls /class` 找到原文件。假设只有 `hw.txt`，执行 `hdfs dfs -cp /class/hw.txt /class/copy.txt` 后，两个文件都会保留，可以单独改动。",
        "如果换成 `-mv`，就会把源路径改为目标路径，同一文件系统内可用它改名。`-rm` 用于移除指定文件，实际能否从回收站找回还要看配置。练习只在下方的模拟目录进行。"
      ],
      "key": "要保留原名选 cp，只改名选 mv，操作后用 ls 检查。"
    },
    {
      "t": 125,
      "title": "用箭头判断上传和下载",
      "why": "两个路径一前一后，哪个是目的地？",
      "explain": [
        "先写“本地文件 → 远端目录”。上传用 `hdfs dfs -put hw.txt /class`，`hw.txt` 取自本地当前目录，`/class` 是已有的 HDFS 目录。远端文件名变成 `/class/hw.txt`。",
        "把箭头反过来“远端文件 → 本地文件”。下载用 `hdfs dfs -get /class/hw.txt check.txt`，指定一个新的本地名字，避免与原件重名。上传和下载通常都保留源文件。"
      ],
      "key": "put 向集群放，get 从集群取。两条命令都把源写在目标前。"
    },
    {
      "t": 148,
      "title": "短路径背后还有集群地址",
      "why": "两套集群都有 /class，怎么选对地方？",
      "explain": [
        "客户端用 `fs.defaultFS` 指定默认文件系统。假设它指向 `hdfs://school`，其中 `school` 是已配置的名称服务，就可简写 `/class`。默认指向本地时，斜线开头也无法保证访问 HDFS。",
        "明确指定目标时，可写 `hdfs://school/class` 或 `hdfs://lab/class`。前面是协议，中间标识名称服务，末尾才是目录。也可用主机和实际 RPC 端口指定服务器，视频演示的 9000 只适用于相应配置。"
      ],
      "key": "操作多套系统时写明目标地址，省略地址时先确认默认文件系统。"
    },
    {
      "t": 235,
      "title": "把文件动作翻译成网络请求",
      "why": "Python 和 Java 怎样操作同一个远端目录？",
      "explain": [
        "开启 WebHDFS 并取得访问权限后，程序可以发 HTTP 请求。请求里包含方法、服务地址、文件路径和操作名。不同编程语言只要能构造相同请求，就能使用同一个接口。",
        "比如用 GET 方法请求 `/webhdfs/v1/class?op=LISTSTATUS` 可以列出目录。`/webhdfs/v1` 是接口前缀，`/class` 是目标目录，`op` 表示具体动作。这类网址要指向 Web 服务端口。"
      ],
      "key": "命令行读操作名，WebHDFS 同时读 HTTP 方法和 op 参数。"
    },
    {
      "t": 291,
      "title": "为什么创建文件要两次 PUT",
      "why": "设置三个副本，客户端就要上传三次吗？",
      "explain": [
        "常规重定向模式下，先向名称节点发 PUT 请求，路径为 `/webhdfs/v1/class/hw.txt?op=CREATE`，这里先不发送文件内容。服务器通常用 HTTP 307 告诉客户端下一步要去的地址。",
        "响应里的 `Location` 指向一个接收上传的数据节点。第二次 PUT 才把文件内容发给它，成功后可收到 201。配置三副本时，集群内部负责把数据送往其他副本节点，客户端无需分别给三台传文件。"
      ],
      "key": "第一次找写入入口，第二次传实际内容。重定向地址和副本数是两件事。"
    },
    {
      "t": 370,
      "title": "下载与移除也有对应接口",
      "why": "下载时是谁把作业发给我？",
      "explain": [
        "对文件路径发送 GET 并指定 `op=OPEN`，一般会重定向到保存相应数据的数据节点，再从那里读取内容。有些 HTTP 客户端能自动跟随重定向，所以调用代码可能只有一行。",
        "移除文件则用 DELETE 方法搭配 `op=DELETE`，作用对象由路径决定。操作前应先核对集群、目录和文件名。下面的模拟器把实际网络请求换成路径图，让你放心观察两个文件清单的变化。"
      ],
      "key": "取内容用 GET 与 OPEN，移除文件用 DELETE 与 DELETE。"
    }
  ],
  "terms": [
    [
      "Shell",
      "允许用户输入文本命令并查看执行结果的操作界面。"
    ],
    [
      "本地路径",
      "相对于运行客户端的那台计算机解释的文件位置。"
    ],
    [
      "HDFS 路径",
      "集群命名空间里的位置，例如 /class/hw.txt。"
    ],
    [
      "URI",
      "可同时写明文件系统类型、目标服务和路径的标识。"
    ],
    [
      "WebHDFS",
      "允许程序通过 HTTP 对 HDFS 执行操作的一组接口。"
    ],
    [
      "重定向",
      "服务端告诉客户端接下来应访问另一个地址。"
    ],
    [
      "Location",
      "HTTP 重定向响应中给出下一步目标地址的字段。"
    ]
  ],
  "labTitle": "作业收发站",
  "labHint": "选择操作和路径，预览命令后执行。把 hw.txt 上传到 /class，列出目录，再把同一文件下载为 check.txt。",
  "quiz": [
    {
      "q": "默认文件系统已经指向班级集群。哪一条可以列出 /class？",
      "a": [
        "hdfs fs -ls /class",
        "hdfs dfs -ls /class",
        "hdfs dfs ls /class"
      ],
      "correct": 1,
      "why": "常用入口是 hdfs dfs 或 hadoop fs，随后写带短横线的操作名 -ls。",
      "step": 1
    },
    {
      "q": "原文件仍要保留，同时在同一集群另存一个名字，应使用哪条操作？",
      "a": [
        "-cp",
        "-mv",
        "-rm"
      ],
      "correct": 0,
      "why": "cp 复制并保留原路径，mv 更改原文件的位置或名字，rm 移除文件。",
      "step": 2
    },
    {
      "q": "下载远端 /class/a.txt，保存为本地 b.txt。应在 hdfs dfs 后写什么？",
      "a": [
        "-put b.txt /class/a.txt",
        "-get b.txt /class/a.txt",
        "-get /class/a.txt b.txt"
      ],
      "correct": 2,
      "why": "下载选 get，源路径在前，目标在后。第一项描述上传，第二项把来源和去向颠倒了。",
      "step": 3
    },
    {
      "q": "客户端默认连接 school，想明确查看名称服务 lab 中的 /class，应该指定哪个目标？",
      "a": [
        "hdfs://lab/class",
        "hdfs://school/class",
        "/class"
      ],
      "correct": 0,
      "why": "第一项在路径前写明了 lab。其余两项都指向默认的 school 服务。",
      "step": 4
    },
    {
      "q": "采用 WebHDFS 常规重定向上传时，第二次 PUT 的目标由什么决定？",
      "a": [
        "文件的副本数量",
        "响应中的 Location",
        "本地文件的名字"
      ],
      "correct": 1,
      "why": "名称节点在重定向里给出一个接收数据的地址。副本由数据节点之间的写入流程完成。",
      "step": 6
    }
  ],
  "recap": [
    "上传 put、下载 get，都按先源后目标排列路径。",
    "ls 查看内容，cp 复制，mv 移动或改名，rm 移除。",
    "WebHDFS 创建文件时，常规流程先获取重定向地址，再把数据交给数据节点。"
  ],
  "sources": [
    [
      "Apache Hadoop · 文件系统 Shell",
      "https://hadoop.apache.org/docs/stable/hadoop-project-dist/hadoop-common/FileSystemShell.html"
    ],
    [
      "Apache Hadoop · WebHDFS 接口",
      "https://hadoop.apache.org/docs/stable/hadoop-project-dist/hadoop-hdfs/WebHDFS.html"
    ]
  ],
  lab: function(root,done){
  root.innerHTML=`<style>.sh8{display:grid;gap:12px;font-size:14px;line-height:1.6;color:var(--ink)}.sh8 .s8grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(175px,100%),1fr));gap:10px}
  .sh8 .s8nav,.sh8 .s8path{display:flex;gap:7px;flex-wrap:wrap;align-items:center}
  .sh8 label{display:grid;gap:4px;min-width:0;font-size:13px;font-weight:600}.sh8 select,.sh8 input{min-width:0;width:100%;box-sizing:border-box;font:inherit;padding:8px}
  .sh8 .s8folder{border:1px solid var(--line);border-radius:10px;background:white;overflow:hidden;min-width:0}
  .sh8 .s8folder b{display:block;background:var(--soft);padding:7px 10px}.sh8 .s8folder div{padding:6px 10px;overflow-wrap:anywhere;display:flex;gap:6px;align-items:center;flex-wrap:wrap}
  .sh8 .s8folder small{color:var(--muted)}.sh8 .s8folder .s8hl{color:var(--teal);box-shadow:inset 3px 0 currentColor;background:#edfaf6}
  .sh8 .s8code{background:var(--ink);color:#edfaf6;overflow-wrap:anywhere;border-radius:10px;padding:13px;font:14px/1.55 Consolas,monospace;white-space:pre-wrap}
  .sh8 .s8goal{color:var(--muted);font-size:13px}.sh8 .s8goal strong{color:var(--teal)}
  .sh8 .s8path{font-weight:600;color:var(--teal);overflow-wrap:anywhere}.sh8 .s8path span{max-width:100%;overflow-wrap:anywhere}.sh8 summary{cursor:pointer;color:var(--teal)}.sh8 details div{overflow-wrap:anywhere;padding-top:6px}
  </style><div class="sh8">
  <div class="s8goal"></div><div class="s8grid s8files"></div>
  <div class="s8nav">${['put 上传','ls 列表','get 下载','cp 复制','mv 改名','rm 移除'].map(x=>`<button type="button" data-op="${x.split(' ')[0]}">${x}</button>`).join('')}</div>
  <div class="s8grid s8form"></div><div class="s8path"></div><div class="s8code"></div>
  <div class="lab-actions"><button type="button" class="primary s8run">执行模拟命令</button><button type="button" class="s8restore">重置文件</button></div>
  <div class="lab-note" role="status" aria-live="polite"></div>
  <details><summary>对照当前操作的 WebHDFS 请求</summary><div class="s8http"></div></details>
  <small>只改变这一页的模拟文件。沙盒限定在本地当前目录和 HDFS 的 /class，不执行真实命令。</small></div>`;
  const $=s=>root.querySelector('.sh8 '+s), info=s=>$('.lab-note').textContent=s;
  let local,remote,op,src,dst,passed,listed,prefix,highlight;
  const esc=s=>s.replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;');
  const srcMap=()=>op==='put'?local:remote;
  const good=()=>remote.get('hw.txt')==='作业 A';
  const valid=()=>/^[a-zA-Z0-9_-][a-zA-Z0-9._-]{0,39}$/.test(dst);
  const option=(v,sel)=>`<option ${v===sel?'selected':''}>${esc(v)}</option>`;
  function paint(){
    const folder=(title,obj,type)=>`<div class="s8folder"><b>${title}</b>${obj.size?Array.from(obj,([k,v])=>`<div class="${highlight===type+k?'s8hl':''}"><span>▤ ${esc(k)}</span><small>${v}</small></div>`).join(''):'<div>目录为空</div>'}</div>`;
    $('.s8files').innerHTML=folder('本地 · 当前目录',local,'l')+folder('集群 · /class',remote,'r');
    $('.s8goal').innerHTML=['上传作业','列出目录','下载核对'].map((x,i)=>[good(),listed,passed][i]?`<strong>✓ ${x}</strong>`:`${i+1} ${x}`).join('　›　');
  }
  function preview(){
    const fromL=op==='put',toL=op==='get',one=['ls','rm'].includes(op),p='/class/',a=op==='ls'?'/class':fromL?src:p+(src||'〈先上传〉'),b=fromL?'/class':toL?dst:p+dst;
    $('.s8code').textContent=prefix+' -'+op+' '+a+(one?'':' '+(dst||fromL?b:'〈填入文件名〉'));
    $('.s8path').innerHTML=`<span>${fromL?'本地':'HDFS'} · ${esc(a)}</span><span>→</span><span>${one?(op==='ls'?'查看名称':'移除该文件'):(toL?'本地':'HDFS')+' · '+esc(b)}</span>`;
    const file='/webhdfs/v1/class/'+(src||'文件名');
    $('.s8http').textContent=({put:`① 请求名称节点 PUT ${file}?op=CREATE　② 读取 307 响应中的 Location，向该地址 PUT 文件内容。`,get:`① GET ${file}?op=OPEN　② 跟随重定向，从数据节点下载内容并保存到本地。`,ls:'GET /webhdfs/v1/class?op=LISTSTATUS，读取返回的条目列表。',cp:'同一集群复制可通过读取源文件 OPEN 和写入新文件 CREATE 组合实现。',mv:`PUT ${file}?op=RENAME&destination=/class/${dst}，更新文件路径。`,rm:`DELETE ${file}?op=DELETE，移除指定文件。`})[op];
  }
  function form(){
    root.querySelectorAll('.sh8 [data-op]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.op===op));
    if(!srcMap().has(src))src=srcMap().keys().next().value||'';
    const f=$('.s8form');
    f.innerHTML=`<label>命令入口<select class="s8prefix">${['hdfs dfs','hadoop fs'].map(o=>option(o,prefix)).join('')}</select></label>`+
      (op==='ls'?'<label>远端目录<input value="/class" readonly></label>':`<label>${op==='put'?'本地':'远端'}源文件<select class="s8source" ${src?'':'disabled'}>${src?Array.from(srcMap().keys(),s=>option(s,src)).join(''):'<option>请先上传</option>'}</select></label>`)+
      (op==='put'?'<label>远端目录<input value="/class" readonly></label>':['get','mv','cp'].includes(op)?`<label>${op==='get'?'本地':'远端'}目标文件名<input class="s8dest" maxlength="40" value="${esc(dst)}" spellcheck="false"></label>`:'');
    $('.s8prefix').onchange=e=>{prefix=e.target.value;preview()};
    if($('.s8source'))$('.s8source').onchange=e=>{src=e.target.value;preview()};
    if($('.s8dest'))$('.s8dest').oninput=e=>{dst=e.target.value;preview()};
    preview();
  }
  $('.s8nav').onclick=e=>{
    const target=e.target.closest('button');if(!target)return;op=target.dataset.op;dst=({get:'check.txt',cp:'copy.txt',mv:'new.txt'})[op]||'';src='hw.txt';
    form();info(({put:'上传时本地源在左，HDFS 目录在右。',get:'下载时远端源在左，本地新文件名在右。',ls:'列出 /class 的内容，检查是否有作业。',cp:'复制后，远端会同时保留两个文件名。',mv:'给一个远端文件改名，原来的名字将消失。',rm:'只会从这页的模拟 HDFS 移除你选中的文件。'})[op]);
  };
  $('.s8run').onclick=()=>{
    const cmd=$('.s8code').textContent,s=srcMap(),v=s.get(src),next=op==='put'?src:dst;
    let msg='';highlight='';
    if(op==='ls'){
      listed=good();msg=remote.size?'目录中有 '+Array.from(remote.keys()).join('、')+'。'+(listed?'已确认 hw.txt，接下来选择 get。':'请先上传名为 hw.txt 的作业。'):'当前目录为空，先选择 put，再执行上传。';
    }else if(!v)return info('源文件不存在。请先选择 put，上传 hw.txt。');
    else if(op==='rm'){remote.delete(src);msg='已从模拟目录移除 '+src+'，本地文件不受影响。'}
    else{
      const target=op==='get'?local:remote;
      if(op!=='put'&&!valid())return info('请输入 1–40 个英文字母、数字、点、下划线或短横线，文件名不能以点开头。');
      if(target.has(next))return info('目标已存在。为保护练习文件，沙盒不覆盖同名文件。'+(op==='put'?'可改用 ls 查看目录。':'请换一个名字或重置文件。'));
      target.set(next,v);highlight=(op==='get'?'l':'r')+next;
      if(op==='mv')remote.delete(src);
      msg=({put:'上传完成。本地原件仍在。请选择 ls 并执行，核对远端目录。',mv:'改名完成。检查旧名字是否消失。',cp:'复制完成。留意远端同时保留了两个名字。',get:'下载完成。在本地能看到新文件。'})[op];
      if(op==='get'){
        if(src==='hw.txt'&&v==='作业 A'&&next==='check.txt'&&listed){if(!passed){passed=true;done()}msg='核对成功。check.txt 的内容和 hw.txt 一样，集群中的文件也保留着。'}
        else msg+=' 挑战要求先上传作业、执行 ls，再把远端 hw.txt 下载为 check.txt。若名字已被占用可重置。';
      }
    }
    if(!good()){listed=false;passed=false}
    paint();form();info(cmd+'　'+msg);
  };
  $('.s8restore').onclick=()=>{local=new Map([['hw.txt','作业 A'],['note.txt','笔记 B']]);remote=new Map();passed=listed=false;op='put';src='hw.txt';dst='';prefix='hdfs dfs';highlight='';paint();form();info('已准备好 hw.txt。确认箭头指向集群，点击“执行模拟命令”。')};
  $('.s8restore').click();
}
};

;const EXTRA = {
  "title": "用 WebHDFS 上传 hw.txt 时的两次请求",
  "after": 7,
  "frames": [
    "从上往下读这张时序图，每一行箭头表示一次消息传递。客户端先向名称节点发出创建文件的 PUT 请求，暂不携带作业正文。",
    "名称节点返回状态码 307，表示需要换一个地址继续操作。响应头中的 Location 给出一个可接收文件的数据节点地址。",
    "客户端向刚收到的地址再发一次 PUT，这次带上 hw.txt 的正文。箭头跨过名称节点，说明正文直接送到数据节点。",
    "文件创建成功后，数据节点返回状态码 201。本图只画客户端可见的请求，集群内的数据复制没有展开。"
  ],
  "tableTitle": "从文件去向判断命令",
  "tableAfter": 4,
  "table": [
    [
      "你希望发生什么",
      "在 `hdfs dfs` 后输入",
      "执行后到哪里检查"
    ],
    [
      "上传一份作业",
      "`-put hw.txt /class`",
      "集群的 `/class/hw.txt`"
    ],
    [
      "另存到电脑",
      "`-get /class/hw.txt check.txt`",
      "本地的 `check.txt`"
    ],
    [
      "在集群内复制",
      "`-cp /class/hw.txt /class/b.txt`",
      "远端两个文件名都在"
    ],
    [
      "在集群内改名",
      "`-mv /class/hw.txt /class/b.txt`",
      "远端只剩新名字 `b.txt`"
    ],
    [
      "核对远端目录",
      "`-ls /class`",
      "终端显示文件列表"
    ]
  ],
  "qa": [
    [
      "`-put` 和 HTTP 的 PUT，是同一条命令吗？",
      "`-put` 是文件系统 Shell 的上传操作，HTTP PUT 是网络请求的方法名。在 WebHDFS 中，建目录也可以使用 PUT 并指定 `op=MKDIRS`。看见 PUT 时还要查它的使用场景。"
    ],
    [
      "下载完成后，远端作业会消失吗？",
      "正常下载保留远端文件。比如把 `/class/hw.txt` 下载成 `check.txt` 后，本地和集群各有一份。修改本地的 `check.txt` 也不会自动改掉集群上的文件。"
    ],
    [
      "下载时，为什么代码里只有一条 GET？",
      "有些客户端库会自动跟随重定向。程序只调用一次读取方法，实际网络中仍可能先收到 307，然后再向数据节点请求正文。"
    ]
  ],
  draw: function(i){
  const ink='#344857',green='#198d7b',dark='#106858',mint='#dff5ea',blue='#326393',ice='#e9f2fe',line='#c4d4dd',muted='#586d7e';
  const text=(x,y,str,size=16,c=ink,w=500)=>`<text x="${x}" y="${y}" font-size="${size}" fill="${c}" font-weight="${w}" text-anchor="middle">${str}</text>`;
  const rect=(x,y,w,h,c,sc='none',r=7)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${c}" stroke="${sc}" stroke-width="1.5"/>`;
  let svg=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 660 334" role="img" aria-label="${['请求创建文件','返回上传地址','向数据节点发送正文','创建完成'][i]}" font-family="system-ui, Microsoft YaHei, sans-serif"><defs>${[green,blue].map((c,j)=>`<marker id="web8${j}" markerUnits="userSpaceOnUse" orient="auto" markerWidth="10" markerHeight="10" refX="9" refY="5"><path d="M0 0L10 5L0 10Z" fill="${c}"/></marker>`).join('')}</defs>`;
  const nodes=[[91,'客户端','我的电脑'],[330,'NameNode','名称节点'],[569,'DataNode','数据节点']];
  const target=[1,0,2,0][i];
  nodes.forEach(([x,t,z],k)=>{
    const active=k===target;
    svg+=rect(x-78,10,156,64,active?mint:ice,active?green:'#a8c5df')+
      text(x,36,t,18,active?dark:ink,650)+text(x,59,z,15,active?dark:blue)+
      `<path d="M${x} 75V318" fill="none" stroke="${line}" stroke-width="1.6" stroke-dasharray="5 5"/>`;
  });
  const events=[
    [0,1,'PUT · 请求创建文件',175,'op=CREATE'],
    [1,0,'307 · 返回上传地址',180,'Location'],
    [0,2,'PUT · 发往数据节点，携带 hw.txt 的正文',342,''],
    [2,0,'201 · 文件已创建',180,'']
  ];
  for(let j=0;j<=i;j++){
    const [from,to,label,w,extra]=events[j],x=nodes[from][0],dest=nodes[to][0],mid=(x+dest)/2,y=126+j*59,on=i===j,color=on?green:blue,end=dest+(dest>x?-2:2);
    if(on)svg+=rect(Math.min(x,dest)+2,y-36,Math.abs(dest-x)-4,43,mint,'none',5);
    svg+=rect(mid-w/2,y-33,w,27,on?mint:'#fff','none',3)+text(mid,y-13,label,16,on?dark:muted,on?650:500);
    if(extra)svg+=text(448,y-8,extra,15,on?dark:muted,550);
    svg+=`<path d="M${x} ${y}H${end}" stroke="${color}" stroke-width="${on?2.6:1.9}" fill="none" ${j%2?'stroke-dasharray="7 4"':''} marker-end="url(#web8${on?0:1})"/><circle cx="${x}" cy="${y}" r="4" fill="${color}"/>`;
    svg+=`<circle cx="40" cy="${y-10}" r="14" fill="${on?green:ice}"/>`+text(40,y-4,j+1,16,on?'white':blue,650);
  }
  return svg+'</svg>';
}
};

;LESSON.extra=EXTRA;LESSON.cap=deviceKit.subtitles?.[7]||[];BANK[8]=LESSON;
}
{
const LESSON = {
  "hook": "加了一台新机器，为什么旧机器还很忙？",
  "intro": "你来值一次班。先分辨集群容量与文件健康，再解决新机器空闲、旧机器快满的问题，最后利用快照找回误删的作业。每次动手前，先说清要改变哪个状态。",
  "steps": [
    {
      "t": 14,
      "title": "先找到正确的配置文件",
      "why": "忘了配置 Java，和副本数写错了，该查同一处吗？",
      "explain": [
        "把配置分成三个抽屉。`hadoop-env.sh` 设置运行环境，例如 `JAVA_HOME` 指向 Java 安装目录。`core-site.xml` 放通用配置，例如客户端默认连接的文件系统 `fs.defaultFS`。",
        "HDFS 专用参数放在 `hdfs-site.xml`。两份 XML 文件里，外层是 `configuration`，各项用 `property` 包起来，`name` 表示参数名称，`value` 写它的值。"
      ],
      "key": "先分辨运行环境、通用配置、HDFS 专用配置，再查相应文件。"
    },
    {
      "t": 120,
      "title": "元数据与文件块分开安放",
      "why": "新集群第一次启动，为什么和日常重启不同？",
      "explain": [
        "`dfs.namenode.name.dir` 指定名称节点持久保存目录镜像的位置，编辑日志另有配置。`dfs.datanode.data.dir` 指定数据节点存放实际块的位置。128 MiB 块和三副本是常见设置，可调整。",
        "全新集群首次建立名称服务时，管理员初始化名称节点的存储，建立命名空间及相关标识。数据节点注册时需要匹配集群信息。格式化是初始化过程，已有集群日常重启切勿重复执行，以免原目录信息丢失。"
      ],
      "key": "名称节点保存管理信息，数据节点保存块。格式化只用于指定的初始化场景。"
    },
    {
      "t": 234,
      "title": "从集群总量查到单个块",
      "why": "明明还有空闲磁盘，为什么某份作业读不出来？",
      "explain": [
        "用 `hdfs dfsadmin -report` 了解总容量、剩余空间和在线的数据节点。假设已用约 1.38 GiB，剩余约 17.99 GiB，简单按二者之和估算，使用率约为 7%。这还不能说明每个文件都健康。",
        "用 `hdfs fsck /class -files -blocks -locations` 检查指定目录。目标三副本的块只剩两份健康拷贝，一般仍能读取和补副本。若一份有效副本都找不到，需排查节点状态，考虑从可靠备份恢复。"
      ],
      "key": "report 看集群概况，fsck 查路径和块。少一份副本和没有可用副本，处理方式不同。"
    },
    {
      "t": 325,
      "title": "能查状态，就先别强制切换",
      "why": "集群暂时不能写，应该先做什么？",
      "explain": [
        "先用 `hdfs dfsadmin -safemode get` 确认安全模式。启动时，名称节点需要等数据节点汇报块信息，期间会限制修改。若长时间不退出，先查节点是否在线、块报告是否齐全、日志是否提示异常。",
        "如果在做 HA 维护，可用 `hdfs haadmin -getServiceState nn1` 查配置中名为 nn1 的节点状态。换主前要检查备用节点健康和同步情况。缩容同样需要按退役流程让系统补齐别处的副本，再下掉旧机器。"
      ],
      "key": "先查记录再操作。异常安全模式不宜直接强退，数据节点退役也要等待副本迁移。"
    },
    {
      "t": 405,
      "title": "新机器空着，怎样分担压力",
      "why": "第四台数据节点刚加入，为什么没有自动搬来四分之一的数据？",
      "explain": [
        "扩容让新写入多了落点，已有文件的块却可能还集中在旧机器上。三台接近满载、一台几乎空闲，意味着部分磁盘压力更大。要比较各自已用容量占总容量的比例，尤其要注意机器容量不同的情况。",
        "`hdfs balancer` 可以在满足副本放置等约束的前提下，在节点间迁移数据块，让使用率接近集群平均值。迁移要读写磁盘并经过网络。负载高时要控制速度，业务低峰也要预留带宽。",
        "`hdfs dfsadmin -setBalancerBandwidth` 可调整每台数据节点用于均衡的带宽上限，数值按字节每秒理解。不同版本和部署的默认限速可能不同。调整只能影响迁移速度，不会凭空增加磁盘容量。"
      ],
      "key": "Balancer 重新安排同一集群中的块，目标是利用率落在允许偏差内。"
    },
    {
      "t": 600,
      "title": "跨集群复制和目录配额",
      "why": "把资料搬到另一套集群，还能只靠均衡器吗？",
      "explain": [
        "学校要把大量资料复制到新集群，可以使用 DistCp。它通过 MapReduce 把文件清单分给多个任务并行复制。它也能用于同一集群内的大规模拷贝。少量文件用普通复制通常更直接，启动并行任务也有开销。",
        "目标目录的名称配额把目录自身及下面所有文件、目录都计入。若空目录的名称上限为 100，它本身占 1 个名额，最多还能容纳 99 个直接子文件。增加一个子目录也会消耗名额。",
        "空间配额还考虑副本。一个写完的 2 GiB 文件若按三副本计费，就要计入 6 GiB。创建新块时也要留足分配空间。看到配额报警，要先弄清耗尽的是名称数量还是存储空间。"
      ],
      "key": "DistCp 解决大规模复制，名称配额限制条目数，空间配额约束存储用量。"
    },
    {
      "t": 717,
      "title": "误删后用快照找回旧版本",
      "why": "创建快照时，集群要再复制一遍所有文件吗？",
      "explain": [
        "先给 `/class` 开启快照功能，再创建名为 `back1` 的快照。可以从 `/class/.snapshot/back1/` 看到当时的只读目录视图。创建时会记录块列表等信息，和当前文件共享原有数据块，避免立即复制整份文件。",
        "假设后来误删了 `/class/hw.txt`，而快照仍在且块健康。可把 `/class/.snapshot/back1/hw.txt` 复制回空出的原路径，再核对内容。若当前同名文件已有新版，先恢复到另一个文件名更稳妥。",
        "快照引用的旧块可能继续占用空间。若底层数据块已经全部损坏，快照也不能凭引用重建内容。重要文件还需要与原集群故障相互独立的备份。"
      ],
      "key": "快照保留过去的只读视图。恢复时从快照复制，整集群容灾还要另做备份。"
    },
    {
      "t": 841,
      "title": "从监控页回到排查步骤",
      "why": "监控首页能告诉我哪些事，还缺什么证据？",
      "explain": [
        "名称节点提供 Web 监控界面，概览页可查看容量、安全模式和数据节点信息。视频里的 50070 常见于旧版 Hadoop，Hadoop 3 常用的 NameNode HTTP 默认端口是 9870，实际以所在环境的配置为准。",
        "遇到故障，先记录时间和症状，再看集群总览，最后按具体路径核对块。若只有一个目录无法再写，还要查该目录的名称和空间配额。明确证据后再决定是否需要扩容、均衡或恢复。"
      ],
      "key": "总览定位现象，具体目录、块和配置帮助确认原因。"
    }
  ],
  "terms": [
    [
      "report",
      "按集群和节点查看容量、使用量与可用状态的管理命令。"
    ],
    [
      "fsck",
      "检查指定路径下文件和块健康状态的诊断工具。"
    ],
    [
      "安全模式",
      "名称服务限制修改、等待必要条件满足的保护状态。"
    ],
    [
      "退役",
      "先让其他节点满足副本要求，再把目标节点移出服务的流程。"
    ],
    [
      "Balancer",
      "在集群内部移动数据块，使各节点利用率更接近目标。"
    ],
    [
      "DistCp",
      "借助分布式任务复制大量文件的工具。"
    ],
    [
      "配额",
      "一个目录树可使用的名称数量或存储空间上限。"
    ],
    [
      "快照",
      "文件或目录过去某一时刻的只读视图，能够保留对旧块的引用。"
    ]
  ],
  "labTitle": "值班演练 · 新机均衡与误删恢复",
  "labHint": "先检查扩容后的四台机器，让利用率落入目标区间，再给作业创建快照并从中恢复误删文件。",
  "quiz": [
    {
      "q": "只想调整 HDFS 文件的默认副本数，优先检查哪个文件？",
      "a": [
        "core-site.xml",
        "hadoop-env.sh",
        "hdfs-site.xml"
      ],
      "correct": 2,
      "why": "副本数属于 HDFS 专用配置。core-site.xml 是 Hadoop 通用配置，hadoop-env.sh 设置启动环境。",
      "step": 0
    },
    {
      "q": "集群空闲容量充足，只有 /class 里部分文件读不出来。下一步怎样查看块位置？",
      "a": [
        "运行 fsck 检查该目录",
        "调高均衡器带宽上限",
        "增加目录的名称配额"
      ],
      "correct": 0,
      "why": "fsck 配合 -files -blocks -locations 能查看具体块及位置。调速和配额不能解释已有文件为什么读不到。",
      "step": 2
    },
    {
      "q": "同一集群扩容后，新节点几乎空闲，旧节点接近满载。哪种工具直接对应这个问题？",
      "a": [
        "DistCp 大规模复制",
        "Balancer 块均衡",
        "Snapshot 快照"
      ],
      "correct": 1,
      "why": "Balancer 在同一集群里迁移部分块。DistCp 用于复制文件，快照用于保留某一时刻的内容视图。",
      "step": 4
    },
    {
      "q": "目录名称配额为 5，里面有两个文件和一个空子目录。还可以直接增加几个文件？",
      "a": [
        "三个",
        "两个",
        "一个"
      ],
      "correct": 2,
      "why": "目录自己占一个名额，加上两个文件和一个子目录，共计四个。五减四还剩一个。",
      "step": 5
    },
    {
      "q": "作业刚被误删，删除前的 back1 快照仍在，底层块完整。优先从哪里恢复？",
      "a": [
        "从 .snapshot/back1 复制",
        "从 JournalNode 下载块",
        "从 report 导出原文件"
      ],
      "correct": 0,
      "why": "快照仍保留旧文件的引用。JournalNode 保存元数据修改日志，report 只提供状态信息，两者都不提供文件正文。",
      "step": 6
    }
  ],
  "recap": [
    "report 看整体，fsck 查具体块，安全模式和配额能解释部分写入失败。",
    "集群内磁盘利用率倾斜看 Balancer，大规模文件复制看 DistCp。",
    "名称配额含目录自身，空间配额考虑副本，快照依赖原集群的数据块。"
  ],
  "sources": [
    [
      "Apache Hadoop · 集群配置与端口",
      "https://hadoop.apache.org/docs/stable/hadoop-project-dist/hadoop-common/ClusterSetup.html"
    ],
    [
      "Apache Hadoop · HDFS 管理命令",
      "https://hadoop.apache.org/docs/stable/hadoop-project-dist/hadoop-hdfs/HDFSCommands.html"
    ],
    [
      "Apache Hadoop · DistCp",
      "https://hadoop.apache.org/docs/stable/hadoop-distcp/DistCp.html"
    ],
    [
      "Apache Hadoop · 名称与空间配额",
      "https://hadoop.apache.org/docs/stable/hadoop-project-dist/hadoop-hdfs/HdfsQuotaAdminGuide.html"
    ],
    [
      "Apache Hadoop · HDFS 快照",
      "https://hadoop.apache.org/docs/stable/hadoop-project-dist/hadoop-hdfs/HdfsSnapshots.html"
    ]
  ],
  lab: function(root,done){
  root.innerHTML=`<style>.ops9{font-size:14px;line-height:1.65;color:var(--ink);display:grid;gap:12px}.ops9 .o9head{display:flex;flex-wrap:wrap;gap:7px;align-items:center;justify-content:space-between}
  .ops9 small{display:block;color:var(--muted);font-size:12px;overflow-wrap:anywhere}.ops9 .o9title{font-size:16px;color:var(--teal)}
  .ops9 .o9line{display:grid;grid-template-columns:36px minmax(35px,1fr) 47px 38px;gap:5px;align-items:center;margin:9px 0;font-size:13px;font-variant-numeric:tabular-nums}
  .ops9 .o9line em{text-align:right;font-style:normal}.ops9 .o9line strong{text-align:right;font-size:12px}
  .ops9 .o9track{position:relative;height:15px;background:#dce6e8;border-radius:4px}.ops9 .o9track i{display:block;height:100%;border-radius:4px;transition:width .32s}
  .ops9 .o9track:after{content:"";position:absolute;left:50%;width:20%;inset-block:-3px;border-left:2px dotted var(--ink);border-right:2px dotted var(--ink)}
  .ops9 .o9time{font-size:13px;display:flex;gap:8px;flex-wrap:wrap;justify-content:space-between;margin:12px 0 5px}.ops9 input[type=range]{width:100%;max-width:100%;box-sizing:border-box;accent-color:var(--teal)}
  .ops9 .o9cases{display:grid;gap:8px;grid-template-columns:repeat(auto-fit,minmax(min(100%,155px),1fr));margin:10px 0}.ops9 .o9case{overflow-wrap:anywhere;background:white;border:1px solid var(--line);padding:10px;border-radius:10px}
  .ops9 .o9case b{display:block;margin:7px 0 1px;font-size:14px}.ops9 .o9block{display:flex;gap:6px;flex-wrap:wrap;justify-content:center;align-items:center;margin:8px 0}
  .ops9 .o9block span{color:var(--teal);padding:6px 12px;border:1px solid currentColor;background:white;border-radius:6px;font-weight:600}
  .ops9 .lab-actions{margin-top:12px}.ops9 .lab-note{overflow-wrap:anywhere}.ops9 button{white-space:normal}.ops9 .o9foot{display:flex;justify-content:space-between;gap:8px;flex-wrap:wrap;align-items:center}
  </style><div class="ops9">
  <section class="lab-board"><div class="o9head"><b class="o9title">01　扩容后的四台数据节点</b><span class="o9state"></span></div>
  <small>每台容量 100 GiB，合计已用 240 GiB。平均利用率 60%，虚线标出允许偏差 ±10 个百分点。</small>
  <div class="o9bars"></div>
  <label><span class="o9time"><span>本次迁移的有效带宽</span><b class="o9bw"></b></span><input class="o9range" type="range" min="10" max="200" step="10" value="80" aria-label="单次迁移带宽，单位 MiB 每秒"></label>
  <small class="o9estimate"></small>
  <div class="lab-actions"><button type="button" class="o9report">查询 report</button><button type="button" class="o9move">均衡一轮</button><button type="button" class="o9copy">改用 DistCp</button></div>
  <div class="o9msg lab-note" role="status" aria-live="polite"></div>
  <small>简化模型每轮从最满节点向最空节点移动 10 GiB，假定有可移动的块。真实调度要满足副本和机架约束。</small></section>
  <section class="lab-board"><div class="o9head"><b class="o9title">02　找回作业</b><span class="o9snapshot"></span></div>
  <small>本例已允许创建快照。下方只跟踪 hw.txt 的两块内容，忽略副本数量。两项演练可以独立进行。</small>
  <div class="o9cases"></div><div class="o9block"></div>
  <div class="lab-actions"><button type="button" class="o9take">创建 back1</button><button type="button" class="o9lose">模拟误删</button><button type="button" class="o9return">从快照复制回来</button></div>
  <div class="o9msg2 lab-note" role="status" aria-live="polite"></div></section>
  <div class="o9foot"><b class="o9score" role="status"></b><button type="button" class="o9reset">重新值班</button></div></div>`;
  const $=sel=>root.querySelector('.ops9 .o9'+sel);
  let used,report,stage,total;
  const balanced=()=>used.every(x=>x>=50&&x<=70);
  function score(){
    const ok=+balanced()+ +(stage===3);
    $('score').textContent=ok===2?'两项均已处理，值班完成。':'已处理 '+ok+' / 2 项';
    if(ok===2&&!total){total=true;done()}
  }
  function speed(){
    const b=+$('range').value;
    $('bw').textContent=b+' MiB/s';
    $('estimate').textContent='10 GiB = 10,240 MiB。理想单轮耗时约 '+(10240/b).toFixed(1)+' 秒，不计磁盘和其他业务开销。';
  }
  function bars(msg){
    $('state').textContent=balanced()?'✓ 全部进入目标区间':'仍有节点偏离';
    $('bars').innerHTML=used.map((x,i)=>{
      const tag=x>70?'偏高':x<50?'偏低':'达标',c=x>70?'var(--amber)':x<50?'#587b95':'var(--teal)';
      return `<div class="o9line"><b>DN${i+1}</b><div class="o9track"><i style="width:${x}%;background:${c}"></i></div><em>${x}%</em><strong style="color:${c}">${tag}</strong></div>`;
    }).join('');
    $('report').classList.toggle('primary',!report);
    $('move').classList.toggle('primary',report&&!balanced());
    $('move').disabled=balanced();
    $('msg').textContent=msg;score();
  }
  function snap(msg){
    const status=['尚未保护','已有只读快照','原路径缺失','✓ 已恢复'];
    $('snapshot').textContent=status[stage];
    const card=(path,ok,content)=>`<div class="o9case"><small>${path}</small><b>${ok?'▤ hw.txt':'— '+content}</b><small>${ok?'引用 B1、B2':'暂时没有引用'}</small></div>`;
    $('cases').innerHTML=card('/class',stage!==2,'文件已移除')+card('/class/.snapshot/back1',stage>0,'尚无快照');
    $('block').innerHTML=stage===3?'<span>旧 B1、B2</span> → 复制 → <span>新 B3、B4</span>':'<span>B1</span><span>B2</span> 共 2 个逻辑块';
    if(stage===3)$('cases').firstElementChild.lastElementChild.textContent='复制得到 B3、B4';
    ['take','lose','return'].forEach((s,i)=>{$(s).classList.toggle('primary',stage===i);$(s).disabled=stage>i});
    $('msg2').textContent=msg;score();
  }
  $('range').oninput=speed;
  $('report').onclick=()=>{report=true;bars('4 台在线，合计剩余 160 GiB。最高利用率 '+Math.max(...used)+'%，最低 '+Math.min(...used)+'%。'+(balanced()?'已经达标。':'总量够用，但分布不均。选一个操作来处理。'))};
  $('copy').onclick=()=>bars('DistCp 复制路径下的文件，会产生新的数据。当前目标是保持总量不变，把现有块分散到不同节点。请用均衡器。');
  $('move').onclick=()=>{
    if(!report)return bars('先查询 report，确认容量和节点状态，再决定是否均衡。');
    if(balanced())return;
    const a=used.indexOf(Math.max(...used)),b=used.indexOf(Math.min(...used));used[a]-=10;used[b]+=10;
    bars(`DN${a+1} → DN${b+1}，移动 10 GiB。已用总量始终为 240 GiB。`+(balanced()?'各节点已满足允许偏差，利用率不必完全相同。':'观察现在最高与最低的两台，再均衡一轮。'));
  };
  $('take').onclick=()=>snapOnly(0,'创建了只读的 back1。两条路径共享 B1、B2，实际数据块没有加倍。现在可以模拟误删。');
  $('lose').onclick=()=>snapOnly(1,'原路径消失，但快照仍引用旧块。可以从 /class/.snapshot/back1/hw.txt 复制回 /class/。');
  $('return').onclick=()=>snapOnly(2,'已通过普通文件复制恢复 hw.txt，新文件获得新的块。快照保持只读，并继续引用旧块。');
  function snapOnly(want,text){
    if(stage!==want){$('msg2').textContent=stage===0?'还没有快照。请先创建 back1。为保证本次练习可恢复，已暂停操作。':'当前文件仍在，先模拟一次误删。';return}
    stage++;snap(text);
  }
  $('reset').onclick=()=>{used=[90,80,70,0];report=false;stage=0;total=false;$('range').value='80';speed();bars('新加入的 DN4 还是空的。先查询 report 核对总量和各节点状态。');snap('当前只有原目录能找到作业。创建快照，观察逻辑块的数量。')};
  $('reset').click();
}
};

;const EXTRA = {
  "title": "从快照找回作业，数据块经历了什么",
  "after": 7,
  "frames": [
    "当前目录里有一个 hw.txt。箭头表示文件名指向的内容，这里用 B1 和 B2 表示文件的两个逻辑块。为了看清引用关系，图中省略了每块的多个副本。",
    "创建 back1 快照后，当前路径和只读路径都能找到同一份作业。它们指向相同的两个块，新增的是快照记录。",
    "用户移除了当前路径下的作业。因为快照还引用着 B1 和 B2，这两块内容仍然保留，暂时无法回收它们占用的空间。",
    "从只读快照里读取作业，确认内容正确、原路径已空，再把文件复制到原目录。橙色虚线标出这次复制要去的位置。",
    "普通文件复制完成后，恢复的文件拥有自己的新块 B3 和 B4。快照仍指向 B1、B2，两条路径都可以读到作业。"
  ],
  "tableTitle": "先分清故障类型，再选择操作",
  "tableAfter": 5,
  "table": [
    [
      "现场现象",
      "先查什么",
      "后续判断"
    ],
    [
      "整个集群写入受限",
      "安全模式状态、块报告",
      "先找出等待的原因，避免盲目强退"
    ],
    [
      "仅某个目录无法新建文件",
      "名称配额、空间配额",
      "有磁盘余量也可能触及目录上限"
    ],
    [
      "某份作业读取异常",
      "用 `fsck` 查块和副本",
      "确认是否仍有健康的数据来源"
    ],
    [
      "新节点很空，旧节点接近满载",
      "用 `report` 比较各节点利用率",
      "结合业务负载评估是否安排均衡"
    ],
    [
      "整个集群都接近满载",
      "总容量、剩余空间和增长速度",
      "均衡无法增加总容量，应规划扩容或清理"
    ]
  ],
  "qa": [
    [
      "两台机器各存 2 TiB，就一定均衡了吗？",
      "还要看容量。两台机器的总容量分别为 4 TiB 和 8 TiB 时，存 2 TiB 分别占 50% 和 25%。判断磁盘利用率是否接近，要比较这两个百分比。"
    ],
    [
      "快照之后才上传的文件也能从快照恢复吗？",
      "不能。比如 10 点拍快照，11 点才把作业交到目录，10 点的快照里没有这份作业。恢复前先确认文件在所选时间点已经存在。"
    ],
    [
      "如果只是某个副本损坏，应该优先从快照恢复吗？",
      "先检查同一块的其他副本。只要还存在健康的副本，HDFS 通常就能据此补齐副本。快照引用原有块，更适合处理误删或需要找回旧版本的情况。"
    ]
  ],
  draw: function(i){
  const ink='#344857',muted='#647989',line='#c8d6df',green='#198d7b',dark='#116854',mint='#dff5ea',blue='#3b6c9c',ice='#e9f2fe',orange='#bd6b1f',sand='#ffefdb';
  const txt=(x,y,t,c=ink,size=16,w=500)=>`<text x="${x}" y="${y}" text-anchor="middle" font-size="${size}" font-weight="${w}" fill="${c}">${t}</text>`;
  const rect=(x,y,w,h,bg,sc=line,dash=false,r=8)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${bg}" stroke="${sc}" stroke-width="1.5" ${dash?'stroke-dasharray="6 5"':''}/>`;
  const arrow=(d,n)=>`<path d="${d}" fill="none" stroke="${[green,blue,orange][n]}" stroke-width="2.4" ${n===2?'stroke-dasharray="6 5"':''} marker-end="url(#snap9${n})"/>`;
  let svg=`<svg xmlns="http://www.w3.org/2000/svg" role="img" aria-label="${['作业占用两个块','两个路径共用两个块','快照保留旧块','从快照复制','恢复文件有自己的新块'][i]}" viewBox="0 0 660 318" font-family="system-ui, Microsoft YaHei, sans-serif"><defs>${[green,blue,orange].map((c,k)=>`<marker id="snap9${k}" orient="auto" markerWidth="10" markerHeight="10" refX="9" refY="5" markerUnits="userSpaceOnUse"><path d="M0 0L10 5L0 10Z" fill="${c}"/></marker>`).join('')}</defs>`;
  const exists=i<2||i===4,waiting=i===3;
  const card=(x,snap)=>{
    const has=snap?i>0:exists,hot=snap?i>=1&&i<=3:i===0||i===4;
    const bg=has?(hot?mint:ice):!snap?sand:'#f7f9fa',sc=has?(hot?green:'#97b5d5'):!snap?'#dea261':line,fg=has?(hot?dark:blue):!snap?orange:muted;
    return txt(x,30,snap?'快照目录 · 只读':'当前目录 · 可写',ink,17,650)+
      rect(x-138,44,276,76,bg,sc,!has)+txt(x,71,snap?'/class/.snapshot/back1/':'/class/',ink,16,500)+
      txt(x,102,has?'hw.txt':snap?'还没有快照':waiting?'等待写入':'hw.txt 已移除',fg,18,650);
  };
  svg+=card(166,false)+card(494,true);
  const blocks=(x,old)=>{
    const hot=old?i<4:i===4,color=hot?dark:blue;
    return rect(x-122,211,244,90,'#fff',hot?green:'#97b5d5')+txt(x,236,old?'原文件的数据块':'恢复后分配的新块',ink,16,600)+[0,1].map(j=>{
      const u=x+(j===0?-52:52);
      return rect(u-47,247,94,42,hot?mint:ice,hot?'#90cdbd':'#97b5d5',false,4)+txt(u,274,'B'+(old?j+1:j+3),color,18,650);
    }).join('');
  };
  svg+=blocks(494,true);
  if(i<=1){
    svg+=arrow('M166 121 C166 175 425 145 449 209',i===0?0:1);
    svg+=txt(246,198,'当前文件引用',i===0?dark:blue,15);
  }
  if(i>0)svg+=arrow('M494 121 V208',i===4?1:0)+txt(556,171,'快照引用',i===4?blue:dark,15);
  if(i===3)svg+=arrow('M398 121 C366 198 220 198 192 122',2)+txt(300,156,'复制回原目录',orange,15,650);
  if(i===4)svg+=arrow('M166 121 V208',0)+txt(233,171,'新文件引用',dark,15)+blocks(166,false);
  else svg+=txt(166,247,['1 条路径','2 条路径','1 条路径','正在读取快照'][i],ink,17,600)+txt(166,277,['共 2 个逻辑块','仍为 2 个逻辑块','保留 2 个逻辑块','原内容仍然保留'][i],muted,16);
  return svg+'</svg>';
}
};

;LESSON.extra=EXTRA;LESSON.cap=deviceKit.subtitles?.[8]||[];BANK[9]=LESSON;
}
