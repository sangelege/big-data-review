// Run with node tests/check.mjs. No live account, network or dependencies needed.
import {readFileSync} from 'node:fs';
import {runInNewContext,Script} from 'node:vm';
import assert from 'node:assert/strict';

const read=file=>readFileSync(new URL('../'+file,import.meta.url),'utf8');
const index=read('classic.html'),bundle=['chapters','practice','focus-data','focus','voyage-data','voyage-art','voyage-films','voyage'].map(n=>read('assets/'+n+'.js')).join('\n');
for(const doc of [index,read('hdfs.html')]){
 const paths=Array.from(doc.matchAll(/<script src="\.\/(assets\/[a-z-]+\.js)/g),m=>m[1]);
 new Script(paths.map(read).join('\n'));
 assert(doc.includes("connect-src 'none'"));
 assert(!/<(script|img|iframe)\b[^>]+src="https?/.test(doc));
 for(let [,file] of doc.matchAll(/(?:src|href)="\.\/(assets\/[a-z.-]+)/g))assert(read(file).length>0)
}
const checked=runInNewContext(bundle+`
const short=C.map(x=>x?.title),esc=String,chapters=C.slice(1).map((_,i)=>i+1);
({vQuests,vHandout,C,Q,focusBank,lessons,lessonBank,vTraces,vFormulas,vFilmDraw,VStudio,voyageSources,vPanel,vVariant,vEquation,FocusTopics})
`,{deviceKit:{}},{timeout:5000});
const {C,Q,lessons,focusBank,lessonBank,vTraces,vFormulas,vFilmDraw,VStudio,voyageSources,vPanel,vVariant,vEquation,FocusTopics}=checked;
assert.equal(C.length,16);
assert.equal(checked.vQuests.length,16);
const handout=checked.vHandout();
assert.equal(handout.match(/^### \d\d-\d\d/gm).length,135);
assert.equal(handout.match(/^\*\*\d．[A-D]\*\*/gm).length,675);
assert(!/undefined|NaN|<script/.test(handout));
assert.equal(C.slice(1).flatMap(c=>c.sections).length,113);
assert.equal(lessons.size,135);
assert.equal(vTraces.length,135);
assert.equal(vFormulas.length,135);
assert.equal(VStudio.length,16);
assert.equal(lessonBank.length,675);
assert.equal(focusBank.length,60);
assert.equal(FocusTopics.length,12);
assert.equal(Q.length,65);
let frames=0,labChecks=0;
for(let [id,f] of lessons){
 const j=(f.n-1)*9+f.k-1;
 assert(C[f.n]?.sections[f.part-1],id);
 assert.equal(f.stages.length,6);assert.equal(f.say.length,6);assert(f.say.every(p=>p.length>8));
 assert.equal(vTraces[j].length,6);
 assert.equal(f.items.length,5);
 assert.equal(f.calc.toString().split('=>')[1],vFormulas[j]);
 const plots=new Set();
 for(let i=0;i<6;i++){
  const pic=vFilmDraw(f,i);
  assert(!/(NaN|undefined|Infinity|<script)/.test(pic),id);
  plots.add(pic.replace(/<title>.*?<\/title>/,'').replace(/aria-label=".*?"/,''));
  assert(f.stages[i].every(Boolean));frames++
 }
 assert(plots.size>=4,id+' requires several distinct visible states');
 const [[,a,x,l],[,b,y,m]]=f.inputs;
 assert(a>=l&&a<=x&&b>=m&&b<=y&&x>l&&y>m);
 const ranges=f.inputs.map(([,d,max,min])=>Array.from(new Set([min,max,d,...Array.from({length:17},(_,i)=>min+Math.round(i*(max-min)/16))])));
 for(let a of ranges[0])for(let b of ranges[1]){
  const v=f.calc(a,b);
  assert(Number.isSafeInteger(v),id+' '+a+','+b);
  assert(vEquation(f,a,b).endsWith(' = '+v));labChecks++
 }
 const seed=14027*f.n+829*f.k,first=vVariant(f,seed,[f.base]),second=vVariant(f,seed+419,[f.base,first]);
 assert.equal(+f.items[3].a['ABCD'.indexOf(f.items[3].key)],first[2]);
 assert.equal(+f.items[4].a['ABCD'.indexOf(f.items[4].key)],second[2]-first[2]);
 for(let k=0;k<3;k++)assert.equal(f.items[k].a['ABCD'.indexOf(f.items[k].key)],f.questions[k][1])
}
const ids=new Set();
for(let q of [...Q,...focusBank,...lessonBank]){
 assert(!ids.has(q.id)&&q.why&&q.q&&q.key,q.id);ids.add(q.id);
 assert.equal(new Set(q.a).size,q.a.length,q.id);
 assert(q.a.every(Boolean)&&[...q.key].every(t=>q.a['ABCD'.indexOf(t)]),q.id)
}
for(let n=1;n<=15;n++){
 assert.equal(typeof VStudio[n],'function');
 assert.equal(lessonBank.filter(q=>q.n===n).length,45)
}
for(const f of FocusTopics)assert([...lessons.values()].some(it=>it.n===f.n&&f.at.includes(it.part)),f.title);
const clips=voyageSources.flatMap(x=>x.videos);
for(const [bv,p,t,title,seconds] of clips)assert(/^BV[a-z0-9]+$/i.test(bv)&&p>=1&&t>=0&&seconds>t,title);
assert.equal(new Set(clips.map(([bv,p,t])=>[bv,p,t].join('-'))).size,66);
for(const f of lessons.values()){
 const starred=FocusTopics.some(t=>t.n===f.n&&t.at.includes(f.part));
 if(starred||f.k===1)assert(vPanel.has(f.n*100+f.k),f.route+' illustrated example')
}
const uniqueClips=new Set(clips.map(([bv,p])=>bv+'-'+p)).size;
console.log({chapters:15,lessons:lessons.size,frames,specialPlates:vPanel.size,labChecks,publicObjectiveQuestions:ids.size,focusTopics:FocusTopics.length,links:clips.length,uniqueClips});
