/* Interactive examples for Chapter 8 */

(function(){
const $=id=>document.getElementById(id)
const jns=Array.from($('yha').querySelectorAll('[data-jn]'))
let online=[true,true,true],safe=false,num=102,done=false
function paint(note){
 jns.forEach((b,i)=>{b.textContent='J'+(i+1)+(online[i]?' 在线':' 失联');b.setAttribute('aria-pressed',online[i]);b.disabled=done})
 $('yjstate').textContent='可联系 '+online.filter(Boolean).length+' / 3　旧主'+(safe?'已隔离':'状态待查')+'　'+(done?'新主':'待命')+'已应用到 '+num+'，目录中是 '+(num===102?'tmp':'final')+'。'
 $('yjnote').textContent=note
 $('yjtake').disabled=done
 $('yjfence').disabled=safe
 $('yjread').disabled=done
}
function reset(){
 online=[true,true,true];safe=false;num=102;done=false
 paint('点日志节点可以切换状态。先试着只保留一台在线。')
}
jns.forEach((b,i)=>b.onclick=()=>{online[i]=!online[i];paint('多数门槛为两台。失联只影响此刻的可达性，已保存的记录仍在。')})
$('yjfence').onclick=()=>{safe=true;paint('已确认旧主不会继续干扰服务。还要核对日志进度。')}
$('yjread').onclick=()=>{
 if(online.filter(Boolean).length<2)return paint('只有少数日志节点可联系，无法完成本次接管所需的多数恢复。恢复连接后重试。')
 if(!safe)return paint('待命节点平时可以跟读。此处演练接管恢复，先确认旧主已隔离。')
 num=103;paint('已经追到 103，改名可见。检查接管条件。')
}
$('yjtake').onclick=()=>{
 if(!safe)return paint('旧主只是失联，先确认它不会继续对外提供过期结果。')
 if(online.filter(Boolean).length<2)return paint('尚未取得多数。继续等待日志节点恢复。')
 if(num<103)return paint('目录仍是 tmp，已确认的改名还没应用。先恢复日志。')
 done=true;paint('新主开始服务。从逻辑入口复查，能看到 final。恢复原节点时还要使它以正确身份跟随。')
}
$('yjreset').onclick=reset
reset()
const moves=[
 ['提交报告程序','客户端把程序位置与首个容器的需求交给 RM。',['客户端 → RM','接受申请','尚未启动','空闲','空闲']],
 ['启动管理进程','RM 安排首个容器，由甲上的 NM 启动 AM。',['RM → 甲的 NM','安排首个容器','正在启动','运行 AM','空闲']],
 ['登记联系方式','AM 启动完成，向 RM 注册。',['AM → RM','记录应用','已注册','运行 AM','空闲']],
 ['申请任务资源','AM 描述两份资源需求，提出适合读取输入的节点。',['AM → RM','等待调度','申请两份','运行 AM','空闲']],
 ['取得分配','AM 拿到甲、乙各一份容器的使用授权。',['RM → AM','已分配','取得位置','AM 与一份分配','一份分配']],
 ['真正启动','AM 分别联系甲乙的 NM，启动具体的处理进程。',['AM → 两台 NM','跟踪节点','跟踪任务','AM 与任务一','任务二']],
 ['汇报和释放','任务完成后归还资源，AM 提交最终状态并注销。',['任务 → AM → RM','回收资源','完成并退出','空闲','空闲']]
]
const retry=moves.slice(0,6).concat([
 ['乙上的进程退出','节点仍然健康。AM 得知任务二尚未完成，申请一份替代资源。',['AM → RM','回收失败容器','申请重试','AM 与任务一','任务二退出']],
 ['换处重试','假定甲还有足够资源。RM 分给应用甲上的新容器，AM 联系甲的 NM。',['AM → 甲的 NM','重新分配','跟踪重试','AM 与两项任务','空闲']],moves[6]])
Book.play('yflow',[{name:'顺利完成',steps:moves},{name:'任务二失败',steps:retry}],a=>'<p class="ymail">'+a[0]+'</p><div class="ypath">'+['集群 RM','本应用 AM','工作节点甲','工作节点乙'].map((s,i)=>'<div><b>'+s+'</b><small>'+a[i+1]+'</small></div>').join('')+'</div>')
const tb=Array.from($('ytasks').children),work=tb.map(b=>b.textContent)
const need=[[3,1],[3,1],[8,3]]
let chosen=0,homes=[-1,-1,-1],stack=[]
function free(h){
 const a=h?[8,4]:[6,3]
 homes.forEach((n,j)=>{if(n===h){a[0]-=need[j][0];a[1]-=need[j][1]}})
 return a
}
function refresh(note){
 tb.forEach((b,i)=>{b.textContent=work[i]+(homes[i]<0?'':' · '+['甲','乙'][homes[i]]);b.setAttribute('aria-pressed',i===chosen)})
 $('yhosts').innerHTML=[0,1].map(h=>{
  const [m,v]=free(h)
  return '<div class="yhost"><b>'+['甲','乙'][h]+'</b>　余 '+m+' GiB，'+v+' vcore<span><i style="width:'+((8-m)/8*100)+'%"></i></span><span><i style="width:'+((4-v)/4*100)+'%"></i></span></div>'
 }).join('')
 $('yundo').disabled=!stack.length
 $('yreport').textContent='合计空闲 '+(free(0)[0]+free(1)[0])+' GiB。'+note
}
function place(h){
 if(homes[chosen]!==-1)return refresh('这项已经安排。可以撤销，或选择未安排的任务。')
 const a=free(h),q=need[chosen]
 if(a[0]<q[0]||a[1]<q[1])return refresh('这里放不下。'+work[chosen]+' 需要 '+q[0]+' GiB、'+q[1]+' vcore。先比较两台的余量。')
 stack.push(chosen);homes[chosen]=h
 const next=homes.indexOf(-1)
 if(next===-1)return refresh('三项都已安排。两台内存恰好用完，各剩 1 vcore。')
 chosen=next
 refresh('已放好。现在选中'+work[chosen]+'。')
}
tb.forEach((b,i)=>b.onclick=()=>{chosen=i;refresh(work[i]+' 要 '+need[i][0]+' GiB、'+need[i][1]+' vcore。')})
$('ytoA').onclick=()=>place(0)
$('ytoB').onclick=()=>place(1)
$('yundo').onclick=()=>{if(stack.length){chosen=stack.pop();homes[chosen]=-1;refresh('已撤回'+work[chosen]+'，可以换个位置。')}}
$('yreset').onclick=()=>{homes=[-1,-1,-1];chosen=0;stack=[];refresh('AM 已在甲上。试着先把短任务一放在乙。')}
$('yreset').onclick()
})();
