// Original vector drawings. No network fonts, image sprites or remote libraries.
const vInk='var(--vi)',vGreen='var(--vg)',vSun='var(--vs)',vLeaf='var(--vl)',vFog='var(--vf)',vBlue='var(--vb)',vPaper='var(--vp)',vSub='var(--vm)',vRed='var(--vr)';
const ve=(s)=>esc(String(s));
function vSvg(w,h,title,s,cls=''){
 return `<svg viewBox="0 0 ${w} ${h}" class="v-art ${cls}" role="${cls==='v-scene-svg'?'group':'img'}" aria-label="${ve(title)}" width="${w}" height="${h}" xmlns="http://www.w3.org/2000/svg"><title>${ve(title)}</title>${s}</svg>`
}
const vT=(x,y,s,z=16,c=vInk,b=540,align='middle')=>`<text x="${x}" y="${y}" text-anchor="${align}" font-size="${z}" fill="${c}" font-weight="${b}">${ve(s)}</text>`;
const vR=(x,y,w,h,c=vPaper,r=8,line='none',lw=1)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${c}" rx="${r}" stroke="${line}" stroke-width="${lw}"/>`;
const vC=(x,y,r,fill,stroke='none',lw=1)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${fill}" stroke="${stroke}" stroke-width="${lw}"/>`;
const vPath=(d,stroke=vSub,lw=2,fill='none',cls='')=>`<path d="${d}" class="${cls}" stroke="${stroke}" stroke-width="${lw}" fill="${fill}" stroke-linejoin="round" stroke-linecap="round"/>`;
const vG=(x,y,s,scale=1)=>`<g transform="translate(${x} ${y}) scale(${scale})">${s}</g>`;
const vMany=(n,fn)=>Array.from({length:n},(_,i)=>fn(i)).join('');
function vPulse(d,col=vGreen,seconds=2,r=4,loop=true){
 return vPath(d,col,2,'none','v-wire')+`<circle r="${r}" fill="${col}" stroke="var(--vp)" stroke-width="1.5" class="v-fly"><animateMotion dur="${seconds}s" path="${d}" repeatCount="${loop?'indefinite':1}" fill="freeze"/></circle>`
}
function vSymbol(k,x,y,size=44){
 const i=vInk,g=vGreen,l=vLeaf,o=vSun,a=vPaper,b=vBlue,
 r=vR,p=vPath,c=vC,draw=[
 ()=>p('M8 45V12H40V45L35 41L30 45L24 41L18 45L13 41Z',i,2.2,a)+p('M14 22H30M14 29H34M14 35H23',g,2.6)+r(14,6,20,9,o,3,i,2),
 ()=>vMany(3,h=>r(6,5+13*h,36,11,h===1?o:a,3,i,2)+c(12,10.5+13*h,1.9,g)+p('M28 '+(10+13*h)+'h8',i,2)),
 ()=>vMany(3,h=>vG(24+[-9,9,0][h],h===2?29:11,p('M-12 0 L0 -6L12 0L12 11L0 17L-12 11Z',i,2,[l,o,a][h])+p('M-12 0L0 6L12 0M0 6V17',i,1.7))),
 ()=>r(5,6,38,36,a,4,i,2)+r(7,8,34,7,l,1)+r(20,25,12,8,o,1)+p('M5 16H43M5 25H43M5 33H43M19 16V42M32 16V42',i,1.6),
 ()=>p('M23 9L9 36H39Z',i,2)+c(23,10,7,l,i,2)+c(9,36,7,o,i,2)+c(39,36,7,a,i,2),
 ()=>p('M13 36C0 36 0 19 11 18C14 4 33 3 35 18C46 18 49 36 35 36Z',i,2.3,l)+p('M24 43V21M16 29L24 21L32 29',i,2.6),
 ()=>p('M10 10L38 38M38 10L10 38M10 10V38M38 10V38',g,2.5)+vMany(4,t=>r(3+(t%2)*28,4+Math.floor(t/2)*28,13,12,t%2?a:o,3,i,2)),
 ()=>r(4,9,40,30,a,5,i,2)+vMany(3,t=>r(8,13+t*9, [22,12,30][t],5,[g,o,b][t],2)),
 ()=>vMany(3,t=>vG(24,33-10*t,p('M-20 0L0 -10L20 0L0 10Z',i,2,[o,a,l][t]))),
 ()=>p('M28 3L8 27H22L18 45L41 18H27Z',i,2.3,o),
 ()=>vMany(3,t=>p('M4 '+(13+t*11)+'q9 -8 19 0t20 0',t===1?g:i,2.7))+c(28,26,4,o,i,1.6),
 ()=>c(24,25,18,l,i,2)+p('M24 12V25L33 30M7 9L14 4M41 9L34 4',i,2.6)+c(24,25,3,o,i,1),
 ()=>p('M7 34L18 9L38 14L7 34L34 39L38 14',i,2)+vMany(4,t=>c([7,18,38,34][t],[34,9,14,39][t],5,[o,l,a,g][t],i,2)),
 ()=>p('M6 6V41H44',i,2.3)+vMany(3,t=>r(11+t*11,[25,10,17][t],8,[12,27,20][t],[g,o,b][t],2,i,1.5)),
 ()=>p('M5 7H11L17 32H37L43 13H13',i,2.5,l)+c(20,40,3.5,o,i,2)+c(35,40,3.5,o,i,2)+p('M22 21L26 25L34 17',i,2.5)
 ];
 return vG(x-size/2,y-size/2,draw[(k+14)%15](),size/48)
}
function vIcon(n,size){return vSvg(54,54,short[n],vSymbol(n,27,27,size-6))}
function vCity(){
 const p=vPath,r=vR,c=vC,ink='#153e44',sand='#ffe2a6',sun='#ffb45c',paper='#fffdf3',mint='#81d8bc',aqua='#379a8c',sky='#d5eeea',deep='#275160';
 const tree=(x,y,s=1)=>vG(x,y,p('M0 0V-24',ink,3)+p('M0 -46 Q-21 -12 0 -13 Q21 -12 0 -46Z',ink,1.8,mint)+p('M0 -20v-10',ink,1.6),s);
 const chef=vG(64,60,p('M0 67L23 50L98 50L119 67V116H0Z',ink,2.5,sand)+r(12,77,95,24,ink,2)+r(10,99,100,7,mint,2,ink,2)+c(58,88,10,sun,ink,2)+p('M47 81Q36 68 50 69Q59 58 66 69Q82 68 68 81Z',ink,2,paper)+p('M51 91Q58 98 65 91',ink,1.7)+p('M72 96H99L94 102H77Z',ink,2,paper)+p('M75 92Q85 75 97 92',ink,2,sand)+p('M39 51V21H80V51',ink,2,paper)+r(24,27,72,25,paper,5,ink,2)+vT(60,44,'南窗食堂',14,ink,750)+vMany(8,j=>p('M'+(j*13+7)+' 53h13l'+(j*.5-1.5)+' 13q-6.7 15 -15 0Z',ink,1.6,j%2?paper:sun)));
 const rack=(x,y,k)=>vG(x,y,p('M0 0L35 -17L69 0L34 17Z',ink,2,k?mint:paper)+p('M34 17L69 0V77L34 94Z',ink,2,k?aqua:deep)+p('M0 0L34 17V94L0 77Z',ink,2,k?paper:mint)+vMany(4,t=>p('M5 '+(11+t*18)+'l23 11v10l-23 -11Z',ink,1.5,deep)+c(10,18+t*18,2,t%2?sun:mint)+p('M17 '+(21+t*18)+'l7 3',paper,1.8)));
 const market=vG(242,55,r(0,0,105,113,paper,8,ink,2.6)+r(12,10,81,12,mint,4)+vT(52,42,'o38',18,deep,760)+p('M15 52H90 M15 88H90',ink,1.3)+vT(52,77,'¥ 15.00',19,ink,700)+vMany(20,j=>r(14+j*4,95,1+(j%3),10,ink,0)));
 const meter=vG(541,73,r(0,0,91,71,paper,6,ink,2.5)+p('M44 72V87M27 88H61',ink,3)+vMany(4,i=>r(13+17*i,58-[15,33,22,41][i],11,[15,33,22,41][i],i===3?sun:aqua,2,ink,1.6)));
 const car=vG(335,177,c(13,18,8,deep,ink,1)+c(53,18,8,deep,ink,1)+r(5,-7,41,21,sun,3,ink,2)+p('M46 -2H56L65 9V14H46Z',ink,2,paper)+p('M12 3H30M24 -1L30 3L24 7',ink,1.8));
 const art=r(0,0,680,260,sky,18)+c(532,60,38,'#fff1b9')+p('M0 110Q51 65 122 111T248 105T361 108T500 100T680 99V222H0Z','none',0,'#aecfc2')+p('M0 155Q87 131 216 140T406 142T680 134V244Q680 260 664 260H16Q0 260 0 244Z','none',0,'#c4e2c7')+p('M72 43h89m189 -10h44m155 0h43',paper,6)+p('M18 201H257Q285 201 301 218H482Q505 218 518 199H664',paper,16)+p('M18 201H257Q285 201 301 218H482Q505 218 518 199H664',aqua,1.8,'none','v-dash')+tree(32,165,1.4)+tree(203,178,.8)+tree(656,164,1.6)+tree(518,168,.9)+chef+rack(450,68,0)+rack(406,91,1)+meter+vPulse('M173 116Q211 51 260 93',deep,2.7,4)+vPulse('M343 93Q379 49 425 83',deep,2.6,4)+vPulse('M491 97Q519 64 545 96',deep,2.5,4)+market+car+vT(122,238,'01  付款',16,deep,700)+vT(283,246,'02  记录',16,deep,700)+vT(449,246,'03  计算',16,deep,700)+vT(588,238,'04  决策',16,deep,700)+vMany(5,j=>p('M'+(64+j*120)+' '+(15+(j%3)*17)+'l4 3 5 -4',deep,1.4));
 return vSvg(680,260,'一笔支付从南窗食堂出发，留下订单，经过集群计算，最后成为报表。',art,'v-city')
}
function vDevice(x,y,title,kind,highlight=false,small=false){
 const wide=small?99:119;
 return vG(x,y,vR(-wide/2,-47,wide,94,highlight?vLeaf:vPaper,13,highlight?vGreen:vFog,highlight?2.5:1.5)+vSymbol(kind,0,-12,46)+vT(0,31,title,title.length>8?14:17,vInk,650))
}
function vSolidArrow(x,y,x1,y1,col=vGreen){
 let d=Math.atan2(y1-y,x1-x),w=9;
 return vPath('M'+x+' '+y+'L'+x1+' '+y1,col,2.3)+vPath('M'+(x1-w*Math.cos(d-.47))+' '+(y1-w*Math.sin(d-.47))+'L'+x1+' '+y1+'L'+(x1-w*Math.cos(d+.47))+' '+(y1-w*Math.sin(d+.47)),col,2.3)
}


// Fifteen interactive tableaux. Each starts with order o38, 15 yuan at 12:04.
// Only the local model changes. No external services or commands are run.
const VStudio=[null];
function vMountStudio(n){
 const root=$('#vScene');
 root.innerHTML=`<div class="v-stage"><div class="v-canvas"></div><div class="v-toolbar"></div><div class="v-result" aria-live="polite"></div></div>${vQuestPanel(n)}<div class="v-footer"><button type="button" class="v-clear">↺ 重置场景</button><a href="#${lessonRoute(n,1)}">读第 01 讲 →</a></div>`;
 const canvas=root.querySelector('.v-canvas'),bar=root.querySelector('.v-toolbar'),result=root.querySelector('.v-result');
 let s={};
 const range=(tag,name,val,min,max,suffix='')=>{
  const v=s[tag]??=val;
  return `<label class="v-range"><span>${name}　<b>${v}${suffix}</b></span><input type="range" data-var="${tag}" min="${min}" max="${max}" value="${v}" aria-label="${name}"></label>`
 };
 const select=(tag,arr,def=0)=>{
  let idx=s[tag]??=def;
  return '<div class="v-ops">'+arr.map((x,j)=>`<button type="button" data-vset="${tag}" data-to="${j}" aria-pressed="${idx===j}">${x}</button>`).join('')+'</div>'
 };
 const button=(tag,name,disabled=false,hot=false)=>`<button type="button" data-vact="${tag}" ${disabled?'disabled':''} class="${hot?'v-action':''}">${name}</button>`;
 const hit=(tag,title,x,y,w,h,selected,body)=>`<g role="button" aria-label="${title}" aria-pressed="${selected}" tabindex="0" data-vact="${tag}" class="v-target">${body}<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="8" fill="transparent" stroke="transparent" stroke-width="3"/></g>`;
 const paint=(event,keepSliders=false)=>{
  const [draw,tools,title,detail,h=284]=VStudio[n](s,event,{range,select,button,hit});
  canvas.innerHTML=vSvg(600,h,voyageArc[n-1][0]+'。'+title,draw,'v-scene-svg');
  if(!keepSliders)bar.innerHTML=tools;
  else{
   let t=document.createElement('template');t.innerHTML=tools;
   bar.querySelectorAll('label b').forEach((b,i)=>b.textContent=t.content.querySelectorAll('label b')[i].textContent);
   bar.querySelectorAll('button').forEach((b,i)=>{let src=t.content.querySelectorAll('button')[i];if(src)b.disabled=src.disabled})
  }
  result.innerHTML='<b>'+title+'</b><p>'+detail+'</p>';
  vCheckQuest(root,n,s);
  if(event&&event!=='clear'&&!(S.vStages||[]).includes(n)){S.vStages=[...(S.vStages||[]),n];save()}

 };
 root.oninput=e=>{const el=e.target;if(el.dataset.var){s[el.dataset.var]=+el.value;paint('move',true)}};
 root.onclick=e=>{
  const el=e.target.closest('button,[data-vact]');if(!el)return;
  let focus='',isKeyboard=e.detail===0;
  if(el.classList.contains('v-clear')){s={};paint('clear');return}
  if(el.dataset.vset){s[el.dataset.vset]=+el.dataset.to;focus='[data-vset="'+el.dataset.vset+'"][data-to="'+el.dataset.to+'"]';paint('choose')}
  else if(el.dataset.vact){focus='[data-vact="'+el.dataset.vact+'"]';paint(el.dataset.vact)}
  if(focus&&isKeyboard)root.querySelector(focus)?.focus({preventScroll:true})
 };
 root.onkeydown=e=>{if((e.key==='Enter'||e.key===' ')&&e.target.matches('g[data-vact]')){e.preventDefault();e.target.dispatchEvent(new MouseEvent('click',{bubbles:true}))}};
 paint('')
}
const vDash=(d,col=vSub)=>vPath(d,col,1.7,'none','v-dash');
const vChip=(x,y,w,t,bg=vPaper,tc=vInk)=>vR(x-w/2,y-16,w,32,bg,8)+vT(x,y+6,t,17,tc,660);
const vSpace=(x,y,w,h,title,sub,active=true)=>vR(x,y,w,h,active?vLeaf:vPaper,10,active?vGreen:vFog,1.5)+vT(x+w/2,y+h*.41,title,17,vInk,690)+vT(x+w/2,y+h*.75,sub,15,vSub);
const vDataCard=(x,y,top,sub,k,hot)=>vG(x,y,vR(-72,-58,144,116,hot?vLeaf:vPaper,12,hot?vGreen:vFog,2)+vSymbol(k,0,-24,43)+vT(0,18,top,18,vInk,670)+vT(0,41,sub,15,vSub));
// 01 · distinguish the physical event, message and business count
VStudio[1]=(s,e,{range,select})=>{
 const ctl=range('replay','网络额外重发',1,0,4,' 次')+select('unique',['每行都加','按订单号去重'],1);
 const a=s.replay+1,paid=s.unique?1:a,source=vDataCard(83,137,'南窗 · o38','12:04  ¥15',1,true);
 let body=vT(300,28,'传输记录',17,vSub)+vMany(a,i=>{
  let y=140-(a-1)*23+i*46;
  return vPulse('M155 138Q192 138 225 '+y,vGreen,1.7+i*.2)+vChip(300,y,146,'o38    +15',i&&s.unique?vFog:vPaper,i&&s.unique?vSub:vInk)+(i&&s.unique?vPath('M237 '+y+'h126',vRed,2):vPulse('M373 '+y+'Q421 138 445 138',vGreen,1.6))
 });
 return [body+source+vDataCard(517,137,'入账 ¥'+15*paid,'累计 '+paid+' 笔',14,true),ctl,'实际付款 1 笔，系统接收 '+a+' 条消息',a===1?'向右拖动滑块，模拟网络没收到回执，手机又把同一笔付款发了一次。':s.unique?'每条消息都带相同的订单号。保留第一次支付后，金额仍是 15 元。实际还要区分退款等不同事件。':'多出的 '+(paid-1)*15+' 元来自重复上报。切换到按订单号去重，观察右侧金额。']
};
// 02 · control and data services
VStudio[2]=(s,e,{button,select,hit})=>{
 for(let k of ['nn','dn','rm']){s[k]??=k!=='rm';if(e===k)s[k]=!s[k]}
 const ctl=select('cmd',['列目录','上传 o38','提交统计'],2)+'<div class="v-ops">'+['nn','dn','rm'].map((k,j)=>button(k,(s[k]?'关闭':'启动')+[' NN',' DN',' YARN'][j])).join('')+'</div>';
 let success=s.nn&&(s.cmd===0||s.dn)&&(s.cmd!==2||s.rm);
 let msg=!s.nn?'名称服务没有响应':s.cmd&&!s.dn?'没有活跃的数据节点':s.cmd===2&&!s.rm?'已存入文件，还在等计算资源':['目录可见','上传成功','统计作业可以运行'][s.cmd];
 let path=vDataCard(90,140,'客户端',['-ls','-put','提交作业'][s.cmd],1,true);
 for(let [j,k] of ['nn','dn','rm'].entries()){
  let y=54+j*88,on=s[k],active=s.cmd>=j,d='M162 140Q225 140 271 '+y+'H358';
  path+=(active&&on?vPulse(d,vGreen,1.8):vDash(d,active?vRed:vFog))+vT(283,y-8,['路径','正文','资源'][j],16,active?vInk:vSub)+hit(k,(on?'关闭':'启动')+k,358,y-36,222,73,on,vR(358,y-36,222,73,on?vPaper:vFog,9)+vSymbol([2,3,8][j],393,y,44)+vT(498,y-2,['NameNode','DataNode','YARN'][j],17,vInk,670)+vT(498,y+20,on?'已启动':'已停止',15,on?vGreen:vRed))
 }
 return [path,ctl,msg,success?'试着关闭某一项服务，再比较三种操作。这里用一台数据节点，假设输入来自 HDFS，提交的统计任务依赖 YARN。':'动手启动缺少的服务。目录查询只要求元数据服务可用，写入正文要有数据节点，本例的计算还要申请资源。']
};
// 03 · real reverse acknowledgements along the surviving write pipeline
VStudio[3]=(s,e,{button,hit})=>{
 s.off??=[];s.step??=0;
 if(/^d[1-3]$/.test(e)){let i=+e[1];s.off=s.off.includes(i)?s.off.filter(v=>v!==i):s.off.concat(i);s.step=0}
 let path=[0,1,2,3].filter(i=>!s.off.includes(i)),n=path.length-1,limit=n*2;
 if(e==='next')s.step=Math.min(limit,s.step+1);if(e==='back')s.step=Math.max(0,s.step-1);
 const k=s.step,x=i=>66+i*156,label=i=>i?'DN'+i:'客户端';
 let drawing=vT(25,33,'数据包 #05　→',18,vInk,690,'start')+vT(574,33,'←　ACK',18,vGreen,690,'end');
 for(let j=1;j<=n;j++){
  let left=x(path[j-1]),right=x(path[j]),top='M'+left+' 118V71H'+right+'V118',bottom='M'+right+' 170V225H'+left+'V170';
  drawing+=(k===j?vPulse(top,vBlue,2):vPath(top,k>j?vBlue:vFog,3))+(k===limit-j+1?vPulse(bottom,vGreen,1.6):vPath(bottom,k>limit-j+1?vGreen:vFog,3));
 }
 for(let i=0;i<=3;i++){
  let r=path.indexOf(i),ok=r!==-1,ack=ok&&n&&k>=limit-r,tip=!ok?'离线':ack?'已确认':k>=r?'已到达':'等待中';
  let part=vR(x(i)-53,94,106,104,ok?(ack?vLeaf:vPaper):vFog,12,ok?vGreen:vRed,1.6)+vSymbol(i?2:1,x(i),118,37)+vT(x(i),158,label(i),18,vInk,700)+vT(x(i),183,tip,15,ok?vSub:vRed);
  drawing+=i?hit('d'+i,'切换 DN'+i+' 在线状态',x(i)-53,94,106,104,!ok,part):part;
 }
 const a=k<=n?k:2*n-k;
 drawing+=vT(300,265,'在线副本目标 '+n+' / 3　　客户端待确认 '+(k===limit&&n?0:1)+' 包',17,vInk,650);
 return [drawing,'<div class="v-ops">'+button('back','上一步',!k)+button('next','推进一跳 →',k>=limit,true)+'</div>',!n?'没有可用副本，无法发送':k===0?'点一台 DN 模拟掉线，或推进数据包':k===limit?'客户端收到确认，这个包可以出队':k<=n?'包到达 '+label(path[a]):'确认返回 '+label(path[a]),(s.off.length?'已重画幸存节点间的恢复管道，从同一个未确认包重新演示。假定允许降级写入，补副本另算。':'正向实线传字节，反向实线传处理状态。')+(k===limit&&n?' 确认一个包之后还要处理余下数据并关闭文件。':' 试着观察包到达末端和确认回到客户端之间的区别。'),290]
};
// 04 · live key-range selection
VStudio[4]=(s,e,{range})=>{
 const ctl=range('id','查询行键',38,0,99)+range('cut','移动切分点',38,10,89);
 let i=s.id,t=s.cut,p=i>=t,key='o'+String(i).padStart(2,'0'),cut='o'+String(t).padStart(2,'0');
 let chart=vChip(300,32,200,'Get  '+key)+vMany(2,j=>{
  let x=j?445:155,active=+p===j,d='M300 50Q300 80 '+x+' 106';
  return (active?vPulse(d,vGreen,1.4):vDash(d))+vSpace(x-126,106,252,65,'Region '+(j?'B':'A'),j?cut+' ≤ 键 ≤ o99':'o00 ≤ 键 < '+cut,active)
 });
 const f=x=>25+5.5*x;
 chart+=vR(25,211,550,23,vFog,2)+vR(f(p?t:0),211,5.5*(p?100-t:t),23,vGreen,2)+vMany(100,i=>vPath('M'+f(i)+' 212v21',vPaper,1))+vPath('M'+f(t)+' 199v42',vInk,2.6)+vPath('M'+f(i+.5)+' 209l-8 -15h16Z',vRed,1.5,vSun)+vT(25,262,'00',16,vSub,500,'start')+vT(575,262,'99',16,vSub,500,'end')+vT(f(t),262,two(t),17,vInk,720);
 return [chart,ctl,key+' 属于 Region '+(p?'B':'A'),i===t?'恰好等于切分点，归右侧。前一个区间右端不包含这个键，后一段包含它。':'两位数字统一补零，保证相同前缀下数字顺序与字节顺序相符。试着让行键等于切分点。']
};
// 05 · a network partition in the last-portion problem
VStudio[5]=(s,e,{select,hit})=>{
 s.cut??=1;if(e==='cut')s.cut=1-s.cut;
 const ctl=select('cut',['网络畅通','两端断开'],1)+select('policy',['先读本地值','无法确认就拒绝'],0);
 const stale=s.cut&&!s.policy,refuse=s.cut&&s.policy;
 let art=vT(300,32,'o38 已在甲端付款　·　此后没有新写入',18,vInk,670)+vDataCard(114,137,'窗口甲','库存 0',15,true)+vDataCard(486,137,'窗口乙',s.cut?'库存 1 · 旧':'库存 0',15,!s.cut);
 art+=hit('cut','切换网络连通性',192,92,216,104,!!s.cut,(s.cut?vDash('M192 135H272 M328 135H408',vRed)+vPath('M287 121l26 26m0 -26l-26 26',vRed,4):vPulse('M189 135H411',vGreen,2))+vT(300,180,s.cut?'点此恢复通信':'同步变更',17,s.cut?vRed:vGreen,660));
 art+=vChip(300,238,410,refuse?'乙端没有给出有效结果':stale?'乙端仍显示 1 份，可能导致超卖':'乙端显示 0 份',stale?vSun:vPaper,stale?'#403017':vInk);
 return [art,ctl,stale?'旧值成功返回，线性一致性失效':refuse?'乙拒绝查询，读可用性受损':'这次读到了已确认的结果',s.cut?'从乙的视角，它不知道隔离期间甲发生了什么。切换策略，看看同一条读请求的两种代价。':'一次通信正常时的成功读写，不足以证明系统在分区时也能同时兑现两种保证。',270]
};
// 06 · a safe sequence of role changes
VStudio[6]=(s,e,{button})=>{
 s.i??=0;s.error='';
 if(e==='sync'&&s.i===0)s.copied=true;
 if(e==='down'&&s.i===0)s.i=1;
 if(e==='isolate'&&s.i===1)s.i=2;
 if(e==='promote'){if(s.i===2)s.i=3;else if(s.i===1)s.error='先隔离旧主，避免两个写入口。'}
 if(e==='recover'&&s.i===3)s.i=4;
 const j=s.i,newMain=j>=3,ready=s.copied,ok=j===0||newMain;
 let art=vDataCard(96,140,'Proxy',ok?'有路由':'暂停写入',6,ok);
 art+=vSpace(373,22,193,82,j===4?'旧主 · 追赶中':j>=2?'甲 · 已隔离':j===1?'甲 · 无响应':'甲 · 主库','保存 o38',!j)+vSpace(373,179,193,82,newMain?'乙 · 新主库':'乙 · 从库',ready?'保存 o38':'落后 1 笔',newMain);
 art+=(ok?vPulse(newMain?'M168 140Q253 220 373 220':'M168 140Q253 63 373 63',vGreen,2):vDash('M168 140H335',vRed))+vT(269,143,ok?'请求路径':'暂不可用',16,ok?vSub:vRed)+vDash('M474 104V178')+vChip(473,141,149,j===4?'反向同步':ready?'已同步':'复制延迟');
 let actions=[button('sync','先同步',j!==0||ready)+button('down','模拟甲掉线',false,true),button('isolate','隔离旧主',false,true)+button('promote','直接提升乙'),button('promote','提升乙并切换路由',false,true),button('recover','让甲重新加入',false,true),''][j];
 return [art,'<div class="v-ops">'+actions+'</div>',s.error||['主库已记账，从库'+(ready?'已追平':'还没有这笔付款'),'先确认故障，再决定接管','已隔离。检查备用端有没有 o38','代理现在访问乙','旧主需要先与新主核对差异'][j],j>=3&&!ready?'这个分支中乙未同步就被提升。服务恢复了，查询却少一笔。先核对差异再决定补偿，重置后试试先同步。':'比较“先同步再掉线”和“还没同步就掉线”。这里演示切换的必要条件，不会执行真实数据库操作。']
};



// 07 · route each merchant's amounts to its assigned reducer
VStudio[7]=(s,e,{select,hit})=>{
 const ctl=select('combine',['全部发出','本地先合计'])+select('slots',['2 个分区','3 个分区']);
 s.spin??=0;if(e==='spin')s.spin=1-s.spin;
 let part=k=>(k+s.spin)%(2+s.slots),colors=[vGreen,vBlue,vRed],names=['南','北','西'],rows=s.combine?[[0,24],[1,7],[1,4],[0,3],[2,8]]:[[0,15],[1,7],[0,9],[1,4],[0,3],[2,8]];
 let out=[[0,27],[1,11],[2,8]],y=i=>s.slots?72+i*80:97+i*114;
 let art=vT(79,25,'Map 输出',16,vSub)+hit('spin','改变分区映射',192,3,217,38,!!s.spin,vChip(300,22,213,'点此轮换分区 ↻',vLeaf,vGreen))+vT(471,25,'按键求和',16,vSub);
 let yy=0;
 for(let [i,[k,v]] of rows.entries()){
  let m=+(i>=(s.combine?2:3)),from=54+i*39+(m?11:0),to=y(part(k)),p='M139 '+from+'C245 '+from+' 284 '+to+' 372 '+to;
  art+=vPulse(p,colors[k],2.1+i*.2,5)+vT(28,from+6,'M'+m,15,vSub)+vChip(94,from,90,names[k]+'  '+v,vPaper,colors[k]);yy=from
 }
 for(let j=0;j<2+s.slots;j++)art+=vSpace(372,y(j)-30,212,63,'R'+j,out.filter(([k])=>part(k)===j).map(([k,v])=>names[k]+' '+v+' 元').join('   '),true);
 return [art,ctl,'传输 '+rows.length+' 对，南窗合计 27 元','o38 的 15 元与南窗另外两笔 9 元、3 元汇合。'+(s.slots?'这次每个分区恰好一个键。':'两个键可以进入同一个分区，仍须分组计算。')+' 本图演示允许局部求和的情形，实际 Combiner 不保证执行。',295]
};
// 08 · memory and vcores are independently constrained
VStudio[8]=(s,e,{range,button})=>{
 const ctl=range('mem','每个容器的内存',3,1,9,' GiB')+range('cpu','每个容器的核心',1,1,5,' 核');
 s.jobs??=2;if(e==='more')s.jobs=Math.min(12,s.jobs+1);if(e==='finish')s.jobs=Math.max(0,s.jobs-1);
 let a=Math.floor(8/s.mem),b=Math.floor(4/s.cpu),max=Math.min(a,b),run=Math.min(max,s.jobs),q=s.jobs-run;
 let art=vT(29,32,'可分配资源　8 GiB / 4 核',18,vInk,660,'start')+vT(572,32,'订单汇总',16,vSub,510,'end');
 for(let [i,n,t] of [[0,8,s.mem],[1,4,s.cpu]]){
  const y=56+i*68,w=413/n;
  art+=vT(28,y+29,(i?'核心 ':'内存 ')+run*t+' / '+n,17,vSub,600,'start')+vMany(n,j=>vR(157+j*w,y,w-5,45,j<run*t?[vGreen,vBlue,'#a25a32','#8560b6'][Math.floor(j/t)]:vFog,6)+(j<run*t?vT(157+(j+.5)*w-2,y+29,'C'+(1+Math.floor(j/t)),16,'#fff',700):''))
 }
 art+=vT(28,226,'等待 '+q+' 个',17,vInk,620,'start')+vMany(12,i=>vR(157+i*34.4,200,29,38,i<q?vSun:vPaper,5,vFog));
 return [art,ctl+'<div class="v-ops">'+button('finish','完成一个',!run)+button('more','再提交一个',s.jobs===12,true)+'</div>','最多并发 '+max+' 个，当前运行 '+run+' 个',!max?'单个容器已经超过这台节点的容量，再等也放不下。调小资源请求。':'内存最多容纳 '+a+' 个，核心最多容纳 '+b+' 个，取两者较小值。假定同时检查两种资源、开销已扣除、队列中的请求相同。',264]
};
// 09 · rebuild a daily partition with idempotent detail rows
VStudio[9]=(s,e,{select,button})=>{
 s.run??=1;if(e==='again')s.run=Math.min(5,s.run+1);
 const ctl=select('dedup',['明细全保留','订单号去重'],1)+select('rewrite',['追加汇总','覆盖当日'],1);
 let n=s.dedup?1:2,r=s.rewrite?1:s.run;
 let art=vT(31,32,'同一批输入　/　第 '+s.run+' 次执行',18,vInk,650,'start');
 for(let [i,[name,desc,val,count]] of [['ODS','原始记录','o38 × 2',2],['DWD','订单明细','o38 × '+n,n],['DWS','窗口汇总','¥'+15*n+' × '+r,r],['ADS','看板','¥'+15*n*r,1]].entries()){
  let x=82+i*145;
  if(i>0)art+=vPulse('M'+(x-90)+' 139h35',vGreen,1.6);
  art+=vR(x-55,55,110,180,vPaper,10,vFog)+vT(x,82,name,18,vInk,680)+vT(x,105,desc,16,vSub)+vMany(count,j=>vR(x-36,164-11*j,72,10,(i===1&&j>0||i===2&&j>0||i===3&&n*r>1)?vSun:vGreen,3))+vT(x,211,val,17,vInk,700)
 }
 return [art,ctl+'<div class="v-ops">'+button('again','重跑同一天',s.run===5,true)+'</div>',n*r>1?'看板多记了 '+(n*r-1)*15+' 元':'看板显示 15 元，符合事实','原始层有两条完全相同的付款消息。'+(n>1?'在汇总之前先按订单号去重。':'明细层只保留了一笔付款。')+(r>1?' 本例看板对所有汇总行求和，追加会重复计入旧结果。':' 重跑后也应只保留当天这份汇总。切换策略会重新计算全部轮次。'),262]
};
// 10 · jobs with or without a shuffle dependency
VStudio[10]=(s,e,{range,select,hit})=>{
 const ctl=select('wide',['只做 map','按窗口求和'],1)+range('p','输入分区',3,1,6)+range('q','汇总分区',2,1,5);
 const a=s.p,b=s.wide?s.q:s.p,ys=(j,m)=>146+(j-(m-1)/2)*35;
 if(e==='mark')s.mark=!s.mark;
 let art=vT(91,25,'读入',17,vSub)+vT(230,25,'提取金额',17,vSub)+vT(489,25,s.wide?'按键汇总':'格式转换',17,vSub);
 for(let i=0;i<a;i++){
  let t=ys(i,a);art+=vPath('M125 '+t+'H193',vGreen,2);
  for(let j=0;j<b;j++)if(s.wide||i===j){
   let p='M265 '+t+'C339 '+t+' 376 '+ys(j,b)+' 450 '+ys(j,b);
   art+=i===0?vPulse(p,s.wide?vBlue:vGreen,2+j*.3):vPath(p,s.wide?vBlue:vGreen,1.4)
  }
  art+=vR(57,t-14,68,28,vPaper,6,vFog)+vT(91,t+6,'P'+i,17,vInk,670)+vR(193,t-14,72,28,vLeaf,6)+vT(229,t+6,'M'+i,17,vGreen,710)
 }
 for(let j=0;j<b;j++)art+=vR(450,ys(j,b)-14,78,28,s.wide?vPaper:vLeaf,6,vFog)+vT(489,ys(j,b)+6,'P′'+j,17,vInk,700);
 art+=hit('mark','在汇总前试画阶段边界',305,4,105,248,!!s.mark,(s.mark?vDash('M359 40V250',s.wide?vGreen:vRed):'')+vChip(359,20,102,s.mark?'撤去线':'试画分界',vSun,'#332719'));
 art+=vT(300,274,s.wide?'Stage 0　→　Shuffle　→　Stage 1':'Stage 0　·　分区内连续执行',17,vInk,650);
 return [art,ctl,(s.wide?'两个阶段，'+a+' + '+b:'一个阶段，'+a)+' 个任务',s.wide?(s.mark?'边界画对了。':'点图中“试画分界”。')+' 这里假定每个上游分区都有发往各下游的记录。一次 action、未缓存且不重试。':(s.mark?'这里没有 Shuffle，无需切开。':'每个输出分区只依赖一个输入分区。')+' 三个操作可以串在同一个任务里，汇总分区数在这条路径上不起作用。',299]
};
// 11 · discrete time with bounded visual buffer and exact counts
VStudio[11]=(s,e,{range,button})=>{
 const ctl=range('arrivals','每秒产生',7,0,12,' 条')+range('speed','每秒最多处理',4,0,12,' 条');
 s.t??=0;s.end??=1;s.offset??=0;
 if(e==='tick'||e==='five'){
  let n=e==='tick'?1:5;
  for(let j=0;j<n;j++){s.t++;s.end+=s.arrivals;s.offset=Math.min(s.end,s.offset+s.speed)}
 }
 let lag=s.end-s.offset;s.peak=Math.max(s.peak||0,lag);
 let art=vT(30,30,'第 '+s.t+' 秒',18,vSub,600,'start')+vT(570,30,'Lag = '+s.end+' − '+s.offset,18,vInk,620,'end')+vDataCard(90,135,'生产者','+'+s.arrivals+' / 秒',1,true)+vDataCard(510,135,'消费者','上限 '+s.speed+' / 秒',11,true);
 art+=vR(204,67,192,138,vPaper,12,vFog)+vMany(12,i=>vR(219+i%4*42,83+Math.floor(i/4)*40,35,33,i<lag?vSun:vFog,6))+vT(300,238,lag>12?'仅画前 12 条':'等待处理 '+lag+' 条',17,vInk,660);
 if(s.arrivals)art+=vPulse('M162 135H203',vBlue,1.4);
 if(s.speed&&lag)art+=vPulse('M396 135H438',vGreen,1.3);
 return [art,ctl+'<div class="v-ops">'+button('tick','推进 1 秒',false,true)+button('five','推进 5 秒')+'</div>','待处理 '+lag+' 条，下一秒预计 '+Math.max(0,lag+s.arrivals-s.speed)+' 条','开始只有一条 o38。每秒先到达、后处理并立即提交位置。先制造积压，再把消费速度调高。已消费的消息仍可能保留在日志里。',267]
};
// 12 · 12:04 falls in the half-open event-time window [0,5).
VStudio[12]=(s,e,{range})=>{
 const ctl=range('water','水位线 · 12 时',6,0,12,' 分')+range('late','允许迟到',3,0,6,' 分');
 const w=s.water,t=5+s.late,j=w<5?0:w<t?1:2,x=k=>51+k*41.5,time=i=>'12:'+two(i);
 let art=vT(30,31,'o38　·　事件时间 12:04',18,vInk,670,'start')+vT(565,31,'水位线 '+time(w),17,vBlue,650,'end');
 art+=vR(x(0),106,5*41.5,57,vLeaf,0)+vT(x(2.5),140,'[12:00, 12:05)',18,vGreen,680);
 if(s.late)art+=vR(x(5),106,s.late*41.5,57,vSun,0)+vT(x(5+s.late/2),140,s.late>1?'可更新':'+',17,'#453818',670);
 art+=vPath('M51 164H549',vInk,1.8)+vMany(13,i=>vPath('M'+x(i)+' 164v7')+vT(x(i),193,two(i),16,vSub));
 art+=vPath('M'+x(t)+' 150V228',vRed,2)+vT(x(t),249,'清理 '+time(t),16,vRed,650);
 art+=vPath('M'+x(4)+' 96v-9',vGreen,2)+vC(x(4),95,6,vGreen)+vChip(x(4),70,95,'o38',vPaper,vGreen);
 art+=vPath('M'+x(w)+' 82v88',vBlue,3.5)+vPath('M'+x(w)+' 87l-7 -12h14Z',vBlue,2,vBlue);
 return [art,ctl,['本次到达时，窗口仍在收集','初次结果已发出，补入这 15 元','状态已经清理，无法再更新原窗口'][j],'固定同一条记录，在不同水位下分别到达。用整分钟近似窗口触发和清理边界，采用事件时间、默认触发方式。'+(j===2?'过迟数据可送到侧输出另行处理。':'允许迟到不会改变事件所属的窗口。'),275]
};


// 13 · synchronous messages on a directed graph with positive weights
VStudio[13]=(s,e,{range,button})=>{
 const ctl=range('w','B 到 A 的用时',2,1,6,' 分钟');
 s.i??=2;if(e==='forward')s.i=Math.min(3,s.i+1);if(e==='back')s.i=Math.max(0,s.i-1);
 const p=[[80,145],[278,60],[278,232],[517,145]],nodes=['S','A','B','T'];
 const edges=[[0,1,4],[0,2,1],[2,1,s.w],[1,3,1],[2,3,7]];
 let ds=[0,Infinity,Infinity,Infinity],prev=ds;
 for(let i=0;i<s.i;i++){
  prev=ds;ds=ds.slice();for(let [u,v,w] of edges)ds[v]=Math.min(ds[v],prev[u]+w)
 }
 let art='';
 for(let [u,v,w] of edges){
  let [x,y]=p[u],[x1,y1]=p[v],d=Math.atan2(y1-y,x1-x),a=x+44*Math.cos(d),b=y+44*Math.sin(d),c=x1-44*Math.cos(d),q=y1-44*Math.sin(d);
  let on=s.i&&isFinite(prev[u])&&prev[u]+w===ds[v]&&ds[v]<prev[v],col=on?vGreen:vSub;
  art+=(on?vPulse('M'+a+' '+b+'L'+c+' '+q,col,1.7):'')+vSolidArrow(a,b,c,q,col)+vC((x+x1)/2,(y+y1)/2,16,vPaper,col)+vT((x+x1)/2,(y+y1)/2+6,w,17,col,700)
 }
 for(let [i,[x,y]] of p.entries()){
  let found=ds[i]<prev[i];
  art+=vC(x,y,42,found?vLeaf:vPaper,found?vGreen:vFog,3)+vT(x,y-6,nodes[i],17,vSub,620)+vT(x,y+21,isFinite(ds[i])?ds[i]+' 分':'∞',20,vInk,700)
 }
 art+=vT(25,32,'第 '+s.i+' 轮',18,vInk,700,'start')+vT(575,269,'送达 o38',16,vSub,560,'end');
 return [art,ctl+'<div class="v-ops">'+button('back','退一轮',!s.i)+button('forward','传一轮消息',s.i===3,true)+'</div>','目前到 T 的最短已知用时　'+(isFinite(ds[3])?ds[3]+' 分钟':'未知'),['从食堂 S 出发，已知距离只有起点的 0。小圆圈是路程耗时，大圆圈是目前最短的累计时间。','S 同时通知 A 和 B，下一轮它们才能转发。','T 从 A 收到 4 + 1，从 B 收到 1 + 7，选 5。A 同时收到从 B 来的候选值 '+(s.w+1)+'，要到下一轮才能传给 T。',s.w<3?'S → B → A → T 更新了终点。每一轮只用上一轮的距离，不会在轮内连续走两条边。':'经 B、A 到终点要 '+(s.w+2)+' 分钟，不比原来的 5 分钟更短。'][s.i],295]
};
// 14 · compare ratios with a movable baseline
VStudio[14]=(s,e,{range,select})=>{
 const metric=select('metric',['只看点击量','看点击率']);
 const ctl=metric+(s.metric?range('percent','纵轴起点',0,0,77,'%'):range('base','纵轴起点',97,0,97));
 const vals=s.metric?[98/100*100,100/125*100]:[98,100],base=s.metric?s.percent:s.base,scale=v=>208-160*(v-base)/(100-base),unit=s.metric?'%':'';
 let art='';
 for(let i=0;i<=2;i++){
  const v=base+i*(100-base)/2,y=scale(v);
  art+=vDash('M91 '+y+'H565',vFog)+vT(77,y+6,v+unit,16,vSub,620,'end')
 }
 art+=vPath('M91 40V208H565',vSub,1.6);
 for(let [i,v] of vals.entries()){
  let x=211+i*223;
  art+=vR(x-49,scale(v),98,208-scale(v),i?vBlue:vGreen,3)+vT(x,scale(v)-11,v+unit,21,vInk,750)+vT(x,236,(i?'B':'A')+'　展示 '+(i?'125':'100')+' 次',17,vInk,620)
 }
 art+=vT(320,269,s.metric?'点击率 = 点击次数 ÷ 展示次数':'o38 来自 A 页的一次点击',16,vSub);
 return [art,ctl,s.metric?'A 的点击率高 18 个百分点':'B 只多 2 次点击，图上柱高比为 '+((100-base)/(98-base)).toFixed(2)+' 倍',s.metric?'切到比例，分母改变了结论。A 是 98/100，B 是 100/125。为同时看清两条柱子，比例图的起点最高为 77%。':'把纵轴拖到零，比较数量差与视觉差。若用柱长表达数量，应从零开始。还要追问，两个页面的展示次数相同吗？',293]
};
// 15 · choose a set of recommendations, then reveal next month's purchases
VStudio[15]=(s,e,{button,hit})=>{
 const users=['小禾','小林','小周'],items=['茶','饭','汤','面'],data=[[1,1,0,0],[1,1,1,0],[1,0,0,1]],truth=[2];
 s.pick??=[2,3];s.show??=false;
 if(e.startsWith('item')){let k=+e[4];s.pick=s.pick.includes(k)?s.pick.filter(i=>i!==k):s.pick.concat(k)}
 if(e==='reveal')s.show=!s.show;
 if(e==='neighbor')s.pick=[2];
 let tp=s.pick.filter(k=>truth.includes(k)).length,frac=(p,n)=>n?(100*p/n).toFixed(1).replace(/\.0$/,'')+'%':'未定义';
 let art=vT(27,28,'当月购买记录',16,vSub,640,'start')+vT(568,28,'o38　小禾买饭',16,vSub,560,'end');
 for(let [i,user] of users.entries())art+=vT(100,97+i*42,user,18,vInk,670,'end');
 art+=vT(100,241,'给小禾推荐',16,vInk,680,'end');
 for(let [j,item] of items.entries()){
  let x=176+j*112;
  art+=vT(x,60,item,18,vInk,650);
  for(let i=0;i<3;i++)art+=vR(x-51,72+i*42,102,37,data[i][j]?vLeaf:vPaper,5,vFog)+vT(x,97+i*42,data[i][j]?'买过':'—',16,data[i][j]?vGreen:vSub,660);
  const on=s.pick.includes(j);
  art+=hit('item'+j,'推荐'+item,x-51,210,102,50,on,vR(x-51,210,102,50,on?vGreen:vPaper,10,on?vGreen:vFog,2)+vT(x,241,on?'✓ '+item:'+ '+item,18,on?'#fff':vInk,670));
  if(s.show)art+=vT(x,290,truth.includes(j)?'下月购买':on?'未购买':'—',16,truth.includes(j)?vGreen:vSub,660)
 }
 return [art,'<div class="v-ops">'+button('neighbor','只推近邻新增的菜')+button('reveal',s.show?'隐藏下月记录':'揭晓下月记录',false,true)+'</div>',s.show?'准确率 '+frac(tp,s.pick.length)+'　召回率 '+frac(tp,1)+'　F1 '+frac(2*tp,1+s.pick.length):'已推荐 '+s.pick.length+' 项。点图中最后一行修改',s.show?'小禾下月只买了汤。命中 '+tp+' 项，预测 '+s.pick.length+' 项，实际 1 项。这里用 2 × 命中数 ÷（预测数 + 实际数）算 F1，空预测时准确率分母为零。':'以共同买过的菜品数选一位近邻，小林和小禾相同的有茶和饭。可以只推荐小林买过而小禾没买过的汤，再比较广撒网的结果。',315]
};


// A checkpoint asks the reader to reach a verifiable state in each scene.
// Count a checkpoint once, even when several different solutions work.
const vQuests=[null,
 ['让手机再重发至少两次，同时让看板只记 15 元。','增加重发次数，再用唯一的订单号识别同一笔付款。','消息可以有多份，支付事实仍只有一笔。',s=>s.replay>=2&&s.unique],
 ['让集群能执行订单统计。','选择“提交统计”，依次检查提供名称、数据和计算资源的服务。','名称、数据和计算资源都已经就绪。',s=>s.cmd===2&&s.nn&&s.dn&&s.rm],
 ['让 DN2 掉线，让客户端拿到一次成功确认。','点图里的 DN2，再沿幸存管道推进。返程也需要逐跳确认。','一个包通过两台节点写入并获得了反向确认，副本数仍需恢复。',s=>s.off.length===1&&s.off[0]===2&&s.step===4],
 ['切分点改成 60，找到恰好归右区第一行的键。','右边区间包含起点。试试把两个滑块放在同一个数字上。','o60 恰好是新分区的第一个键。',s=>s.cut===60&&s.id===60],
 ['保持两端断开，让乙停止返回旧库存。','网络不能恢复时，乙也可以选择不给出确定的库存值。','没有把旧库存当成新结果，付出的代价是读请求未成功。',s=>s.cut&&s.policy],
 ['切换到乙，让新主仍能查到 o38。','若乙没有收到付款，请重置。先把变更送到乙，再模拟故障、隔离和接管。','先追平复制进度，再隔离旧主并转移入口。',s=>s.i>=3&&s.copied],
 ['改用三个分区，只传五对记录，南窗仍为 27 元。','同一 Map 中南窗的 15 和 9 可以先加起来。','局部合并减少了传输量，按键求和的结果不变。',s=>s.slots&&s.combine],
 ['让四个容器同时运行，刚好用满两种资源。','把 8 GiB 和 4 核平均分成四份，再补齐四个任务。','内存和核心都用满了。再提交的请求只能等待。',s=>s.jobs===4&&s.mem===2&&s.cpu===1],
 ['把同一天的输入跑到第 3 次，看板仍只显示 15 元。','明细去重和覆盖当日汇总分别解决两个不同的问题。','既消除了源头重复，又保证重复执行不会放大金额。',s=>s.run>=3&&s.dedup&&s.rewrite],
 ['让 4 个输入分区按键汇到 2 个分区，点图画出阶段边界。','按窗口求和要交换数据。点击两列之间的“试画分界”。','一次 Shuffle 划成两个阶段，共 4 + 2 个任务。',s=>s.wide&&s.p===4&&s.q===2&&s.mark],
 ['先把积压堆到 10 条以上，再把它清空。','先按当前速度推进 5 秒，再让消费上限高于生产速度，并继续推进。','有了多余的消费能力，还要经过一段时间才能清空积压。',s=>s.peak>10&&s.offset===s.end],
 ['水位线到 7 分钟，让迟到的 o38 仍能修改旧窗口。','旧窗口在 5 分钟结束。清理点要严格晚于第 7 分钟。','事件仍归原窗口。延长保留时间使它有机会修正已发的结果。',s=>s.water===7&&s.late>2],
 ['找出一条让骑手在 3 分钟内到达的路线。','从 S 到 B 和从 A 到 T 各花 1 分钟。缩短中间路段并推进到第 3 轮。','S → B → A → T 比原先经过 A 的两段路径更快。',s=>s.i===3&&s.w===1],
 ['让柱长从零开始，再比较每次展示带来的点击表现。','分母是展示次数。切换到点击率，柱子的起点设为 0。','A 的总点击少两次，点击率却高出 18 个百分点。',s=>s.metric&&s.percent===0],
 ['只推荐一项，揭晓下月记录，让精确率和召回率都达到 100%。','用共同购买数寻找小禾最相似的同学，去掉小禾已买的菜。','预测集合和真实集合完全重合。这只是单个例子，要在更多用户和后续时间段验证。',s=>s.show&&s.pick.length===1&&s.pick[0]===2]
];
function vQuestPanel(n){
 const [ask,hint]=vQuests[n];
 return `<div class="v-mission"><div><span>动手目标　${two(n)}</span><b>${ask}</b></div><details><summary>给我提示</summary><p>${hint}</p></details><div class="v-achieve" aria-live="polite"></div></div>`
}
function vCheckQuest(root,n,s){
 const [,,why,win]=vQuests[n],line=root.querySelector('.v-achieve'),valid=!!win(s),got=!!S.badges?.includes(n);
 if(valid&&!got){S.badges=[...(S.badges||[]),n];save()}
 let html=valid?'✓ 目标达成。'+why:got?'✓ 此前已完成，可以换个条件继续探索。':'';
 if(valid||got)html+=' <a href="#'+(n===15?'journey/passport':'ch'+(n+1)+'/studio')+'">'+(n===15?'翻看学习记录':'下一站 · '+short[n+1])+' →</a>';
 if(line.dataset.state!==html){line.dataset.state=html;line.innerHTML=html}
}
function vPassport(){
 const seen=S.badges||[],target=chapters.find(n=>!seen.includes(n)),n=seen.length;
 return `<section class="v-receipt" id="passport" data-nav="订单存根"><div class="v-topline"><b>南窗食堂　/　订单存根</b><span>o38　·　¥15.00</span></div><h2>${n===15?'这份午餐走完了全程':'订单走过的 '+n+' 站'}</h2><p>${n===15?'从屏幕上的一笔支付到下个月的推荐，你已经完整走通 15 个实验。试着不看讲解，把每一站的作用讲给别人听。':'每完成一章主图里的动手目标，这里就会留下一枚印记。点章节编号可以直接进入实验。'}</p><div class="v-stamps">${chapters.map(j=>`<a title="${voyageArc[j-1][0]}" class="${seen.includes(j)?'v-stamped':''}" href="#ch${j}/studio" aria-label="第${j}章 ${short[j]} ${seen.includes(j)?'已完成':'待尝试'}">${vIcon(j,47)}<span>${two(j)}${seen.includes(j)?' ✓':''}</span></a>`).join('')}</div><div class="v-footer"><span>${n} / 15 站　·　本机保存</span><a href="#${target?'ch'+target+'/studio':'drills'}">${target?'前往第 '+two(target)+' 站':'进入分讲题库'} →</a></div></section>`
}
// The same controls and SVG are moved into the zoom dialog. No duplicate IDs.
let vCloseLens=()=>{};
function vLens(root,kind,anchor){
 if(!root||!anchor)return;
 const btn=document.createElement('button');
 btn.type='button';btn.className='v-lens-btn';btn.textContent='放大图解';
 anchor.append(btn);
 btn.onclick=()=>{
  vCloseLens();
  const box=document.createElement('dialog'),back=document.createComment('reading position');
  box.className='v-lens';box.setAttribute('aria-label','放大图解');
  box.innerHTML='<div class="v-lensbar"><b>'+kind+'</b><button type="button" class="v-fit" aria-pressed="false">适应宽度</button><button type="button" class="v-close" autofocus>收起 ×</button></div><div class="v-lensmain"></div>';
  root.before(back);$('#book').append(box);box.lastElementChild.append(root);
  document.documentElement.classList.add('v-in-lens');
  const fit=box.querySelector('.v-fit');
  fit.onclick=()=>fit.setAttribute('aria-pressed',box.classList.toggle('v-lensfit'));
  const close=()=>{
   if(!box.isConnected)return;
   if(box.open)box.close();back.replaceWith(root);box.remove();document.documentElement.classList.remove('v-in-lens');
   if(btn.isConnected)btn.focus({preventScroll:true});vCloseLens=()=>{}
  };
  box.oncancel=e=>{e.preventDefault();close()};
  box.querySelector('.v-close').onclick=close;box.onclick=e=>{if(e.target===box)close()};
  vCloseLens=close;box.showModal()
 }
}
