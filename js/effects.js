const stars=Array.from({length:75},()=>({x:rnd(W),y:rnd(560),r:rnd(6,1.5),p:rnd(TAU)}));
const drops=Array.from({length:320},()=>({x:rnd(1100,-350),y:rnd(H),l:rnd(34,12),v:rnd(1300,800)}));
const hearts=Array.from({length:46},()=>({x:rnd(690,15),y:rnd(560,260),t:rnd(13.2,10.4),r:rnd(7,3.5),p:rnd(TAU)}));
function drawStars(c,t){c.fillStyle='#fff';for(const s of stars){const r=s.r*(.65+.35*loop(t,17,s.p)),x=s.x+OX,y=s.y*(1+OY/560);c.beginPath();c.moveTo(x,y-r);
  for(const[a,b]of[[r,0],[0,r],[-r,0],[0,-r]])c.quadraticCurveTo(x,y,x+a,y+b);c.fill()}}
function drawRain(c,t){const r=rainAmt(t);if(!r)return;c.lineCap='round';
  for(const[far,lw,al]of[[1,.9,.3],[0,1.8,.62]]){c.strokeStyle=`rgba(185,210,255,${al*r})`;c.lineWidth=lw;c.beginPath();
    for(const d of drops){if((d.l<22)!==!!far)continue;const y=(d.y+t*d.v)%(VH+40)-20,x=(d.x+350)/1100*(VW+.4*VH)+.4*(y-VH);c.moveTo(x,y);c.lineTo(x+d.l*.4,y+d.l)}c.stroke()}}
const flashAt=t=>(t>6.85&&t<7.3)||(t>7.45&&t<7.65)?.55+.45*Math.abs(Math.sin(t*47)):0;
function drawBolt(c,t){const f=flashAt(t);if(!f)return;const keep=seed;seed=t<7.4?99:123;
  const mk=(x,y,end)=>{const p=[[x,y]];while(y<end){x+=rnd(28,-24);y+=rnd(34,14);p.push([x,y])}return p},main=mk(115,0,690),
    forks=main.filter((_,i)=>i%6==3).map(([x,y])=>mk(x,y,y+110));
  c.save();c.setTransform(1,0,0,1+OY/690,OX,0);c.globalCompositeOperation='lighter';c.lineJoin='round';
  const g=c.createRadialGradient(115,120,0,115,120,520);g.addColorStop(0,`rgba(150,180,255,${.32*f})`);g.addColorStop(1,'#0000');c.fillStyle=g;c.fillRect(-OX,0,VW,H*2);
  for(const[w,a,col]of[[26,.1,'120,150,255'],[10,.28,'150,190,255'],[4,1,'245,250,255']])for(const p of[main,...forks]){
    c.lineWidth=p===main?w:w*.4;c.strokeStyle=`rgba(${col},${a*f})`;c.beginPath();p.forEach(([x,y],i)=>i?c.lineTo(x,y):c.moveTo(x,y));c.stroke()}
  c.restore();seed=keep}
function drawHearts(c,t){c.fillStyle='#ffd23f';for(const h of hearts){const u=t-h.t;if(u<0||u>1.7)continue;
  const x=h.x+Math.sin(u*3+h.p)*16,y=h.y+u*95,r=h.r;c.globalAlpha=Math.min(1,u*4,(1.7-u)*2);c.beginPath();c.moveTo(x,y+r);
  c.bezierCurveTo(x-r*2,y-r*.4,x-r*.6,y-r*1.6,x,y-r*.4);c.bezierCurveTo(x+r*.6,y-r*1.6,x+r*2,y-r*.4,x,y+r);c.fill()}c.globalAlpha=1}
