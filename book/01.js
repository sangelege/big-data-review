/* Interactive examples for Chapter 1 */

(()=>{
const q=id=>document.getElementById(id);
const events=[1,2,4,4,6,8,8],ids=[1,2,3,3,4,5,5];
function chairs(occupied,hot){
 return '<div class="seatOne">'+Array.from({length:12},(_,i)=>{
 let n=i+1,a=occupied.includes(n),c=n===hot?'#a15120':a?'#08685c':'#7b938e';
 return `<svg viewBox="0 0 64 65" role="img" aria-label="${n}号${a?'占用':'空闲'}"><g stroke="${c}" stroke-width="1.65" fill="${a?'#d5eae4':'#fcfcfa'}"><rect x="10" y="12" width="44" height="40" rx="9"/><rect x="6" y="30" width="7" height="21" rx="3"/><rect x="51" y="30" width="7" height="21" rx="3"/><rect x="14" y="5" width="36" height="11" rx="4"/><path d="M16 53v5m32 -5v5"/></g><text x="32" y="41" fill="${c}" font-size="19" text-anchor="middle" font-weight="600">${n}</text></svg>`}).join('')+'</div>'
}
let stages=dedupe=>[["开门","所有位置都空着。坐下的人会在图里变成深色座位。",0],...events.map((n,i)=>{
 let seen=events.indexOf(n)<i,left=12-new Set(events.slice(0,i+1)).size;
 return [seen?'收到了同一个 e'+ids[i]:'第 '+n+' 号有人坐下',seen?('现场没有多一个人。'+(dedupe?'登记册已经见过这个事件号，屏幕不再扣减。':'屏幕又扣掉一个座位。看一看现在差了几个。')):('消息 e'+ids[i]+' 到达，现场还剩 '+left+' 个空位。'+(i===4?'检查上次的差距有没有自动消失。':'')),i+1]})];
Book.play('seatFilm',[{name:'每行都减一',steps:stages(false)},{name:'按事件号去重',steps:stages(true)}],(n,i,d)=>{
 let a=events.slice(0,n),left=12-new Set(a).size,cnt=d?left:12-n;
 return chairs(a,a.at(-1))+'<div class="seatSum"><span>现场空位　<b>'+left+'</b></span><span>门口屏幕　<b style="color:'+(left===cnt?'#08685c':'#9a4d22')+'">'+cnt+'</b></span></div><div class="seatLog">'+ids.map((x,j)=>'<i class="'+(j<n&&ids.indexOf(x)<j?'repeat':'')+'">'+(j<n?'e'+x:'··')+'</i>').join('')+'</div>'
});
const bar=(left,right,pct,color)=>`<div class="rateBar"><p><span>${left}</span><b>${right}</b></p><div><i style="width:${pct}%;background:${color}"></i></div></div>`;
let lag=0,min=0;
const ins=['nSeat','gapSeat','workSeat'].map(q);
function pace(tick){
 let [n,g,w]=ins.map(el=>+el.value),a=n/g,m=Math.max(a,w),diff=a-w;
 ins.forEach((el,i)=>el.nextElementSibling.textContent=[n+' 把',g+' 秒',w+' 条/秒'][i]);
 if(tick){lag=Math.max(0,lag+diff*60);if(lag<.00001)lag=0;min++}
 q('ratePic').innerHTML=bar('每秒到达',a.toFixed(1)+' 条',100*a/m,'#2d6098')+bar('每秒可处理',w+' 条',100*w/m,'#0b7164');
 q('rateAnswer').textContent='第 '+min+' 分钟，排队约 '+Math.round(lag).toLocaleString('zh-CN')+' 条。按当前速度一天新增 '+(a*86400/1e7).toFixed(2)+' GB。'+(lag&&diff<0?'按这个速度约需 '+Math.ceil(lag/-diff-.000001)+' 秒消化积压。':lag&&diff===0?'积压不会缩短。':diff>0?'队伍还会增长。':'')
}
ins.forEach(el=>el.oninput=()=>pace(false));q('rateRun').onclick=()=>pace(true);
q('rateHome').onclick=()=>{ins.forEach(el=>el.value=el.defaultValue);lag=min=0;pace(false)};pace(false);
Book.play('lateFilm',[{name:'按收到的先后覆盖',steps:[['两次动作','4 号 08:02 坐下，08:07 离开。先在纸上写下最后状态。',0],['e2 先来','这张表原来没有 4 号的一行，先把“空”写进表。',1],['e1 后来','直接用后来的记录覆盖，4 号又显示占用。两条都到了，结果却错了。',2]]},{name:'先比较观测时间',steps:[['发生时间不变','还是同一把椅子、两条消息。这次给状态表留一列观测时间。',0],['登记 08:07','收到 e2，同时记下 08:07 和空闲。',1],['拒绝旧状态覆盖','08:02 早于 08:07，保留原有的“空”。旧事件仍可写入历史。',2]]}],(n,i,j)=>'<div class="oneTime"><b class="'+(n===2?'hot':'')+'">08:02<br>e1　坐下</b>→<b class="'+(n===1?'hot':'')+'">08:07<br>e2　离开</b></div>'+Book.table([['已到达','登记时刻','4 号状态'],[n===0?'无':n===1?'e2':'e2 → e1',n===0?'—':n===2&&!j?'08:02':'08:07',n===0?'未知':n===2&&!j?'占用':'空闲']]));
let equal=false;
function mix(){
 let v=+q('crowd').value; q('crowd').nextElementSibling.textContent=v+'%';q('mixSlide').hidden=!equal;
 let a=equal?80-.6*v:74,b=equal?90-.6*v:36;
 q('mixLines').innerHTML=bar('旧指引',+a.toFixed(1)+'%',a,'#345d90')+bar('新指引',+b.toFixed(1)+'%',b,'#08685c');
 q('mixEnd').textContent=equal?'使用相同的时段构成，新指引高 10 个百分点。':'原有人群中，新指引的总体成功率低了 38 个百分点。';
 q('asIs').setAttribute('aria-pressed',!equal);q('asEqual').setAttribute('aria-pressed',equal)
}
q('asEqual').onclick=()=>{equal=true;mix()};q('asIs').onclick=()=>{equal=false;q('crowd').value=50;mix()};q('crowd').oninput=mix;mix();
const box=q('assignSix');let late=false;
box.innerHTML=Array.from({length:6},(_,i)=>`<label>${i+1} 号<select><option>待判</option><option>占用</option><option>空闲</option><option>未知</option></select></label>`).join('');
let pick=[...box.querySelectorAll('select')];
function clean(){q('auditWhy').textContent='';pick.forEach(e=>e.classList.remove('bad'))}
box.onchange=clean;
q('auditCheck').onclick=()=>{
 let target=[1,2,1,3,2,late?1:3],how=['最近是 a。','同一条 b 重发。','检查 c 和 d 的观测时间。','距今 60 秒，已经超时。','刚好 30 秒算不算超过？',late?'刚收到了 6 号的新记录。':'没有收到记录。'];
 let first=-1;pick.forEach((e,i)=>{let miss=e.selectedIndex!==target[i];e.classList.toggle('bad',miss);if(miss&&first<0)first=i});
 q('auditWhy').textContent=first>=0?'再看 '+(first+1)+' 号。'+how[first]:'可以发布。已确认空闲 2 个，另有 '+(late?1:2)+' 个状态未知。实际空位可能有 2 至 '+(late?3:4)+' 个。'
};
q('lateSix').onclick=()=>{clean();late=true;q('lateSix').disabled=true;q('extraSix').textContent='补报 g　6 号　09:59:58　占用。只更新受影响的位置。'};
q('auditReset').onclick=()=>{clean();late=false;q('lateSix').disabled=false;q('extraSix').textContent='';pick.forEach(e=>e.selectedIndex=0)}
})();
