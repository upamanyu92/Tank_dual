/* ---------- core: constants, helpers, shared state ---------- */
const $=id=>document.getElementById(id);
let W=900,H=430,FLOOR=370,EXT=324,GV=260;
/* TS: tank drawing scale; the barrel pivot (PV) and barrel length (BL) shrink with it */
const G=260,TS=0.84,BL=30*TS,PV=24*TS,ZMIN=0.6,TAU=6.2832;
const cv=$('cv'),ctx=cv.getContext('2d'),root=$('root'),gameEl=$('game');
const mkCanvas=(w,h)=>{const c=document.createElement('canvas');c.width=w;c.height=h;return c;};
const bg=mkCanvas(2,2),terr=mkCanvas(2,2);
let scale=1,dprCap=2,terrScale=1,terrDirty=true,slow=0;
/* page layout: RW x RH is the landscape page, box* is the battlefield inside it, SIDE keeps tanks clear of the aim pads */
let RW=900,RH=430,ROT=false,VW=900,boxL=0,boxT=0,boxW=900,boxH=430,SIDE=95;
const INS={l:0,t:0,r:0,b:0};
/* Three sources of chance. RNG is everyday randomness for effects; it is swapped for a seeded source while a
   battlefield is generated, so a seed always gives the same place. GR is the gameplay stream: everything that
   decides where a shot goes or what it does draws from it, so two linked phones play out the same turn. */
let RNG=Math.random;
const rand=(a,b)=>a+RNG()*(b-a);
const pick=a=>a[Math.floor(RNG()*a.length)];
const GR={s:1};
function grnd(){
  GR.s=GR.s+0x6D2B79F5|0;
  let t=Math.imul(GR.s^GR.s>>>15,1|GR.s);t=t+Math.imul(t^t>>>7,61|t)^t;
  return ((t^t>>>14)>>>0)/4294967296;
}
const grand=(a,b)=>a+grnd()*(b-a);
const gpick=a=>a[Math.floor(grnd()*a.length)];
/* the simulation always advances in steps of this size, whatever the screen's refresh rate */
const STEP=1/60;
let simAcc=0,turnNo=0;
/* Scores run on a 1 to 500 points-per-hit scale. PK is how many points a typical match is worth for every point
   it was worth before that scale, so every score threshold (goals, stars, missions, medals) is written as its old
   value times PK and stays just as hard to reach. */
const PK=3.5,PKR=x=>Math.round(x*PK/10)*10;
const clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
const gauss=()=>(Math.random()+Math.random()+Math.random()-1.5)*1.15;
/* small seeded generator so a backdrop can be repainted identically */
function mulberry(a){
  return function(){
    a|=0;a=a+0x6D2B79F5|0;
    let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;
    return ((t^t>>>14)>>>0)/4294967296;
  };
}
const COLS=['#ffb347','#5ad1c8'];
function shade(hex,f){
  const n=parseInt(hex.slice(1),16);let r=n>>16,g=n>>8&255,b=n&255;
  if(f>0){r+=(255-r)*f;g+=(255-g)*f;b+=(255-b)*f;}else{r*=1+f;g*=1+f;b*=1+f;}
  return 'rgb('+(r|0)+','+(g|0)+','+(b|0)+')';
}
function rrp(c,x,y,w,h,r){c.beginPath();c.moveTo(x+r,y);c.arcTo(x+w,y,x+w,y+h,r);c.arcTo(x+w,y+h,x,y+h,r);c.arcTo(x,y+h,x,y,r);c.arcTo(x,y,x+w,y,r);c.closePath();}

/* world */
let ground=new Float32Array(W+1),bare=new Uint8Array(W+1),ice=new Uint8Array(W+1);
let stars=[],clouds=[],scorch=[],rocks=[],strata=[],cracks=[],trees=[],fauna=[],wx=[],flies=[],fires=[],hots=[],ents=[];
let faunaT=3,meteor=null,bolt=null,boltT=4,bgSeed=1;
let scene=null,lastScene=-1,sceneChoice='random';
/* match */
let tanks=[],cur=0,wind=0,state='menu',paused=false,mode={ai:true,k:1.1};
/* wind is shown on a 1 to 100 scale (windVal, signed: negative blows left); WINDK turns it into the push on a shell */
let windVal=0;const WINDK=2/3;
/* rain, 0 to 100: it shifts between turns, drags on anything solid in flight, and above STORMY brings lightning */
let rainVal=0,drops=[];const STORMY=50,RAIN_DRAG=0.0014,RAIN_DROP=0.25;
let projs=[],spawn=[],booms=[],parts=[],floats=[],ai=null,pause=0,drag=false,clock=0,shake=0,flash=0,shx=0,shy=0;
const cam={z:1};

/* soft round sprites used for smoke, fire and every kind of glow */
function sprite(size,stops){
  const c=mkCanvas(size,size),x=c.getContext('2d');
  const g=x.createRadialGradient(size/2,size/2,0,size/2,size/2,size/2);
  stops.forEach(s=>g.addColorStop(s[0],s[1]));x.fillStyle=g;x.fillRect(0,0,size,size);return c;
}
const SP={
  smoke:sprite(64,[[0,'rgba(64,60,58,.9)'],[.5,'rgba(56,53,52,.45)'],[1,'rgba(48,46,46,0)']]),
  steam:sprite(64,[[0,'rgba(225,225,225,.8)'],[.5,'rgba(205,205,205,.35)'],[1,'rgba(190,190,190,0)']]),
  dust:sprite(64,[[0,'rgba(176,146,106,.8)'],[.5,'rgba(150,120,85,.35)'],[1,'rgba(140,110,80,0)']]),
  fire:sprite(64,[[0,'rgba(255,250,225,1)'],[.25,'rgba(255,200,90,.9)'],[.6,'rgba(255,90,20,.45)'],[1,'rgba(200,30,0,0)']]),
  glow:sprite(64,[[0,'rgba(255,244,210,.95)'],[.35,'rgba(255,170,60,.4)'],[1,'rgba(255,120,0,0)']]),
  blue:sprite(64,[[0,'rgba(255,255,255,1)'],[.25,'rgba(150,230,255,.9)'],[.6,'rgba(40,140,255,.45)'],[1,'rgba(0,60,220,0)']]),
  red:sprite(64,[[0,'rgba(255,255,255,1)'],[.2,'rgba(255,150,170,.9)'],[.55,'rgba(255,40,70,.45)'],[1,'rgba(200,0,40,0)']]),
  green:sprite(64,[[0,'rgba(240,255,200,.95)'],[.4,'rgba(150,255,90,.4)'],[1,'rgba(90,255,60,0)']]),
  purple:sprite(64,[[0,'rgba(255,240,255,1)'],[.25,'rgba(210,140,255,.9)'],[.6,'rgba(130,40,255,.45)'],[1,'rgba(60,0,200,0)']]),
  scorch:sprite(64,[[0,'rgba(8,6,5,.8)'],[.6,'rgba(14,10,8,.45)'],[1,'rgba(20,12,8,0)']])
};
const tintCache={};
function tint(rgb){
  return tintCache[rgb]||(tintCache[rgb]=sprite(48,[[0,'rgba('+rgb+',.95)'],[.4,'rgba('+rgb+',.38)'],[1,'rgba('+rgb+',0)']]));
}
let cloudSp=null,soilPat=null,auroraSp=null;
(()=>{
  const c=mkCanvas(128,128),x=c.getContext('2d');
  for(let i=0;i<700;i++){x.fillStyle=Math.random()<0.6?'rgba(0,0,0,.14)':'rgba(255,230,190,.07)';const s=rand(1,3);x.fillRect(rand(0,128),rand(0,128),s,s);}
  for(let i=0;i<10;i++){
    x.strokeStyle='rgba(0,0,0,.12)';x.lineWidth=rand(0.6,1.2);x.beginPath();
    const px=rand(0,128),py=rand(0,128);x.moveTo(px,py);x.lineTo(px+rand(-14,14),py+rand(4,16));x.stroke();
  }
  try{soilPat=ctx.createPattern(c,'repeat');}catch(e){soilPat=null;}
  const a=mkCanvas(4,64),y=a.getContext('2d'),g=y.createLinearGradient(0,0,0,64);
  g.addColorStop(0,'rgba(90,255,170,0)');g.addColorStop(0.25,'rgba(90,255,170,.9)');g.addColorStop(0.6,'rgba(60,200,255,.5)');g.addColorStop(1,'rgba(150,90,255,0)');
  y.fillStyle=g;y.fillRect(0,0,4,64);auroraSp=a;
})();
