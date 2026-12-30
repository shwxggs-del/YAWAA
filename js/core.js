const W=704,H=848,FPS=30,FRAMES=447,DUR=FRAMES/FPS,TAU=Math.PI*2;
const PHRASES=['love you','je t’aime','ich liebe dich','jag älskar dig','σ’ αγαπώ','тебя люблю','ฉันรักเธอ','te amo','ti amo','kocham cię','我爱你','사랑해'];
// Blossom palette: edit these to recolour
const BLOSSOM=[['#3d040a','#ff4b55'],['#62060f','#ff6a6a'],['#8c0b16','#ff8f8a'],['#b0121d','#ffb4aa'],['#4a050c','#ffc94a']];
let seed=7;const rnd=(a=1,b=0)=>{seed=(seed*16807)%2147483647;return b+(seed/2147483647)*(a-b)};
const pick=a=>a[Math.floor(rnd(a.length))%a.length];
const clamp=v=>v<0?0:v>1?1:v;
const ss=(a,b,t)=>{const u=clamp((t-a)/(b-a));return u*u*(3-2*u)};
const sheet=(w,h)=>{const c=document.createElement('canvas');c.width=w;c.height=h;return[c,c.getContext('2d')]};
const wind=t=>ss(4.6,5.6,t)*(1-ss(8.4,9.3,t));
const rainAmt=t=>ss(4.7,5.6,t)*(1-ss(8.6,9.6,t));
const storm=t=>ss(4.5,6,t)*(1-ss(9.5,11.2,t));
const loop=(t,k,p=0)=>Math.sin(TAU*k*t/DUR+p); // seamless periodic motion
let VW=W,VH=H,OX=0,OY=0; // output size, and where the scene sits in it
