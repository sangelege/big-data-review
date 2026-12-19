// Guided reading routes, calculations and revision progress.
// The core question reader owns marking and storage. The generated examples contain
// only small deterministic integers, so exported answers survive device changes.
const lessons=new Map(),lessonBank=[],two=n=>String(n).padStart(2,'0');
const lessonRoute=(ch,k)=>'lesson'+two(ch)+'-'+two(k);
const lessonsOf=ch=>voyageChapters[ch];
const vMark=id=>S.voyage?.[id]||{};
const vDid=f=>f.items.filter(solved).length;
const vLearned=f=>vDid(f)===5&&vMark(f.route).tried;
const vChapterCount=n=>lessonsOf(n).filter(vLearned).length;
function vUpdate(f,changes){
 if(!S.voyage)S.voyage={};
 S.voyage[f.route]={...vMark(f.route),...changes};
 S.backTo=f.route;save();
}
function vImport(o,s,version){
 const src=version?s:S;o.voyage={};o.backTo=lessons.has(src.backTo)?src.backTo:'';
 for(const [id,f] of lessons){
  let v=src.voyage?.[id];
  if(v)o.voyage[id]={tried:!!v.tried,done:!!v.done,frame:Number.isInteger(v.frame)&&v.frame>=0&&v.frame<6?v.frame:0};
  if(!version)for(const q of f.items)if(S.study[q.id])o.study[q.id]={...S.study[q.id]};
 }
 if(Array.isArray(src.badges))o.badges=[...new Set(src.badges.filter(x=>Number.isInteger(x)&&x>0&&x<16))];
 if(Array.isArray(src.vStages))o.vStages=[...new Set(src.vStages.filter(x=>Number.isInteger(x)&&x>0&&x<16))];
}
function vSeed(n){return ()=>{n=(Math.imul(1664525,n)+1013904223)>>>0;return n/4294967296}}
function vVariant(f,seed,skip=[]){
 const next=vSeed(seed),r=(p)=>p[3]+Math.floor(next()*(p[2]-p[3]+1));
 let best;
 for(let j=0;j<72;j++){
  const [a,b]=f.inputs.map(r),v=f.calc(a,b);
  if(!Number.isSafeInteger(v)||skip.some(x=>x[0]===a&&x[1]===b))continue;
  if(!best)best=[a,b,v];
  if(v!==0&&!skip.some(x=>x[2]===v))return [a,b,v];
 }
 return best||f.base;
}
function vExample(f,a,b){return f.inputs[0][0]+' = '+a+'，'+f.inputs[1][0]+' = '+b}
function vInit(){
 for(let n=1;n<=15;n++)for(let j=0;j<9;j++){
  const f=lessonsOf(n)[j],k=j+1,seed=14027*n+829*k,rng=vSeed(seed*17);
  f.n=n;f.k=k;f.route=lessonRoute(n,k);f.items=[];
  function push(q,vals,why){
   const i=f.items.length+1,idx=Math.floor(rng()*vals.length),v=vals[0];vals[0]=vals[idx];vals[idx]=v;
   let item={id:'ls'+two(n)+'-'+two(k)+'-'+i,n,part:f.part,i,q,a:vals.map(String),key:'ABCD'[idx],why,m:false,v:1,t:vals.length===2?'辨析':'单选',lesson:f.route};
   f.items.push(item);lessonBank.push(item);
  }
  for(const [ask,yes,no,why] of f.questions)push(ask,[yes,no],yes+'。'+why);
  let [a,b]=f.inputs.map(p=>p[1]);f.base=[a,b,f.calc(a,b)];
  const [x,y,v]=vVariant(f,seed,[f.base]), [u,w,t]=vVariant(f,seed+419,[f.base,[x,y,v]]);
  const unique=(v,others,signed=false)=>{
   const options=[v];for(const o of others)if(Number.isSafeInteger(o)&&!options.includes(o)&&(signed||o>=0)&&options.length<4)options.push(o);
   for(let z=1;options.length<4;z++)if(!options.includes(v+z))options.push(v+z);
   return options;
  };
  const formula=f.hint;
  push(vExample(f,x,y)+'。'+f.result+'？',unique(v,[v-1,v+1,Math.abs(x-y),x+y,x*y]),formula+' 代入计算，'+vEquation(f,x,y)+'。');
  let choices=unique(t-v,[v-t,0,t-v+1,t-v-1,t,v],true);
  push('比较两次实验，指标为“'+f.result+'”。第一次 '+vExample(f,x,y)+'。第二次 '+vExample(f,u,w)+'。第二次结果减第一次结果，差是多少？',choices,formula+' 第一次，'+vEquation(f,x,y)+'。第二次，'+vEquation(f,u,w)+'。两次相减，'+t+' − ('+v+') = '+(t-v)+'。');
  lessons.set(f.route,f)
 }
}
vInit();
const voyageArc=[
 ['记录是怎样诞生的','从扫码付款开始，追踪订单 o38 的第一份记录。'],
 ['哪台机器替我干活','把一条 15 元的订单，放进有存储和计算分工的集群。'],
 ['文件怎样穿过三台机器','把这笔记录写入文件，跟着数据包走到最后一份副本。'],
 ['找回那一笔付款','给订单一个行键，试着用分区边界找回 o38。'],
 ['只剩最后一份套餐','网络中断后，另一扇窗口能否卖出同一份午餐？'],
 ['数据库突然掉线','手工切换读写路径，看看什么时候能查到已付款的记录。'],
 ['把每家店的账算清楚','亲手分发键值对，观察相同窗口的金额如何汇合。'],
 ['谁能先拿到资源','把计算任务放进集群，看看内存和核心哪个先用完。'],
 ['让一份日报经得起重跑','将一笔订单从原始层送到看板，找出重复入账的那一步。'],
 ['把同一份数据算几遍','给按窗口汇总的作业划分 Stage，观察任务数量如何变化。'],
 ['让实时看板跟上队伍','控制消息的产生和消费速度，观察积压的形成与消退。'],
 ['迟到的订单属于哪一分钟','移动水位线，让 12 点 04 分支付的 o38 回到它的窗口。'],
 ['给骑手指一条更短的路','调整道路用时，逐轮看看路线如何改变。'],
 ['让菜单图表说真话','用真实的分母和坐标轴比较两个推荐页面。'],
 ['下一次会点什么','从一次购买出发，试着生成推荐，并与真实选择核对。']
];
const voyageParts=['成交与存储','查询与一致性','作业与报表','连续计算','路径与推荐'];
function vChapterSpot(n){
 let done=vChapterCount(n),first=lessonsOf(n).find(f=>!vLearned(f))||lessonsOf(n)[0];
 const g=FocusChapters[n],anno=g?`<a href="#focus/group${n}" class="v-teacher">${focusTag(g.badge)} ${g.src} ↗</a>`:'';
 return `<div class="v-start">${link(first.route,done?'继续第 '+two(first.k)+' 讲':'从第 01 讲学起','primary')}<a href="#ch${n}/lessons">九讲目录　${done} / 9</a>${anno}</div>`+vStudio(n)
}
function vStudio(n){
 const [t]=voyageArc[n-1];
 return `<section class="v-project" id="studio" data-nav="订单实验"><div class="v-topline"><b>订单 o38　·　${two(n)} / 15</b><a href="#journey">全程地图 ⟶</a></div><h2>${t}</h2><p class="v-target-copy"><strong>动手目标</strong>${esc(vQuests[n][0])}</p><div id="vScene" data-n="${n}"></div></section>`
}
function vMenu(n,compact=false){
 return `<div class="v-lessons${compact?' v-compact':''}">${lessonsOf(n).map(f=>`<a href="#${f.route}" class="v-line"><span class="v-n">${two(f.k)}</span><span>${f.title}${focusSection(n,f.part)?focusStar:''}</span><small>${vLearned(f)?'✓ 完成':vDid(f)?vDid(f)+' / 5':'↗'}</small></a>`).join('')}</div>`
}
function vIndex(n){
 return section('lessons','从零学起 · 本章九讲',`<p class="sub">每讲有六步图解、三个思考问题、参数实验和五道练习。答对五题并动手改变一次参数，记为完成。</p>`+vMenu(n)+vSources(n)+vPrintBtn(n))
}
function vToText(v){return Math.floor(v/60)+':'+String(v%60).padStart(2,'0')}
function vSources(n,expanded=false){
 const s=voyageSources[n];
 return `<details class="v-biblio" ${expanded?'open':''}><summary>${s.videos.length?'配套视频与延伸阅读　·　'+s.videos.length+' 个观看位置':'原始论文与延伸阅读'}</summary><p>${esc(s.note)}</p>${s.videos.length?' <div class="v-info">哔哩哔哩　/　<a href="https://space.bilibili.com/605017590" target="_blank" rel="noopener noreferrer">哈喽鹏程 ↗</a>　·　新窗口播放</div>':''}${s.videos.map(([bv,p,sec,t])=>`<a class="v-movie" target="_blank" rel="noopener noreferrer" href="https://www.bilibili.com/video/${bv}/?p=${p}&amp;t=${sec}"><span>▷ ${t}</span><small>P${p}　${vToText(sec)} ↗</small></a>`).join('')}<div class="v-refs">${s.docs.map(([t,url])=>ext(url,t+' ↗')).join('')}</div></details>`
}
function vInline(n,i){
 const matches=lessonsOf(n).filter(f=>f.part===i);
 if(!matches.length)return '';
 return '<div class="v-dive">'+matches.map(f=>`<a href="#${f.route}"><small>图解 ${two(f.k)}</small> ${f.title} →</a>`).join('')+'</div>'
}
function vTopLink(){
 const f=lessons.get(S.backTo),target=f?f.route:'journey';
 return `<a class="v-bookmark" href="#${target}"><span><small>交互精读　/　全书 135 讲</small><strong>${f?'继续学习 · '+f.title:'一笔午餐订单的旅程'}</strong></span><span>${lessonBank.filter(solved).length} / 675　→</span></a>`
}
function vLanding(){
 const c=[...lessons.values()].filter(vLearned).length;
 let h=`<div class="v-hero"><div class="v-topline"><b>图解大数据　 /　 交互精读</b><a href="#contents">全书目录 ↗</a></div><h1>一笔午餐订单的旅程</h1><p>12 点 04 分，你在南窗付了 15 元。谁记下了这笔钱？它又怎样影响明天的菜单？</p>${vCity()}<div class="v-home-row">${link(S.backTo&&lessons.has(S.backTo)?S.backTo:'ch1/studio',S.backTo&&lessons.has(S.backTo)?'继续上次精读':'跟着订单出发','primary')}${link('focus','老师划的重点')}<span>完成 ${c} / 135 讲</span></div></div>`;
 h+=`<div class="v-progress"><progress aria-label="完成的精读课" value="${c}" max="135"></progress><p>先动手做实验，再读九讲，最后回到正文练题。金色星标对应课件重点。</p><div class="v-home-links"><a href="#journey/passport">查看订单存根 →</a><a href="#journey/support">保存讲义</a><a href="#library">配套视频</a></div></div>`;
 for(let j=0;j<5;j++){
  let g='';
  for(let n=3*j+1;n<=3*j+3;n++)g+=`<article class="v-group"><a class="v-route" href="#ch${n}/studio"><span class="v-mini">${vIcon(n,52)}</span><span><small>${two(n)}　${short[n]} ${FocusChapters[n]?focusStar:''}</small><b>${voyageArc[n-1][0]}</b></span><span>${S.badges?.includes(n)?'✓ ':''}→</span></a><details><summary>本章九讲　·　完成 ${vChapterCount(n)} / 9</summary>${vMenu(n,true)}</details></article>`;
  h+=section('trip'+j,voyageParts[j],g,`<span class="sectno">${two(j+1)}</span>　${voyageParts[j]}`)
 }
 return h+vPassport()+section('support','使用说明','<p>订单 o38 是贯穿全书的虚构案例，场景中的数字可供实验。各讲的例题会另给条件。跟着图走一遍，再遮住答案自己复述，最后到错题本重练。</p><p>全部图解、动画、计算和判分都在浏览器中运行。原视频与外部资料需要网络。学习记录可从顶栏导出，换设备时使用同一类型的题库导入。</p>'+row(link('library','按章找视频与资料')+link('practice','习题中心')+link('wrong','错题本'))+'<p class="sub">保存纯文字版后，可以离线阅读全部精读内容和题解。文件不含本机题库、字幕、学习记录或个人草稿。</p>'+vPrintBtn(0))
}
function vLibrary(){
 return headline('资源　 /　 15 章','配套视频与资料','按主题选择观看位置。时间是切入讲解的参考点，点击链接前往作者原视频。书中的订单、路线和实验为独立设计。')+chapters.map(n=>section('part'+n,two(n)+'　'+short[n],vSources(n,true)+row(link('ch'+n+'/lessons','本章九讲')+link('ch'+n+'/studio','订单实验')))).join('')+section('studioNotes','设计参考','<p>可以直接改变图中条件，先预测，再观察，最后用自己的话解释。</p><div class="v-refs">'+[['Hello 算法','https://www.hello-algo.com/'],['Red Blob Games','https://www.redblobgames.com/pathfinding/a-star/introduction.html'],['CPU Land','https://cpu.land/'],['Bartosz Ciechanowski','https://ciechanow.ski/']].map(([t,url])=>ext(url,t+' ↗')).join('')+'</div>')
}
function vLesson(f){
 let n=f.n,k=f.k,fo=focusSection(n,f.part),a=focusPrompts[n+'.'+f.part],stamp=fo?`<a class="v-lesson-stamp" href="#${fo.route}">${focusTag(n===7&&f.part===4?'重点内容':fo.flag)} 课件 ${a?.[0]||fo.ref} · 第 ${a?.[1]||fo.pages} 页　↗</a>`:'';
 const top=`<div class="v-breadcrumb"><a href="#ch${n}/lessons">← ${short[n]}</a><span>第 ${two(k)} / 09 讲</span></div><h1 class="v-h1">${f.title}</h1><p class="v-intro">${esc(f.intro)}</p>${stamp}`;
 const film=`<section id="play" data-nav="六步图解"><div id="vFilm" class="v-film"></div></section>`;
 const walk=section('walk','拆开看每一步',`<div class="v-walk">${f.stages.map(([label],j)=>`<div id="step${j+1}"><button data-vframe="${j}" title="在图中看这一步" aria-label="在图中看第 ${j+1} 步">${two(j+1)}</button><h3>${esc(label)}</h3><p>${fmt(f.say[j])}</p></div>`).join('')}</div>`);
 const deeper=section('think','想清楚三个问题',`<p class="sub">先在心里回答，再展开对照推理。</p><div class="v-recall">${f.questions.map(([ask,answer,other,why],j)=>`<div><p>${fmt(f.stages[j*2][1])}</p><details><summary>${esc(ask)}</summary><p><strong>${esc(answer)}。</strong>${fmt(why)}</p></details></div>`).join('')}</div>`);
 const lab=section('try','改变条件，验证结果','<div id="vLab" class="v-lab"></div>');
 const quiz=section('quiz','随堂练习',`<p class="sub">3 道辨析 · 2 道计算　<span data-v-score></span>。建议先独立作答，错题自动归入错题本。</p>`+f.items.map(q=>card(q,'voyage')).join(''));
 const next=k<9?lessonsOf(n)[k]:null;
 let footer=section('related','把知识连起来',`<p class="bodytext">回到正文　<a href="#ch${n}/s${f.part}">${n}.${f.part}　${C[n].sections[f.part-1].name}</a></p>${fo?'<p>课件专题　<a href="#'+fo.route+'">'+fo.title+'</a>　<a href="#'+fo.route+'/drill">加练 6 题 →</a></p>':''}${n===3?'<p><a href="./hdfs.html#ch'+[3,2,4,3,5,5,8,8,8][k-1]+'">打开《图解 HDFS》对应章节 ↗</a></p>':''}`+vSources(n)+row(link('ch'+n+'/studio','回到订单实验')+link('ch'+n+'/lessons','本章九讲')+link('wrong','错题本'))+`<div class="turnpage"><a href="#${k===1?'ch'+n+'/studio':lessonRoute(n,k-1)}">← ${k===1?'本章导读':'上一讲'}</a><a href="#${next?next.route:'ch'+n+'/lab'}">${next?'下一讲 · '+next.title:'做本章综合实验'} →</a></div>`);
 return top+film+walk+deeper+lab+quiz+footer
}
function vBar(){
 let f=lessons.get(route);
 if(!f)return;
 for(let s of $$('[data-v-score]'))s.textContent='已答对 '+vDid(f)+' / 5'+(vLearned(f)?'　✓ 本讲已完成':vDid(f)===5?'　再去实验中改变一次条件':'');
}
function vNav(){
 const f=lessons.get(route);if(!f)return;
 const a=$('#rail a[href="#ch'+f.n+'"]');if(!a)return;
 a.classList.add('sel');
 a.insertAdjacentHTML('afterend','<div class="v-ch-tree">'+lessonsOf(f.n).map(x=>`<a class="${x===f?'v-current':''}" href="#${x.route}">${two(x.k)}　${x.title}</a>`).join('')+'</div>');
 $('#rail').scrollTop=Math.max(0,a.offsetTop-72)
}
function vFind(){
 return [['journey','一笔午餐订单的旅程','零基础 交互精读 15 章 135 讲'],['library','配套视频与资料','哈喽鹏程 课程 视频 分集'],...chapters.map(n=>['ch'+n+'/studio',voyageArc[n-1][0],short[n]+' '+voyageArc[n-1][1]]),...[...lessons.values()].flatMap(f=>[[f.route,'精读 '+f.n+'-'+two(f.k)+'　'+f.title,[f.intro,...f.say,...f.stages.flat()].join(' ')],[f.route+'/try',f.title+' · 参数实验',f.result+' '+f.hint],...f.items.map(q=>[f.route+'/q'+q.id,f.title+' · 练习 '+q.i,q.q])])]
}
function vPractice(){
 const done=lessonBank.filter(solved).length;
 return headline('交互精读　 /　 练习','分讲题库','每讲三道辨析、两道计算，每章 45 题。切换常规题库时，这 675 道练习的记录会保留。')+row(link('journey','回到全程地图')+link('wrong','错题本')+vPrintBtn(0))+`<p>总计答对 ${done} / 675</p>`+chapters.map(n=>section('q'+n,short[n],'<div class="v-lessons">'+lessonsOf(n).map(f=>`<a class="v-line" href="#${f.route}/quiz"><span class="v-n">${two(f.k)}</span><span>${f.title}</span><small>${vDid(f)} / 5</small></a>`).join('')+'</div>')).join('')
}
let vStop=()=>{};
function vMount(){
 $$('[data-vexport]').forEach(b=>b.onclick=()=>vDownload(+b.dataset.vexport));
 const f=lessons.get(route);
 if(f){vAnimate(f);vExperiment(f);vNav();vBar();if(S.backTo!==f.route){S.backTo=f.route;save()}}
 if(current&&$('#vScene')){
  vMountStudio(current);vLens($('#vScene'),'订单实验',$('.v-project .v-topline'))
 }
 if(f)vLens($('#vFilm'),'六步图解',$('.v-film .v-topline'));
}


// Only the independently written lessons are serialized. Device data, grades,
// names and drafts are deliberately absent, including when a local kit is active.
function vHandout(number=0){
 const nums=number?[number]:chapters,lines=[];
 const add=(...s)=>lines.push(...s);
 const url='https://sangelege.github.io/big-data-review/';
 const md=s=>String(s).replace(/</g,'&lt;').replace(/>/g,'&gt;');
 const head=number?'第 '+two(number)+' 章　'+short[number]:'135 讲精读与自测';
 add('# 图解大数据 · '+head,'','[交互精读]('+url+'#journey) · [老师划的重点]('+url+'#focus) · [配套视频与资料]('+url+'#library)','',
 '12 点 04 分，一笔 15 元的订单 o38 从食堂南窗出发。每章先读动手目标，再跟着九讲推演。每讲有五道练习，解析统一放在该讲题目后。题目为独立编写的练习，课件标记用于安排复习顺序。','');
 add('## 目录','');
 for(let n of nums)add('- [第 '+two(n)+' 章　'+short[n]+'](#chapter-'+two(n)+')'+(FocusChapters[n]?'　★ '+FocusChapters[n].badge:''));
 add('');
 for(let n of nums){
  const g=FocusChapters[n],[title,intro]=voyageArc[n-1],s=voyageSources[n];
  add('<a id="chapter-'+two(n)+'"></a>','','## 第 '+two(n)+' 章　'+short[n],'','**'+title+'**　'+intro,'','[动手目标]('+url+'#ch'+n+'/studio)　'+md(vQuests[n][0]),'','> 提示　'+md(vQuests[n][1]),'');
  if(g)add('> ★ '+g.src+'　'+g.note,'>','> 练到能做什么　'+g.goal,'');
  for(let f of lessonsOf(n)){
   const fo=focusSection(n,f.part),id=two(n)+'-'+two(f.k);
   add('### '+id+'　'+f.title,'',md(f.intro),'','[播放图解]('+url+'#'+f.route+'/play) · [参数实验]('+url+'#'+f.route+'/try) · [随堂练习]('+url+'#'+f.route+'/quiz)','');
   if(fo)add('> ★ [重点专题　'+fo.title+']('+url+'#'+fo.route+')　课件 '+fo.ref+'，第 '+fo.pages+' 页。','');
   add('#### 六步图解','');
   for(let [k,[label]] of f.stages.entries())add((k+1)+'. **'+md(label)+'**　'+md(f.say[k]));
   add('','#### 想清楚三个问题','');
   for(let [k,[ask,answer,,why]] of f.questions.entries())add(md(f.stages[k*2][1]),'','**'+md(ask)+'**','','> '+md(answer)+'。'+md(why),'');
   add('#### 例题','',md(vExample(f,...f.base))+'。'+md(f.result)+'？','',md(f.hint),'','> '+md(vEquation(f,...f.base)),'','#### 随堂练习','');
   for(let q of f.items){
    add('**第 '+q.i+' 题**　'+md(q.q),'');
    for(let [j,a] of q.a.entries())add('- '+'ABCD'[j]+'. '+md(a));
    add('')
   }
   add('<details>','<summary>展开本讲五题的答案与解析</summary>','');
   for(let q of f.items)add('**'+q.i+'．'+q.key+'**　'+md(q.why),'');
   add('</details>','','---','')
  }
  add('### 第 '+two(n)+' 章 · 视频与延伸阅读','',s.note,'');
  for(let [bv,p,t,label] of s.videos)add('- [哈喽鹏程 · '+label+'（P'+p+' '+vToText(t)+'）](https://www.bilibili.com/video/'+bv+'/?p='+p+'&t='+t+')');
  for(let [label,href] of s.docs)add('- ['+label+']('+href+')');
  add('')
 }
 return lines.join('\n')
}
function vDownload(n){
 const el=document.createElement('a'),href=URL.createObjectURL(new Blob([vHandout(n)],{type:'text/markdown;charset=utf-8'}));
 el.href=href;el.download='图解大数据-'+(n?'第'+two(n)+'章-'+short[n]:'135讲精读与自测')+'.md';el.click();setTimeout(()=>URL.revokeObjectURL(href),3000)
}
const vPrintBtn=n=>`<button type="button" data-vexport="${n}" class="v-export">${n?'保存本章讲义':'保存 135 讲与 675 题'} · Markdown</button>`;
