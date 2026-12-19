/* Interactive examples for Chapter 7 */

(function(){
const $=id=>document.getElementById(id)
const pairs=a=>a.length?a.map(t=>t.join('')).join(' '):'空'
const sum=a=>a.reduce((x,v)=>x+v,0)
const ordered=a=>a.slice().sort((u,v)=>u[0]<v[0]?-1:u[0]>v[0]?1:0)
function add(a){
 const m=new Map()
 for(const [k,v] of a)m.set(k,(m.get(k)||0)+v)
 return ordered(Array.from(m))
}
function model(extra,combine,rule){
 const raw=['HSHHF'+'H'.repeat(extra),'SFFHF'].map(s=>Array.from(s,k=>[k,1]))
 const parts=[[],[]],send=raw.map(a=>combine?add(a):ordered(a))
 send.forEach((a,i)=>a.forEach(p=>parts[rule==='all'?0:rule==='source'?i:Number(p[0]!=='S')].push(p)))
 return {raw,send,parts,final:parts.map(add)}
}
function branch(c){
 return {name:c?'先做局部求和':'保留每一笔',steps:[
 ['领取输入','两个任务各领一份文件。换行只划分输入记录。',0],
 ['发出键值对','白班读两行，共发五笔，夜班也发五笔。',1],
 ['先定分区，再按键整理','每行先写去 0 号的 S，再列出去 1 号的 F 和 H。',2],
 [c?'每班各自求和':'跳过局部求和',c?'白班三笔 H 合成 H3，夜班三笔 F 合成 F3。送出的值相加仍是 10。':'本地先把有序片段归并。十笔都要传给下游。',3],
 ['下游取回自己的片段','看 1 号任务。它取来白班的一段，又取来夜班的一段。',4],
 ['归并并分组','把相同代号排到一起。不同班次的 H 到此才会合。',5],
 ['每组调用一次','各自把值相加。0 号得到一行，1 号得到两行。',6]
 ]}
}
Book.play('mrboard',[branch(false),branch(true)],(s,i,j)=>{
 const {raw,send,parts,final}=model(0,!!j,'code')
 const halves=(labels,data)=>'<div class="mr-halves">'+data.map((v,k)=>'<div><b>'+labels[k]+'</b>'+v+'</div>').join('')+'</div>'
 const from=s===0?['H S H\nH F','S F F\nH F']:s===1?raw.map(pairs):(s===2?raw:send).map(a=>'0 → '+pairs(a.filter(p=>p[0]==='S'))+'\n1 → '+pairs(ordered(a.filter(p=>p[0]!=='S'))))
 const to=s<4?['待取','待取']:s===4?parts.map(pairs):s===5?parts.map(a=>add(a).map(([k])=>k+' → ['+a.filter(p=>p[0]===k).map(p=>p[1]).join(', ')+']').join('\n')):final.map(pairs)
 return halves(['白班','夜班'],from)+'<p class="mr-bridge">'+(s<2?'按班次读取':s<4?'分区 0 收 S，分区 1 收 F 和 H':'↓ 从两处取回 '+parts.flat().length+' 笔 ↓')+'</p>'+halves(['0 号任务','1 号任务'],to)
})
function route(test){
 const rule=document.querySelector('#mrroutes input:checked').value
 const extra=+$('mrheat').value
 $('mrextra').textContent=extra
 const data=model(extra,$('mrcombine').checked,rule)
 $('mrrender').innerHTML=Book.table([['任务','收到笔数','写出的结果'],...data.parts.map((p,i)=>[i+' 号',String(p.length),pairs(data.final[i])])])
 const out=data.final.flat(),unique=new Set(out.map(t=>t[0])).size
 $('mrauditout').textContent=!test?'先检查 H 占几行，再看两项任务收到的笔数。':'总次数 '+sum(out.map(t=>t[1]))+'，'+(unique<out.length?'出现重复键。两个任务都写出了 H，请改变分区规则。':rule==='all'?'核对成功。1 号任务一直空闲，怎样让它分担一部分？':'三个代号各占一行，H 为 '+(4+extra)+'。再观察局部求和能节省多少笔。')
}
$('mrroutes').oninput=()=>route(false)
$('mraudit').onclick=()=>route(true)
$('mrreset').onclick=()=>{
 document.querySelector('#mrroutes input[value="source"]').checked=true
 $('mrcombine').checked=false
 $('mrheat').value=0
 route(false)
}
route(false)
const times=[2,4,6,20],buttons=Array.from($('mrseconds').children)
let at=[0,0,0,1]
function mean(){
 const sets=[0,1].map(k=>times.filter((t,i)=>at[i]===k))
 buttons.forEach((b,i)=>{b.textContent=(at[i]?'乙 ':'甲 ')+times[i]+' 秒'})
 $('mrmeanrows').innerHTML=Book.table([['任务','秒数合计','次数','平均'],...sets.map((a,j)=>[j?'乙':'甲',String(sum(a)),String(a.length),String(+(sum(a)/a.length).toFixed(2))])])
 const wrong=sum(sets.map(a=>sum(a)/a.length))/2
 $('mrmeanout').textContent='两批均值直接再平均得到 '+(+wrong.toFixed(2))+' 秒。按总量算始终为 32 ÷ 4 = 8 秒。'+(wrong===8?'这次碰巧一致，再改变分组。':'输入没变，直接平均却算偏了。')
}
buttons.forEach((b,i)=>b.onclick=()=>{
 if(at.filter(v=>v===at[i]).length===1){$('mrmeanout').textContent='每边至少留一次观测，才能算两个均值。请先从另一组移来一项。';return}
 at[i]=1-at[i];mean()
})
$('mrmeanreset').onclick=()=>{at=[0,0,0,1];mean()}
mean()
})();
