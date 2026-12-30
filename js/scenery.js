// Nebula made of glyphs
const [skyC,sky]=sheet(W,H);
const atlas=['#9a58d8','#6098d0','#dce9ff'].map(col=>{const[c,x]=sheet(160,12);x.font='bold 10px monospace';x.fillStyle=col;[...'01<>{}=+*#love;:/'].forEach((ch,i)=>x.fillText(ch,i*9,10));return c});
let skyKey;
function drawSky(t,flash){
  const key=flash?t:Math.floor(t*10);if(key===skyKey)return;skyKey=key; // slow drift: 10 redraws a second is enough
  sky.clearRect(0,0,VW,VH);const s=storm(t),a=TAU*t/DUR;
  for(let y=0;y<700+OY;y+=8)for(let x=0;x<VW;x+=7){
    const px=x-OX,py=y-OY,u=px/95+1.3*Math.sin(py/90+a*2),v=py/80+1.4*Math.sin(px/120-a*3);
    const f=Math.sin(u+Math.sin(v*1.3+a))+Math.cos(v*1.1+Math.sin(u*.9-a*2));
    const edge=1-Math.min(1,Math.abs(f-.75)/.55);
    const al=Math.max(edge*.85,f>.75?.3:0);if(al<.06)continue;
    const i=((x*7+y*3)>>3)%17;
    if(s<1){sky.globalAlpha=al*(1-s);sky.drawImage(atlas[0],i*9,0,8,12,x,y,8,12)}
    if(s>0){sky.globalAlpha=al*s;sky.drawImage(atlas[1],i*9,0,8,12,x,y,8,12)}
    if(flash){sky.globalAlpha=al*flash;sky.drawImage(atlas[2],i*9,0,8,12,x,y,8,12)}
  }
}
// Trunk and branches, pre-rendered at 3x for sharp zooms
const [woodC,wood]=sheet(W*3,H*3);wood.scale(3,3);wood.lineCap='round';
function limb(x,y,x2,y2,w,depth){
  let px=x,py=y;const n=7;
  for(let i=1;i<=n;i++){
    const k=i/n,nx=x+(x2-x)*k+rnd(9,-9),ny=y+(y2-y)*k-Math.sin(k*Math.PI)*25+rnd(9,-9),lw=Math.max(1.5,w*(1-k*.75));
    wood.strokeStyle='#38232a';wood.lineWidth=lw;wood.beginPath();wood.moveTo(px,py);wood.lineTo(nx,ny);wood.stroke();
    wood.save();wood.translate(px,py);wood.rotate(Math.atan2(ny-py,nx-px));wood.font=`bold ${Math.max(2.5,lw*.45)}px monospace`;
    wood.fillStyle='#b08a93';wood.fillText(pick(PHRASES),0,-lw*.08,Math.hypot(nx-px,ny-py));
    wood.fillStyle='#806068';wood.fillText(pick(PHRASES),0,lw*.38,Math.hypot(nx-px,ny-py));wood.restore();
    if(depth>0&&rnd()<.6)limb(nx,ny,nx+rnd(85,-85),ny+rnd(75,-45),lw*.65,depth-1);
    px=nx;py=ny;
  }
}
[[40,420],[90,300],[195,235],[300,230],[390,215],[470,265],[575,325],[680,430],[170,400],[545,420]].forEach(([x,y],i)=>limb(360,i%2?478:500,x,y,19,2));
wood.save();wood.beginPath();wood.moveTo(288,772);wood.bezierCurveTo(350,710,345,640,332,470);wood.lineTo(390,465);wood.bezierCurveTo(374,620,378,710,430,772);wood.closePath();
wood.fillStyle='#35212a';wood.fill();wood.clip();wood.font='bold 7px monospace';
for(let y=465;y<775;y+=7)for(let x=285;x<430;){const s=pick(PHRASES);wood.fillStyle=pick(['#9c747e','#7d5a63','#b48c92']);wood.fillText(s,x,y+Math.sin(x/14)*3);x+=wood.measureText(s).width+3}
wood.restore();
for(let i=0;i<4426;i++)rnd(); // keeps the tree's random layout unchanged now the old grass is gone
