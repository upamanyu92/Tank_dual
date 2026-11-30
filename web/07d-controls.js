/* ---------- aiming sliders and the Controls & HUD settings ---------- */
/* Settings live on the phone (localStorage). Layouts: side (angle left, power right), swap, left, right
   (both sliders on one edge), compact (both lying flat above the action bar) and custom (each slider
   dragged to its own spot near an edge, so it never sits over the middle of the battlefield). */
const CTL_KEY='tankduel.controls.v1';
const CTL_DEF={layout:'side',pos:null,size:1,opacity:0.92,color:'green',skin:'tactical'};
const LAYOUTS=[['side','Side-docked'],['swap','Swapped hands'],['left','Docked left'],['right','Docked right'],['compact','Bottom compact'],['custom','Custom']];
const ACCENTS=[['green','Tactical Green','#7ed957'],['cyan','Cyber Cyan','#3fd8ff'],['amber','Amber Gold','#ffb347'],['crimson','Crimson','#ff5a5f'],['white','Stealth White','#e8edf5'],['violet','Signal Violet','#b48cff']];
const SKINDES=[['tactical','Tactical'],['glass','Glass'],['neon','Neon'],['arcade','Arcade']];
let CTL=loadCtl();
function loadCtl(){
  let c=null;try{c=JSON.parse(localStorage.getItem(CTL_KEY)||'null');}catch(e){}
  const o=Object.assign({},CTL_DEF,c&&typeof c==='object'?c:{});
  if(!LAYOUTS.some(l=>l[0]===o.layout))o.layout='side';
  if(!ACCENTS.some(a=>a[0]===o.color))o.color='green';
  if(!SKINDES.some(a=>a[0]===o.skin))o.skin='tactical';
  o.size=clamp(+o.size||1,0.7,1.3);o.opacity=clamp(+o.opacity||0.92,0.2,1);
  if(o.layout==='custom'&&!(o.pos&&o.pos.a&&o.pos.p))o.layout='side';
  return o;
}
function saveCtl(){try{localStorage.setItem(CTL_KEY,JSON.stringify(CTL));}catch(e){}}

/* Where everything goes on a box of bw x bh page pixels. ins: camera-cutout padding. Returns sizes, the slider
   track length, each pad's rectangle, and how far the controls reach in from the sides and up from the bottom. */
function ctlGeom(bw,bh,ins){
  ins=ins||{l:0,t:0,r:0,b:0};
  const short=bh<340,cs=CTL.size,lay=CTL.layout,hz=lay==='compact';
  const hudB=(short?38:44)+ins.t,barH=(short?46:50)*cs,barB=(short?4:6)+ins.b,barTop=bh-barB-barH;
  const valW=60,valH=short?34:38,fzA=30,trW=44;
  let ps=cs,tl,pw,ph;
  if(!hz){
    const band=barTop-6-(hudB+6),over=(fzA*2+valH+20);
    if(over*ps+70>band)ps=Math.max(0.6,(band-70)/over);
    tl=clamp(band-over*ps-6,60,170*ps);
    pw=Math.max(valW,trW)*ps;ph=over*ps+tl;
  }else{
    const avail=(bw-ins.l-ins.r-16-12)/2,over=valW+34*2+14;
    ps=Math.min(cs,1.15);
    tl=clamp(avail-over*ps,80,260*ps);
    pw=over*ps+tl;ph=46*ps;        // tall enough for the chunkiest design's value box
  }
  const L0=8+ins.l,R0=bw-8-ins.r-pw,midTop=hudB+6+((barTop-6)-(hudB+6)-ph)/2;
  let a,p;
  if(lay==='compact'){const top=barTop-6-ph;a={x:L0,y:top};p={x:bw-8-ins.r-pw,y:top};}
  else if(lay==='swap'){a={x:R0,y:midTop};p={x:L0,y:midTop};}
  else if(lay==='left'){a={x:L0,y:midTop};p={x:L0+pw+6,y:midTop};}
  else if(lay==='right'){a={x:R0-pw-6,y:midTop};p={x:R0,y:midTop};}
  else if(lay==='custom'){a=placeCustom(CTL.pos.a,bw,bh,pw,ph,hudB,barTop,ins);p=placeCustom(CTL.pos.p,bw,bh,pw,ph,hudB,barTop,ins);}
  else{a={x:L0,y:midTop};p={x:R0,y:midTop};}
  // how far in from each side the controls reach, for keeping the tanks' starting ground clear
  let side=0;
  if(!hz)for(const q of [a,p])side=Math.max(side,q.x+pw/2<bw/2?q.x+pw:bw-q.x);
  return {cs,ps,tl,pw,ph,hz,a,p,side,bar:bh-(hz?Math.min(a.y,p.y)-6:barTop),hudB,barTop};
}
/* a custom spot: anywhere between the score row and the action bar, within about a quarter of the width from an edge */
function placeCustom(c,bw,bh,pw,ph,hudB,barTop,ins){
  const zone=Math.max(pw+16,bw*0.24);
  let x=c.x*bw-pw/2;
  if(c.x<0.5)x=clamp(x,8+ins.l,Math.max(8+ins.l,zone-pw));
  else x=clamp(x,Math.min(bw-8-ins.r-pw,bw-zone),bw-8-ins.r-pw);
  const y=clamp(c.y*bh-ph/2,hudB+6,Math.max(hudB+6,barTop-6-ph));
  return {x,y};
}
/* apply the settings to a container (the game, or the preview) whose controls are the given elements */
function styleCtl(root,pads,g){
  const acc=ACCENTS.find(a=>a[0]===CTL.color)[2],n=parseInt(acc.slice(1),16);
  root.style.setProperty('--cs',g.cs);root.style.setProperty('--ps',g.ps.toFixed(3));root.style.setProperty('--co',CTL.opacity);
  root.style.setProperty('--acc',acc);root.style.setProperty('--accr',(n>>16)+','+(n>>8&255)+','+(n&255));root.style.setProperty('--tl',Math.round(g.tl)+'px');
  SKINDES.forEach(s=>root.classList.toggle('ctl-'+s[0],s[0]===CTL.skin));
  [[pads[0],g.a],[pads[1],g.p]].forEach(q=>{q[0].classList.toggle('hz',g.hz);q[0].style.left=Math.round(q[1].x)+'px';q[0].style.top=Math.round(q[1].y)+'px';});
}
let CG=null;
function applyControls(){
  CG=ctlGeom(boxW,boxH,{l:Math.max(0,INS.l-boxL),t:Math.max(0,INS.t-boxT),r:Math.max(0,INS.r-(RW-boxL-boxW)),b:Math.max(0,INS.b-(RH-boxT-boxH))});
  styleCtl(root,[$('padA'),$('padP')],CG);
  if(!$('ctl').classList.contains('hide'))renderPreview();
}

/* ---- the sliders themselves ---- */
/* fraction 0..1 along a slider from where a pointer is, allowing for the page being turned a quarter turn */
function along(el,e,hz){
  const r=el.getBoundingClientRect();
  if(!hz)return ROT?(e.clientX-r.left)/r.width:(r.bottom-e.clientY)/r.height;
  return ROT?(e.clientY-r.top)/r.height:(e.clientX-r.left)/r.width;
}
let slTick=0;
function bindSlider(id,set){
  const tr=$(id);let on=false;
  // a click listener makes the track a touch target in its own right, so the browser's touch adjustment
  // does not hand a touch near its end to the fine-tune button next to it
  tr.addEventListener('click',()=>{});
  const go=e=>{set(clamp(along(tr,e,CG&&CG.hz),0,1));const n=performance.now();if(n-slTick>60){slTick=n;SFX.tick();}};
  tr.addEventListener('pointerdown',e=>{if(!isHumanTurn())return;e.preventDefault();audio();on=true;try{tr.setPointerCapture(e.pointerId);}catch(_){}go(e);vib(5);});
  tr.addEventListener('pointermove',e=>{if(on&&isHumanTurn()){e.preventDefault();go(e);}});
  ['pointerup','pointercancel','lostpointercapture'].forEach(n=>tr.addEventListener(n,()=>{on=false;}));
}
bindSlider('trA',f=>{
  const t=tanks[cur],s=t.angle<90?1:t.angle>90?-1:t.face,e=Math.round(f*90);
  t.angle=s>0?e:180-e;aimLabels();netAim();
});
bindSlider('trP',f=>{const t=tanks[cur];t.power=clamp(5+Math.round(f*95),5,100);aimLabels();netAim();});
function sliderVals(t){
  const e=t.angle<=90?t.angle:180-t.angle;
  $('slA').style.setProperty('--v',(e/90).toFixed(4));$('slP').style.setProperty('--v',((t.power-5)/95).toFixed(4));
}

/* ---- the settings screen ---- */
let ctlFrom='menu';
function openCtl(from){
  ctlFrom=from||(state==='menu'?'menu':'pause');
  buildCtlOpts();showOnly('ctl');
  $('ctlHint').textContent=(state!=='menu'?'Size and layout changes that need more room take full effect from the next match. ':'')+
    'Drag the sliders in the preview to place them yourself. They stay near the edges so they never cover a tank.';
  requestAnimationFrame(renderPreview);
}
function closeCtl(){
  if(ctlFrom==='pause'&&state!=='menu'&&state!=='over'){showOnly(null);$('pause').classList.remove('hide');refreshUI();}
  else toMenu();
}
function setCtl(k,v){
  CTL[k]=v;saveCtl();
  if(state==='menu')relayout();else applyControls();
  buildCtlOpts();renderPreview();
}
function buildCtlOpts(){
  const mk=(box,list,key,cls,label)=>{
    box.textContent='';
    for(const it of list){
      const b=el('button',cls+(CTL[key]===it[0]?' on':''),label?it[1]:'');b.dataset.v=it[0];
      if(!label){b.style.background=it[2];b.title=it[1];b.setAttribute('aria-label',it[1]);}
      b.addEventListener('click',()=>{
        audio();vib(8);SFX.tick();
        if(key==='layout'&&it[0]==='custom'&&CTL.layout!=='custom'){toCustom();return;}
        setCtl(key,it[0]);
      });
      box.appendChild(b);
    }
  };
  mk($('ctlLay'),LAYOUTS,'layout','opt',true);
  mk($('ctlCol'),ACCENTS,'color','sw',false);
  mk($('ctlSkin'),SKINDES,'skin','opt',true);
  $('ctlSize').style.setProperty('--v',((CTL.size-0.7)/0.6).toFixed(3));$('ctlSizeV').textContent=Math.round(CTL.size*100)+'%';
  $('ctlOp').style.setProperty('--v',((CTL.opacity-0.2)/0.8).toFixed(3));$('ctlOpV').textContent=Math.round(CTL.opacity*100)+'%';
  const acc=ACCENTS.find(a=>a[0]===CTL.color)[2],n=parseInt(acc.slice(1),16);
  $('ctl').style.setProperty('--acc',acc);$('ctl').style.setProperty('--accr',(n>>16)+','+(n>>8&255)+','+(n&255));
}
/* the current spots, written down as a custom layout */
function toCustom(){
  const g=CG||ctlGeom(boxW,boxH);
  CTL.pos={a:{x:(g.a.x+g.pw/2)/boxW,y:(g.a.y+g.ph/2)/boxH},p:{x:(g.p.x+g.pw/2)/boxW,y:(g.p.y+g.ph/2)/boxH}};
  setCtl('layout','custom');
}
/* a settings slider (size, opacity) */
function bindRange(id,set){
  const r=$(id);let on=false;r.addEventListener('click',()=>{});
  const go=e=>{const f=clamp(along(r,e,true),0,1);r.style.setProperty('--v',f.toFixed(3));set(f);};
  r.addEventListener('pointerdown',e=>{e.preventDefault();audio();on=true;try{r.setPointerCapture(e.pointerId);}catch(_){}go(e);});
  r.addEventListener('pointermove',e=>{if(on)go(e);});
  ['pointerup','pointercancel','lostpointercapture'].forEach(n=>r.addEventListener(n,()=>{if(on){on=false;saveCtl();if(state==='menu')relayout();buildCtlOpts();}}));
}
bindRange('ctlSize',f=>{CTL.size=Math.round((0.7+f*0.6)*20)/20;$('ctlSizeV').textContent=Math.round(CTL.size*100)+'%';applyControls();renderPreview();});
bindRange('ctlOp',f=>{CTL.opacity=Math.round((0.2+f*0.8)*20)/20;$('ctlOpV').textContent=Math.round(CTL.opacity*100)+'%';applyControls();renderPreview();});

/* The preview is a copy of the real controls, laid out on a game-sized box and scaled to fit. */
let pvK=1;
function renderPreview(){
  const wrap=$('pvWrap'),pv=$('pv');if(!wrap||$('ctl').classList.contains('hide'))return;
  const bw=boxW,bh=boxH,ww=wrap.clientWidth,wh=wrap.clientHeight;if(!ww||!wh)return;
  pvK=Math.min(ww/bw,wh/bh);
  pv.style.width=bw+'px';pv.style.height=bh+'px';
  pv.style.transform='translate('+Math.round((ww-bw*pvK)/2)+'px,'+Math.round((wh-bh*pvK)/2)+'px) scale('+pvK+')';
  pv.textContent='';
  const bgc=mkCanvas(Math.max(2,Math.round(bw*0.5)),Math.max(2,Math.round(bh*0.5)));bgc.className='pvbg';
  try{bgc.getContext('2d').drawImage(cv,0,0,bgc.width,bgc.height);}catch(e){}
  pv.appendChild(bgc);
  const clone=id=>{const c=$(id).cloneNode(true);c.removeAttribute('id');c.querySelectorAll('[id]').forEach(x=>x.removeAttribute('id'));c.classList.remove('off');pv.appendChild(c);return c;};
  const pa=clone('padA'),pp=clone('padP'),bar=clone('bar');
  const wps=bar.querySelector('.wps');
  if(wps&&!wps.childElementCount)['thumper','smashed','disc','orbital'].forEach(k=>{const b=el('button','wp');b.appendChild(shellIcon(k,68,44));b.appendChild(document.createTextNode(WEAPONS[k].name));wps.appendChild(b);});
  bar.querySelectorAll('button').forEach(b=>{b.disabled=false;});
  pa.querySelectorAll('button').forEach(b=>{b.disabled=false;});pp.querySelectorAll('button').forEach(b=>{b.disabled=false;});
  pv.style.setProperty('--sal','0px');pv.style.setProperty('--sar','0px');pv.style.setProperty('--sat','0px');pv.style.setProperty('--sab','0px');
  pv.classList.toggle('short',bh<340);
  const g=ctlGeom(bw,bh);styleCtl(pv,[pa,pp],g);
  [['a',pa],['p',pp]].forEach(q=>dragPad(q[1],q[0],g));
}
/* drag a pad in the preview: the layout becomes custom and the spot is saved when let go */
function dragPad(elp,which,g){
  let on=false,sx=0,sy=0,ox=0,oy=0;
  elp.addEventListener('pointerdown',e=>{
    e.preventDefault();e.stopPropagation();audio();
    if(CTL.layout!=='custom'){
      CTL.pos={a:{x:(g.a.x+g.pw/2)/boxW,y:(g.a.y+g.ph/2)/boxH},p:{x:(g.p.x+g.pw/2)/boxW,y:(g.p.y+g.ph/2)/boxH}};CTL.layout='custom';
    }
    on=true;sx=e.clientX;sy=e.clientY;ox=CTL.pos[which].x;oy=CTL.pos[which].y;elp.classList.add('drag');
    try{elp.setPointerCapture(e.pointerId);}catch(_){}
  });
  elp.addEventListener('pointermove',e=>{
    if(!on)return;
    // screen movement back to page movement (the page may be turned), then to preview units
    let dx=e.clientX-sx,dy=e.clientY-sy;if(ROT){const t=dx;dx=dy;dy=-t;}
    CTL.pos[which]={x:clamp(ox+dx/pvK/boxW,0,1),y:clamp(oy+dy/pvK/boxH,0,1)};
    const ng=ctlGeom(boxW,boxH),q=which==='a'?ng.a:ng.p;elp.style.left=Math.round(q.x)+'px';elp.style.top=Math.round(q.y)+'px';
  });
  const end=()=>{if(!on)return;on=false;elp.classList.remove('drag');saveCtl();SFX.tick();vib(8);if(state==='menu')relayout();else applyControls();buildCtlOpts();renderPreview();};
  ['pointerup','pointercancel'].forEach(n=>elp.addEventListener(n,end));
}
$('ctlBtn').addEventListener('click',()=>{audio();vib(8);openCtl('menu');});
$('ctlBtn2').addEventListener('click',()=>{audio();vib(8);openCtl('pause');});
$('ctlBack').addEventListener('click',()=>{vib(8);closeCtl();});
$('ctlReset').addEventListener('click',()=>{audio();vib(10);CTL=Object.assign({},CTL_DEF);saveCtl();if(state==='menu')relayout();else applyControls();buildCtlOpts();renderPreview();});
