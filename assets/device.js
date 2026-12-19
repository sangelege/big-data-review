/* The book never sends the chosen file anywhere. Only validated text and numeric fields are used. */
const deviceKit=(()=>{
 const key="bigdata-guide.local.v1",opt="bigdata-guide.mode",currentHDFS=location.pathname.endsWith('/hdfs.html');
 const text=(s,m=1600)=>typeof s==='string'&&s.trim().length>0&&s.length<=m;
 const spans=[0,9,9,8,9,8,8,9,8,6,8,6,6,6,6,7],natural=(x,max)=>Number.isInteger(x)&&x>0&&x<=max;
 function validate(data){
  if(data?.format!=="BigDataStudy.Local.v1"||!Array.isArray(data.questions)||!Array.isArray(data.subtitles))throw Error("请选用配套的本机导入文件。学习记录请从右上角的学习记录入口导入。");
  const seen=new Set(),suite=data.questions,cc=data.subtitles,fail=()=>{throw Error("文件中有缺失或格式不正确的题目或字幕。未替换现有资料。")};
  if(suite.length!==143||cc.length!==9)fail();
  const questions=suite.map(x=>{
   if(!x||!natural(x.n,14)||!natural(x.i,43)||!natural(x.part,spans[x.n])||typeof x.m!=="boolean"||typeof x.id!=="string"||seen.has(x.id)||x.id!==String(x.m?15:x.n).padStart(2,'0')+'-'+String(x.i).padStart(2,'0')||!['单选','多选','判断'].includes(x.t)||x.v!==(x.t==='多选'?3:2)||!text(x.q)||!text(x.why,4000)||x.note!=null&&!text(x.note,4000)||!Array.isArray(x.a)||x.a.length!==(x.t==='判断'?2:4)||!x.a.every(v=>text(v))||!text(x.key,4)||!/^A?B?C?D?$/.test(x.key)||x.key.length>(x.t==='多选'?4:1)||x.t==='判断'&&/[CD]/.test(x.key))fail();
   seen.add(x.id);let {n,i,id,m,part,t,v,q,why,note,a,key}=x;return {n,i,id,m,part,t,v,q,why,note,a,key}
  });
  const paper=questions.filter(q=>q.m);if(paper.length!==43||paper.reduce((s,x)=>s+x.v,0)!==100||paper.some((q,i)=>q.i!==i+1||q.t!==(i<16?'单选':i<30?'多选':'判断')))fail();
  const subtitles=cc.map(c=>{
   if(!Array.isArray(c)||!c.length||c.length>4000)fail();
   return c.map(x=>{
    if(!Array.isArray(x)||x.length!==3||!Number.isFinite(x[0])||!Number.isFinite(x[1])||x[0]<0||x[1]<x[0]||x[1]>18000||!text(x[2],1000))fail();
    return x
   })
  });return {format:data.format,questions,subtitles}
 }
 const get=(persistent,k=key)=>{try{return (persistent?localStorage:sessionStorage).getItem(k)}catch{return null}};
 let saved=false,mine=null;
 for(let keep of [false,true]){try{const raw=get(keep);if(raw){mine=validate(JSON.parse(raw));saved=keep;break}}catch{}}
 const personal=!!mine&&get(false,opt)!=='basic';
 const el=id=>document.getElementById(id);
 function refresh(){location.reload()}
 function show(){
  const box=el('deviceBox'),info=el("devicePanel"),p=el('popup');if(p?.open)p.close();
  const message=mine?`<div class="devtip"><b>已载入 143 道题和 9 集字幕</b><p>${saved?'资料保存在本机当前浏览器。':'资料保存在当前标签页的会话中。'}${personal?'已切换为本机题库。':'正在使用公开题库。'}</p></div>
  <div class="device-row"><button id="swapMode" class="primary">${personal?'切到自编题库':'使用本机题库'}</button><button id="discardPack">移除本机资料</button></div>`:'<p>本书自带 15 章、实验、自编题和练习卷。有配套文件时，可以在本机切换到另一套题库，解锁 HDFS 分册的字幕检索。</p>';
  info.innerHTML=message+`<div class="devpick"><b>${mine?'重新选择资料':'导入题库与字幕'}</b><p>在这台设备上选择 <strong>图解大数据-本机导入.json</strong>，导入成功后页面会刷新。</p><label><input id="rememberKit" type="checkbox" ${saved?'checked':''}> 在这台设备的浏览器中保留资料</label><p class="explain">默认仅在当前标签页使用。共用设备请勿勾选，离开前可主动移除。题目与字幕只在浏览器中读取，不会上传到网站。</p><input id="kitFile" type="file" accept=".json,application/json" hidden><button id="pickKit" class="primary">选择本机文件</button> <span role="status" id="devStatus"></span></div><p class="explain">两套题库分别记录答题进度，已读章节、实验和主观题草稿共用。学习记录可以单独导出。</p>
   <div class="device-row">${currentHDFS?'<a href="./index.html#practice">回到习题中心</a>':'<a href="#practice" id="devPractice">习题中心</a>'}<a href="./hdfs.html#ch1">HDFS 分册</a></div>`;
  if(el('devPractice'))el('devPractice').onclick=()=>box.close();
  if(mine){
   el('swapMode').onclick=()=>{try{sessionStorage.setItem(opt,personal?'basic':'mine');refresh()}catch{el('devStatus').textContent="请允许此站保存本机数据。"}};
   el('discardPack').onclick=()=>{el('discardPack').hidden=true;
    const confirm=document.createElement('div');confirm.className="devtip";confirm.innerHTML='<p>将移除本浏览器保存的配套题库和字幕，保留原文件和学习记录。其他已经打开的标签页请关闭或刷新。</p><div class="device-row"><button id="dropYes">确认移除</button><button id="dropNo">取消</button></div>';el('discardPack').parentElement.after(confirm);
    el('dropNo').onclick=()=>{confirm.remove();el('discardPack').hidden=false};
    el('dropYes').onclick=()=>{try{sessionStorage.removeItem(key);sessionStorage.removeItem(opt);localStorage.removeItem(key);refresh()}catch{el("devStatus").textContent="浏览器未允许移除，请检查站点权限。"}}
   }
  }
  el('pickKit').onclick=()=>el('kitFile').click();
  el('kitFile').onchange=async event=>{
   const f=event.target.files?.[0];if(!f)return;
   const status=el('devStatus');
   try{
    if(f.size>1600000||!f.name.toLowerCase().endsWith('.json'))throw Error("请选用小于 1.6 MB 的配套 JSON 文件。");
    const clean=validate(JSON.parse((await f.text()).replace(/^\uFEFF/,''))),keep=el('rememberKit').checked;
    let storage=keep?localStorage:sessionStorage;
    storage.setItem(key,JSON.stringify(clean));
    (keep?sessionStorage:localStorage).removeItem(key);sessionStorage.setItem(opt,'mine');
    status.textContent="资料已在本机载入。";refresh()
   }catch(e){status.textContent=e instanceof SyntaxError?'无法读取这个 JSON 文件。请检查文件是否完整。':e instanceof DOMException?'浏览器未允许保存资料，请检查本机存储权限或空间。':e.message;event.target.value=''}
  };
  if(!box.open)box.showModal()
 }
 const tag=document.getElementById("devTag");if(tag)tag.textContent=mine?(personal?'本机题库':'本机资料'):'本机导入';
 document.querySelectorAll('[data-device]').forEach(x=>x.onclick=show);
 el('exitDevice').onclick=()=>el("deviceBox").close();
 document.addEventListener('click',e=>{if(e.target.closest('[data-kit-open]')){e.preventDefault();show()}});
 window.addEventListener("pageshow",e=>{if(e.persisted&&(Boolean(get(false)||get(true))!==Boolean(mine)||(Boolean(mine)&&get(false,opt)!=='basic')!==personal))refresh()});
 window.addEventListener("storage",e=>{if(e.key===key&&saved&&e.newValue!==e.oldValue)refresh()});
 return {show,personal,questions:personal?mine.questions:null,subtitles:mine?.subtitles||null}
})();
