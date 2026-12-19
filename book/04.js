/* Interactive examples for Chapter 4 */

void function () {
 const el=id=>document.getElementById(id)
 const history=el('hb-history'),upper=el('hb-end'),limit=el('hb-n')
 let late=false
 function showVersions(){
  const records=late?[[2000,214],[1500,216],[1000,218]]:[[2000,214],[1000,218]]
  const chosen=[]
  const rows=records.map(([time,val])=>{
   const reason=time>=+upper.value?'超过或等于上界':chosen.length>=+limit.value?'数量已满':'返回'
   if(reason==='返回')chosen.push((val/10).toFixed(1))
   return [time,val,reason]
  })
  el('hb-cap').textContent=upper.value
  const insert=history.querySelector('[data-hb-late]')
  insert.textContent=late?'撤回补送':'补送 1500'
  insert.setAttribute('aria-pressed',String(late))
  history.querySelector('[data-hb-history]').innerHTML=Book.table([['时间戳','值','筛选结果'],...rows])
  history.querySelector('[data-hb-note]').textContent='[0, '+upper.value+') 内'+(chosen.length?'依次读到 '+chosen.join('、')+' ℃。':'没有可用的版本。')
 }
 history.querySelector('[data-hb-late]').onclick=()=>{late=!late;showVersions()}
 history.querySelector('[data-hb-stop]').onclick=()=>{upper.value=2000;showVersions()}
 history.querySelector('[data-hb-reset]').onclick=()=>{upper.value=2001;late=false;limit.value=3;showVersions()}
 upper.oninput=limit.onchange=showVersions
 showVersions()
 const load=el('hb-load'),burst=el('hb-burst'),buttons=[...load.querySelectorAll('[data-hb-layout]')]
 let layout=0
 function showLoad(){
  const extra=+burst.value,n=12+extra
  const counts=[[0,0,n],[4,4+extra,4],[n/3,n/3,n/3]][layout]
  el('hb-extra').textContent=extra
  buttons.forEach((btn,i)=>btn.setAttribute('aria-pressed',String(i===layout)))
  load.querySelector('[data-hb-bars]').innerHTML=counts.map((v,i)=>'<div class="hb-bar">'+'甲乙丙'[i]+'<span><i style="width:'+v*100/n+'%"></i></span><b>'+v+'</b></div>').join('')
  load.querySelector('[data-hb-explain]').textContent=['三段按时刻切开，全部采样都在最后一段。示例键为 0800#S07#14。','甲收 S01～S04，乙收 S05～S08，丙收 S09～S12。示例键为 S07#0800#14。','左起先看前缀 0、1、2，分别送甲、乙、丙。示例键为 2#S07#0800#14。'][layout]
  load.querySelector('[data-hb-total]').textContent='本轮 '+n+' 条，最忙的一台接收 '+Math.max(...counts)+' 条，约占 '+Math.round(Math.max(...counts)*100/n)+'%。'
 }
 buttons.forEach((btn,i)=>btn.onclick=()=>{layout=i;showLoad()})
 burst.oninput=showLoad
 load.querySelector('[data-hb-home]').onclick=()=>{layout=0;burst.value=0;showLoad()}
 showLoad()
 const crash=el('hb-crash'),part=s=>crash.querySelector('[data-hb-'+s+']')
 let pending=false,stored=false,on=true
 function showCrash(note){
  part('parts').innerHTML=Book.table([['观察位置','当前内容'],['存储文件中的最新版',stored?'214':'218'],['恢复所需的日志',pending?'改为 214':'无'],['内存中未刷写的值',on?(pending?'214':'空'):'已清空'],['此刻查询',on?((pending||stored)?'214':'218'):'服务离线']])
  part('write').disabled=!on||pending||stored
  part('flush').disabled=!on||!pending
  part('off').disabled=!on
  part('restore').disabled=on
  part('repair').textContent=note
 }
 part('write').onclick=()=>{pending=true;showCrash('收到成功确认。文件还是旧版，新值已可读。')}
 part('flush').onclick=()=>{pending=false;stored=true;showCrash('存储文件已包含 214。恢复时无需重放本次修改。')}
 part('off').onclick=()=>{on=false;showCrash('内存已清空。请从存储文件和日志预测重启后会读到什么。')}
 part('restore').onclick=()=>{on=true;showCrash(pending?'从日志恢复 214。还未刷写，再次掉电仍需这条日志。':'无需重放，直接读到文件中的 '+(stored?'214。':'218。'))}
 part('clear').onclick=()=>{on=true;stored=pending=false;showCrash('初始读数为 218。可以在写入前或写入后模拟故障。')}
 part('clear').onclick()
 Book.play('hb-route',[
  {name:'首次查询',steps:[
   ['先查本机','S07#0800 还没有缓存的区间位置。',['缓存为空','待查','待查','检查行键']],
   ['找目录的入口','客户端从 ZooKeeper 得知由哪台服务节点提供系统表。',['缓存为空','已定位','待查','询问 ZooKeeper']],
   ['问系统表','系统表返回 [S05,S10) 和当前服务者乙，客户端保存这项对应关系。',['R2 在乙','已定位','乙','查询 hbase:meta']],
   ['发出 Get','直接向乙请求这一行的 m:t，普通读取返回最新值 214。',['R2 在乙','已定位','乙','向乙取回 214']]
  ]},
  {name:'区间已迁移',steps:[
   ['看见旧地址','客户端只知道原来 R2 在乙，实际已迁到丙。',['R2 在乙','可复用','丙','缓存命中']],
   ['请求未命中','乙明确表示不再服务 R2，客户端使对应的旧缓存失效。',['旧记录失效','可复用','丙','乙已不负责']],
   ['刷新位置','系统表的入口还有效，直接问新的 R2 位置，得知是丙。',['R2 在丙','可复用','丙','重查 hbase:meta']],
   ['重试同一个键','丙按同一行键和列返回 214。位置改变没有改动温度。',['R2 在丙','可复用','丙','向丙取回 214']]
  ]}
 ],([cache,meta,real,act],i,b)=>{
  const cls=idx=>idx?' class="hb-focus"':''
  return '<div class="hb-route"><div><b>客户端　S07#0800</b>本地记录　'+cache+'</div><div'+cls(i===2||(!b&&i===1))+'><b>系统表入口</b>'+meta+'</div><div'+cls(i===3||(b&&i===1))+'><b>R2 实际位置</b>'+real+'</div><div>本步　'+act+'</div></div>'
 })
}();
