/* Interactive examples for Chapter 10 */

(function(){
const $=id=>document.getElementById(id)
const proc=[
 ['描述计算','Driver 持有指向 busy 的依赖关系。这里只写下计算规则。',['Driver · filter 与按站聚合','等待任务','等待任务']],
 ['要求站数','调用 count 后，调度器发现三个上游分区、两个结果分区。',['Driver · 准备上游三项任务','领取 P0','领取 P1']],
 ['先做两份','假定两个进程各空出一个执行位置。P0 两笔都有效，P1 过滤掉负数。',['还剩 P2 待处理','P0 保留 8、6','P1 保留 4']],
 ['腾出一处','乙先完成，就可以接着处理 P2。甲乙各自备好输出片段。',['上游三份准备就绪','P0 的输出','P1、P2 的输出']],
 ['读取交换结果','假定甲计算 Q0，乙计算 Q1。需要的片段从相应执行端取得。',['按键聚合，再筛选','Q0 · 站 2 共 18','Q1 · 站 1 共 12，站 3 共 7']],
 ['各送回一个数','甲保留 2 号，乙保留 1 号。Driver 把两份个数相加。',['Driver · 1 + 1 = 2 个站','甲回传 1','乙回传 1']]
]
Book.play('sparkengine',[{name:'两处执行位置',steps:proc}],s=>'<p class="skdriver"><strong>'+s[0]+'</strong></p><div class="skengine"><div><b>Executor 甲</b>'+s[1]+'</div><div><b>Executor 乙</b>'+s[2]+'</div></div>')
const trace=[
 ['从输入开始','每份恰好两条记录。P1 的负时长需要过滤。',0],
 ['按份处理','三份输入各自执行过滤。P0 的两条记录都留下。',1],
 ['跟住 P0','P0 的站点 2 去 Q0，站点 1 去 Q1。这个分区要为两个下游准备片段。',2],
 ['看完整去向','P1 只发一笔，P2 发两笔。虚线是要经过 Shuffle 的阶段边界。',3],
 ['在下游汇总','Q0 得到 2 号站的 18。Q1 有 1 号站的 12 和 3 号站的 7。',4],
 ['继续过滤和计数','Q0 留下 18，Q1 留下 12，两个结果任务各贡献一个站。',5]
]
const back=[
 ['从 count 开始','最终两个分区，各要一项任务。',5],
 ['往回找到聚合','筛选可以直接跟在本分区的汇总后面。',4],
 ['在交换处停下','下游依赖上游准备的片段，在此划界。',3],
 ['把前面的操作接起来','P0、P1、P2 各自在分区内读、筛、准备片段。',1],
 ['数两组工作','一共三项上游工作、两项结果工作。按正向箭头复核数据去处。',3]
]
Book.play('sparkcut',[{name:'沿记录往下看',steps:trace},{name:'从答案往回切',steps:back}],s=>{
 const ink='#202e32',green='#08685c',gray='#8b9a97'
 const line=(x,y,u,v,c)=>'<path d="M'+x+' '+y+' L'+u+' '+v+'" stroke="'+c+'" stroke-width="1.7" fill="none"/>'
 const text=(x,y,t,c)=>'<text x="'+x+'" y="'+y+'" fill="'+c+'" text-anchor="middle" font-size="12">'+t+'</text>'
 let r='<svg class="skview" viewBox="0 0 300 217" role="img" aria-label="三个原始分区经过过滤向两个汇总分区分发记录">'
 const x=[49,150,251],q=[79,221]
 for(let i=0;i<3;i++){
  r+=text(x[i],15,'P'+i,s<=2?green:ink)+text(x[i],32,['1→8　2→6','1→−2　1→4','2→12　3→7'][i],ink)
  r+=line(x[i],38,x[i],49,s===1?green:gray)
  r+=text(x[i],63,s===0?'待筛选':['保留两笔','保留 4','保留两笔'][i],s===1?green:ink)
 }
 if(s>=2){
  for(const [a,b] of [[0,0],[0,1],[1,1],[2,0],[2,1]]){
    if(s===2&&a!==0)continue
    r+=line(x[a],71,q[b]+(a-1)*14,130,a===0?green:'#5074a5')
    const d=q[b]+(a-1)*14
    r+='<path d="M'+(d-3)+' 128 l3 6 3 -6" fill="'+(a===0?green:'#5074a5')+'"/>'
  }
  r+='<path d="M8 99 H292" stroke="#a44f2f" stroke-dasharray="4 4"/>'
 }else r+=text(150,103,'准备按站号分区',gray)
 for(let j=0;j<2;j++){
  r+=text(q[j],150,'Q'+j,s>=4?green:ink)
  r+=text(q[j],170,s<4?'等待上游':j?'1→12　3→7':'2→18',ink)
  r+=line(q[j],177,q[j],186,s===5?green:gray)
  r+=text(q[j],203,s===5?'符合 1 站':'检查总量 ≥ 10',s===5?green:gray)
 }
 return r+'</svg><p class="sklegend">数字对读作“站号 → 分钟数”</p>'
})
const picks=Array.from($('sparksplit').querySelectorAll('.skbranch button,.skjoin button'))
const need=[true,false,true,false,false],flags=picks.map(()=>false)
function show(msg){
 picks.forEach((b,i)=>b.setAttribute('aria-pressed',flags[i]))
 $('skverdict').textContent=msg
}
picks.forEach((b,i)=>b.onclick=()=>{flags[i]=!flags[i];show('已标出 '+flags.filter(Boolean).length+' 条边。再点同一条可取消。')})
$('skjudge').onclick=()=>{
 const i=flags.findIndex((x,i)=>x!==need[i])
 if(i!==-1)return show(['东区同站明细可能分散在三份输入里，要不要重新会合？','给东区记录补一个标签，需要向其他分区索取数据吗？','西区同站记录也可能分散，请找它们的会合处。','加西区标签后仍可直接传给后一步。','普通拼接保留各自分区的记录。这一步有没有要求相同站号合到一处？'][i])
 if(+$('sktotal').value!==9)return show('边界全对。最后阶段要覆盖 union 的全部四份。把两支上游的输入份数和它相加。')
 show('正确。上游各为 3 项和 2 项，结果阶段 4 项。三阶段共 9 项，最终有 5 行。')
}
$('skclear').onclick=()=>{flags.fill(false);$('sktotal').value='';show('重新找一遍每一步从哪些分区取数。')}
show('选中需要重新组织数据的边。')
const boxes=Array.from($('skrestore').querySelectorAll('input'))
function loss(){
 const miss=boxes.map(b=>!b.checked)
 const which=ids=>ids.filter(i=>miss[i])
 const q=which([0,1]),p=which([2,3,4])
 const note=$('skreason')
 if(!q.length){note.textContent='两份汇总都在。直接运行两项结果任务，得到 2 个站。这次无需读取上游材料。';return}
 const label=q.map(j=>'Q'+j).join('、')
 if(!p.length){note.textContent=label+' 需要重建，上游片段都在。两项结果任务就够，得到 2 个站。';return}
 const src=p.map(j=>'P'+(j-2)).join('、')
 if(miss[5]){note.textContent='重建 '+label+' 要补 '+src+' 的输出。原始数据也无法重读，现有证据不足以保证恢复。请恢复可靠来源或对应中间材料。';return}
 note.textContent='先重新处理 '+src+'，再重建 '+label+'。需要 '+p.length+' 项上游任务和 2 项结果任务，共 '+(p.length+2)+' 项。结果仍是 2 个站。'
}
function clear(){ $('skreason').textContent='条件已改变。先预测是否要重新读取原始数据。' }
$('skrestore').onchange=clear
$('skask').onclick=loss
$('skloss').onclick=()=>{boxes.forEach((b,i)=>b.checked=i!==1&&i!==3);clear()}
$('skback').onclick=()=>{boxes.forEach(b=>b.checked=true);clear()}
clear()
})();
