/* ---------- weapon loadout: choose your ten shots before a match ---------- */
const LOAD_N=10;
function cleanLo(l){
  const s=[];
  (Array.isArray(l)?l:[]).forEach(k=>{if(typeof k==='string'&&WEAPONS[k]&&s.indexOf(k)<0&&s.length<LOAD_N)s.push(k);});
  return s;
}
const LO=(()=>{
  try{const o=JSON.parse(localStorage.getItem('tankduel.loadout.v1')||'{}');return {a:cleanLo(o.a),b:cleanLo(o.b)};}
  catch(e){return {a:[],b:[]};}
})();
function saveLo(){try{localStorage.setItem('tankduel.loadout.v1',JSON.stringify(LO));}catch(e){}}
/* The weapons a tank is asked to carry. Anything not chosen is filled at random by mkTank, and the CPU always draws at random. */
function loadoutFor(i){
  if(mode.net)return i===NET.me?LO.a:cleanLo(NET.guest&&NET.guest.lo);
  if(i===1&&mode.ai)return [];
  return i===0?LO.a:LO.b;
}

let ldKey='a',ldSel=[],ldDone=null,ldBack=null;
const ldCards={};
function ldRender(){
  const n=ldSel.length;
  $('ldCount').textContent=n+' / '+LOAD_N;
  for(const k of WKEYS){
    const c=ldCards[k];if(!c)continue;
    const at=ldSel.indexOf(k);
    c.d.classList.toggle('on',at>=0);
    c.n.textContent=at>=0?String(at+1):'';
  }
  $('ldGo').textContent=ldDone&&ldDone.save?'Save':'Start';
  $('ldNote').textContent=n>=LOAD_N?'full: tap a weapon to take it out'
    :n===0?'tap weapons to pick up to '+LOAD_N+'; leave it empty for a random set'
    :(LOAD_N-n)+' more, or start now and the rest are random';
}
function ldBuild(){
  const box=$('ldlist');
  if(box.childElementCount)return;
  const add=k=>{
    const w=WEAPONS[k],c=CLASSES[w.cls],d=el('button','arm pk');
    d.appendChild(armIcons[k]||(armIcons[k]=shellIcon(k,88,56)));
    const t=el('div');
    t.appendChild(el('b',null,w.name));t.appendChild(el('small',null,w.info));
    t.appendChild(el('em','cls '+w.cls,c.name+(w.pts?' · up to '+w.pts+' pts':'')));
    d.appendChild(t);
    const n=el('i','ordn');d.appendChild(n);
    d.addEventListener('click',()=>{
      audio();
      const at=ldSel.indexOf(k);
      if(at>=0){ldSel.splice(at,1);SFX.tick();vib(8);}
      else if(ldSel.length>=LOAD_N){SFX.beep();vib(20);}
      else{ldSel.push(k);SFX.tick();vib(8);}
      ldRender();
    });
    ldCards[k]={d,n};box.appendChild(d);
  };
  box.appendChild(el('div','sech','Heroes · '+HEROKEYS.length));
  HEROKEYS.forEach(add);
  box.appendChild(el('div','sech','Myth and legend · '+MYTHKEYS.length));
  MYTHKEYS.forEach(add);
  box.appendChild(el('div','sech','Classic · '+(WKEYS.length-MYTHKEYS.length-HEROKEYS.length)));
  WKEYS.forEach(k=>{if(!WEAPONS[k].pack)add(k);});
}
/* key 'a' is the player (or Player 1), 'b' is Player 2. done runs after Start; back runs after Back. */
function openLoadout(key,title,done,back,save){
  ldBuild();
  ldKey=key;ldSel=LO[key].slice();ldDone=done;ldDone.save=!!save;ldBack=back;
  $('ldTitle').textContent=title;
  ldRender();
  showOnly('load');
  try{$('ldScroll').scrollTop=0;}catch(e){}
}
$('ldRand').addEventListener('click',()=>{
  audio();vib(10);SFX.tick();
  const p=WKEYS.slice();
  for(let i=p.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1)),t=p[i];p[i]=p[j];p[j]=t;}
  ldSel=p.slice(0,LOAD_N);ldRender();
});
$('ldClear').addEventListener('click',()=>{audio();vib(8);ldSel=[];ldRender();});
$('ldGo').addEventListener('click',()=>{
  audio();vib(12);
  LO[ldKey]=ldSel.slice();saveLo();
  const f=ldDone;if(f)f();
});
$('ldBack').addEventListener('click',()=>{vib(8);if(ldBack)ldBack();});
