/* Interactive examples for Chapter 11 */

(()=>{
const el=id=>document.getElementById(id);
const seed=()=>[[120,80],[120,80],[120,80]];
let history=seed();
const cap=el('cap11');
function qdraw(){
 let left=0,served=0;
 const values=history.map(([n,c])=>{served=Math.min(left+n,c);return left+=n-served});
 const peak=Math.max(160,...values.slice(-8));
 el('qplot11').innerHTML='<div class="scols">'+values.slice(-8).map((v,i)=>'<span>'+v+'<i style="height:'+Math.round(v*105/peak)+'px"></i>'+ (i+1+Math.max(0,values.length-8))+'秒</span>').join('')+'</div>';
 const h=history[history.length-1];
 el('qout11').textContent=(h?'第 '+history.length+' 秒到达 '+h[0]+'，完成 '+served+'，还等 '+left+' 条。':'起点，暂无积压。')+(left>0?(cap.value>50?'若接下来每秒到 50 条，按新能力还需 '+Math.ceil(left/(cap.value-50))+' 秒。':'若每秒继续到 50 条，按新能力消不完。'):'');
 el('cv11').textContent=cap.value;
 document.querySelector('#sq11 [data-sq="-1"]').disabled=!history.length;
}
cap.oninput=qdraw;
el('sq11').querySelectorAll('[data-sq]').forEach(b=>b.onclick=()=>{let n=+b.dataset.sq;if(n===-1)history.pop();else if(n===-2){history=seed();cap.value=80}else history.push([n,+cap.value]);qdraw()});
qdraw();
const events=['东','东','西','东'];
const steps=split=>[
 ['准备两份计数任务','假设这一分钟东站有三条，西站有一条。每份任务维护自己的纸。',0],
 ['第一条去甲','检查通过，甲在东站这一栏记下第一笔。',1],
 ['第二条也属于东站',split?'这次轮到乙。乙的纸原来是空的，东站从 0 加到 1。':'检查任务可以换，计数路由仍按站和分钟，甲给东站补上第二笔。',2],
 ['西站进一人',split?'这次轮到甲。甲用另一个格子保存西站的计数。':'本例把西站的键分给乙。乙给西站记 1。',3],
 ['东站再进一人',split?'乙把东站从 1 改到 2。如果直接覆盖屏幕，甲的那一笔没被算进去。':'东站的三条都落在甲。甲现在能直接交出东站的总数 3。',4],
 ['核对两张纸',split?'甲的东站 1 加上乙的东站 2 才是 3。轮流分发还得另做一次合并。':'一把键有一份负责的计数。若有多个键去同一任务，必须分格保存。',5]
];
Book.play('route11',[{name:'按站与分钟',steps:steps(false)},{name:'交替分发',steps:steps(true)}],(n,index,j)=>{
 const arr=[[0,0],[0,0]],route=j?[0,1,0,1]:[0,0,1,0];
 events.slice(0,n).forEach((s,k)=>arr[route[k]][+(s==='西')]++);
 const i=n-1;
 return '<div class="rlane">'+events.map((s,k)=>k===i?'<strong>'+s+(k+1)+'</strong>':s+(k+1)).join('　')+'</div><div class="rlane">'+(n>0&&n<=4?'入口 → 检查 '+(i%2+1)+' → 计数'+['甲','乙'][route[i]]:'入口 → 检查 → 计数')+'</div><div class="rnotes">'+arr.map((v,k)=>'<div class="'+(route[i]===k?'here':'')+'"><b>计数'+['甲','乙'][k]+'</b><small>东站　'+v[0]+' 人次</small><small>西站　'+v[1]+' 人次</small></div>').join('')+'</div>'
});
let unique=false,count,stored,committed,tries;
function render(msg){
 el('lab11').innerHTML=Book.table([['可恢复的记录','当前值'],['东站人次',String(count)],['e43 提交尝试',String(tries)],['分区 0 下次从',committed?'22':'21'],['本次处理',committed?'完成':stored?'等待确认':'待写 e43']]);
 el('log11').textContent=msg;
 el('ledger11').querySelectorAll('[data-pay]').forEach(b=>b.setAttribute('aria-pressed',String((b.dataset.pay==='key')===unique)));
 el('ledger11').querySelector('[data-do=save]').disabled=stored||committed;
 el('ledger11').querySelector('[data-do=ack]').disabled=!stored||committed;
}
function reset(){count=2;tries=0;stored=committed=false;render('e43 在位置 21，先提交这次放行。')}
el('ledger11').querySelectorAll('[data-pay]').forEach(b=>b.onclick=()=>{unique=b.dataset.pay==='key';reset()});
el('ledger11').querySelectorAll('[data-do]').forEach(b=>b.onclick=()=>{
 switch(b.dataset.do){
 case 'reset':reset();break;
 case 'save':stored=true;tries++;if(!unique||tries===1)count++;render(unique&&tries>1?'已存在 e43，保留原行。':'数据库已提交，入口仍等确认。');break;
 case 'fail':stored=false;render(committed?'已保存位置 22，e43 不会再次被取出。':'从位置 21 重新取出 e43，已提交的数据仍在。');break;
 case 'ack':committed=true;render(count===3?'确认完成，三次开门共记三次。':'确认完成。多计 '+(count-3)+' 次，切换按编号记账试试。');break;
 }
});
reset();
})();
