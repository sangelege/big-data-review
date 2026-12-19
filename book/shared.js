/* The text and diagrams live in the chapter. Only transport controls are shared. */
'use strict';
window.Book=(()=>{
 const escape=v=>String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
 const table=rows=>'<div class="tablebox"><table class="simple">'+rows.map((r,i)=>{let tag=i?'td':'th';return (i===0?'<thead>':i===1?'<tbody>':'')+'<tr>'+r.map(v=>'<'+tag+'>'+escape(v)+'</'+tag+'>').join('')+'</tr>'+(i===0?'</thead>':i===rows.length-1?'</tbody>':'')}).join('')+'</table></div>';
 const tracks=[];
 function play(id,branches,draw){
  const f=document.getElementById(id); if(!f)throw Error('Missing diagram '+id);
  const shell=document.createElement('div');
  shell.className='stepper';
  shell.innerHTML=(branches.length>1?'<div class="choicebar interactive">'+branches.map((b,i)=>'<button type="button" data-branch="'+i+'">'+escape(b.name)+'</button>').join('')+'</div>':'')+
  '<div class="sketch"></div><div class="scriptline" aria-live="polite"></div><div class="controls interactive"><button type="button" class="prev">上一步</button><button type="button" class="next">下一步</button><button type="button" class="play quiet">播放</button><select aria-label="播放速度"><option value="6500">慢速</option><option value="4100" selected>常速</option><option value="2250">快速</option></select><button type="button" class="zero quiet">重置</button></div>';
  f.insertBefore(shell,f.querySelector(':scope > figcaption')||null);
  const $=q=>shell.querySelector(q),panel=$('.sketch'),prev=$('.prev'),next=$('.next'),toggle=$('.play'),speed=$('select'),modes=Array.from(shell.querySelectorAll('[data-branch]'));
  let branch=0,n=0,timer;
  function paint(){
   let {steps}=branches[branch],step=steps[n];panel.innerHTML=draw(step[2],n,branch);
   $('.scriptline').innerHTML='<div><b>'+escape(step[0])+'</b><span>'+(n+1)+' / '+steps.length+'</span></div><p>'+escape(step[1])+'</p>';
   modes.forEach((b,j)=>b.setAttribute('aria-pressed',j===branch));
   prev.disabled=n===0;next.textContent=n===steps.length-1?'重看':'下一步';
  }
  function stop(){clearInterval(timer);timer=null;toggle.textContent='播放'}
  function advance(){let count=branches[branch].steps.length;n=(n+1)%count;paint();if(n===count-1)stop()}
  function run(){tracks.forEach(t=>t.stop());if(n===branches[branch].steps.length-1){n=0;paint()}timer=setInterval(advance,+speed.value);toggle.textContent='暂停'}
  modes.forEach((b,j)=>b.onclick=()=>{stop();branch=j;n=0;paint()});
  prev.onclick=()=>{stop();n=Math.max(0,n-1);paint()};
  next.onclick=()=>{stop();advance()};
  $('.zero').onclick=()=>{stop();n=0;paint()};
  toggle.onclick=()=>timer?stop():run();speed.onchange=()=>{if(timer)run()};
  const snapshot=document.createElement('div');snapshot.className='printcase steps-print';
  snapshot.innerHTML=branches.map(b=>'<b>'+escape(b.name)+'</b><ol>'+b.steps.map(a=>'<li><strong>'+escape(a[0])+'</strong>　'+escape(a[1])+'</li>').join('')+'</ol>').join('');
  shell.append(snapshot);
  paint();tracks.push({paint,stop});
  if('IntersectionObserver' in window)new IntersectionObserver(entries=>{if(!entries[0].isIntersecting)stop()}).observe(shell)
 }
 let prevWidth=innerWidth;
 window.addEventListener('resize',()=>{if(innerWidth!==prevWidth){tracks.forEach(t=>t.paint());prevWidth=innerWidth}});
 document.addEventListener('visibilitychange',()=>{if(document.hidden)tracks.forEach(t=>t.stop())});
 window.addEventListener('beforeprint',()=>tracks.forEach(t=>t.stop()));
 return {escape,table,play}
})();
(()=>{
const q=s=>document.querySelector(s),all=s=>[...document.querySelectorAll(s)];
const doc=document.documentElement,chapter=Number(document.body.dataset.chapter||0);
const get=k=>{try{return localStorage.getItem('illustrated.v2.'+k)}catch{return null}};
const set=(k,v)=>{try{localStorage.setItem('illustrated.v2.'+k,v)}catch{}};
const link=(n,id='')=>(chapter?'':'book/')+String(n).padStart(2,'0')+'.html'+(id?'#'+id:'');
const modal=q('#atlas'),search=q('#findWord'),results=q('#results'),menu=q('#allchapters');
function list(){
 let val=search.value.trim().toLowerCase();menu.hidden=!!val;results.hidden=!val;
 if(!val){results.replaceChildren();return}
 const terms=val.split(/\s+/),matches=[];
 for(const [n,name,id,label,b] of window.readIndex){
  let text=(name+' '+label+' '+b).toLowerCase();
  if(terms.every(s=>text.includes(s))){
    const p=b.toLowerCase().indexOf(terms[0]),k=Math.max(0,p-26);
    const desc=(k?'…':'')+b.slice(k,k+105)+(b.length>k+105?'…':'');
    matches.push({n,name,id,label,desc,rank:label.toLowerCase().includes(terms[0])?2:name.toLowerCase().includes(terms[0])?1:0})
  }
 }
 matches.sort((a,b)=>b.rank-a.rank);results.innerHTML='<p class="tally">'+(matches.length?'找到 '+matches.length+' 个小节':'没有匹配的小节，试试“分区”或“副本”。')+'</p>'+matches.map(r=>'<a href="'+link(r.n,r.id)+'"><span>第 '+r.n+' 章　'+Book.escape(r.name)+'</span><b>'+Book.escape(r.label)+'</b><small>'+Book.escape(r.desc)+'</small></a>').join('');
}
function show(focus){
 search.value='';list();modal.showModal();if(focus)search.focus();else q('#closeAtlas').focus();modal.scrollTop=0
}
q('#allBooks').onclick=()=>show(false);q('#searchBooks').onclick=()=>show(true);q('#closeAtlas').onclick=()=>modal.close();search.oninput=list;
modal.addEventListener('click',e=>{if(e.target===modal||e.target.closest('a'))modal.close()});
document.addEventListener('keydown',e=>{if((e.metaKey||e.ctrlKey)&&e.key.toLowerCase()==='k'){e.preventDefault();if(!modal.open)show(true);else search.focus()}});
if(!chapter){
 const last=get('last')||'',row=window.readIndex.find(r=>r[0]+':'+r[2]===last);
 if(row){q('#resume').hidden=false;q('#resume').href=link(row[0],row[2]);q('#resume').textContent='继续读　第 '+row[0]+' 章 · '+row[3]+' →'}
 return
}
const contents=q('#contents'),toc=q('#tocBtn'),links=all('#contents a[href^="#"]'),sections=links.map(a=>document.getElementById(a.hash.slice(1)));
function toggleNav(val){
 contents.classList.toggle('shown',val);toc.setAttribute('aria-expanded',String(val));toc.textContent=val?'收起':'目录'
}
toc.onclick=()=>toggleNav(!contents.classList.contains('shown'));
document.addEventListener('click',e=>{if(!toc.contains(e.target)&&(!contents.contains(e.target)||e.target.closest('a')))toggleNav(false)});
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&contents.classList.contains('shown')){toggleNav(false);toc.focus()}});
let cur=-1,scheduled=false;
function scrollNav(){
 scheduled=false;let i=sections.reduce((a,s,j)=>s&&s.getBoundingClientRect().top<=118?j:a,0);
 if(window.scrollY+innerHeight>doc.scrollHeight-8)i=sections.length-1;
 if(i===cur)return;cur=i;
 links.forEach((a,j)=>j===i?a.setAttribute('aria-current','location'):a.removeAttribute('aria-current'));
 if(innerWidth>945){
  let el=links[i];
  if(el.offsetTop<contents.scrollTop)contents.scrollTop=el.offsetTop;
  if(el.offsetTop+el.offsetHeight>contents.clientHeight+contents.scrollTop)contents.scrollTop=el.offsetTop+el.offsetHeight-contents.clientHeight;
 }
 if(!matchMedia('print').matches)set('last',chapter+':'+sections[Math.max(1,i)].id)
}
function update(){if(!scheduled){scheduled=true;requestAnimationFrame(scrollNav)}}
window.addEventListener('scroll',update,{passive:true});window.addEventListener('resize',update);addEventListener('load',update);
const typebtn=q('#type');
function size(on){document.body.classList.toggle('big',on);typebtn.setAttribute('aria-pressed',String(on))}
size(get('large')==='1');
typebtn.onclick=()=>{
 let anchor=document.elementFromPoint(innerWidth/2,140)?.closest('p,li,figure,h1,h2,h3,section')||sections[cur]||sections[0],top=anchor.getBoundingClientRect().top;
 let on=!document.body.classList.contains('big');size(on);set('large',on?'1':'0');
 window.scrollBy(0,anchor.getBoundingClientRect().top-top)
};
q('#print').onclick=()=>window.print();
let closed=null;
addEventListener('beforeprint',()=>{if(!closed)closed=all('main details:not([open])');closed.forEach(el=>el.open=true)});
addEventListener('afterprint',()=>{if(closed)closed.forEach(el=>el.open=false);closed=null});
})();

/* Optional local scratch paper. No records leave the browser. */
(()=>{
 const $=s=>document.querySelector(s),ch=+document.body.dataset.chapter;
 const bank=window.exerciseIndex,problems=Array.from(document.querySelectorAll('main .problem'));
 const key=id=>'illustrated.exercise.2.'+id;
 const local={};
 const read=id=>{
  if(local[id])return local[id];
  try{let row=JSON.parse(localStorage.getItem(key(id)));if(row&&typeof row.text==='string'&&['','review','done'].includes(row.state))return row}catch{}
  return {text:'',state:''}
 };
 const link=row=>(ch?'':'book/')+row[1]+'.html#'+row[0];
 const bar=document.createElement('div');bar.className='workpad interactive';
 if(ch){
  if(!problems.length)return;
  problems[0].before(bar)
 }else $('#extras h2').after(bar);
 bar.innerHTML='<div class="paperbar">'+(ch?'<button id="paperToggle" aria-pressed="false">打开答题纸</button>':'')+'<button id="paperReview" aria-expanded="false">待重做</button><button class="quiet" id="paperSave">导出笔记 ↓</button></div><p class="paperHint"></p><div class="pending" hidden></div>';
 const tips=$('.paperHint'),list=$('.pending'),toggle=$('#paperToggle'),review=$('#paperReview');
 function count(){
  let marked=bank.filter(r=>read(r[0]).state==='review');review.textContent='待重做　'+marked.length;
  list.replaceChildren();
  if(!marked.length)list.textContent='目前没有标为待重做的题目。打开章节的答题纸，核对推导后可以标记。';
  for(const row of marked){
   let a=document.createElement('a');a.href=link(row);a.textContent='第 '+Number(row[1])+' 章　'+row[2];list.append(a)
  }
  const notes=bank.filter(r=>read(r[0]).text.trim()||read(r[0]).state);
  $('#paperSave').disabled=!notes.length;
  if(!notes.length&&!ch)tips.textContent='进入任意章末的“独立练习”，可在答题纸上写下推导、标记待重做。';
  else if(!ch)tips.textContent='本机有 '+notes.length+' 道题的笔记或自评。浏览器数据清除后可能丢失，记得导出。'
 }
 function save(id,record){
  local[id]=record;
  try{localStorage.setItem(key(id),JSON.stringify(record));tips.textContent='当前记录保存在这个浏览器中。可用“导出笔记”另存为 Markdown。'}catch{tips.textContent='浏览器不支持本机保存。当前页面的作答请在离开前导出。'}
  count()
 }
 review.onclick=()=>{list.hidden=!list.hidden;review.setAttribute('aria-expanded',!list.hidden);count()};
 $('#paperSave').onclick=()=>{
  let lines=['# 图解大数据 · 我的解题记录',''];
  for(let [id,num,title] of bank){
   let r=read(id);if(!r.text.trim()&&!r.state)continue;
   lines.push('## 第 '+Number(num)+' 章　'+title,'',r.state==='done'?'已掌握':r.state==='review'?'待重做':'尚未自评','','[返回原题](https://sangelege.github.io/big-data-review/book/'+num+'.html#'+id+')','',...r.text.split('\n').map(t=>'> '+t),'')
  }
  let a=document.createElement('a');let url=URL.createObjectURL(new Blob([lines.join('\n')],{type:'text/markdown;charset=utf-8'}));
  a.href=url;a.download='图解大数据-我的解题记录.md';document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),2000)
 };
 count();window.addEventListener('pageshow',count);
 if(!ch)return;
 const forms=[];
 for(let el of problems){
  let id=el.id,r=read(id),solution=el.querySelector('details');if(!solution)continue;
  let form=document.createElement('div');form.className='draft interactive';form.hidden=true;
  form.innerHTML='<textarea rows="4" maxlength="9000" placeholder="先写条件和推导，再对照下方解析。"></textarea>';
  let input=form.querySelector('textarea');input.setAttribute('aria-label','作答　'+el.querySelector('h3').textContent);
  input.value=r.text;input.oninput=()=>{r.text=input.value;save(id,r)};
  let grade=document.createElement('div');grade.className='grade interactive';grade.hidden=true;
  grade.innerHTML='<span>核对后自评</span><button>待重做</button><button>已掌握</button>';
  const buttons=[...grade.querySelectorAll('button')];
  function update(){buttons.forEach((b,j)=>b.setAttribute('aria-pressed',r.state===(j?'done':'review')))}
  buttons.forEach((b,j)=>b.onclick=()=>{let v=j?'done':'review';r.state=r.state===v?'':v;update();save(id,r)});
  update();solution.before(form);solution.append(grade);forms.push(form,grade)
 }
 function show(value){
  toggle.setAttribute('aria-pressed',value);toggle.textContent=value?'收起答题纸':'打开答题纸';
  forms.forEach(el=>el.hidden=!value);
  tips.textContent=value?'推导和自评只保存在当前浏览器。展开答案后，可在末尾标记待重做。':''
 }
 toggle.onclick=()=>show(toggle.getAttribute('aria-pressed')!=='true');
 const hash=()=>{if(problems.some(p=>p.id===location.hash.slice(1)))show(true)};
 hash();window.addEventListener('hashchange',hash);
})();
