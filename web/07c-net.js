/* ---------- linked play: two phones over Bluetooth ---------- */
/* How the two phones stay together. Both run the same match from the same seed, at the same world size, and
   the simulation is deterministic (fixed steps, one seeded stream for everything that matters). Only inputs
   cross the link: aim, weapon choice, moves and the shot itself. To be safe against any drift, the host also
   sends its full state at the start of every turn and the guest adopts it. Messages are one JSON object per
   line; the Android side (MainActivity) carries the lines over an RFCOMM socket and knows nothing about them. */
const PROTO=2;
const NET={drift:0,on:false,role:null,want:null,me:0,peer:'',cols:['#ffb347','#5ad1c8'],guest:null,q:[],snaps:{},syncOver:false,tx:null,last:0,pingT:0,aimT:0,aimDue:false};
const btBridge=()=>{const b=bridge();try{return b&&typeof b.btSupported==='function'&&b.btSupported()?b:null;}catch(e){return null;}};
function netSend(o){
  if(!NET.on)return;
  const s=JSON.stringify(o);
  try{if(NET.tx)NET.tx(s);else{const b=bridge();if(b&&b.btSend)b.btSend(s);}}catch(e){}
}
/* the world both screens will use: as wide as the narrower screen allows, with room for the larger controls */
function netWorld(dims){
  let a=1e9;for(const d of dims)a=Math.min(a,d[0]/Math.max(1,d[1]));
  // each phone: [page width, height, how far its controls reach in from the sides, and up from the bottom]
  let w,h;
  if(a>=700/430){h=430;w=clamp(Math.round(h*a),700,1100);}else{w=700;h=clamp(Math.round(w/a),430,640);}
  let fl=0,side=0;
  for(const d of dims){const s=Math.min(d[0]/w,d[1]/h),bar=d[3]||(d[1]<340?52:58),sd=d[2]||70;fl=Math.max(fl,Math.max(60,Math.ceil(bar/s)+2));side=Math.max(side,Math.max(95,Math.ceil(sd/s)+34));}
  return {W:w,H:h,FLOOR:h-fl,SIDE:side,EXT:Math.round(w*0.36)};
}
/* state travels as whole numbers so both phones hold exactly the same values afterwards */
function canonState(){
  for(let i=0;i<=W;i++)ground[i]=Math.round(ground[i]*16)/16;
  for(const t of tanks){t.x=t.tx=Math.round(t.tx*16)/16;t.y=gy(t.x);t.tilt=slopeAt(t.x);t.fall=0;}
  terrDirty=true;
}
const b64=u=>{let s='';for(let i=0;i<u.length;i++)s+=String.fromCharCode(u[i]);return btoa(s);};
const unb64=s=>{const b=atob(s),u=new Uint8Array(b.length);for(let i=0;i<b.length;i++)u[i]=b.charCodeAt(i);return u;};
const packBits=a=>{const u=new Uint8Array(Math.ceil(a.length/8));for(let i=0;i<a.length;i++)if(a[i])u[i>>3]|=1<<(i&7);return b64(u);};
const unpackBits=(s,a)=>{const u=unb64(s);for(let i=0;i<a.length;i++)a[i]=(u[i>>3]>>(i&7))&1;};
function packState(){
  const g=new Uint8Array((W+1)*2);
  for(let i=0;i<=W;i++){const v=Math.round(ground[i]*16);g[i*2]=v&255;g[i*2+1]=(v>>8)&255;}
  return {cur,wv:windVal,rv:rainVal,gr:GR.s,g:b64(g),b:packBits(bare),i:packBits(ice),
    t:tanks.map(t=>({x:t.x,sc:t.score,dm:t.dmg,mv:t.moves,w:t.weapons.slice(),sel:t.sel,sh:t.shield,st:t.stone,wb:t.web|0,a:t.angle,p:t.power}))};
}
function unpackState(s){
  // for diagnostics: did this phone's own run of the turn end up anywhere different from the host's?
  if(tanks.length===2&&turnNo>0){canonState();const m=packState(),d=[];if(m.g!==s.g)d.push('ground');if(m.gr!==s.gr)d.push('stream');if(m.cur!==s.cur)d.push('turn');m.t.forEach((q,i)=>{if(q.sc!==s.t[i].sc)d.push('score'+i+' '+q.sc+'/'+s.t[i].sc);if(q.x!==s.t[i].x)d.push('x'+i+' '+q.x+'/'+s.t[i].x);});if(d.length){NET.drift++;(NET.log=NET.log||[]).push(turnNo+' '+NET.lastKey+': '+d.join(', '));}}
  cur=s.cur;windVal=s.wv;wind=windVal*WINDK;rainVal=s.rv;GR.s=s.gr|0;
  const g=unb64(s.g);
  for(let i=0;i<=W&&i*2+1<g.length;i++)ground[i]=(g[i*2]|(g[i*2+1]<<8))/16;
  unpackBits(s.b,bare);unpackBits(s.i,ice);
  s.t.forEach((q,i)=>{
    const t=tanks[i];
    t.x=t.tx=q.x;t.y=gy(t.x);t.tilt=slopeAt(t.x);t.fall=0;t.score=q.sc;t.dmg=q.dm;t.moves=q.mv;t.weapons=q.w.slice();t.shield=q.sh;t.stone=q.st;t.web=q.wb|0;
    if(i!==NET.me){t.sel=q.sel;t.angle=q.a;t.power=q.p;}
    t.sel=clamp(t.sel,0,Math.max(0,t.weapons.length-1));
  });
  projs=[];spawn=[];ents=[];terrDirty=true;updateHud();
}
/* Called when a turn, or the end of the match, is reached. The host settles its state and sends it. The guest
   adopts the host's state for this turn, or reports that it has to wait for it (the game then idles in 'sync'). */
function netTurnReady(over){
  if(NET.role==='host'){canonState();netSend({t:'snap',n:turnNo,s:packState()});return true;}
  const sn=NET.snaps[turnNo];
  if(!sn){state='sync';NET.syncOver=over;return false;}
  delete NET.snaps[turnNo];unpackState(sn.s);return true;
}
function netOpen(role,peer){
  NET.on=true;NET.role=role;NET.me=role==='host'?0:1;NET.peer=peer||'the other phone';NET.q=[];NET.snaps={};NET.guest=null;
  NET.last=NET.pingT=performance.now();
  SFX.turn();vib([20,40,20]);
  if(role==='guest'){
    {const g=ctlGeom(RW,RH);netSend({t:'hello',v:PROTO,rw:RW,rh:RH,cs:Math.ceil(g.side),cb:Math.ceil(g.bar),col:COLS[0],lo:LO.a});}
    btView('wait');$('btStatus').textContent='Connected to '+NET.peer+'. Waiting for the host to choose a battlefield.';
  }else $('btStatus').textContent='Connected to '+NET.peer+'. Setting up.';
}
function netRecv(line){
  let m=null;try{m=JSON.parse(line);}catch(e){return;}
  if(!m||!NET.on)return;
  NET.last=performance.now();
  switch(m.t){
    case 'hello':
      if(NET.role!=='host')break;
      if(m.v!==PROTO){netSend({t:'bye',why:'version'});netClosed('version');break;}
      NET.guest={rw:+m.rw||RW,rh:+m.rh||RH,cs:+m.cs||0,cb:+m.cb||0,col:String(m.col||''),lo:cleanLo(m.lo)};
      openPicker({ai:false,net:true,k:1});
      break;
    case 'start':{
      if(NET.role!=='guest')break;
      const idx=SCENES.findIndex(s=>s.id===m.scene);if(idx<0)break;
      NET.cols=m.cols;NET.q=[];NET.snaps={};
      newGame({ai:false,net:true,k:1},{scene:idx,seed:m.seed,world:m.world});
      unpackState(m.s);refreshUI();
      break;}
    case 'snap':if(NET.role==='guest')NET.snaps[m.n]=m;break;
    case 'aim':case 'sel':case 'mv':case 'fire':NET.q.push(m);break;
    case 'bye':netClosed(m.why==='version'?'version':'left');break;
  }
}
/* runs every frame: keep-alive, and the other player's inputs applied in order once this phone has caught up */
function netPump(now){
  if(!NET.on)return;
  if(now-NET.pingT>2000){NET.pingT=now;netSend({t:'p'});}
  if(now-NET.last>15000){netClosed('timeout');return;}
  if(!mode.net||state==='menu'||state==='over')return;
  if(state==='sync'&&NET.snaps[turnNo]){
    if(NET.syncOver){if(netTurnReady(true))finishMatch();}else beginTurn();
  }
  if(NET.aimDue&&now-NET.aimT>110&&state==='aim'&&cur===NET.me){
    NET.aimDue=false;NET.aimT=now;const t=tanks[cur];netSend({t:'aim',n:turnNo,a:t.angle,p:t.power});
  }
  while(NET.q.length){
    const m=NET.q[0];
    if(m.n<turnNo){NET.q.shift();continue;}
    if(m.n>turnNo||state!=='aim'||cur===NET.me)break;
    NET.q.shift();
    const t=tanks[cur];
    if(m.t==='aim'){t.angle=clamp(+m.a||0,0,180);t.power=clamp(+m.p||5,5,100);aimLabels();}
    else if(m.t==='sel'){t.sel=clamp(m.i|0,0,Math.max(0,t.weapons.length-1));refreshUI();}
    else if(m.t==='mv')doMove(t,m.d<0?-1:1);
    else{t.angle=clamp(+m.a||0,0,180);t.power=clamp(+m.p||5,5,100);t.sel=clamp(m.i|0,0,Math.max(0,t.weapons.length-1));fire();break;}
  }
}
const netAim=()=>{if(mode.net&&NET.on)NET.aimDue=true;};
function netFire(){
  const t=tanks[cur];
  if(mode.net){if(!NET.on||cur!==NET.me)return;netSend({t:'fire',n:turnNo,a:t.angle,p:t.power,i:t.sel});}
  fire();
}
/* the host has chosen a battlefield: build it here, then send the other phone everything it needs to build the same */
function netStart(id){
  if(!NET.on||NET.role!=='host')return;
  sceneChoice=id;
  const mine=ctlGeom(RW,RH),idx=pickScene(),g=NET.guest||{rw:RW,rh:RH,col:''},world=netWorld([[RW,RH,mine.side,mine.bar],[g.rw,g.rh,g.cs,g.cb]]),seed=(Math.random()*2147483647)|0;
  NET.cols=[COLS[0],g.col&&g.col!==COLS[0]?g.col:(COLS[0]==='#5ad1c8'?'#ffb347':'#5ad1c8')];
  NET.q=[];NET.snaps={};
  newGame({ai:false,net:true,k:1},{scene:idx,seed,world});
  canonState();
  netSend({t:'start',scene:SCENES[idx].id,seed,world,cols:NET.cols,s:packState()});
}
const LOST={left:'The other player left the match.',timeout:'The other phone stopped answering.',version:'The two phones have different versions of the game. Update both and try again.',closed:'The Bluetooth connection dropped.'};
function netClosed(why){
  if(!NET.on&&!NET.want)return;
  const was=NET.on;NET.on=false;NET.want=null;NET.q=[];NET.snaps={};NET.tx=null;
  try{const b=bridge();if(b&&b.btClose)b.btClose();}catch(e){}
  const msg=LOST[why]||LOST.closed;
  if(mode.net&&state!=='menu'){
    // mid-match or on the result screen: say so, and offer the way back
    if(state==='over'){netOverUi();$('ovP').textContent+='  ·  '+msg;return;}
    whistleStop();$('lostMsg').textContent=msg;$('lost').classList.remove('hide');$('pause').classList.add('hide');SFX.lose();vib([120,60,120]);
  }else if(was||!$('bt').classList.contains('hide')){
    if($('bt').classList.contains('hide'))showOnly('bt');
    btView('home');$('btNote').textContent=msg;
  }
}
function netLeave(){
  if(NET.on)netSend({t:'bye'});
  NET.on=false;NET.want=null;NET.q=[];NET.snaps={};NET.tx=null;
  try{const b=bridge();if(b&&b.btClose)b.btClose();}catch(e){}
}
/* the result screen in a linked match: only the host starts the next one */
function netOverUi(){
  const b=$('again');
  if(!mode.net){b.disabled=false;b.textContent='Play again';return;}
  if(!NET.on){b.disabled=true;b.textContent='Disconnected';return;}
  b.disabled=NET.role!=='host';b.textContent=NET.role==='host'?'Play again':'Waiting for host';
}

/* ---------- Bluetooth screens ---------- */
function btView(v){['home','wait','list'].forEach(k=>$('bt'+k[0].toUpperCase()+k.slice(1)).classList.toggle('hide',k!==v));}
function openBt(){
  showOnly('bt');btView('home');
  const ok=!!btBridge();
  $('btHost').disabled=$('btJoin').disabled=!ok;
  $('btNote').textContent=ok?'Open the game on both phones. One taps Host, the other taps Join and picks the host from the list. Stay within a few metres of each other.'
    :'Bluetooth play needs the Android app on two phones. In a browser you can still play 2 Players on one screen.';
}
function btAddDevice(addr,name,paired){
  const box=$('btDevices');
  if([].some.call(box.children,c=>c.dataset.a===addr))return;
  const b=el('button','big full',name+(paired?'  ·  paired':''));b.dataset.a=addr;
  b.addEventListener('click',()=>{
    audio();vib(10);const br=btBridge();if(!br)return;
    $('btStatus2').textContent='Connecting to '+name+'…';br.btConnect(addr);
  });
  box.appendChild(b);
}
/* events from the Android side */
window.__bt=(ev,d)=>{
  d=d==null?'':String(d);
  if(ev==='msg'){netRecv(d);return;}
  if(ev==='status'){$('btStatus').textContent=d;$('btStatus2').textContent=d;return;}
  if(ev==='device'){const p=d.split('|');btAddDevice(p[0],p.slice(2).join('|')||p[0],p[1]==='1');return;}
  if(ev==='connected'){netOpen(NET.want||'guest',d);return;}
  if(ev==='closed'){netClosed(d||'closed');return;}
  if(ev==='error'){NET.want=null;if($('bt').classList.contains('hide'))return;btView('home');$('btNote').textContent=d;}
};
$('btBtn').addEventListener('click',()=>{audio();vib(8);openBt();});
$('btHost').addEventListener('click',()=>{
  audio();vib(10);const b=btBridge();if(!b)return;
  NET.want='host';btView('wait');$('btStatus').textContent='Starting…';b.btHost();
});
$('btJoin').addEventListener('click',()=>{
  audio();vib(10);const b=btBridge();if(!b)return;
  NET.want='guest';btView('list');$('btDevices').textContent='';$('btStatus2').textContent='Looking for phones…';b.btScan();
});
$('btRescan').addEventListener('click',()=>{audio();vib(8);const b=btBridge();if(!b)return;$('btDevices').textContent='';$('btStatus2').textContent='Looking for phones…';b.btScan();});
['btBack','btCancel','btCancel2'].forEach(id=>$(id).addEventListener('click',()=>{vib(8);netLeave();toMenu();}));
$('lostBtn').addEventListener('click',()=>{vib(8);toMenu();});
