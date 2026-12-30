function petalSprite(bg,fg,k){
  const[c,x]=sheet(192*k,96*k);x.scale(k,k);x.beginPath();x.moveTo(2,48);x.quadraticCurveTo(45,-8,190,30);x.lineTo(168,52);x.lineTo(188,70);x.quadraticCurveTo(70,108,2,48);
  x.fillStyle=bg;x.fill();x.clip();x.fillStyle=fg;x.font='bold 25px monospace';
  for(let y=26;y<96;y+=25)x.fillText(pick(PHRASES)+' '+pick(PHRASES),rnd(20,-30),y);
  // volume: lit tips, shaded root, soft side falloff
  let g=x.createLinearGradient(0,8,0,92);g.addColorStop(0,'#ffffff44');g.addColorStop(.45,'#ffffff00');g.addColorStop(1,'#00000080');x.fillStyle=g;x.fillRect(0,0,192,96);
  g=x.createLinearGradient(0,0,192,0);g.addColorStop(0,'#000000a0');g.addColorStop(.4,'#00000000');g.addColorStop(1,'#ffffff1c');x.fillStyle=g;x.fillRect(0,0,192,96);return c}
const HI=BLOSSOM.map(([b,f])=>petalSprite(b,f,1)),LO=BLOSSOM.map(([b,f])=>petalSprite(b,f,.25));
const petals=[],leaves=[];
function raceme(x,y,len,wid,back,hero){
  const phase=rnd(TAU),n=Math.floor(len/(hero?3.4:back?10:5.4));
  for(let i=0;i<n;i++){const f=i/n,half=wid*(1-Math.pow(f,2.2)*.85)*(f<.12?.5+f*4:1);
    for(let j=0;j<(back?3:4);j++){const side=rnd(1,-1);
      petals.push({hero,x,y,dx:side*half,dy:f*len+rnd(5,-5),f,len,phase,back,
        a:(side<0?Math.PI:0)-side*rnd(.7,.1),s:rnd(.095,.065)*(1-f*.35),
        c:rnd()<.07?4:back?Math.floor(rnd(2)):Math.min(3,Math.floor(rnd(3)+1-Math.abs(side)+.5)),
        td:5.4+rnd(1.9)+(1-f)*.4,tg:9.9+f*1.2+rnd(.5),v:rnd(1.5,.6)})}}
  for(let i=0;i<(back?3:7);i++)leaves.push({x:x+rnd(wid,-wid),y:y+rnd(20,-18),a:rnd(TAU),r:rnd(11,5)});
}
for(let i=0;i<46;i++){const x=rnd(680,25);raceme(x,230+Math.pow((x-350)/330,2)*110+rnd(110,-20),rnd(230,90),rnd(19,11),true)}
[[35,410,210,23],[75,330,295,30],[115,255,320,33],[160,330,235,27],[195,220,300,31],[245,300,235,27],[275,210,225,29],[320,290,215,25],[410,235,315,33],[455,285,200,25],[500,335,250,28],[545,355,300,33],[595,340,305,35],[640,385,245,29],[680,410,170,21],].forEach(r=>raceme(...r,false));
raceme(365,190,330,34,false,true); // close-up raceme, drawn last
function drawBlossoms(c,t,cam,z){
  const w=wind(t),dim=1-.8*ss(1.4,4.5,z),set=z>2?HI:LO;
  c.globalAlpha=(1-ss(6.2,8.2,t)*(1-ss(10,11.5,t)))*dim;
  for(const l of leaves){cam(c,l.x+w*14,l.y,l.a+w*loop(t,40,l.a)*.5,1,1);c.fillStyle='#2c6b35';c.beginPath();c.ellipse(0,0,l.r,l.r*.38,0,0,TAU);c.fill()}
  for(const p of petals){
    let x=p.x+p.dx+loop(t,5,p.phase+p.f*2)*p.f*7,y=p.y+p.dy,a=p.a,al=(p.back?.62:1)*(p.hero?1:dim),g=1,sx=1+w*.6;
    if(t>=9.9){g=ss(p.tg,p.tg+.45,t);if(!g)continue}
    x+=w*p.f*p.len*(.62+.12*loop(t,23,p.phase));y-=w*p.f*p.len*.24;a*=1-w*.7;
    if(t>p.td&&t<9.9){const u=t-p.td;al*=1-u/1.1;if(al<=0)continue;x+=u*200*p.v+u*u*180;y+=u*55*p.v+Math.sin(u*9+p.phase)*14;a+=u*5*p.v}
    const k=p.s*g;
    if(!cam(c,x,y,a,k*sx,k,true))continue;
    c.globalAlpha=al;c.drawImage((p.back?LO:set)[p.c],-96,-48,192,96);
  }
  c.globalAlpha=1;
}
