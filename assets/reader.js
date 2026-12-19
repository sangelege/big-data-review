const $=s=>document.querySelector(s),$$=s=>Array.from(document.querySelectorAll(s)),pad=n=>String(n).padStart(2,'0'),time=t=>pad(Math.floor(t/60))+':'+pad(Math.floor(t%60)),esc=x=>String(x).replace(/[&<>"']/g,k=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'})[k]),fmt=x=>esc(x).replace(/\x60([^\x60]+)\x60/g,'<code>$1</code>');
const vid=(i,s=0)=>'https://www.bilibili.com/video/BV1ZZ421W7o2/?p='+i+'&t='+Math.floor(s),ext=(u,t,cl='')=>`<a href="${esc(u)}" target="_blank" rel="noopener noreferrer" class="${cl}">${t}</a>`;
const paths={search:'M20 20l-4-4 M18 10.5a7.5 7.5 0 1 1-15 0 7.5 7.5 0 0 1 15 0',book:'M12 6q-4-3-10-1v14q6-2 10 1 4-3 10-1V5q-6-2-10 1v14',chart:'M4 19V12M10 19V5M16 19v-8M22 19V2',x:'M5 5l14 14M19 5L5 19',play:'M7 4l13 8-13 8Z',next:'M4 12h16m-7-7 7 7-7 7',back:'M20 12H4m7-7-7 7 7 7',down:'M6 9l6 6 6-6',up:'M6 15l6-6 6 6',lab:'M9 3h6M10 3v7L4 19q-1 2 2 2h12q3 0 2-2l-6-9V3M7 15h10',test:'M8 5H5v16h14V5h-3M9 3h6v4H9ZM9 14l2 2 4-5',gen:'M10 4l2.6 6.4L19 13l-6.4 2.6L10 22l-2.6-6.4L1 13l6.4-2.6ZM19 1v6m-3-3h6',check:'M4 13l5 5L20 6',link:'M8 16L20 4M10 4h10v10M5 7H3v14h14v-3',redo:'M3 5v6h6M4 11a8 8 0 1 1 1 6'};
const svg=k=>`<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="${paths[k]}"/></svg>`,ico=k=>`<i data-icon="${k}">${svg(k)}</i>`;
Object.assign(paths,{pause:'M8 5v14m8-14v14',menu:'M3 5h18M3 12h18M3 19h18',list:'M8 5h13M8 12h13M8 19h13M3 5h1M3 12h1M3 19h1',cap:'M2 4h20v16H2zM6 12h4m4 0h4M6 16h12',moon:'M20 14A9 9 0 0 1 10 3a9 9 0 1 0 10 11Z',sun:'M17 12a5 5 0 1 1-10 0 5 5 0 1 1 10 0M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1 1m12 12 1 1M5 19l1-1M18 6l1-1',layers:'M2 7l10-5 10 5-10 5ZM2 12l10 5 10-5M2 17l10 5 10-5',cube:'M12 2 2 7v10l10 5 10-5V7ZM2 7l10 5 10-5M12 12v10',db:'M4 6a8 3 0 1 0 16 0 8 3 0 1 0-16 0V18a8 3 0 0 0 16 0V6M4 12a8 3 0 0 0 16 0',swap:'M3 7h18l-4-4M21 17H3l4 4',lock:'M4 10h16v11H4ZM8 10V7a4 4 0 0 1 8 0v3M12 14v3',ha:'M12 3v18M3 8h18M4 8l-3 8h6L4 8Zm16 0-3 8h6l-3-8M8 21h8',cmd:'M2 4h20v16H2ZM6 9l3 3-3 3m6 0h5',gear:'M7 5h14M3 5h1M3 12h12m4 0h2M3 19h5m4 0h9M6 3v4m11 3v4m-7 3v4',zoom:'M9 4H4v5M15 4h5v5M4 15v5h5m11-5v5h-5',right:'M9 5l7 7-7 7',prev:'M15 5l-7 7 7 7'});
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
 const names=['大数据','Hadoop','HDFS','HBase','NoSQL','MapReduce','YARN','Spark','电商案例'],order=[1,2,3,4,5,7,8,10,15];
 const planet=(p,i)=>{
 const [x,y,d,ang,palette,ring]=p,c=palette.split(' ');
 let strokes='';
 for(let j=0;j<38;j++){
 const h=8+j*3,amp=rand()*15+4,arc=rand()*20-9,w=rand()*11+1,ax=rand()*160-35;
 strokes+=`<path d="M-18 ${h} Q${ax} ${h+amp+arc} 80 ${h+arc} T191 ${h-7}" stroke="${c[Math.floor(rand()*6)]}" stroke-width="${w}" opacity="${.52+.45*rand()}" fill="none"/>`;
 if(j%2===0)strokes+=`<ellipse cx="${ax}" cy="${h}" rx="${3+rand()*9}" ry="${1+rand()*3}" fill="${c[(j+4)%6]}" opacity=".76"/>`;
 }
 let ringpart=(front)=>[0,1,2].map((m)=>`<path d="M${5+m*6} 70 A${90-m*6} ${18-m*2} 0 0 ${front?0:1} ${185-m*6} 70" fill="none" stroke="${[c[1],c[0],c[3]][m]}" opacity="${front?.95:.64}" stroke-width="${m===1?4.5:1.4}"/>`).join('');
 return `<a class="world w${i+1}" style="--wx:${x/10}%;--wy:${y/5.8}%;--size:${d/10}%;--wait:${-i*.87}s" href="#ch${order[i]}" aria-label="第 ${order[i]} 章 ${names[i]}"><svg viewBox="0 0 190 140" aria-hidden="true" focusable="false"><defs><clipPath id="circle${i}"><circle cx="95" cy="70" r="49"/></clipPath><radialGradient id="lit${i}" cx=".28" cy=".19" r=".86"><stop stop-color="#ffefca" stop-opacity=".33"/><stop offset=".5" stop-color="#fff7e3" stop-opacity="0"/><stop offset=".84" stop-color="#0d142e" stop-opacity=".42"/><stop offset="1" stop-color="#0c112e" stop-opacity=".76"/></radialGradient></defs>
 <g transform="rotate(${ang} 95 70)">${ring?ringpart(false):''}<g clip-path="url(#circle${i})"><rect x="40" y="12" width="115" height="116" fill="${c[3]}"/>${strokes}<circle cx="95" cy="70" r="49" fill="url(#lit${i})"/><path d="M53 52 Q72 9 122 29" fill="none" stroke="#fff9e1" opacity=".55" stroke-width="2.8"/></g>${ring?ringpart(true):''}</g></svg><span>${FocusChapters[order[i]]?focusStar:""}${names[i]}</span></a>`
 };
 $('#map').insertAdjacentHTML('beforeend',config.map(planet).join(''));
 $('#bookIndex').innerHTML=C.slice(1).map((c,j)=>'<a href="#ch'+(j+1)+'"><small>'+pad(j+1)+'</small><div><b>'+c.title+chapterTag(j+1)+'</b><p>'+label(j+1)+' · '+c.sections.length+' 节 · 精读 9 讲 · '+(unit(j+1).length+3+45)+' 题'+(focusNum(j+1)?' + 专项 '+focusNum(j+1)+' 题':'')+'</p></div>'+ico("next")+'</a>').join("");
 $('#pause').onclick=()=>{const stop=$('#home').classList.toggle('still');$('#pause').innerHTML=stop?ico('play'):ico('pause');$('#pause').setAttribute('aria-label',stop?'播放星图动画':'暂停星图动画')};
}

function localPage(){
 let p=S.paper||={answers:{},grades:{},review:false};
 let result=headline('依据课程资料自编　 /　 100 分','大数据技术及应用 · 闭卷自测','建议限时 100 分钟。23 道新题覆盖老师的 10 个课件章，适合在复习后独立练习。题型、分值和时间均为自拟。');
 result+=row(btn('gradepaper',p.review?'收起解析，继续练习':'核对答案与评分细则','primary')+btn('print',p.review?'打印含答案版':'打印当前卷')+btn('newpaper','重新作答'));
 if(p.review)result+='<div class="note" id="paperScore">'+paperScore()+'</div><p class="sub">单选题自动计分，其余各题按参考解答的给分点录入自评分。修改答案前请先收起解析。</p>';
 let type=['单项选择','判断并说明理由','简答题','计算与流程推演','代码与命令'],scores=[20,15,15,30,20],bands=[[1,10],[11,15],[16,18],[19,21],[22,23]];
 for(let i=0;i<5;i++){
 let items=testItems.slice(bands[i][0]-1,bands[i][1]).map(t=>{let j=t.i,pick=p.answers[j]||'';
 let entry=t.a?`<div class="options">${t.a.map((v,k)=>{let l='ABCD'[k];return `<button class="opt ${p.review?t.key===l?'rightopt':pick===l?'badopt':'':''}" data-choose="${j}" data-let="${l}" aria-pressed="${pick===l}" ${p.review?'disabled':''}><b>${l}</b>${fmt(v)}</button>`}).join('')}</div>`:`<textarea aria-label="自测卷第 ${j} 题" rows="${j>18?6:3}" data-ans="${j}" ${p.review?'readonly':''} placeholder="${j<16?'判断并说明理由，错误的请改正。':'写下思路和步骤…'}">${esc(pick)}</textarea><div class="printans">${esc(pick)}</div>`;
 let ans=p.review?`<div class="answer"><div class="qmeta">${t.a?('得分 '+(pick===t.key?2:0)+' / 2　·　'+(pick?'你选择了 '+pick:'未作答')):('评分要点 · 满分 '+t.v+' 分')}</div>${t.answer}${!t.a?`<label>自评得分　<select data-rate="${j}"><option value="">待评</option>${Array.from({length:t.v+1},(_,i)=>`<option value="${i}" ${String(i)===p.grades[j]?'selected':''}>${i} 分</option>`).join('')}</select></label>`:''}</div>`:'';
 return `<article class="question written">${t.q}${entry}${ans}</article>`}).join('');
 result+=section('part'+i,type[i],items,type[i]+'　<small class="pageno">'+scores[i]+' 分</small>')
 }
 return result+row(p.review?link('local','回看成绩','primary'):btn('gradepaper','核对答案与评分细则','primary'))+row(link('practice','习题中心')+link('exam','模拟卷'))
}
function paperScore(){let a=S.paper,raw=testItems.filter(t=>t.key&&t.key===a.answers[t.i]).length*2,graded=Object.values(a.grades).filter(Boolean);
return '单选 '+raw+' / 20　·　已评 '+graded.length+' / 13 道非选择题　·　当前合计 '+(raw+graded.reduce((s,x)=>s+Number(x),0))+' / 100'}
document.addEventListener('click',e=>{
let b=e.target.closest('button[data-choose]');if(b){let el=b.dataset;S.paper.answers[el.choose]=el.let;b.parentElement.querySelectorAll('button').forEach(v=>v.setAttribute('aria-pressed',b===v));save()}
});
document.addEventListener('input',e=>{let el=e.target;if(el.dataset.ans){S.paper.answers[el.dataset.ans]=el.value;el.nextElementSibling.textContent=el.value;delete S.paper.grades[el.dataset.ans];save()}});
document.addEventListener('change',e=>{let el=e.target;if(el.dataset.rate){S.paper.grades[el.dataset.rate]=el.value;$('#paperScore').textContent=paperScore();save()}});
const storeKey="bigdata-guide.progress."+(deviceKit.personal?"personal":"public"),sharedKey="bigdata-guide.notes.v1",chapters=C.map((_,i)=>i).slice(1),primary=[1,2,3,4,5,6,7,8,10,15],secondary=[9,11,12,13,14],exam=Q.filter(x=>x.m),unit=n=>Q.filter(x=>!x.m&&x.n===n),allQuestions=[...Q,...focusBank,...lessonBank],byId=Object.fromEntries(allQuestions.map(q=>[q.id,q]));
const short=['','大数据概述','Hadoop 架构','HDFS 存储','HBase 数据库','NoSQL 数据库','云数据库','MapReduce','YARN 与架构','Hive 与 Impala','Spark 与 RDD','流计算与 Storm','Flink','图计算','应用与可视化','电商开发实例'];
const label=n=>FocusChapters[n]?'课件 '+FocusChapters[n].badge:({6:'课件自学',9:'拓展阅读',11:'拓展阅读',12:'拓展阅读',13:'拓展阅读',14:'拓展阅读',15:'课件实例'}[n]||'课程资料');
let S={read:{},lab:{},study:{},draft:{},mark:{},m:null,last:0,dark:false},persistent=true;
try{Object.assign(S,JSON.parse(localStorage.getItem(storeKey)||'{}'),JSON.parse(localStorage.getItem(sharedKey)||'{}'));if(S.special){Object.assign(S.study,S.special);delete S.special}}catch{persistent=false}
if(S.focusMix)S.focusMix=cleanFocusMix(S.focusMix);
let timer,route='',current=0,spyList=[],ton,deep;
function toast(t){clearTimeout(ton);$('#toast').textContent=t;$('#toast').classList.add('show');ton=setTimeout(()=>$('#toast').classList.remove('show'),2900)}
function save(){try{focusSave()}catch{if(persistent)toast('当前浏览器无法保存进度，请保留页面。');persistent=false}}
const doneCount=o=>Object.values(o).filter(Boolean).length,errors=()=>allQuestions.filter(q=>S.study[q.id]?.wrong),scopeErrors=()=>errors().filter(q=>route!=='focusErrors'||q.focus);
const row=s=>`<div class="row">${s}</div>`,btn=(a,t,c='',value='')=>`<button data-do="${a}" data-val="${value}" class="${c}">${t}</button>`,link=(a,t,c='')=>`<a class="btn ${c}" href="#${a}">${t}</a>`;
const jump=(n,part='')=>'ch'+n+(part?'/'+part:''),chapterLink=(n,s)=>`<a href="#ch${n}">${s||short[n]}</a>`;
function theme(){document.documentElement.classList.toggle('dark',!!S.dark);$('#theme').innerHTML=ico(S.dark?'sun':'moon')}
function headline(pre,title,description=''){return `<div class="paper-head"><div class="pre">${pre}</div><a href="#contents">${ico("list")} 全书目录</a></div><h1>${title}</h1>${description?' <p class="intro">'+description+'</p>':''}`}
const box=(t,p)=>`<aside class="note"><b>${t}</b><div>${p}</div></aside>`;
function dashboard(){
 vBar();
 focusRefresh();
 $('#master').textContent=doneCount(S.read)+' / 15';
 const next=lessons.has(S.backTo);$('#start').href=next?'#'+S.backTo:'#journey';$('#start span').textContent=next?'继续精读':'开始精读';
 $$('[data-errors]').forEach(el=>el.textContent=errors().length);
 $$('[data-readnum]').forEach(el=>el.textContent=doneCount(S.read));
 $$('[data-labnum]').forEach(el=>el.textContent=doneCount(S.lab));
 $$('[data-done]').forEach(el=>el.textContent=S.read[el.dataset.done]?'✓':'');
 if($('#readbtn'))$('#readbtn').innerHTML=btn('read',S.read[current]?'✓ 已读完本章':'标记本章已读',S.read[current]?'':'primary');
 if($('#labtag'))$('#labtag').textContent=S.lab[current]?'✓ 已完成':'动手实验';
}
function side(){
 const l=(r,t)=>`<a href="#${r}" class="${route===r||(r==='focus'&&route.startsWith('focus'))?'sel':''}">${t}</a>`;
 const group=(ns,title)=>`<div class="group">${title}</div>`+ns.map(n=>l('ch'+n,`<small>${pad(n)}</small>${short[n]}${FocusChapters[n]?focusStar:''}<em data-done="${n}"></em>`)).join('');
 $('#rail').innerHTML=l('journey',ico('book')+' 交互精读')+l('plan',ico('book')+' 复习路线')+l('focus',focusStar+' 老师划的重点')+l('library',ico('play')+' 配套视频与资料')+l('practice',ico('test')+' 习题中心')+l('drills',ico('list')+' 分讲题库')+l('local',ico('lab')+' 综合自测卷')+l('exam',ico('cap')+' 模拟卷')+l('wrong',ico('redo')+' 错题本 <span data-errors></span>')+group(primary,'核心篇')+group(secondary,'拓展篇')+'<div class="group">附录</div>'+l('terms','术语速查')+l('sources','范围与资料')+'<div class="extra-material"><button data-kit-open>本机资料</button></div>'+'<a href="./hdfs.html#ch1">HDFS 分册 ↗</a>'+l('cover','返回封面');
 let active=$('#rail .sel');if(active)$('#rail').scrollTop=Math.max(0,active.offsetTop-$('#rail').clientHeight/2);
 spyList=$$('#book [data-nav]');$('#outline').innerHTML='<b>'+(current?'本章目录':'本页目录')+'</b>'+spyList.map(a=>`<a href="#${route}/${a.id}" data-at="${a.id}">${focusSection(current,Number(a.id.slice(1)))&&/^s[0-9]+$/.test(a.id)?focusStar:''}${a.dataset.nav}</a>`).join('')+'<div class="miniLabel"></div><a href="#'+route+'">↑ 回到顶部</a>';
 dashboard()
}
function spy(){
 if(!route)return;let id='';for(let t of spyList){if(t.getBoundingClientRect().top>136)break;id=t.id}
 $$('#outline [data-at]').forEach(a=>a.classList.toggle('here',a.dataset.at===id));$('#meter').style.width=Math.min(100,100*scrollY/Math.max(1,document.documentElement.scrollHeight-innerHeight))+'%'
}
function hideDrawers(){$('#rail').classList.remove('shown');$('#outline').classList.remove('shown');$('#shade').hidden=true;if($('#popup').open)$('#popup').close()}
function render(force=false){
 let [r,anchor]=location.hash.slice(1).split('/');vCloseLens();hideDrawers();
 if(!r||r==='cover'||r==='contents'){vStop();route='';current=0;clearInterval(timer);$('#home').hidden=false;$('#reader').hidden=true;document.body.className='cover';$('#where').textContent='';document.title="图解大数据 · 期末复习";dashboard();if(r==='contents')$('#contents').scrollIntoView();else scrollTo(0,0);return}
 let n=Number(r.match(/^ch(\d+)$/)?.[1])||0;if(!C[n]&&!focusMap.has(r)&&!lessons.has(r)&&!['journey','library','drills','focus','focusMix','focusErrors','plan','practice','local','wrong','exam','sources','terms'].includes(r)){location.hash='plan';return}
 let reset=force||r!==route;route=r;current=n;document.body.className='reading';$('#home').hidden=true;$('#reader').hidden=false;
 if(reset){
 vStop();clearInterval(timer);let article;
 if(lessons.has(r))article=vLesson(lessons.get(r));else if(focusMap.has(r))article=focusPage(focusMap.get(r));else if(n){S.last=n;save();article=chapter(n)}else article=({journey:vLanding,library:vLibrary,drills:vPractice,focus:focusOverview,focusMix:mixPage,focusErrors:mistakes,plan:plan,local:localPage,practice:practice,wrong:mistakes,exam:examPage,terms:glossary,sources:sources})[r]();
 $('#book').innerHTML=article;$('#where').textContent=(n?'第 '+n+' 章　':'')+$('#book h1').textContent;document.title=$('#where').textContent+' · 图解大数据';
 side();vMount();if(focusMap.has(r))mountFocusDemo(focusMap.get(r),$('#focusLab'));if(n===3)step(0);if(n)C[n].lab($('#experiment'),()=>{if(!S.lab[n]){S.lab[n]=true;save();dashboard();toast('实验已完成，试着独立写出解题过程。')}});
 if(r==='exam'&&S.m&&!S.m.finished){timer=setInterval(clock,1000);clock()}
 }
 if(anchor&&document.getElementById(anchor))document.getElementById(anchor).scrollIntoView({block:'start'});else scrollTo(0,0);spy()
}
function section(id,t,html,display=t){return `<section id="${id}" data-nav="${esc(t)}"><h2><a class="sec-link" href="#${route}/${id}">${display}</a></h2>${html}</section>`}
function table(rows,caption=''){return `<div class="tabwrap"><table>${caption?'<caption>'+caption+'</caption>':''}${rows.map((r,i)=>'<tr>'+r.map(v=>i?'<td>'+fmt(v)+'</td>':'<th>'+fmt(v)+'</th>').join('')+'</tr>').join('')}</table></div>`}
const list=a=>'<ol>'+a.map(x=>'<li>'+fmt(x)+'</li>').join('')+'</ol>';

function revisit(q){
 if(q.lesson)return link(q.lesson+'/walk','回看精读 · '+lessons.get(q.lesson).title);
 if(q.focus){const f=focusMap.get(q.focus);return `<a href="#${f.route}/explain">回看专题 ${f.code}　${f.title}</a>`}
 let title=C[q.n].sections[q.part-1].name;
 return `<a href="#ch${q.n}/s${q.part}">回看 ${q.n}.${q.part}　${title}</a>`
}
function suggestions(){
 const a=scopeErrors(),map={};if(!a.length)return '';
 for(let q of a){let key=q.lesson||q.focus||q.n+'-'+q.part;map[key]||={q,count:0};map[key].count++}
 return '<aside class="note"><b>根据当前错题，先回看这几节</b>'+Object.values(map).sort((a,b)=>b.count-a.count||Number(primary.includes(b.q.n))-Number(primary.includes(a.q.n))).slice(0,3).map(({q,count})=>`<p>${revisit(q)}　·　${count} 道错题</p>`).join('')+'</aside>'
}

const notes=['','对照《课程说明》第 5、8 页，分清四种分析各自回答的问题。','第 17 页明确标出 2.3.4 Hadoop 安装与使用为重点。','课件列为重点，第 2 页要求熟练掌握 3.6 读写过程和 3.7 编程实践。','课件第 2 页标注 4.5、4.6 不讲，第 61 页把编程实践安排在实验课。优先掌握数据模型和定位。','第 25 页标注 5.5 NoSQL 三大基石为本章重点。第 32 页要求认真理解 CAP 下的设计取舍。','课件第 1、2 页标明本章自学。先看服务模型和 UMP 请求路径。','第 13、16 页标注 7.2 体系结构和 7.3 工作流程为重点。第 25 页要求认真理解 Shuffle。','把存储扩展、故障接管和计算资源管理分开复述。','本章为数据仓库拓展，优先理解批量分析和交互查询的差异。','第 20 页标注 10.3 运行架构为重点、难点。建议画出角色分工、分区依赖和阶段边界。','《课程说明》第 5 页列有流计算，Storm 示例来自拓展资料。','结合窗口实验理解流计算。旧 API 按题目年代理解。','《课程说明》第 5 页列有图计算，借 Pregel 学会推演一轮消息传递。','《课程说明》第 5 页列有可视化和应用开发。本章补充图表阅读。','结合电商推荐开发实例。先按用户与品牌配对去重，再算精确率、召回率和 F1。'];
const paths4=[[],['记录行为','整理结构','分析规律','支持决策'],['HDFS 存放','YARN 分配','MapReduce 计算','写回结果'],['询问位置','返回候选','就近读取','校验内容'],['指定表','定位行键','选择列','确定版本'],['列出查询','选数据模型','设副本数','权衡一致性'],['发起请求','代理路由','数据库执行','返回记录'],['输入分片','Map 发射','Shuffle 分组','Reduce 汇总'],['提交应用','启动 AM','申请容器','执行任务'],['提交 SQL','解析表结构','生成计划','执行查询'],['读取分区','定义转换','动作触发','分阶段执行'],['事件到达','进入拓扑','连续处理','输出结果'],['读取事件','按键分组','计算窗口','输出结果'],['顶点计算','发送消息','同步等待','进入下一轮'],['明确问题','选择指标','匹配图形','检验结论'],['清洗日志','生成候选','筛选配对','计算 F1']];
function strip(n){return `<figure class="flowline"><div>${paths4[n].map((t,i)=>`<div><span>0${i+1}</span><b>${t}</b></div>`).join('')}</div><figcaption>${n===3?'图 3-1　读取一个数据块的路径':n===8?'图 8-1　一次 YARN 应用的生命周期':'图 '+n+'-1　'+short[n]+'中的一次操作'}</figcaption></figure>`}
function deepBook(){return `<div class="note"><b>配套分册 · 图解 HDFS</b><p>九讲逐步演示，含 45 道独立小测、字幕检索及视频时间点。分册独立记录进度，可从顶栏返回主书。字幕检索需先导入本机资料。</p>${row(['概述','架构','块与副本','元数据','读写流程','安全模式','高可用','基本用法','运维管理'].map((t,i)=>btn('deep',(i+1)+' '+t,'',i+1)).join(''))}</div>`}
function chapter(n){
 const c=C[n],seq=primary.concat(secondary),ix=seq.indexOf(n),u=unit(n),nex=exam.filter(q=>q.n===n).length;
 const start=headline('第 '+pad(n)+' 章　 /　'+label(n),c.title,fmt(c.lead))+vChapterSpot(n)+chapterSpot(n)+row(link(route+'/lab',ico('lab')+' 动手实验')+link(route+'/written','主观题 3')+(u.length?link(route+'/unit','单元题 '+u.length):''))+strip(n);
 const body=c.sections.map((s,i)=>section('s'+(i+1),s.name,s.p.map(p=>`<p class="bodytext">${fmt(p)}</p>`).join('')+(s.key?box('记住这一点',fmt(s.key)):'')+(c.after===i+1?table(c.table,c.tableTitle):'')+(i===5&&n===3?sequence():'')+(i===7&&n===3?`<pre class="snippet"><code>byte[] buf = new byte[1024];
int n;
while ((n = in.read(buf)) != -1) {
    out.write(buf, 0, n);
}</code></pre>`:'')+focusSectionNote(n,i+1)+vInline(n,i+1),`<span class="sectno">${n}.${i+1}</span>　${s.name}${focusSection(n,i+1)?focusTag(n===7&&i===3?'重点内容':focusSection(n,i+1).flag):''}${s.pages?'<small class="pageno">课件 '+esc(s.pages)+' 页</small>':''}`)).join('');
 const lab=section('lab','动手实验',`<div class="labframe"><div class="pre" id="labtag">动手实验</div><h3>${c.labTitle}</h3><p class="sub">${fmt(c.labHint)}</p><div id="experiment"></div></div>`);
 const recap=section('recap','复习卡片',list(c.recap)+termBlock(n)+(n===3?deepBook():''));
 const tasks=section('written','主观题 · 自评','<p class="sub">先独立写，再展开解析。按要点勾选自评，每项 1 分，分值仅供练习。</p>'+c.tasks.map((t,j)=>written(n,t,j)).join(''));
 const train=u.length?section('unit','单元题 · 判分',`<p class="sub">${deviceKit.personal?'本机题库':'自编练习'} · ${u.length} 题。选好后点“核对答案”。判断题请看清 A、B 的实际含义。${nex?'另有 '+nex+' 道相关题放在模拟卷。':''}</p>`+u.map(q=>card(q)).join('')):'';
 const foot=section('more','资料与下一章',`<p class="sub">${primary.includes(n)?'本章对应参考课件中的'+(n===15?'电商大数据分析实例。':'第 '+n+' 章课件。'):'本章为拓展阅读。'}${u.length&&deviceKit.personal?' 本机题库的解答供复习参考。':''}</p><div class="refList">${c.links.map(([t,url])=>ext(url,esc(t)+' ↗')).join('')}</div>`+row('<span id="readbtn"></span>'+link('practice','习题中心')+link('wrong','错题本'))+`<div class="turnpage"><a href="#${ix?'ch'+seq[ix-1]:'plan'}">← ${ix?short[seq[ix-1]]:'复习路线'}</a><a href="#${ix===14?'exam':'ch'+seq[ix+1]}">${ix===14?'模拟卷':short[seq[ix+1]]} →</a></div>`);
 return start+vIndex(n)+body+lab+recap+tasks+train+foot
}
function sequence(){return `<div id="seq"><div class="pre">图 3-2　跟着数据包走一遍</div><div id="arrows"></div><div id="explain"></div>${row(btn('prev','上一步')+btn('next','下一步','primary')+btn('reset','重新演示'))}</div>`}
const arrows=[['客户端','请求创建','NameNode','检查权限与路径，建立文件记录。'],['NameNode','分配位置','客户端','给出 D1、D2、D3，把它们连成管道。'],['客户端','数据包','D1','每个包只需由客户端发往管道首节点。'],['D1','转发','D2','D1 保存并转发数据。'],['D2','转发','D3','D3 是管道末端，开始返回确认。'],['D3','ACK','D2','确认从末端向上游走。'],['D2','ACK','D1','D2 汇总自己的结果和下游确认。'],['D1','ACK','客户端','客户端移除这个已确认的数据包。'],['客户端','完成文件','NameNode','写完全部块并等待确认后，向 NN 请求完成文件。']];
function step(i){let [a,b,c,d]=arrows[i];$('#seq').dataset.pos=i;$('#arrows').innerHTML=`<b>${a}</b><span>${b}<em></em></span><b>${c}</b>`;$('#explain').textContent=(i+1)+' / 9　'+d;$('#seq [data-do=prev]').disabled=i===0;$('#seq [data-do=next]').disabled=i===8}
function termBlock(n){return `<details class="expand"><summary>名词卡片 · ${C[n].terms.length} 个</summary>${C[n].terms.map(([k,v])=>`<p><b>${fmt(k)}</b>　${fmt(v)}</p>`).join('')}</details>`}
function glossary(){return headline('附录　/　回忆练习','术语速查','先试着解释名词，再点开看定义。按 Ctrl K 可以查找正文和题干。')+chapters.map(n=>section('g'+n,short[n],C[n].terms.map(([k,v])=>`<details class="expand"><summary>${fmt(k)}</summary><p>${fmt(v)}　${chapterLink(n,'回到正文')}</p></details>`).join(''))).join('')}
const importCallout=()=>`<aside class="kit-callout"><div><b>${deviceKit.personal?'已使用本机题库':'使用配套资料'}</b><p>${deviceKit.personal?'100 道单元题和 43 道模拟题已就绪。字幕在 HDFS 分册里。':'已有本机资料包？导入后可切换题库，并在 HDFS 分册里检索字幕。'}</p></div><button data-kit-open>${deviceKit.personal?'管理资料':'本机导入'}</button></aside>`;
function plan(){
 const days=[['第一步','从文件存储入手',[1,2,3],'用一份访问日志串起三个问题。文件怎样切开存放，谁分配计算资源，谁负责并行处理？再画一次 HDFS 读写箭头，盖住答案写出第 3 章第 2 道主观题。'],['第二步','分布式数据库',[4,5,6],'先定位 HBase 的一个单元格，动手改一次值，再取回旧版本。用三个副本解释 CAP 和读写集合的交集，最后跟踪一次数据库请求经过的代理和分片。'],['第三步','计算与资源调度',[7,8,10,15],'手算一次 WordCount，把 Map、Shuffle、Reduce 的输出分行写。用 Spark 重做词频并切分阶段。计算一次电商推荐的精确率、召回率和 F1。'],['第四步','查询、流与图',[9,11,12,13,14],'对比追加与覆盖，让一条迟到事件进入窗口，再算三轮最短路。用不同分母重新比较两组数据，看看你的结论是否改变。'],['第五步','合上书做一次自测',[3,4,7,10,15],'先独立作答下方六个问题，再做模拟卷和综合自测卷。在错题本中回到对应的小节，重新推导一遍。']];
 return headline('交互式教程　 /　 学习路线','大数据技术及应用','从“文件存在哪儿”学到“怎样判断推荐有没有用”。按顺序走完五步，或者直接从一处难点开始。')+vTopLink()+focusBanner()+row(link('ch1','从第 1 章开始','primary')+link('ch3/s5','画出 HDFS 读写')+link('practice','习题中心'))+stats()+suggestions()+section('days','五步复习',days.map(([d,t,ns,p])=>`<div class="day"><small>${d}</small><h3>${t}</h3><p>${p}</p>${row(ns.map(i=>link('ch'+i,short[i])).join(''))}</div>`).join(''))+section('check','闭卷六问',quick()+row(link('local','开始综合自测','primary')+link('exam','模拟卷')))+section('options','资料与分册',importCallout()+deepBook()+row(link('sources','范围与资料')+link('terms','术语速查')))
}
function sources(){return headline('附录　 /　 延伸阅读','范围与资料','本书为独立整理的学习笔记与交互实验。章节标注便于对照课程资料，不代表任何学校的命题范围。')+row(link('library','配套视频与资料')+link('journey','精读全程地图'))+section('scope','章节导读',table([['章','类型','学习提醒'],...primary.concat(secondary).map(n=>[n+' '+short[n],label(n),notes[n]])]))+section('bank','练习与进度','<p>每章配九讲交互精读，全书 135 讲另配 675 道自编练习。网站内置 45 道客观练习、45 道主观练习、20 题模拟卷和 23 题综合自测，均为自编。老师划的重点另配 60 道客观题和 12 道主观题，HDFS 分册另配 45 道小测。选择题在浏览器内判分，主观题请按解析自行核对。</p><p>本机导入功能允许读者自行载入配套的题目与机器字幕。导入后，章节客观题和模拟卷切换至本机题库，参考答案用于自学，不代表平台官方答案。可随时在“本机导入”中切回自编题库。</p>'+importCallout()+row(link('practice','习题中心')+link('exam','模拟卷')))+section('links','延伸阅读',`<p>各章末尾列出可对照的技术文档。下列外部资料需要联网。</p><div class="refList">${ext('https://www.icourse163.org/course/XMU-1002335004','厦门大学 · 大数据技术原理与应用 ↗')}${ext('https://dblab.xmu.edu.cn/post/bigdata4/','厦门大学 · 第 4 版教材资料 ↗')}${ext('https://www.bilibili.com/video/BV1ZZ421W7o2/','哈喽鹏程 · HDFS 九讲 ↗')}${ext('https://www.hello-algo.com/','阅读形式参考 · Hello 算法 ↗')}</div>`+deepBook())}
function openDeep(j){location.href='./hdfs.html#ch'+j}
function quick(){return '<p class="sub">合上课本，依次写下六个答案。点题目回到对应练习。</p>'+[[3,1],[4,0],[5,1],[7,1],[10,1],[15,1]].map(([n,j])=>`<a class="jumpq" href="#ch${n}/w${j}"><small>${short[n]}</small>${fmt(C[n].tasks[j].ask)}</a>`).join('')}

const solved=q=>!!S.study[q.id]?.checked&&S.study[q.id].pick===q.key;
function stats(){let nums=[[doneCount(S.read)+'/15','已读章节'],[doneCount(S.lab)+'/15','完成实验'],[Q.filter(solved).length+'/'+Q.length,'已答对'],[Object.entries(S.draft).filter(([k,s])=>!k.startsWith('focus')&&s.trim()).length+'/45','主观题已写']];return `<div class="statusgrid">${nums.map(([x,t])=>'<div><b>'+x+'</b>'+t+'</div>').join('')}</div><p class="sub">${persistent?'进度保存在当前浏览器。换设备、换浏览器或移动文件时，可先从右上角学习记录导出。':'此环境不能保存进度，离开前请导出学习记录。'}</p>`}
function written(n,t,j){const k=n+'-'+j,qty=t.rubric.filter((_,z)=>S.mark[k+'-'+z]).length;
return `<div id="w${j}" class="written"><div class="qmeta">${typeof n==='string'?'专项主观题':'主观 '+(j+1)}　·　${esc(t.source)}</div><h3>${fmt(t.ask)}</h3><textarea aria-label="第${j+1}道主观题答案" rows="3" placeholder="用自己的话写出步骤或理由…" data-draft="${k}">${esc(S.draft[k]||'')}</textarea><details class="expand"><summary>给我一点提示</summary><p>${fmt(t.hint)}</p></details><details class="expand guide"><summary>分步解析与自评　<span>${qty} / 3</span></summary>${list(t.solution)}<b>我写到了哪些要点？</b>${t.rubric.map((v,z)=>`<label><input type="checkbox" data-mark="${k}-${z}" ${S.mark[k+'-'+z]?'checked':''}> ${fmt(v)}</label>`).join('')}</details></div>`}
function practice(){
 return headline('练习　 /　 分章学习','习题中心',(deviceKit.personal?'本机题库 · 100 道单元题和 43 道模拟题。':'自编题库 · 45 道单元题和 20 道模拟题。')+'每章另配 3 道主观题。下方学习记录单独统计常规题库。想练综合计算、画图和写代码，可以做 23 题的综合自测卷。')+vTopLink()+row(link('drills','精读练习 · 675 题'))+focusBanner()+row(link('exam','模拟卷','primary')+link('wrong','错题本　'+errors().length)+link('plan/check','闭卷六问')+link('local','综合自测卷'))+importCallout()+stats()+suggestions()+section('units','分章练习','<p class="sub">左侧数字是当前答对的单元题数，右侧数字是已写的主观题数。</p>'+primary.concat(secondary).map(n=>`<div class="trainrow"><div>${chapterLink(n,pad(n)+'　'+short[n])}<small>${label(n)}</small></div>${unit(n).length?link(jump(n,'unit'),'客观 '+unit(n).filter(solved).length+'/'+unit(n).length):'<span></span>'}${link(jump(n,'written'),'主观 '+C[n].tasks.filter((t,j)=>S.draft[n+'-'+j]?.trim()).length+'/3')}</div>`).join(''))+section('extra','更多练习',deepBook()+box('题目来源','自编练习与本机导入题库分别记录进度，按参考答案在浏览器中判分。')+row(link('sources','查阅范围与资料')))
}
function card(q,mode='learn'){
 let id=q.id,paper=mode==='test'?S.m:mode==='mix'?S.focusMix:null,examMode=!!paper,s=examMode?{pick:paper.picks[id],checked:paper.finished}:(S.study[id]||{}),pick=s.pick||'',checked=!!s.checked,correct=pick===q.key,prefix=q.lesson?'精读 '+q.n+'-'+two(lessons.get(q.lesson).k)+' · 第 '+q.i+' 题':mode==='mix'?'混练第 '+(S.focusMix.ids.indexOf(id)+1)+' 题':q.focus?'专题 '+focusMap.get(q.focus).code+' · 第 '+q.i+' 题':q.m?'模拟卷 '+pad(q.i):'单元 '+id.replace('-','.');
 return `<article class="question" id="q${id}" data-q="${id}" data-mode="${mode}"><div class="qmeta">${prefix}　·　${q.t}题　·　${q.v} 分${checked?'　·　'+(correct?'✓ 正确':pick?'需订正':'未作答'):''}</div><h3>${fmt(q.q)}</h3><div class="options">${q.a.map((a,j)=>{let l='ABCD'[j],chosen=pick.includes(l);let result=checked?(q.key.includes(l)?'rightopt':chosen?'badopt':''):'';return `<button class="opt ${result}" data-l="${l}" aria-pressed="${chosen}" ${checked?'disabled':''}><b>${l}</b><span>${fmt(a)}</span>${checked&&q.key.includes(l)?'<em>✓</em>':checked&&chosen?'<em>×</em>':''}</button>`}).join('')}</div>${checked?`<div class="answer ${correct?'':'miss'}"><b>参考答案　${q.key}　 ·　你的选择　${pick||'未作答'}</b><p>${fmt(q.why)}</p>${q.note?'<p><strong>辨析　</strong>'+fmt(q.note)+'</p>':''}</div>`:''}${row((examMode?'':checked?btn('again','再做一次'):btn('check','核对答案','primary')+btn('reveal','查看解析'))+(checked||q.lesson?revisit(q):(!examMode&&!current?chapterLink(q.n,'回看 '+short[q.n]):'')))}</article>`
}
function mistakes(){const qs=scopeErrors(),only=route==='focusErrors';return headline('练习　 /　 错题重练',only?'重点专项错题':'错题本','答错、交卷时跳过或直接查看解析的题会留在这里。独立重做答对后移出，已提交的模拟卷和混练得分保持原样。')+row(link(only?'wrong':'focusErrors',only?'全部错题':'只看专项')+link('focus','重点清单')+link('practice','习题中心')+(qs.length?btn('retry','重练这 '+qs.length+' 题','primary'):''))+suggestions()+(qs.length?chapters.map(n=>{let z=qs.filter(q=>q.n===n);return z.length?section('bad'+n,short[n],z.map(q=>card(q,'wrong')).join('')):''}).join(''):'<div class="note">目前没有待订正的题。可以从第 3 章的单元题开始。</div>')}
function judge(q,pick,show=false){S.study[q.id]={pick,checked:true,wrong:show||pick!==q.key}}
function option(el){
 const a=el.closest('article'),id=a.dataset.q,q=byId[id],mix=a.dataset.mode==='mix',test=mix?S.focusMix:a.dataset.mode==='test'?S.m:null;
 if(test?test.finished:S.study[id]?.checked)return;
 let pick=(test?test.picks[id]:S.study[id]?.pick)||'',l=el.dataset.l;
 pick=pick.includes(l)?pick.replace(l,''):q.t==='多选'?[...pick,l].sort().join(''):l;
 if(test)test.picks[id]=pick;else S.study[id]={...S.study[id],pick};
 a.querySelectorAll('[data-l]').forEach(b=>b.setAttribute('aria-pressed',pick.includes(b.dataset.l)));if(mix)mixProgress();else if(test)sheet();save()
}
function study(a,act){
 const id=a.dataset.q,q=byId[id],pick=S.study[id]?.pick||'';
 if(act==='again')S.study[id]={pick:'',wrong:S.study[id]?.wrong};
 else if(act==='check'&&!pick)return toast('先选一个答案，或点“查看解析”。');
 else judge(q,act==='reveal'?'':pick,act==='reveal');
 a.outerHTML=card(q,a.dataset.mode);save();dashboard();
 if(act==='again')document.getElementById('q'+id).scrollIntoView();
 if(['wrong','focusErrors'].includes(route)&&solved(q)){let btn=$('[data-do=retry]');if(btn){btn.textContent='重练这 '+scopeErrors().length+' 题';btn.hidden=!scopeErrors().length}let hint=$('#book>.note');if(hint)hint.outerHTML=suggestions();toast('答对了！这道题已移出错题本。')}
}
function examPage(){
 const m=S.m,head=headline(deviceKit.personal?'本机题库　 /　 模拟卷':'自编题库　 /　 模拟卷','大数据技术及应用',!m?exam.length+' 题 · 100 分。仅在当前浏览器中判分。':'');
 if(!m)return head+table(!deviceKit.personal?[['题型','题数','每题分值','合计'],['单选','12','5','60'],['多选','4','5','20'],['判断','4','5','20']]:[['题型','题数','每题分值','合计'],['单选','16','2','32'],['多选','14','3','42'],['判断','13','2','26']])+box('开卷前先看','多选完全匹配才得分，判断题的 A、B 顺序会变。计时模式到时自动判分，切换页面仍计时。练习时长由本书建议，分数按参考答案计算。')+row(btn('launch',deviceKit.personal?'限时 60 分钟':'限时 30 分钟','primary',deviceKit.personal?60:30)+btn('launch','不限时','',0)+link('practice','返回习题中心'));
 let top=m.finished?`<div class="score"><b>${m.score} <small>/ 100</small></b><p>答对 ${exam.filter(q=>m.picks[q.id]===q.key).length} / ${exam.length} 题　·　用时 ${time(m.elapsed)}${m.auto?'　·　到时判分':''}</p></div>${row(link('wrong','错题重练','primary')+btn('restart','重新开卷')+link('practice','习题中心'))}`:`<div class="clockbar"><b id="clock"></b><a href="#exam/sheet" id="filled"></a>${btn('finish','交卷判分','primary')}</div>`;
 return head+top+section('sheet','答题卡',`<div id="sheetgrid">${exam.map(q=>`<a data-i="${q.id}" class="${m.finished?(m.picks[q.id]===q.key?'ok':'err'):m.picks[q.id]?'ok':''}" href="#exam/q${q.id}">${pad(q.i)}</a>`).join('')}</div><p class="sub">${m.finished?'绿色为答对，橙色为答错或未作答。点题号查看解析。':'绿色为已选。点题号跳转，再次点选可取消。'}</p>`)+['单选','多选','判断'].map((t,j)=>section('type'+j,t+'题',exam.filter(q=>q.t===t).map(q=>card(q,'test')).join(''))).join('')+row(m.finished?link('exam','返回成绩'):btn('finish','交卷判分','primary'))
}
function sheet(){let n=exam.filter(q=>S.m.picks[q.id]).length;$('#filled').textContent='已答 '+n+'/'+exam.length;$$('[data-i]').forEach(a=>a.classList.toggle('ok',!!S.m.picks[a.dataset.i]))}
function clock(){let m=S.m;if(!m||m.finished||route!=='exam')return;let s=Math.floor((Date.now()-m.start)/1000);if(m.limit&&s>=m.limit)return finish(true);$('#clock').textContent=m.limit?'剩余 '+time(m.limit-s):'用时 '+time(s);sheet()}
function finish(auto=false){
 let m=S.m;if(!m||m.finished)return;clearInterval(timer);m.finished=true;m.score=0;m.auto=auto;m.elapsed=auto?m.limit:Math.floor((Date.now()-m.start)/1000);for(let q of exam){let p=m.picks[q.id]||'';judge(q,p);if(p===q.key)m.score+=q.v}save();go('exam',true)
}

function go(s,force=false){if(force&&s===route){history.replaceState(null,'','#'+s);render(true)}else if(location.hash.slice(1)===s)render(force);else location.hash=s}
function dialog(title,body){$('#dialogTitle').textContent=title;$('#inside').innerHTML=body;$('#popup').showModal();$('#popup').scrollTop=0}
function records(){dialog('我的学习记录',stats()+vTopLink()+focusBanner()+row(link('plan','路线')+link('practice','习题中心')+link('wrong','错题 '+errors().length)+btn('dump','导出记录')+btn('load','导入记录')+'<input id="pickfile" type="file" accept=".json" hidden>')+`<div class="paths">${chapters.map(n=>`<a href="#ch${n}">${pad(n)}　${short[n]}　${S.read[n]?'✓ 已读':''} ${S.lab[n]?'✓ 实验':''}</a>`).join('')}</div>`)}
function dump(){let a=document.createElement('a');a.href=URL.createObjectURL(new Blob([JSON.stringify({kind:'BD15',focusVersion:1,voyageVersion:1,bank:deviceKit.personal?'mine':'base',progress:S})],{type:'application/json'}));a.download='图解大数据-学习记录.json';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),1000)}
let imported;
function parseBackup(text){const x=JSON.parse(text),s=x.progress;if((x.bank||'mine')!==(deviceKit.personal?'mine':'base'))throw Error('bank');if(x.kind!=='BD15'||!s.study||!s.draft||!s.mark||!s.lab||!s.read)throw Error();
 let o={read:{},lab:{},study:{},draft:{},mark:{},m:null,last:chapters.includes(s.last)?s.last:0,dark:!!s.dark};
 for(let i of chapters){o.read[i]=!!s.read[i];o.lab[i]=!!s.lab[i];for(let j=0;j<3;j++){let id=i+'-'+j;o.draft[id]=String(s.draft[id]||'');for(let k=0;k<3;k++)o.mark[id+'-'+k]=!!s.mark[id+'-'+k]}}
 const choice=p=>typeof p==='string'&&/^[ABCD]{0,4}$/.test(p)?p:'';
 focusRestore(o,s,x.focusVersion);vImport(o,s,x.voyageVersion);
 for(let q of allQuestions){let v=s.study[q.id];if(v)o.study[q.id]={pick:choice(v.pick),wrong:!!v.wrong,checked:!!v.checked}}
 if(s.m){let m=s.m;o.m={start:Number(m.start)||Date.now(),limit:[1800,3600].includes(m.limit)?m.limit:0,picks:{},score:0,elapsed:+m.elapsed||0,finished:!!m.finished,auto:!!m.auto};for(let q of exam){let p=o.m.picks[q.id]=choice(m.picks[q.id]);if(p===q.key)o.m.score+=q.v}}
 if(s.paper){o.paper={answers:{},grades:{},review:!!s.paper.review};for(let t of testItems){o.paper.answers[t.i]=t.a?choice(s.paper.answers[t.i]):String(s.paper.answers[t.i]||'');let r=Number(s.paper.grades[t.i]);if(!t.a&&s.paper.grades[t.i]!==''&&Number.isInteger(r)&&r>=0&&r<=t.v)o.paper.grades[t.i]=String(r)}}
 return o
}
const searchIndex=chapters.flatMap(n=>{let c=C[n];return [[jump(n),c.title,c.lead],...c.sections.map((s,i)=>[jump(n,'s'+(i+1)),n+'.'+(i+1)+'　'+s.name,[...s.p,s.key||''].join(' ')]),[jump(n,'s'+c.after),c.tableTitle,c.table.flat().join(' ')],[jump(n,'lab'),c.labTitle,c.labHint],...c.tasks.map((t,j)=>[jump(n,'w'+j),short[n]+' · 主观题 '+(j+1),t.ask]),...unit(n).map(q=>[jump(n,'q'+q.id),short[n]+' · '+q.id,q.q+' '+q.a.join(' ')]),...c.terms.map(([k,v])=>['terms/g'+n,k,v])]});
searchIndex.push(...focusSearch(),...vFind());
function lookup(){dialog('全书搜索','<input id="keyword" type="search" placeholder="章节、术语或练习题…" autocomplete="off"><div id="hits"></div>');$('#keyword').oninput=find;$('#keyword').focus();find()}
function find(){
 const k=$('#keyword').value.trim().toLowerCase();if(!k){$('#hits').innerHTML=row(['课件重点','副本','NameNode','HBase','Shuffle','CAP','Stage','流计算'].map(t=>btn('hot',t,'',t)).join(''));return}
 let a=searchIndex.filter(([l,t,p])=>(t+' '+p).toLowerCase().includes(k)).sort((x,y)=>+y[1].toLowerCase().includes(k)-+x[1].toLowerCase().includes(k));
 $('#hits').innerHTML=`<p class="findtotal">找到 ${a.length} 处${a.length>60?'，显示前 60 处':''}</p>`+a.slice(0,60).map(([href,t,p])=>{let pos=Math.max(0,p.toLowerCase().indexOf(k)-18);return `<a class="result" href="#${href}"><strong>${esc(t)}</strong><p>${pos?'…':''}${fmt(p.slice(pos,pos+83))}${p.length>pos+83?'…':''}</p></a>`}).join('')
}
function action(act,b){
 const v=b.dataset.val;
 switch(act){
 case 'theme':S.dark=!S.dark;theme();save();break;
 case 'menu':case 'toc':$(act==='menu'?'#rail':'#outline').classList.add('shown');$('#shade').hidden=false;break;
 case 'close':hideDrawers();break;
 case 'search':go('practice');break;
 case 'review':records();break;
 case 'lookup':lookup();break;
 case 'hot':$('#keyword').value=v;find();break;
 case 'dump':dump();break;
 case 'load':$('#pickfile').click();break;
 case 'restore':if(imported){S=imported;imported=null;save();theme();render(true);toast('已导入学习记录')}break;
 case 'read':S.read[current]=!S.read[current];save();dashboard();break;
 case 'deep':openDeep(v);break;
 case 'prev':case 'next':case 'reset':step(act==='reset'?0:Number($('#seq').dataset.pos)+(act==='next'?1:-1));break;
 case 'check':case 'again':case 'reveal':study(b.closest('.question'),act);break;
 case 'retry':scopeErrors().forEach(q=>S.study[q.id]={pick:'',wrong:true});save();render(true);break;
 case 'newMix':newFocusMix();break;
 case 'checkMix':checkFocusMix();break;
 case 'scoreMix':checkFocusMix(true);break;
 case 'launch':S.m={picks:{},start:Date.now(),limit:+v*60,finished:false};save();go('exam',true);break;
 case 'finish':{let missing=exam.filter(q=>!S.m.picks[q.id]).length;dialog('提交本地模拟卷',`<p>${missing?'还有 '+missing+' 道题未作答，未答题不计分。':'已全部作答。'}判分后可以查看解析。</p>`+row(btn('submit','确认判分','primary')+btn('close','继续答题')));break}
 case 'submit':finish();break;
 case 'restart':dialog('再练一遍','<p>重新开卷将替换上次的整卷成绩，保留错题本。</p>'+row(btn('fresh','重新开卷','primary')+btn('close','保留成绩')));break;
 case 'fresh':S.m=null;save();go('exam',true);break;
 case 'gradepaper':S.paper.review=!S.paper.review;save();go('local',true);break;
 case 'newpaper':dialog('重新做综合自测卷','<p>将清空这张自测卷的答案和自评分，其他练习不受影响。</p>'+row(btn('oknew','清空并重练','primary')+btn('close','保留作答')));break;
 case 'oknew':S.paper=null;save();go('local',true);break;
 case 'print':window.print();break;
 }
}
document.addEventListener('click',e=>{
 if(e.target.closest('#experiment'))return;
 if(e.target===$('#shade'))return hideDrawers();
 let a=e.target.closest('a[href^="#"]');if(a&&!e.ctrlKey&&!e.metaKey){e.preventDefault();hideDrawers();go(a.getAttribute('href').slice(1));return}
 let opt=e.target.closest('button[data-l]');if(opt){option(opt);return}
 let b=e.target.closest('button[data-action],button[data-do]');if(b)action(b.dataset.do||b.dataset.action,b)
});
document.addEventListener('input',e=>{let d=e.target.dataset.draft;if(d){S.draft[d]=e.target.value;save()}});
document.addEventListener('change',async e=>{
 let el=e.target;if(el.dataset.mark){S.mark[el.dataset.mark]=el.checked;let g=el.closest('.guide');g.querySelector('summary span').textContent=g.querySelectorAll('input:checked').length+' / 3';save()}
 if(el.id==='pickfile'&&el.files[0]){try{imported=parseBackup(await el.files[0].text());dialog('导入学习记录','<p>将替换本题库的答题记录和共用草稿。备份包含的专项和精读进度会一同替换。旧备份缺少的进度将保留。请确认已保存需要保留的内容。</p>'+row(btn('restore','确认导入','primary')+btn('close','取消')))}catch(e){dialog('无法读取文件',e.message==='bank'?'这份学习记录使用了另一套题库。请在本机资料中切换题库后再导入。':'请使用本书导出的学习记录 JSON 文件。')}}
});
document.addEventListener('keydown',e=>{if(e.key==='Escape')hideDrawers();if((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()==='k'){e.preventDefault();lookup()}});
window.addEventListener('hashchange',()=>render());window.addEventListener('scroll',spy,{passive:true});
if('scrollRestoration'in history)history.scrollRestoration='manual';
$$('i[data-icon]').forEach(i=>i.innerHTML=svg(i.dataset.icon));cosmos();theme();render();
