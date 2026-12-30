// Depth, atmosphere and post-processing (runs after the scene is drawn)
const glow=c0=>{const[c,x]=sheet(64,64),g=x.createRadialGradient(32,32,0,32,32,32);g.addColorStop(0,c0);g.addColorStop(.3,c0+'66');g.addColorStop(1,c0+'00');x.fillStyle=g;x.fillRect(0,0,64,64);return c};
const GL=['#ff5a6a','#ffd23f','#b58cff'].map(glow);
// Fireflies and bokeh: far = small and crisp, near = large, soft, fast parallax
const motes=Array.from({length:110},()=>({x:rnd(W),y:rnd(800,30),d:rnd(),g:Math.floor(rnd(3)),p:rnd(TAU),k:Math.floor(rnd(3,1))}));
function drawMotes(c,t,z){const w=wind(t);c.save();c.setTransform(1,0,0,1,OX,OY);c.globalCompositeOperation='lighter';
  for(const m of motes){const par=Math.pow(z,.1+m.d*.55),r=(3+m.d*m.d*26)*Math.min(par,2.2),
    x=(m.x+loop(t,m.k,m.p)*28*(1+m.d)+w*260*(.3+m.d)-352)*par+352,y=(m.y+loop(t,m.k+1,m.p+1.7)*22*(1+m.d)-w*60-424)*par+424;
    if(x+OX<-r||x+OX>VW+r||y+OY<-r||y+OY>VH+r)continue;
    c.globalAlpha=(.2+.5*(1-m.d))*(.55+.45*loop(t,3,m.p))*(1-.6*storm(t));c.drawImage(GL[m.g],x-r,y-r,2*r,2*r)}
  c.restore()}
// Volumetric light shafts, pre-rendered once
const [rayC,rx]=sheet(W,H);
for(let i=0;i<14;i++){const a=.5+rnd(.8),w=.015+rnd(.05),L=1400,ox=-80,oy=-100,g=rx.createLinearGradient(ox,oy,ox+Math.cos(a)*L,oy+Math.sin(a)*L);
  g.addColorStop(0,`rgba(200,150,255,${.12+rnd(.12)})`);g.addColorStop(1,'rgba(200,150,255,0)');rx.fillStyle=g;rx.beginPath();rx.moveTo(ox,oy);
  rx.lineTo(ox+Math.cos(a-w)*L,oy+Math.sin(a-w)*L);rx.lineTo(ox+Math.cos(a+w)*L,oy+Math.sin(a+w)*L);rx.fill()}
function drawShafts(c,t,flash){c.save();c.setTransform(1,0,0,1,0,0);c.globalCompositeOperation='lighter';
  c.globalAlpha=Math.min(1,(.5+.3*loop(t,2))*(1-.8*storm(t))+flash*.5);c.translate(-80,-100);c.rotate(loop(t,1)*.025);c.drawImage(rayC,80,100,VW,VH);c.restore()}
// Ground mist: a tileable strip that scrolls exactly one tile per loop, in two parallax layers
const [mistC,mx]=sheet(W,240);
for(let i=0;i<22;i++){const bx=rnd(W),by=rnd(190,70),r=rnd(110,50);for(const o of[-W,0,W]){mx.save();mx.translate(bx+o,by);mx.scale(2.4,1);
  const g=mx.createRadialGradient(0,0,0,0,0,r);g.addColorStop(0,'rgba(150,100,180,.2)');g.addColorStop(1,'rgba(150,100,180,0)');mx.fillStyle=g;mx.fillRect(-r,-r,2*r,2*r);mx.restore()}}
function drawMist(c,t,cam,y,dir,a){const o=((dir*t/DUR*W)%W+W)%W;c.save();cam(c,-OX,0,0,VW/W,1);c.globalCompositeOperation='screen';
  c.globalAlpha=Math.min(1,a*(.7+.6*storm(t)));c.drawImage(mistC,-o,y);c.drawImage(mistC,W-o,y);c.restore()}
// Depth of field: down/up-sample blur that works in every browser
const [smC,sm]=sheet(W,H);
function soft(c,img,x,y,w,h,k){if(k<.03)return c.drawImage(img,x,y,w,h);const q=1/(1+k*7),sw=Math.max(8,VW*q|0),sh=Math.max(8,VH*q|0);
  sm.clearRect(0,0,VW,VH);sm.drawImage(img,0,0,sw,sh);c.drawImage(smC,0,0,sw,sh,x,y,w,h)}
// Final pass: bloom and split-tone grade (the vignette is CSS, so it costs nothing per frame)
const BL=[2,4,8,16].map(d=>sheet(W/d,H/d));
function post(v,src,flash,s){
  let p=src;BL.forEach(([c,x],i)=>{x.globalCompositeOperation='source-over';x.drawImage(p,0,0,c.width,c.height);
    if(!i){x.globalCompositeOperation='multiply';x.drawImage(c,0,0)} // squaring = soft highlight threshold
    p=c});
  v.globalCompositeOperation='source-over';v.globalAlpha=1;v.drawImage(src,0,0);v.globalCompositeOperation='lighter';
  [[1,.2],[2,.26],[3,.34]].forEach(([i,a])=>{v.globalAlpha=Math.min(1,a*(1+flash*1.5+.4*s));v.drawImage(BL[i][0],0,0,VW,VH)});
  v.globalCompositeOperation='soft-light';v.globalAlpha=.55;const g=v.createLinearGradient(0,0,0,VH);const h=(735+OY)/VH;g.addColorStop(0,'#6a4cff');g.addColorStop(h*.8,'#c0306a');g.addColorStop(h,'#808080');g.addColorStop(1,'#808080');v.fillStyle=g;v.fillRect(0,0,VW,VH)}
