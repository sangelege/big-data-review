/* Interactive examples for Chapter 9 */

void function () {
 const el=id=>document.getElementById(id),f=s=>document.querySelector('[data-wh-'+s+']')
 const span=el('wh-span')
 function days(){
  let n=+span.value,k=f('prune').checked?n:30,bytes=f('col').checked?36:120
  el('wh-d').textContent=n
  f('files').innerHTML=Array.from({length:30},(_,i)=>'<span'+(i<k?' class="wh-on"':'')+'>'+(i+1)+'</span>').join('')
  f('cost').textContent='返回月初 '+n+' 天的统计，访问 '+k+' 个分区。'+k+' × '+bytes+' = '+(k*bytes)+' MiB。'
 }
 span.oninput=f('prune').onchange=f('col').onchange=days
 f('reset').onclick=()=>{span.value=1;f('prune').checked=true;f('col').checked=false;days()}
 days()
 const amounts=[60,18,30,20],books=['B1','B2','B1','B3'],keys=['101/1','101/2','102/1','104/1']
 function join(){
  const dict={B1:f('dup').checked?['文学','随笔']:['文学'],B2:['科技'],B3:f('miss').checked?[]:['艺术']}
  let count=0,total=0
  const rows=amounts.map((v,i)=>{
   let cats=dict[books[i]]
   if(!cats.length&&f('mode').value==='left')cats=['未分类']
   count+=cats.length;total+=v*cats.length
   return [keys[i],books[i],cats.join('、')||'丢失',v+' × '+cats.length]
  })
  f('detail').innerHTML=Book.table([['明细','书号','组合结果','金额 × 行数'],...rows])
  f('lines').textContent='组合后共 '+count+' 行，合计 '+total+' 元。'+(total===128?'与原金额相等。':(total>128?'多出 ':'少了 ')+Math.abs(total-128)+' 元。')
 }
 f('dup').onchange=f('miss').onchange=f('mode').onchange=join
 function setJoin(on){f('dup').checked=on;f('miss').checked=false;f('mode').value='inner';join()}
 f('clean').onclick=()=>setJoin(false);f('replay').onclick=()=>setJoin(true)
 join()
 let state,record=[]
 function update(message){
  f('dest').innerHTML=Book.table([['目标分区','明细数','总额'],...state.map(([n,v],i)=>['4 月 '+(i+1)+' 日',n,v+' 元'])])
  f('result').textContent=message
  document.querySelector('[data-wh-op="undo"]').disabled=!record.length
 }
 function write(op){
  if(op==='reset'){
   state=[[0,0],[2,45]];record=[];f('target').value=0;f('filter').checked=false
   return update('4 月 1 日待写入。4 月 2 日的旧数据为 2 行共 45 元。')
  }
  if(op==='undo'){state=record.pop();return update('已恢复上一步的分区内容。写入条件仍按当前选择。')}
  const target=+f('target').value,small=f('filter').checked
  const rows=small?2:4,amount=small?90:128
  const [n,v]=state[target]
  record.push(state.map(pair=>pair.slice()))
  state[target]=op==='append'?[n+rows,v+amount]:[rows,amount]
  const note=target?'写错日期。4 月 2 日混入别日数据或原记录被替换。':small?'本批只有 B1。不能据此替换全天的完整结果。':state[0][0]===4?'与原始的 4 行、128 元相符。':'明细过多，请检查是否重复装载。'
  update('本次输入 '+rows+' 行、'+amount+' 元。'+note)
 }
 document.querySelectorAll('[data-wh-op]').forEach(btn=>btn.onclick=()=>write(btn.dataset.whOp))
 write('reset')
 Book.play('wh-plan',[
  {name:'经典 MapReduce',steps:[
   ['分两段读取','第一段有两行，第二段有三行。先找出已经取消的一笔。',['甲读前两行','60，18','乙读后三行','30，50，20','源表共五行']],
   ['Map 筛选并取键','取消的 50 元在乙被滤掉。每份输出保留书号和金额。',['甲输出','B1 · 60，B2 · 18','乙输出','B1 · 30，B3 · 20','已付款四条']],
   ['Shuffle 按键重排','两条 B1 现在到达同一个任务。B2 与 B3 在右侧任务中分别成组。',['分组甲','B1 · [60, 30]','分组乙','B2 · [18]，B3 · [20]','同键归到同一处']],
   ['Reduce 分组相加','B1 的两笔合成 90。按三种书号输出，额外相加可以核对 128 元。',['结果甲','B1 · 90','结果乙','B2 · 18，B3 · 20','三组核对　90 + 18 + 20 = 128']]
  ]},
  {name:'Impala 并行查询',steps:[
   ['协调者拆解计划','协调者选定日期分区，把两个扫描范围分给执行节点。',['执行节点甲','扫描行 1、2','执行节点乙','扫描行 3～5','协调者分发计划片段']],
   ['局部筛选与聚合','每台只保留已付款的行，同一节点中相同的书号可以先汇总。',['甲的局部和','B1 · 60，B2 · 18','乙的局部和','B1 · 30，B3 · 20','局部结果还不能直接交回']],
   ['交换局部结果','这个计划按书号分发局部结果。两处 B1 的局部值汇合到左边继续计算。',['汇总片段甲','B1 · 60 + 30','汇总片段乙','B2 · 18，B3 · 20','节点间交换相同分组的数据']],
   ['协调者收集','合并后的三条结果交给发起查询的用户。没有 ORDER BY 时，输出顺序可以不同。',['完成片段甲','B1 · 90','完成片段乙','B2 · 18，B3 · 20','协调者 → 客户端　共三行']]
  ]}
 ],([a,x,b,y,n])=>'<div class="wh-parallel"><div><small>'+a+'</small>'+x+'</div><div><small>'+b+'</small>'+y+'</div><div>'+n+'</div></div>')
}();
