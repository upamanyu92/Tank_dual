/* ---------- world: sizing, terrain generation and rendering ---------- */
/* The game is landscape only. The Android app's window is locked that way. In a browser held
   upright the whole page is turned a quarter turn, so it still reads as landscape when the phone
   is held sideways; nothing has a separate upright layout. */
function layout(){
  const vw=window.innerWidth||document.documentElement.clientWidth||900,vh=window.innerHeight||document.documentElement.clientHeight||430;
  ROT=vh>vw&&!bridge();VW=vw;
  RW=ROT?vh:vw;RH=ROT?vw:vh;
  root.style.width=RW+'px';root.style.height=RH+'px';
  root.style.transform=ROT?'translateX('+vw+'px) rotate(90deg)':'none';
  root.classList.toggle('short',RH<340);
  $('rotHint').textContent=ROT?' Hold your phone sideways.':'';
}
/* The world takes the page's shape: wider screens see more ground, squarer ones more sky. */
function pickWorld(){
  const a=RW/Math.max(1,RH);
  if(a>=700/430){H=430;W=clamp(Math.round(H*a),700,1100);}
  else{W=700;H=clamp(Math.round(W/a),430,640);}
  const s=Math.min(RW/W,RH/H),bar=RH<340?52:58;
  FLOOR=H-Math.max(60,Math.ceil(bar/s)+2);     // bedrock is at least as tall as the bottom bar
  SIDE=Math.max(95,Math.ceil(70/s)+34);        // tanks start clear of the aim pads
  EXT=Math.round(W*0.36);
}
function fit(){
  const s=Math.min(RW/W,RH/H);
  const cw=Math.max(1,Math.floor(W*s)),ch=Math.max(1,Math.floor(H*s));
  boxW=cw;boxH=ch;boxL=Math.floor((RW-cw)/2);boxT=Math.floor((RH-ch)/2);
  gameEl.style.left=boxL+'px';gameEl.style.top=boxT+'px';gameEl.style.width=cw+'px';gameEl.style.height=ch+'px';
  cv.style.width=cw+'px';cv.style.height=ch+'px';
  const dpr=Math.min(window.devicePixelRatio||1,dprCap);
  cv.width=Math.round(cw*dpr);cv.height=Math.round(ch*dpr);
  scale=cv.width/W;
  // camera-cutout padding only applies where the battlefield reaches that edge of the screen
  const st=root.style;
  st.setProperty('--sal',Math.max(0,INS.l-boxL)+'px');st.setProperty('--sat',Math.max(0,INS.t-boxT)+'px');
  st.setProperty('--sar',Math.max(0,INS.r-(RW-boxL-cw))+'px');st.setProperty('--sab',Math.max(0,INS.b-(RH-boxT-ch))+'px');
  buildBg();terrDirty=true;
}
const gy=x=>ground[clamp(Math.round(x),0,W)];
const slopeAt=x=>clamp(Math.atan((gy(x+10)-gy(x-10))/20),-0.55,0.55);
const enemyOf=t=>tanks[0]===t?tanks[1]:tanks[0];
const pivX=t=>t.x+PV*Math.sin(t.tilt),pivY=t=>t.y-PV*Math.cos(t.tilt);

function shapeTerrain(sh){
  const base=H*0.64,ph=[rand(0,6.3),rand(0,6.3),rand(0,6.3)];
  let am=[rand(32,56),rand(14,26),rand(5,10)],fr=[rand(0.004,0.008),rand(0.012,0.019),rand(0.033,0.048)];
  if(sh==='dunes'){am=[rand(40,60),rand(8,14),rand(1,3)];fr=[rand(0.005,0.008),rand(0.011,0.016),0.04];}
  else if(sh==='jagged')am=[rand(30,50),rand(20,30),rand(9,15)];
  else if(sh==='flat')am=[rand(5,9),rand(2,4),rand(0.5,1.5)];
  else if(sh==='craters')am=[rand(14,24),rand(6,10),rand(2,4)];
  const raw=new Float32Array(W+1);
  for(let x=0;x<=W;x++){
    let y=base;for(let i=0;i<3;i++)y+=am[i]*Math.sin(x*fr[i]+ph[i]);
    if(sh==='peak')y-=95*Math.exp(-Math.pow((x-W/2)/(W*0.15),2))-18;
    raw[x]=y;
  }
  if(sh==='mesa'||sh==='steps'){
    const st=sh==='steps'?34:44,r=sh==='steps'?3:7;
    for(let x=0;x<=W;x++){const q=Math.round(raw[x]/st)*st;raw[x]=raw[x]*0.18+q*0.82;}
    const tmp=new Float32Array(raw);
    for(let x=0;x<=W;x++){let s=0,n=0;for(let k=-r;k<=r;k++){const i=x+k;if(i>=0&&i<=W){s+=tmp[i];n++;}}raw[x]=s/n;}
  }
  if(sh==='craters')for(let k=0;k<5;k++){
    const cx=rand(120,W-120),cr=rand(26,60),dp=rand(14,30);
    for(let x=Math.max(0,Math.floor(cx-cr*1.3));x<=Math.min(W,Math.ceil(cx+cr*1.3));x++){
      const u=Math.abs(x-cx)/cr;raw[x]+=u<1?dp*(1-u*u):-5*Math.max(0,1-(u-1)/0.3);
    }
  }
  for(let x=0;x<=W;x++)ground[x]=clamp(raw[x],H*0.42,FLOOR-36);
}
function mkTree(x,fixed,kind){
  kind=kind||pick(scene.flora);const m=FLORA[kind];
  return {x,h:rand(m.h[0],m.h[1]),kind,ph:rand(0,6.3),alive:true,burn:0,char:false,fixed:!!fixed,ci:(Math.random()*3)|0};
}
function genWorld(idx){
  scene=SCENES[idx];lastScene=idx;GV=G*scene.grav;
  ground=new Float32Array(W+1);bare=new Uint8Array(W+1);ice=new Uint8Array(W+1);
  scorch=[];fires=[];hots=[];ents=[];meteor=null;bolt=null;boltT=rand(2,5);
  shapeTerrain(scene.shape);
  bgSeed=(Math.random()*1e9)|0;
  stars=[];
  if(scene.stars>0)for(let i=0;i<Math.round(70*scene.stars);i++)stars.push({x:rand(0,W),y:rand(0,H*0.42),r:rand(0.5,1.5),a:rand(0.3,0.9),ph:rand(0,6.3)});
  clouds=[];for(let i=0;i<scene.cloudN;i++)clouds.push({x:rand(-EXT,W+EXT),y:rand(H*0.03,H*0.36),s:rand(0.55,1.3),v:rand(0.5,1.2)});
  rocks=[];for(let i=0;i<Math.round((W+2*EXT)/26);i++)rocks.push({x:rand(-EXT,W+EXT),y:rand(H*0.47,FLOOR),r:rand(3,9),rot:rand(-0.6,0.6),a:rand(0.35,0.7)});
  strata=[];for(let i=0;i<5;i++)strata.push({y:H*0.5+i*(FLOOR-H*0.5)/5+rand(-8,8),amp:rand(4,12),f:rand(0.006,0.014),ph:rand(0,6.3),w:rand(7,16),dark:i%2===0});
  cracks=[];
  for(let i=0;i<Math.round((W+2*EXT)/38);i++){
    let x=rand(-EXT,W+EXT),y=FLOOR+rand(2,10);const c=[x,y];
    for(let k=0;k<4;k++){x+=rand(-12,12);y+=rand(8,16);c.push(x,y);}
    cracks.push(c);
  }
  trees=[];
  if(scene.flora.length){
    const nT=Math.round(W/78*scene.floraN);
    for(let i=0;i<nT*3&&trees.length<nT;i++){
      const x=Math.round(rand(SIDE+120,W-SIDE-120));
      if(trees.some(t=>Math.abs(t.x-x)<22))continue;
      trees.push(mkTree(x,false));
    }
    for(let i=0;i<5;i++)trees.push(mkTree(Math.round(i%2?rand(W+20,W+EXT-10):rand(-EXT+10,-20)),true));
    trees.sort((a,b)=>a.h-b.h);
  }
  fauna=[];faunaT=rand(1,4);
  initWeather();
  flies=[];
  if(scene.flies)for(let i=0;i<16;i++){const x=rand(20,W-20);flies.push({x,y:gy(x)-rand(8,70),ph:rand(0,6.3)});}
  buildCloudSprite();buildBg();terrDirty=true;
}
function buildCloudSprite(){
  const c0=scene.cloud||'255,255,255';
  const puff=sprite(64,[[0,'rgba('+c0+',.95)'],[.55,'rgba('+c0+',.5)'],[1,'rgba('+c0+',0)']]);
  const c=mkCanvas(250,100),x=c.getContext('2d');
  [[20,38,90],[70,12,110],[135,28,100],[55,44,125],[112,48,104],[0,52,80],[166,52,82]].forEach(p=>x.drawImage(puff,p[0],p[1],p[2],p[2]*0.55));
  cloudSp=c;
}
function buildBg(){
  if(!scene||cv.width<2||cv.height<2)return;
  bg.width=cv.width;bg.height=cv.height;
  const b=bg.getContext('2d');b.setTransform(scale,0,0,scale,0,0);
  paintSky(b,scene,W,H,mulberry(bgSeed),stars);
}
function renderTerrain(){
  terrDirty=false;
  const ts=Math.min(scale,1.7),sc=scene;terrScale=ts;
  const w=Math.max(2,Math.round((W+2*EXT)*ts)),h=Math.max(2,Math.round(H*ts));
  if(terr.width!==w||terr.height!==h){terr.width=w;terr.height=h;}
  const x=terr.getContext('2d');
  x.setTransform(1,0,0,1,0,0);x.clearRect(0,0,w,h);
  x.setTransform(ts,0,0,ts,EXT*ts,0);
  const L=-EXT,R=W+EXT;
  x.save();
  x.beginPath();x.moveTo(L,H+2);x.lineTo(L,ground[0]);
  for(let i=0;i<=W;i+=2)x.lineTo(i,ground[i]);
  x.lineTo(W,ground[W]);x.lineTo(R,ground[W]);x.lineTo(R,H+2);x.closePath();x.clip();
  let g=x.createLinearGradient(0,H*0.4,0,FLOOR);g.addColorStop(0,sc.soil[0]);g.addColorStop(0.5,sc.soil[1]);g.addColorStop(1,sc.soil[2]);
  x.fillStyle=g;x.fillRect(L,0,R-L,H+2);
  x.lineCap='round';x.lineJoin='round';
  for(const s of strata){
    x.strokeStyle=s.dark?'rgba(0,0,0,.14)':'rgba(255,225,190,.07)';x.lineWidth=s.w;x.beginPath();
    for(let i=L;i<=R;i+=18){const yy=s.y+Math.sin(i*s.f+s.ph)*s.amp;if(i===L)x.moveTo(i,yy);else x.lineTo(i,yy);}
    x.stroke();
  }
  if(soilPat){x.fillStyle=soilPat;x.fillRect(L,0,R-L,H+2);}
  if(sc.gridT){
    x.lineWidth=1;x.strokeStyle='rgba(255,60,210,.2)';x.beginPath();
    for(let yy=H*0.42;yy<FLOOR;yy+=22){x.moveTo(L,yy);x.lineTo(R,yy);}x.stroke();
    x.strokeStyle='rgba(60,240,255,.14)';x.beginPath();
    for(let xx=Math.ceil(L/30)*30;xx<R;xx+=30){x.moveTo(xx,H*0.4);x.lineTo(xx,FLOOR);}x.stroke();
  }else for(const r of rocks){
    x.save();x.translate(r.x,r.y);x.rotate(r.rot);x.globalAlpha=r.a;
    x.fillStyle=sc.rock;x.beginPath();x.ellipse(0,0,r.r,r.r*0.68,0,0,TAU);x.fill();
    x.fillStyle='rgba(255,255,255,.22)';x.beginPath();x.ellipse(-r.r*0.25,-r.r*0.22,r.r*0.5,r.r*0.22,0,0,TAU);x.fill();
    x.fillStyle='rgba(0,0,0,.28)';x.beginPath();x.ellipse(r.r*0.15,r.r*0.32,r.r*0.7,r.r*0.2,0,0,TAU);x.fill();
    x.restore();
  }
  x.globalAlpha=1;
  g=x.createLinearGradient(0,FLOOR,0,H);g.addColorStop(0,sc.bed[0]);g.addColorStop(1,sc.bed[1]);
  x.fillStyle=g;x.fillRect(L,FLOOR,R-L,H-FLOOR+2);
  x.strokeStyle=sc.lava?'rgba(20,4,0,.7)':'rgba(0,0,0,.5)';x.lineWidth=sc.lava?2:1;x.beginPath();
  for(const c of cracks){x.moveTo(c[0],c[1]);for(let i=2;i<c.length;i+=2)x.lineTo(c[i],c[i+1]);}
  x.stroke();
  x.strokeStyle='rgba(255,255,255,.12)';x.lineWidth=1.5;x.beginPath();x.moveTo(L,FLOOR+0.8);x.lineTo(R,FLOOR+0.8);x.stroke();
  const grass=new Path2D(),dirt=new Path2D(),icy=new Path2D();
  grass.moveTo(L,ground[0]);grass.lineTo(0,ground[0]);
  grass.moveTo(W,ground[W]);grass.lineTo(R,ground[W]);
  for(let i=0;i<W;i+=2){
    const j=Math.min(W,i+2),p=(ice[i]||ice[j])?icy:(bare[i]||bare[j])?dirt:grass;
    p.moveTo(i,ground[i]);p.lineTo(j,ground[j]);
  }
  x.strokeStyle='rgba(18,10,6,.35)';x.lineWidth=46;x.stroke(grass);x.stroke(dirt);x.stroke(icy);
  x.strokeStyle=sc.top;x.lineWidth=24;x.stroke(grass);
  x.strokeStyle=sc.bareTop;x.lineWidth=14;x.stroke(dirt);
  for(const s of scorch)x.drawImage(SP.scorch,s.x-s.r,s.y-s.r,s.r*2,s.r*2);
  x.strokeStyle=sc.grass[0];x.lineWidth=11;x.stroke(grass);
  x.strokeStyle=sc.grass[1];x.lineWidth=3;x.stroke(grass);
  x.strokeStyle='rgba(255,210,160,.22)';x.lineWidth=2;x.stroke(dirt);
  x.strokeStyle='#8fd0f5';x.lineWidth=13;x.stroke(icy);
  x.strokeStyle='#ffffff';x.lineWidth=3.4;x.stroke(icy);
  x.restore();
}
function carve(cx,cy,r){
  const x0=Math.max(0,Math.ceil(cx-r)),x1=Math.min(W,Math.floor(cx+r));
  for(let x=x0;x<=x1;x++){
    const dx=x-cx,dy=Math.sqrt(r*r-dx*dx),g=ground[x];
    if(g>cy+dy)continue;
    ground[x]=Math.min(FLOOR,g>=cy-dy?cy+dy:g+2*dy);bare[x]=1;ice[x]=0;terrDirty=true;
  }
}
function addDirt(cx,cy,r){
  const x0=Math.max(0,Math.ceil(cx-r)),x1=Math.min(W,Math.floor(cx+r));
  for(let x=x0;x<=x1;x++){
    const dx=x-cx,dy=Math.sqrt(r*r-dx*dx);
    ground[x]=Math.max(H*0.12,ground[x]-dy*0.9);bare[x]=1;ice[x]=0;terrDirty=true;
  }
}

function mkTank(i){
  const x=i?W-rand(SIDE,SIDE+95):rand(SIDE,SIDE+95);
  const pool=WKEYS.slice();
  for(let k=pool.length-1;k>0;k--){const j=Math.floor(Math.random()*(k+1)),t=pool[k];pool[k]=pool[j];pool[j]=t;}
  return {x,tx:x,y:gy(x),tilt:slopeAt(x),angle:i?120:60,power:60,col:COLS[i],face:i?-1:1,
    name:i?(mode.ai?'CPU':'Player 2'):(mode.ai?'You':'Player 1'),
    weapons:pool.slice(0,10),sel:0,moves:4,ai:i===1&&mode.ai,score:0,hit:0,recoil:0,dmg:0,fall:0,rock:0,rockV:0,exh:rand(0,0.5),
    shield:0,shieldHit:0,stone:0,st:{shots:0,hits:0,maxHit:0,self:0,blocked:0,moved:0,myth:0,used:{}}};
}
/* strongest wind a battlefield can have, on the 1 to 100 scale; 0 means there is no air to move */
const windCap=sc=>Math.min(100,Math.round(sc.windMax*7.5));
function newWind(){
  const mx=windCap(scene);
  if(mx<1){windVal=0;return 0;}
  windVal=Math.min(mx,1+Math.floor(Math.pow(Math.random(),1.25)*mx))*(Math.random()<0.5?-1:1);
  return windVal*WINDK;
}
function pickScene(){
  if(sceneChoice!=='random'){const i=SCENES.findIndex(s=>s.id===sceneChoice);if(i>=0)return i;}
  let i;do{i=Math.floor(Math.random()*SCENES.length);}while(i===lastScene&&SCENES.length>1);
  return i;
}
function newGame(m){
  if(m)mode=m;
  ['menu','over','pause','pick','arms'].forEach(id=>$(id).classList.add('hide'));
  document.body.classList.add('playing');
  layout();pickWorld();fit();genWorld(pickScene());
  tanks=[mkTank(0),mkTank(1)];
  cur=0;wind=newWind();projs=[];spawn=[];booms=[];parts=[];floats=[];ai=null;pause=0;shake=0;flash=0;cam.z=1;paused=false;
  state='aim';refreshUI();setAmb();
  showBanner(scene.name.toUpperCase(),'#fff');
  if(tanks[cur].ai)aiPlan();
}
