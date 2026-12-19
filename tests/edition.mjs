// Offline regression checks for the continuous-reading edition. Run from any directory.
import { readFileSync, existsSync } from 'node:fs';
import { runInNewContext, Script } from 'node:vm';
import assert from 'node:assert/strict';
const root = new URL('../',import.meta.url);
const read=p=>readFileSync(new URL(p,root),'utf8');
const ctx={window:{}};
runInNewContext(read('book/lookup.js'),ctx);
const {exerciseIndex:ex, readIndex:idx}=ctx.window;
assert.equal(new Set(ex.map(q=>q[0])).size,ex.length);
assert.equal(new Set(idx.map(r=>r[0]+'#'+r[2])).size,idx.length);
let checks=0,videos=0,sources=0,figures=0,topics=0;
const course=new Map();
for(let i=1;i<=15;i++){
 let id=String(i).padStart(2,'0'),path='book/'+id+'.html',doc=read(path);
 let ids=Array.from(doc.matchAll(/\sid="([^"]+)"/g),m=>m[1]);
 assert.equal(ids.length,new Set(ids).size,path+' duplicate id');
 course.set(path,ids);
 assert(doc.includes('data-chapter="'+i+'"'));
 let list=idx.filter(r=>r[0]===i),tasks=ex.filter(q=>q[1]===id);
 assert(list.length>=7 && tasks.length>=5,path);
 for(const [,name,key,label,body] of list){
  assert(name&&label&&body.trim()&&ids.includes(key),path+' '+key)
 }
 for(const [key,,title] of tasks)assert(title&&ids.includes(key),key);
 assert.equal(tasks.length,(doc.match(/class="problem"/g)||[]).length);
 assert.equal(!!doc.match(/class="flag"/),[2,3,5,7,10].includes(i),path);
 topics+=(doc.match(/class="flag"/g)||[]).length;
 videos+=(doc.match(/href="https:\/\/www\.bilibili\.com\/video\/BV/g)||[]).length;
 sources+=(doc.match(/href="https:\/\//g)||[]).length;
 figures+=(doc.match(/<figure\b/g)||[]).length;
 const code=read('book/'+id+'.js');
 assert(code.includes('Book.play(')||id==='03');
 assert(!/\b(?:eval|fetch|XMLHttpRequest|sendBeacon)\s*\(/.test(code),path);
 assert(!/\/\/localhost:19\d{3}|[a-z]:[\\/]Users[\\/]|[?&](?:cpi|clazzid|courseid|vd_source)=/i.test(doc+code),path);
}
assert.equal(ex.length,91);assert(videos>=75);assert(topics>=12);
for(const f of ['shared','legacy','00',...Array.from({length:15},(_,i)=>String(i+1).padStart(2,'0'))])new Script(read('book/'+f+'.js'),{filename:f});
for(const p of ['index.html',...course.keys()]){
 const doc=read(p);
 assert(doc.includes("connect-src 'none'"));
 assert(!/<script(?![^>]*\bsrc=)|\son(?:click|load|change)=/i.test(doc),p);
 for(const [,arg] of doc.matchAll(/(?:src|href)="([^"]+)"/g)){
  let url=new URL(arg.replaceAll('&amp;','&'),new URL(p,root));
  if(url.protocol==='https:')continue;
  url.search='';let hash=url.hash.slice(1);url.hash='';
  assert(url.href.startsWith(root.href)&&existsSync(url),p+' '+arg);
  const page=course.get(url.href.slice(root.href.length));
  if(hash&&page)assert(page.includes(hash),p+' '+arg);
  checks++
 }
}
assert(readFileSync(new URL('book/handbook.pdf',root)).subarray(0,5).toString()==='%PDF-');
console.log({chapters:course.size,sections:idx.length,problems:ex.length,topics,figures,videos,sources,checkedLocalLinks:checks});
