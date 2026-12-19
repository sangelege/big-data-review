/* Interactive examples for Chapter 14 */

(()=>{
const E=id=>document.getElementById(id),who=[...'甲乙丙丁戊'],titles=[...'ABCD'];
const sides=[[[1,1,0,0],[1,1,1,0]],[[1,1,1,0,1],[0,0,1,1,1]]];
Book.play('compare14',[
{name:'比较甲乙',steps:[['读第一行','甲读了 A 和 B。填 1 的位置就是集合里的成员。',1],['再读乙','乙比甲多读了 C。先不要把两个 1 相加。',2],['圈出共同项','上下都有 1 的只有 A 和 B，交集大小为 2。',3],['补齐并集','A、B、C 至少一边读过。D 两边都空。相似度是 2/3。',4]]},
{name:'比较 A、D',steps:[['沿 A 列往下读','甲、乙、丙、戊完整读过 A。每个位置代表一个读者。',1],['沿 D 列往下读','丙、丁、戊完整读过 D。',2],['圈出共同读者','丙、戊读过两本，交集大小为 2。',3],['补齐并集','五位读者都至少读过其中一本。相似度为 2/5。',4]]}
],(n,i,b)=>{
const [x,y]=sides[b],names=b?who:titles;
const a=[b?'A':'甲',...x],c=[b?'D':'乙',...y];
return Book.table([[b?'书':'人',...names],a,n>1?c:[c[0],...names.map(()=> '·')]])+'<div class="circles14">'+names.map((s,k)=>'<span class="'+(n>=3&&x[k]&&y[k]?'i14':n===4&&(x[k]||y[k])?'u14':'')+'">'+s+'</span>').join('')+'</div><div class="response">'+['','先列出第一组','找出两边都出现的成员','交集　2','交集 2 ÷ 并集 '+(b?5:3)][n]+'</div>'
});
const start=()=>['1100','1110','1001','0101','1001'].map(v=>[...v].map(Number));
let matrix=start();
const k=E('k14');
function sim(a,b){let m=0,n=0;a.forEach((v,i)=>{m+=v*b[i];n+=Math.max(v,b[i])});return n?m/n:0}
function votes(){
 E('kv14').textContent=k.value;
 const neighbors=matrix.map((r,i)=>[i,sim(r,matrix[0])]).filter(([i,w])=>i&&w>0).sort((a,b)=>b[1]-a[1]||a[0]-b[0]).slice(0,+k.value);
 const col=i=>matrix.map(row=>row[i]);
 const known=titles.map((v,i)=>i).filter(i=>matrix[0][i]);
 const scores=titles.map((v,i)=>[v,neighbors.reduce((s,[j,w])=>s+w*matrix[j][i],0),known.reduce((s,j)=>s+sim(col(j),col(i)),0)]).filter((v,i)=>!matrix[0][i]);
 const best=i=>{let m=Math.max(0,...scores.map(v=>v[i]));return m===0?'证据不足':scores.filter(v=>Math.abs(v[i]-m)<1e-9).map(v=>v[0]).join('、')};
 E('votes14').innerHTML='<p>邻居与权重　'+(neighbors.map(([i,w])=>who[i]+' '+w.toFixed(3)).join('　')||'暂无')+'</p>'+(scores.length?Book.table([['候选','读者投票','物品相似度之和'],...scores.map(([v,a,b])=>[v,a.toFixed(3),b.toFixed(3)]),['首选',best(1),best(2)]]):'<p>甲已全部读过，暂无未读候选。</p>');
 E('matrix14').querySelectorAll('button').forEach((b,n)=>{let i=Math.floor(n/4),j=n%4,v=matrix[i][j];b.textContent=v;b.setAttribute('aria-pressed',String(!!v));b.setAttribute('aria-label',who[i]+'读完'+titles[j])});
}
E('matrix14').innerHTML='<table class="simple"><thead><tr><th>读者</th>'+titles.map(x=>'<th>'+x+'</th>').join('')+'</tr></thead><tbody>'+who.map(v=>'<tr><th>'+v+'</th>'+titles.map(()=>'<td><button></button></td>').join('')+'</tr>').join('')+'</tbody></table>';
E('matrix14').querySelectorAll('button').forEach((b,n)=>b.onclick=()=>{const i=Math.floor(n/4),j=n%4;matrix[i][j]=1-matrix[i][j];votes()});
k.oninput=votes;E('reset14').onclick=()=>{matrix=start();k.value=2;votes()};votes();
const old=E('old14'),next=E('new14');
function mix(){
 const p=+old.value,q=+next.value;
 E('ov14').textContent=p+'%';E('nv14').textContent=q+'%';
 const part=(x,r,name)=>'<div class="legend14">'+name+'　手机 '+x*10+' 次 · 电脑 '+(100-x)*10+' 次</div><div class="strips"><span style="width:'+x+'%;background:#285c99"></span><span style="width:'+(100-x)+'%;background:#3c887a"></span></div><div class="legend14">命中　'+Math.round(x*r/10)+' + '+Math.round((100-x)*(r+20)/10)+' = '+Math.round((r+20-.2*x)*10)+' 次</div>';
 E('parts14').innerHTML='<p class="legend14">每条共 1,000 次，左侧为手机，右侧为电脑。</p>'+part(p,10,'旧版')+'<hr>'+part(q,8,'新版');
 const a=30-.2*p,b=28-.2*q;
 E('answer14').textContent='旧版 '+a+'%，新版 '+b+'%。'+(a===b?'两版合计相同。':'新版'+(a>b?'低':'高')+Math.abs(a-b)+' 个百分点。');
}
old.oninput=next.oninput=mix;
E('mix14').querySelectorAll('[data-match]').forEach(bt=>bt.onclick=()=>{let v=+bt.dataset.match;old.value=v===2?50:80;next.value=v===2?50:v===1?80:20;mix()});mix();
function axis(mode){
 const dot=mode==='points',base=mode==='0'?0:16,top=base?24:24;
 const bar=(label,v)=>{const x=(v-base)/(top-base)*100;return '<div class="legend14">'+label+'　'+v+'%</div><div class="strips">'+(dot?'<i style="left:'+x+'%"></i>':'<span style="width:'+x+'%;background:#388273"></span>')+'</div>'};
 E('axisplot14').innerHTML='<div class="scale14">'+[0,1,2,3,4].map(i=>'<span>'+(base+i*(top-base)/4)+'%</span>').join('')+'</div>'+bar('旧版',20)+bar('新版',18);
 E('axisnote14').textContent=dot?'比较两个点，横轴 16% 至 24%，相差 2 个百分点。':base?'截断示例。可见长度为 4 比 2，会夸大差异。':'零基线下长度为 20 比 18，约为 1.11 比 1。';
 E('axis14').querySelectorAll('[data-axis]').forEach(bt=>bt.setAttribute('aria-pressed',String(bt.dataset.axis===mode)));
}
E('axis14').querySelectorAll('[data-axis]').forEach(bt=>bt.onclick=()=>axis(bt.dataset.axis));axis('0');
})();
