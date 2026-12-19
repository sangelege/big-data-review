/* Interactive examples for Chapter 12 */

(()=>{
const E=id=>document.getElementById(id);
const obs=[['山','01',2],['河','01',5],['山','03',3],['山','04',4]];
Book.play('key12',['按站号','按分钟'].map((name,k)=>({name,steps:[['准备空表','看清键取哪一列，再想第二行会不会落到第一行的格子。',0],...obs.map(([s,m,n],i)=>[s+'站　10:'+m,'新增 '+n+' 次，找到键“'+obs[i][k]+'”的已有小计再加。',i+1]),['核对结果',k?'01 分包括两个地方，7 表示这分钟上报的总次数。':'山站累计 9 次，河站累计 5 次。',5]]})),(n,i,k)=>{
 const map=new Map();
 obs.slice(0,n).forEach(v=>map.set(v[k],(map.get(v[k])||0)+v[2]));
 return Book.table([['流入','站','分','次数'],...obs.map((v,h)=>[h===n-1?'→':h<n?'已收':'等待',...v])])+'<p>↓　keyBy　'+(k?'分钟':'站号')+'</p>'+Book.table([['键','累计次数'],...(map.size?[...map]:[['—','—']])])
});
let width=5;const input=E('minute12');
function bands(){
 const t=+input.value,step=width===5?5:width===6?2:4,s0=Math.floor((t-width)/step)*step,end=Math.floor(t/step)*step+step;
 E('m12').textContent=t;
 let rows='',hits=0;
 for(let s=s0;s<=end;s+=step){
 const ok=s<=t&&t<s+width;hits+=+ok;
 rows+='<div class="wwrow '+(ok?'hit':'')+'"><b>['+s+', '+(s+width)+')'+(ok?' ✓':'')+'</b><div><span style="left:'+((s-s0)*100/(end+width-s0))+'%;width:'+(width*100/(end+width-s0))+'%;background:'+(ok?'#43877b':'#a7b7ba')+'"></span><i style="left:'+((t-s0)*100/(end+width-s0))+'%"></i></div></div>'
 }
 E('bands12').innerHTML=rows;
 E('wnote12').textContent='刻度 '+t+' 落入 '+hits+' 扇窗。'+(hits===0?'它位于空档中。':'检查右端恰好等于 '+t+' 的那一行是否被排除。');
 E('win12').querySelectorAll('[data-win]').forEach(b=>b.setAttribute('aria-pressed',String(width===+b.dataset.win)));
}
input.oninput=bands;E('wr12').onclick=()=>{input.value=4;width=5;bands()};E('win12').querySelectorAll('[data-win]').forEach(b=>b.onclick=()=>{width=+b.dataset.win;bands()});bands();
let logs=[];
function rain(){
 let a=7,b=3,d=false,side=false,sum=5,published=[];
 for(const v of logs){
 const old=Math.min(a,b);
 if(v==='a')a++;else if(v==='b')b++;else if(v==='d'){d=true;if(old>=7)side=true;else{sum+=4;if(old>=5)published.push(sum)}}else b=+v;
 if(old<5&&Math.min(a,b)>=5)published.push(sum)
 }
 const w=Math.min(a,b),f=n=>'10:'+String(n).padStart(2,'0');
 E('progress12').innerHTML=[['甲',a],['乙',b],['合并',w]].map(([k,n])=>'<div class="wwrow"><b>'+k+' '+f(n)+'</b><div><span style="width:'+n*10+'%;background:'+(k==='合并'?'#07695e':'#7497ab')+'"></span></div></div>').join('')+Book.table([['第一窗','进展'],['受管小计',w>=7?'已清理':sum+' 次'],['历次发布',published.length?published.map(v=>(v/10).toFixed(1)).join(' → ')+' 毫米':'未发布'],['旁路',side?'d 共 4 次':'空']]);
 E('rnote12').textContent=side?'d 已送复核，当前屏幕仍为 0.5 毫米。':w>=7?'此窗停止接收，最后一次发布仍可查询。':w>=5?'已发布，水位线到 07 前还可接收 d。'.replace('还可接收 d',d?'仍可更新':'还可接收 d'):'第一窗仍在等合并进度。';
 E('rain12').querySelectorAll('[data-water]').forEach(bt=>{let v=bt.dataset.water;bt.disabled=({a:a>=10,b:b>=10,5:b>=5,7:b>=7,d,undo:!logs.length})[v]||false});
}
E('rain12').querySelectorAll('[data-water]').forEach(bt=>bt.onclick=()=>{let v=bt.dataset.water;if(v==='undo')logs.pop();else if(v==='reset')logs=[];else logs.push(v);rain()});rain();
const intro=[
 ['甲送来 2','两条输入的位置都从 0 编起。甲的第一条已处理。',[1,0,2,0]],
 ['甲屏障先到','暂缓处理甲后面的 4，乙仍可继续。',[2,0,2,0]],
 ['乙送来 3','先把属于本次快照的 3 加进去。',[2,1,5,0]],
 ['乙屏障到达','两边都恰好处理完第一条。假定协调端随后确认这次检查点已完成。',[2,2,5,1]],
 ['甲继续送来 4','工作中的小计已是 9，保存的那份仍是 5。',[3,2,9,1]]
];
Book.play('barrier12',[{name:'正常运行',steps:[...intro,['乙送来 1','工作小计变成 10。保存的是过去的一个一致位置。',[3,3,10,1]]]},{name:'中途断电',steps:[...intro,['恢复最近完成的点','工作小计退到 5。甲和乙都从位置 1 重新取，甲的 4 要再算一次。',[2,2,5,1]],['甲重读 4','第二次执行这条记录，状态中的贡献仍只有一次。',[3,2,9,1]],['最后读乙的 1','得到 10，与不中断的结果相同。',[3,3,10,1]]]}],([a,b,sum,cp])=>{
 const line=(s,n,l)=>'<div class="flow12">'+s+' → '+l.map((v,i)=>'<i class="'+(i<n?'seen':i===2&&n===2&&!cp?'hold':'')+'">'+v+'</i>').join('')+'　'+(n===2&&!cp?'等乙':'已读 '+(n===3?2:+(n>0)))+'</div>';
 return line('甲',a,[2,'┃',4])+line('乙',b,[3,'┃',1])+Book.table([['累计','次数'],['工作中',sum],['检查点',cp?'5，甲乙下次均从 1 读':'等待对齐']])
});
})();
