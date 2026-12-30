const view=document.getElementById('c'),vctx=view.getContext('2d',{alpha:false}),[sceneC,ctx]=sheet(W,H);
// [seconds, zoom] read from the reference video
const ZOOM=[[0,8],[.5,6.4],[1,4.8],[1.5,3.1],[2,2.05],[2.5,1.55],[3,1.28],[3.5,1.12],[4.5,.97],[6,1.02],[10,1],[12,1.02],[12.5,1.18],[13,1.5],[13.5,2.4],[14,4.3],[14.5,7],[DUR,8]];
// Cubic Hermite spline on log-zoom: same keyframes, but velocity is continuous and the loop seam eases instead of kinking
const ZL=ZOOM.map(([t,z])=>[t,Math.log(z)]),ZM=ZL.map((_,i)=>i&&i<ZL.length-1?(ZL[i+1][1]-ZL[i-1][1])/(ZL[i+1][0]-ZL[i-1][0]):0);
function zoomAt(t){let i=0;while(i<ZL.length-2&&t>ZL[i+1][0])i++;const[a,ya]=ZL[i],[b,yb]=ZL[i+1],h=b-a,u=clamp((t-a)/h),u2=u*u,u3=u2*u;
  return Math.exp((2*u3-3*u2+1)*ya+(u3-2*u2+u)*h*ZM[i]+(3*u2-2*u3)*yb+(u3-u2)*h*ZM[i+1])}
function render(t){
  const z=zoomAt(t),k=clamp((1-1/z)/(1-1/8)),flash=flashAt(t),s=storm(t),
    cx=352+13*k+(loop(t,2,.7)*3+flash*3*Math.sin(t*90))/z,cy=424-84*k+loop(t,3,1.9)*2.4/z; // handheld drift + thunder shake
  const cam=(c,x,y,a,sx,sy,cull)=>{const X=(x-cx)*z+352+OX,Y=(y-cy)*z+424+OY;const m=cull===true?90:cull;if(cull&&(X<-m||X>VW+m||Y<-m||Y>VH+m))return false;
    const co=Math.cos(a)*z,si=Math.sin(a)*z;c.setTransform(co*sx,si*sx,-si*sy,co*sy,X,Y);return true};
  ctx.setTransform(1,0,0,1,0,0);ctx.globalCompositeOperation='source-over';ctx.globalAlpha=1;
  const bg=ctx.createLinearGradient(0,0,0,VH);bg.addColorStop(0,`rgb(${3+s*4},${1+s*8},${10+s*18})`);bg.addColorStop((720+OY)/VH,`rgb(${30-s*16},${7+s*10},${34+s*8})`);bg.addColorStop(1,'#050208');
  ctx.fillStyle=bg;ctx.fillRect(0,0,VW,VH);
  drawSky(t,flash);const bz=Math.pow(z,.18),px=352+OX,py=300+OY;soft(ctx,skyC,px-px*bz,py-py*bz,VW*bz,VH*bz,ss(1.2,4.5,z)); // rack focus: sky softens as the camera pushes in
  drawStars(ctx,t);drawBolt(ctx,t);drawMist(ctx,t,cam,600,1,.55);
  drawSoil(ctx,cam);cam(ctx,0,0,0,1,1);ctx.drawImage(woodC,0,0,W,H);
  drawGrass(ctx,t,cam,z);drawBlossoms(ctx,t,cam,z);drawMist(ctx,t,cam,675,-1,.8);
  cam(ctx,0,0,0,1,1);drawHearts(ctx,t);
  drawMotes(ctx,t,z);drawShafts(ctx,t,flash);
  ctx.setTransform(1,0,0,1,0,0);drawRain(ctx,t);
  post(vctx,sceneC,flash,s);
}
// Match the screen's shape: tall screens are filled edge to edge, wide ones are letterboxed
function fit(){const a=Math.min(2.4,Math.max(1.15,innerHeight/innerWidth||0));
  VW=750;VH=Math.round(VW*a);OX=(VW-W)/2;OY=Math.round((VH-H)*.5);
  for(const c of[view,sceneC,skyC,smC]){c.width=VW;c.height=VH}
  BL.forEach(([c],i)=>{c.width=VW>>i+1;c.height=VH>>i+1});skyKey=null}
fit();addEventListener('resize',()=>{fit();render(frame/FPS)});
view.onclick=()=>document.documentElement.requestFullscreen?.().catch(()=>{}); // hides browser bars where supported
// Loops on its own
let frame=+new URLSearchParams(location.search).get('frame')||0,last=performance.now(),acc=0;
(function tick(now){acc+=Math.min(.1,Math.max(0,(now-last)/1000));last=now;
  if(acc>=1/FPS){const n=Math.floor(acc*FPS);acc-=n/FPS;frame=(frame+n)%FRAMES;render(frame/FPS)}
  requestAnimationFrame(tick)})(last);
render(frame/FPS);
