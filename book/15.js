/* Interactive examples for Chapter 15 */

(()=>{
const E=id=>document.getElementById(id);
Book.play('trace15',[
 {name:'三条合成一项',steps:[
 ['散在不同位置','用户 02 的收藏与两次点击来自三行不同记录，事件编号也不同。',0],
 ['先辨认事件','e07、e08、e09 都是合法独立动作。只因为品牌相同就删行，会丢失偏好证据。',1],
 ['按用户与品牌分组','将三项都送到键 02/33，下游才看得见这组的全部贡献。',2],
 ['分别计算','收藏基础分 20，两次点击各 3，均在七天内，翻倍后为 40、6、6。这里分数都乘了十。',3],
 ['合计后再筛选','整数和为 52。大于 50，写入一次 02/33。',4]
 ]},
 {name:'重传的那一项',steps:[
 ['检查两个位置','两行都说用户 04 收藏了品牌 11。还要检查动作身份。',0],
 ['编号和内容都相同','两条记录属于同一事件 e11。保留第一次，另一条归为重传。',1],
 ['按用户与品牌分组','键 04/11 只接收一次有效收藏。',2],
 ['只计算一次','收藏 20 分乘 2 得 40。若误收重传就会得 80。',3],
 ['判断是否入选','40 没有大于 50。暂不推荐 04/11，保留该组得分供核查。',4]
 ]}
],(n,i,j)=>{
const codes=j?['e11','e11']:['e07','e08','e09'];
const values=j?[40]:[40,6,6];
return '<div class="queue15">'+codes.map((x,k)=>'<span class="'+(n?j&&k?'cut15':'hit15':'')+'">'+x+'</span>').join('')+'</div>'+Book.table([['处理动作','留下的证据'],['有效事件数',n?values.length:'待检查'],['聚合键',n<2?'—':j?'04 / 11':'02 / 33'],['整数贡献',n<3?'—':values.join(' + ')],['门槛判定',n<4?'—':j?'40　未入选':'52　入选']])
});
const files={history15:'history.csv',future15:'future.csv',program15:'brands.py'};
function download(name,data){
 let url=URL.createObjectURL(new Blob([data],{type:'text/plain;charset=utf-8'}));
 let a=document.createElement('a');a.download=name;a.href=url;document.body.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),10000);
}
document.querySelectorAll('[data-file15]').forEach(b=>b.onclick=()=>{const id=b.dataset.file15;download(files[id],E(id).textContent.trim()+'\n')});
const parse=id=>E(id).textContent.trim().split(/\r?\n/).slice(1).map(l=>l.split(','));
const raw=parse('history15'),weights=[3,50,30,20],seen=new Set();
const past=raw.filter(([id,u,d,a])=>{if(seen.has(id)||!['0','1','2','3'].includes(a))return false;seen.add(id);return true});
const truth=new Set(parse('future15').filter(x=>x[3]==='1').map(x=>x[1]+'/'+x[4]));
const key=E('days15'),threshold=E('threshold15'),ge=E('ge15'),model=E('model15');
let fault='',output='';
function report(chosen){
 const pred=Array.from(chosen).sort(),hit=pred.filter(x=>truth.has(x)),fp=pred.filter(x=>!truth.has(x)),fn=Array.from(truth).filter(x=>!chosen.has(x)).sort();
 const p=pred.length,t=truth.size,h=hit.length;
 const ratio=(a,b)=>b?(a/b).toFixed(4):'无定义';
 return ['预测 '+p+'　真实 '+t+'　命中 '+h,'精确率 '+ratio(h,p)+'　召回率 '+ratio(h,t)+'　F1 '+ratio(2*h,p+t),'命中　'+(hit.join('、')||'无'),'误报　'+(fp.join('、')||'无'),'漏报　'+(fn.join('、')||'无')];
}
function run(){
 E('kd15').textContent=key.value;E('wd15').textContent=(threshold.value/10).toFixed(1);
 const points=new Map(),a=new Set(),b=new Set();
 for(const [id,u,d,act,brand] of fault==='repeat'?[...past,past.find(r=>r[0]==='e11')]:past){
 const k=u+'/'+brand,age=(Date.UTC(2025,4,1)-Date.parse(d+'T00:00:00Z'))/86400000;
 const fresh=age<=+key.value;
 if(act==='1')a.add(k);if(fresh)b.add(k);
 points.set(k,(points.get(k)||0)+weights[+act]*(fresh?2:1))
 }
 if(fault==='early')truth.forEach(k=>a.add(k));
 const selected=new Set(),rows=[['编号对','分数','赞成者','预测']];
 for(const k of Array.from(new Set([...points.keys(),...a])).sort()){
 const v=points.get(k)||0,A=a.has(k),B=b.has(k),C=points.has(k)&&(ge.checked?v>=+threshold.value:v>+threshold.value);
 const votes=(A?'A':'')+(B?'B':'')+(C?'C':'');
 const yes=({A,B,C,U:A||B,I:A&&B,V:votes.length>=2})[model.value];
 if(yes)selected.add(k);
 rows.push([k,points.has(k)?(v/10).toFixed(1):'无历史',votes||'—',yes?'选中':'—']);
 }
 E('notice15').dataset.state=fault?'error':'normal';
 E('notice15').textContent=fault==='repeat'?'错误试验　多计一次 e11，影响 C 的得分。':fault==='early'?'错误试验　把真实购买泄漏给 A，其他规则仍只看历史。':'按历史预测，先累计，后筛选。';
 E('calc15').innerHTML=Book.table(rows);
 E('bench15').innerHTML=report(selected).map((v,i)=>'<p>'+(i===1?'<span>'+v+'</span>':v)+'</p>').join('');
 const lines=new Map();for(const k of selected){const [u,brand]=k.split('/');if(!lines.has(u))lines.set(u,[]);lines.get(u).push(brand)}
 output=Array.from(lines,([u,brands])=>u+'\t'+brands.join(',')).join('\n');
 E('export15').disabled=E('copy15').disabled=!!fault;
 E('tune15').querySelectorAll('[data-bug15]').forEach(bt=>bt.setAttribute('aria-pressed',String(bt.dataset.bug15===(fault||'clear'))))
}
key.oninput=threshold.oninput=ge.onchange=model.onchange=run;
E('tune15').querySelectorAll('[data-bug15]').forEach(bt=>bt.onclick=()=>{fault=bt.dataset.bug15==='clear'?'':bt.dataset.bug15;run()});
E('defaults15').onclick=()=>{fault='';key.value=7;threshold.value=50;ge.checked=false;model.value='C';run()};
E('export15').onclick=()=>download('prediction.txt',output?output+'\n':'');
const area=E('input15'),status=E('verdict15'),initial=area.value;
function check(){
 const value=area.value.replace(/\r/g,'').replace(/\n$/,''),users=new Set(),pred=new Set();
 const lines=value===''?[]:value.split('\n');
 const error=(n,s)=>{status.dataset.state='error';status.textContent='第 '+(n+1)+' 行　'+s};
 for(let i=0;i<lines.length;i++){
 const parts=lines[i].split('\t');
 if(parts.length!==2)return error(i,'检查用户与品牌之间是否恰好有一个制表符。');
 const [u,v]=parts;if(!/^\d{2}$/.test(u))return error(i,'用户编号应是两位数字，保留开头的 0。');
 if(users.has(u))return error(i,'一位用户只能占一行，请先合并品牌。');users.add(u);
 for(const b of v.split(',')){
 if(!/^\d{2}$/.test(b))return error(i,'每个品牌限两位数字。检查空格、空项和英文逗号。');
 if(pred.has(u+'/'+b))return error(i,'同一用户下有重复品牌，请删去重复的一项。');
 pred.add(u+'/'+b)
 }}
 status.dataset.state='normal';status.textContent=report(pred).join('\n');
}
E('copy15').onclick=()=>{area.value=output;check();area.focus();E('accept15').scrollIntoView({block:'center'})};
E('tab15').onclick=()=>{area.setRangeText('\t',area.selectionStart,area.selectionEnd,'end');area.focus();status.textContent='已插入制表符，请核验。'};
E('broken15').onclick=()=>{area.value='01\t11,22,22\n02\t33';check()};
E('restore15').onclick=()=>{area.value=initial;check()};
E('check15').onclick=check;area.oninput=()=>{status.dataset.state='normal';status.textContent='内容已改变，点“核验名单”重新计算。'};
run();check();
})();
