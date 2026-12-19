const $=s=>document.querySelector(s),$$=s=>Array.from(document.querySelectorAll(s)),pad=n=>String(n).padStart(2,'0'),time=t=>pad(Math.floor(t/60))+':'+pad(Math.floor(t%60)),esc=x=>String(x).replace(/[&<>"']/g,k=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'})[k]),fmt=x=>esc(x).replace(/\x60([^\x60]+)\x60/g,'<code>$1</code>');
const titles=['HDFS 概述','HDFS 架构','数据块与副本','元数据存储','数据读写流程','HDFS 安全模式','HDFS 高可用','HDFS 基本用法','HDFS 运维管理'];
const vid=(i,s=0)=>'https://www.bilibili.com/video/BV1ZZ421W7o2/?p='+i+'&t='+Math.floor(s),ext=(u,t,cl='')=>`<a href="${esc(u)}" target="_blank" rel="noopener noreferrer" class="${cl}">${t}</a>`;
const paths={search:'M20 20l-4-4 M18 10.5a7.5 7.5 0 1 1-15 0 7.5 7.5 0 0 1 15 0',book:'M12 6q-4-3-10-1v14q6-2 10 1 4-3 10-1V5q-6-2-10 1v14',chart:'M4 19V12M10 19V5M16 19v-8M22 19V2',x:'M5 5l14 14M19 5L5 19',play:'M7 4l13 8-13 8Z',next:'M4 12h16m-7-7 7 7-7 7',back:'M20 12H4m7-7-7 7 7 7',down:'M6 9l6 6 6-6',up:'M6 15l6-6 6 6',lab:'M9 3h6M10 3v7L4 19q-1 2 2 2h12q3 0 2-2l-6-9V3M7 15h10',test:'M8 5H5v16h14V5h-3M9 3h6v4H9ZM9 14l2 2 4-5',gen:'M10 4l2.6 6.4L19 13l-6.4 2.6L10 22l-2.6-6.4L1 13l6.4-2.6ZM19 1v6m-3-3h6',check:'M4 13l5 5L20 6',link:'M8 16L20 4M10 4h10v10M5 7H3v14h14v-3',redo:'M3 5v6h6M4 11a8 8 0 1 1 1 6'};
const svg=k=>`<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="${paths[k]}"/></svg>`,ico=k=>`<i data-icon="${k}">${svg(k)}</i>`;
$$('[data-icon]').forEach(x=>x.innerHTML=svg(x.dataset.icon));
const btn=(act,text,cl='',extra='')=>`<button class="${cl}" data-action="${act}" ${extra}>${text}</button>`,linkTo=(i,text,cl='')=>SINGLE&&i!==SINGLE?`<a href="${FOLDER}${FILES[i-1]}" class="btn ${cl}">${text}</a>`:`<button class="${cl}" data-goid="${i}">${text}</button>`;
let progress={},canStore=true,saveKey='bigdata-guide.hdfs.v1',qn=0,tab=0,current,L,U,seen=false,toastTimer,lastLab,labDoneHandler,again=false,access=new Set();
try{progress=JSON.parse(localStorage.getItem(saveKey)||'{}')||{};localStorage.setItem(saveKey,JSON.stringify(progress))}catch{canStore=false}
function newProg(i){return progress[i]??={read:[],step:0,lab:false,answers:{},miss:[],made:0}}
const score=i=>Object.values(newProg(i).answers).filter(x=>x.right).length;
const complete=i=>newProg(i).lab&&score(i)===5;
function save(){try{let prior=JSON.parse(localStorage.getItem(saveKey)||"{}");for(let k of Object.keys(prior))if(+k!==current)progress[k]=prior[k];localStorage.setItem(saveKey,JSON.stringify(progress))}catch{canStore=false}updateProgress()}
function notify(s){let t=$('#toast');t.textContent=s;t.className='show';clearTimeout(toastTimer);toastTimer=setTimeout(()=>t.className='',2800)}
function updateProgress(){
 $('#master').textContent=ALL.filter((_,i)=>complete(i+1)).length+' / 9';
 $$('#rail [data-item]').forEach(el=>{let i=+el.dataset.item;el.innerHTML=complete(i)?ico('check'):time(ALL[i-1].duration)});
 if($('#labBadge'))$('#labBadge').textContent=U.lab?'已完成':'等待操作';
 const qc=$('#qScore');if(qc)qc.textContent=score(current)+'/5'
}
function renderLab(){
 $('#experiment').innerHTML=`<div class="panehead"><div class="between"><span class="kicker">实验 ${pad(current)}　·　<span id="labBadge"></span></span>${btn('resetlab',ico('redo')+' 重做实验','plain')}</div><h2>${fmt(L.labTitle)}</h2><p>${fmt(L.labHint)}</p></div><div id="labroot"></div><div class="between">${btn('read','回到讲解','plain')}${btn('test','随堂测验 '+ico('next'),'primary')}</div>`;
 let i=current;L.lab($('#labroot'),()=>{if(i!==current||U.lab)return;U.lab=true;save();notify(complete(i)?'这一章已完成，试试变式练习。':'实验达成！接下来可以做 5 道随堂题。')});updateProgress()
}
function renderQuiz(){
 const q=L.quiz[qn],a=U.answers[qn],all=L.quiz.every((v,i)=>U.answers[i]),graded=!!a;
 $('#test').innerHTML=`<div class="panehead"><div class="between"><h2>独立答题</h2>${btn('retest',ico('redo')+' 重新测验','plain')}</div><p>选出一个答案。答错后可回看对应知识点，再重新作答。</p></div>
 <div class="progression">${L.quiz.map((t,i)=>btn('quiznav',pad(i+1)+(U.answers[i]?.right?' ✓':U.answers[i]?' ×':''),U.answers[i]?.right?'good':U.answers[i]?'bad':'','data-q="'+i+'" aria-pressed="'+(i===qn)+'"')).join('')}</div>
 <div class="taskpanel"><div class="kicker">第 ${qn+1} 题　/　5</div><h3>${fmt(q.q)}</h3>
 ${q.a.map((v,i)=>btn('pick',`<b>${String.fromCharCode(65+i)}</b><span>${fmt(v)}</span>${graded&&i===q.correct?'<em>正确答案</em>':a?.v===i?'<em>你的选择</em>':''}`,'answer '+(graded&&i===q.correct?'good':a?.v===i?'bad':''),'data-v="'+i+'" '+(graded?'disabled':''))).join('')}
 <div aria-live="polite">${graded?`<div class="response ${a.right?'good':'bad'}"><strong>${a.right?'答对了':'这里容易混淆'}</strong>${fmt(q.why)}</div>${a.right?'':remedy(q.step)}<div class="between">${a.right?'<span></span>':btn('retry','再答一次')}${qn<4||!all?btn('quiznext','下一题 '+ico('next'),'primary'):btn('generate','生成一道变式题','primary')}</div>`:''}</div></div>
 ${all?`<div class="lab-note">本轮答对 <strong>${score(current)} / 5</strong> 题。${score(current)<5?btn('mistakes','重练错题','plain'):U.lab?'已完成本章实验与测验。':btn('lab','去完成本章实验','plain')}</div>`:''}`;updateProgress()
}
function remedy(k){
 let st=L.steps[k],text=st.explain.join(' '),related=L.terms.filter(([t])=>text.toLowerCase().includes(t.split(/[（( ]/)[0].toLowerCase())).slice(0,2);
 return `<div class="repair"><b>回看第 ${k+1} 节 · ${fmt(st.title)}</b><p>${fmt(st.key)}</p>${related.map(([t,d])=>`<details><summary>${fmt(t)}</summary><p>${fmt(d)}</p></details>`).join('')}<div class="line">${btn('jump','重读这一节','plain','data-k="'+k+'"')}${ext(vid(current,st.t),'原视频 '+time(st.t)+' ↗')}</div></div>`
}
const modal=$('#popup'),inside=$('#inside');
function showModal(title,html){$('#dialogTitle').textContent=title;inside.innerHTML=html;if(!modal.open)modal.showModal();modal.scrollTop=0}
function itemHTML(n,x){return `<div class="caprow"><small>P${pad(n)} ${time(x[0])}</small><span>${esc(x[2])}</span>${ext(vid(n,x[0]),'<span aria-label="跳到原视频 '+time(x[0])+'">'+ico('play')+'</span>')}</div>`}
function subtitles(n=0,k=-1){
 if(!deviceKit.subtitles){deviceKit.show();return}

 const ids=Object.keys(BANK).map(Number);if(SINGLE&&!n)n=SINGLE;
 if(k>=0){
 const a=L.steps[k],end=L.steps[k+1]?.t??Infinity;
 const items=L.cap.filter(x=>x[0]>=a.t&&x[0]<end);
 showModal('P'+pad(n)+' · '+a.title,`<p class="subtle">B 站机器字幕，保留原始识别。点击播放图标可从对应时间观看。</p>${items.map(x=>itemHTML(n,x)).join('')}${btn('onecap','查看整集字幕','plain')}`);return
 }
 showModal('字幕检索',`<div class="searchline"><input type="search" id="find" placeholder="输入关键词，如 副本、机架" aria-label="搜索字幕"><select id="range" aria-label="限定搜索分集">${!SINGLE?'<option value="0">全部 9 集</option>':''}${ids.map(i=>`<option value="${i}" ${i===n?'selected':''}>P${pad(i)} ${titles[i-1]}</option>`).join('')}</select></div>
 <p class="subtle">原始机器字幕可能含同音字。播放器图标会打开原视频的对应片段。</p><div class="line" id="downloads"></div><div class="between" id="countCap"></div><div id="caprows"></div>`);
 function refresh(){
 let filter=+$('#range').value,query=$('#find').value.toLowerCase().replace(/\s/g,''),max=60;
 let arr=ids.filter(i=>!filter||filter===i).flatMap(i=>BANK[i].cap.map(x=>[i,x])).filter(([,x])=>x[2].toLowerCase().replace(/\s/g,'').includes(query));
 $('#downloads').innerHTML=filter?btn('srt','导出本集 SRT','plain','data-id="'+filter+'"')+btn('txt','导出本集 TXT','plain','data-id="'+filter+'"'):'';
 $('#countCap').innerHTML=`<b>共 ${arr.length} 条</b><span class="subtle">按分集和时间排列</span>`;
 function more(){$('#caprows').innerHTML=arr.slice(0,max).map(([i,x])=>itemHTML(i,x)).join('')+(arr.length>max?'<button id="more" style="margin-top:16px">再显示 60 条</button>':arr.length?'':'<p>没有找到，试试较短的中文词或清空搜索。</p>');if($('#more'))$('#more').onclick=()=>{max+=60;more()}}more()
 }
 $('#range').onchange=refresh;$('#find').oninput=refresh;refresh();$('#find').focus()
}
function downloadCap(i,e){
 const tc=x=>{let m=Math.round(x*1000);return '00:'+time(m/1000)+','+String(m%1000).padStart(3,'0')};
 let str=BANK[i].cap.map(([a,b,t],j)=>e==='txt'?'['+time(a)+'] '+t:[j+1,tc(a)+' --> '+tc(b),t,''].join('\r\n')).join('\r\n')+'\r\n';
 const url=URL.createObjectURL(new Blob([str],{type:'text/plain;charset=utf-8'}));let el=document.createElement('a');el.href=url;el.download='P'+pad(i)+'-'+ALL[i-1].part+'.'+e;el.click();setTimeout(()=>URL.revokeObjectURL(url),3000)
}
function sheet(){
 showModal('考前速查',`<div class="line"><span class="subtle">先尝试回忆，再展开对应讲次。</span></div>`+
 ALL.map((s,j)=>`<details ${current===j+1?'open':''} style="border-top:1px solid var(--line);padding:14px 0"><summary><strong>${pad(j+1)}　${titles[j]}</strong></summary><ul>${s.recap.map(t=>'<li>'+fmt(t)+'</li>').join('')}</ul>${linkTo(j+1,'返回这讲','plain')}</details>`).join(''))
}
function review(){
 showModal('我的学习记录',`<p>完成本章实验并答对 5 道随堂题，即记为这一章已完成。${canStore?'进度保存在当前浏览器的本地存储。打开其他副本时可能单独计数。':'浏览器未允许本地保存，本次进度仅在当前页面生效。'}</p><p class="subtle">先复盘曾经答错的知识点，再尝试改条件做新题。</p><div class="line"><button class="primary" data-action="personal">生成我的复习路线</button></div>`+Object.keys(BANK).map(Number).map((n)=>{
 let s=newProg(n);return `<div class="between"><div><strong>${pad(n)}　${titles[n-1]} ${complete(n)?' ✓':''}</strong><div class="subtle">实验${s.lab?'完成':'待做'} · 测验 ${score(n)}/5 · 变式答对 ${s.made} 次</div></div><div class="line">${s.miss.length?btn('wrong','曾错 '+s.miss.length+' 题','plain','data-id="'+n+'"'):''}${linkTo(n,'去学习')}</div></div>`
 }).join(''))
}
function personalPath(){
 const currentList=Object.keys(BANK).map(Number);
 let unresolved=[],past=[],labs=[],backlog=[];
 for(const n of currentList){
  const q=newProg(n),lesson=BANK[n];
  for(const j of q.miss){let t=lesson.quiz[j].step;
   (q.answers[j]?.right?past:unresolved).push({n,t,j,kind:q.answers[j]?.right?'隔一段时间再回忆':'回到易错点'})
  }
  if(!q.lab&&(q.read.length||score(n)))labs.push({n,kind:'亲手验证',t:0});
  if(!complete(n))backlog.push({n,t:q.step||0,kind:'继续学习'})
 }
 if(!backlog.length&&!past.length){let n=current;past.push({n,t:adapt[n-1],kind:'进阶变式'})}
 let list=[...unresolved,...labs,...past,...backlog].filter((v,j,a)=>a.findIndex(x=>x.n===v.n&&x.t===v.t)===j).slice(0,3);
 showModal('我的复习路线',`<p>根据本机的测验和实验记录，优先复习尚未纠正的错题。每次最多安排 3 项。</p>`+
 list.map(({n,t,j,kind},i)=>{
 let l=BANK[n],step=l.steps[t],cap=l.cap.filter(x=>x[0]>=step.t).slice(0,2),isQ=j!==undefined;
 let detail=kind==='亲手验证'?l.labHint:isQ?l.quiz[j].q:step.why;
 return `<article class="taskpanel"><div class="kicker">0${i+1}　${kind}　·　P${pad(n)} ${titles[n-1]}</div><h3>${fmt(detail)}</h3><details><summary>先想一遍，再看提示</summary><div class="take">${fmt(step.key)}</div><div class="subtle">原字幕片段</div>${cap.map(x=>itemHTML(n,x)).join('')}</details><div class="line">${btn('custom','回看讲解','plain','data-mode="read" data-id="'+n+'" data-k="'+t+'"')}${btn('custom',isQ?'再做这道题':kind==='亲手验证'?'去实验':'换条件练习','primary','data-id="'+n+'" data-mode="'+(isQ?'test':kind==='亲手验证'?'lab':'generate')+'" data-k="'+(j??0)+'"')}</div></article>`}).join('')+btn('review','返回学习记录','plain'))
}
function cosmos(){
 const sky=$('#stars'),g=sky.getContext('2d');
 let seed=5011;const rand=()=>((seed=(Math.imul(seed,1664525)+1013904223)>>>0)/4294967296);
 function field(){let w=sky.width=Math.ceil(innerWidth*1.35),h=sky.height=Math.ceil(innerHeight*1.35);for(let i=0;i<w*h/1800;i++){
 const x=rand()*w,y=rand()*h,r=rand()**5*1.7+.32;g.beginPath();g.arc(x,y,r,0,7);g.fillStyle='rgba('+(i%8?'208,246,255,':'255,214,146,')+(.12+rand()*.6)+')';g.fill();if(r>1.88){g.fillRect(x-5,y-.35,10,.7);g.fillRect(x-.35,y-5,.7,10)}
 }}
 field();addEventListener('resize',field);
 const config=[
 [349,79,108,-22,'#fbc453 #ffea9f #fa9a32 #ffdb79 #e27c48 #bb6246',1],
 [595,66,95,12,'#8ba3c4 #5a648f #bc7c99 #ec9892 #3e4c7d #b1829f',0],
 [805,129,85,37,'#1ebdaa #f8d685 #197681 #53d5b8 #32839b #e29a68',1],
 [907,289,99,-30,'#ddebab #59af94 #1c6d7b #80c59f #ffdc91 #f0a159',0],
 [780,439,106,-26,'#f6d6a5 #dbac85 #766686 #283b62 #49446a #dfab72',1],
 [571,512,76,7,'#55dbc2 #226c87 #189ea3 #1d4b71 #37a4af #faca69',0],
 [325,486,91,24,'#fe8542 #ec5057 #cf375d #73294e #fe994f #ffe284',0],
 [117,342,85,12,'#4c6896 #ffd26f #ffc067 #db9b56 #ad6165 #604b79',1],
 [140,157,102,-17,'#a5e5ea #6298a0 #5ab0bb #5575a2 #e9bb62 #d3ce88',0]];
 const names=['HDFS 概述','架构','数据块与副本','元数据','读写流程','安全模式','高可用','基本用法','运维管理'];
 const planet=(p,i)=>{
 const [x,y,d,ang,palette,ring]=p,c=palette.split(' ');
 let strokes='';
 for(let j=0;j<38;j++){
 const h=8+j*3,amp=rand()*15+4,arc=rand()*20-9,w=rand()*11+1,ax=rand()*160-35;
 strokes+=`<path d="M-18 ${h} Q${ax} ${h+amp+arc} 80 ${h+arc} T191 ${h-7}" stroke="${c[Math.floor(rand()*6)]}" stroke-width="${w}" opacity="${.52+.45*rand()}" fill="none"/>`;
 if(j%2===0)strokes+=`<ellipse cx="${ax}" cy="${h}" rx="${3+rand()*9}" ry="${1+rand()*3}" fill="${c[(j+4)%6]}" opacity=".76"/>`;
 }
 let ringpart=(front)=>[0,1,2].map((m)=>`<path d="M${5+m*6} 70 A${90-m*6} ${18-m*2} 0 0 ${front?0:1} ${185-m*6} 70" fill="none" stroke="${[c[1],c[0],c[3]][m]}" opacity="${front?.95:.64}" stroke-width="${m===1?4.5:1.4}"/>`).join('');
 return `<a class="world w${i+1}" style="--wx:${x/10}%;--wy:${y/5.8}%;--size:${d/10}%;--wait:${-i*.87}s" href="#ch${i+1}" aria-label="第 ${i+1} 章 ${names[i]}"><svg viewBox="0 0 190 140" aria-hidden="true" focusable="false"><defs><clipPath id="circle${i}"><circle cx="95" cy="70" r="49"/></clipPath><radialGradient id="lit${i}" cx=".28" cy=".19" r=".86"><stop stop-color="#ffefca" stop-opacity=".33"/><stop offset=".5" stop-color="#fff7e3" stop-opacity="0"/><stop offset=".84" stop-color="#0d142e" stop-opacity=".42"/><stop offset="1" stop-color="#0c112e" stop-opacity=".76"/></radialGradient></defs>
 <g transform="rotate(${ang} 95 70)">${ring?ringpart(false):''}<g clip-path="url(#circle${i})"><rect x="40" y="12" width="115" height="116" fill="${c[3]}"/>${strokes}<circle cx="95" cy="70" r="49" fill="url(#lit${i})"/><path d="M53 52 Q72 9 122 29" fill="none" stroke="#fff9e1" opacity=".55" stroke-width="2.8"/></g>${ring?ringpart(true):''}</g></svg><span>${names[i]}</span></a>`
 };
 $('#map').insertAdjacentHTML('beforeend',config.map(planet).join(''));
 $('#bookIndex').innerHTML=ALL.map((p,j)=>`<a href="#ch${j+1}"><small>${pad(j+1)}</small><div><b>${titles[j]}</b><p>${esc(BANK[j+1].hook)}</p></div>${ico('next')}</a>`).join('');
 $('#pause').onclick=()=>{const stop=$('#home').classList.toggle('still');$('#pause').innerHTML=stop?ico('play'):ico('pause');$('#pause').setAttribute('aria-label',stop?'播放星图动画':'暂停星图动画')};
}
const presets=[
 [['每天新增',[2,4,7,12,15],'GiB'],['保留天数',[3,5,7,10,14],'天'],['副本数',[1,2,3,4],'份']],
 [['块 A 的在线副本',[0,1,2,3],'份'],['块 B 的在线副本',[0,1,2,3],'份'],['块 C 的在线副本',[0,1,2,3],'份']],
 [['文件大小',[1,64,129,255,256,300,513,1024],'MiB'],['块大小',[32,64,128,256],'MiB'],['副本数',[1,2,3,4],'份']],
 [['镜像包含的最后事务号',[10,20,45,100,230],''],['镜像后已完成的事务',[3,4,7,9,12],'条'],['日志段长度',[1,2,3,4],'条']],
 [['文件大小',[65,128,256,300,512,1025],'MiB'],['块大小',[64,128,256],'MiB'],['流水线节点数',[1,2,3,4],'台']],
 [['逻辑块总数',[1000,2000,5000,10000],'块'],['比例阈值',[95,98,99,99.9],'％'],['暂不安全的块',[0,1,4,12,42,68,106,251],'块']],
 [['日志节点总数',[3,5,7,9],'台'],['暂时故障',[0,1,2],'台'],['已恢复',[0,1,2],'台']],
 [['本地名',['a.txt','lab.csv','notes.md'],''],['远端目录',['/class','/work','/data'],''],['操作',['上传','下载'],'']],
 [['名称配额',[12,16,20,30,50],'项'],['已有文件',[1,3,5,7],'个'],['空子目录',[0,1,2,3],'个']]
];
const adapt=[1,6,2,2,3,2,3,3,5];
function generateSpec(i,[a,b,c],hard){
 const ceil=Math.ceil;
 let lead,diagram,q,answer,why,choices;
 switch(i){
 case 1:{let total=a*b*c;lead='假设所有文件采用相同的普通副本策略，忽略校验信息和元数据开销，节点数足够。';diagram=[a+' GiB / 天','×',b+' 天','×',c+' 份','→','?'];q=hard?'已有 100 GiB 的容量，最少还差多少 GiB？够用请填 0。':'包含所有副本，共需要多少 GiB？';answer=hard?Math.max(0,total-100):total;why=`原始数据为 ${a} × ${b} = ${a*b} GiB。保存 ${c} 份共需 ${total} GiB。`+(hard?'不足的部分取总需求减去 100 与 0 中的较大值。':'第一份也计入副本数。');break}
 case 2:{let k=[a,b,c];lead='文件由 A、B、C 三块组成。每块目标为 3 份。目录服务正常，在线的副本都健康可读。';diagram=k.map((v,i)=>String.fromCharCode(65+i)+' · '+'●'.repeat(v)+'○'.repeat(3-v));q=hard?'仅利用当前在线副本，最多能补出多少份缺少的副本以达到各块目标？假设有充足的新节点。':'有几个逻辑块暂时完全读不到？';answer=hard?k.reduce((s,v)=>s+(v?3-v:0),0):k.filter(v=>v===0).length;why='逐块判断。'+k.map((v,i)=>String.fromCharCode(65+i)+(v?' 可再复制 '+(3-v)+' 份':' 暂无复制来源')).join('，')+'。任意一块完全没有在线来源时，文件暂时读不全。';break}
 case 3:{let k=ceil(a/b);lead='一个非空普通文件按固定上限分块，所有块都达到了目标副本数。';diagram=[a+' MiB','÷',b+' MiB / 块','→','?','×',c+' 份'];q=hard?'最后一个逻辑块的所有副本合计有多少 MiB 有效内容？':'一共保存了多少份块副本？';answer=hard?(a-(k-1)*b)*c:k*c;why=`共有 ${k} 个逻辑块，最后一块为 ${a} − ${k-1} × ${b} = ${a-(k-1)*b} MiB。${hard?'取末块大小':'取逻辑块数'}再乘以 ${c}。`;break}
 case 4:{lead='目录镜像和日志都完好，事务号连续。假定从镜像之后的第一条起，每攒满指定条数就另开一个日志段。';diagram=['镜像至 '+a,'→','日志至 '+(a+b),'·','每段 '+c+' 条'];q=hard?'需要读取多少段包含新事务的日志？最后不足一段也算一段。':'需要重放的第一笔事务号是多少？';answer=hard?ceil(b/c):a+1;why=`镜像已覆盖 ${a}，新事务从 ${a+1} 到 ${a+b}，共 ${b} 条。按每段 ${c} 条计算，共 ${ceil(b/c)} 段。`;break}
 case 5:{let k=ceil(a/b);lead='把每个逻辑块简化为一次转发。数据从客户端出发，沿固定长度的正常流水线写入。忽略拆包、重传、确认和元数据请求。';diagram=['客户端',...Array.from({length:c},(_,j)=>'DN'+(j+1))].flatMap((v,j)=>j?['→',v]:[v]);q=hard?'把所有块都写完，逐跳相加，一共传输多少 MiB 文件内容？':'所有逻辑块合计，从客户端向第一个节点发送几次完整的块？';answer=hard?a*c:k;why=`共 ${k} 个块，各块由客户端发送一遍。各跳收到的总内容都是 ${a} MiB，经过 ${c} 跳，合计 ${a*c} MiB。`;break}
 case 6:{let threshold=Math.round(a*b/100),safe=a-c,gap=Math.max(0,threshold-safe);lead='只判断启动时的安全块比例，暂不考虑额外等待时间和其他条件。';diagram=['总计 '+a,'→','未达标 '+c,'·','阈值 '+b+'%'];q=hard?'若想满足比例条件，至少还需多少个块达到最低副本要求？已达标请填 0。':'最低需要多少个安全块才达到比例？';answer=hard?gap:threshold;why=`比例门槛为 ${a} × ${b}% = ${threshold}。现有 ${safe} 个安全块，距离门槛还差 ${gap} 个。达到门槛与已退出安全模式要分开判断。`;break}
 case 7:{let need=Math.floor(a/2)+1,ok=a-b+Math.min(b,c);lead='使用基于多数派确认的共享编辑日志。故障节点恢复后重新加入，其他健康节点均可响应写入。';diagram=[a+' 台','−',b+' 台','+',Math.min(b,c)+' 台'];q=hard?'恢复后，最多还可以失去多少台在线日志节点而仍具备多数派？已经不足请填 0。':'一笔新日志至少需要几台确认才算取得多数？';answer=hard?Math.max(0,ok-need):need;why=`多数派必须严格超过半数，即 ${need} 台。此刻在线 ${ok} 台。`+(ok<need?'当前已经无法取得多数。':'在线数减多数派门槛就是剩余余量。');break}
 case 8:{let up=c==='上传',name=hard?'new-'+a:a,remote=b+'/'+a,src=up?a:remote,dst=up?b+'/'+name:name,act=up?'-put':'-get',wrong=up?'-get':'-put';lead='远端目录存在，源文件已准备好，目标位置没有同名文件。命令前缀为 hdfs dfs。';diagram=[up?'本地电脑':'HDFS', '→',up?'HDFS':'本地电脑'];q=`${c}文件 ${a}，远端目录是 ${b}，目标文件名为 ${name}。选哪条命令参数？`;answer=[act,src,dst].join(' ');choices=[answer,[wrong,src,dst].join(' '),[act,dst,src].join(' '),[wrong,dst,src].join(' ')];why=`${act} 用于${c}。源路径 ${src} 在前，目标路径 ${dst} 在后。`;break}
 case 9:{let used=1+b+c,free=a-used;lead='目录启用了名称配额。目录内只有题中给出的文件与空子目录，空间配额充足。';diagram=['总配额 '+a,'·',b+' 个文件','+',c+' 个子目录'];q=hard?'再建若干小组，每组要新建 1 个子目录和 2 个文件。最多能完整建立几组？':'不增加子目录，还能直接放入多少个新文件？';answer=hard?Math.floor(free/3):free;why=`目录自身算 1 项，当前共用 ${used} 项，剩 ${free} 项。`+(hard?'每组消耗 3 项，剩余项数除以 3 后向下取整。':'副本不会额外占用名称项。');break}
 }
 return [{type:'brief',lead},{type:'diagram',diagram},{type:'question',q},{type:choices?'choices':'number',choices,answer,why}]
}
let params,hardMode=false,lastGen;
function makeGenerator(){
 params=presets[current-1].map(([t,values])=>values[Math.floor(values.length/2)]);
 hardMode=score(current)===5;renderGenerator()
}
function renderGenerator(){
 if(current===7)params[2]=Math.min(params[1],params[2]);
 const fields=presets[current-1],spec=generateSpec(current,params,hardMode),answer=spec.at(-1);
 lastGen=answer;
 $('#generate').innerHTML=`<div class="panehead"><div class="kicker">练习生成器　/　答对变式题 ${U.made} 次</div><h2>换一组条件，重新推理</h2><p>改动任意条件，题目、示意图和解题步骤会一起重算。${score(current)===5?'你已答对全部随堂题，可以挑战多一步的推理。':'先从基础题开始，想增加难度可切换到进阶。'}</p></div>
 <div class="line">${['基础','进阶'].map((txt,i)=>btn('level',txt,'','data-level="'+i+'" aria-pressed="'+(+hardMode===i)+'"')).join('')}${btn('shuffle',ico('redo')+' 换一组条件','plain')}</div>
 <div class="generate-fields">${fields.map(([t,vals,u],i)=>`<label>${t}<select data-param="${i}">${vals.map((v,j)=>`<option value="${j}" ${v===params[i]?'selected':''} ${current===7&&i===2&&v>params[1]?'disabled':''}>${esc(v)} ${u}</option>`).join('')}</select></label>`).join('')}</div>
 <section class="taskpanel" id="generated">${spec.map(renderComponent).join('')}<div id="genResult" aria-live="polite"></div></section>`;
 $$('[data-param]').forEach(el=>el.onchange=()=>{let i=+el.dataset.param;params[i]=fields[i][1][+el.value];renderGenerator();$('[data-param="'+i+'"]').focus()});
 if($('#numeric'))$('#numeric').onsubmit=e=>{e.preventDefault();if($('#num').value.trim())judgeGen(Number($('#num').value))}
}
function renderComponent(x){
 if(x.type==='brief')return '<p style="margin-bottom:15px">'+fmt(x.lead)+'</p>';
 if(x.type==='diagram')return '<div class="diagram">'+x.diagram.map(t=>t.length===1&&t!=='?'?'<span>'+esc(t)+'</span>':'<strong class="'+(t==='?'?'question':'')+'">'+esc(t)+'</strong>').join('')+'</div>';
 if(x.type==='question')return '<h3>'+fmt(x.q)+'</h3>';
 if(x.type==='choices'){let a=[...x.choices];for(let i=a.length-1;i>0;i--){let j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a.map(t=>btn('genchoice','<code>'+esc(t)+'</code>','answer','data-value="'+esc(t)+'"')).join('')}
 return '<form id="numeric" class="line"><input id="num" type="number" placeholder="输入整数" aria-label="你的答案" min="0" step="1" required style="width:155px"><button class="primary">检查答案</button></form>'
}
function judgeGen(v){
 const right=lastGen.answer===v;
 if(right){U.made++;save()}
 $$('#generated form button,#generated input,#generated [data-action="genchoice"]').forEach(x=>x.disabled=true);
 $('#genResult').innerHTML=`<div class="response ${right?'good':'bad'}"><strong>${right?'答对了':'再看一遍条件'}　·　${esc(lastGen.answer)}</strong>${fmt(lastGen.why)}</div>${right?'':remedy(adapt[current-1])}<div class="line">${btn('shuffle','再生成一题','primary')}${right&&!hardMode?btn('level','挑战进阶','','data-level="1"'):''}</div>`;
}
const labels=[["Hadoop 的三种分工","多机存储","副本与数据安全","离线批处理","容错、可用性与扩展","吞吐量与延迟","小文件问题","追加与修改"],["集群里的三种角色","管理服务的接替","文件、块与副本","上传时的分工","两种映射","心跳与块报告","故障与副本修复"],["块大小","块大小的取舍","末块空间","第一份副本","跨机架放置","磁盘上的块文件"],["元数据的两种映射","镜像和编辑日志","重放日志","检查点","单名称节点的合并","共享日志"],["申请创建文件","客户端分块","选择存储节点","写入流水线","确认的返回路径","关闭文件","就近读取"],["只读状态","安全块","比例门槛","重启时的等待","两种故障","检查集群状态"],["单点故障","联邦","高可用","日志同步","监测与选举","防止双主"],["访问入口","命令前缀","复制、移动和删除","上传与下载","指定文件系统","WebHDFS 请求","两次 PUT","下载与移除"],["配置文件","元数据与块目录","检查块位置","安全模式与退役","集群均衡","复制与配额","快照恢复","监控与排查"]];
const topics=['一份日志的存储与处理','节点之间如何分工','文件、块与副本','从镜像与日志恢复目录','从写入到读取','启动时的安全检查','主备切换与联邦','从命令行到 WebHDFS','集群巡检与恢复'];
const introText=[
 '每天有几百台电脑上传日志，一块磁盘很快就会装满。Hadoop 分布式文件系统（HDFS）能把一个文件分散保存在多台机器上。读取时，用户仍然只需提供一个路径。',
 '在 HDFS 中，访问文件涉及三种角色。客户端提出请求，NameNode 负责管理文件名和块位置，DataNode 保存文件内容。把下面两条路径分别走一遍，就能看出谁在传递文件。',
 '块（Block）是 HDFS 分配和管理文件内容的基本单位。块大小是上限，文件末尾不足一块的部分可以单独存放。副本表示同一个块存放了几份。先想想，多写 1 MiB 会改变什么？',
 '文件本身可以散落在多台机器上。要把它们读回去，还得知道文件叫什么、依次由哪些块组成。这些用来描述文件的信息叫元数据。名称节点重启后，怎样找回最近一次修改？',
 '一次文件写入包含两种流动。数据从客户端流向数据节点，成功确认沿相反方向传回。我们从一个块里的一个数据包开始，再把整个文件的写入和读取连起来。',
 '名称节点刚启动时，目录可能已经恢复，但它还在等待数据节点报告各自保存的块。安全模式（Safemode）会暂时限制修改操作，给系统留出清点和检查的时间。',
 '保存多份数据可以应对部分磁盘故障。若负责查询文件位置的名称节点停机，客户端又该去问谁？高可用（HA）架构为同一套文件目录准备了可以接管服务的备用节点。',
 '打开文件系统的第一步是分清路径。一端是你的电脑，另一端是 HDFS。把源和目标写在纸上，再选上传或下载命令，就能避免把方向弄反。',
 '给集群增加磁盘，旧机器上的数据不会自动均匀分布。运维人员需要先看全局，再定位到具体节点和文件，最后决定是迁移、修复还是恢复。'
];
const artName=['把一个文件分散到多台机器','查询位置与读取内容','块大小与末块空间','镜像和编辑日志','数据和确认的方向','安全块比例','名称节点的主备角色','上传和下载的方向','三台等容量节点的利用率'];
const labAfter=[7,7,5,6,7,6,6,4,7];
const bookmarks='bigdata-guide.hdfs.spot',activeSet=new Set();let browserSpot='';try{browserSpot=localStorage.getItem(bookmarks)||'';if(localStorage.getItem('bigdata-guide.hdfs.theme')==='dark')document.documentElement.classList.add('dark')}catch{}
let index=0,tick=0,rate=1,tracking=0,activeKey='',onCover=true;
const chapterIcons=['book','layers','cube','db','swap','lock','ha','cmd','gear'];
Object.assign(paths,{pause:'M8 5v14m8-14v14',menu:'M3 5h18M3 12h18M3 19h18',list:'M8 5h13M8 12h13M8 19h13M3 5h1M3 12h1M3 19h1',cap:'M2 4h20v16H2zM6 12h4m4 0h4M6 16h12',moon:'M20 14A9 9 0 0 1 10 3a9 9 0 1 0 10 11Z',sun:'M17 12a5 5 0 1 1-10 0 5 5 0 1 1 10 0M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1 1m12 12 1 1M5 19l1-1M18 6l1-1',layers:'M2 7l10-5 10 5-10 5ZM2 12l10 5 10-5M2 17l10 5 10-5',cube:'M12 2 2 7v10l10 5 10-5V7ZM2 7l10 5 10-5M12 12v10',db:'M4 6a8 3 0 1 0 16 0 8 3 0 1 0-16 0V18a8 3 0 0 0 16 0V6M4 12a8 3 0 0 0 16 0',swap:'M3 7h18l-4-4M21 17H3l4 4',lock:'M4 10h16v11H4ZM8 10V7a4 4 0 0 1 8 0v3M12 14v3',ha:'M12 3v18M3 8h18M4 8l-3 8h6L4 8Zm16 0-3 8h6l-3-8M8 21h8',cmd:'M2 4h20v16H2ZM6 9l3 3-3 3m6 0h5',gear:'M7 5h14M3 5h1M3 12h12m4 0h2M3 19h5m4 0h9M6 3v4m11 3v4m-7 3v4',zoom:'M9 4H4v5M15 4h5v5M4 15v5h5m11-5v5h-5',right:'M9 5l7 7-7 7',prev:'M15 5l-7 7 7 7'});
$$('i[data-icon]').forEach(x=>x.innerHTML=svg(x.dataset.icon));
function themeIcon(){$('#theme').innerHTML=ico(document.documentElement.classList.contains('dark')?'sun':'moon')}
function selectChapter(n){
 current=n;$('#where').textContent='第 '+n+' 章　'+titles[n-1];L=BANK[n];U=newProg(n);seen=false;index=0;stopAnim();qn=L.quiz.findIndex((v,i)=>!U.answers[i]?.right);if(qn<0)qn=0;
 document.title=titles[n-1]+' - 图解 HDFS';
 const X=L.extra;
 $('#book').innerHTML=`<div class="paper-head"><h1>第 ${n} 章　${titles[n-1]}</h1>${ext(vid(n),ico('play')+' 原视频 '+time(ALL[n-1].duration))}</div>
 <p class="bodytext">${fmt(introText[n-1])}</p>
 <figure><div class="sheetbox inline-art" id="bookArt"></div><figcaption>图 ${n}-1　${artName[n-1]}</figcaption></figure>
 ${L.steps.map((s,k)=>`<section class="piece" id="s${k+1}" data-name="${esc(s.title)}">
 <h2><a class="sec-link" href="#ch${n}-s${k+1}">${n}.${k+1}　${fmt(s.title)}</a>${btn('excerpt',ico('cap')+' '+time(s.t),'tagtime','data-k="'+k+'" aria-label="查看本节字幕 '+time(s.t)+'"')}</h2>
 <p class="sub"><strong>${fmt(s.why)}</strong></p>
 ${s.explain.map(p=>'<p class="bodytext">'+enrich(p)+'</p>').join('')}
 ${k+1===X.after?diagramHtml(n):''}${k+1===X.tableAfter?tableHtml(n):''}
 ${k%2===0||k===L.steps.length-1?`<div class="tip"><b>${k===0?'要点':'提示'}</b>${fmt(s.key)}</div>`:''}
 ${k+1===labAfter[n-1]?`<details class="practical" id="labWrap"><summary>${ico('lab')} 可视化实验　·　${fmt(L.labTitle)} ${ico('down')}</summary><div id="experiment"></div></details>`:''}
 </section>`).join('')}
 <section class="piece" id="summary" data-name="本章小结"><h2>${n}.${L.steps.length+1}　本章小结</h2>
 <div class="summary-grid">${L.recap.map((p,i)=>`<p><b>${pad(i+1)}</b><span>${fmt(p)}</span></p>`).join('')}</div><h3 style="margin-top:24px">常见问题</h3>${X.qa.map(([q,a])=>`<details class="qa"><summary>${fmt(q)}</summary><p>${fmt(a)}</p></details>`).join('')}
 <details class="qa"><summary>术语表 · ${L.terms.length} 个关键词</summary>${L.terms.map(([t,d])=>`<p><b>${fmt(t)}</b>　${fmt(d)}</p>`).join('')}</details></section>
 <section class="piece" id="practice" data-name="练习"><h2>${n}.${L.steps.length+2}　练习</h2><div id="test"></div>
 <details class="practical" id="genWrap"><summary>${ico('gen')} 变式练习　·　更换条件，重新推理 ${ico('down')}</summary><div id="generate"></div></details></section>
 <section class="piece" id="refs" data-name="视频与参考资料"><h2>视频与参考资料</h2>
 <p class="source-note">本章对应原视频第 ${n} 集。本机导入后，可点击小节标题旁的时间查看机器字幕，技术名词以正文及文档为准。</p>
 <div class="line">${ext(vid(n),'原视频 · '+esc(ALL[n-1].part)+' ↗') }${btn('onecap','本集字幕','plain')}${btn('lab','打开本章实验','plain')}</div>
 <ul class="srclinks">${L.sources.map(([t,u])=>'<li>'+ext(u,fmt(t)+' ↗')+'</li>').join('')}</ul>
 <p class="source-note">有疑问时，可以把章节号和题目发给我，我们一起推演。</p>
 </section>
 <nav class="turn"><a href="${n===1?'#contents':'#ch'+(n-1)}"><small>← 上一页</small>${n===1?'全书目录':titles[n-2]}</a><a href="${n===9?'#contents':'#ch'+(n+1)}"><small>下一页 →</small>${n===9?'全书目录':titles[n]}</a></nav>`;
 renderScene();renderFrame();renderQuiz();
 $('#labWrap').ontoggle=()=>{if($('#labWrap').open&&!$('#labroot'))renderLab()};
 $('#genWrap').ontoggle=()=>{if($('#genWrap').open&&!$('#generated'))makeGenerator()};
 $('#slider').oninput=e=>{stopAnim();index=+e.target.value;renderFrame()};
 $('#rate').value=String(rate);$('#rate').onchange=e=>{rate=+e.target.value;if(tick){stopAnim();playAnim()}};
 navs();updateProgress()
}
function enrich(p){
 const seenTerms=new Set();let fragments=String(p).split(/(\x60[^\x60]*\x60)/g);
 return fragments.map(t=>{if(t.startsWith(String.fromCharCode(96)))return fmt(t);
 let terms=[];L.terms.forEach(([word],k)=>{for(let token of word.split(/[ （(\/]/).filter(w=>w.length>=2)){
 let i=t.indexOf(token);if(i<0||seenTerms.has(k)||terms.some(b=>i<b.pos+b.size&&i+token.length>b.pos))continue;
 terms.push({pos:i,size:token.length,k});seenTerms.add(k);break}});
 terms=terms.sort((a,b)=>a.pos-b.pos).slice(0,2);let text='',s=0;
 for(let v of terms){text+=esc(t.slice(s,v.pos))+btn('term',esc(t.slice(v.pos,v.pos+v.size)),'term','data-term="'+v.k+'"');s=v.pos+v.size}return text+esc(t.slice(s))}).join('')
}
function diagramHtml(n){return `<figure id="diagram"><div class="sheetbox animbox"><div id="draw" class="stage frameZoom" role="group" aria-label="点击图解可放大"></div>
 <div class="frameNote" aria-live="polite" id="frameText"></div><div class="scrub">
 ${btn('run',ico('play'),'','aria-label="播放演示" id="runner"') }
 ${btn('prev',ico('prev'),'','aria-label="上一步" id="prevFrame"')}<span id="fraction"></span>${btn('next',ico('right'),'','aria-label="下一步" id="nextFrame"')}
 <input id="slider" type="range" min="0" max="${L.extra.frames.length-1}" aria-label="演示步骤">
 <select id="rate" aria-label="播放速度"><option value="0.5">0.5×</option><option value="1">1×</option><option value="1.5">1.5×</option><option value="2">2×</option></select>
 ${btn('zoom',ico('zoom'),'','aria-label="放大当前帧"')}</div></div><figcaption>图 ${n}-2　${fmt(L.extra.title)}</figcaption></figure>`}
function tableHtml(n){return `<figure><figcaption>表 ${n}-1　${fmt(L.extra.tableTitle)}</figcaption><div class="tbl">${asTable(L.extra.table)}</div></figure>`}
function asTable(arr){const row=(r,i)=>'<tr>'+r.map(cell=>i?'<td>'+fmt(cell)+'</td>':'<th>'+fmt(cell)+'</th>').join('')+'</tr>';return '<table><thead>'+row(arr[0],0)+'</thead><tbody>'+arr.slice(1).map(t=>row(t,1)).join('')+'</tbody></table>'}
function renderScene(){
 const a=scenes[current-1],j=seen?3:0;$('#bookArt').innerHTML=`<div class="art">${illustration(current,seen)}</div><div><h3>${fmt(a[j])}</h3><p aria-live="polite">${fmt(a[j+1])}</p>${btn('scene',a[j+2]+' '+ico(seen?'redo':'next'))}</div>`
}
function renderFrame(){let X=L.extra;$('#draw').innerHTML=X.draw(index);$('#frameText').innerHTML=fmt(X.frames[index]);$('#fraction').textContent=(index+1)+' / '+X.frames.length;$('#slider').value=index;$('#prevFrame').disabled=index===0;$('#nextFrame').disabled=index===X.frames.length-1}
function stopAnim(){clearInterval(tick);tick=0;if($('#runner')){$('#runner').setAttribute('aria-label','播放演示');$('#runner').innerHTML=ico('play')}}
function playAnim(){if(tick){stopAnim();return}if(index===L.extra.frames.length-1){index=0;renderFrame()}$('#runner').innerHTML=ico('pause');$('#runner').setAttribute('aria-label','暂停演示');tick=setInterval(()=>{index++;renderFrame();if(index>=L.extra.frames.length-1)stopAnim()},2900/rate)}
function navs(){
 let entries=$$('.piece').map((el,k)=>({id:el.id,label:el.dataset.name,num:el.id!=='refs'?current+'.'+(k+1):''}));
 const item=(n,s,j)=>`<a href="#ch${n}-${s.id}" data-spy="${n}-${s.id}">${s.num?'<span>'+s.num+'</span>':''}<div>${esc(s.label)}</div></a>`;
 $('#outline').innerHTML='<b>目录</b>'+entries.map(x=>item(current,x)).join('')+
 `<div class="miniLabel">动手学习</div><a href="#ch${current}-lab">${ico('lab')} 本章实验</a><a href="#ch${current}-change">${ico('gen')} 变式练习</a>`;
 $('#rail').innerHTML=`<a href="#contents">${ico('book')} 全书目录</a>`+ALL.map((p,j)=>{
 const n=j+1,x=BANK[n],children=[...x.steps.map((s,k)=>({id:'s'+(k+1),label:labels[j][k]})),{id:'summary',label:'本章小结'},{id:'practice',label:'练习'}];return `<div class="chapter-line"><a href="#ch${n}">${ico(chapterIcons[j])}<small>第 ${n} 章</small> ${titles[j]}</a>${btn('fold',ico(n===current?'down':'right'),'','data-fold="'+n+'" aria-expanded="'+(n===current)+'" aria-label="展开或收起第 '+n+' 章"')}</div>
 <div class="subtree" id="tree${n}" ${n===current?'':'hidden'}>${children.map((s,k)=>item(n,{...s,num:n+'.'+(k+1)})).join('')}</div>`
 }).join('')+`<div class="links">${btn('sheet',ico('list')+' 考前速查') }${btn('personal',ico('chart')+' 我的复习路线')}${btn('print',ico('book')+' 打印本章')}</div>`;
 const rail=$('#rail');rail.scrollTop=Math.max(0,$('#tree'+current).offsetTop-rail.clientHeight/2);activeKey=''
}
function recordSpot(s){try{localStorage.setItem(bookmarks,s);browserSpot=s}catch{}}
function spy(){
 tracking=0;if(onCover)return;
 let sec=$$('.piece').filter(x=>x.getBoundingClientRect().top<134).at(-1)||$('.piece');
 if(innerHeight+scrollY>=document.documentElement.scrollHeight-3)sec=$('#refs');
 $('#meter').style.width=Math.min(100,100*scrollY/Math.max(1,document.documentElement.scrollHeight-innerHeight))+'%';
 if(!sec)return;let key=current+'-'+sec.id;
 if(activeKey===key)return;activeKey=key;
 $$('[data-spy]').forEach(a=>a.classList.toggle('here',a.dataset.spy===key));
 for(let id of ['rail','outline']){
 let nav=$('#'+id),el=nav.querySelector('.here');if(!el||!el.offsetHeight)continue;
 let r=nav.getBoundingClientRect(),pos=el.getBoundingClientRect();if(pos.bottom>r.bottom||pos.top<r.top)nav.scrollTop+=pos.top-r.top-r.height*.42
 }
 if(sec.id.startsWith('s')){U.step=+sec.id.substring(1)-1;recordSpot(scrollY<40?'ch'+current:'ch'+key);save()}
}
function setTab(i){const id=['s1','lab','practice','change'][i];route('ch'+current+'-'+id)}
function toggleSection(k){go(current,'s'+(k+1))}
function closeDrawer(){$('#rail').classList.remove('shown');$('#outline').classList.remove('shown');$('#shade').hidden=true;document.body.style.overflow=''}
function go(n,sec=''){route('ch'+n+(sec?'-'+sec:''))}
function route(hash,add=true){
 closeDrawer();if(modal.open)modal.close();stopAnim();
 if(add&&location.hash!=='#'+hash)history.pushState(null,'','#'+hash);
 let m=hash.match(/^ch([1-9])(?:-(s[1-8]|summary|practice|refs|lab|change|anim))?$/),n=Number(m?.[1]||0),id=m?.[2];
 onCover=!n;document.body.classList.toggle('cover',onCover);$('#home').hidden=!onCover;$('#reader').hidden=onCover;
 if(!n){document.title='图解 HDFS · 分布式文件系统入门';$('#where').textContent='';
 let ok=/^ch[1-9](-s[1-8])?$/.test(browserSpot);$('#start').href='#'+(ok?browserSpot:'ch1');$('#start span').textContent=ok&&browserSpot!=='ch1'?'继续阅读':'开始阅读';
 if(hash==='contents')$('#contents').scrollIntoView();else window.scrollTo(0,0);updateProgress();return}
 if(current!==n)selectChapter(n);else $('#where').textContent='第 '+n+' 章　'+titles[n-1];
 if(id==='lab'){id='labWrap';$('#labWrap').open=true;if(!$('#labroot'))renderLab()}
 if(id==='change'){id='genWrap';$('#genWrap').open=true;if(!$('#generated'))makeGenerator()}
 if(id==='anim')id='diagram';
 let target=id&&document.getElementById(id);if(target)target.scrollIntoView({block:'start'});else window.scrollTo(0,0);activeKey='';spy()
}
window.addEventListener('scroll',()=>{if(!tracking&&!onCover)tracking=requestAnimationFrame(spy)},{passive:true});
window.addEventListener('hashchange',()=>route(location.hash.slice(1),false));
history.scrollRestoration='manual';

const searchItems=ALL.flatMap((_,j)=>{let n=j+1,x=BANK[n];return [
 ...x.steps.map((s,k)=>({n,k:k+1,title:s.title,long:[s.why,...s.explain,s.key].join(' ')})),
 {n,k:'lab',title:x.labTitle,long:x.labHint},
 {n,k:'anim',title:x.extra.title,long:x.extra.frames.join(' ')},
 ...x.terms.map(([title,long],idx)=>({n,k:'summary',title,long,term:idx})),
 ...x.extra.qa.map(([title,long],idx)=>({n,k:'summary',title,long,qa:idx})),
 {n,k:'summary',title:titles[j],long:x.recap.join(' ')}
 ]});
function lookup(){
 showModal('查找',`<input id="findBook" type="search" placeholder="搜索正文、术语、图解、答疑或实验" aria-label="搜索书中内容"><div id="resultList"></div>`);
 const box=$('#findBook'),res=$('#resultList');
 const redraw=()=>{
 let key=box.value.trim(),lo=key.toLowerCase();
 if(!key){res.innerHTML=`<div class="findtotal">常用关键词</div><div class="line">${['NameNode','副本','检查点','安全模式','-put','快照'].map(t=>btn('hot',t)).join('')}</div><div class="paths">${ALL.map((p,i)=>`<a href="#ch${i+1}">第 ${i+1} 章　${titles[i]}</a>`).join('')}</div>`;return}
 const matches=searchItems.filter(x=>(x.title+' '+x.long).toLowerCase().includes(lo)).sort((a,b)=>Number(b.title.toLowerCase().includes(lo))-Number(a.title.toLowerCase().includes(lo)));
 function mark(t){let i=t.toLowerCase().indexOf(lo);return i===-1?esc(t):esc(t.slice(0,i))+'<mark>'+esc(t.slice(i,i+key.length))+'</mark>'+esc(t.slice(i+key.length))}
 res.innerHTML='<div class="findtotal">找到 '+matches.length+' 处'+(matches.length>45?'。优先展示前 45 处':'')+'</div>'+matches.slice(0,45).map(x=>{
 const pos=x.long.toLowerCase().indexOf(lo),begin=Math.max(0,pos-26),end=begin+85;
 return btn('found','<strong>'+x.n+(typeof x.k==='number'?'.'+x.k:' 章')+'　'+mark(x.title)+'</strong><p>'+(begin?'…':'')+mark(x.long.slice(begin,end))+(end<x.long.length?'…':'')+'</p>','result','data-found="'+searchItems.indexOf(x)+'"')
 }).join('')+btn('capQuery',deviceKit.subtitles?'在本机字幕中搜索':'导入本机字幕','plain')
 };
 box.oninput=redraw;box.onkeydown=e=>{if(e.key==='Enter'&&!e.isComposing)res.querySelector('.result')?.click()};redraw();box.focus()
}
function termInfo(n,k){const l=BANK[n],[name,def]=l.terms[k],part=name.split(/[（ (]/)[0].toLowerCase(),items=l.steps.map((s,i)=>({...s,i})).filter(s=>s.explain.join(' ').toLowerCase().includes(part));showModal(name,`<p>${fmt(def)}</p><div class="paths">${items.map(s=>`<a href="#ch${n}-s${s.i+1}">${n}.${s.i+1}　${fmt(s.title)}</a>`).join('')}</div>${btn('lookup','搜索更多概念','plain')}`)}
function zoom(){stopAnim();modal.classList.add('wide');showModal(L.extra.title,`<div class="zoomScroll">${L.extra.draw(index)}</div><p>${index+1} / ${L.extra.frames.length}　${fmt(L.extra.frames[index])}</p><div class="line">${btn('zPrev','上一步','',index===0?'disabled':'')}${btn('zNext','下一步','',index===L.extra.frames.length-1?'disabled':'')}</div>`)}
modal.addEventListener('close',()=>modal.classList.remove('wide'));
document.addEventListener('keydown',e=>{
 if((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()==='k'){e.preventDefault();lookup()}
 if(e.key==='Escape')closeDrawer();
 if(modal.classList.contains('wide')&&modal.open&&['ArrowLeft','ArrowRight'].includes(e.key)){const q=e.key==='ArrowLeft'?'zPrev':'zNext';inside.querySelector('[data-action="'+q+'"]')?.click()}
});
document.addEventListener('click',e=>{
 let a=e.target.closest('a[href^="#"]');if(a&&!e.metaKey&&!e.ctrlKey&&!e.shiftKey){e.preventDefault();route(a.getAttribute('href').substring(1));return}
 if(e.target.id==='shade')closeDrawer();
 if(e.target.closest('#draw')){zoom();return}
 const el=e.target.closest('button');if(!el||el.disabled)return;let d=el.dataset;
 if(d.goid){go(+d.goid);return}
 switch(d.action){
 case 'menu':case 'toc':{const rail=d.action==='menu'?$('#rail'):$('#outline');rail.classList.add('shown');$('#shade').hidden=false;document.body.style.overflow='hidden';break}
 case 'fold':{let m=$('#tree'+d.fold);m.hidden=!m.hidden;el.setAttribute('aria-expanded',!m.hidden);el.innerHTML=ico(m.hidden?'right':'down');break}
 case 'scene':seen=!seen;renderScene();$('#bookArt button').focus({preventScroll:true});break;
 case 'print':closeDrawer();window.print();break;
 case 'theme':{let night=document.documentElement.classList.toggle('dark');try{localStorage.setItem('bigdata-guide.hdfs.theme',night?'dark':'light')}catch{}themeIcon();break}
 case 'term':termInfo(current,+d.term);break;
 case 'run':playAnim();break;
 case 'prev':case 'next':stopAnim();index+=d.action==='prev'?-1:1;renderFrame();break;
 case 'zoom':zoom();break;
 case 'zNext':case 'zPrev':index+=d.action==='zPrev'?-1:1;renderFrame();zoom();break;
 case 'lookup':lookup();break;
 case 'hot':$('#findBook').value=el.textContent;$('#findBook').oninput();break;
 case 'capQuery':{if(!deviceKit.subtitles){deviceKit.show();break}let t=$('#findBook').value;subtitles();$('#find').value=t;$('#find').oninput();break}
 case 'found':{let x=searchItems[+d.found];if(x.term!=null){termInfo(x.n,x.term);break}go(x.n,typeof x.k==='number'?'s'+x.k:x.k);if(x.qa!=null){let u=$$('#summary .qa')[x.qa];u.open=true;u.scrollIntoView({block:'center'})}break}
 case 'read':toggleSection(labAfter[current-1]-1);break;case 'lab':setTab(1);break;case 'test':setTab(2);break;case 'generate':setTab(3);break;
 case 'resetlab':renderLab();break;
 case 'quiznav':qn=+d.q;renderQuiz();break;
 case 'pick':{if(U.answers[qn])break;
 let v=+d.v,right=L.quiz[qn].correct===v;U.answers[qn]={v,right};if(!right&&!U.miss.includes(qn))U.miss.push(qn);
 save();renderQuiz();if(complete(current))notify('本讲实验与 5 道测验均已完成。');break}
 case 'quiznext':qn=qn<4?qn+1:L.quiz.findIndex((q,i)=>!U.answers[i]);renderQuiz();setTab(2);break;
 case 'retry':delete U.answers[qn];save();renderQuiz();break;
 case 'retest':U.answers={};qn=0;save();renderQuiz();break;
 case 'mistakes':qn=L.quiz.findIndex((q,i)=>!U.answers[i]?.right);for(let k of Object.keys(U.answers))if(!U.answers[k].right)delete U.answers[k];save();renderQuiz();setTab(2);break;
 case 'wrong':{let n=+d.id;go(n);qn=U.miss.find(t=>!U.answers[t]?.right)??U.miss[0];renderQuiz();setTab(2);break}
 case 'jump':toggleSection(+d.k);break;
 case 'level':hardMode=!!Number(d.level);renderGenerator();break;
 case 'genchoice':judgeGen(d.value);break;
 case 'shuffle':{let old=params.join('-');do{params=presets[current-1].map(([,vs])=>vs[Math.floor(Math.random()*vs.length)]);if(current===7)params[2]=Math.min(params[1],params[2])}while(old===params.join('-'));renderGenerator();break}
 case 'close':modal.close();break;case 'search':subtitles();break;
 case 'personal':personalPath();break;case 'custom':{let i=+d.id,k=+d.k;go(i);if(d.mode==='read')toggleSection(k);if(d.mode==='test'){qn=k;delete U.answers[k];save();renderQuiz();setTab(2)}if(d.mode==='lab')setTab(1);if(d.mode==='generate')setTab(3);break}case 'sheet':sheet();break;case 'review':review();break;
 case 'onecap':subtitles(current);break;
 case 'excerpt':subtitles(current,+d.k);break;
 case 'srt':case 'txt':downloadCap(+d.id,d.action);break
 }
});
modal.addEventListener('click',e=>{if(e.target===modal){let b=modal.getBoundingClientRect();if(e.clientX<b.left||e.clientY<b.top||e.clientX>b.right||e.clientY>b.bottom)modal.close()}});

cosmos();themeIcon();route(location.hash.slice(1),false);
