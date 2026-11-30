/* ---------- rewards: saved profile, coins, ranks, stars, daily reward, missions, medals, paint ---------- */
/* Everything here is earned by playing and kept on the device (localStorage). Nothing is sold and nothing leaves the phone. */
const SAVE_KEY='tankduel.profile.v1';
const RANKS=['Recruit','Private','Corporal','Sergeant','Lieutenant','Captain','Major','Colonel','Brigadier','General','Marshal','Warlord','Champion','Hero','Legend'];
const xpFor=l=>l*(l+1)*60;                         // total XP needed to hold rank l (0 = Recruit)
const levelOf=xp=>{let l=0;while(l<RANKS.length-1&&xp>=xpFor(l+1))l++;return l;};
const DAILY=[40,60,80,100,130,160,250];            // coins for day 1..7 of a streak, then it loops
const el=(tag,cls,txt)=>{const e=document.createElement(tag);if(cls)e.className=cls;if(txt!=null)e.textContent=txt;return e;};

/* tank paint: bought with coins, or earned by rank, stars or a medal */
const SKINS=[
  {id:'amber',name:'Amber',col:'#ffb347'},
  {id:'crimson',name:'Crimson',col:'#ff6b5e',cost:150},
  {id:'lime',name:'Lime',col:'#a6e35d',cost:150},
  {id:'violet',name:'Violet',col:'#b894ff',cost:250},
  {id:'rose',name:'Rose',col:'#ff8fc7',cost:250},
  {id:'ivory',name:'Ivory',col:'#f1e8d2',cost:400},
  {id:'bronze',name:'Bronze',col:'#c9853f',rank:3},
  {id:'cobalt',name:'Cobalt',col:'#6f9bff',rank:6},
  {id:'gold',name:'Gold',col:'#ffd84a',stars:30},
  {id:'obsidian',name:'Obsidian',col:'#626a80',stars:75},
  {id:'ember',name:'Ember',col:'#ff7a3c',medal:'arsenal'}
];
/* three of these are dealt each day; k says which match figure feeds the mission */
const MISSIONS=[
  {id:'win1',txt:'Win a match',goal:1,coin:40,k:'win'},
  {id:'play3',txt:'Play 3 matches',goal:3,coin:50,k:'game'},
  {id:'score300',txt:'Score 300 points in total',goal:300,coin:60,k:'score'},
  {id:'big40',txt:'Land one hit worth 40 or more',goal:1,coin:50,k:'big'},
  {id:'hits8',txt:'Land 8 hits',goal:8,coin:50,k:'hits'},
  {id:'myth5',txt:'Fire 5 myth weapons',goal:5,coin:50,k:'myth'},
  {id:'place2',txt:'Fight on 2 different battlefields',goal:2,coin:50,k:'place'},
  {id:'mythwin',txt:'Win on a myth battlefield',goal:1,coin:60,k:'mythwin'},
  {id:'clean',txt:'Win without hurting yourself',goal:1,coin:60,k:'clean'},
  {id:'hard',txt:'Beat an Ace CPU',goal:1,coin:100,k:'hard'},
  {id:'margin',txt:'Win by 50 points or more',goal:1,coin:70,k:'margin'},
  {id:'move6',txt:'Move your tank 6 times',goal:6,coin:30,k:'move'}
];
const countKeys=o=>{let n=0;for(const k in o)if(o[k])n++;return n;};
const starTotal=()=>{let n=0;for(const k in PROFILE.stars)n+=PROFILE.stars[k]|0;return n;};
const MEDALS=[
  {id:'first',name:'First Blood',txt:'Win your first match',coin:50,test:p=>p.wins>=1},
  {id:'wins10',name:'Veteran',txt:'Win 10 matches',coin:150,test:p=>p.wins>=10},
  {id:'wins50',name:'Conqueror',txt:'Win 50 matches',coin:500,test:p=>p.wins>=50},
  {id:'streak3',name:'On a Roll',txt:'Win 3 in a row',coin:100,test:p=>p.bestStreak>=3},
  {id:'streak7',name:'Unstoppable',txt:'Win 7 in a row',coin:300,test:p=>p.bestStreak>=7},
  {id:'hard1',name:'Giant Slayer',txt:'Beat an Ace CPU',coin:150,test:p=>p.hardWins>=1},
  {id:'hard10',name:'Iron Will',txt:'Beat an Ace CPU 10 times',coin:400,test:p=>p.hardWins>=10},
  {id:'score250',name:'Sharpshooter',txt:'Score 250 in one match',coin:150,test:p=>p.bestScore>=250},
  {id:'score350',name:'Artillery Ace',txt:'Score 350 in one match',coin:300,test:p=>p.bestScore>=350},
  {id:'big60',name:'Bullseye',txt:'Land a single hit worth 60 or more',coin:120,test:p=>p.bestHit>=60},
  {id:'stars15',name:'Rising Star',txt:'Collect 15 stars',coin:100,test:()=>starTotal()>=15},
  {id:'stars60',name:'Star Marshal',txt:'Collect 60 stars',coin:300,test:()=>starTotal()>=60},
  {id:'starsall',name:'Constellation',txt:'Three stars on every battlefield',coin:1000,test:()=>starTotal()>=SCENES.length*3},
  {id:'tour',name:'World Tour',txt:'Fight on every battlefield',coin:300,test:p=>countKeys(p.places)>=SCENES.length},
  {id:'myths',name:'Mythwalker',txt:'Win on every myth battlefield',coin:400,test:p=>countKeys(p.mythWins)>=SCENES.filter(s=>s.pack==='myth').length},
  {id:'collector',name:'Quartermaster',txt:'Fire every weapon at least once',coin:300,test:p=>countKeys(p.used)>=WKEYS.length},
  {id:'arsenal',name:'Mythic Arsenal',txt:'Fire all 20 myth weapons',coin:200,test:p=>MYTHKEYS.every(k=>p.used[k])},
  {id:'daily7',name:'Dedicated',txt:'Claim the daily reward 7 days running',coin:200,test:p=>p.daily.best>=7},
  {id:'shield',name:'Unbreakable',txt:'Block 100 damage with Aegis',coin:150,test:p=>p.blocked>=100},
  {id:'games100',name:'Old Soldier',txt:'Play 100 matches',coin:400,test:p=>p.games>=100},
  {id:'bt1',name:'Linked Up',txt:'Win a Bluetooth match',coin:150,test:p=>p.btWins>=1},
  {id:'tiers',name:'Pathfinder',txt:'Unlock the Hard battlefields',coin:200,test:()=>tierOpen('hard')},
  {id:'goals30',name:'Completionist',txt:'Complete 30 battlefield goals',coin:300,test:()=>goalTotal()>=30}
];
/* Every battlefield has the same three goals; the score to beat rises with its tier. */
const GOALS=[{name:'First Victory',coin:30},{name:'High Score',coin:40},{name:'3-Star Mastery',coin:60}];
const goalState=sc=>[!!PROFILE.won[sc.id],(PROFILE.best[sc.id]|0)>=TIERS[sc.tier].score,(PROFILE.stars[sc.id]|0)>=3];
const goalText=(sc,i)=>i===0?'First Victory':i===1?'Score '+TIERS[sc.tier].score+'+':'3-Star Mastery';
const goalCount=sc=>goalState(sc).filter(Boolean).length;
const goalTotal=()=>{let n=0;for(const sc of SCENES)n+=goalCount(sc);return n;};
/* Tiers open in order: a tier needs wins on enough different battlefields of the one below it. */
const tierWins=t=>{let n=0;for(const sc of SCENES)if(sc.tier===t&&PROFILE.won[sc.id])n++;return n;};
function tierOpen(t){const need=TIERS[t].need;return !need||(tierOpen(need[0])&&tierWins(need[0])>=need[1]);}
function tierNote(t){
  const need=TIERS[t].need;if(!need||tierOpen(t))return '';
  return Math.min(need[1],tierWins(need[0]))+'/'+need[1]+' '+TIERS[need[0]].name+' wins to unlock '+TIERS[t].name;
}

function freshProfile(){
  return {v:1,coins:0,xp:0,games:0,wins:0,losses:0,draws:0,streak:0,bestStreak:0,bestScore:0,bestHit:0,hardWins:0,blocked:0,
    points:0,damage:0,btGames:0,btWins:0,pvpGames:0,
    stars:{},used:{},places:{},mythWins:{},medals:{},best:{},won:{},goals:{},skin:'amber',skins:{amber:1},
    daily:{last:0,streak:0,best:0},day:{n:0,ids:[],prog:[],paid:[],places:{}}};
}
let memSave=null,dayShift=0;
function loadProfile(){
  let raw=memSave,p=null;
  try{raw=window.localStorage.getItem(SAVE_KEY)||memSave;}catch(e){}
  try{p=raw?JSON.parse(raw):null;}catch(e){}
  const f=freshProfile();
  if(p&&p.v===1)for(const k in f){
    if(p[k]==null)continue;
    if(typeof f[k]==='number')f[k]=Math.max(0,+p[k]||0);
    else if(typeof f[k]==='string')f[k]=String(p[k]);
    else if(typeof p[k]==='object')Object.assign(f[k],p[k]);
  }
  if(!SKINS.some(s=>s.id===f.skin))f.skin='amber';
  f.skins.amber=1;
  for(const id in f.stars)if(f.stars[id]>0)f.won[id]=1;       // profiles from before per-map records: a star means a win
  return f;
}
function saveProfile(){
  const raw=JSON.stringify(PROFILE);memSave=raw;
  try{window.localStorage.setItem(SAVE_KEY,raw);}catch(e){}
}
let PROFILE=loadProfile();
const skinOf=id=>SKINS.find(s=>s.id===id)||SKINS[0];
COLS[0]=skinOf(PROFILE.skin).col;

/* days are counted in the phone's own time zone */
const dayN=()=>{const d=new Date();return Math.floor((d.getTime()-d.getTimezoneOffset()*60000)/86400000)+dayShift;};
/* today's double-coin battlefield, always one the player has unlocked */
function featuredIdx(){
  const open=[];SCENES.forEach((s,i)=>{if(tierOpen(s.tier))open.push(i);});
  return open[Math.floor(mulberry(dayN()*7919+13)()*open.length)];
}

function dailyState(){
  const t=dayN(),d=PROFILE.daily,can=d.last!==t,streak=can?(d.last===t-1?d.streak+1:1):Math.max(1,d.streak);
  return {can,streak,coins:DAILY[(streak-1)%7]};
}
function claimDaily(){
  const s=dailyState();if(!s.can)return 0;
  const d=PROFILE.daily;d.streak=s.streak;d.last=dayN();d.best=Math.max(d.best||0,d.streak);
  PROFILE.coins+=s.coins;checkMedals();saveProfile();
  return s.coins;
}
function rollDay(){
  const t=dayN(),D=PROFILE.day;
  if(D.n===t&&D.ids.length===3&&D.ids.every(id=>MISSIONS.some(m=>m.id===id)))return;
  const R=mulberry(t*9973+7),pool=MISSIONS.slice(),ids=[];
  while(ids.length<3&&pool.length)ids.push(pool.splice(Math.floor(R()*pool.length),1)[0].id);
  PROFILE.day={n:t,ids,prog:[0,0,0],paid:[0,0,0],places:{}};saveProfile();
}
function todaysMissions(){
  rollDay();const D=PROFILE.day;
  return D.ids.map((id,i)=>{const m=MISSIONS.find(x=>x.id===id);return {m,prog:Math.min(m.goal,D.prog[i]||0),paid:!!D.paid[i]};});
}
/* hands out any medal whose condition is now met; returns the new ones */
function checkMedals(){
  const got=[];
  for(const m of MEDALS){
    if(PROFILE.medals[m.id])continue;
    let ok=false;try{ok=m.test(PROFILE);}catch(e){}
    if(ok){PROFILE.medals[m.id]=1;PROFILE.coins+=m.coin;got.push(m);}
  }
  syncSkins();
  return got;
}
function skinState(sk){
  const owned=!!PROFILE.skins[sk.id];
  let label=owned?(PROFILE.skin===sk.id?'In use':'Tap to use'):'';
  if(!owned){
    if(sk.cost)label=String(sk.cost);
    else if(sk.rank!=null)label='Rank: '+RANKS[sk.rank];
    else if(sk.stars)label=sk.stars+' stars';
    else if(sk.medal)label='Medal: '+MEDALS.find(m=>m.id===sk.medal).name;
  }
  return {owned,label,buy:!owned&&!!sk.cost};
}
function syncSkins(){
  const lv=levelOf(PROFILE.xp),st=starTotal();
  for(const sk of SKINS){
    if(PROFILE.skins[sk.id])continue;
    if((sk.rank!=null&&lv>=sk.rank)||(sk.stars&&st>=sk.stars)||(sk.medal&&PROFILE.medals[sk.medal]))PROFILE.skins[sk.id]=1;
  }
}
function equipSkin(id){
  if(!PROFILE.skins[id])return false;
  PROFILE.skin=id;COLS[0]=skinOf(id).col;saveProfile();return true;
}
function buySkin(id){
  const sk=skinOf(id);
  if(PROFILE.skins[id]||!sk.cost||PROFILE.coins<sk.cost)return false;
  PROFILE.coins-=sk.cost;PROFILE.skins[id]=1;return equipSkin(id);
}

/* Called once when a match ends. Every match adds its points and damage to the lifetime totals. Matches against
   the CPU or over Bluetooth also pay coins and XP, award stars, and move goals, tiers, missions and medals on. */
function settleMatch(){
  rollDay();
  const p=PROFILE,me=mode.net?tanks[NET.me]:tanks[0],foe=enemyOf(me),id=scene.id;
  const sum={cpu:mode.ai||!!mode.net,rows:[],coins:0,xp:0,stars:0,newStars:0,medals:[],missions:[],rankUp:null,lv0:levelOf(p.xp),xp0:p.xp};
  const add=(txt,c)=>{c=Math.round(c);if(c>0){sum.rows.push([txt,c]);sum.coins+=c;}};
  const open0={normal:tierOpen('normal'),hard:tierOpen('hard')};
  p.points+=me.score;p.damage+=me.st.dealt;
  if(!sum.cpu){p.pvpGames++;add('Friendly match',15);sum.xp=15;}
  else{
    const win=me.score>foe.score,draw=me.score===foe.score,ace=!mode.net&&mode.k<0.8,rookie=!mode.net&&mode.k>1.6,dm=ace?1.5:rookie?0.75:1,margin=me.score-foe.score;
    p.games++;if(mode.net)p.btGames++;
    if(win){p.wins++;p.streak++;p.bestStreak=Math.max(p.bestStreak,p.streak);if(ace)p.hardWins++;if(mode.net)p.btWins++;if(scene.pack==='myth')p.mythWins[id]=1;p.won[id]=1;}
    else{p.streak=0;if(draw)p.draws++;else p.losses++;}
    p.bestScore=Math.max(p.bestScore,me.score);p.bestHit=Math.max(p.bestHit,me.st.maxHit);p.blocked+=me.st.blocked;
    p.best[id]=Math.max(p.best[id]|0,me.score);
    for(const k in me.st.used)p.used[k]=1;
    add(win?'Victory':draw?'Draw':'Battle fought',(win?60:draw?30:20)*dm);
    add('Score bonus',Math.floor(me.score/10));
    if(win&&p.streak>=2)add('Win streak of '+p.streak,Math.min(p.streak,5)*10);
    if(!p.places[id]){p.places[id]=1;add('New battlefield',15);}
    if(win){
      // one star for the win, two for a clear win, three for a crushing one (or any clear win over an Ace); a Rookie stops at two
      let st=1;if(margin>=40)st=2;if(st===2&&(ace||(!rookie&&margin>=100)))st=3;
      sum.stars=st;const old=p.stars[id]|0;
      if(st>old){sum.newStars=st-old;p.stars[id]=st;add(sum.newStars>1?sum.newStars+' new stars':'New star',25*sum.newStars);}
    }
    if(SCENES[featuredIdx()].id===id)add('Featured battlefield, doubled',sum.coins);
    sum.xp=Math.round((40+me.score/4+(win?60:draw?20:0))*dm);
    // this battlefield's own goals
    const gs=goalState(scene);let paid=p.goals[id]|0;
    gs.forEach((ok,i)=>{if(ok&&!(paid&(1<<i))){paid|=1<<i;add('Goal: '+goalText(scene,i),GOALS[i].coin);}});
    p.goals[id]=paid;
    for(const t of ['normal','hard'])if(!open0[t]&&tierOpen(t)){sum.unlocked=t;add(TIERS[t].name+' battlefields unlocked',100);}
    const D=p.day;D.places[id]=1;
    const fig={game:1,win:win?1:0,score:me.score,big:me.st.maxHit>=40?1:0,hits:me.st.hits,myth:me.st.myth,mythwin:win&&scene.pack==='myth'?1:0,
      clean:win&&me.st.self===0?1:0,hard:win&&ace?1:0,margin:win&&margin>=50?1:0,move:me.st.moved};
    D.ids.forEach((mid,i)=>{
      const m=MISSIONS.find(x=>x.id===mid);if(!m||D.paid[i])return;
      D.prog[i]=m.k==='place'?countKeys(D.places):(D.prog[i]||0)+(fig[m.k]||0);
      if(D.prog[i]>=m.goal){D.paid[i]=1;sum.missions.push(m);add('Mission: '+m.txt,m.coin);}
    });
  }
  p.xp+=sum.xp;p.coins+=sum.coins;
  const lv1=levelOf(p.xp);
  if(lv1>sum.lv0){const bonus=lv1*40;sum.rankUp=RANKS[lv1];sum.rows.push(['Promoted to '+RANKS[lv1],bonus]);sum.coins+=bonus;p.coins+=bonus;}
  for(const m of checkMedals()){sum.medals.push(m);sum.rows.push(['Medal: '+m.name,m.coin]);sum.coins+=m.coin;}
  sum.lv1=lv1;sum.xp1=p.xp;
  saveProfile();
  return sum;
}

/* ---------- reward screens ---------- */
function setRankBar(lvEl,nameEl,nextEl,fillEl,xp,note){
  const lv=levelOf(xp),a=xpFor(lv),b=xpFor(lv+1),top=lv>=RANKS.length-1;
  lvEl.textContent=lv+1;nameEl.textContent=RANKS[lv]+(note||'');
  nextEl.textContent=top?'Top rank':(b-xp)+' XP to '+RANKS[lv+1];
  fillEl.style.width=(top?100:Math.round((xp-a)/(b-a)*100))+'%';
}
function updateMenu(){
  rollDay();
  setRankBar($('pfLv'),$('pfRank'),$('pfNext'),$('pfXp'),PROFILE.xp);
  $('pfCoins').textContent=PROFILE.coins;$('pfStars').textContent=starTotal()+' / '+SCENES.length*3;
  const d=dailyState(),btn=$('dailyBtn');
  btn.disabled=!d.can;
  btn.textContent=d.can?'Claim daily reward · day '+(((d.streak-1)%7)+1)+' · +'+d.coins+' coins':'Daily reward claimed · '+d.streak+(d.streak===1?' day':' days')+' in a row';
  const left=todaysMissions().filter(q=>!q.paid).length;
  $('featTip').textContent='Featured today: '+SCENES[featuredIdx()].name+', double coins. '+(left?left+(left===1?' mission':' missions')+' open.':'All missions done.');
  $('h0').style.color=COLS[0];
}
function renderOver(sum){
  const box=$('ovR');box.textContent='';
  for(const r of sum.rows){
    const e=el('div','row'+(/^(Medal|Promoted|Mission|Goal|Easy|Normal|Hard)/.test(r[0])?' hi':''));
    e.appendChild(el('span',null,r[0]));e.appendChild(el('b','coin','+'+r[1]));box.appendChild(e);
  }
  const tot=el('div','row tot');tot.appendChild(el('span',null,'Total · +'+sum.xp+' XP'));tot.appendChild(el('b','coin','+'+sum.coins));box.appendChild(tot);
  const st=$('ovStars');st.textContent='';
  if(sum.cpu)for(let i=0;i<3;i++)st.appendChild(el(i<sum.stars?'b':'span',null,'★'));
  st.classList.toggle('hide',!sum.cpu);
  const fill=$('ovXp');
  setRankBar($('ovLv'),$('ovRank'),$('ovXpT'),fill,sum.rankUp?xpFor(sum.lv1):sum.xp0,sum.rankUp?' · promoted':'');
  const target=sum.xp1;
  setTimeout(()=>{setRankBar($('ovLv'),$('ovRank'),$('ovXpT'),fill,target,sum.rankUp?' · promoted':'');},80);
  if(sum.coins>0)setTimeout(()=>SFX.coin(),600);
  if(sum.medals.length||sum.rankUp||sum.unlocked)setTimeout(()=>SFX.medal(),1000);
}
function tankIcon(col){
  const c=mkCanvas(128,72),x=c.getContext('2d');x.translate(62,68);x.scale(2,2);
  x.fillStyle='#17181d';rrp(x,-26,-11,52,12,6);x.fill();
  x.fillStyle='#6f7687';for(let i=-20;i<=20;i+=8){x.beginPath();x.arc(i,-5,3.2,0,TAU);x.fill();}
  x.save();x.translate(0,-24);x.rotate(-0.5);x.fillStyle='#666c78';x.fillRect(3,-2.4,24,4.8);x.fillStyle='#22252d';x.fillRect(24,-3.6,5,7.2);x.restore();
  let g=x.createLinearGradient(0,-21,0,-12);g.addColorStop(0,shade(col,0.22));g.addColorStop(1,shade(col,-0.5));
  x.fillStyle=g;x.beginPath();x.moveTo(-25,-12);x.lineTo(-22,-20);x.lineTo(13,-20);x.lineTo(28,-13.5);x.lineTo(28,-12);x.closePath();x.fill();
  g=x.createLinearGradient(0,-31,0,-20);g.addColorStop(0,shade(col,0.34));g.addColorStop(1,shade(col,-0.48));
  x.fillStyle=g;x.beginPath();x.moveTo(-12,-20);x.lineTo(-13.5,-26);x.lineTo(-8,-30.5);x.lineTo(5,-30.5);x.lineTo(13.5,-25);x.lineTo(12.5,-20);x.closePath();x.fill();
  return c;
}
const skinIcons={};
function openRewards(){
  rollDay();syncSkins();
  const scr=$('rewScroll'),keep=$('rew').classList.contains('hide')?0:scr.scrollTop,box=$('rewBody');
  box.textContent='';$('rewCoins').textContent=PROFILE.coins;
  const sec=t=>{const s=el('div','sec');s.appendChild(el('h3',null,t));box.appendChild(s);return s;};
  // daily reward calendar
  let s=sec('Daily reward · come back every day, day 7 pays most');
  const d=dailyState(),pos=(d.streak-1)%7,days=el('div','days');
  DAILY.forEach((c,i)=>{
    const e=el('div','day'+((i<pos||(i===pos&&!d.can))?' done':'')+(i===pos&&d.can?' now':''));
    e.appendChild(document.createTextNode('Day '+(i+1)));e.appendChild(el('b','coin',c));days.appendChild(e);
  });
  s.appendChild(days);
  // missions
  s=sec('Today\'s missions · played against the CPU');
  for(const q of todaysMissions()){
    const r=el('div','mis'+(q.paid?' done':'')),t=el('div','mt'),bar=el('div','xp'),fill=el('i');
    t.appendChild(el('div',null,q.m.txt+(q.paid?'  ✓':'')));fill.style.width=Math.round(q.prog/q.m.goal*100)+'%';bar.appendChild(fill);t.appendChild(bar);
    r.appendChild(t);r.appendChild(el('small',null,q.prog+' / '+q.m.goal));r.appendChild(el('b','coin',q.m.coin));s.appendChild(r);
  }
  // garage
  s=sec('Garage · paint for your tank');
  const gar=el('div','garage');
  for(const sk of SKINS){
    const stt=skinState(sk),b=el('button','skin'+(PROFILE.skin===sk.id?' on':'')+(stt.owned?'':' lock'));
    b.appendChild(skinIcons[sk.id]||(skinIcons[sk.id]=tankIcon(sk.col)));b.appendChild(document.createTextNode(sk.name));
    b.appendChild(el('small',stt.buy?'coin':null,stt.label));
    b.addEventListener('click',()=>{
      audio();
      if(PROFILE.skins[sk.id]){equipSkin(sk.id);SFX.tick();}
      else if(buySkin(sk.id))SFX.coin();
      else{SFX.beep();return;}
      vib(10);openRewards();
    });
    gar.appendChild(b);
  }
  s.appendChild(gar);
  // medals
  s=sec('Medals · '+countKeys(PROFILE.medals)+' of '+MEDALS.length);
  const med=el('div','medals');
  for(const m of MEDALS){
    const e=el('div','medal'+(PROFILE.medals[m.id]?' got':'')),t=el('div');
    e.appendChild(el('i',null,'★'));t.appendChild(el('b',null,m.name));t.appendChild(el('small',null,m.txt+' · +'+m.coin));e.appendChild(t);med.appendChild(e);
  }
  s.appendChild(med);
  // record
  s=sec('Record');
  const p=PROFILE;
  s.appendChild(el('div','rec','Matches '+p.games+' · won '+p.wins+' · lost '+p.losses+' · drawn '+p.draws+' · best score '+p.bestScore+' · best hit '+p.bestHit+' · longest streak '+p.bestStreak));
  showOnly('rew');
  scr.scrollTop=keep;
}

/* ---------- player profile ---------- */
function openProfile(){
  rollDay();syncSkins();
  const p=PROFILE,box=$('profBody');box.textContent='';
  const sec=t=>{const s=el('div','sec');if(t)s.appendChild(el('h3',null,t));box.appendChild(s);return s;};
  // rank strip
  let s=sec();
  const strip=el('div','prof'),rk=el('div','rk'),lv=el('b'),pm=el('div','pfm'),pl=el('div','pfl'),nm=el('b'),nx=el('span'),bar=el('div','xp'),fill=el('i'),pc=el('div','pfc');
  rk.appendChild(lv);pl.appendChild(nm);pl.appendChild(nx);bar.appendChild(fill);pm.appendChild(pl);pm.appendChild(bar);
  pc.appendChild(el('span','coin',p.coins));pc.appendChild(el('span','star',starTotal()+' / '+SCENES.length*3));
  strip.appendChild(rk);strip.appendChild(pm);strip.appendChild(pc);s.appendChild(strip);
  setRankBar(lv,nm,nx,fill,p.xp);
  // lifetime figures
  s=sec('Lifetime');
  const played=p.games+p.pvpGames,grid=el('div','stats');
  [['Total points',p.points],['Damage dealt',p.damage],['Matches played',played],['Matches won',p.wins],
   ['Win rate',p.games?Math.round(p.wins/p.games*100)+'%':'–'],['Best score',p.bestScore],['Best single hit',p.bestHit],['Longest win streak',p.bestStreak],
   ['Bluetooth wins',p.btWins+' of '+p.btGames],['Medals',countKeys(p.medals)+' of '+MEDALS.length],['Tank paints',countKeys(p.skins)+' of '+SKINS.length],['Goals done',goalTotal()+' of '+SCENES.length*3]
  ].forEach(r=>{const e=el('div','stat');e.appendChild(el('b',null,r[1]));e.appendChild(el('small',null,r[0]));grid.appendChild(e);});
  s.appendChild(grid);
  // paints and medals held
  s=sec('Tank paints unlocked');
  const chips=el('div','chips');
  for(const sk of SKINS)if(p.skins[sk.id]){const c=el('span','chip'+(p.skin===sk.id?' on':''),sk.name);const dot=el('i');dot.style.background=sk.col;c.insertBefore(dot,c.firstChild);chips.appendChild(c);}
  s.appendChild(chips);
  s=sec('Medals earned');
  const mc=el('div','chips');let any=false;
  for(const m of MEDALS)if(p.medals[m.id]){any=true;mc.appendChild(el('span','chip gold',m.name));}
  if(!any)mc.appendChild(el('span','chip','None yet. Win a match to earn the first.'));
  s.appendChild(mc);
  // every battlefield's goals, by tier
  for(const t of TIER_ORDER){
    const list=SCENES.filter(sc=>sc.tier===t),open=tierOpen(t);
    let done=0;for(const sc of list)done+=goalCount(sc);
    s=sec(TIERS[t].name+' battlefields · '+done+' of '+list.length*3+' goals'+(open?'':' · locked: '+tierNote(t)));
    const rows=el('div','maps');
    for(const sc of list){
      const r=el('div','map'+(open?'':' lock')),head=el('div','mh'),st=el('span','st'),n=p.stars[sc.id]|0,gs=goalState(sc);
      head.appendChild(el('b',null,sc.name));
      for(let i=0;i<3;i++)st.appendChild(el(i<n?'b':'s',null,'★'));
      head.appendChild(st);head.appendChild(el('small',null,'best '+(p.best[sc.id]|0)));
      r.appendChild(head);
      const gl=el('div','gl');
      gs.forEach((ok,i)=>gl.appendChild(el('span','goal'+(ok?' ok':''),(ok?'✓ ':'')+goalText(sc,i))));
      r.appendChild(gl);rows.appendChild(r);
    }
    s.appendChild(rows);
  }
  showOnly('prof');
  try{$('profScroll').scrollTop=0;}catch(e){}
}
