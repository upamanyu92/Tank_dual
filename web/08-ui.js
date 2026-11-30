/* ---------- interface, menus, main loop ---------- */
/* true when the person holding this phone may act: their turn, nothing paused, and in a linked match their own tank */
function isHumanTurn(){
  return state==='aim'&&!paused&&tanks.length>0&&!tanks[cur].ai&&(!mode.net||(NET.on&&cur===NET.me&&$('pause').classList.contains('hide')));
}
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
    $('n'+i).textContent=t.name;$('s'+i).textContent=t.shown;
    $('l'+i).textContent=t.weapons.length+(t.weapons.length===1?' shot':' shots');
    $('h'+i).classList.toggle('on',i===cur&&(state==='aim'||state==='fly'));
    $('h'+i).style.color=t.col;
  }
  const m=Math.abs(windVal),rc=scene?rainCap(scene):0;
  $('windl').textContent=scene&&scene.under?'CURRENT':'WIND';
  $('windv').textContent=scene&&windCap(scene)<1?'none':m===0?'calm':(windVal<0?'◀ '+m:m+' ▶');
  // rain only has a readout where it can rain; it turns yellow when the storm is strong enough for lightning
  $('rainbox').classList.toggle('hide',rc<1);
  $('rainbox').classList.toggle('storm',rainVal>=STORMY);
  $('rainv').textContent=rainVal;
}
/* the score counters count up to the real score instead of jumping */
const bumpT=[null,null];
function hudTick(dt){
  for(let i=0;i<2;i++){
    const t=tanks[i];if(!t||t.shown===t.score)continue;
    const d=t.score-t.shown;
    t.showF=(t.showF||0)+Math.max(40,Math.abs(d)*6)*dt;
    const n=Math.min(Math.abs(d),Math.floor(t.showF));if(n<1)continue;
    t.showF-=n;t.shown+=Math.sign(d)*n;
    const e=$('s'+i);e.textContent=t.shown;e.classList.add('bump');
    clearTimeout(bumpT[i]);bumpT[i]=setTimeout(()=>e.classList.remove('bump'),140);
  }
}
function aimLabels(){
  const t=tanks[cur];if(!t)return;
  $('angv').textContent=Math.round(t.angle<=90?t.angle:180-t.angle)+'°';
  $('powv').textContent=Math.round(t.power);
  sliderVals(t);
}
function refreshUI(){
  updateHud();
  const t=tanks[cur];if(!t)return;
  const human=isHumanTurn(),shown=mode.net?tanks[NET.me]:mode.ai?tanks[0]:t;
  document.documentElement.style.setProperty('--pc',shown.col);
  const box=$('weapons');box.textContent='';
  let selEl=null;
  shown.weapons.forEach((k,i)=>{
    const b=document.createElement('button');b.className='wp'+(i===shown.sel?' sel':'');b.disabled=!human;
    b.appendChild(shellIcon(k,68,44));b.appendChild(document.createTextNode(WEAPONS[k].name));
    b.addEventListener('click',()=>{
      if(!isHumanTurn())return;
      audio();tanks[cur].sel=i;if(mode.net)netSend({t:'sel',n:turnNo,i});
      SFX.tick();vib(8);refreshUI();showTip(k);
    });
    box.appendChild(b);if(i===shown.sel)selEl=b;
  });
  if(selEl&&selEl.scrollIntoView){try{selEl.scrollIntoView({inline:'nearest',block:'nearest'});}catch(e){}}
  ['aUp','aDn','pUp','pDn','fire'].forEach(id=>{$(id).disabled=!human;});
  $('padA').classList.toggle('off',!human);$('padP').classList.toggle('off',!human);
  $('mvl').disabled=$('mvr').disabled=!human||t.moves<=0||t.stone>0||t.web>0;
  $('mvlc').textContent=$('mvrc').textContent='MOVE '+shown.moves;
  aimLabels();
}
function nudgeAngle(up){
  if(!isHumanTurn())return;
  const t=tanks[cur],s=t.angle<90?1:t.angle>90?-1:t.face;
  let e=s>0?t.angle:180-t.angle;e=clamp(Math.round(e)+(up?1:-1),0,90);
  t.angle=s>0?e:180-e;aimLabels();netAim();
}
function nudgePower(d){if(!isHumanTurn())return;const t=tanks[cur];t.power=clamp(Math.round(t.power)+d,5,100);aimLabels();netAim();}
/* the move itself, shared by the local button and by a move arriving from the other phone */
function doMove(t,dir){
  if(t.moves<=0)return;
  t.moves--;t.st.moved++;t.tx=clamp(t.tx+dir*36,24,W-24);SFX.engine();refreshUI();
}
function move(dir){
  if(!isHumanTurn())return;const t=tanks[cur];
  if(t.moves<=0||t.stone>0||t.web>0||Math.abs(t.x-t.tx)>0.5)return;
  audio();if(mode.net)netSend({t:'mv',n:turnNo,d:dir});
  doMove(t,dir);vib([12,30,12,30,12]);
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
$('fire').addEventListener('click',()=>{audio();if(isHumanTurn())netFire();});
function setPaused(v){
  if(state==='menu'||state==='over')return;
  if(mode.net){$('pause').classList.toggle('hide',!v);refreshUI();return;}     // a linked match cannot stop for one side; this is only the menu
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

const OVERLAYS=['menu','over','pause','pick','arms','rew','bt','prof','lost','ctl','load'];
function showOnly(id){OVERLAYS.forEach(o=>$(o).classList.toggle('hide',o!==id));}
function toMenu(){
  if(NET.on||NET.want)netLeave();
  if(mode.net)mode={ai:true,k:1.1};
  netOverUi();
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
/* place picker: grouped by difficulty tier; thumbnails are painted once, the first time it opens */
const cardEls={},tierHeads={};
function startAt(id){
  if(pending&&pending.net){const m=pending;openLoadout('a','Choose your weapons',()=>{netStart(id);SFX.turn();},()=>openPicker(m));return;}
  sceneChoice=id;
  const m=pending,again=()=>openPicker(m);
  const go=()=>{newGame(m);SFX.turn();};
  if(m.ai)openLoadout('a','Choose your weapons',go,again);
  else openLoadout('a','Player 1 · choose weapons',()=>openLoadout('b','Player 2 · choose weapons',go,again),again);
}
function openPicker(m){
  pending=m||mode;
  const box=$('scenes');
  if(!box.childElementCount){
    const rnd=el('button','sc rnd');rnd.appendChild(randomThumb());rnd.appendChild(el('span',null,'Random battlefield · a different unlocked one every match'));
    rnd.addEventListener('click',()=>{audio();vib(10);startAt('random');});box.appendChild(rnd);
    for(const t of TIER_ORDER){
      tierHeads[t]=box.appendChild(el('div','sech '+t));
      SCENES.forEach((sc,i)=>{
        if(sc.tier!==t)return;
        const b=el('button','sc '+t);b.appendChild(sceneThumb(sc,i));b.appendChild(el('span',null,sc.name));
        cardEls[sc.id]={b,stars:b.appendChild(el('i')),tier:b.appendChild(el('q',null,TIERS[t].name)),goal:b.appendChild(el('em')),
          feat:b.appendChild(el('u','hide','2× COINS')),lock:b.appendChild(el('div','lk','LOCKED'))};
        b.addEventListener('click',()=>{
          audio();
          if(!tierOpen(sc.tier)){SFX.beep();vib(20);showPickNote(tierNote(sc.tier));return;}
          vib(10);startAt(sc.id);
        });
        box.appendChild(b);
      });
    }
  }
  const feat=SCENES[featuredIdx()].id;
  for(const t of TIER_ORDER){
    const open=tierOpen(t),n=SCENES.filter(sc=>sc.tier===t).length,h=tierHeads[t];
    h.textContent=TIERS[t].name+' · '+n+' battlefields · '+(open?tierWins(t)+' won':'locked · '+tierNote(t));
    h.classList.toggle('lock',!open);
  }
  for(const sc of SCENES){
    const c=cardEls[sc.id],n=PROFILE.stars[sc.id]|0;
    c.stars.textContent='';for(let i=0;i<3;i++)c.stars.appendChild(el(i<n?'b':'s',null,'★'));
    c.goal.textContent=goalCount(sc)+'/3 goals';
    c.feat.classList.toggle('hide',sc.id!==feat||!!pending.net);
    c.b.classList.toggle('locked',!tierOpen(sc.tier));
  }
  showPickNote(pending.net?'you choose for both phones':'stars and goals are earned against the CPU or over Bluetooth');
  showOnly('pick');
  try{$('pickScroll').scrollTop=0;}catch(e){}
}
function showPickNote(t){$('pickNote').textContent='· '+t;}
const armIcons={};
function openArms(){
  const box=$('armlist');box.textContent='';
  const add=k=>{
    const d=el('div','arm'+(PROFILE.used[k]?' used':'')),t=el('div');
    d.appendChild(armIcons[k]||(armIcons[k]=shellIcon(k,88,56)));
    const w=WEAPONS[k],c=CLASSES[w.cls];
    t.appendChild(el('b',null,w.name));t.appendChild(el('small',null,w.info));
    t.appendChild(el('em','cls '+w.cls,c.name+' · '+c.note+(w.pts?' · up to '+w.pts+' pts'+(w.count||w.split||w.disc||w.claws||w.rings||w.rain||w.plane||w.fount||w.chain?' a hit':''):'')));d.appendChild(t);box.appendChild(d);
  };
  box.appendChild(el('div','sech','Heroes · '+HEROKEYS.length));
  HEROKEYS.forEach(add);
  box.appendChild(el('div','sech','Myth and legend · '+MYTHKEYS.length));
  MYTHKEYS.forEach(add);
  box.appendChild(el('div','sech','Classic · '+(WKEYS.length-MYTHKEYS.length-HEROKEYS.length)));
  WKEYS.forEach(k=>{if(!WEAPONS[k].pack)add(k);});
  showOnly('arms');
}
$('quit').addEventListener('click',()=>{vib(8);toMenu();});
$('toMenu').addEventListener('click',()=>{vib(8);toMenu();});
$('pickBack').addEventListener('click',()=>{vib(8);toMenu();});
$('armsBack').addEventListener('click',()=>{vib(8);toMenu();});
$('armsBtn').addEventListener('click',()=>{audio();vib(8);openArms();});
$('rewardsBtn').addEventListener('click',()=>{audio();vib(8);openRewards();});
$('rewBack').addEventListener('click',()=>{vib(8);toMenu();});
$('profBtn').addEventListener('click',()=>{audio();vib(8);openProfile();});
$('ldBtn').addEventListener('click',()=>{audio();vib(8);openLoadout('a','My weapon loadout',toMenu,toMenu,true);});
$('profBack').addEventListener('click',()=>{vib(8);toMenu();});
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
  aimLabels();netAim();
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
  if(!$('ctl').classList.contains('hide')){closeCtl();return 'handled';}
  if(['pick','arms','rew','bt','prof','lost'].some(id=>!$(id).classList.contains('hide'))){toMenu();return 'handled';}
  if(state==='menu')return 'exit';
  if(state==='over'){toMenu();return 'handled';}
  setPaused($('pause').classList.contains('hide'));return 'handled';
};
window.__pause=()=>{whistleStop();try{if(AC)AC.suspend();}catch(e){}if(state==='aim'||state==='fly')setPaused(true);};
window.__resume=()=>{try{if(AC)AC.resume();}catch(e){}};

let last=0;
function frame(ts){
  const raw=(ts-last)/1000||0;last=ts;
  const dt=Math.min(0.05,raw);
  netPump(ts);
  if(!paused){
    if(state!=='menu'){
      // the simulation moves in fixed steps; a frame runs as many as the time since the last one calls for
      simAcc+=dt;let n=0;
      while(simAcc>=STEP&&n<4){simStep();simAcc-=STEP;n++;}
      if(n===4)simAcc=0;
      // shells are drawn a little ahead of their last step, so motion stays smooth at any refresh rate
      for(const p of projs){const free=p.delay<=0&&!p.drill&&!p.stuck&&!p.rolling&&!p.burrowing;p.ox=free?p.vx*simAcc:0;p.oy=free?p.vy*simAcc:0;}
      if(raw<0.25){
        slow=raw>0.03?slow+raw:Math.max(0,slow-raw*0.5);
        if(slow>2.5&&dprCap>1){dprCap=Math.max(1,dprCap-0.5);slow=0;fit();}
      }
    }
    frameFx(dt);
  }
  render();
  requestAnimationFrame(frame);
}
layout();pickWorld();fit();genWorld(pickScene());
updateMenu();
requestAnimationFrame(frame);
window.__game={
  get s(){return {state,cur,turnNo,gr:GR.s,mode,floats,scorch:scorch.length,tanks,projs,ents,booms:booms.length,wind,windVal,windK:WINDK,windCap:scene?windCap(scene):0,rainVal,rainCap:scene?rainCap(scene):0,tier:scene?scene.tier:'',EXT,W,H,FLOOR,SIDE,rot:ROT,box:{l:boxL,t:boxT,w:boxW,h:boxH},page:{w:RW,h:RH},ground,parts,scene:scene.id,cam,trees,fires,dprCap,paused};},
  autoAim(){
    const t=tanks[cur],e=enemyOf(t),w=WEAPONS[t.weapons[t.sel]];let best=null,bd=1e9;
    for(let a=12;a<=168;a+=2)for(let pw=14;pw<=100;pw+=2){const h=sim(t,a,pw,w);if(!h)continue;const d=Math.hypot(h.x-e.x,h.y-(e.y-12));if(d<bd){bd=d;best={a,pw};}}
    if(best){t.angle=best.a;t.power=best.pw;}aimLabels();
  },
  newGame,update,simStep,fire,render,WKEYS,scenes:SCENES.map(s=>s.id),openPicker,openArms,openLoadout,LO,loadoutFor,ldState:()=>ldSel,openProfile,openBt,CLASSES,TIERS,sim,airPush,
  setRain(v){rainVal=clamp(Math.round(v),0,100);updateHud();setAmb();},
  PK,PTS,ptsOf,PR:Object.keys(PR),renderSound:(kind,k)=>renderRec(kind==='hit'?HIT[k]:VOICE[k]),
  ctl:{get:()=>JSON.parse(JSON.stringify(CTL)),set(o){CTL=Object.assign({},CTL_DEF,o);saveCtl();if(state==='menu')relayout();else applyControls();},geom:()=>CG,open:openCtl,close:closeCtl,reset(){CTL=Object.assign({},CTL_DEF);saveCtl();relayout();}},
  strike(x){ents.push(mkStrike(x));state='storm';pause=0;},
  tiers:{open:tierOpen,wins:tierWins,note:tierNote,goals:goalState,goalTotal},
  net:{NET,recv:netRecv,start:netStart,world:netWorld,pack:packState,pump:netPump,
    attach(role,send){NET.want=role;NET.tx=send;netOpen(role,'Test phone');},
    drop(why){netClosed(why||'closed');}},
  give(k){const t=tanks[cur];t.weapons[t.sel]=k;refreshUI();},
  setScene(i){
    genWorld(i);for(const t of tanks){t.tx=t.x;t.y=gy(t.x);t.fall=0;}
    wind=newWind(true);newRain(true);cam.z=1;refreshUI();setAmb();
  },
  setWind(v){windVal=Math.round(v);wind=windVal*WINDK;updateHud();},      // v is on the 1 to 100 scale, negative blows left
  newWind(first){wind=newWind(first);updateHud();return windVal;},
  newRain(first){newRain(first);updateHud();return rainVal;},
  choose(id){sceneChoice=id;},
  get profile(){return PROFILE;},
  VOICE,HIT,WEAPONS,SCENES,MISSIONS,MEDALS,SKINS,
  rewards:{settle:settleMatch,claimDaily,dailyState,todaysMissions,openRewards,updateMenu,buySkin,equipSkin,levelOf,xpFor,starTotal,featured:()=>SCENES[featuredIdx()].id,
    reset(){PROFILE=freshProfile();COLS[0]=skinOf('amber').col;saveProfile();updateMenu();},
    skipDays(n){dayShift+=n;updateMenu();}}
};
