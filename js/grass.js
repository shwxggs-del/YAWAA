// Meadow: soil, a still far layer with fallen petals, and swaying foreground clumps
const GW=140,GH=170,STILL=900;
const SHADES=[['#04100a','#2c5a38'],['#071a0d','#4f8a42'],['#0c2410','#8fb45c'],['#141c0c','#a89c5e']]; // [root, tip]
function blade(x,bx,h,lean,w,[root,tip]){
  const tx=bx+lean,ty=GH-h+lean*lean/(h*1.6),mx=bx+lean*.15,my=GH-h*.72,g=x.createLinearGradient(0,GH,0,ty);
  g.addColorStop(0,root);g.addColorStop(1,tip);x.fillStyle=g;x.beginPath();x.moveTo(bx-w/2,GH);
  x.quadraticCurveTo(mx-w*.45,my,tx,ty);x.quadraticCurveTo(mx+w*.5,my+4,bx+w/2,GH);x.fill();
  x.strokeStyle=tip+'55';x.lineWidth=.6;x.beginPath();x.moveTo(bx,GH);x.quadraticCurveTo(mx,my+2,tx,ty);x.stroke()}
const CLUMPS=Array.from({length:6},(_,v)=>{const[c,x]=sheet(GW*2,GH*2);x.scale(2,2);
  for(let i=0;i<34;i++)blade(x,rnd(94,46),rnd(i<12?105:i<27?130:95,35),rnd(44,-44),rnd(6.5,2.5),SHADES[i<12?0:i<27?1:v%3==2?3:2]);
  if(v%2)for(let i=0;i<3;i++){ // seed heads
    const bx=rnd(85,55),tx=bx+rnd(30,-30),ty=rnd(50,14);
    x.strokeStyle='#8d8a55';x.lineWidth=1.1;x.beginPath();x.moveTo(bx,GH);x.quadraticCurveTo(bx,(GH+ty)/2,tx,ty);x.stroke();
    x.fillStyle='#c6b684';for(let k=0;k<9;k++){const u=1-k*.025,a=(1-u)**2,b=2*u*(1-u);
      x.beginPath();x.ellipse((a+b)*bx+u*u*tx+(k%2?2.4:-2.4),a*GH+b*(GH+ty)/2+u*u*ty,1.4,3.4,k%2?.5:-.5,0,TAU);x.fill()}}
  return c});
// Rows from the horizon to the viewer: small and dense far away, tall and open up close
const tufts=[];
for(let y=746;y<1340;){const s=.17+(y-735)/600*1.05;
  for(let x=-60;x<770;x+=(24*s+4)*rnd(1.4,.6)){
    const g={x,y:y+rnd(8,-4)*s,s:s*rnd(1.2,.7),i:Math.floor(rnd(6)),p:rnd(TAU),f:rnd()<.5?-1:1};
    if(y>774||x<296||x>424)tufts.push(g)}
  y+=4+16*s}
const [farC,far]=sheet(830*2,240*2);far.scale(2,2);far.translate(60,-690); // scene x -60..770, y 690..930
far.save();far.translate(360,780);far.scale(1,.18);
{const g=far.createRadialGradient(0,0,0,0,0,150);g.addColorStop(0,'#000c');g.addColorStop(1,'#0000');far.fillStyle=g;far.fillRect(-150,-150,300,300)}
far.restore();
for(const g of tufts)if(g.y<STILL){far.save();far.translate(g.x,g.y);far.scale(g.s*g.f,g.s);far.drawImage(CLUMPS[g.i],-GW/2,-GH,GW,GH);far.restore()}
far.globalCompositeOperation='source-atop';
{const g=far.createLinearGradient(0,700,0,870);g.addColorStop(0,'rgba(50,30,80,.7)');g.addColorStop(1,'rgba(50,30,80,0)');far.fillStyle=g;far.fillRect(-60,690,830,240)}
far.globalCompositeOperation='source-over';
for(let i=0;i<220;i++){const x=360+(rnd()+rnd()-1)*330,y=rnd(895,770),r=2+(y-735)/40*rnd(1,.6);
  far.fillStyle=pick(['#8c0b16','#b0121d','#e0303c','#ff6a6a']);far.beginPath();far.ellipse(x,y,r,r*.42,rnd(.7,-.7),0,TAU);far.fill()}
function drawSoil(c,cam){cam(c,0,0,0,1,1);const g=c.createLinearGradient(0,720,0,1300);
  g.addColorStop(0,'#122a1e');g.addColorStop(.2,'#0a1a0e');g.addColorStop(1,'#010302');c.fillStyle=g;
  c.beginPath();c.moveTo(-90,745);c.quadraticCurveTo(180,716,360,738);c.quadraticCurveTo(560,760,800,726);c.lineTo(800,1420);c.lineTo(-90,1420);c.fill()}
function drawGrass(c,t,cam,z){
  const w=wind(t);cam(c,0,0,0,1,1);c.drawImage(farC,-60,690,830,240);
  for(const g of tufts){if(g.y<STILL)continue;
    const a=loop(t,6,g.p*.3+g.x*.012)*.06+w*(.34+.14*loop(t,31,g.p)); // breeze rolls across the field
    if(cam(c,g.x,g.y,a,g.s*g.f,g.s,90+GH*g.s*z))c.drawImage(CLUMPS[g.i],-GW/2,-GH,GW,GH)}
}
