// Teacher emphasis, section links, and independent drills.
const focusGroups=[2,3,5,7,10],focusDocs={
 2:[["单节点 Hadoop 配置","https://hadoop.apache.org/docs/stable/hadoop-project-dist/hadoop-common/SingleCluster.html"]],
 3:[["HDFS 架构与副本策略","https://hadoop.apache.org/docs/stable/hadoop-project-dist/hadoop-hdfs/HdfsDesign.html"],["HDFS 文件系统命令","https://hadoop.apache.org/docs/stable/hadoop-project-dist/hadoop-common/FileSystemShell.html"]],
 5:[["Cassandra 的读写一致性和副本交集","https://cassandra.apache.org/doc/latest/cassandra/architecture/dynamo.html"],["Redis Cluster 的一致性保证","https://redis.io/docs/latest/operate/oss_and_stack/management/scaling/"]],
 7:[["Apache Hadoop · MapReduce 任务与 Shuffle","https://hadoop.apache.org/docs/stable/hadoop-mapreduce-client/hadoop-mapreduce-client-core/MapReduceTutorial.html"]],
 10:[["Spark 集群角色","https://spark.apache.org/docs/latest/cluster-overview.html"],["Spark RDD 与 Shuffle","https://spark.apache.org/docs/latest/rdd-programming-guide.html"]]
};
const focusBank=[],focusMap=new Map();
FocusTopics.forEach((f,ix)=>{
 f.num=ix+1;f.code=('0'+f.num).slice(-2);f.route='focus'+f.code;
 f.items=f.questions.map(([q,options,key,why],k)=>{
  const a=options.split('|'),t=a.length===2?'判断':key.length>1?'多选':'单选';
  return {id:'fx'+f.code+'-'+(k+1),n:f.n,part:f.at[0],m:false,i:k+1,q,a,key,why,v:t==='多选'?3:2,t,focus:f.route}
 });
 focusMap.set(f.route,f);focusBank.push(...f.items);
});
const inFocus=n=>FocusTopics.filter(f=>f.n===n);
const focusSection=(n,i)=>FocusTopics.find(f=>f.n===n&&f.at.includes(i));
const focusStar=`<svg class="f-star" viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="m12 1.9 3 6.45 7.1.85-5.2 4.9 1.32 7.03L12 17.6l-6.22 3.53 1.32-7.03-5.2-4.9L9 8.35Z"/></svg>`;
const focusTag=(s='重点')=>`<span class="f-stamp">${focusStar}${esc(s)}</span>`;
const chapterTag=n=>FocusChapters[n]?focusTag(n===3?'整章重点':n===10?'重难点':'有重点'):'';
const focusNum=n=>inFocus(n).length*6;
const focusWritten=f=>!!S.draft[f.route+'-0']?.trim();
const focusScore=f=>f.items.filter(solved).length;
const viaTopics=n=>inFocus(n).map(x=>`<a href="#${x.route}"><span>${x.ref}</span>${x.title}${ico('next')}</a>`).join('');
function chapterSpot(n){
 let g=FocusChapters[n];
 if(!g)return n===4?`<div class="focusline"><b>课程目标</b>　《课程说明》第 5 页列出 HBase 等分布式存储技术。${notes[n]}</div>`:`<div class="focusline">${notes[n]}</div>`;
 return `<aside class="f-context"><div>${focusTag(g.badge)}<small>课件 · ${g.src}</small></div><p>${g.note}</p><div class="f-paths">${viaTopics(n)}</div><a class="f-tiny" href="#focus/group${n}">查看本章 ${focusNum(n)} 道专项练习 →</a></aside>`
}
// Lecture numbers follow the slides. Website sections may split one slide topic.
const focusPrompts={
 "2.5":["2.3.4","17、32–34","单机本地与伪分布式都可能只有一台机器。你能从进程和访问路径说明两者的区别吗？"],
 "2.6":["2.3.4","17、34–37","试着分别写出默认文件系统、元数据目录、数据块目录和副本数的属性名，再写出它们所在的配置文件。"],
 "2.7":["2.3.4","17、35–40","从初次安装流程中划掉日常重启不该重复的一步。再说明为什么只看到进程，还要实际写入和读回文件。"],
 "3.1":["3.1–3.3","1、3–8","先按文件分别计算块数，再乘以副本数。遇到空文件、未满的末块或恰好整除时，各该怎么算？"],
 "3.2":["3.3–3.4","1、9–13、17–22","画出“文件路径 → 有序块号 → 副本位置”。把一份副本迁移到另一台机器，哪一层会发生变化？"],
 "3.3":["3.3","1、10、13–16","第 10 页提出重启后的恢复问题。把 FsImage、EditLog 和 DataNode 块报告分别连到它们能恢复的信息上。"],
 "3.4":["3.5","1、23–31","按第 26 页画两台机架、三份副本。分别划掉一个节点和整座机架，逐块检查是否仍能读取。"],
 "3.5":["3.6.1","2、32–35","闭卷画出查询位置和读取正文的两条路径。第二块最靠近你的副本校验失败时，下一个请求发给谁？"],
 "3.6":["3.6.2","2、32、34、36","先画创建文件和申请块，再用两种颜色画出数据包与 ACK。某个节点掉线时，还有哪些包没有确认？"],
 "3.7":["3.7.1–3.7.2","2、37–42","给命令的两个路径标出“本地”或“HDFS”，写出上传、列目录、读回和下载。能打开管理页面能否证明整条路径可读？"],
 "3.8":["3.7.3","2、43、65–78","试着补全文件合并的循环。为什么输出流只建一次，而每个输入都要新开？短读后最后一个写入参数为什么必须是 n？"],
 "5.4":["5.5.1","25–32","第 32 页要求理解产品的设计取舍。用一次已经确认的写入解释，网络隔离时返回旧值与拒绝请求各失去哪项保证。"],
 "5.5":["5.5.2","25、33–36","举一个允许暂时不同、随后收敛的例子。再说明事务的 ACID 与分布式系统的 CAP 分别用 C 表达什么。"],
 "5.6":["5.5.3","25、36–38","把“自己刚写却读不到”和“先见新版又读到旧版”画成两条时间线，分别指出哪种保证失效。"],
 "5.7":["5.5.3","25、39–40","先在纸上构造两个不相交的读写集合，再把 R 增大 1。能推导出最少重叠几个副本，以及读写分别允许几台离线吗？"],
 "7.3":["7.2","13–15","把 Client、JobTracker、TaskTracker、Task 放到同一张图上。某次执行失败再重试后，哪些数会发生变化？"],
 "7.4":["7.3.1–7.3.2","16–24","区分 HDFS 块、输入分片和记录。逻辑 Map 数看哪一个？从分片到 Map 输入时，谁把原始字节解释成记录？"],
 "7.5":["7.3.3","16、25–29","为每条 Map 输出写出分区号，按分区、键排序，再判断能否做局部合并。把平均值直接相加会出现什么问题？"],
 "7.6":["7.3.3","16、25、29–31","为每个 Reduce 画出从各个 Map 拉取的数据。区分归并、同键分组和业务求和，分别写出中间结果。"],
 "10.3":["10.3.1–10.3.3","20–27","画两条箭头，分别表示申请资源和分发任务。给定 Executor 数、每个进程的核数和每任务核数，怎样算并行上限？"],
 "10.4":["10.3.4","20、28–33","一次 map 后原来的 RDD 还在吗？如果某一分区丢失，系统能通过哪条依赖链找回它？"],
 "10.5":["10.3.4","20、31–33","把一段程序中的转换与动作分开标记。执行到哪个操作时需要结果？一条没有被动作引用的分支会参与本次计算吗？"],
 "10.6":["10.3.4","20、34–43","照第 42 页解释分区 7 → 9 → 13 为什么可以连续推进，再沿依赖逆推，说明整张图怎样得到三个 Stage。"]
};
function focusSectionNote(n,i){
 const f=focusSection(n,i);if(!f)return '';
 const [ref,pages,tip]=focusPrompts[n+'.'+i]||[f.ref,f.pages,f.trap];
 const badge=n===7&&i===4?'重点内容':f.flag;
 return '<aside class="f-inline"><div class="f-inlinehead">'+focusStar+'<b>课件 '+ref+'　'+badge+'</b><small>第 '+pages+' 页</small></div><p>'+fmt(tip)+'</p><div><a href="#'+f.route+'">读专题精讲 →</a><a href="#'+f.route+'/demo">动手推演</a><a href="#'+f.route+'/drill">练 6 题</a></div></aside>'
}
function focusBanner(){
 const done=focusBank.filter(solved).length,filled=FocusTopics.filter(focusWritten).length;
 return `<a class="f-banner" href="#focus"><div>${focusStar}<b>老师划的重点</b></div><span>5 章 · 12 个专题 · 72 道专项题</span><small>已答对 ${done}/60　已写 ${filled}/12</small>${ico('next')}</a>`
}
function focusOverview(){
 const done=focusBank.filter(solved).length,filled=FocusTopics.filter(focusWritten).length,bad=focusBank.filter(q=>S.study[q.id]?.wrong);
 const next=FocusTopics.find(f=>focusScore(f)<5||!focusWritten(f));
 const entry=next?next.route+(focusScore(next)===5?'/write':''):'focus/group3';
 const counts=`<div class="f-dash"><div><span>专项客观题答对</span><strong>${done} <small>/ 60</small></strong><progress max="60" value="${done}"></progress></div><div><span>专项主观题已写</span><strong>${filled} <small>/ 12</small></strong><progress max="12" value="${filled}"></progress></div></div>`;
 let body=headline('课件导读　 /　 5 章 · 12 个专题','老师划的重点','金色星标对应课件上的明确要求，页码按每章单独计算。每个专题都配了分步讲解、可操作的例子、5 道客观题和 1 道主观题。72 道专项题均为自编，切换题库后也能继续练。课件重点可用来安排复习，不代表考试范围。')+counts;
 body+=row(link(entry,next?(done||filled?'继续未完成的专题':'从第一个专题开始'):'回顾 HDFS','primary')+link('focus03','先学 HDFS')+link('focusMix',!S.focusMix?'考前混练 12 题':S.focusMix.finished?'查看混练成绩':'继续 12 题混练')+(bad.length?link('focusErrors','专项错题 '+bad.length):''));
 body+=`<div class="f-toc">${focusGroups.map(n=>`<a href="#focus/group${n}">${pad(n)} ${['Hadoop','HDFS','NoSQL','MapReduce','Spark'][focusGroups.indexOf(n)]}</a>`).join('')}</div>`;
 for(let n of focusGroups){
  const g=FocusChapters[n];
  body+=section('group'+n,short[n],`<div class="f-origin"><span>${focusTag(g.badge)}　${g.src}</span><p>${g.note}</p></div><p class="bodytext"><b>练到能做什么</b>　${g.goal}</p>`+inFocus(n).map(f=>{
    let missed=f.items.filter(q=>S.study[q.id]?.wrong).length;
    return `<article class="f-card"><div class="f-code">专题 ${f.code}　·　课件 ${f.ref}</div><h3><a href="#${f.route}">${f.title}</a></h3><div class="f-progress"><span>答对 ${focusScore(f)} / 5</span><span>${focusWritten(f)?'已写主观题':'待写主观题'}</span>${missed?'<strong>待订正 '+missed+'</strong>':''}</div><div class="f-cardlinks"><a href="#${f.route}">读精讲</a><a href="#${f.route}/demo">动手推演</a><a href="#${f.route}/drill">练 6 题 →</a></div></article>`
  }).join('')+`<div class="f-foot">${chapterLink(n,'回到第 '+n+' 章正文')}　·　<a href="#ch${n}/lab">本章实验</a></div>`,`<span class="sectno">${pad(n)}</span>　${g.name}`)
 }
 return body+section('scope','其他学习要求',`<p>《课程说明》第 5 页还把 HBase、云数据库等列入分布式存储的学习目标，提到流计算、图计算和数据可视化。课件的“自学”“不讲”和“实验课”只表示教学安排，不能直接推出考试会排除这些内容。</p>`+table([['课件位置','教学标注'],['第 2 章第 17 页','2.3.1–2.3.3 略，2.3.4 重点'],['第 4 章第 2、61 页','4.5、4.6 不讲，4.7 实验课'],['第 5 章第 9、43 页','比较部分了解，MongoDB 自学'],['第 6 章第 1、2 页','云数据库整章自学'],['第 7 章第 2、42 页','WordCount、编程实践在实验课讲解'],['第 10 章第 2、44、48、57 页','Spark SQL、部署不讲或自学，RDD 基本操作自学']])+box('编号怎么读','页码与小节编号按各章课件标注。网站为了分步讲解会拆分小节，例如课件 3.6 对应正文 3.5 和 3.6。教学重点供复习排序参考，不代表正式的考试范围或题型。')+row(link('practice','习题中心')+link('local','综合自测卷')+link('sources','资料来源')))
}
function focusPage(f){
 const [ask,hint,solution,rubric]=f.task, last=FocusTopics[f.num], g=FocusChapters[f.n],label=`<a href="#focus/group${f.n}">${focusStar} 老师划的重点</a>　 /　专题 ${f.code}`;
 const top=headline(label,f.title,fmt(f.intro))+`<div class="f-origin"><span>${focusTag(f.flag)}　第 ${f.n} 章 · 课件 ${f.ref} · 第 ${f.pages} 页</span><p>${g.note}</p></div>`+row(link(f.route+'/demo','动手推演')+link(f.route+'/drill','练 5 道客观题','primary')+link(f.route+'/write','主观题'))+
 `<div class="v-dive">${lessonsOf(f.n).filter(x=>f.at.includes(x.part)).map(x=>`<a href="#${x.route}"><small>图解 ${two(x.k)}</small> ${x.title} →</a>`).join("")}<a href="#ch${f.n}/studio">本章订单实验 →</a></div><p class="sub">对应网站正文　${f.at.map(i=>`<a href="#ch${f.n}/s${i}">${f.n}.${i}</a>`).join('　')}</p>`;
 const explain=section('explain','分步讲解',f.steps.map(([h,p],j)=>`<div class="f-step"><span>${j+1}</span><h3>${h}</h3><p>${fmt(p)}</p></div>`).join('')+(f.table?table(f.table):'')+(f.codeBlock?`<pre class="snippet"><code>${esc(f.codeBlock)}</code></pre>`:''));
 const [title,problem,...lines]=f.example;
 const example=section('case','例题与推导',`<div class="f-example"><h3>${title}</h3><p>${fmt(problem)}</p>${list(lines)}</div>`+box('容易失分',fmt(f.trap)));
 const lab=section('demo','动手推演','<div class="fx-lab" id="focusLab"></div>');
 const drill=section('drill','专项客观题',`<p class="sub">自编练习 · <strong data-focus-score></strong>。点“核对答案”后看推导。答错或直接看解析的题会进入错题本。</p>`+f.items.map(q=>card(q,'focused')).join(''));
 const writtenSection=section('write','专项主观题',written(f.route,{ask,hint,solution,rubric,source:'自编综合题 · 对照课件 '+f.ref},0));
 return top+explain+example+lab+drill+writtenSection+section('continue','拓展与下一步',`<div class="refList">${focusDocs[f.n].map(([t,url])=>ext(url,esc(t)+' ↗')).join('')}</div>`+row(link('focus/group'+f.n,'返回重点清单')+link('ch'+f.n+'/s'+f.at[0],'回到正文')+link('wrong','错题本'))+`<div class="turnpage"><a href="#${f.num===1?'focus':FocusTopics[f.num-2].route}">← ${f.num===1?'全部重点':'上一专题'}</a><a href="#${last?last.route:'local'}">${last?'下一专题 · '+last.title:'做综合自测卷'} →</a></div>`)
}
function focusRefresh(){
 mixProgress();
 const f=focusMap.get(route);
 if(f&&$('[data-focus-score]'))$('[data-focus-score]').textContent='本专题已答对 '+focusScore(f)+' / 5';
}
function focusSearch(){
 return [['focusMix','12 题考前混练','老师划的重点 12 专题 自测 错题 重练'],['focus','老师划的重点','课件重点 熟练掌握 重点难点 专题 练习 自学 不讲'],...FocusTopics.flatMap(f=>[
  [f.route,'重点 '+f.ref+'　'+f.title,[f.intro,f.flag,f.trap,...f.example,...f.steps.flat(),f.codeBlock||''].join(' ')],
  [f.route+'/write',f.title+' · 专项主观题',f.task[0]],
  ...f.items.map(q=>[f.route+'/q'+q.id,'专题 '+f.code+' · 第 '+q.i+' 题',q.q+' '+q.a.join(' ')])
 ])]
}
function focusSave(){
 const study={},special={};
 for(const [id,result] of Object.entries(S.study)) ((id.startsWith('fx')||id.startsWith('ls'))?special:study)[id]=result;
 const {study:unused,m,...rest}=S;
 localStorage.setItem(storeKey,JSON.stringify({study,m}));
 localStorage.setItem(sharedKey,JSON.stringify({...rest,special}))
}
function focusRestore(out,backup,version){
 // Backups exported before the focus lessons did not contain this progress.
 if(!version&&!Object.keys(backup.study).some(id=>id.startsWith('fx'))&&!Object.keys(backup.draft).some(id=>id.startsWith('focus'))){
  for(let q of focusBank)if(S.study[q.id])out.study[q.id]={...S.study[q.id]};
  backup=S;
 }
 out.focusMix=cleanFocusMix(backup.focusMix);
 for(let f of FocusTopics){
  let k=f.route+'-0';
  out.draft[k]=String(backup.draft[k]||'');
  for(let j=0;j<3;j++)out.mark[k+'-'+j]=!!backup.mark[k+'-'+j];
 }
}

// Small deterministic teaching models. These controls never run shell commands or submit input.
function mountFocusDemo(f,root){
 const choose=(name,values,start=0)=>({name,values,start});
 const chain=(nodes,dir='→')=>`<div class="fx-chain">${nodes.map((x,i)=>(i?'<i>'+dir+'</i>':'')+'<b>'+x+'</b>').join('')}</div>`;
 const note=s=>`<p class="fx-answer">${s}</p>`;
 const nums=(arr)=>`<div class="fx-metrics">${arr.map(([t,v])=>'<div><small>'+t+'</small><strong>'+v+'</strong></div>').join('')}</div>`;
 const blocks=(items)=>`<div class="fx-bins">${items.map(([t,x,c])=>`<div class="${c||''}"><b>${t}</b><span>${x}</span></div>`).join('')}</div>`;
 const ticks=(vals)=>`<div class="fx-ticks">${vals.map(([x,status])=>`<span class="${status}">${x}</span>`).join('')}</div>`;
 const routeTable=(a,b,c)=>`<div class="fx-wire"><b>${a}</b><span>${b} →</span><b>${c}</b></div>`;
 const range=(n,start=1)=>Array.from({length:n},(_,i)=>start+i);
 const question=(h,p,inputs,calc)=>{
  root.innerHTML=`<div class="fx-head"><h3>${h}</h3><button type="button" data-resetfx>重置</button></div><p>${p}</p>
  <div class="fx-choices">${inputs.map(({name,values,start},k)=>`<label>${name}<select data-param="${k}">${values.map((v,i)=>`<option value="${i}" ${start===i?'selected':''}>${esc(v)}</option>`).join('')}</select></label>`).join('')}</div><div class="fx-result" aria-live="polite"></div>`;
  const selects=Array.from(root.querySelectorAll('select'));
  function update(){root.querySelector('.fx-result').innerHTML=calc(...selects.map(s=>Number(s.value)))}
  selects.forEach(s=>s.onchange=update);root.querySelector('[data-resetfx]').onclick=()=>{selects.forEach((s,k)=>s.value=inputs[k].start);update()};update()
 };
 switch(f.num){
 case 1:
  return question("同一路径，两套文件","本地 /demo 中只有 a.txt，HDFS 的 /demo 中只有 b.txt。切换默认文件系统和命令的地址，预测输出。",[choose('默认文件系统',['HDFS','本地']),choose('命令中的路径',['/demo','file:///demo','hdfs://localhost:9000/demo'])],(d,k)=>{
   let h=k===2||k===0&&!d;
   return chain([k?'显式指定协议':'补全默认地址',h?'HDFS':'本地文件系统',h?'b.txt':'a.txt'])+blocks([['本地磁盘','a.txt',h?'':'good'],['HDFS','b.txt',h?'good':'']])+note('执行 hadoop fs -ls 后会看到 '+(h?'b.txt':'a.txt')+'。'+(k?'这里的协议已经写明，改变默认设置不会改变结果。':'命令里只有绝对路径，改变默认文件系统再试。'))
  });
 case 2:
  return question("选择一条有用的排查路径","先看当前证据，再选下一步。这里仅演示判断逻辑，不会执行命令。",[choose('当前状况',['客户端能运行，连接 NN 失败','能列目录，活跃 DN 为 0','能上传，作业等不到容器','已有数据，正常重启']),choose('下一步',['核对 NN 地址与进程','查 DN 注册与日志','查 YARN 及队列容量','启动并读回原文件','重新格式化'])],(i,j)=>{
   let levels=[['客户端','可运行'],['HDFS 元数据',i===0?'连接失败':'可访问'],['数据节点',i===0?'待查':i===1?'未注册':'能读写'],['YARN',i===2?'等待资源':'未检查']];
   if(i===3)levels=[['名称空间','已有数据'],['服务','待启动'],['读回验证','待执行']];
   let why=['先核对访问的是哪台名称节点、服务端口是否匹配，确认目标服务已启动。','有元数据响应却没有可接收正文的节点，先查数据目录、磁盘状态和 DN 注册。','HDFS 存储可用，等待容器是另一条路径，核对可用节点与队列余量。','保留原有命名空间，启动所需的服务后读回旧文件，确认访问路径正确。'][i];
   return blocks(levels.map(([t,v],k)=>[t,v,k===(i===3?1:i+1)?'warm':'']))+note((j===4?'不可这样操作。重新格式化可能破坏已存在的数据。':j===i?'选择合理。':'再看哪一层已经通过了验证。')+why)
  });
 case 3:
  return question("末块只保存实际内容","调整文件长度和块上限，再改变离线节点的数量。假设每块原来在相同的三个节点上各有一份，暂不补副本。",[choose('文件大小 · MiB',[0,63,64,65,128,129,260],5),choose('块上限 · MiB',[64,128]),choose('节点离线数',[0,1,2,3])],(i,j,k)=>{
    let size=[0,63,64,65,128,129,260][i],b=[64,128][j],n=Math.ceil(size/b),last=size-(n-1)*b;
    return (n?blocks(range(n).map(t=>['块 '+t,(t===n?last:b)+' MiB',t===n?'warm':'good'])):'<p>空文件没有数据块。</p>')+nums([['逻辑块数',n],['在线实例',n*(3-k)],['在线有效内容',(3-k)*size+' MiB']])+note(n?`每块还有 ${3-k} 份在线，${k===3?'当前无法从这些节点读到正文':'可以读完整文件'}。目标副本总数为 ${n*3}，此刻少 ${n*k} 份在线实例。离线不等于永久丢失。`:'仍可登记空文件的元数据，但它无需数据块。')
  });
 case 4:
  return question("跨块读取和故障切换","文件共 140 MiB，块上限为 64 MiB。这次要连续读 12 MiB。先判断会读哪些块，再让第二块的首选副本损坏。",[choose('起始偏移 · MiB',[48,52,60,64,120,128],2),choose('第二块的副本',['D2 正常','D2 校验失败，D3 可用','D2 和 D3 均不可用'])],(i,j)=>{
    const start=[48,52,60,64,120,128][i],end=start+12;
    let missing=false,used=false,tot=0;
    let segments=range(3,0).map(k=>{
     const count=Math.max(0,Math.min(end,(k+1)*64,140)-Math.max(start,k*64));
     if(!count)return ['块 '+(k+1),'无须读取',''];
     if(missing)return ['块 '+(k+1),'等待前一块恢复',''];
     if(k===1){used=true;if(j===2){missing=true;return ['块 2','两份均不可用','warm']}}
     tot+=count;return ['块 '+(k+1),['D1',j?'D3':'D2','D4'][k]+' · '+count+' MiB','good']
    });
    return blocks(segments)+note(`目标区间 [${start}, ${end})，可连续读到 ${tot} MiB。${!used?'本次没有用到第二块，故障不会影响这次读。':missing?'不能跳过第二块再拼接后面的内容。':j?'报告 D2 的坏副本，改从 D3 读同一块。':'客户端直接从对应数据节点读取。'}`)
  });
 case 5:
  return question("等 ACK 回来，包才能出队","共发出 6 个包。改变连续收到成功确认的数量，再看链路断开后要处理哪些包。",[choose('已连续确认',[0,1,2,3,4,5,6],4),choose('管道状态',['正常发送','D2 离线，重建后'])],(k,j)=>{
   const nodes=j?['客户端','D1','D3']:['客户端','D1','D2','D3'];
   return '<small>数据包方向</small>'+chain(nodes)+'<small>成功确认方向</small>'+chain([...nodes].reverse())+ticks(range(6).map(v=>['包 '+v+' · '+(v<=k?'已确认':'待确认'),v<=k?'good':'warm']))+note(k===6?'队列已空。若全部数据都已写完，还要关闭输出流并请求完成文件。':`还有 ${6-k} 个包未确认。${j?'恢复时从未确认范围着手，图中先展示两台幸存节点，后续补副本依策略而定。':'客户端不能仅凭发出数据就删除对应的队列记录。'}`)
  });
 case 6:
  return question("让写错长度的代码暴露出来","固定 8 字节缓冲区，每轮尽可能读满。切换写入方式，观察末次短读后多写的旧内容。",[choose('文件长度 · 字节',[8,9,11,15,16,18],2),choose('传给 write 的长度',['本次读到的 n','buf.length'],1)],(i,j)=>{
   const size=[8,9,11,15,16,18][i],count=Math.ceil(size/8),valid=size-8*(count-1),out=j?count*8:size;
   return '<small>最后一轮的缓冲区，下标从 0 算起</small>'+ticks(range(8,0).map(k=>[k+' · '+(k<valid?'有效':j?'误写':'跳过'),k<valid?'good':j?'warm':'']))+nums([['末次读取',valid],['共写出',out],['多写',out-size]])+note(!j?'按 n 写入，不会写出有效区间以外的字节。':valid===8?'本例恰好整除，错误暂时没有暴露。换成 9 字节再试。':'最后一轮中只有前 '+valid+' 字节更新，末尾 '+(8-valid)+' 字节会把旧内容带入结果。')
  });
 case 7:
  return question("乙站点能看见什么","甲刚确认名字已从 A 改为 B。乙与甲的网络可能中断，乙暂时只有旧值。选择读策略，观察读者看到了什么。",[choose("同步状态",["分区持续，乙未更新","通信恢复，乙已同步"]),choose("乙的策略",["先返回本地值","无法确认就拒绝本次请求"])],(i,j)=>{
   const result=i?'返回 B':j?'未成功读取':'返回 A';
   return blocks([['甲 · 已确认','B','good'],['乙 · 当前值',i?'B':'A',i?'good':'warm'],['用户看到',result,i?'good':'warm']])+note(i?'这次读可以成功且读到 B。一次成功不能证明系统在所有网络故障下都满足两项保证。':j?'乙为了避免返回旧值拒绝本次操作。正常节点没有成功提供这次读取，可用性受影响。':'读请求得到了回应，但读到了早于已完成写入的 A。这次操作没有满足线性一致性。')
  });
 case 8:
  return question("手动构造最小交集","固定 5 个副本。写从左侧选，读从右侧选，让两个集合尽量错开。再改成同侧选，比较“可能相交”和“必然相交”。",[choose("写确认 W",range(5),2),choose("读响应 R",range(5),1),choose("读取方向",["从右选，尽量错开","从左选，尽量重叠"])],(i,j,k)=>{
   const w=i+1,r=j+1,least=Math.max(0,w+r-5),actual=k?Math.min(w,r):least;
   return '<div class="fx-sets">'+range(5,0).map(v=>{let a=v<w,b=k?v<r:v>=5-r;return `<div class="${a&&b?'common':''}"><b>${'ABCDE'[v]}</b><span class="${a?'isW':''}">${a?'写':'·'}</span><span class="${b?'isR':''}">${b?'读':'·'}</span></div>`}).join('')+'</div>'+nums([['本次交集',actual],['最少重叠',least],['写允许离线',5-w]])+note(`W + R = ${w+r}，${least?'超过 5，因此任意选择至少重叠 '+least+' 台。':'没有超过 5。即使这次重叠，也可以构造完全错开的读法。'}在 W = ${w} 时，要保证相交，最小 R 是 ${6-w}。`)
  });
 case 9:
  return question("一次故障，由谁来处理","切换调度架构，再让一个任务尝试失败。假设共有 6 个逻辑 Map 任务，每个失败的任务只重试一次。",[choose('架构',['第一代 MapReduce','YARN 上的 MapReduce']),choose('首次失败数',[0,1,2,3],1)],(i,j)=>{
   return (i?routeTable('Client','提交应用','ResourceManager')+routeTable('应用 AM','申请容器','ResourceManager')+routeTable('应用 AM','请求启动','NodeManager'):routeTable('Client','提交作业','JobTracker')+routeTable('TaskTracker','心跳与进度','JobTracker')+routeTable('JobTracker','分派任务','TaskTracker'))+nums([['逻辑任务',6],['额外重试',j],['总尝试',6+j]])+note((i?'应用的 AM 跟踪任务尝试，资源由 RM 统筹，NM 管本机容器。':'JobTracker 负责决定重试，由 TaskTracker 启动任务尝试。')+'同一分片的重试不会产生新的逻辑 Map 任务。')
  });
 case 10:
  return question("从两个 Map 任务跟踪每个键","输入 M1 为 a b a，M2 为 b c a。a、b、c 依次编号 0、1、2，对 Reduce 数取余得到目标分区。调整合并和分区，观察传输量与最终结果。",[choose("本地合并",["关闭","每片按词合并一次"]),choose("Reduce 数",["1 个","2 个","3 个"],1)],(combine,parts)=>{
    const rows=['aba','bca'].map(s=>combine?[...new Set(s)].map(k=>[k,s.split(k).length-1]):[...s].map(k=>[k,1]));
    const part=k=>'abc'.indexOf(k)%(parts+1);
    const grouped=range(parts+1,0).map(()=>({}));
    for(const [k,v] of rows.flat())(grouped[part(k)][k]??=[]).push(v);
    let partsUI=grouped.map((sets,i)=>['R'+i,Object.keys(sets).sort().map(k=>k+' ['+sets[k].join(', ')+'] → '+sets[k].reduce((a,b)=>a+b,0)).join('　'),'good']);
    return '<small>Map 输出及去向</small>'+blocks(rows.map((a,i)=>['M'+(i+1),a.map(([k,v])=>`(${k},${v}) → R${part(k)}`).join('　')]))+'<small>按键分组后再求和</small>'+blocks(partsUI)+note('一共传输 '+rows.flat().length+' 条记录，最终仍是 a × 3、b × 2、c × 1。'+(combine?'M1 本地的两个 a 被合并，M2 没有重复键。':'注意相同键在各个 Map 中都发往同一分区。'))
  });
 case 11:
  return question("核心够用，为什么任务还要分批","假设有 13 个等时任务。每个任务只能使用同一个 Executor 内的核心，内存足够。改变资源配置，比较每批能运行多少个。",[choose("Executor 数",[1,2,3,4],1),choose("每个进程核心数",[3,4,5,6],2),choose("每任务核心数",[1,2,3],1)],(a,b,c)=>{
    const count=a+1,cores=b+3,cost=c+1,each=Math.floor(cores/cost),slots=count*each,rounds=Math.ceil(13/slots);
    return blocks(range(count).map(i=>['进程 '+i,each+' 个位置，余 '+(cores-each*cost)+' 核','good']))+ticks(range(rounds,0).map(k=>['第 '+(k+1)+' 批 · '+Math.min(slots,13-k*slots)+' 个任务',k===rounds-1?'warm':'']))+note(`每进程向下取整得到 ${each} 个位置，总共 ${slots} 个。13 ÷ ${slots} 向上取整得到 ${rounds} 批。个别核心不能跨进程拼接。`)
  });
 case 12:
  return question("沿着依赖切分 Stage","选一条新的计算链。将确实引发数据重分布的步骤作为边界。这里限定一个动作、无缓存、无复用，每个待算分区一个任务。",[choose("计算图",["只有窄依赖","按键聚合一次","换键再聚合","两支分别 Shuffle 再汇合"],1),choose("输入分区数",[2,4,5,8],1),choose("首次目标分区数",[2,3,4],1)],(i,j,k)=>{
    const x=[2,4,5,8][j],y=k+2,z=2;
    const stages=[
     [[x,'map → filter → 返回结果']],
     [[x,'map → 写出键值对'],[y,'按键聚合 → 返回结果']],
     [[x,'map → 写出用户键'],[y,'按用户聚合 → 换城市键 → 写出'],[z,'按城市聚合 → 返回结果']],
     [[x,'支路 A 写出分区'],[x,'支路 B 写出分区'],[y,'相同分区汇合 → 返回结果']]
    ][i];
    const cell=([v,t],a)=>`<div class="fx-stage"><small>Stage ${a}　·　${v} 个 Task</small><strong>${t}</strong><div>${range(v).map(()=>'<i></i>').join('')}</div></div>`;
    const border='<div class="fx-cut">↓　Shuffle　↓</div>';
    let body=i===3?'<div class="fx-split">'+cell(stages[0],0)+cell(stages[1],1)+'</div><div class="fx-cut">↓　两次独立的 Shuffle　↓</div>'+cell(stages[2],2):stages.map(cell).join(border);
    const total=stages.reduce((s,r)=>s+r[0],0);
    root.querySelector('[data-param="2"]').disabled=i===0;
    return body+nums([['Stage 数',stages.length],['Task 总数',total]])+note(['转换在分区内连续执行，不新增 Shuffle。','按键聚合需要重新分区，形成一个边界。','换键之后再按新键分区，第二次聚合固定输出 2 个分区。','两支各自有相同数量的输入分区，分别做一次 Shuffle，最后按相同分区号汇合。不能只数最长的一条链。'][i]+'任务数按阶段相加，'+stages.map(a=>a[0]).join(' + ')+' = '+total+'。')
  });
 }
}


// One question per topic. Keep this attempt separate until the learner checks it.
function cleanFocusMix(x){
 if(!x||!Array.isArray(x.ids)||x.ids.length!==FocusTopics.length||!x.ids.every((id,i)=>FocusTopics[i].items.some(q=>q.id===id)))return null;
 const picks={};
 for(const id of x.ids){
  const q=byId[id],s=x.picks?.[id];
  if(typeof s==='string'&&s&&s.length<=q.a.length&&s===[...new Set(s)].sort().join('')&&[...s].every(l=>'ABCD'.slice(0,q.a.length).includes(l))&&(s.length===1||q.t==='多选'))picks[id]=s;
 }
 return {ids:x.ids.slice(),picks,finished:!!x.finished}
}
function newFocusMix(){
 const previous=S.focusMix?.ids||[];
 const ids=FocusTopics.map(f=>{
  const missed=f.items.filter(q=>S.study[q.id]?.wrong);
  const fresh=f.items.filter(q=>!S.study[q.id]?.checked&&!previous.includes(q.id));
  const rest=f.items.filter(q=>!previous.includes(q.id));
  const pool=missed.length?missed:fresh.length?fresh:rest;
  return pool[Math.floor(Math.random()*pool.length)].id
 });
 S.focusMix={ids,picks:{},finished:false};save();go('focusMix',true)
}
function checkFocusMix(confirm=false){
 let m=S.focusMix;if(!m||m.finished)return;
 const left=m.ids.filter(id=>!m.picks[id]);
 if(!confirm)return dialog('核对专项混练', '<p>'+(left.length?'还有 '+left.length+' 道未答。':'已完成全部 12 题。')+'本次结果会更新对应专项题的进度。错题和未答题进入错题本。</p>'+row(btn('scoreMix','确认核对','primary')+(left.length?link('focusMix/q'+left[0],'去做未答题'):'')+btn('close','继续检查')));
 m.finished=true;
 for(let id of m.ids)judge(byId[id],m.picks[id]||'');
 save();go('focusMix',true)
}
function mixProgress(){
 const m=S.focusMix;if(route!=='focusMix'||!m||m.finished)return;
 const done=m.ids.filter(id=>m.picks[id]).length;
 for(const el of $$('[data-mix-progress]'))el.textContent='已答 '+done+' / '+m.ids.length;
 for(const el of $$('[data-mix-id]')){
  const done=!!m.picks[el.dataset.mixId];
  el.classList.toggle('picked',done);el.setAttribute('aria-label','第 '+el.textContent+' 题，'+(done?'已答':'未答'));
 }
}
function mixPage(){
 const m=S.focusMix,title=headline('老师划的重点　 /　 5 章综合练习','12 题考前混练','从 60 道专项客观题中，每个专题抽 1 题。优先复习错题，其次选未做过的题。每题 1 分，多选需全部选对。');
 if(!m)return title+row(btn('newMix','开始混练','primary')+link('focus','回到重点清单'))+section('range','本次覆盖',table([['章节','主要考点','题数'],...focusGroups.map(n=>['第 '+n+' 章',FocusChapters[n].name,inFocus(n).length+' 题'])])+box('进度如何计算','作答中可随时离开，回到本页继续。核对后才会更新专项进度与错题本。原有模拟卷和综合自测卷的成绩单独保留。'));
 const qs=m.ids.map(id=>byId[id]),right=q=>m.picks[q.id]===q.key;
 const done=m.finished,bad=qs.filter(q=>!right(q));
 const nav=`<nav class="f-mix-nav" aria-label="混练答题卡">${qs.map((q,j)=>`<a href="#focusMix/q${q.id}" data-mix-id="${q.id}" class="${done?right(q)?'picked':'missed':''}" aria-label="第 ${j+1} 题，${done?right(q)?'答对':'待订正':'未答'}">${j+1}${done?right(q)?' ✓':' ×':''}</a>`).join('')}</nav>`;
 const controls=()=>done?row(link('focus','回到重点清单')+link('focusErrors','专项错题')+btn('newMix','再抽一组','primary')):row(btn('checkMix','核对这 12 题','primary')+link('focus','返回重点清单')+'<span class="sub" aria-live="polite" data-mix-progress></span>');
 const summary=done?`<div class="f-origin"><b>本次得分　${qs.length-bad.length} / ${qs.length}</b><p>${bad.length?'点下方的专题名回看讲解。错题订正后，本次得分会保留到下一轮混练。':'全部答对了。试试合上讲解，独立写出每章的主观题。'}</p>${bad.map(q=>`<p>${revisit(q)}</p>`).join('')}</div>`:'<p class="sub">答案保存在当前浏览器，核对前可以返回修改。点击题号定位，✓ 表示已选。</p>';
 return title+summary+nav+controls()+focusGroups.map(n=>section('mix'+n,short[n],qs.filter(q=>q.n===n).map(q=>card({...q,v:1},'mix')).join(''))).join('')+controls()
}
