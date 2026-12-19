/* Interactive examples for Chapter 5 */

void function () {
 const by=id=>document.getElementById(id)
 const box=(root,s)=>root.querySelector('[data-ns-'+s+']')
 const lab=by('ns-session')
 let east,west,own,maxSeen,events
 function syncView(msg){
  const name=v=>v===1?'南门 v1':'北门 v2'
  box(lab,'map').innerHTML=Book.table([['东厅','西厅','会话已读最高版'],[name(east),name(west),maxSeen||'未读']])
  box(lab,'msg').textContent=msg
  box(lab,'trace').textContent='本次会话　'+(events.length?events.slice(-8).join(' → '):'还没有读写')
  lab.querySelector('[data-ns-action="write"]').disabled=east===2
  lab.querySelector('[data-ns-action="sync"]').disabled=west===east
 }
 function act(key){
  if(key==='reset'||key==='new'){
   own=maxSeen=0;events=[]
   if(key==='reset')east=west=1
   syncView(key==='reset'?'先在东厅改成北门，再试读两边。':'换了使用者。副本内容不变，新会话从未读写。')
  }else if(key==='write'){
   east=own=2;events.push('我写 2');syncView('东厅确认修改，西厅还停在南门。')
  }else if(key==='sync'){
   west=east;syncView('两台机器都保存了版本 2。再读一次试试。')
  }else{
   const v=key==='east'?east:west
   events.push((key==='east'?'东':'西')+'读 '+v)
   const trouble=[]
   if(v<own)trouble.push('没读到自己写入的版本')
   if(v<maxSeen)trouble.push('发生版本倒退')
   maxSeen=Math.max(v,maxSeen)
   syncView(trouble.length?trouble.join('，')+'。':v<east?'这次读到旧值。本会话还没见过更新的值，也没有自己的新写入。':'这次读到当前最新版。')
  }
 }
 lab.querySelectorAll('[data-ns-action]').forEach(b=>b.onclick=()=>act(b.dataset.nsAction))
 act('reset')
 const q=by('ns-quorum'),[n,w,r]=q.querySelectorAll('select'),all='ABCDEF'
 let down=new Set(),pick=0
 function limits(a,b){
  for(const [k,x] of [[w,a],[r,b]]){
   k.replaceChildren()
   for(let i=1;i<=+n.value;i++)k.add(new Option(i,i))
   k.value=Math.min(x,+n.value)
  }
  down.clear();pick=0
  const buttons=box(q,'machines')
  buttons.replaceChildren()
  for(const c of all.slice(0,+n.value)){
   const btn=document.createElement('button')
   btn.type='button';btn.textContent=c
   btn.onclick=()=>{if(down.has(c))down.delete(c);else down.add(c);pick=0;render()}
   buttons.append(btn)
  }
  render()
 }
 function render(){
  const N=+n.value,W=+w.value,R=+r.value,letters=[...all.slice(0,N)],written=letters.slice(0,W)
  const up=letters.filter(x=>!down.has(x)),sets=[]
  for(let mask=0;mask<(1<<up.length);mask++){
   const ids=up.filter((v,i)=>mask&(1<<i))
   if(ids.length===R)sets.push({ids,hit:ids.filter(x=>written.includes(x))})
  }
  sets.sort((a,b)=>a.hit.length-b.hit.length)
  const now=sets[pick%sets.length]
  box(q,'sets').innerHTML=Book.table([['副本','已写入','这次读'],...letters.map(c=>[c,written.includes(c)?'新':'旧',down.has(c)?'离线':now?.ids.includes(c)?'参与':'—'])])
  box(q,'machines').querySelectorAll('button').forEach(b=>{
   const off=down.has(b.textContent)
   b.setAttribute('aria-pressed',String(off))
   b.setAttribute('aria-label',b.textContent+(off?' 离线，点击恢复':' 在线，点击下线'))
  })
  box(q,'next').disabled=sets.length<2
  box(q,'worst').disabled=!sets.length
  box(q,'cross').textContent=!now?'只剩 '+up.length+' 台，无法完成本次读。':'读 '+now.ids.join('、')+'。'+(now.hit.length?'交集为 '+now.hit.join('、')+'，可选出新值。':'与写入者没有交集，读到旧值。')
  const min=Math.max(0,W+R-N)
  box(q,'summary').textContent='全体在线时最少相交 '+min+' 台。现在有 '+up.length+' 台可达，'+(sets.length?'可选 '+sets.length+' 组，最少相交 '+sets[0].hit.length+' 台。':'凑不出读集合。')+'下一次写'+(up.length>=W?'仍能':'无法')+'凑齐 '+W+' 份确认。'
 }
 n.onchange=()=>limits(+w.value,+r.value)
 w.onchange=r.onchange=()=>{pick=0;render()}
 box(q,'next').onclick=()=>{pick++;render()}
 box(q,'worst').onclick=()=>{pick=0;render()}
 box(q,'restart').onclick=()=>{n.value=5;limits(3,2)}
 limits(3,2)
 const race=by('ns-race'),both=race.querySelectorAll('[data-ns-order]')
 let rev,holder,success
 function seatView(text){
  box(race,'seat').innerHTML=Book.table([['版本','记录持有人','曾获成功答复'],[rev,holder||'空',success.join('、')||'无']])
  box(race,'result').textContent=text
 }
 function restart(){
  rev=1;holder='';success=[]
  both.forEach(b=>b.disabled=false)
  seatView('两个窗口都看到版本 1。任选一方先确认。')
 }
 both.forEach(btn=>btn.onclick=()=>{
  btn.disabled=true
  if(box(race,'condition').checked&&(holder||rev!==1)){seatView('匹配 0 条，先前的持有人仍在。');return}
  holder=btn.dataset.nsOrder;success.push(holder);rev++
  seatView(success.length===1?holder+' 占座成功。另一个窗口仍拿着版本 1。':'两次都返回成功，第一笔却已被覆盖。')
 })
 box(race,'condition').onchange=box(race,'refresh').onclick=restart
 box(race,'query').onclick=()=>seatView(holder?'数据库当前只保存 '+holder+'。'+(success.length>1?'第一位顾客拿到的成功答复无法兑现。':''):'当前还没有持有人。')
 restart()
 Book.play('ns-proof',[false,true].map(taken=>({name:taken?'东厅已订票':'东厅无人订票',steps:[
  ['线路正常','两边先对齐一次记录，起点都是空。',['空','已同步','两边相同']],
  ['两厅失联','两台机器仍能服务本地请求，相互之间没有消息能通过。',['空','无新消息','网络分区']],
  [taken?'东厅确认预订':'东厅保持原状',taken?'东厅已向顾客确认成功，西厅收不到这条消息。':'没有人修改座位，西厅同样收不到消息。',[taken?'已订':'空','无新消息','网络分区']],
  ['西厅该回答什么',taken?'依据东厅已完成的操作，正确答案为已订。西厅的本地记录仍是空。':'没有后来写入，正确答案为空。请换一段历史，比较西厅可见的线索。',[taken?'已订':'空','无新消息',taken?'正确答案　已订':'正确答案　空']]
 ]})),([e,msg,line],i)=>'<div class="ns-halves"><div><b>东厅</b><span>'+e+'</span><small>实际记录</small></div><div><b>西厅</b><span>空</span><small>'+msg+'</small></div></div><div class="ns-line">'+line+'</div>')
}();
