(()=>{
const g=document.getElementById('roomArt'),gate=document.getElementById('flipRoom'),ink='#305b59',soft='#a4bab1',paper='#fcfcfa';
const P=(x,y,z=0)=>[+(269+(x-y)*1.11).toFixed(2),+(88+(x+y)*.495-z).toFixed(2)].join(',');
function draw(logs){
 let s='';
 const line=(a,b,c=ink,width=1)=>{s+='<path d="M'+P(...a)+' L'+P(...b)+'" fill="none" stroke="'+c+'" stroke-width="'+width+'"/>'};
 const plane=(ps,color,c=ink,w=.96)=>{s+='<polygon points="'+ps.map(p=>P(...p)).join(' ')+'" fill="'+color+'" stroke="'+c+'" stroke-width="'+w+'" stroke-linejoin="round"/>'};
 function block(x,y,z,l,d,h,top=paper,front='#deebe6',side='#b2cec5',edge=ink,width=.92){
  let a=x+l,b=y+d,t=z+h;
  plane([[x,y,z],[a,y,z],[a,b,z],[x,b,z]],front,edge,width);
  plane([[x,b,z],[a,b,z],[a,b,t],[x,b,t]],front,edge,width);
  plane([[a,y,z],[a,b,z],[a,b,t],[a,y,t]],side,edge,width);
  plane([[x,y,t],[a,y,t],[a,b,t],[x,b,t]],top,edge,width)
 }
 block(2,2,-8,226,226,7,'#f1f5f0','#dfe9e1','#c4d8cd');
 for(let i=0;i<8;i++){let m=i*28+3;line([2,m,0],[228,m,0],'#dce6df',.8);line([m,2,0],[m,228,0],'#dce6df',.8)}
 block(1,1,0,4,225,80,paper,'#d2e3dc','#f8f9f5');
 for(let i=0;i<3;i++){
  let y=16+i*69;
  block(5,y,21,2,56,48,'#f8faf6','#dee8e2','#e9f3ef',ink,.9);
  for(let v of [18,37])line([7,y+v,21],[7,y+v,69],ink,.84);
  line([7,y,51],[7,y+56,51],ink,.8);
  block(5,y-2,19,6,60,2)
 }
 block(5,1,0,223,6,80,paper,'#f6f5ea','#d4e0d9');
 for(let k=0;k<3;k++){
  let x=13+70*k;
  block(x,7,1,65,11,65,'#d5dfd4','#f6f2e8','#c9d9ce');
  for(let j=0;j<3;j++){
   let h=j*20+4;
   block(x,7,h,65,13,1.5,'#fcf9ed','#e6eee5','#b9cdbf');
   for(let b=0;b<15;b++){
    if((b+2*j+k)%10===2)continue;
    let col=['#bad2c5','#39756e','#fff9e8','#d8c49c','#e1e8de','#efdfc8'][(b+j*3+k)%6];
    block(x+3+b*4,11,h+1.5,3.2,8,10+(b*7+j+k)%7,paper,col,col,'#60867f',.55)
   }
  }
  block(x-1,6,66,67,14,2)
 }
 function chair(x,y,on){
  let top=on?'#126e62':paper,side=on?'#0b5c51':'#e9f1eb',front=on?'#207a6d':'#fdfcf7';
  for(let dx of [1,16])for(let dy of [1,15])line([x+dx,y+dy,0],[x+dx,y+dy,14],ink,1.3);
  block(x,y,13,17,16,2.5,top,front,side);
  block(x,y+15,15,17,2,13,top,front,side)
 }
 function book(x,y){
  block(x,y,25,19,11,1,'#fff9e9','#e0ceb0','#f9f4e8','#8e7c5f',.7);
  line([x+9.5,y,26.5],[x+9.5,y+11,26.5],'#977853',.9);
  for(let j=0;j<3;j++)for(let m=0;m<2;m++)line([x+2+9.5*m,y+2+j*2.8,26.5],[x+7+9.5*m,y+2+j*2.8,26.5],'#9f8b6a',.55)
 }
 const marks=[];
 for(let j=0;j<3;j++){
  let y=43+j*62;
  for(let m of [28,191])for(let offset of [1,23])block(m,y+offset,1,3,3,21,ink,'#b0cfc2','#d4e4de');
  block(23,y,21,176,27,4,'#f8efdd','#e6d9c3','#dbd1b8');
  for(let k=0;k<4;k++){
   let id=j*4+k+1,used=[1,2,4,6,8].includes(id),x=38+k*42;
   if(used)book(x-1,y+8);
   chair(x,y+31,used);
   if(logs&&used)marks.push([P(x+8,y+41,41),[4,8].includes(id)?2:1])
  }
 }
 for(let [xy,n] of marks){
  let [x,y]=xy.split(','),c=n===2?'#a14c21':ink;
  s+='<g transform="translate('+x+' '+y+')"><path d="M0 0V12" stroke="'+c+'"/><circle r="12" fill="'+c+'" stroke="'+paper+'" stroke-width="2"/><text text-anchor="middle" y="5" fill="white" font-size="15" font-weight="600">'+n+'</text></g>'
 }
 g.innerHTML=s
}
gate.onclick=()=>{
 let on=gate.getAttribute('aria-pressed')!=='true';gate.setAttribute('aria-pressed',on);
 gate.textContent=on?'回到现场 →':'看设备记录 →';document.getElementById('roomCount').textContent=on?'5 把椅子发来了 7 条消息。':'12 个位置，5 个在用，7 个空闲。';draw(on)
};
draw(false)
})();
