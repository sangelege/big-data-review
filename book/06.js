/* Interactive examples for Chapter 6 */

void function(){
 const el=id=>document.getElementById(id)
 const size=el('cloud-size'),m=el('cs-month'),d=el('cs-disk')
 const val=s=>size.querySelector('[data-cs-'+s+']')
 function calc(){
  const grow=2*+m.value,used=28+grow,disk=+d.value,free=disk-used
  const need=5*Math.ceil(used/4)
  const parts=size.querySelectorAll('.cs-ruler i')
  parts[0].style.width=28/disk*100+'%'
  parts[1].style.width=Math.min(disk-28,grow)/disk*100+'%'
  el('cs-m').textContent=m.value;el('cs-d').textContent=d.value
  val('growth').textContent='新增 '+grow
  val('free').textContent=free>=0?'剩余 '+free:'超出 '+(-free)
  val('msg').textContent='预计占 '+used+' GiB。'+(free<0?'磁盘装不下。':'空闲 '+(free/disk*100).toFixed(1)+'%，'+(free*5>=disk?'满足预留。':'预留不足。'))+'最小可选规格为 '+need+' GiB。'
  return need
 }
 val('plan').onclick=()=>{d.value=calc();calc()}
 val('home').onclick=()=>{m.value=6;d.value=50;calc()}
 m.oninput=d.oninput=calc;calc()
 const sim=el('cloud-move'),field=s=>sim.querySelector('[data-cm-'+s+']')
 const src=['已还','—','借出']
 const snap=[['借出','已还','—'],['借出','已还','借出'],['已还','已还','借出'],src]
 let at,lost,locked,verified,switched
 function render(msg){
  const cur=snap[at]||['—','—','—']
  field('table').innerHTML=Book.table([['单号','源库','目标库'],...src.map((s,i)=>[101+i,s,cur[i]])])
  field('state').textContent='源库 43 · '+(switched?'新库已接管':locked?'源库已停写':'源库可写')+'　目标'+(at<0?'未装入':'已到 '+(40+at))+(lost?' · 已断线':'')+(verified?' · 核对通过':'')
  field('note').textContent=msg
  sim.querySelectorAll('[data-cm-op]').forEach(b=>{
   const op=b.dataset.cmOp
   b.disabled=op!=='reset'&&(switched||(lost?op!=='resume':op==='resume'||op==='lose'&&at<0||op==='full'&&at>=0||op==='log'&&(at<0||at===3)||op==='stop'&&locked))
  })
 }
 function operate(op){
  if(op==='reset'){at=-1;lost=locked=verified=switched=false;return render('试着装入九点的快照，先别追增量。')}
  if(op==='full'){at=0;return render('两边各两行。可以逐单核对，或先试着切换。')}
  if(op==='log'){at++;return render(['','新增单 103。下一个应处理位置 42。','17 号相机已还，旧的测试单 102 仍在。','删除测试单 102，目标已应用到 43。'][at])}
  if(op==='lose'){lost=true;verified=false;return render('迁移连接中断，最近完整进度 '+(40+at)+' 已保存。')}
  if(op==='resume'){lost=false;return render(at<3?'从保存的进度恢复。下一笔应从 '+(41+at)+' 开始。':'位置 43 已应用，无需重复。')}
  if(op==='stop'){locked=true;return render('已等在途事务完成，最终位置锁定为 43。请追平后再核对。')}
  if(op==='check'){
   if(at<0)return render('请先装入快照。')
   const bad=src.map((s,i)=>s===snap[at][i]?null:101+i).filter(Boolean)
   if(bad.length)return render('有差异的单号为 '+bad.join('、')+'。还需继续追增量。')
   if(!locked)return render('这次内容相同。源库仍可写，先暂停新写入，再做最终核对。')
   verified=true;return render('双方都在 43，逐单一致，可以切换。')
  }
  if(!verified)return render('切换未执行。需要源库停写、目标追平并通过最后核对。')
  switched=true;render('新库成为唯一写入口。单 101 显示已还，测试单已删除，单 103 仍在借。')
 }
 sim.querySelectorAll('[data-cm-op]').forEach(b=>b.onclick=()=>operate(b.dataset.cmOp))
 operate('reset')
 Book.play('cloud-path',[
  {name:'查借用单',steps:[
   ['建立连接','应用连接平台的统一入口。LVS 从可用的代理中分配一个处理这条连接。',['应用','photo','LVS','统一入口','建立连接']],
   ['核实身份','代理按账号取得认证、配额和路由信息。这里假定账号有效，请求也未超限。',['Proxy','账号 photo','路由信息','M1、M2','查路由']],
   ['送到数据库','管理员要核对刚刚提交的归还，这条查询按约定访问主库。',['Proxy','查单 101','M1','执行查询','发送 SQL']],
   ['交还结果','主库查询借用单表，结果经代理返回给应用。',['M1','已还','应用','显示已还','经 Proxy 返回']]
  ]},
  {name:'申请备份',steps:[
   ['提交管理请求','控制台把实例标识和备份请求交给控制器，得到任务编号。',['Web 控制台','备份 M1','Controller','任务 57','提交任务']],
   ['分发工作','控制器核对 M1 所在主机，向目标执行程序投递任务。',['Controller','任务 57','RabbitMQ','待领取','放入队列']],
   ['主机执行','主机上的 Agent 接收任务，在目标实例执行备份并记录进度。',['Agent','领取 57','主机上的 M1','生成备份','发起备份']],
   ['检查结果','控制器接收完成状态并更新管理界面。还需另外验证能否恢复。',['Agent','任务 57 完成','Controller','更新状态','上报结果']]
  ]}
 ],([a,x,b,y,c])=>'<div class="cp-caption">'+c+'</div><div class="cp-track"><span><b>'+a+'</b><small>'+x+'</small></span><b>→</b><span class="cp-active"><b>'+b+'</b><small>'+y+'</small></span></div>')
}();
