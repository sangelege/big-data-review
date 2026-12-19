/* Interactive examples for Chapter 13 */

(function(){
const $=id=>document.getElementById(id)
const ids=Array.from('ABCDE')
const edges=[['A','B',8],['A','C',2],['A','D',11],['B','D',2],['C','B',1],['C','D',6],['D','E',1]]
function simulate(blocked){
 const dist={A:Infinity,B:Infinity,C:Infinity,D:Infinity,E:Infinity},steps=[],sent=[]
 let mail=[['','A',0]],n=0
 while(mail.length){
  const later=[],change=[]
  for(let v of ids){
   let best=Math.min(...mail.filter(m=>m[1]===v).map(m=>m[2]))
   if(best>=dist[v])continue
   dist[v]=best;change.push(v)
   for(const [from,to,w] of edges){
    if(from!==v||blocked&&from+to==='CB')continue
    later.push([from,to,best+w]);sent.push(from+to)
   }
  }
  const msg=change.map(k=>k+' 更新为 '+dist[k]).join('，')
  const out=later.map(a=>a[0]+'→'+a[1]+' 送 '+a[2]).join('，')
  steps.push(['超步 '+n,msg+'。'+(later.length?'送出 '+later.length+' 条候选，下一轮才会使用。':'没有待处理的消息，全部顶点都已停下。'),{dist:{...dist},change,later,out,blocked}])
  mail=later;n++
 }
 return {steps,sent}
}
const full=simulate(false)
const xy={A:[29,120],B:[126,34],C:[126,206],D:[218,120],E:[305,120]}
const labels=[[66,63],[65,179],[78,110],[185,63],[112,157],[185,180],[261,110]]
Book.play('gpath',[{name:'完整线路',steps:full.steps},{name:'断开 C 到 B',steps:simulate(true).steps}],s=>{
 let r='<svg viewBox="0 0 334 241" class="gchart" role="img" aria-label="线路和当前距离 '+ids.map(k=>k+' '+s.dist[k]).join(' ')+'">'
 edges.forEach(([a,b,w],i)=>{
  if(s.blocked&&a+b==='CB')return
  const [x,y]=xy[a],[u,v]=xy[b],[tx,ty]=labels[i]
  const d=Math.hypot(u-x,v-y),dx=(u-x)/d,dy=(v-y)/d
  const m=u-25*dx,n=v-25*dy
  const strong=s.later.some(p=>p[0]===a&&p[1]===b)
  const c=strong?'#08685c':'#9baaa4'
  r+='<path stroke="'+c+'" stroke-width="'+(strong?3:1.4)+'" d="M'+x+' '+y+' L'+m+' '+n+'"/><path fill="'+c+'" d="M'+m+' '+n+' l'+(-10*dx-4*dy)+' '+(-10*dy+4*dx)+' l'+(8*dy)+' '+(-8*dx)+' Z"/>'
  r+='<text x="'+tx+'" y="'+ty+'" text-anchor="middle" fill="#202e32" font-size="15">'+w+'</text>'
 })
 ids.forEach(k=>{
  const [x,y]=xy[k],on=s.change.includes(k)
  r+='<circle cx="'+x+'" cy="'+y+'" r="23" fill="'+(on?'#08685c':'#f5f8f7')+'" stroke="#08685c"/><text x="'+x+'" y="'+(y-3)+'" fill="'+(on?'white':'#202e32')+'" text-anchor="middle" font-size="15">'+k+'<tspan x="'+x+'" dy="17">'+(isFinite(s.dist[k])?s.dist[k]:'∞')+'</tspan></text>'
 })
 return r+'</svg><p class="gpackets">'+(s.out||'无新候选，当前距离已稳定')+'</p>'
})
let left='ACD',pick='',past=[]
function crossing(){
 return full.sent.filter(k=>left.includes(k[0])!==left.includes(k[1]))
}
function seats(note){
 for(const [id,side] of [['gleft',true],['gright',false]]){
  const box=$(id);box.replaceChildren()
  for(const k of ids.filter(i=>left.includes(i)===side)){
   const b=document.createElement('button')
   b.type='button';b.textContent=k;b.setAttribute('aria-pressed',pick===k)
   b.onclick=()=>{
    if(pick===k){pick='';seats('已取消。');return}
    if(!pick||side===left.includes(pick)){pick=k;seats('已选 '+k+'，再选另一边的一点。');return}
    past.push(left)
    left=left.replace(side?k:pick,side?pick:k)
    pick='';seats('交换完成。比较跨界消息发生了怎样的变化。')
   }
   box.appendChild(b)
  }
 }
 const cross=crossing()
 $('gcross').textContent='跨界 '+cross.length+' / 10 条。'+Array.from(new Set(cross)).map(k=>k[0]+'→'+k[1]+' × '+cross.filter(x=>x===k).length).join('，')
 $('gtip').textContent=note;$('grevert').disabled=!past.length
}
$('gtest').onclick=()=>seats(crossing().length===4?'达到最小值 4。还有一种不同的三点组合也能做到。':'还能减少。D 到 E 会发送三次，B 到 D 两次。试着改变这几条边是否跨界。')
$('grevert').onclick=()=>{if(past.length){left=past.pop();pick='';seats('已撤回一次交换。')}}
$('ghome').onclick=()=>{left='ACD';past=[];pick='';seats('先把两边各选一点。')}
$('ghome').onclick()
let chosen=-1
const boxButtons=Array.from($('grestore').querySelectorAll('[data-box]'))
function boxPick(k){
 chosen=k;boxButtons.forEach((b,i)=>b.setAttribute('aria-pressed',i===k))
 $('gstate').textContent='已恢复 D 8、E 12。'+(k===-1?'还需要哪一份待处理消息？':'试着推到结束，检查两个终点。')
}
boxButtons.forEach((b,i)=>b.onclick=()=>boxPick(i))
$('gresume').onclick=()=>{
 if(chosen<0)return boxPick(-1)
 $('gstate').textContent=[
 '立刻停下，D 8、E 12。漏掉发往 D 的 5 与发往 E 的 9，误把没有待处理消息当成了正常结束。',
 '第 3 步 D 降至 5、E 降至 9。D 发出 6，第 4 步 E 降至 6。与连续执行的结果一致。',
 '得到 D 8、E 6。只有 D 能发给 E，当前 8 + 1 无法解释 6。把后一个超步的收件箱提前配给旧状态了。'][chosen]
}
$('gclean').onclick=()=>boxPick(-1)
boxPick(-1)
const pairs=Array.from($('gmatch').querySelectorAll('[data-pair]'))
const selected=new Set()
function match(note){
 pairs.forEach(b=>b.setAttribute('aria-pressed',selected.has(b.dataset.pair)))
 $('gmreply').textContent=note||(!selected.size?'当前还没有安排。':selected.size===2?'已安排两项，达到最大匹配。':selected.has('LX')?'已有一项，无法直接添加。能否调换 L 的人选？':'已有一项，仍可再加一项。')
}
pairs.forEach(b=>b.onclick=()=>{
 const key=b.dataset.pair
 if(selected.has(key))selected.delete(key)
 else{
  for(const old of selected){
   if(old[0]===key[0])return match('任务 '+key[0]+' 已分配，先撤回相应的边。')
   if(old[1]===key[1])return match('维修员 '+key[1]+' 已有任务，先撤回原安排。')
  }
  selected.add(key)
 }
 match()
})
$('gmclear').onclick=()=>{selected.clear();match()}
match()
const rank0=()=>[1/3,1/3,1/3]
let history=[rank0()]
function score(){
 const t=history.length-1,last=history[t],d=+$('gd').value/100
 $('gdamp').textContent=d.toFixed(2)
 $('gshare').disabled=!$('gdangle').checked
 $('gscores').innerHTML=last.map((x,i)=>'<div class="gscore">'+ids[i]+'<span><i style="width:'+Math.min(x*100,100)+'%"></i></span><b>'+x.toFixed(4)+'</b></div>').join('')
 const total=last.reduce((a,b)=>a+b,0)
 const delta=t?last.reduce((v,x,i)=>v+Math.abs(x-history[t-1][i]),0):0
 $('gcheck').textContent='第 '+t+' 轮，总和 '+total.toFixed(4)+'。'+(t?'变化绝对值之和 '+delta.toFixed(5)+'。':'改变参数会从等分重新开始。')+(total<.99999?'有分数丢失。检查没有出链的页面。':'')
 $('gprev').disabled=t===0
}
function fresh(){history=[rank0()];score()}
$('gd').oninput=fresh
$('gdangle').onchange=fresh
$('gshare').onchange=fresh
$('gnext').onclick=()=>{
 const [a,b,c]=history[history.length-1],d=+$('gd').value/100
 const sink=$('gdangle').checked
 const bonus=sink&&$('gshare').checked?c/3:0
 history.push([sink?0:c,a/2,a/2+b].map(x=>(1-d)/3+d*(x+bonus)))
 score()
}
$('gprev').onclick=()=>{if(history.length>1)history.pop();score()}
$('gdefault').onclick=()=>{$('gd').value=80;$('gdangle').checked=false;$('gshare').checked=true;fresh()}
score()
})();
