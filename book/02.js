/* Interactive examples for Chapter 2 */

(()=>{
const q=id=>document.getElementById(id);
const words=['north','south','north','south','east','north'];
let stages=[['先圈出词','同一行的单词由空格隔开。每次出现代表一次刷卡。',0],...words.map((w,i)=>['读第 '+(i+1)+' 个词','给 '+w+' 多画一笔。看看另外两个计数器是否改变。',i+1])];
Book.play('wordsTwo',[{name:'一个人顺序读',steps:stages},{name:'两个人分行读',steps:[
 ['各拿一行','甲读第一行，乙读第二行。把纸折一下，先别看另一行。',0],
 ['同时读第一个词','甲记 north 一次，乙记 south 一次。',1],
 ['同时读第二个词','甲新增一次 south，乙新增一次 east。',2],
 ['两行读完','甲读到最后一个 north，乙也读到了 north。两个局部结果都含有同一个词。',3],
 ['按门名合在一起','北门 2 + 1，南门 1 + 1，东门 0 + 1。结果和一个人读完一致。',4]
]}],(n,i,d)=>{
 let line=k=>'<div class="wordrow">'+words.slice(k,k+3).map((w,j)=>'<i class="'+(j+(d?0:k)<n?'act':'')+'">'+w+'</i>').join('')+'</div>';
 let tally=(ws,name)=>'<div class="tallyTwo">'+['east','north','south'].map(w=>{let v=ws.filter(t=>t===w).length;return '<span>'+name+' '+w+'<b>'+('<i></i>'.repeat(v)||'·')+' '+v+'</b></span>'}).join('')+'</div>';
 return d&&n<4?line(0)+tally(words.slice(0,n),'甲')+line(3)+tally(words.slice(3,3+n),'乙'):line(0)+line(3)+tally(words.slice(0,d?6:n),'')
});
const ways=[
 ['本地执行','在本机上读本机磁盘，程序自己完成统计。HDFS 和 YARN 没有参与。','本机目录','本地执行器'],
 ['只换存储','客户端用 HDFS 取文件，计算仍由本地执行器完成。能读到集群里的文件，不代表 YARN 已经接管计算。','HDFS','本地执行器'],
 ['再换计算','作业申请 YARN 资源，用分配到的执行环境处理 HDFS 上的输入。检查时要同时查存储和作业。','HDFS','YARN']
];
Book.play('placeTwo',[{name:'三种路径',steps:ways.map((r,i)=>[r[0],r[1],i])}],n=>'<div class="frame2"><div>词频程序　读取 → 计数 → 写结果</div><b class="'+(n?'':'live')+'">本机文件</b><em>存储</em><b class="'+(n?'live':'')+'">HDFS</b><b class="'+(n<2?'live':'')+'">本地执行器</b><em>计算</em><b class="'+(n===2?'live':'')+'">YARN</b><div>从 '+ways[n][2]+' 读写　由 '+ways[n][3]+' 安排计算</div></div>');
function boot(old){return [
 ['核对位置',old?'磁盘里有昨天的目录和块。先确认配置仍指向原来的存储位置。':'这是确认过的新空环境。先核对权限、版本和配置路径。',0],
 [old?'沿用原有目录':'首次初始化',old?'这一步保留原有目录。重复格式化会危及已有文件。':'建立名称节点存储并生成初始信息。这时还不能对外提供文件服务。',1],
 ['启动 HDFS','检查名称节点、数据节点能否通信。进程有名字只是第一层证据。',2],
 ['核实数据节点','读取集群报告并检查已注册节点。'+(old?'验证昨天的文件仍在。':'空白目录不等于服务失败。'),3],
 ['启动 YARN','确认资源管理器运行，节点管理器注册。此时还没有本次作业的执行证据。',4],
 ['提交与核验','用新的输出目录跑词频。把本次应用记录、结果路径和 1、3、2 三个计数对上。',5]
]}
Book.play('bootTwo',[{name:'首次建好',steps:boot(false)},{name:'第二天开机',steps:boot(true)}],(n,i,d)=>{
 let items=[['HDFS',2],['节点已注册',3],['YARN',4]];
 return '<div class="row2">'+items.map(([name,t])=>'<div class="unit2 '+(n>=t?'live':'')+'">'+name+'<br>'+(n>=t?'已完成':'待确认')+'</div>').join('')+'</div><div class="disk2">持久存储　'+(d?'已有目录与块':n===0?'全新空目录':'已初始化')+'</div><p class="response">'+(n===5?'本次作业　east 1　north 3　south 2':'本次作业尚未验收')+'</p>'
});
let day=0,outputs,ran,seq;
const inputs=[...q('twoSet').querySelectorAll('select')],days=[...q('caseTwo').children],reports=[...q('twoEvidence').children];
const vals=()=>inputs.map(el=>el.value);
function say(t){q('twoVerdict').textContent=t}
function show(t){q('twoLog').textContent=t}
function reset(){
 days.forEach((b,i)=>b.setAttribute('aria-pressed',i===day));
 inputs.forEach((s,i)=>s.selectedIndex=[[0,1,0],[1,0,1],[1,1,0]][day][i]);
 outputs=new Set(day?['/lab/out']:[]);seq=1;ran=day===2?['application_001　已完成　/lab/out']:[];
 q('twoTicket').textContent=['在 HDFS 管理页能看见 /lab/in。提交却说输入不存在。','同事说词频结果完全正确，但没看到这次应用。请用 out2 再跑一次。','上次通过验收。这次使用相同的路径重新提交，没出现新应用。'][day];
 show('待查证　输入仅存在于 HDFS，内容是开篇的两行。');say('点上方检查项调取记录，再决定动哪一个设置。')
}
days.forEach((b,i)=>b.onclick=()=>{day=i;reset()});
reports.forEach((b,i)=>b.onclick=()=>{
 let [f,m,o]=vals();
 show(['实际加载的 fs.defaultFS\\n'+f+'\\n本实验的文件服务为 hdfs://localhost:9000','本次提交将使用 mapreduce.framework.name\\n'+m+'\\nYARN 有 1 个可用节点。','HDFS 目录\\n/lab/in/gates.txt　35 字节\\n'+[...outputs].join('　')+'\\n本机文件系统没有 /lab/in。','当前 YARN 记录\\n'+(ran.join('\\n')||'暂无应用')][i].replaceAll('\\n','\n'));
});
inputs.forEach(s=>s.onchange=()=>{show('设置已变更。再次查证或提交以获取新记录。');say('输出路径要与本次运行对应。')});
q('twoReset').onclick=reset;
q('twoTry').onclick=()=>{
 let [f,m,o]=vals();
 if(f==='file:///'){show('Input path does not exist: file:/lab/in');say('现在查的是本机目录。输入只在 HDFS，检查默认地址。');return}
 if(f.endsWith('9870')){show('文件客户端协议不匹配　localhost:9870');say('这个端口接收网页访问。请用文件服务地址。');return}
 if(outputs.has(o)){show('FileAlreadyExistsException\n'+o+' 已存在。');say('保留旧结果，换一个尚不存在的输出目录。');return}
 outputs.add(o);const managed=m==='yarn',record=managed?'application_00'+(++seq)+'　已完成　'+o:'本地执行器　完成';
 if(managed)ran.push(record);
 show(record+'\nHDFS '+o+'/part-r-00000\neast 1　north 3　south 2');
 say(managed?'验收通过。输入和结果在 HDFS，YARN 有本次应用，三个数量逐一相符。再用同一输出提交一次，观察差别。':'结果正确，仍缺少 YARN 的执行证据。切换框架，再选新的输出目录。')
};reset();
const machines=q('nTwo'),overhead=q('tTwo');
function speed(){
 let n=+machines.value,v=+overhead.value,cost=(n-1)*v,t=20+80/n+cost,div=Math.max(100,t);
 machines.nextElementSibling.textContent=n+' 台';overhead.nextElementSibling.textContent=v+' 秒';
 const strip=(lab,parts)=>'<p>'+lab+'</p><div class="bar2">'+parts.map(a=>'<i style="width:'+(100*a/div)+'%"></i>').join('')+'</div>';
 q('twoPlot').innerHTML=strip('一台机器　100 秒',[20,80,0])+strip('当前方案　'+(+t.toFixed(2))+' 秒',[20,80/n,cost])+'<small>蓝色为串行，绿色为可分部分，棕色为协调开销。</small>';
 q('twoCalc').textContent='20 + '+Number((80/n).toFixed(2))+' + '+cost+' ≈ '+Number(t.toFixed(2))+' 秒。加速比约 '+(100/t).toFixed(2)+'。'
}
machines.oninput=overhead.oninput=speed;q('twoAgain').onclick=()=>{machines.value=4;overhead.value=0;speed()};
q('twoBest').onclick=()=>{
 let items=Array.from({length:12},(_,i)=>20+80/(i+1)+i*Number(overhead.value)),min=Math.min(...items),best=items.map((a,i)=>Math.abs(a-min)<1e-6?i+1:null).filter(Boolean);
 machines.value=best[0];speed();q('twoCalc').textContent+=' 在 1 至 12 台中，'+best.join('、')+' 台最快。'
};speed()
})();
