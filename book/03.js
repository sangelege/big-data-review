/* Interactive examples for Chapter 3 */


'use strict';
const $=(s,where=document)=>where.querySelector(s), $$=(s,where=document)=>[...where.querySelectorAll(s)];
const ink='#233439', muted='#55686a',green='#08685c', blue='#285c99',rust='#97491d', red='#a33f29',line='#aebfbc',paper='#fcfcfa';
const hues=[blue,green,rust],pales=['#e1ecfb','#d9efe8','#f8e6d3'];
const mobile=()=>window.innerWidth<570;
const svg=(w,h,txt,body)=>`<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}" role="img" aria-label="${txt}">${body}</svg>`;
const txt=(x,y,v,size=16,c=ink,weight=500,anchor='middle')=>`<text x="${x}" y="${y}" text-anchor="${anchor}" fill="${c}" font-size="${size}" font-weight="${weight}">${v}</text>`;
const rect=(x,y,w,h,fill,stroke='none',r=0,sw=1.35)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${fill}" stroke="${stroke}" stroke-width="${sw}"/>`;
const path=(d,c=ink,wd=1.6,dash='',fill='none')=>`<path fill="${fill}" d="${d}" stroke="${c}" stroke-width="${wd}" stroke-dasharray="${dash}" stroke-linecap="round" stroke-linejoin="round"/>`;
const dot=(x,y,r,c)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${c}"/>`;
function arrow(x,y,dx,dy,c,control=false,move=false,wd=2){
 let d=`M${x},${y}L${dx},${dy}`,angle=Math.atan2(dy-y,dx-x),pt=a=>`${dx-8*Math.cos(angle+a)},${dy-8*Math.sin(angle+a)}`;
 return path(d,c,wd,control?'5 5':'')+path(`M${pt(-.53)} L${dx} ${dy} L${pt(.53)}`,c,wd)+(move&&!matchMedia('(prefers-reduced-motion: reduce)').matches?`<circle r="4.3" fill="${c}"><animateMotion path="${d}" dur="1.2s" repeatCount="1" fill="freeze"/></circle>`:'')
}
function box(x,y,kind,c=ink){
 let s=kind==='pc'?rect(-23,-18,46,31,paper,c,3,1.8)+rect(-19,-14,38,23,'#e6f2ef')+path('M-23 13L-28 18H28L23 13M-7 14H7',c,1.8)+path('M-13 -7l5 4 -5 4M-4 2H6',c,1.7)
 :kind==='nn'?path('M-22 -15H-5L0 -10H23V17H-22Z',c,1.8,'','#f6ecdc')+path('M-21 -5H22M-14 2H11M-14 9H0',c,1.6)
 :[-12,1].map(v=>rect(-21,v,42,12,paper,c,2,1.65)+dot(-14,v+6,1.9,c)+path(`M-4 ${v+6}h18`,c,1.35)).join('')+path('M-21 -11L-15 -18H15L21 -11M-15 14v3M15 14v3',c);
 return `<g transform="translate(${x},${y})">${s}</g>`;
}
function cut(){
 let n=+$('#amount').value,small=mobile(),w=small?364:680,x0=small?14:26,uni=(w-x0*2)/3,y=37,h=small?50:59,end=x0+n/128*uni;
 let sizes=[0,1,2].map(i=>Math.min(128,Math.max(0,n-128*i))),first=0,parts=sizes.filter(Boolean),s='';
 $('#sz').textContent=n+' MiB';
 for(let i=0;i<3;i++){
  let x=x0+i*uni,mid=x+uni/2,val=sizes[i],l=val/128*uni,k=hues[i],color=val?k:'#8b999a',r=small?43:70,b=y+h+46;
  s+=rect(x+1.5,y,uni-3,h,'#f0f2ef','#d9dfdc',2);
  if(val){
   s+=rect(x+1.5,y,Math.max(2,l-3),h,pales[i],k,2,1.5);
   for(let j=7;j<l-6;j+=small?10:14)for(let py of [y+5,y+h-10])s+=rect(x+j,py,6,5,k,'none',1);
   if(l>52)s+=txt(x+l/2,y+h/2+6,'块 '+(i+1),small?15:17,k,700);
   let a=x+l/2;
   s+=path(`M${a} ${y+h+4} C${a} ${b-21} ${mid} ${b-27} ${mid} ${b-9}`,color,1.5,'4 4')+path(`M${mid-5} ${b-13}l5 6 5 -6`,color,1.5);
  }
  if((i===0&&n===0)||Math.abs(end-x)>26||n===128*i)s+=txt(x,y-12,128*i,15,muted)+path(`M${x} ${y-7}v6`,line,1.4);
  s+=path(`M${mid-r},${b+10}l10 -10h${2*r-20}l10 10`,color,1.65,'',val?pales[i]:'#eeeeea')+rect(mid-r,b+10,2*r,36,paper,color,4,1.7)+dot(mid-r+10,b+28,2.8,color)+txt(mid+3,b+34,String.fromCharCode(65+i),18,color,700);
  if(!small)s+=path(`M${mid+31} ${b+25}h25m-25 6h25`,color,1.6);
  s+=txt(mid,b+71,val?val+' MiB':'空闲',small?15:17,color,600)
 }
 if(n%128 && n>0)s+=txt(Math.min(w-18,end),y-12,n,15,hues[parts.length-1],700)+path(`M${end} ${y-7}v6`,hues[parts.length-1]);
 if(n===384)s+=txt(w-15,y-12,384,15,muted);
 $('#cutImage').innerHTML=svg(w,y+h+124,n+' MiB 分成 '+parts.length+' 块，各台依次存放 '+sizes.join('、')+' MiB',s);
 $('#calc').textContent=n?(parts.length===1?'只占一块，实际写入 '+n+' MiB':n+' = '+parts.join(' + ')+'　共 '+parts.length+' 块'):'空文件有名字，数据块为 0。';
 $$('[data-size]').forEach(b=>b.setAttribute('aria-pressed',+b.dataset.size===n))
}
$('#amount').oninput=cut;
$$('[data-size],#cutReset').forEach(b=>b.onclick=()=>{$('#amount').value=b.dataset.size||300;cut()});
let road=0;
function route(){
 let w=mobile()?350:640,l=mobile()?44:102,r=w-l,y=170,m=w/2,p=road?line:green,q=road?blue:line;
 let s=box(l,y,'pc')+txt(l,y+45,'客户端',16,ink,600)+box(r,42,'nn',rust)+txt(r,88,'名称节点',16,rust,600)+box(r,y,'dn',blue)+txt(r,y+45,'节点 A',16,blue,600);
 s+=path(`M${l} 145V41H${r-35}`,p,2,'5 5')+arrow(r-47,41,r-34,41,p,true,!road)+txt(m,28,'① 询问文件的位置',15,p,600);
 s+=path(`M${r-36} 61H${l+21}V141`,p,2,'5 5')+arrow(l+21,127,l+21,141,p,true,!road)+txt(m+4,84,'② 块 1 在 A',15,p,600);
 s+=arrow(l+34,155,r-32,155,q,true,!!road)+txt(m,141,'③ 请求块 1',15,q,600);
 s+=arrow(r-32,181,l+34,181,q,false,!!road,2.7)+txt(m,207,'④ 返回字节',15,q,600);
 $('#routeImage').innerHTML=svg(w,227,'客户端问名称节点取得位置，然后直连数据节点 A 获取内容',s);
 $('#roadNote').textContent=road?'客户端挑中 A，直接从 A 读取块 1 的字节。名称节点不用转发这段视频。':'客户端报出路径。名称节点查表，告诉它块的顺序和每块所在的机器。';
 $$('[data-road]').forEach(b=>b.setAttribute('aria-pressed',road===+b.dataset.road))
}
$$('[data-road]').forEach(b=>b.onclick=()=>{road=+b.dataset.road;route()});
const machines={A:[1],B:[2],C:[2,3],D:[1,3],E:[1,3],F:[2]},nodes=Object.keys(machines);
let offline=new Set();
$('#rackMap').innerHTML=['左机架','右机架'].map((v,i)=>`<div class="rackunit"><div class="switch">${v}</div>${nodes.slice(3*i,3*i+3).map(n=>`<button class="machine" data-node="${n}"><b>${n}</b><span>${machines[n].map(j=>`<i style="color:${hues[j-1]};background:${pales[j-1]}">块 ${j}</i>`).join('')}</span><small></small></button>`).join('')}</div>`).join('');
function rack(){
 let cnt=[0,0,0];$$('[data-node]').forEach(b=>{
 let n=b.dataset.node,on=!offline.has(n);
 if(on)machines[n].forEach(i=>cnt[i-1]++);
 b.setAttribute('aria-pressed',on);b.setAttribute('aria-label',n+' 号机器，存放块 '+machines[n].join(' 和 ')+'，当前'+(on?'在线，点击断开':'离线，点击恢复'));$('small',b).textContent=on?'在线':'离线';
 });
 $('#counts').innerHTML=cnt.map((v,i)=>`<span style="color:${v?hues[i]:red}">块 ${i+1}　<b>${v}</b> 份</span>`).join('');
 let lost=cnt.map((v,i)=>v?null:i+1).filter(Boolean);
 $('#copyNote').textContent=lost.length?'暂时读不完整。块 '+lost.join('、')+' 没有可达副本。':offline.size===0?'三块各有三份。试着依次关闭 A、D、E。':'可以完整读取。例如依次从 '+cnt.map((_,i)=>nodes.find(n=>!offline.has(n)&&machines[n].includes(i+1))).join('、')+' 取回三块。'
}
$$('[data-node]').forEach(b=>b.onclick=()=>{let k=b.dataset.node;offline.has(k)?offline.delete(k):offline.add(k);rack()});
$$('[data-case]').forEach(b=>b.onclick=()=>{offline=new Set(({one:'A',rack:'ABC',lose:'ADE',all:''})[b.dataset.case]);rack()});
cut();route();rack();

;

function readSteps(bad){
 return [
 ['找到起点','打开 /lab/lecture.mp4。要跳过 120 MiB，连续取回 20 MiB。先画出两块之间的分界。',0,'init'],
 ['查询位置','客户端向名称节点查询这个文件所需的块。请求中可以带路径和字节范围。',0,'ask'],
 ['选择副本','名称节点给出按顺序排列的候选位置。块 1 有 A、D、E，块 2 有 B、C、F。这里先选 A 和 B。',0,'loc'],
 ['在第一块里定位','读指针移到 120。向 A 请求块 1 的末尾，从块内偏移 120 读到这块的末尾。',0,'A?'],
 ['先收下 8 MiB','A 交付 [120, 128)，通过校验。块 1 到此结束。读指针到 128，还差 12 MiB。',8,'A'],
 ['换到第二块','这里换了逻辑块，块内偏移从 0 重新起算。客户端按已有的列表连接 B。',8,'B?'],
 ...(bad?[
 ['交付到文件偏移 132','B 交付了 [128, 132) 这 4 MiB。此时客户端一共交付了 8 + 4 = 12 MiB。',12,'B'],
 ['B 断线','B 无法继续传送。已经交付的部分仍然有效。换同一块的副本 C，从 C 的哪个位置开始？',12,'lost'],
 ['从 C 的块内偏移 4 继续','文件偏移 132 减去第二块起点 128，得到 4。向 C 请求从这里开始的 8 MiB。',12,'C?'],
 ['收完剩下的 8 MiB','C 交付 [132, 140)。把三段长度加起来，8 + 4 + 8 = 20 MiB，刚好。',20,'C']
 ]:[['收完剩下的 12 MiB','从 B 取得 [128, 140) 并校验。读指针来到 140。8 + 12 = 20 MiB。',20,'B']]),
 ['关闭输入流','应用得到了 [120, 140) 的连续字节，第三块没有参与。'+(bad?'故障改变了传输来源，交付给应用的范围不变。':'再切换到“B 中途断线”，比较哪一步发生了变化。'),20,'end']
 ]
}
function readBoard(step,bad){
 let [name,desc,v,k]=step,w=mobile()?356:636,l=25,dx=(w-2*l)/20,X=i=>l+i*dx,cy=234,cl=mobile()?45:79,r=w-cl,s='';
 let ticks=bad?[0,8,12,20]:[0,8,20];
 for(let i of [0,8]){
 let c=i?green:blue,n=i?12:8;
 s+=rect(X(i)+1,35,n*dx-2,35,pales[i?1:0],c,2);
 if(v>i)s+=rect(X(i)+1,35,Math.min(v-i,n)*dx-2,35,c,'none',2);
 }
 ticks.forEach(i=>{s+=path(`M${X(i)} 29V75`,i===8?ink:line,1.2,i===8?'':'3 3')+txt(X(i),22,120+i,15,ink,600)});
 s+=txt(X(4),58,v>=8?'A · 8':'块 1',16,v>=8?'#fff':blue,600);
 if(bad&&v>=12)s+=txt(X(10),58,'B · 4',15,'#fff',600)+txt(X(16),58,v===20?'C · 8':'剩 8',15,v===20?'#fff':green,600);
 else s+=txt(X(14),58,v===20?'B · 12':'块 2',16,v===20?'#fff':green,600);
 s+=path(`M${X(v)} 72l-5 8h10Z`,ink,1,'',ink)+txt(w/2,102,`已交付 ${v} / 20 MiB　文件偏移 ${v+120}`,16,ink,600);
 let rows=[['NN',140,rust],['A',202,blue],['B',264,green],['C',326,green]];
 let fail=bad&&['lost','C?','C','end'].includes(k),bound={NN:0,A:8,B:bad?12:20,C:20};
 s+=box(cl,cy,'pc')+txt(cl,cy+43,'客户端',15,ink,600);
 for(let [n,y,c] of rows){
 let stop=fail&&n==='B',show=n==='C'?bad:true;
 if(!show)continue;
 let active=n==='NN'?['ask','loc'].includes(k):k[0]===n;
 let top=n==='NN'?k==='ask':k.endsWith('?'),from=cl+32,to=r-30,yy=cy+(y-cy)*.22;
 c=stop?red:c;
 if(active){
 s+=top?arrow(from,yy,to,y,c,true,true):arrow(to,y,from,yy,c,n==='NN',true,2.4);
 let t=({ask:'查询位置',loc:'返回候选节点','A?':'块 1　偏移 120',A:'交付 8 MiB','B?':'块 2　偏移 0',B:bad?'交付 4 MiB':'交付 12 MiB','C?':'块 2　偏移 4',C:'交付 8 MiB'})[k];
 let tx=(to+from)/2,ty=(y+yy)/2;s+=rect(tx-64,ty-14,128,26,paper,'none',3)+txt(tx,ty+5,t,15,c,650);
 }else if(stop)s+=path(`M${from} ${yy} L${to} ${y}`,red,1.5,'4 6')+txt((from+to)/2,(yy+y)/2-8,'连接中断',15,red,600);
 else if(n!=='NN'&&v>=bound[n])s+=arrow(to,y,from,yy,'#9cb6af',false,false,1.45);
 s+=box(r,y,n==='NN'?'nn':'dn',stop?line:active||n==='A'&&v>=8||n==='B'&&v>=12||n==='C'&&v===20?c:muted);
 if(stop)s+=path(`M${r-15} ${y-15}l30 29m0 -29l-30 29`,red,2.8);
 s+=txt(r,y+34,n==='NN'?'名称节点':n,15,c,650)
 }
 return svg(w,bad?366:304,name+'。已交付 '+v+' MiB，文件偏移 '+(120+v),s);
}
function writeSteps(bad){
 return [
 ['登记正在写入的文件','客户端请求创建路径，名称节点检查是否可写。通过后，应用得到输出流。此时还没有发送视频内容。','create',0],
 ['为第一块找三台机器','需要写第一块时申请目标节点。名称节点返回 A、D、E。客户端与它们建立管道。','alloc',0],
 ['放大观察包 5','前四包均已成功确认。包 5 已装入待发送队列，准备离开客户端。','ready',0],
 ['先交给 A','包 5 发往 A，同时移入等待确认队列。客户端保留它，以备出错时重发。','send',1],
 ['A 转发给 D','A 处理自己的那一份，同时向下一台 D 转发包 5。客户端无需再传一份给 D。','send',2],
 ['D 转发给 E','E 是管道末端。包 5 虽然已走到最右侧，客户端的等待确认队列还不能清空。','send',3],
 ...(bad?[
 ['D 此时掉线','客户端还没有得到完整确认。包 5 在某些节点上可能已经写入，但客户端仍把它当作未确认。','lost',0],
 ['重新排队','恢复过程中，包 5 回到待发队列前端，已确认的 1 至 4 不用重发。重新建立 A、E 组成的可用管道。','back',0],
 ['原位置重发','客户端向 A 重发包 5。等待确认队列又有了包 5。','redo',1],
 ['A 直接转给 E','A 绕过掉线的 D，向 E 转发同一位置的包。重试不会凭空增加文件长度。','redo',2],
 ['E 回给 A','E 返回包 5 的处理结果。此时新的管道只有 A 和 E。','short',1],
 ['客户端收到完整确认','A 合并自己的结果，回给客户端。当前管道的包 5 成功，才从等待队列中移除。','short',2]
 ]:[
 ['E 回给 D','末端 E 成功处理了包 5，先向 D 返回这个包的确认。','ack',1],
 ['D 回给 A','D 汇总自己与 E 的处理结果，一并向上游 A 返回。客户端仍在等待。','ack',2],
 ['A 回给客户端','客户端核对包号和三台机器的成功状态，将包 5 从等待确认队列中移除。','ack',3]
 ]),
 ['完成整份文件','快进到最后一块。close 处理剩余字节，等齐必要确认，向名称节点请求完成文件，满足条件后成功返回。','close',0]
 ]
}
function writeBoard(step,bad){
 let [name,desc,k,i]=step,w=mobile()?360:660,m=w/2,x=mobile()?38:64,unit=(w-2*x)/3,y=150,X=n=>x+unit*n;
 let failed=['lost','back','redo','short'].includes(k),short=['back','redo','short'].includes(k),ack=k==='ack'||k==='short',data=['send','redo'].includes(k),rev=k==='alloc',ask=['create','close','alloc'].includes(k);
 let s=box(m,24,'nn',rust)+txt(m,67,'名称节点',15,rust,650),start=x+5,end=m-31;
 let ctl=({create:'创建文件',alloc:'A、D、E',close:'完成文件'})[k];
 if(ask){
 let c=rust;
 if(!rev)s+=path(`M${start} 124V25H${end}`,c,1.8,'4 4')+arrow(end-14,25,end,25,c,true,true);
 else s+=path(`M${end} 25H${start}V124`,c,1.8,'4 4')+arrow(start,109,start,124,c,true,true);
 s+=txt((start+end)/2,15,ctl,14,c,600);
 }
 let lane=short?[0,1,3]:[0,1,2,3],last=lane.length-1,acked=ack&&i===last;
 let stage=ask?'等待分配':failed?'D 离线':'第一块',msg=k==='close'?'文件已完成':k==='alloc'?'建立管道':k==='create'?'检查路径':k==='lost'?'等待恢复':k==='back'?'重建管道':acked?'包 5 已确认':ack?'确认包 5':data?'传送包 5':'包 5 待发';
 s+=txt(m,101,msg,17,ack?green:failed?rust:ink,650);
 for(let p=0;p<last;p++){
 let a=lane[p],b=lane[p+1],u=X(a)+25,v=X(b)-25,t=data?i-1:ack?last-i:-1,active=p===t;
 let c=active?(ack?green:blue):'#b6c6c4';
 if(short&&p===1){
 s+=path(`M${u} ${y} q9 0 9 11 v31 h${v-u-18} v-31 q0 -11 9 -11`,c,active?2.7:1.4);
 if(active)s+=ack?arrow(v-12,y+42,u+12,y+42,c,false,true,2.5):arrow(u+12,y+42,v-12,y+42,c,false,true,2.5);
 }else if(active)s+=ack?arrow(v,y,u,y,c,false,true,2.8):arrow(u,y,v,y,c,false,true,2.8);
 else if(!['create','close'].includes(k))s+=path(`M${u} ${y}H${v}`,c,1.6,k==='lost'?'3 4':'');
 }
 ['客户端','A','D','E'].forEach((n,j)=>{
 let gone=failed&&j===2,idx=lane.indexOf(j),has=idx>0&&((data&&idx<=i)||ack||k==='lost'),a=ack&&(idx>last-i||acked&&idx===0)&&idx!==-1;
 let c=gone?line:a?green:has?blue:ink;
 s+=box(X(j),y,j?'dn':'pc',c)+txt(X(j),y+37,n,15,gone?red:c,650);
 if(gone)s+=path(`M${X(j)-16} ${y-16}l32 30m0 -30l-32 30`,red,2.6);
 if((has||a)&&!gone)s+=txt(X(j),y-27,a?'已确认':'包 5',14,c,650);
 });
 let todo=['ready','back'].includes(k),wait=data||ack&&!acked||k==='lost';
 for(let idx=0;idx<2;idx++){
 let center=(idx+.5)*m,active=idx?wait:todo,col=idx?rust:blue;
 s+=txt(center,228,idx?'等待确认队列':'待发送队列',15,muted,550);
 for(let j=0;j<3;j++)s+=rect(center-66+j*46,238,41,29,j===0&&active?(idx?pales[2]:pales[0]):paper,j===0&&active?col:'#c3cecb',3);
 if(active)s+=txt(center-45,258,'5',16,col,650);
 }
 return svg(w,276,name+'。包 5 '+(todo?'待发送':wait?'等待确认':acked?'已确认':''),s);
}
const players=[];
function player(id,make,draw){
 const root=$(id),bar=$('.controls',root),modes=$$('[data-mode]',root);
 let i=0,bad=false,timer=null,steps=make(false);
 bar.innerHTML='<button class="prev">上一步</button><button class="next">下一步</button><button class="play quiet">播放</button><select aria-label="播放速度"><option value="6000">慢速</option><option value="4100" selected>常速</option><option value="2400">快速</option></select><button class="zero quiet">重置</button>';
 let prev=$('.prev',bar),next=$('.next',bar),play=$('.play',bar),speed=$('select',bar);
 function paint(){
 let step=steps[i],end=i===steps.length-1;
 $('.board',root).innerHTML=draw(step,bad);
 $('.scriptline',root).innerHTML=`<div><b>${step[0]}</b><span>${i+1} / ${steps.length}</span></div><p>${step[1]}</p>`;
 prev.disabled=!i;next.textContent=end?'重看':'下一步';
 modes.forEach((b,j)=>b.setAttribute('aria-pressed',j===+bad))
 }
 function stop(){clearInterval(timer);timer=null;play.textContent='播放'}
 function advance(){i=(i+1)%steps.length;paint();if(i===steps.length-1)stop()}
 function run(){
 players.forEach(t=>t.stop());
 if(i===steps.length-1){i=0;paint()}
 timer=setInterval(advance,+speed.value);
 play.textContent='暂停';
 }
 play.onclick=()=>timer?stop():run();
 speed.onchange=()=>{if(timer)run()};
 next.onclick=()=>{stop();advance()};
 prev.onclick=()=>{stop();i=Math.max(0,i-1);paint()};
 $('.zero',bar).onclick=()=>{stop();i=0;paint()};
 modes.forEach((b,j)=>b.onclick=()=>{stop();bad=!!j;steps=make(bad);i=0;paint()});
 paint();players.push({paint,stop,root});
}
player('#reader',readSteps,readBoard);player('#writer',writeSteps,writeBoard);
document.addEventListener('visibilitychange',()=>{if(document.hidden)players.forEach(p=>p.stop())});

;

function download(name,source,type='text/plain'){
 let url=URL.createObjectURL(new Blob([source],{type:type+';charset=utf-8'})),el=document.createElement('a');
 el.href=url;el.download=name;document.body.append(el);el.click();el.remove();setTimeout(()=>URL.revokeObjectURL(url),2000)
}
$('#downloadJava').onclick=()=>download('MergeLogs.java',$('#javaSource').textContent);
let bufStep=0,wrong=false;
function buffer(){
 let steps=[
 ['a.txt',8,'ABCDEFGH','第一轮恰好填满','从 a.txt 读到 A 至 H，写满八格。两种写法此时产生相同的输出。'],
 ['a.txt',3,'IJKDEFGH','第二轮只改写前三格','本轮读到 I、J、K。'+(wrong?'连旧的 D 至 H 也写进去了，已经多了 5 字节。':'只写前三格。切换成 write(buf)，观察一行代码怎样改变文件。')],
 ['a.txt',-1,'IJKDEFGH','结束第一个入口','读到 −1，跳出循环。这一轮根本不执行 write。关闭 a.txt，输出流仍保持打开。'],
 ['c.txt',2,'LMKDEFGH','换到下一个入口','前两格被 L、M 替换。'+(wrong?'又多写了旧的 K、D、E、F、G、H。':'从第 0 格起，写 2 个字节，得到连续的 A 至 M。')],
 ['c.txt',-1,'LMKDEFGH','关闭输出流',wrong?'多写 5 + 6 = 11 个旧字节。切回按 n 写入，核对最终长度。':'两个入口都结束了。输出恰好是 11 + 2 = 13 字节。']
 ];
 let [f,n,str,t,desc]=steps[bufStep],w=mobile()?344:564,u=(w-8)/8,z='';
 let v=steps.slice(0,bufStep+1).filter(x=>x[1]>0).map(x=>x[2].slice(0,wrong?8:x[1])).join('');
 z+=txt(w/2,22,f+'　 read  返回 '+(n<0?'−1':n),17,ink,600);
 [...str].forEach((ch,j)=>{
 let valid=j<n,c=valid?green:wrong&&n>0?red:muted;
 z+=txt((j+.5)*u+4,56,j,14,muted)+rect(j*u+5,64,u-3,45,valid?green:wrong&&n>0?'#f9e3d9':'#e9ece9',valid?green:c,3,1)+txt((j+.5)*u+4,94,ch,21,valid?'#fff':c,650);
 });
 if(n>0){
 let end=4+(wrong?8:n)*u;
 z+=path(`M6 115v6H${end-2}v-6`,wrong&&n<8?red:green,1.7)+txt(end/2+3,143,'写 '+(wrong?8:n)+' 格',15,wrong&&n<8?red:green,600);
 }else z+=txt(w/2,143,'已到文件末尾，跳过写入',15,muted);
 z+=txt(w/2,175,'截至本轮共写入 '+v.length+' 字节',15,muted)+txt(w/2,201,v,mobile()?16:20,wrong&&v.length>8?red:green,650);
 $('#bufImage').innerHTML=svg(w,212,t+'，本次 read 返回 '+n+'，输出 '+v,z);
 $('#bufLine').innerHTML=`<div><b>${t}</b><span>${bufStep+1} / 5</span></div><p>${desc}</p>`;
 $('#bPrev').disabled=bufStep===0;$('#bNext').textContent=bufStep===4?'重新读':'读下一次';
 $$('[data-buf]').forEach((b,i)=>b.setAttribute('aria-pressed',+wrong===i));
}
$$('[data-buf]').forEach((b,i)=>b.onclick=()=>{wrong=!!i;buffer()});
$('#bPrev').onclick=()=>{bufStep=Math.max(0,bufStep-1);buffer()};
$('#bNext').onclick=()=>{bufStep=(bufStep+1)%5;buffer()};
$('#bReset').onclick=()=>{bufStep=0;wrong=false;buffer()};
buffer();
let sz=mobile();
window.addEventListener('resize',()=>{if(mobile()!==sz){sz=mobile();cut();route();players.forEach(p=>p.paint());buffer()}});
let closed,printed;
window.addEventListener('beforeprint',()=>{
 players.forEach(p=>p.stop());
 if(!closed){
  closed=$$('details:not([open])');
  printed={n:$('#amount').value,wrong,bufStep,off:offline,road};
  $('#amount').value=300;wrong=false;bufStep=1;offline=new Set();road=1;cut();route();buffer();rack();
  $('#bufLine').innerHTML='<div><b>第二次读完，n = 3</b></div><p>只取 I、J、K，后面五格不能写入。若误写全部八格，请圈出多出的字节。</p>';
 }
 closed.forEach(d=>d.open=true);
});
window.addEventListener('afterprint',()=>{if(closed)closed.forEach(d=>d.open=false);closed=null;
 if(printed){$('#amount').value=printed.n;wrong=printed.wrong;bufStep=printed.bufStep;road=printed.road;offline=printed.off;printed=null;cut();route();buffer();rack()}
});

;

(()=>{
const days=['周一','周三','周五'],cause=['net','pos','power'],actions={net:'给甲换线路',pos:'修正定位',power:'让 C 上线'},tests={log:'续读记录',blocks:'块 2 位置',left:'甲机试读',right:'乙机试读'};
const start=()=>({seen:[],fix:'',pos:null,checked:false,closed:false});
const logs=days.map(()=>[{label:'09:17　收到报障',s:start()}]);
let day=0,at=[0,0,0];const drafts=['','',''];
const lab=$('#incidentLab'),out=$('#fieldNote'),get=()=>logs[day][at[day]].s;
const works=(s)=>s.fix===cause[day]&&(s.fix!=='pos'||s.pos===132);
const err=s=>s.fix==='pos'?s.pos:day===1?4:132;
const needs=[['left','right'],['log','left'],['blocks','left']];
const known=s=>needs[day].every(k=>s.seen.includes(k));
const insight=[
 '甲到三个节点都超时，乙能从相同文件读出正确的 8 MiB。换线路就能恢复，故障范围缩小到甲原有的访问路径。尚不能断言是某一台交换机坏了。',
 '甲可以直接读对这段数据，播放服务却从整份文件的 4 MiB 处发起请求。块内位置 4 应先加上块起点 128。读到了 8 MiB 也可能读错内容。',
 '块 2 的三个原节点 B、C、F 同时离线。C 带着原有的块重新上线、上报后可读。现在只有一份块 2，仍然缺少两份。'
];
const follow=[
 '保持可用线路，检查旧线路。待原线路也能连续读回预期字节，再切回并复测。','给每个块边界补上断线重试测试，同时核对字节范围和内容。','核实 B、F 的状态和健康副本数。再检查补副本所需空间及机架分布。'
];
function probe(k){
 return ({
 log:['申请 [132, 140)，甲连接 B、C、F 均超时。','程序执行 seek(4 MiB)，收到了 [4, 12)。播放器拒绝了这段错位的内容。','申请 [132, 140)，取不到块 2 的可用位置。'],
 blocks:['有 B、C、F。目录里有位置，不保证从甲能连上。','有 B、C、F。目录中三个位置都已登记。','无可用位置。节点报告显示 B、C、F 都已离线，块 1 和块 3 仍可读。'],
 left:['甲直接读 [132, 140)，对 B、C、F 都超时。','甲直接读 [132, 140)，8 MiB，内容正确。','甲直接读 [132, 140)，找不到可用副本。'],
 right:['乙直接读 [132, 140)，8 MiB，内容正确。','乙直接读 [132, 140)，8 MiB，内容正确。','乙直接读 [132, 140)，找不到可用副本。']
 })[k][day]
}
function log(label,delta){
 const row={s:{...get(),...delta},label};logs[day].splice(++at[day],Infinity,row);render();
}
function scene(){
 let s=get(),w=mobile()?350:645,l=mobile()?37:68,r=w-l,m=w/2,seen=k=>s.seen.includes(k),ok=works(s),done=s.checked&&ok;
 let body='',p=20,len=w-2*p,d=len*.6;
 body+=txt(p,22,'120',15,muted)+txt(p+d,22,done?'已补足 8 MiB':'卡在 132',16,done?green:red,650)+txt(w-p,22,'140',15,muted);
 body+=rect(p,32,len,17,done?green:'#edeae2','none',2)+rect(p,32,len*.4,17,blue,'none',2)+rect(p+len*.4,32,len*.2,17,green);
 body+=path(`M${p+(done?len:d)} 28v26`,done?green:red,2.2)+txt(p+len*.4,69,128,14,muted);
 let yy=[129,205],base=166,drag=s.checked||seen('left')||seen('right');
 for(let j=0;j<2;j++){
 let y=yy[j],on=s.checked?!j:seen(j?'right':'left'),up=s.checked&&!j?ok:day===1||day===0&&j===1,c=!on?line:up?green:red;
 let a=l+31,b=r-36,label=!on?(s.checked?'本轮未复测':'尚未试读'):up?'读对 8 MiB':day===0?'超时':day===1?'内容错位':'无可用位置';
 if(s.checked&&!j&&!ok&&(day===1||s.fix==='pos'&&err(s)!==132))label='位置有误';
 body+=box(l,y,'pc')+txt(l,y+37,j?'乙机':s.checked?'甲·播放':'甲机',14,ink,600)+path(`M${a} ${y}H${b}`,c,2,on&&up?'':'4 5');
 if(on&&up)body+=arrow(b,y,a,y,c,false,true,2.3);
 if(on&&!up)body+=path(`M${m-5} ${y-5}l10 10m0 -10l-10 10`,red,2.5);
 body+=txt(m,y-11,label,15,on?c:muted,600);
 }
 let knownBlock=seen('blocks')||s.checked,c=knownBlock&&day===2&&!ok?line:green;
 body+=txt(r,95,'块 2',15,green,650)+path(`M${r-35} 129V205`,line,1.4);
 ['B','C','F'].forEach((n,j)=>{
 let y=base+(j-1)*43,avail=day!==2||ok&&j===1;
 let hue=knownBlock?(avail?green:red):muted;
 body+=path(`M${r-35} ${y}h11`,line,1.5)+rect(r-23,y-15,46,30,knownBlock&&avail?pales[1]:paper,hue,3)+txt(r,y+5,knownBlock?n:'?',16,hue,600);
 if(knownBlock&&!avail)body+=path(`M${r-15} ${y+8}l30 -16`,hue,1.8)
 });
 $('#scene').innerHTML=svg(w,249,days[day]+(done?'，复测已通过':'，视频停在 132 MiB')+'。以下为采集到的证据。',body)
}
function notes(s){
 if(s.closed)return '本次交接已写好。可以切换日期，或点下方记录退回过去。';
 if(s.checked){
  if(works(s))return '复测成功。播放器从 132 MiB 读到 140 MiB，新增的 8 MiB 内容正确，前后连续。'+(day===2?'块 2 目前仅 C 可用。':'');
  if(s.fix==='pos'&&err(s)!==132)return '下一段应紧跟前 12 MiB。你填了 '+err(s)+'，与已交付部分的终点不同。撤回后再试。';
  return ['换了这个条件，甲仍然连不上任一候选节点。','播放器仍拿到了文件开头附近的字节。','块 2 仍没有可用位置。'][day]+'这次试验未能恢复播放，可以撤回。'
 }
 if(s.fix)return '试验只改了一处。'+({net:'把甲切到备用线路。',pos:'把文件指针移到 '+s.pos+' MiB。',power:'模拟检查 C 并让它上线，等待块报告。'})[s.fix]+'现在从播放器复测，连内容也一起核对。';
 if(!$('#careful').checked)return known(s)?'选择一个条件做试验，或继续查证。':'请先取得能区分原因的两条证据。';
 if(!s.seen.length)return '先查一条证据。甲和乙会绕过播放程序，直接读同一段文件。';
 if(!known(s))return ['对同一段内容，分别从甲和乙试读，比较结果。','把播放程序的请求和甲直接试读的结果放在一起看。','把甲的试读结果与块 2 的位置表对照。'][day];
 return '已有两条可以互相印证的记录。先猜原因，再挑一个条件做试验。';
}
function report(s){
 let arr=[days[day]+'　录屏停在文件偏移 132 MiB','已知条件',...s.seen.map(k=>tests[k]+'　'+probe(k)),'判断',insight[day],'处置与复测',actions[s.fix]+(day===1?'至 132 MiB':'')+'。播放器得到 [132, 140)，8 MiB 的内容核对通过。','下一班',follow[day]];
 return arr
}
function render(){
 const s=get();scene();
 $$('[data-day]').forEach((b,j)=>{b.setAttribute('aria-pressed',day===j);b.textContent=days[j]+(logs[j][at[j]].s.closed?' ✓':'')});
 $$('[data-probe]').forEach(b=>{b.setAttribute('aria-pressed',s.seen.includes(b.dataset.probe));b.disabled=!!s.fix});
 $('#dossier').innerHTML=s.seen.length?'<small>试验前的观察</small>'+s.seen.map(k=>`<div><b>${tests[k]}</b><span>${probe(k)}</span></div>`).join(''):'';
 $('#hypo').hidden=!known(s)||!!s.fix;
 $('#seekForm').hidden=true;out.textContent=notes(s);
 $('#verify').hidden=!s.fix||s.checked;
 $('#undoFix').hidden=!s.fix||s.closed;
 $('#foldCase').hidden=!s.checked||!works(s)||s.closed;
 $('#shiftText').hidden=$('#foldCase').hidden;
 $('#messageSelf').value=drafts[day];
 $('#replay').hidden=logs[day].length<2;
 $('#history').innerHTML=logs[day].map(({label},j)=>`<li><button data-back="${j}" aria-current="${at[day]===j?'step':'false'}">${label}</button></li>`).join('');
 let h=$('#handoff');h.hidden=!s.closed;
 if(s.closed){
 h.innerHTML='<h3>给下一班的记录</h3>'+report(s).map(t=>t.length<7?'<b>'+t+'</b>':'<p>'+t+'</p>').join('')+'<button id="saveNote" class="quiet">保存这一份交接记录 ↓</button>';
 let self=drafts[day].trim();
 if(self){
  let entry=document.createElement('p');entry.className='margin';entry.textContent=self;h.querySelector('h3').after(entry)
 }
 $('#saveNote').onclick=()=>download('HDFS-'+days[day]+'-交接.md','# '+report(s).map(t=>t.length<7?'## '+t:t).join('\n\n')+(self?'\n\n## 我的判断\n\n'+self.split('\n').map(l=>'> '+l).join('\n'):'')+'\n','text/markdown');
 }
}
lab.addEventListener('click',e=>{
 let b=e.target.closest('button');if(!b)return;
 let d=b.dataset,s=get();
 if(d.day!==undefined){day=+d.day;render()}
 if(d.back!==undefined){at[day]=+d.back;render()}
 if(b.id==='resetDay'){at[day]=0;logs[day].length=1;render()}
 if(d.probe&&!s.fix&&!s.seen.includes(d.probe))log('查证　'+tests[d.probe],{seen:[...s.seen,d.probe]});
 if(d.fix==='pos'){$('#seekForm').hidden=false;$('#seekAt').value='';$('#seekAt').focus()}
 else if(d.fix)log('试验　'+actions[d.fix],{fix:d.fix});
 if(b.id==='verify')log('复测　'+(works(s)?'内容正确':'停顿依旧'),{checked:true});
 if(b.id==='undoFix')log('撤回这次改变',{fix:'',checked:false,pos:null});
 if(b.id==='foldCase'){log('写下交接',{closed:true});$('#handoff').scrollIntoView({block:'nearest'})}
});
$('#seekForm').onsubmit=e=>{e.preventDefault();let pos=+$('#seekAt').value;log('试验　定位至 '+pos+' MiB',{fix:'pos',pos})};
$('#careful').onchange=render;$('#messageSelf').oninput=e=>{drafts[day]=e.target.value};
render();window.addEventListener('resize',scene);
})();

;

(()=>{
const initial=[5,5,5,2,2,2],bytes=[128,128,44],nums=[0,1,2],ns=[0,1,2,3,4,5];
let plan=initial.slice(),stack=[],last=null;
const holds=(mask,i)=>!!(mask&(1<<i)),occupied=(mask)=>nums.reduce((n,i)=>n+(holds(mask,i)?bytes[i]:0),0);
const counts=layout=>nums.map(k=>layout.filter(mask=>holds(mask,k)).length);
const slots=()=>$$('#planCells button');
const faults=[...ns.map(i=>[i]),...ns.flatMap(i=>ns.filter(j=>j>i).map(j=>[i,j])),[0,1,2],[3,4,5]];
const loss=(layout,down)=>nums.filter(i=>layout.every((mask,k)=>down.includes(k)||!holds(mask,i)));
const simulate=layout=>faults.filter(down=>loss(layout,down).length);
const possible=[];
for(let a=0;a<64;a++)if(ns.filter(n=>holds(a,n)).length===3&&a!==7&&a!==56)for(let c=0;c<64;c++){
 if(ns.filter(n=>holds(c,n)).length!==3||c===7||c===56)continue;
 possible.push(ns.map(n=>(holds(a,n)?1:2)+(holds(c,n)?4:0)))
}
const nearest=()=>{
 let chosen,minimum=Infinity;
 for(let sol of possible){
  let distance=ns.reduce((v,k)=>v+nums.filter(i=>holds(sol[k]^plan[k],i)).length,0);
  if(distance<minimum){minimum=distance;chosen=sol}
 }
 return chosen;
}
const say=(a,b='')=>{$('#resultPlan').innerHTML='<strong>'+a+'</strong>'+(b?'<p>'+b+'</p>':'')};
const witness=$('#witness');
function refresh(){
 let cnt=counts(plan);
 $('#dUndo').disabled=!stack.length;
 $('#keyRow').innerHTML=cnt.map((n,i)=>`<span style="color:${hues[i]}"><b>块 ${i+1}　${n} / 3</b><small>${bytes[i]} MiB / 份</small></span>`).join('');
 for(let k of ns){
  let row=$('#dn'+k);row.classList.remove('lost');
  $('output',row).textContent=(200-occupied(plan[k]))+' MiB';
  $$('button',row).forEach((b,i)=>{
   let on=holds(plan[k],i);
   b.setAttribute('aria-pressed',on);
   b.setAttribute('aria-label',nodes[k]+' 机，块 '+(i+1)+(on?'，已放入，点按移除':'，未放入，点按放入'));
   b.classList.remove('suggest')
  })
 }
 witness.innerHTML='';last=null
}
$('#planCells').innerHTML=['左机架','右机架'].map((name,i)=>`<div><div class="d-rack">${name}</div>${ns.slice(i*3,i*3+3).map(n=>`<div id="dn${n}" class="d-line"><b>${nodes[n]}</b><div>${nums.map(k=>`<button data-machine="${n}" data-blk="${k}" style="--cell:${hues[k]};--bg:${pales[k]}">${k+1}</button>`).join('')}</div><output></output></div>`).join('')}</div>`).join('');
function alertWitness(bad,k=0){
 let d=bad[k],missing=loss(plan,d),n=d.map(i=>nodes[i]).join('、');
 ns.forEach(i=>$('#dn'+i).classList.toggle('lost',d.includes(i)));
 let rest=ns.filter(i=>!d.includes(i));
 witness.innerHTML=`<div>${bad.length>1?'<button id="nextFail" class="quiet">换个反例 →</button>':''}<b>假如 ${n} 同时离线</b><p>还能联系到 ${rest.map(i=>nodes[i]).join('、')}。块 ${missing.map(i=>i+1).join(' 和 ')} 一份也找不到。灰色行表示这次故障影响的机器。点任一格返回编辑状态。</p></div>`;
 if(bad.length>1)$('#nextFail').onclick=()=>alertWitness(bad,(k+1)%bad.length);
 last=d;
}
function test(){
 refresh();let cnt=counts(plan),idx=cnt.findIndex(c=>c!==3),bad=simulate(plan);
 if(idx!==-1){
 say('先看份数。块 '+(idx+1)+' 现在只有 '+cnt[idx]+' 份。','目标是三个不同的存放位置。'+(bad.length?'即使暂时放宽份数要求，也有 '+bad.length+' 种故障会让文件读不全。':'当前布局恰好仍可读。'));
 if(bad.length)alertWitness(bad);return
 }
 if(bad.length){
 let pair=bad.filter(a=>a.length===2).length;
 say('找到 '+bad.length+' 个反例。','单机都能扛住，双机有 '+(15-pair)+' 种可以读完。再看整架一起离线会怎样。');
 alertWitness(bad);return
 }
 const placement=nums.map(j=>'块 '+(j+1)+' 在 '+ns.filter(n=>holds(plan[n],j)).map(n=>nodes[n]).join('、'));
 say('23 种故障全部试过，文件都可读。','每块都有三台机器保存，分布在两个机架。现在多试一次，看看保证在哪里失效。');
 let down=ns.filter(n=>holds(plan[n],0));witness.innerHTML='<p>'+placement.join('。')+'。</p><button id="extraFail">让保管块 1 的三台同时离线</button>';$('#extraFail').onclick=()=>alertWitness([down]);
}
slots().forEach(b=>b.onclick=()=>{
 let was=!!last;refresh();
 if(was){say('已回到设计。','反例演示不会改变原来的布局。再点一次想改动的块。');return}
 let k=+b.dataset.machine,i=+b.dataset.blk,newmask=plan[k]^(1<<i),req=occupied(newmask);
 if(req>200){say(nodes[k]+' 目前还剩 '+(200-occupied(plan[k]))+' MiB，放不下这一份。','块 '+(i+1)+' 要用 '+bytes[i]+' MiB。先腾出位置。');return}
 if(holds(newmask,i)&&counts(plan)[i]===3){say('块 '+(i+1)+' 已经放满三份。','在纸上先擦去一份，就可以改放到这里。');return}
 stack.push(plan.slice());plan[k]=newmask;refresh();
 let cnt=counts(plan);say(cnt.every(v=>v===3)?'份数刚好。现在试试 23 种故障。':'还要放入 '+(9-cnt.reduce((a,b)=>a+b,0))+' 份。','这里只编辑放置表，纸面操作不影响真实数据。')
});
$('#dHint').onclick=()=>{
 refresh();let goal=nearest(),k,i;
 for(let op of [false,true])for(let n of ns)for(let j of nums){
 if(holds(goal[n],j)===holds(plan[n],j)||holds(goal[n],j)!==op)continue;
 let remove=!op,b=$('#dn'+n+' [data-blk="'+j+'"]');
 b.classList.add('suggest');say('试着'+(remove?'在纸上取出':'放入')+' '+nodes[n]+' 的块 '+(j+1)+'。',remove?'我比较了所有满足条件的放法。先给另一种放法腾出一格，只动虚线框里的这一格。':'这个位置能容纳该块，也符合离你当前方案最近的一种可行放法。');return
 }
 test()
};
$('#dTest').onclick=test;
$('#dUndo').onclick=()=>{if(stack.length)plan=stack.pop();refresh();say('已撤销上一次改动。')};
$('#dHome').onclick=()=>{stack=[];plan=initial.slice();refresh();say('每块都已经有三份。先检验这张表。')};
refresh();say('每块都已经有三份。先检验这张表。')
})();

;
(function () {
  'use strict';
  const section = document.getElementById('shell');
  if (!section) return;
  const find = selector => section.querySelector(selector);
  const lab = find('.shell-lab');
  if (!lab || !lab.hidden) return;

  const line = find('#shell-line');
  const form = find('#shell-form');
  const result = find('#shell-result');
  const hint = find('#shell-hint');
  const samples = Array.from(section.querySelectorAll('.shell-steps > li'));
  const local = new Map();
  const remote = new Map();
  const letters = 'ABCDEFGHIJK';
  const file = '/lab/input/a.txt';
  const parent = path => path.slice(0, path.lastIndexOf('/')) || '/';
  const name = path => path.slice(path.lastIndexOf('/') + 1);
  const isDir = path => remote.get(path) === null;
  const entries = path => Array.from(remote.keys()).filter(p => p !== '/' && parent(p) === path).sort();
  const valid = part => /^[a-zA-Z0-9_\-.\u4e00-\u9fff]+$/.test(part) && part !== '.' && part !== '..';

  function feedback(text, note, failed = false) {
    result.textContent = text;
    hint.textContent = note;
    result.classList.toggle('shell-error', failed);
    find('#shell-local').textContent = Array.from(local.keys()).join('　');
    const paths = Array.from(remote.keys()).filter(path => path !== '/' && (!isDir(path) || !entries(path).length));
    find('#shell-remote').textContent = paths.map(path => path + (isDir(path) ? '/' : '')).join('　') || '还没有目录或文件';
  }

  function check(ok, what, why) {
    if (!ok) throw {what, why};
  }

  function localName(arg) {
    const path = arg.replace(/^\.\//, '');
    check(valid(path), '请检查本机路径', '本实验只模拟本机当前目录。试试 a.txt 或 ./a.txt。');
    return path;
  }

  function hdfsPath(arg) {
    check(arg.startsWith('/'), '需要 HDFS 的完整路径', '这里从 HDFS 根目录 / 开始写，例如 ' + file + '。要在本机查看原件，输入 cat a.txt。');
    const parts = arg.split('/').filter(Boolean);
    check(parts.every(valid), '请检查 HDFS 路径', '本实验支持由字母、汉字、数字、点、下划线或短横线组成的名称。');
    return '/' + parts.join('/');
  }

  function requireFile(store, path) {
    if (store === local) {
      check(local.has(path), '本机找不到 ' + path, path === 'saved.txt' ? '请先用 -get 把文件下载到本机。' : '看看下方的本机文件名，注意大小写。');
    } else {
      check(remote.has(path), 'HDFS 找不到 ' + path, remote.has(file) ? '核对文件路径和大小写。可以先用 -ls 列出目录。' : '检查路径，确认已建目录并上传了文件。');
      check(!isDir(path), '这个路径指向目录', '用 -ls 列出文件，再补上文件名，例如 ' + file + '。');
    }
    return store.get(path);
  }

  function mkdir(args) {
    const recursive = args[0] === '-p';
    check(args.length === (recursive ? 2 : 1), '需要一个目录路径', '试试 hdfs dfs -mkdir -p /lab/input');
    const path = hdfsPath(args[recursive ? 1 : 0]);
    if (isDir(path)) {
      check(recursive, '目录已经存在', '加上 -p 就可以沿用原来的目录。');
      return feedback('已沿用 ' + path, '目录已存在，里面的文件保持原样。');
    }
    check(recursive || isDir(parent(path)), '上级目录不存在或无法使用', '用 -p 一起创建缺少的上级目录。若上级路径是文件，请换一个目录。');
    let next = '';
    for (const part of path.slice(1).split('/')) {
      next += '/' + part;
      check(!remote.has(next) || isDir(next), next + ' 已经是文件', '请选择另一个目录名，或重置实验。');
      remote.set(next, null);
    }
    feedback('已建好 ' + path, '目录可以接收文件了。接下来用 -put 从本机上传。');
  }

  function put(args) {
    check(args.length === 2, '上传需要两个路径', '先写本机文件名，再写 HDFS 目标路径。');
    const src = localName(args[0]);
    const content = requireFile(local, src);
    const dst = hdfsPath(args[1]);
    check(!args[1].endsWith('/') || isDir(dst), '找不到目标目录 ' + dst, '先用 -mkdir -p 建好这个目录，再上传。');
    const path = isDir(dst) ? (dst === '/' ? '/' : dst + '/') + src : dst;
    check(isDir(parent(path)), '目标的上级目录不存在', '请先建立 ' + parent(path) + '，再上传。');
    check(!remote.has(path), path + ' 已存在', '本次没有覆盖。用 -ls 查看目录，或改用另一个文件名。');
    remote.set(path, content);
    feedback('已上传 ' + src + ' → ' + path, '本机文件保留。试试用 -ls 检查 HDFS 中的文件长度。');
  }

  function get(args) {
    check(args.length === 2, '请补齐源路径和本机文件名', '本实验把下载结果另存。先写 HDFS 路径，再写 saved.txt。');
    const src = hdfsPath(args[0]);
    const content = requireFile(remote, src);
    const dst = localName(args[1]);
    check(!local.has(dst), '本机已有 ' + dst, '没有覆盖原件。选择另一个本机文件名，或用 cat 查看现有文件。');
    local.set(dst, content);
    feedback('已下载 ' + src + ' → ' + dst, 'HDFS 文件保留。用 cat ' + dst + ' 读出本机副本。');
  }

  function run(command) {
    check(command, '请先输入命令', '也可以点上方任一步填入，再点“运行”。');
    check(!/[\r\n;&|<>`$]/.test(command), '每次只练一条命令', '请只输入本节示例中的单条命令，无需输入提示符。');
    const args = command.split(/\s+/);
    if (args[0] === 'cat') {
      check(args.length === 2, '请指定一个本机文件', '试试 cat a.txt 或 cat saved.txt。');
      const src = localName(args[1]);
      const content = requireFile(local, src);
      return feedback(content, src === 'saved.txt' ? '本机 saved.txt 与 a.txt 逐字相同。两份各 11 字节。' : '正在查看本机的 ' + src + '，共 ' + content.length + ' 字节。');
    }
    const prefix = args.splice(0, 2).join(' ');
    check(prefix === 'hdfs dfs' || prefix === 'hadoop fs', '没有识别出命令开头', '访问集群请以 hdfs dfs 开头。查看本机文件可以直接输入 cat 文件名。');
    const action = args.shift();
    if (action === '-mkdir') return mkdir(args);
    if (action === '-put' || action === '-copyFromLocal') return put(args);
    if (action === '-get' || action === '-copyToLocal') return get(args);
    check(action === '-ls' || action === '-cat', '本实验不支持这个操作', '可用 -mkdir、-put、-ls、-cat、-get。留意操作名前的短横线。');
    check(args.length === 1, '请指定一个 HDFS 路径', '查看目录用 -ls /lab/input，查看文件内容用 -cat ' + file + '。');
    const path = hdfsPath(args[0]);
    if (action === '-cat') {
      return feedback(requireFile(remote, path), '这是 HDFS 中的内容。查看不会在本机另存文件，用 -get 才能下载。');
    }
    check(remote.has(path), 'HDFS 找不到 ' + path, '先检查路径。若尚未建目录，试试第一步。');
    const paths = isDir(path) ? entries(path) : [path];
    const rows = paths.map(p => (isDir(p) ? '目录' : remote.get(p).length + ' 字节') + '　' + p);
    feedback(rows.join('\n') || '空目录', rows.length ? '这里列出的是路径和文件长度。用 -cat 可以读出文件内容。' : '目录已建立，里面还没有文件。试试上传。');
  }

  function resize() {
    line.style.height = 'auto';
    line.style.height = (line.scrollHeight + 3) + 'px';
  }

  function fill(index) {
    line.value = samples[index].querySelector('code').textContent;
    resize();
    line.setSelectionRange(line.value.length, line.value.length);
  }

  function pending() {
    if (result.textContent === '等待运行') return;
    feedback('等待运行', '检查路径和命令，再按回车或点“运行”。');
  }

  function reset() {
    local.clear();
    remote.clear();
    local.set('a.txt', letters);
    remote.set('/', null);
    fill(0);
    feedback('准备就绪', '先建目录。也可以跳到第二步，看看提前上传会发生什么。');
  }

  samples.forEach((row, index) => {
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'quiet';
    button.textContent = (index + 1) + ' ' + row.querySelector('strong').textContent;
    button.addEventListener('click', () => {
      fill(index);
      pending();
    });
    find('.shell-picks').appendChild(button);
  });
  find('#shell-reset').addEventListener('click', reset);
  form.addEventListener('submit', event => {
    event.preventDefault();
    try {
      run(line.value.trim());
    } catch (problem) {
      feedback(problem.what || '未能识别命令', problem.why || '请检查拼写，或点上面的步骤重新填入。', true);
    }
  });
  line.addEventListener('keydown', event => {
    if (event.key !== 'Enter' || event.isComposing || event.keyCode === 229) return;
    event.preventDefault();
    form.requestSubmit();
  });
  line.addEventListener('input', () => {
    resize();
    pending();
  });
  lab.hidden = false;
  reset();
  if ('ResizeObserver' in window) {
    let width = -1;
    new ResizeObserver(([entry]) => {
      if (entry.contentRect.width === width) return;
      width = entry.contentRect.width;
      resize();
    }).observe(form);
  }
})();

;
void function initRecovery() {
  const board = document.getElementById('rec-board')
  if (!board) return
  const find = selector => board.querySelector(selector)
  const live = find('.rec-live')
  const phase = find('[data-rec-phase]')
  const path = find('[data-rec-path]')
  const alive = find('[data-rec-alive]')
  const locations = Array.from(board.querySelectorAll('[data-rec-locations]'))
  const choose = find('.rec-choose')
  const nodes = Array.from(board.querySelectorAll('[data-rec-node]'))
  const advance = find('[data-rec-step]')
  const reset = find('[data-rec-reset]')
  const status = find('[data-rec-status]')
  const replicas = [['A', 'D', 'E'], ['B', 'C', 'F'], ['C', 'D', 'E']]
  const reports = new Set()
  let step = 0

  function render() {
    const known = replicas.map(group => group.filter(node => reports.has(node)))
    const missing = known.flatMap((group, i) => group.length ? [] : [i + 1])
    const count = known.reduce((n, group) => n + group.length, 0)
    phase.textContent = ['已载入 T1 镜像', '已重放 T2 日志', '已收到心跳'][step]
    if (reports.size) phase.textContent = '收到 ' + reports.size + ' 份块报告'
    path.textContent = step === 0 ? '/lab/lecture.mp4' : '/lab/review.mp4'
    alive.textContent = step === 2 ? '6 台，A 到 F' : '等待上报'
    locations.forEach((cell, i) => {
      cell.textContent = known[i].join(' ') || '待查'
      cell.classList.toggle('rec-found', known[i].length > 0)
    })
    choose.hidden = step < 2
    nodes.forEach(button => {
      button.setAttribute('aria-pressed', String(reports.has(button.dataset.recNode)))
    })
    advance.textContent = step === 0 ? '重放改名日志' : step === 1 ? '接收六台的心跳'
      : reports.size === nodes.length ? '清空报告' : '收齐块报告'
    if (step === 0) {
      status.textContent = '镜像里还是旧名字 lecture.mp4。下一步，找出 T1 之后发生的改动。'
    } else if (step === 1) {
      status.textContent = '文件名改成了 review.mp4，三块的次序没变。现在还不知道该向谁取第二块。'
    } else if (!reports.size) {
      status.textContent = '六台机器都在响应，位置表还是空的。先点 A、D、E，看看能填上哪几列。'
    } else if (reports.size < 3 && [...reports].every(name => 'ADE'.includes(name))) {
      const next = ['A', 'D', 'E'].filter(name => !reports.has(name))
      status.textContent = '已知 ' + count + ' 份副本。再点 ' + next.join('、') + '，观察块 2 那一列。'
    } else if (missing.length) {
      status.textContent = '已知 ' + count + ' 份副本。还缺块 ' + missing.join('、') + ' 的位置。' +
        (missing.includes(2) ? '试试 B、C、F 中的任意一台。' : '观察还有哪一列写着“待查”。')
    } else if (reports.size === nodes.length) {
      status.textContent = '三块各有三处可选，共九份副本。清空报告后，可以只让两台机器上报试试。'
    } else if (reports.size === 2) {
      const first = known[0][0]
      status.textContent = '两份报告就够了。先从 ' + first + ' 取块 1，再从 ' + known[1][0] +
        ' 取块 2，最后从 ' + known[2][0] + ' 取块 3。每一块至少有一处可选。'
    } else {
      status.textContent = '已知 ' + count + ' 份副本，三块都有位置了。试着撤回几份报告，只留两台机器。'
    }
  }
  for (const button of nodes) {
    button.addEventListener('click', () => {
      const name = button.dataset.recNode
      if (reports.has(name)) reports.delete(name)
      else reports.add(name)
      render()
    })
  }
  advance.addEventListener('click', () => {
    if (step < 2) step++
    else if (reports.size === nodes.length) reports.clear()
    else nodes.forEach(button => reports.add(button.dataset.recNode))
    render()
  })
  reset.addEventListener('click', () => {
    reports.clear()
    step = 0
    render()
  })
  render()
  live.hidden = false
  board.classList.add('rec-running')
}();
