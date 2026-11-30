/* ---------- interface, menus, main loop ---------- */
function isHumanTurn(){return state==='aim'&&!paused&&tanks.length>0&&!tanks[cur].ai;}
let bannerT=null,tipT=null,pending=null;
function showBanner(txt,col){
  const b=$('banner');b.textContent=txt;b.style.color=col||'#fff';b.style.opacity='1';
  clearTimeout(bannerT);bannerT=setTimeout(()=>{b.style.opacity='0';},1400);
}
function showTip(k){
  const w=WEAPONS[k],e=$('tip');if(!w)return;
  e.textContent='';const b=document.createElement('b');b.textContent=w.name;e.appendChild(b);e.appendChild(document.createTextNode('  '+w.info));
  e.style.opacity='1';clearTimeout(tipT);tipT=setTimeout(()=>{e.style.opacity='0';},2800);
}
function shellIcon(k,wd,ht){
  const ic=mkCanvas(wd,ht),c=ic.getContext('2d'),s=wd/30;
  c.translate(wd/2,ht/2);c.scale(s,s);c.rotate(-0.3);drawShell(c,k,0.2,0.6);
  return ic;
}
function updateHud(){
  for(let i=0;i<2;i++){
    const t=tanks[i];if(!t)continue;
    $('n'+i).textContent=t.name;$('s'+i).textContent=t.score;
    $('l'+i).textContent=t.weapons.length+(t.weapons.length===1?' shot':' shots');
    $('h'+i).classList.toggle('on',i===cur&&(state==='aim'||state==='fly'));
  }
  const m=Math.abs(windVal);
  $('windl').textContent=scene&&scene.under?'CURRENT':'WIND';
  $('windv').textContent=scene&&windCap(scene)<1?'none':m===0?'calm':(windVal<0?'◀ '+m:m+' ▶');
}
function aimLabels(){
  const t=tanks[cur];if(!t)return;
  $('angv').textContent=Math.round(t.angle<=90?t.angle:180-t.angle)+'°';
  $('powv').textContent=Math.round(t.power);
}
function refreshUI(){
  updateHud();
  const t=tanks[cur];if(!t)return;
  const human=isHumanTurn(),shown=mode.ai?tanks[0]:t;
  document.documentElement.style.setProperty('--pc',shown.col);
  const box=$('weapons');box.textContent='';
  let selEl=null;
  shown.weapons.forEach((k,i)=>{
    const b=document.createElement('button');b.className='wp'+(i===shown.sel?' sel':'');b.disabled=!human;
    b.appendChild(shellIcon(k,68,44));b.appendChild(document.createTextNode(WEAPONS[k].name));
    b.addEventListener('click',()=>{if(!isHumanTurn())return;audio();tanks[cur].sel=i;SFX.tick();vib(8);refreshUI();showTip(k);});
    box.appendChild(b);if(i===shown.sel)selEl=b;
  });
  if(selEl&&selEl.scrollIntoView){try{selEl.scrollIntoView({inline:'nearest',block:'nearest'});}catch(e){}}
  ['aUp','aDn','pUp','pDn','fire'].forEach(id=>{$(id).disabled=!human;});
  $('mvl').disabled=$('mvr').disabled=!human||t.moves<=0||t.stone>0;
  $('mvlc').textContent=$('mvrc').textContent='MOVE '+shown.moves;
  aimLabels();
}
function nudgeAngle(up){
  if(!isHumanTurn())return;
  const t=tanks[cur],s=t.angle<90?1:t.angle>90?-1:t.face;
  let e=s>0?t.angle:180-t.angle;e=clamp(Math.round(e)+(up?1:-1),0,90);
  t.angle=s>0?e:180-e;aimLabels();
}
function nudgePower(d){if(!isHumanTurn())return;const t=tanks[cur];t.power=clamp(Math.round(t.power)+d,5,100);aimLabels();}
function move(dir){
  if(!isHumanTurn())return;const t=tanks[cur];
  if(t.moves<=0||t.stone>0||Math.abs(t.x-t.tx)>0.5)return;
  audio();t.moves--;t.st.moved++;t.tx=clamp(t.x+dir*36,24,W-24);SFX.engine();vib([12,30,12,30,12]);refreshUI();
}
function hold(id,fn){
  const b=$(id);let iv=null,to=null;
  const stop=()=>{clearTimeout(to);clearInterval(iv);to=iv=null;};
  b.addEventListener('pointerdown',e=>{
    e.preventDefault();if(b.disabled)return;audio();fn();SFX.tick();vib(5);stop();
    to=setTimeout(()=>{iv=setInterval(fn,55);},330);
  });
  ['pointerup','pointerleave','pointercancel'].forEach(n=>b.addEventListener(n,stop));
}
hold('aUp',()=>nudgeAngle(true));
hold('aDn',()=>nudgeAngle(false));
hold('pUp',()=>nudgePower(1));
hold('pDn',()=>nudgePower(-1));
$('mvl').addEventListener('click',()=>move(-1));
$('mvr').addEventListener('click',()=>move(1));
$('fire').addEventListener('click',()=>{audio();if(isHumanTurn())fire();});
function setPaused(v){
  if(state==='menu'||state==='over')return;
  paused=v;$('pause').classList.toggle('hide',!v);
  if(v)whistleStop();
  setAmb();refreshUI();
}
$('pauseBtn').addEventListener('click',()=>{audio();vib(8);setPaused(true);});
$('resume').addEventListener('click',()=>{audio();vib(8);setPaused(false);});
$('snd').addEventListener('click',()=>{
  muted=!muted;$('snd').textContent='Sound: '+(muted?'off':'on');
  if(muted)whistleStop();else{audio();SFX.tick();}
  setAmb();
});
if(!canVib){haptic=false;$('hap').textContent='Haptics: n/a';$('hap').disabled=true;}
$('hap').addEventListener('click',()=>{haptic=!haptic;$('hap').textContent='Haptics: '+(haptic?'on':'off');vib(30);});

const OVERLAYS=['menu','over','pause','pick','arms','rew'];
function showOnly(id){OVERLAYS.forEach(o=>$(o).classList.toggle('hide',o!==id));}
function toMenu(){
  state='menu';paused=false;ai=null;projs=[];spawn=[];ents=[];tanks=[];whistleStop();cam.z=1;
  document.body.classList.remove('playing');
  updateMenu();showOnly('menu');setAmb();
}
/* place picker: thumbnails are painted once, the first time it opens */
function randomThumb(){
  const c=mkCanvas(288,128),x=c.getContext('2d'),ids=[5,20,28,24];
  ids.forEach((i,k)=>{const t=sceneThumb(SCENES[i],i);x.drawImage(t,k*72,0,72,128,k*72,0,72,128);});
  x.fillStyle='rgba(8,12,24,.45)';x.fillRect(0,0,288,128);
  x.fillStyle='#ffb347';x.font='900 84px system-ui,sans-serif';x.textAlign='center';x.textBaseline='middle';x.fillText('?',144,68);
  return c;
}
const starEls={},featEls={};
function openPicker(m){
  pending=m||mode;
  const box=$('scenes');
  if(!box.childElementCount){
    const add=(id,name,cvs,cls)=>{
      const b=el('button','sc'+(cls?' '+cls:''));b.appendChild(cvs);b.appendChild(el('span',null,name));
      if(id!=='random'){starEls[id]=b.appendChild(el('i'));featEls[id]=b.appendChild(el('u','hide','2× COINS'));}
      b.addEventListener('click',()=>{audio();vib(10);sceneChoice=id;newGame(pending);SFX.turn();});
      box.appendChild(b);
    };
    const myth=SCENES.filter(sc=>sc.pack==='myth').length;
    add('random','Random battlefield · a different one every match',randomThumb(),'rnd');
    box.appendChild(el('div','sech','Myth and legend · '+myth));
    SCENES.forEach((sc,i)=>{if(sc.pack==='myth')add(sc.id,sc.name,sceneThumb(sc,i));});
    box.appendChild(el('div','sech','Classic · '+(SCENES.length-myth)));
    SCENES.forEach((sc,i)=>{if(sc.pack!=='myth')add(sc.id,sc.name,sceneThumb(sc,i));});
  }
  // stars earned so far, and today's double-coin battlefield
  const feat=SCENES[featuredIdx()].id;
  for(const id in starEls){
    const n=PROFILE.stars[id]|0,e=starEls[id];e.textContent='';
    for(let i=0;i<3;i++)e.appendChild(el(i<n?'b':'s',null,'★'));
    featEls[id].classList.toggle('hide',id!==feat);
  }
  showOnly('pick');
  try{$('pickScroll').scrollTop=0;}catch(e){}
}
const armIcons={};
function openArms(){
  const box=$('armlist');box.textContent='';
  const add=k=>{
    const d=el('div','arm'+(PROFILE.used[k]?' used':'')),t=el('div');
    d.appendChild(armIcons[k]||(armIcons[k]=shellIcon(k,88,56)));
    t.appendChild(el('b',null,WEAPONS[k].name));t.appendChild(el('small',null,WEAPONS[k].info));d.appendChild(t);box.appendChild(d);
  };
  box.appendChild(el('div','sech','Myth and legend · '+MYTHKEYS.length));
  MYTHKEYS.forEach(add);
  box.appendChild(el('div','sech','Classic · '+(WKEYS.length-MYTHKEYS.length)));
  WKEYS.forEach(k=>{if(WEAPONS[k].pack!=='myth')add(k);});
  showOnly('arms');
}
$('quit').addEventListener('click',()=>{vib(8);toMenu();});
$('toMenu').addEventListener('click',()=>{vib(8);toMenu();});
$('pickBack').addEventListener('click',()=>{vib(8);toMenu();});
$('armsBack').addEventListener('click',()=>{vib(8);toMenu();});
$('armsBtn').addEventListener('click',()=>{audio();vib(8);openArms();});
$('rewardsBtn').addEventListener('click',()=>{audio();vib(8);openRewards();});
$('rewBack').addEventListener('click',()=>{vib(8);toMenu();});
$('dailyBtn').addEventListener('click',()=>{
  audio();const c=claimDaily();
  if(c){SFX.coin();vib([20,40,60]);updateMenu();}
});
$('again').addEventListener('click',()=>{audio();vib(10);state='menu';document.body.classList.remove('playing');openPicker(mode);});
document.querySelectorAll('#menu .big[data-m]').forEach(b=>b.addEventListener('click',()=>{
  audio();vib(10);const k=+b.dataset.m;openPicker(k>0?{ai:true,k}:{ai:false,k:1});
}));
$('counts').textContent=SCENES.length+' battlefields · '+WKEYS.length+' weapons';

function pointerAim(e){
  const t=tanks[cur];
  // undo the quarter turn, if any, to get the touch in page coordinates, then in world units
  const lx=ROT?e.clientY:e.clientX,ly=ROT?VW-e.clientX:e.clientY;
  const sx=(lx-boxL)/boxW*W,sy=(ly-boxT)/boxH*H;
  const wx=(sx-W/2)/cam.z+W/2,wy=(sy-H)/cam.z+H;
  const dx=wx-pivX(t),dy=pivY(t)-wy;
  let a=Math.atan2(dy,dx)*180/Math.PI;if(a<0)a=dx<0?180:0;
  t.angle=clamp(Math.round(a),0,180);
  t.power=clamp(Math.round(Math.hypot(dx,dy)/3),5,100);
  aimLabels();
}
cv.addEventListener('pointerdown',e=>{if(!isHumanTurn())return;audio();drag=true;try{cv.setPointerCapture(e.pointerId);}catch(_){}pointerAim(e);e.preventDefault();});
cv.addEventListener('pointermove',e=>{if(drag&&isHumanTurn()){pointerAim(e);e.preventDefault();}});
['pointerup','pointercancel'].forEach(n=>cv.addEventListener(n,()=>{drag=false;}));
document.addEventListener('contextmenu',e=>e.preventDefault());
let rsT=null;
function relayout(){
  layout();
  if(state==='menu'){pickWorld();fit();genWorld(lastScene<0?0:lastScene);}else fit();
}
['resize','orientationchange'].forEach(n=>window.addEventListener(n,()=>{clearTimeout(rsT);rsT=setTimeout(relayout,80);}));
document.addEventListener('visibilitychange',()=>{
  if(document.hidden){whistleStop();try{if(AC)AC.suspend();}catch(e){}if(state==='aim'||state==='fly')setPaused(true);}
  else{try{if(AC)AC.resume();}catch(e){}}
});
/* hooks for the Android wrapper */
window.__insets=(l,t,r,b)=>{INS.l=+l||0;INS.t=+t||0;INS.r=+r||0;INS.b=+b||0;fit();};
window.__back=()=>{
  if(!$('pick').classList.contains('hide')||!$('arms').classList.contains('hide')||!$('rew').classList.contains('hide')){toMenu();return 'handled';}
  if(state==='menu')return 'exit';
  if(state==='over'){toMenu();return 'handled';}
  setPaused(!paused);return 'handled';
};
window.__pause=()=>{whistleStop();try{if(AC)AC.suspend();}catch(e){}if(state==='aim'||state==='fly')setPaused(true);};
window.__resume=()=>{try{if(AC)AC.resume();}catch(e){}};

let last=0;
function frame(ts){
  const raw=(ts-last)/1000||0;last=ts;
  const dt=Math.min(0.033,raw);
  if(!paused){
    if(state==='menu'){clock+=dt;ambient(dt);}
    else{
      update(dt);
      if(raw<0.25){
        slow=raw>0.03?slow+raw:Math.max(0,slow-raw*0.5);
        if(slow>2.5&&dprCap>1){dprCap=Math.max(1,dprCap-0.5);slow=0;fit();}
      }
    }
  }
  render();
  requestAnimationFrame(frame);
}
layout();pickWorld();fit();genWorld(pickScene());
updateMenu();
requestAnimationFrame(frame);
window.__game={
  get s(){return {state,cur,tanks,projs,ents,booms:booms.length,wind,windVal,windK:WINDK,windCap:scene?windCap(scene):0,W,H,FLOOR,SIDE,rot:ROT,box:{l:boxL,t:boxT,w:boxW,h:boxH},page:{w:RW,h:RH},ground,parts,scene:scene.id,cam,trees,fires,dprCap,paused};},
  autoAim(){
    const t=tanks[cur],e=enemyOf(t),w=WEAPONS[t.weapons[t.sel]];let best=null,bd=1e9;
    for(let a=12;a<=168;a+=2)for(let pw=14;pw<=100;pw+=2){const h=sim(t,a,pw,w);if(!h)continue;const d=Math.hypot(h.x-e.x,h.y-(e.y-12));if(d<bd){bd=d;best={a,pw};}}
    if(best){t.angle=best.a;t.power=best.pw;}aimLabels();
  },
  newGame,update,fire,render,WKEYS,scenes:SCENES.map(s=>s.id),openPicker,openArms,
  give(k){const t=tanks[cur];t.weapons[t.sel]=k;refreshUI();},
  setScene(i){
    genWorld(i);for(const t of tanks){t.tx=t.x;t.y=gy(t.x);t.fall=0;}
    wind=newWind();cam.z=1;refreshUI();setAmb();
  },
  setWind(v){windVal=Math.round(v);wind=windVal*WINDK;updateHud();},      // v is on the 1 to 100 scale, negative blows left
  newWind(){wind=newWind();updateHud();return windVal;},
  choose(id){sceneChoice=id;},
  get profile(){return PROFILE;},
  VOICE,HIT,WEAPONS,SCENES,MISSIONS,MEDALS,SKINS,
  rewards:{settle:settleMatch,claimDaily,dailyState,todaysMissions,openRewards,updateMenu,buySkin,equipSkin,levelOf,xpFor,starTotal,featured:()=>SCENES[featuredIdx()].id,
    reset(){PROFILE=freshProfile();COLS[0]=skinOf('amber').col;saveProfile();updateMenu();},
    skipDays(n){dayShift+=n;updateMenu();}}
};
