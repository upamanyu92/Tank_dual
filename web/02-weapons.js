/* ---------- weapons: catalog, shell art, trails ---------- */
const WEAPONS={
  pebble:{name:'Pebble',info:'Plain shell',r:30,d:30,boom:'fire'},
  thumper:{name:'Thumper',info:'Big, heavy blast',r:56,d:45,boom:'big'},
  tri:{name:'Tri-Shot',info:'Three tracer rounds',r:24,d:20,count:3,spread:5,boom:'pop'},
  scatter:{name:'Scatter Pod',info:'Splits into five bomblets',r:22,d:14,split:5,kids:['bomblet'],boom:'pop'},
  mole:{name:'Mole',info:'Drills in, then bursts',r:32,d:38,drill:true,boom:'dirt'},
  mud:{name:'Mud Slinger',info:'Piles up a mound of dirt',r:46,d:8,dirt:true,boom:'mud'},
  hopper:{name:'Hopper',info:'Bounces twice',r:34,d:36,bounce:2,rest:0.62,boom:'fire'},
  needle:{name:'Needle',info:'Fast, ignores wind',r:16,d:55,nowind:true,fast:1.25,boom:'pierce'},
  skyfall:{name:'Skyfall',info:'Flare calls five missiles',r:22,d:15,rain:5,child:'missile',boom:'fire'},
  nuke:{name:'Titan',info:'Enormous blast. Stand clear',r:92,d:70,fast:0.92,boom:'nuke'},
  flak:{name:'Flak Burst',info:'Seven fast pellets',r:15,d:11,count:7,spread:2.4,fast:1.15,boom:'pop'},
  twin:{name:'Twin Rockets',info:'Two rockets side by side',r:28,d:26,count:2,spread:3.2,boom:'fire'},
  comet:{name:'Comet',info:'Very fast shard of ice',r:36,d:38,fast:1.38,boom:'ice'},
  quake:{name:'Tremor',info:'Shakes a wide stretch of ground',r:150,d:30,quake:true,boom:'none'},
  wall:{name:'Bulwark',info:'Raises a wall of earth',r:16,d:6,wall:true,boom:'mud'},
  frost:{name:'Frostbite',info:'Blast that leaves ice spikes',r:34,d:30,spikes:true,boom:'ice'},
  firework:{name:'Firework',info:'Bursts into eight stars',r:18,d:12,split:8,radial:150,kids:['star'],boom:'star'},
  hydra:{name:'Hydra',info:'Splits, then splits again',r:16,d:8,split:3,gens:2,kids:['hydra2','hydra3'],boom:'pop'},
  meteor:{name:'Meteor Storm',info:'Flare calls six meteors',r:26,d:16,rain:6,rainVx:150,child:'rock',boom:'fire'},
  bomber:{name:'Air Raid',info:'A plane carpets the target',r:24,d:15,plane:6,child:'bomb',boom:'fire'},
  fountain:{name:'Fire Fountain',info:'Sprays fireballs where it lands',r:18,d:8,fount:9,child:'fireball',boom:'fire'},
  swarm:{name:'Drone Swarm',info:'Four drones hunt the enemy',r:16,d:12,split:4,kids:['drone'],kidHoming:3.4,boom:'pop'},
  seeker:{name:'Seeker',info:'Missile that homes in',r:30,d:34,homing:2.6,boom:'fire'},
  boomer:{name:'Boomerang',info:'Curves back toward you',r:26,d:30,boomerang:true,boom:'pop'},
  phantom:{name:'Phantom',info:'Passes straight through the ground',r:30,d:32,ghost:true,boom:'void'},
  skipper:{name:'Skipper',info:'Skips up to five times',r:24,d:26,bounce:5,rest:0.8,boom:'pop'},
  roller:{name:'Roller',info:'Rolls downhill into its target',r:32,d:34,roll:true,boom:'fire'},
  sticky:{name:'Sticky Charge',info:'Sticks, beeps, then blows',r:44,d:42,stick:1.4,boom:'fire'},
  grenade:{name:'Grenade',info:'Bounces until the fuse runs out',r:36,d:36,bounce:99,rest:0.5,fuse:2.8,boom:'fire'},
  napalm:{name:'Napalm',info:'Burning pool that flows downhill',r:12,d:6,pool:'fire',boom:'fire'},
  acid:{name:'Acid Flask',info:'Eats a deep pit into the ground',r:10,d:4,pool:'acid',boom:'acid'},
  orbital:{name:'Orbital Lance',info:'Beacon calls a beam from above',r:14,d:50,beam:true,boom:'none'},
  laser:{name:'Laser',info:'Instant straight beam',r:14,d:36,hitscan:true,boom:'pierce'},
  tesla:{name:'Tesla Coil',info:'Lightning arcs to nearby tanks',r:18,d:30,arc:190,boom:'pierce'},
  hole:{name:'Singularity',info:'Pulls everything in, then implodes',r:48,d:44,vortex:true,boom:'void'},
  twister:{name:'F5 Tornado',info:'Giant funnel that hurls tanks into the air',r:8,d:28,twist:true,boom:'none'},
  emp:{name:'Shock Pulse',info:'Wide shock ring, no crater',r:130,d:26,pulse:true,boom:'emp'},
  chain:{name:'Chain Charge',info:'Five blasts march forward',r:22,d:14,chain:5,boom:'fire'},
  jack:{name:'Jackhammer',info:'Pounds one spot four times',r:20,d:12,hop:4,boom:'pop'},
  /* myth pack: drawn from Norse, Greek, Egyptian and Arthurian legend */
  mjolnir:{name:'Mjölnir',info:'Hammer blow that calls down lightning',r:40,d:32,thunder:130,boom:'big',pack:'myth'},
  gungnir:{name:'Gungnir',info:'The spear that seeks its mark',r:20,d:36,homing:4.4,nowind:true,fast:1.1,boom:'pierce',pack:'myth'},
  horn:{name:'Gjallarhorn',info:'Horn blast that hurls tanks back',r:125,d:22,pulse:true,knock:46,boom:'sonic',pack:'myth'},
  fenrir:{name:"Fenrir's Bite",info:'Lands, then runs down its prey',r:30,d:34,runner:150,boom:'fire',pack:'myth'},
  serpent:{name:'Jörmungandr',info:'Burrows along, erupts underneath',r:34,d:38,burrow:210,boom:'dirt',pack:'myth'},
  surt:{name:"Surt's Flame",info:'Six fire blasts scorch a path',r:20,d:11,chain:6,chainFire:true,boom:'fire',pack:'myth'},
  ragnarok:{name:'Ragnarök',info:'Eight burning rocks and a quake',r:24,d:13,rain:8,rainVx:110,rainGap:32,rainQuake:true,child:'rock',boom:'fire',pack:'myth'},
  seed:{name:'Seed of Yggdrasil',info:'Raises a living hill with trees',r:54,d:10,grow:true,boom:'none',pack:'myth'},
  keraunos:{name:'Thunderbolt',info:'Instant bolt that blasts where it lands',r:26,d:30,hitscan:true,ray:'bolt',boom:'pierce',pack:'myth'},
  trident:{name:"Poseidon's Trident",info:'Three geysers that shove tanks',r:22,d:16,geyser:3,knock:18,boom:'water',pack:'myth'},
  aegis:{name:'Aegis',info:'Shield: blocks the next attack and scores half of it',r:0,d:0,self:'shield',boom:'none',pack:'myth'},
  medusa:{name:"Medusa's Gaze",info:'Turns a tank to stone: no moving, extra damage',r:12,d:22,hitscan:true,ray:'gaze',boom:'acid',pack:'myth'},
  pandora:{name:"Pandora's Jar",info:'Spills seven surprises',r:20,d:10,fount:7,child:'*',boom:'pop',pack:'myth'},
  greekfire:{name:'Greek Fire',info:'Three pots of clinging flame',r:12,d:5,count:3,spread:6,pool:'fire',poolN:5,poolLife:2.2,boom:'fire',pack:'myth'},
  helios:{name:'Chariot of Helios',info:'Drops fire all along its path',r:20,d:12,dropper:0.17,child:'fireball',boom:'fire',pack:'myth'},
  anvil:{name:"Hephaestus' Anvil",info:'Stops at the top, then plunges',r:44,d:46,plunge:true,boom:'big',pack:'myth'},
  ra:{name:'Eye of Ra',info:'Sun beam sweeps across the ground',r:10,d:30,sweep:96,boom:'none',pack:'myth'},
  scarab:{name:'Scarab Swarm',info:'Five beetles scuttle to the enemy',r:14,d:7,split:5,kids:['scarabkid'],kidRunner:110,boom:'pop',pack:'myth'},
  khopesh:{name:'Khopesh',info:'Cuts through a hill and flies on',r:28,d:34,cleave:true,boom:'pop',pack:'myth'},
  excalibur:{name:'Excalibur',info:'Strikes the earth, light races both ways',r:130,d:28,slash:true,boom:'none',pack:'myth'},
  /* hero pack: original weapons in the spirit of comic-book powers; names and looks are our own */
  smashed:{name:'Smashed',info:'Seismic slam: wide crater, rock spikes, heavy damage',r:74,d:60,slam:true,boom:'big',pack:'hero'},
  webshot:{name:'WebShot',info:'Web volley that sticks and pins the tank next turn',r:16,d:6,count:5,spread:1.7,fast:1.18,web:true,boom:'web',pack:'hero'},
  arccore:{name:'Arc Core',info:'Sustained heat beam that burns straight through',r:16,d:50,hitscan:true,ray:'heat',boom:'pierce',pack:'hero'},
  volley:{name:'Alloy Volley',info:'Ten piercing arrows in a tight arc',r:11,d:10,count:10,spread:0.42,tight:1,fast:1.3,pierce:true,boom:'pop',pack:'hero'},
  disc:{name:'Ricochet Disc',info:'Steel disc that rebounds for up to three hits, 50 points each',r:12,d:12,disc:3,lowg:0.45,bounce:4,rest:0.82,fast:1.12,boom:'pop',pack:'hero'},
  thunderstrike:{name:'Thunder Strike',info:'Marks the ground, then calls down a lightning blast',r:46,d:45,callbolt:true,boom:'none',pack:'hero'},
  claws:{name:'Kinetic Claws',info:'Three ripping slashes where it lands',r:10,d:14,claws:3,fast:1.3,lowg:0.7,boom:'none',pack:'hero'},
  portal:{name:'Portal Drop',info:'Opens a rift that drops a heavy core from the sky',r:40,d:48,portal:true,boom:'none',pack:'hero'},
  sonic:{name:'Sonic Pulse',info:'Three spreading shock rings that shove tanks',r:20,d:18,rings:3,boom:'sonic',pack:'hero'}
};
const WKEYS=Object.keys(WEAPONS);
WKEYS.forEach(k=>{WEAPONS[k].key=k;});
const MYTHKEYS=WKEYS.filter(k=>WEAPONS[k].pack==='myth'),HEROKEYS=WKEYS.filter(k=>WEAPONS[k].pack==='hero');
/* Points, on a 1 to 500 scale: what one full-strength blast or hit of each weapon is worth. A blast that only
   clips a tank pays the same share of these as it does of the damage. Light shells sit around 20-30, multi-hit
   weapons count each hit, heavy and special weapons reach about 120, and the biggest climb towards 500. */
const PTS={
  pebble:28,thumper:120,tri:25,scatter:30,mole:90,mud:20,hopper:70,needle:110,skyfall:40,nuke:480,flak:18,twin:60,comet:90,quake:160,wall:20,
  frost:80,firework:20,hydra:15,meteor:45,bomber:50,fountain:20,swarm:45,seeker:100,boomer:80,phantom:100,skipper:70,roller:90,sticky:130,
  grenade:100,napalm:20,acid:15,orbital:400,laser:110,tesla:100,hole:200,twister:120,emp:90,chain:35,jack:30,
  mjolnir:140,gungnir:110,horn:70,fenrir:100,serpent:110,surt:30,ragnarok:35,seed:25,keraunos:120,trident:45,aegis:0,medusa:90,pandora:30,
  greekfire:20,helios:30,anvil:150,ra:160,scarab:30,khopesh:90,excalibur:180,
  smashed:125,webshot:15,arccore:120,volley:25,disc:50,thunderstrike:220,claws:40,portal:160,sonic:55
};
WKEYS.forEach(k=>{WEAPONS[k].pts=PTS[k];});
/* points for dmg damage done by weapon key; no key (weather) pays three points per point of damage */
function ptsOf(key,dmg){
  const w=key&&WEAPONS[key];
  const r=w&&w.d>0?w.pts/w.d:3;
  return clamp(Math.round(dmg*r),1,500);
}
/* Weapon classes. Each has its own way of dealing damage and its own answer to the weather.
   core: share of the blast reach that does full damage; exp: how fast it falls away past that (1 is a straight
   line, higher is sharper); floor: least share anything inside the reach takes; wind and rain: how hard each
   pushes on the shell in flight. */
const CLASSES={
  shell:{name:'Shell',note:'even blast',core:0,exp:1,floor:0,wind:1,rain:1},
  heavy:{name:'Heavy',note:'wide, full-strength core',core:0.38,exp:1.25,floor:0.12,wind:0.8,rain:1.5},
  cluster:{name:'Cluster',note:'many small, sharp hits',core:0.12,exp:1.4,floor:0,wind:1.3,rain:1.1},
  rocket:{name:'Rocket',note:'strong near the hit',core:0.18,exp:1.4,floor:0,wind:1.2,rain:1.3},
  crawler:{name:'Crawler',note:'full damage on contact',core:0.6,exp:1,floor:0,wind:1,rain:1},
  beam:{name:'Energy',note:'ignores wind and rain',core:0.75,exp:1,floor:0,wind:0,rain:0},
  fire:{name:'Burner',note:'low hit, keeps burning',core:0,exp:0.7,floor:0,wind:1.1,rain:1.2},
  status:{name:'Tactical',note:'light hit, lasting effect',core:0.2,exp:2,floor:0.15,wind:1,rain:1}
};
const CLASSOF={
  shell:['pebble','tri','hopper','needle','comet','frost','boomer','skipper','grenade','khopesh'],
  heavy:['thumper','nuke','quake','sticky','jack','mjolnir','anvil'],
  cluster:['scatter','skyfall','flak','firework','hydra','meteor','bomber','ragnarok','pandora'],
  rocket:['twin','swarm','seeker','gungnir'],
  crawler:['mole','roller','twister','chain','fenrir','serpent','scarab'],
  beam:['phantom','orbital','laser','tesla','hole','emp','keraunos','ra','excalibur'],
  fire:['fountain','napalm','acid','surt','greekfire','helios'],
  status:['mud','wall','horn','seed','trident','aegis','medusa']
};
CLASSOF.heavy.push('smashed','portal');CLASSOF.status.push('webshot','sonic');CLASSOF.beam.push('arccore','thunderstrike');
CLASSOF.shell.push('volley','disc');CLASSOF.crawler.push('claws');
for(const c in CLASSOF)for(const k of CLASSOF[c])WEAPONS[k].cls=c;
const kidOf=w=>w._kid||(w._kid={r:w.r,d:w.d,boom:w.boom,key:w.key,cls:w.cls});
/* what Pandora's Jar can throw out */
const PANDORA=['bomblet','fireball','star','rock','bomb','hydra3','drone','scarabkid'];
const speedOf=(pw,w)=>(130+pw*4.5)*(w.fast||1);
/* how many past positions to keep for a streak, per shell kind */
const STREAK={tri:9,needle:16,hopper:7,skyfall:6,flak:5,comet:14,boomer:8,phantom:10,star:6,skipper:5,meteor:6,seeker:4,
  gungnir:14,trident:8,khopesh:7,excalibur:10,ragnarok:6,mjolnir:6,volley:7,webshot:10,disc:9,claws:8,sonic:12};
const STREAKCOL={needle:'90,215,255',tri:'255,212,90',skyfall:'255,80,110',hopper:'120,190,255',flak:'255,170,80',comet:'150,225,255',
  boomer:'230,190,130',phantom:'120,255,220',skipper:'200,225,255',meteor:'255,160,60',seeker:'255,200,120',
  gungnir:'255,225,150',trident:'120,225,255',khopesh:'240,200,120',excalibur:'200,225,255',ragnarok:'255,110,60',mjolnir:'150,200,255',
  volley:'215,225,235',webshot:'245,248,255',disc:'90,230,220',claws:'170,230,255',sonic:'200,230,255'};
/* additive glow drawn under a shell: [sprite, size, alpha] */
const GLOW={tri:['glow',18,0.9],needle:['blue',24,0.9],skyfall:['red',36,0.9],hopper:['blue',20,0.35],thumper:['glow',16,0.4],
  comet:['blue',30,0.9],frost:['blue',18,0.6],fireball:['fire',22,0.95],hole:['purple',30,0.9],tesla:['blue',24,0.8],emp:['blue',20,0.7],
  phantom:['green',26,0.5],meteor:['glow',30,0.9],rock:['fire',28,0.8],orbital:['blue',16,0.8],firework:['glow',14,0.7],
  hydra:['purple',16,0.6],hydra2:['purple',12,0.6],hydra3:['purple',9,0.6],napalm:['glow',16,0.6],acid:['green',16,0.6],flak:['glow',9,0.8],
  seeker:['glow',14,0.5],chain:['glow',12,0.6],
  mjolnir:['blue',24,0.6],gungnir:['glow',16,0.6],fenrir:['red',14,0.4],surt:['fire',28,0.9],ragnarok:['red',34,0.9],seed:['green',16,0.5],
  trident:['blue',18,0.5],pandora:['purple',20,0.7],greekfire:['glow',14,0.6],helios:['glow',36,0.95],ra:['glow',26,0.9],
  scarab:['blue',14,0.4],excalibur:['blue',22,0.7],anvil:['glow',12,0.35],
  smashed:['fire',18,0.45],disc:['blue',18,0.55],thunderstrike:['blue',20,0.8],claws:['blue',16,0.6],portal:['purple',24,0.85],sonic:['blue',18,0.6],portalcore:['purple',26,0.8]};
/* shells drawn mirrored when flying left, so they never turn upside down */
const FLIPX={fenrir:1,serpent:1,scarabkid:1,helios:1};
/* shells that tumble on their own instead of pointing along their path */
const TUMBLE={pebble:1,hopper:1,scatter:1,wall:1,boomer:1,roller:1,grenade:1,sticky:1,skipper:1,rock:1,star:1,fireball:1,hole:1,emp:1,tesla:1,
  frost:1,hydra:1,hydra2:1,hydra3:1,swarm:1,flak:1,twister:1,acid:1,
  mjolnir:1,ragnarok:1,seed:1,pandora:1,greekfire:1,anvil:1,scarab:1,khopesh:1,smashed:1,disc:1,portal:1,portalcore:1};
const STAR=['255,80,80','80,255,120','90,170,255','255,220,80','230,110,255','255,150,60','120,255,240','255,120,190'];

/* Each shell is drawn at the origin pointing along +x. t animates, spin tumbles. */
function drawShell(c,kind,t,spin){
  let g;
  const fin=(x0,x1,h,col)=>{
    c.fillStyle=col;
    c.beginPath();c.moveTo(x0,-1.6);c.lineTo(x1,-h);c.lineTo(x1+2.4,-1.6);c.closePath();c.fill();
    c.beginPath();c.moveTo(x0,1.6);c.lineTo(x1,h);c.lineTo(x1+2.4,1.6);c.closePath();c.fill();
  };
  switch(kind){
  case 'pebble':{
    const R=[5.2,4.3,5.6,4.6,5.4,4.1,5.0];
    c.save();c.rotate(spin);c.beginPath();
    for(let i=0;i<7;i++){const a=i/7*TAU,r=R[i];if(i)c.lineTo(Math.cos(a)*r,Math.sin(a)*r);else c.moveTo(r,0);}
    c.closePath();
    g=c.createRadialGradient(-1.5,-1.8,0.5,0,0,6);g.addColorStop(0,'#d2cbbf');g.addColorStop(0.6,'#857c70');g.addColorStop(1,'#4a443c');
    c.fillStyle=g;c.fill();c.strokeStyle='rgba(30,26,22,.8)';c.lineWidth=0.8;c.stroke();
    c.fillStyle='rgba(40,35,30,.5)';c.beginPath();c.arc(1.5,1.2,1.1,0,TAU);c.fill();c.beginPath();c.arc(-2,0.8,0.7,0,TAU);c.fill();
    c.restore();break;}
  case 'thumper':{
    c.fillStyle='#596273';
    c.beginPath();c.moveTo(-8,0);c.lineTo(-14,-6.5);c.lineTo(-11,-6.5);c.lineTo(-5,-2);c.closePath();c.fill();
    c.beginPath();c.moveTo(-8,0);c.lineTo(-14,6.5);c.lineTo(-11,6.5);c.lineTo(-5,2);c.closePath();c.fill();
    c.fillRect(-13,-1,6,2);
    g=c.createLinearGradient(0,-6,0,6);g.addColorStop(0,'#737b8b');g.addColorStop(0.35,'#2f343f');g.addColorStop(1,'#101216');
    c.fillStyle=g;c.beginPath();c.ellipse(1,0,10,5.8,0,0,TAU);c.fill();
    c.fillStyle='#ffcc33';c.fillRect(-2.5,-5.3,2.6,10.6);
    c.fillStyle='#d23a2a';c.beginPath();c.ellipse(8.2,0,2.8,3.3,0,-1.4,1.4);c.fill();
    c.fillStyle='rgba(255,255,255,.35)';c.beginPath();c.ellipse(0,-3.2,6,1,0,0,TAU);c.fill();
    break;}
  case 'tri':{
    g=c.createLinearGradient(0,-1.7,0,1.7);g.addColorStop(0,'#fff3bd');g.addColorStop(1,'#c98a1e');
    c.fillStyle=g;c.beginPath();c.moveTo(6.5,0);c.lineTo(2,-1.8);c.lineTo(-5,-1.8);c.lineTo(-5,1.8);c.lineTo(2,1.8);c.closePath();c.fill();
    c.fillStyle='#7a4a12';c.fillRect(-5,-1.8,1.7,3.6);
    break;}
  case 'scatter':{
    c.save();c.rotate(spin*0.5);
    g=c.createLinearGradient(0,-5,0,5);g.addColorStop(0,'#a6c574');g.addColorStop(0.5,'#5d7a3a');g.addColorStop(1,'#2e4020');
    c.fillStyle=g;rrp(c,-8,-4.6,16,9.2,4.2);c.fill();
    c.strokeStyle='rgba(20,30,12,.8)';c.lineWidth=0.7;c.stroke();
    c.fillStyle='#f2d04a';c.fillRect(-4.4,-4.6,1.8,9.2);c.fillRect(2.6,-4.6,1.8,9.2);
    c.fillStyle=Math.sin(t*18)>0?'#ff4a3a':'#5a1410';c.beginPath();c.arc(0,0,1.5,0,TAU);c.fill();
    c.restore();break;}
  case 'bomblet':{
    c.fillStyle='#2e4020';c.fillRect(-5.6,-1,2.8,2);
    g=c.createRadialGradient(-1,-1,0.3,0,0,3.5);g.addColorStop(0,'#cde894');g.addColorStop(1,'#3c5524');
    c.fillStyle=g;c.beginPath();c.arc(0,0,3.3,0,TAU);c.fill();
    c.fillStyle='#f2d04a';c.fillRect(-0.7,-3.1,1.4,6.2);
    break;}
  case 'mole':{
    c.fillStyle='#5d4630';
    c.beginPath();c.moveTo(-6,-2.5);c.lineTo(-11,-6);c.lineTo(-9,-2.5);c.closePath();c.fill();
    c.beginPath();c.moveTo(-6,2.5);c.lineTo(-11,6);c.lineTo(-9,2.5);c.closePath();c.fill();
    g=c.createLinearGradient(0,-3.6,0,3.6);g.addColorStop(0,'#cfa26c');g.addColorStop(1,'#5a3f25');
    c.fillStyle=g;c.fillRect(-9,-3.4,10,6.8);
    g=c.createLinearGradient(0,-4.6,0,4.6);g.addColorStop(0,'#f2f4f7');g.addColorStop(0.5,'#9aa2ae');g.addColorStop(1,'#4b515c');
    c.fillStyle=g;c.beginPath();c.moveTo(1,-4.6);c.lineTo(12.5,0);c.lineTo(1,4.6);c.closePath();c.fill();
    c.strokeStyle='rgba(30,34,42,.8)';c.lineWidth=0.9;c.beginPath();
    {const ph=((spin*0.35)%1+1)%1;
    for(let i=0;i<4;i++){const u=((i+ph)%4)/4,x0=1+u*11,hh=4.6*(1-u);c.moveTo(x0,-hh);c.lineTo(x0+1.8*(1-u)+0.3,hh);}}
    c.stroke();
    break;}
  case 'mud':{
    c.fillStyle='#6b4a2b';c.beginPath();c.arc(-8.5,1.5+Math.sin(t*20),1.5,0,TAU);c.fill();c.beginPath();c.arc(-11.5,-1,1,0,TAU);c.fill();
    c.beginPath();
    for(let i=0;i<=16;i++){
      const a=i/16*TAU,r=6*(1+0.16*Math.sin(a*3+t*13)+0.08*Math.sin(a*5-t*9)),px=Math.cos(a)*r*1.15,py=Math.sin(a)*r*0.9;
      if(i)c.lineTo(px,py);else c.moveTo(px,py);
    }
    c.closePath();
    g=c.createRadialGradient(-1.5,-2,0.5,0,0,8);g.addColorStop(0,'#b08152');g.addColorStop(0.6,'#6b4a2b');g.addColorStop(1,'#3a2614');
    c.fillStyle=g;c.fill();
    c.fillStyle='rgba(255,230,190,.38)';c.beginPath();c.ellipse(-1.5,-2.4,2.4,1,-0.4,0,TAU);c.fill();
    break;}
  case 'hopper':{
    c.save();c.rotate(spin);
    g=c.createRadialGradient(-1.8,-2,0.5,0,0,6.2);g.addColorStop(0,'#c9e8ff');g.addColorStop(0.5,'#3a9cf0');g.addColorStop(1,'#134a8f');
    c.fillStyle=g;c.beginPath();c.arc(0,0,5.8,0,TAU);c.fill();
    c.strokeStyle='#fff';c.lineWidth=1.3;c.beginPath();c.ellipse(0,0,5.8,2.2,0,0,TAU);c.stroke();
    c.strokeStyle='rgba(8,30,70,.85)';c.lineWidth=0.8;c.beginPath();c.arc(0,0,5.8,0,TAU);c.stroke();
    c.restore();break;}
  case 'needle':{
    c.fillStyle='#35c8ff';
    c.beginPath();c.moveTo(-10,0);c.lineTo(-14.5,-3.6);c.lineTo(-7,-1);c.closePath();c.fill();
    c.beginPath();c.moveTo(-10,0);c.lineTo(-14.5,3.6);c.lineTo(-7,1);c.closePath();c.fill();
    g=c.createLinearGradient(0,-1.5,0,1.5);g.addColorStop(0,'#ffffff');g.addColorStop(1,'#8d97a8');
    c.fillStyle=g;c.beginPath();c.moveTo(13,0);c.lineTo(6,-1.5);c.lineTo(-10,-1.2);c.lineTo(-10,1.2);c.lineTo(6,1.5);c.closePath();c.fill();
    c.fillStyle='#bff0ff';c.beginPath();c.moveTo(13,0);c.lineTo(8,-1.3);c.lineTo(8,1.3);c.closePath();c.fill();
    break;}
  case 'skyfall':case 'meteor':{
    const hot=kind==='meteor';
    fin(-6,-10.5,5.2,hot?'#8b4a1e':'#8b1e1e');
    g=c.createLinearGradient(0,-2.6,0,2.6);g.addColorStop(0,hot?'#ffc27a':'#ff968c');g.addColorStop(1,hot?'#b85a12':'#a01f1f');
    c.fillStyle=g;rrp(c,-8,-2.5,14,5,2);c.fill();
    c.fillStyle='#fff';c.fillRect(-2,-2.5,2,5);
    c.fillStyle='#ffe9c9';c.beginPath();c.moveTo(9.8,0);c.lineTo(6,-2.5);c.lineTo(6,2.5);c.closePath();c.fill();
    break;}
  case 'missile':case 'seeker':case 'twin':{
    const body=kind==='twin'?['#ff8a7a','#b02a22']:['#f2f4f7','#7f8896'],s=kind==='seeker'?1.3:1;
    c.save();c.scale(s,s);
    fin(-5,-9.5,4.8,'#5b6474');
    g=c.createLinearGradient(0,-2,0,2);g.addColorStop(0,body[0]);g.addColorStop(1,body[1]);
    c.fillStyle=g;c.fillRect(-7,-2,11,4);
    if(kind==='twin'){c.fillStyle='#fff';c.fillRect(-2,-2,1.6,4);}
    if(kind==='seeker'){c.fillStyle=Math.sin(t*24)>0?'#ff3a3a':'#5a1410';c.fillRect(-0.5,-2,1.8,1.4);}
    c.fillStyle=kind==='twin'?'#f2f4f7':'#e0432f';c.beginPath();c.moveTo(8.8,0);c.lineTo(4,-2);c.lineTo(4,2);c.closePath();c.fill();
    c.restore();break;}
  case 'nuke':{
    c.fillStyle='#7f8794';c.fillRect(-16,-6.2,4.5,12.4);c.fillStyle='#5b6474';c.fillRect(-16,-1,8,2);
    g=c.createLinearGradient(0,-6,0,6);g.addColorStop(0,'#ffffff');g.addColorStop(0.5,'#c9ced8');g.addColorStop(1,'#6f7684');
    c.fillStyle=g;c.beginPath();c.ellipse(-0.5,0,13,5.6,0,0,TAU);c.fill();
    c.fillStyle='#f2c230';c.beginPath();c.ellipse(8.4,0,4.2,4.2,0,-1.25,1.25);c.fill();
    c.fillStyle='#1b1d22';c.fillRect(4.4,-4.6,1.5,9.2);c.fillRect(-5,-5.3,1.2,10.6);
    c.fillStyle='rgba(255,255,255,.5)';c.beginPath();c.ellipse(-1,-3.2,8,0.9,0,0,TAU);c.fill();
    break;}
  case 'flak':{
    c.fillStyle='#2b2e36';c.beginPath();c.arc(0,0,2.3,0,TAU);c.fill();
    c.fillStyle='#ffb347';c.beginPath();c.arc(0.5,-0.4,1.1,0,TAU);c.fill();
    break;}
  case 'comet':{
    c.beginPath();c.moveTo(8,0);c.lineTo(3,-4.5);c.lineTo(-4,-3.6);c.lineTo(-8,0.5);c.lineTo(-3,4.2);c.lineTo(4,3.4);c.closePath();
    g=c.createLinearGradient(-8,-4,8,4);g.addColorStop(0,'#7fc8f5');g.addColorStop(0.5,'#e8f8ff');g.addColorStop(1,'#a8e0ff');
    c.fillStyle=g;c.fill();c.strokeStyle='rgba(255,255,255,.8)';c.lineWidth=0.7;c.stroke();
    c.strokeStyle='rgba(60,140,200,.7)';c.beginPath();c.moveTo(8,0);c.lineTo(-1,0);c.lineTo(-4,-3.6);c.moveTo(-1,0);c.lineTo(-3,4.2);c.stroke();
    break;}
  case 'quake':{
    c.fillStyle='#8f9299';c.beginPath();c.moveTo(6,-4.6);c.lineTo(11,-2.4);c.lineTo(6,-0.6);c.closePath();c.fill();
    c.beginPath();c.moveTo(6,0.6);c.lineTo(11,2.4);c.lineTo(6,4.6);c.closePath();c.fill();
    g=c.createLinearGradient(0,-5,0,5);g.addColorStop(0,'#b89a72');g.addColorStop(1,'#4f3c26');
    c.fillStyle=g;rrp(c,-9,-5,15,10,2.4);c.fill();
    c.fillStyle='#f08a2a';c.fillRect(-6,-5,2.2,10);c.fillRect(0,-5,2.2,10);
    c.strokeStyle='rgba(20,14,8,.7)';c.lineWidth=0.7;c.beginPath();c.moveTo(-9,0);c.lineTo(-12,-3);c.moveTo(-9,0);c.lineTo(-12,3);c.stroke();
    break;}
  case 'wall':{
    c.save();c.rotate(spin*0.4);
    c.fillStyle='#a8623a';c.fillRect(-7.5,-5,15,10);
    c.strokeStyle='#e6cfae';c.lineWidth=0.8;c.beginPath();
    c.moveTo(-7.5,-1.7);c.lineTo(7.5,-1.7);c.moveTo(-7.5,1.7);c.lineTo(7.5,1.7);
    c.moveTo(-2.5,-5);c.lineTo(-2.5,-1.7);c.moveTo(2.5,-1.7);c.lineTo(2.5,1.7);c.moveTo(-2.5,1.7);c.lineTo(-2.5,5);c.moveTo(-5,-1.7);c.lineTo(-5,1.7);
    c.stroke();c.strokeStyle='rgba(60,30,14,.8)';c.strokeRect(-7.5,-5,15,10);
    c.restore();break;}
  case 'frost':{
    c.save();c.rotate(spin*0.6);
    c.beginPath();for(let i=0;i<6;i++){const a=i/6*TAU;if(i)c.lineTo(Math.cos(a)*6,Math.sin(a)*6);else c.moveTo(6,0);}c.closePath();
    g=c.createRadialGradient(0,0,0.5,0,0,6);g.addColorStop(0,'#ffffff');g.addColorStop(1,'#7fc8f5');c.fillStyle=g;c.fill();
    c.strokeStyle='#e8f8ff';c.lineWidth=0.9;c.beginPath();
    for(let i=0;i<3;i++){const a=i/3*Math.PI;c.moveTo(-Math.cos(a)*7.5,-Math.sin(a)*7.5);c.lineTo(Math.cos(a)*7.5,Math.sin(a)*7.5);}
    c.stroke();c.restore();break;}
  case 'firework':{
    c.strokeStyle='#c9a36a';c.lineWidth=0.9;c.beginPath();c.moveTo(-6,0);c.lineTo(-16,0);c.stroke();
    c.fillStyle='#e23b3b';c.fillRect(-6,-2.8,11,5.6);
    c.fillStyle='#fff';c.fillRect(-3.6,-2.8,1.8,5.6);c.fillRect(0.6,-2.8,1.8,5.6);
    c.fillStyle='#2f6fd6';c.beginPath();c.moveTo(10,0);c.lineTo(5,-3.4);c.lineTo(5,3.4);c.closePath();c.fill();
    break;}
  case 'star':{
    c.fillStyle='#fff';c.beginPath();c.arc(0,0,1.9,0,TAU);c.fill();
    break;}
  case 'hydra':case 'hydra2':case 'hydra3':{
    const s=kind==='hydra'?1:kind==='hydra2'?0.7:0.48;
    c.save();c.scale(s,s);c.rotate(spin*0.5);
    c.fillStyle='#5b2a8f';
    for(let i=0;i<3;i++){const a=i/3*TAU;c.beginPath();c.arc(Math.cos(a)*5,Math.sin(a)*5,2.6,0,TAU);c.fill();}
    g=c.createRadialGradient(-1.5,-1.5,0.5,0,0,5.5);g.addColorStop(0,'#e7c9ff');g.addColorStop(0.6,'#9a55e0');g.addColorStop(1,'#3d1a70');
    c.fillStyle=g;c.beginPath();c.arc(0,0,5,0,TAU);c.fill();
    c.fillStyle='#ffe36a';c.beginPath();c.arc(0,0,1.3,0,TAU);c.fill();
    c.restore();break;}
  case 'rock':{
    const R=[6,4.6,6.4,5,6.2,4.4,5.6,5.2];
    c.save();c.rotate(spin*0.6);c.beginPath();
    for(let i=0;i<8;i++){const a=i/8*TAU,r=R[i];if(i)c.lineTo(Math.cos(a)*r,Math.sin(a)*r);else c.moveTo(r,0);}
    c.closePath();
    g=c.createRadialGradient(1.5,1.5,0.5,0,0,6.5);g.addColorStop(0,'#6a4a36');g.addColorStop(0.7,'#3a2618');g.addColorStop(1,'#ff8a2a');
    c.fillStyle=g;c.fill();
    c.fillStyle='rgba(20,12,8,.6)';c.beginPath();c.arc(1.8,-1,1.3,0,TAU);c.fill();c.beginPath();c.arc(-2,1.5,1,0,TAU);c.fill();
    c.restore();break;}
  case 'bomber':{
    c.fillStyle='#2e5f38';rrp(c,-8,-3.4,15,6.8,2.4);c.fill();
    c.fillStyle='#f2d04a';c.fillRect(-2.5,-3.4,2.4,6.8);
    c.fillStyle='#1c3a22';c.fillRect(7,-2,2.4,4);
    c.fillStyle='rgba(160,255,170,.8)';c.beginPath();c.arc(-9.5,0,1.6+Math.sin(t*14)*0.5,0,TAU);c.fill();
    break;}
  case 'bomb':{
    fin(-3,-7.5,3.6,'#4b515c');
    g=c.createLinearGradient(0,-3,0,3);g.addColorStop(0,'#8d95a3');g.addColorStop(1,'#23262d');
    c.fillStyle=g;c.beginPath();c.ellipse(0.5,0,5.6,3,0,0,TAU);c.fill();
    c.fillStyle='#f2c230';c.fillRect(-0.8,-2.9,1.3,5.8);
    break;}
  case 'fountain':{
    g=c.createLinearGradient(0,-4.4,0,4.4);g.addColorStop(0,'#e08a5a');g.addColorStop(1,'#7a3418');
    c.fillStyle=g;rrp(c,-8,-4.4,14,8.8,2.2);c.fill();
    c.fillStyle='#3a1a0c';c.fillRect(6,-3,2.6,6);
    c.fillStyle='#ffd24a';c.beginPath();c.moveTo(-4,2.6);c.quadraticCurveTo(-1,-5,1.5,2.6);c.closePath();c.fill();
    c.fillStyle='#ff6a2a';c.beginPath();c.moveTo(-2.8,2.6);c.quadraticCurveTo(-1,-1.5,0.4,2.6);c.closePath();c.fill();
    break;}
  case 'fireball':{
    c.fillStyle='#fff3c9';c.beginPath();c.arc(0,0,2.6,0,TAU);c.fill();
    c.fillStyle='#ff9a3a';c.beginPath();c.arc(0,0,1.5,0,TAU);c.fill();
    break;}
  case 'swarm':{
    c.save();c.rotate(spin*0.4);
    c.beginPath();for(let i=0;i<6;i++){const a=i/6*TAU;if(i)c.lineTo(Math.cos(a)*6.4,Math.sin(a)*6.4);else c.moveTo(6.4,0);}c.closePath();
    g=c.createLinearGradient(0,-6,0,6);g.addColorStop(0,'#9aa2ae');g.addColorStop(1,'#3a3f4a');c.fillStyle=g;c.fill();
    c.fillStyle='#ff5a4a';for(let i=0;i<4;i++){const a=i/4*TAU+0.8;c.beginPath();c.arc(Math.cos(a)*3.2,Math.sin(a)*3.2,1.2,0,TAU);c.fill();}
    c.restore();break;}
  case 'drone':{
    c.strokeStyle='#2b2e36';c.lineWidth=1.3;c.beginPath();c.moveTo(-4.5,-3.2);c.lineTo(4.5,3.2);c.moveTo(-4.5,3.2);c.lineTo(4.5,-3.2);c.stroke();
    c.fillStyle='rgba(200,210,225,.55)';
    [[-4.5,-3.2],[4.5,3.2],[-4.5,3.2],[4.5,-3.2]].forEach(p=>{c.beginPath();c.ellipse(p[0],p[1],3,0.9,t*40,0,TAU);c.fill();});
    c.fillStyle='#4b515c';c.beginPath();c.arc(0,0,2.4,0,TAU);c.fill();
    c.fillStyle=Math.sin(t*20)>0?'#ff3a3a':'#7a1a1a';c.beginPath();c.arc(1,0,0.9,0,TAU);c.fill();
    break;}
  case 'boomer':{
    c.save();c.rotate(spin*1.8);
    c.beginPath();c.moveTo(-8,5);c.quadraticCurveTo(-1.5,-1,0,-6.5);c.quadraticCurveTo(2,-7.5,3,-5.5);c.quadraticCurveTo(2.5,1.5,-5.5,7.5);c.quadraticCurveTo(-8,7.6,-8,5);c.closePath();
    g=c.createLinearGradient(-8,6,3,-6);g.addColorStop(0,'#e0b06a');g.addColorStop(1,'#9a6a2e');c.fillStyle=g;c.fill();
    c.strokeStyle='rgba(70,40,12,.8)';c.lineWidth=0.7;c.stroke();
    c.strokeStyle='#d23a2a';c.lineWidth=1.2;c.beginPath();c.moveTo(-5.6,3.4);c.lineTo(-3.4,5.4);c.moveTo(0.2,-4);c.lineTo(2.6,-3.2);c.stroke();
    c.restore();break;}
  case 'phantom':{
    c.globalAlpha*=0.72;
    c.beginPath();c.moveTo(7,0);c.quadraticCurveTo(6,-5.5,0,-5.5);c.quadraticCurveTo(-6,-5.2,-9,-1+Math.sin(t*12)*1.4);
    c.lineTo(-13,Math.sin(t*12+1)*2.4);c.lineTo(-9,1+Math.sin(t*12+2)*1.4);c.quadraticCurveTo(-6,5.2,0,5.5);c.quadraticCurveTo(6,5.5,7,0);c.closePath();
    g=c.createLinearGradient(-12,0,7,0);g.addColorStop(0,'rgba(120,255,220,.15)');g.addColorStop(1,'rgba(215,255,245,1)');c.fillStyle=g;c.fill();
    c.fillStyle='#0f3a34';c.beginPath();c.arc(2.6,-1.6,1,0,TAU);c.fill();c.beginPath();c.arc(2.6,1.6,1,0,TAU);c.fill();
    break;}
  case 'skipper':{
    c.save();c.rotate(Math.sin(spin)*0.25);
    g=c.createLinearGradient(0,-2.6,0,2.6);g.addColorStop(0,'#dbe7f2');g.addColorStop(1,'#5f7286');
    c.fillStyle=g;c.beginPath();c.ellipse(0,0,7,2.6,0,0,TAU);c.fill();
    c.strokeStyle='rgba(30,44,60,.7)';c.lineWidth=0.7;c.stroke();
    c.fillStyle='rgba(255,255,255,.6)';c.beginPath();c.ellipse(-1.5,-1,3,0.6,0,0,TAU);c.fill();
    c.restore();break;}
  case 'roller':{
    c.save();c.rotate(spin);
    c.fillStyle='#8d95a3';
    for(let i=0;i<8;i++){const a=i/8*TAU;c.beginPath();c.moveTo(Math.cos(a-0.22)*5,Math.sin(a-0.22)*5);c.lineTo(Math.cos(a)*8.6,Math.sin(a)*8.6);c.lineTo(Math.cos(a+0.22)*5,Math.sin(a+0.22)*5);c.closePath();c.fill();}
    g=c.createRadialGradient(-1.6,-1.8,0.5,0,0,6);g.addColorStop(0,'#aeb6c4');g.addColorStop(0.6,'#4b515c');g.addColorStop(1,'#1c1f26');
    c.fillStyle=g;c.beginPath();c.arc(0,0,5.6,0,TAU);c.fill();
    c.fillStyle='#e0432f';c.beginPath();c.arc(0,0,1.6,0,TAU);c.fill();
    c.restore();break;}
  case 'sticky':{
    c.fillStyle='#22252d';[-4,4].forEach(x=>{c.beginPath();c.arc(x,5,1.6,0,TAU);c.fill();c.beginPath();c.arc(x,-5,1.6,0,TAU);c.fill();});
    g=c.createLinearGradient(0,-5,0,5);g.addColorStop(0,'#6a7180');g.addColorStop(1,'#262a33');
    c.fillStyle=g;rrp(c,-6,-5,12,10,2.6);c.fill();
    c.fillStyle='#f2c230';c.fillRect(-6,-1,12,2);
    c.fillStyle=Math.sin(t*16)>0?'#ff3a3a':'#5a1410';c.beginPath();c.arc(0,0,1.9,0,TAU);c.fill();
    break;}
  case 'grenade':{
    c.save();c.rotate(spin*0.7);
    g=c.createRadialGradient(-1.5,-1.5,0.5,0,0,6);g.addColorStop(0,'#9dbb6a');g.addColorStop(0.7,'#4d6a2c');g.addColorStop(1,'#263a14');
    c.fillStyle=g;c.beginPath();c.ellipse(0,0.6,4.6,5.6,0,0,TAU);c.fill();
    c.strokeStyle='rgba(20,34,10,.7)';c.lineWidth=0.7;c.beginPath();
    c.moveTo(-4.4,-1);c.lineTo(4.4,-1);c.moveTo(-4.4,2.4);c.lineTo(4.4,2.4);c.moveTo(-1.6,-4.6);c.lineTo(-1.6,5.8);c.moveTo(1.6,-4.6);c.lineTo(1.6,5.8);c.stroke();
    c.fillStyle='#8d95a3';c.fillRect(-1.8,-7.4,3.6,2.8);
    c.strokeStyle='#c9ced8';c.lineWidth=1;c.beginPath();c.moveTo(1.6,-7);c.quadraticCurveTo(6,-6,5.4,-1);c.stroke();
    c.restore();break;}
  case 'napalm':{
    g=c.createLinearGradient(0,-4,0,4);g.addColorStop(0,'#ffab5a');g.addColorStop(1,'#b8431a');
    c.fillStyle=g;rrp(c,-8,-4,15,8,3.4);c.fill();
    c.fillStyle='#3a1a0c';c.fillRect(6.6,-2.2,2.6,4.4);
    c.fillStyle='#fff0a8';c.beginPath();c.moveTo(-4,2.4);c.quadraticCurveTo(-0.6,-5,2.2,2.4);c.closePath();c.fill();
    c.fillStyle='#e02a1a';c.beginPath();c.moveTo(-2.4,2.4);c.quadraticCurveTo(-0.6,-1.4,0.8,2.4);c.closePath();c.fill();
    break;}
  case 'acid':{
    c.save();c.rotate(Math.sin(spin)*0.5);
    c.fillStyle='rgba(205,255,225,.45)';c.beginPath();c.arc(0,1,5.6,0,TAU);c.fill();
    c.fillStyle='#6ee04a';c.beginPath();c.arc(0,1,5.6,0.15,Math.PI-0.15);c.closePath();c.fill();
    c.fillStyle='#c8ff9a';c.beginPath();c.arc(-1.6,3.2,0.9,0,TAU);c.fill();c.beginPath();c.arc(1.8,2.2,0.6,0,TAU);c.fill();
    c.strokeStyle='rgba(230,255,240,.9)';c.lineWidth=0.9;c.beginPath();c.arc(0,1,5.6,0,TAU);c.stroke();
    c.fillStyle='rgba(205,255,225,.6)';c.fillRect(-1.7,-7.4,3.4,3.4);c.strokeRect(-1.7,-7.4,3.4,3.4);
    c.fillStyle='#a87a4a';c.fillRect(-1.5,-9.2,3,2);
    c.restore();break;}
  case 'orbital':{
    fin(-5,-9,4.2,'#3a6fd0');
    g=c.createLinearGradient(0,-2.2,0,2.2);g.addColorStop(0,'#ffffff');g.addColorStop(1,'#9aa8c0');
    c.fillStyle=g;c.beginPath();c.moveTo(10,0);c.lineTo(4,-2.2);c.lineTo(-7,-2.2);c.lineTo(-7,2.2);c.lineTo(4,2.2);c.closePath();c.fill();
    c.fillStyle=Math.sin(t*22)>0?'#5ad1ff':'#1a4a7a';c.beginPath();c.arc(-1,0,1.5,0,TAU);c.fill();
    c.strokeStyle='#5ad1ff';c.lineWidth=0.7;c.beginPath();c.arc(-1,0,3+((t*6)%1)*3,0,TAU);c.stroke();
    break;}
  case 'laser':{
    c.fillStyle='#3a3f4a';rrp(c,-13,-3.6,9,7.2,2);c.fill();
    c.fillStyle='#8d95a3';c.fillRect(-13,-1,3,2);
    c.strokeStyle='rgba(255,70,70,.9)';c.lineWidth=2.6;c.beginPath();c.moveTo(-3.4,0);c.lineTo(14,0);c.stroke();
    c.strokeStyle='#fff';c.lineWidth=0.8;c.beginPath();c.moveTo(-3.4,0);c.lineTo(14,0);c.stroke();
    c.fillStyle='#ff5a5a';c.beginPath();c.arc(-4,0,2.1,0,TAU);c.fill();
    break;}
  case 'tesla':{
    c.strokeStyle='#bfe9ff';c.lineWidth=0.8;c.beginPath();
    for(let i=0;i<3;i++){const a=t*9+i*2.1,r1=5.6,r2=9+Math.sin(t*31+i)*1.6;c.moveTo(Math.cos(a)*r1,Math.sin(a)*r1);c.lineTo(Math.cos(a+0.25)*((r1+r2)/2),Math.sin(a+0.25)*((r1+r2)/2));c.lineTo(Math.cos(a-0.1)*r2,Math.sin(a-0.1)*r2);}
    c.stroke();
    g=c.createRadialGradient(-1.5,-1.5,0.5,0,0,5.5);g.addColorStop(0,'#ffe0b0');g.addColorStop(0.6,'#c9853f');g.addColorStop(1,'#5a3414');
    c.fillStyle=g;c.beginPath();c.arc(0,0,5.2,0,TAU);c.fill();
    c.strokeStyle='rgba(60,30,8,.7)';c.lineWidth=0.8;c.beginPath();c.ellipse(0,0,5.2,1.6,0,0,TAU);c.stroke();c.beginPath();c.ellipse(0,0,5.2,3.4,0,0,TAU);c.stroke();
    break;}
  case 'hole':{
    c.strokeStyle='#c98aff';c.lineWidth=1.4;c.beginPath();c.ellipse(0,0,8.4,3,t*3,0,TAU);c.stroke();
    c.strokeStyle='rgba(255,220,255,.8)';c.lineWidth=0.7;c.beginPath();c.ellipse(0,0,6.6,2.2,t*3+0.5,0,TAU);c.stroke();
    c.fillStyle='#05020a';c.beginPath();c.arc(0,0,4.6,0,TAU);c.fill();
    c.strokeStyle='#7a3fd0';c.lineWidth=0.9;c.stroke();
    break;}
  case 'twister':{
    c.save();c.rotate(-Math.PI/2);
    for(let i=0;i<4;i++){c.fillStyle=i%2?'#e6e9ee':'#a9afba';c.beginPath();c.ellipse(-5+i*3.6,Math.sin(t*12+i)*0.8,1.5,2+i*1.5,0,0,TAU);c.fill();}
    c.restore();break;}
  case 'emp':{
    c.strokeStyle='#bfe9ff';c.lineWidth=0.9;c.beginPath();c.ellipse(0,0,8,2.6,0.6,0,TAU);c.stroke();c.beginPath();c.ellipse(0,0,8,2.6,-0.6,0,TAU);c.stroke();
    g=c.createRadialGradient(-1.4,-1.4,0.5,0,0,5);g.addColorStop(0,'#d9f2ff');g.addColorStop(0.6,'#3a7fe0');g.addColorStop(1,'#12306a');
    c.fillStyle=g;c.beginPath();c.arc(0,0,4.8,0,TAU);c.fill();
    c.fillStyle='rgba(255,255,255,'+(0.5+0.5*Math.sin(t*18)).toFixed(2)+')';c.beginPath();c.arc(0,0,1.6,0,TAU);c.fill();
    break;}
  case 'chain':{
    [[-0.5,-2.6],[-0.5,2.6],[1.5,0]].forEach(p=>{
      g=c.createLinearGradient(0,p[1]-2.2,0,p[1]+2.2);g.addColorStop(0,'#ff6a5a');g.addColorStop(1,'#9a1f18');
      c.fillStyle=g;rrp(c,p[0]-7,p[1]-2.2,13,4.4,1.4);c.fill();
    });
    c.fillStyle='#2b2e36';c.fillRect(-2.5,-5,2,10);
    c.strokeStyle='#d9c9a0';c.lineWidth=0.8;c.beginPath();c.moveTo(-7,0);c.quadraticCurveTo(-10,-3,-12,0);c.stroke();
    c.fillStyle='#ffe08a';c.beginPath();c.arc(-12,0,1.3+Math.sin(t*30)*0.5,0,TAU);c.fill();
    break;}
  case 'jack':{
    c.fillStyle='#c9ced8';c.beginPath();c.moveTo(13,0);c.lineTo(6,-1.8);c.lineTo(6,1.8);c.closePath();c.fill();
    c.fillStyle='#8d95a3';c.fillRect(3,-2.2,3.4,4.4);
    g=c.createLinearGradient(0,-4.4,0,4.4);g.addColorStop(0,'#ffe36a');g.addColorStop(1,'#b88a12');
    c.fillStyle=g;rrp(c,-9,-4.4,12.4,8.8,2);c.fill();
    c.fillStyle='#1b1d22';
    for(let i=0;i<3;i++){const x0=-7+i*3.6;c.beginPath();c.moveTo(x0,-4.4);c.lineTo(x0+1.6,-4.4);c.lineTo(x0+3.4,0);c.lineTo(x0+1.6,4.4);c.lineTo(x0,4.4);c.lineTo(x0+1.8,0);c.closePath();c.fill();}
    break;}
  /* ----- myth pack: shapes follow the old sources (pendants, vase painting, temple reliefs) ----- */
  case 'mjolnir':{   // Viking-age hammer: short haft with a ring, head flaring away from it
    c.save();c.rotate(spin*0.9);
    c.fillStyle='#6a4a2c';c.fillRect(-11,-1.5,11,3);
    c.strokeStyle='#c9a36a';c.lineWidth=0.8;c.beginPath();for(let i=0;i<4;i++){c.moveTo(-10+i*2.4,-1.5);c.lineTo(-8.8+i*2.4,1.5);}c.stroke();
    c.strokeStyle='#8d95a3';c.lineWidth=1;c.beginPath();c.arc(-12.3,0,1.5,0,TAU);c.stroke();
    g=c.createLinearGradient(0,-8,0,8);g.addColorStop(0,'#e3e7ee');g.addColorStop(0.5,'#8d95a3');g.addColorStop(1,'#3d424c');
    c.fillStyle=g;c.beginPath();c.moveTo(0,-3);c.lineTo(3,-8);c.lineTo(8,-8);c.lineTo(9.5,-5);c.lineTo(9.5,5);c.lineTo(8,8);c.lineTo(3,8);c.lineTo(0,3);c.closePath();c.fill();
    c.strokeStyle='rgba(20,24,32,.8)';c.lineWidth=0.7;c.stroke();
    c.strokeStyle='#ffe08a';c.lineWidth=0.8;c.beginPath();c.moveTo(4,-5);c.lineTo(7,-2.5);c.lineTo(4,0);c.lineTo(7,2.5);c.lineTo(4,5);c.stroke();
    c.restore();break;}
  case 'gungnir':{
    c.fillStyle='#7a5a34';c.fillRect(-15,-0.9,21,1.8);
    c.fillStyle='#ffd24a';c.fillRect(-4,-1.4,1.6,2.8);c.fillRect(3,-1.4,1.6,2.8);
    g=c.createLinearGradient(0,-3.2,0,3.2);g.addColorStop(0,'#ffffff');g.addColorStop(1,'#8d97a8');
    c.fillStyle=g;c.beginPath();c.moveTo(16,0);c.lineTo(9,-3.2);c.lineTo(5.5,0);c.lineTo(9,3.2);c.closePath();c.fill();
    c.strokeStyle='rgba(60,140,220,.9)';c.lineWidth=0.6;c.beginPath();c.moveTo(7,0);c.lineTo(14,0);c.stroke();
    c.fillStyle='#22252d';c.beginPath();c.moveTo(-15,0);c.lineTo(-11,-2.6);c.lineTo(-12,0);c.lineTo(-11,2.6);c.closePath();c.fill();
    break;}
  case 'horn':{
    c.save();c.rotate(Math.sin(spin)*0.2);
    g=c.createLinearGradient(-10,0,10,0);g.addColorStop(0,'#5a3a1c');g.addColorStop(1,'#f0e2c4');
    c.fillStyle=g;c.beginPath();c.moveTo(-12,3);c.quadraticCurveTo(-2,7,8,-1);c.lineTo(11,-6.5);c.quadraticCurveTo(2,-3.5,-12,1.6);c.closePath();c.fill();
    c.strokeStyle='rgba(50,30,10,.8)';c.lineWidth=0.7;c.stroke();
    c.strokeStyle='#ffd24a';c.lineWidth=1.3;c.beginPath();c.moveTo(7.2,-0.2);c.lineTo(10.6,-6);c.moveTo(-4,1.2);c.lineTo(-3.4,4.6);c.stroke();
    {const q=(t*5)%1;c.strokeStyle='rgba(255,255,255,'+(0.8*(1-q)).toFixed(2)+')';c.lineWidth=0.7;c.beginPath();c.arc(11,-4,2+q*5,-1.1,0.5);c.stroke();}
    c.restore();break;}
  case 'fenrir':{    // wolf's head with the jaws open
    c.fillStyle='#3a3f4a';
    c.beginPath();c.moveTo(-10,-3);c.lineTo(-7,-8.5);c.lineTo(-4,-4.6);c.lineTo(3,-4.4);c.lineTo(12,-1.6);c.lineTo(5,-0.4);c.lineTo(4,1);
    c.lineTo(10,3.4+Math.sin(t*18));c.lineTo(1,5);c.lineTo(-8,5.4);c.lineTo(-12,1);c.closePath();c.fill();
    c.fillStyle='#22252d';c.beginPath();c.moveTo(-7,-8.5);c.lineTo(-5.4,-4.6);c.lineTo(-8.4,-4);c.closePath();c.fill();
    c.fillStyle='#fff';c.beginPath();c.moveTo(6,-0.6);c.lineTo(7,1.2);c.lineTo(8,-0.9);c.closePath();c.fill();c.beginPath();c.moveTo(9,-1.1);c.lineTo(9.8,0.6);c.lineTo(10.8,-1.4);c.closePath();c.fill();
    c.fillStyle='#ffd24a';c.beginPath();c.arc(1.2,-2.4,1.1,0,TAU);c.fill();
    break;}
  case 'serpent':{
    c.strokeStyle='#2f7a4a';c.lineWidth=4.4;c.lineCap='round';c.lineJoin='round';c.beginPath();c.moveTo(-14,0);
    for(let i=1;i<=6;i++)c.lineTo(-14+i*3.6,Math.sin(t*14+i*1.1)*2.6*(1-i/8));
    c.stroke();
    c.strokeStyle='#8fe08a';c.lineWidth=1.2;c.setLineDash([1.6,2.4]);c.stroke();c.setLineDash([]);
    c.fillStyle='#2f7a4a';c.beginPath();c.moveTo(6,-3.4);c.lineTo(14,-1);c.lineTo(14,1);c.lineTo(6,3.4);c.closePath();c.fill();
    c.fillStyle='#ffe36a';c.beginPath();c.arc(9,-1.4,0.9,0,TAU);c.fill();
    c.strokeStyle='#e23b3b';c.lineWidth=0.8;c.beginPath();c.moveTo(14,0);c.lineTo(17,-1.2);c.moveTo(14,0);c.lineTo(17,1.2);c.stroke();
    break;}
  case 'surt':{      // a sword that is all flame
    c.fillStyle='#3a2a1c';c.fillRect(-14,-1.2,5,2.4);c.fillStyle='#c9a36a';c.fillRect(-9.5,-4,1.8,8);
    g=c.createLinearGradient(-8,0,14,0);g.addColorStop(0,'#ffd24a');g.addColorStop(0.6,'#ff7a2a');g.addColorStop(1,'#fff3c9');
    c.fillStyle=g;c.beginPath();c.moveTo(-7.7,-2.2);c.lineTo(10,-2.2);c.lineTo(15,0);c.lineTo(10,2.2);c.lineTo(-7.7,2.2);c.closePath();c.fill();
    c.fillStyle='rgba(255,120,30,.8)';
    for(let i=0;i<4;i++){const x0=-5+i*4.6,hh=3+Math.sin(t*22+i*1.7)*1.6;c.beginPath();c.moveTo(x0,-2.2);c.quadraticCurveTo(x0-1,-2.2-hh,x0-3.4,-2.6-hh*1.4);c.quadraticCurveTo(x0+0.6,-3.4,x0+3,-2.2);c.closePath();c.fill();}
    break;}
  case 'ragnarok':{  // a cracked, burning sun
    c.save();c.rotate(spin*0.4);
    g=c.createRadialGradient(-1.5,-1.5,0.5,0,0,7);g.addColorStop(0,'#fff3c9');g.addColorStop(0.5,'#ff8a2a');g.addColorStop(1,'#5a1408');
    c.fillStyle=g;c.beginPath();c.arc(0,0,6.6,0,TAU);c.fill();
    c.strokeStyle='#1c0a06';c.lineWidth=1;c.beginPath();c.moveTo(-6,-1);c.lineTo(-2,0.5);c.lineTo(-0.5,-3);c.lineTo(2,1);c.lineTo(6,-0.5);c.moveTo(-0.5,-3);c.lineTo(1,-6);c.moveTo(2,1);c.lineTo(0.6,6);c.stroke();
    c.restore();break;}
  case 'seed':{
    c.save();c.rotate(spin*0.5);
    g=c.createRadialGradient(-1.5,-1.5,0.5,0,0,6.5);g.addColorStop(0,'#d9b98a');g.addColorStop(0.7,'#7a5a34');g.addColorStop(1,'#3a2a14');
    c.fillStyle=g;c.beginPath();c.ellipse(0,0,6.6,4.8,0,0,TAU);c.fill();
    c.strokeStyle='rgba(40,26,10,.7)';c.lineWidth=0.7;c.beginPath();c.moveTo(-6,0);c.quadraticCurveTo(0,-2.4,6,0);c.stroke();
    c.strokeStyle='#5fbf4a';c.lineWidth=1.3;c.beginPath();c.moveTo(5.6,-1);c.quadraticCurveTo(9,-3,9.6,-6.4);c.stroke();
    c.fillStyle='#7fe05a';c.beginPath();c.ellipse(10.6,-7.2,2.6,1.3,-0.7,0,TAU);c.fill();c.beginPath();c.ellipse(8,-6.6,2.2,1.1,0.9,0,TAU);c.fill();
    c.restore();break;}
  case 'keraunos':{  // the bolt as vase painters drew it: a grip with forked flame at both ends
    c.strokeStyle='#fff7c9';c.lineWidth=2.2;c.lineJoin='miter';c.beginPath();c.moveTo(-14,3);c.lineTo(-4,-2.6);c.lineTo(-1,1.6);c.lineTo(14,-3.6);c.stroke();
    c.strokeStyle='#ffd24a';c.lineWidth=1;c.beginPath();c.moveTo(-14,-2);c.lineTo(-5,1.6);c.moveTo(4,2.6);c.lineTo(13,1);c.stroke();
    g=c.createLinearGradient(0,-3,0,3);g.addColorStop(0,'#ffe9a8');g.addColorStop(1,'#c98a1e');
    c.fillStyle=g;c.beginPath();c.ellipse(-0.5,0,4.6,2.6,-0.25,0,TAU);c.fill();
    break;}
  case 'trident':{
    c.fillStyle='#7a6a44';c.fillRect(-15,-0.9,20,1.8);
    c.strokeStyle='#5ad1e8';c.lineWidth=1.6;c.lineCap='round';c.beginPath();
    c.moveTo(5,-5);c.lineTo(5,5);c.moveTo(5,-5);c.lineTo(13,-5);c.moveTo(5,5);c.lineTo(13,5);c.moveTo(5,0);c.lineTo(15,0);c.stroke();
    c.fillStyle='#eaffff';[[13,-5],[13,5],[15,0]].forEach(q=>{c.beginPath();c.moveTo(q[0]+3,q[1]);c.lineTo(q[0]-0.6,q[1]-1.8);c.lineTo(q[0]-0.6,q[1]+1.8);c.closePath();c.fill();});
    break;}
  case 'aegis':{     // round bronze shield: boss in the middle, rayed rim
    g=c.createRadialGradient(-2,-2,1,0,0,8.5);g.addColorStop(0,'#ffe9a8');g.addColorStop(0.6,'#c9902e');g.addColorStop(1,'#6a4410');
    c.fillStyle=g;c.beginPath();c.arc(0,0,8.2,0,TAU);c.fill();
    c.strokeStyle='#5a3a0c';c.lineWidth=0.8;c.beginPath();c.arc(0,0,8.2,0,TAU);c.stroke();c.beginPath();c.arc(0,0,5.6,0,TAU);c.stroke();
    c.strokeStyle='#fff3c9';c.lineWidth=0.7;c.beginPath();for(let i=0;i<10;i++){const a=i/10*TAU;c.moveTo(Math.cos(a)*5.8,Math.sin(a)*5.8);c.lineTo(Math.cos(a)*7.8,Math.sin(a)*7.8);}c.stroke();
    c.fillStyle='#fff3c9';c.beginPath();c.arc(0,0,2,0,TAU);c.fill();
    c.strokeStyle='rgba(150,225,255,'+(0.5+0.4*Math.sin(t*8)).toFixed(2)+')';c.lineWidth=1.2;c.beginPath();c.arc(0,0,10.4,0,TAU);c.stroke();
    break;}
  case 'medusa':{    // a slit-pupilled eye ringed with snakes
    c.strokeStyle='#3f9a4a';c.lineWidth=1.5;c.lineCap='round';
    for(let i=0;i<7;i++){const a=i/7*TAU+0.3,w0=Math.sin(t*9+i*2)*0.5;c.beginPath();c.moveTo(Math.cos(a)*4.6,Math.sin(a)*4);c.quadraticCurveTo(Math.cos(a+0.5+w0)*8,Math.sin(a+0.5+w0)*7,Math.cos(a+w0*0.6)*10.5,Math.sin(a+w0*0.6)*8.6);c.stroke();}
    c.fillStyle='#e9ffd0';c.beginPath();c.ellipse(0,0,6,4.2,0,0,TAU);c.fill();
    c.fillStyle='#3fbf5a';c.beginPath();c.arc(0,0,3.2,0,TAU);c.fill();
    c.fillStyle='#0c1a0c';c.beginPath();c.ellipse(0,0,0.9,2.8,0,0,TAU);c.fill();
    break;}
  case 'pandora':{   // the storage jar of the myth, with a key-pattern band
    c.save();c.rotate(Math.sin(spin)*0.35);
    g=c.createLinearGradient(-6,0,6,0);g.addColorStop(0,'#7a3a1c');g.addColorStop(0.5,'#d9824a');g.addColorStop(1,'#6a2f16');
    c.fillStyle=g;c.beginPath();c.moveTo(-3,-6);c.quadraticCurveTo(-8.5,-2,-5,5.5);c.lineTo(-2.4,7.5);c.lineTo(2.4,7.5);c.lineTo(5,5.5);c.quadraticCurveTo(8.5,-2,3,-6);c.closePath();c.fill();
    c.strokeStyle='#1c0e08';c.lineWidth=0.8;c.beginPath();c.moveTo(-6.4,-0.6);c.lineTo(6.4,-0.6);c.moveTo(-6,2.4);c.lineTo(6,2.4);
    for(let i=0;i<5;i++){const x0=-5+i*2.4;c.moveTo(x0,2.2);c.lineTo(x0,0.4);c.lineTo(x0+1.4,0.4);c.lineTo(x0+1.4,1.4);}
    c.stroke();
    c.strokeStyle='#7a3a1c';c.lineWidth=1.3;c.beginPath();c.arc(-6.6,-2.6,2.4,1.2,4.6);c.stroke();c.beginPath();c.arc(6.6,-2.6,2.4,-1.5,1.9);c.stroke();
    c.fillStyle='rgba(176,96,255,'+(0.5+0.5*Math.sin(t*12)).toFixed(2)+')';c.beginPath();c.ellipse(0,-6.6,3.4,1.3,0,0,TAU);c.fill();
    c.restore();break;}
  case 'greekfire':{ // clay fire pot with a burning rag
    c.save();c.rotate(spin*0.5);
    g=c.createRadialGradient(-1.4,-1,0.5,0,0.6,5.6);g.addColorStop(0,'#e0a070');g.addColorStop(1,'#6a3a1c');
    c.fillStyle=g;c.beginPath();c.arc(0,0.8,5.2,0,TAU);c.fill();
    c.fillStyle='#4a2a14';c.fillRect(-1.9,-6.4,3.8,2.6);
    c.strokeStyle='rgba(30,16,8,.7)';c.lineWidth=0.7;c.beginPath();c.moveTo(-4.8,0);c.lineTo(4.8,0);c.stroke();
    c.fillStyle='#ffb347';c.beginPath();c.moveTo(-1.6,-6.2);c.quadraticCurveTo(0,-11-Math.sin(t*25)*1.5,1.6,-6.2);c.closePath();c.fill();
    c.fillStyle='#fff3c9';c.beginPath();c.moveTo(-0.8,-6.2);c.quadraticCurveTo(0,-8.6,0.8,-6.2);c.closePath();c.fill();
    c.restore();break;}
  case 'helios':{    // sun disc riding on a chariot wheel
    c.strokeStyle='#ffd24a';c.lineWidth=1;c.beginPath();
    for(let i=0;i<12;i++){const a=i/12*TAU+t*2,r0=6.4,r1=9+((i%2)?1.6:0);c.moveTo(-1+Math.cos(a)*r0,-1+Math.sin(a)*r0);c.lineTo(-1+Math.cos(a)*r1,-1+Math.sin(a)*r1);}
    c.stroke();
    g=c.createRadialGradient(-2,-2,0.5,-1,-1,6);g.addColorStop(0,'#ffffff');g.addColorStop(0.5,'#ffe36a');g.addColorStop(1,'#ff9a2a');
    c.fillStyle=g;c.beginPath();c.arc(-1,-1,5.8,0,TAU);c.fill();
    c.strokeStyle='#7a4a12';c.lineWidth=1.1;c.beginPath();c.arc(5,5,3.2,0,TAU);c.stroke();
    c.lineWidth=0.6;c.beginPath();for(let i=0;i<4;i++){const a=i/4*Math.PI+t*10;c.moveTo(5-Math.cos(a)*3.2,5-Math.sin(a)*3.2);c.lineTo(5+Math.cos(a)*3.2,5+Math.sin(a)*3.2);}c.stroke();
    c.fillStyle='#7a4a12';c.fillRect(-6,3.6,11,1.3);
    break;}
  case 'anvil':{
    g=c.createLinearGradient(0,-6,0,7);g.addColorStop(0,'#8d95a3');g.addColorStop(0.4,'#3d424c');g.addColorStop(1,'#15171c');
    c.fillStyle=g;c.beginPath();c.moveTo(-12,-6);c.lineTo(8,-6);c.lineTo(13,-4);c.lineTo(8,-2.4);c.lineTo(3.4,-2);c.lineTo(2.4,2.4);c.lineTo(7,4.4);c.lineTo(7,7);c.lineTo(-7,7);c.lineTo(-7,4.4);c.lineTo(-2.4,2.4);c.lineTo(-3.4,-2);c.lineTo(-12,-2.6);c.closePath();c.fill();
    c.fillStyle='rgba(255,255,255,.4)';c.fillRect(-11.5,-6,19,1);
    c.fillStyle='rgba(255,140,40,'+(0.4+0.3*Math.sin(t*10)).toFixed(2)+')';c.fillRect(-6,-7.2,9,1.2);
    break;}
  case 'ra':{        // winged sun disc
    c.fillStyle='#2f8fb8';
    [-1,1].forEach(s=>{c.beginPath();c.moveTo(0,s*3);c.quadraticCurveTo(-3,s*8,-12,s*11);c.lineTo(-9,s*6.4);c.lineTo(-13,s*6);c.lineTo(-8.6,s*3.2);c.closePath();c.fill();});
    c.strokeStyle='#ffd24a';c.lineWidth=0.7;c.beginPath();[-1,1].forEach(s=>{c.moveTo(-2,s*4.6);c.lineTo(-10,s*9.4);c.moveTo(-3,s*3.6);c.lineTo(-11,s*6.2);});c.stroke();
    g=c.createRadialGradient(0,-1,0.5,1,0,5);g.addColorStop(0,'#fff3c9');g.addColorStop(0.6,'#ff9a2a');g.addColorStop(1,'#c9441a');
    c.fillStyle=g;c.beginPath();c.arc(1,0,4.6,0,TAU);c.fill();
    c.strokeStyle='#ffd24a';c.lineWidth=0.9;c.stroke();
    break;}
  case 'scarab':case 'scarabkid':{
    const s=kind==='scarab'?1:0.55;
    c.save();c.scale(s,s);if(kind==='scarab')c.rotate(spin*0.3);
    c.strokeStyle='#1c2a3a';c.lineWidth=1.2;c.lineCap='round';c.beginPath();
    for(let i=-1;i<=1;i++){const k=Math.sin(t*30+i*2)*1.2;c.moveTo(i*3.4,-4);c.lineTo(i*4.6+k,-8);c.moveTo(i*3.4,4);c.lineTo(i*4.6-k,8);}
    c.stroke();
    g=c.createRadialGradient(-2,-2,0.5,0,0,8);g.addColorStop(0,'#7ff0e0');g.addColorStop(0.5,'#1f7a9a');g.addColorStop(1,'#0c2a4a');
    c.fillStyle=g;c.beginPath();c.ellipse(-1,0,7,5,0,0,TAU);c.fill();
    c.strokeStyle='rgba(8,20,40,.8)';c.lineWidth=0.7;c.beginPath();c.moveTo(-8,0);c.lineTo(3,0);c.moveTo(3,-4.4);c.lineTo(3,4.4);c.stroke();
    c.fillStyle='#0c2a4a';c.beginPath();c.ellipse(7,0,2.6,3.4,0,0,TAU);c.fill();
    c.fillStyle='#ffd24a';c.beginPath();c.arc(-1.5,-2,1,0,TAU);c.fill();
    c.restore();break;}
  case 'khopesh':{   // Egyptian sickle-sword: straight near the hilt, then a deep outward curve
    c.save();c.rotate(spin*1.6);
    c.fillStyle='#5a3a1c';c.fillRect(-12,-1.3,6,2.6);c.fillStyle='#ffd24a';c.fillRect(-6.6,-2.4,1.4,4.8);
    c.strokeStyle='#c9902e';c.lineWidth=2.6;c.lineCap='round';c.beginPath();c.moveTo(-5,0);c.lineTo(1,0);c.quadraticCurveTo(9,0.6,10.5,-7);c.stroke();
    c.strokeStyle='#ffe9a8';c.lineWidth=0.8;c.beginPath();c.moveTo(1.4,1);c.quadraticCurveTo(10,1.8,11.6,-6.6);c.stroke();
    c.restore();break;}
  case 'excalibur':{
    c.fillStyle='#3a4a8a';c.fillRect(-13,-1.2,5,2.4);c.fillStyle='#ffd24a';c.beginPath();c.arc(-13.6,0,1.7,0,TAU);c.fill();c.fillRect(-8.4,-4.6,1.8,9.2);
    g=c.createLinearGradient(0,-2,0,2);g.addColorStop(0,'#ffffff');g.addColorStop(0.5,'#cfe6ff');g.addColorStop(1,'#7f9fd0');
    c.fillStyle=g;c.beginPath();c.moveTo(-6.6,-1.9);c.lineTo(11,-1.5);c.lineTo(15.5,0);c.lineTo(11,1.5);c.lineTo(-6.6,1.9);c.closePath();c.fill();
    c.strokeStyle='rgba(90,130,200,.8)';c.lineWidth=0.5;c.beginPath();c.moveTo(-6,0);c.lineTo(12,0);c.stroke();
    break;}
  /* ----- hero pack ----- */
  case 'smashed':{   // a granite-and-steel ram glowing with seismic charge
    c.save();c.rotate(spin*0.35);
    g=c.createLinearGradient(-9,-8,9,8);g.addColorStop(0,'#8a8e98');g.addColorStop(0.5,'#4a4e58');g.addColorStop(1,'#22252c');
    c.fillStyle=g;c.beginPath();c.moveTo(-9,-6);c.lineTo(-3,-9);c.lineTo(7,-7.5);c.lineTo(10,-1);c.lineTo(8,6.5);c.lineTo(-2,9);c.lineTo(-9.5,5);c.closePath();c.fill();
    c.fillStyle='#30343c';c.fillRect(-8,-2.6,16.5,2.2);c.fillRect(-7,3,15,1.8);
    c.strokeStyle='rgba(255,140,50,'+(0.6+0.4*Math.sin(t*14)).toFixed(2)+')';c.lineWidth=1.1;c.beginPath();
    c.moveTo(-5,-7);c.lineTo(-2,-3);c.lineTo(1,-5.5);c.moveTo(2,1);c.lineTo(5,4);c.lineTo(4,7.5);c.stroke();
    c.restore();break;}
  case 'webshot':{
    c.strokeStyle='rgba(240,245,255,.75)';c.lineWidth=0.7;c.beginPath();
    for(let i=0;i<3;i++){const o=(i-1)*1.6;c.moveTo(-3,o);c.quadraticCurveTo(-9,o+Math.sin(t*20+i)*1.5,-15,o*1.8);}c.stroke();
    g=c.createRadialGradient(-1,-1,0.3,0,0,4.2);g.addColorStop(0,'#ffffff');g.addColorStop(1,'#c9d2e0');
    c.fillStyle=g;c.beginPath();c.ellipse(0,0,4.6,3.2,0,0,TAU);c.fill();
    c.strokeStyle='rgba(120,130,150,.6)';c.lineWidth=0.5;c.beginPath();c.moveTo(-4,0);c.lineTo(4,0);c.moveTo(0,-3);c.lineTo(0,3);c.moveTo(-3,-2.2);c.lineTo(3,2.2);c.moveTo(-3,2.2);c.lineTo(3,-2.2);c.stroke();
    break;}
  case 'arccore':{   // hexagonal heat emitter
    c.fillStyle='#2a2d34';c.beginPath();for(let i=0;i<6;i++){const a=i/6*TAU;if(i)c.lineTo(Math.cos(a)*8,Math.sin(a)*8);else c.moveTo(8,0);}c.closePath();c.fill();
    c.strokeStyle='#8d95a3';c.lineWidth=0.8;c.stroke();
    g=c.createRadialGradient(0,0,0.5,0,0,6);g.addColorStop(0,'#ffffff');g.addColorStop(0.35,'#ffe0a0');g.addColorStop(0.8,'#ff7a2a');g.addColorStop(1,'rgba(255,80,20,0)');
    c.fillStyle=g;c.beginPath();c.arc(0,0,6,0,TAU);c.fill();
    c.fillStyle='rgba(30,10,4,.55)';for(let i=0;i<6;i++){const a=i/6*TAU+0.52;c.fillRect(Math.cos(a)*4.6-0.6,Math.sin(a)*4.6-0.6,1.2,1.2);}
    c.strokeStyle='rgba(255,160,70,.9)';c.lineWidth=1.6;c.beginPath();c.moveTo(8,0);c.lineTo(16,0);c.stroke();
    break;}
  case 'volley':{    // a hardened arrow with a broad tip and fletching
    c.fillStyle='#c9d2de';c.fillRect(-11,-0.55,18,1.1);
    g=c.createLinearGradient(0,-2,0,2);g.addColorStop(0,'#ffffff');g.addColorStop(1,'#6f7a8a');
    c.fillStyle=g;c.beginPath();c.moveTo(12,0);c.lineTo(6.5,-2.2);c.lineTo(7.5,0);c.lineTo(6.5,2.2);c.closePath();c.fill();
    c.fillStyle='#2f3b4c';c.beginPath();c.moveTo(-8,0);c.lineTo(-12,-2.6);c.lineTo(-10.5,0);c.lineTo(-12,2.6);c.closePath();c.fill();
    c.fillStyle='#5ad1c8';c.fillRect(-7.5,-0.9,1.2,1.8);
    break;}
  case 'disc':{      // brushed steel disc, grooved, with a teal energy rim
    c.save();c.scale(1,0.55);c.rotate(spin*2.4);
    g=c.createRadialGradient(-2,-2,0.5,0,0,8.5);g.addColorStop(0,'#f2f5f8');g.addColorStop(0.55,'#9aa3b0');g.addColorStop(1,'#4d5562');
    c.fillStyle=g;c.beginPath();c.arc(0,0,8.4,0,TAU);c.fill();
    c.strokeStyle='rgba(40,46,56,.55)';c.lineWidth=0.6;[5.8,3.4].forEach(r=>{c.beginPath();c.arc(0,0,r,0,TAU);c.stroke();});
    c.strokeStyle='rgba(255,255,255,.5)';c.lineWidth=0.8;c.beginPath();c.moveTo(-6,0);c.lineTo(6,0);c.stroke();
    c.strokeStyle='#4ef0de';c.lineWidth=1.4;c.beginPath();c.arc(0,0,8.4,0,TAU);c.stroke();
    c.fillStyle='#2a3038';c.beginPath();c.arc(0,0,1.6,0,TAU);c.fill();
    c.restore();break;}
  case 'thunderstrike':{  // a grounding spike that calls the strike
    c.fillStyle='#3a3f4a';c.beginPath();c.moveTo(12,0);c.lineTo(3,-2.4);c.lineTo(-10,-1.6);c.lineTo(-10,1.6);c.lineTo(3,2.4);c.closePath();c.fill();
    c.fillStyle='#bcc6d4';c.beginPath();c.moveTo(12,0);c.lineTo(6,-1.4);c.lineTo(6,1.4);c.closePath();c.fill();
    c.strokeStyle='#8fd8ff';c.lineWidth=0.9;[-6,-3,0].forEach(x=>{c.beginPath();c.moveTo(x,-2);c.lineTo(x+1,2);c.stroke();});
    c.strokeStyle='rgba(190,230,255,'+(0.5+0.5*Math.sin(t*30)).toFixed(2)+')';c.lineWidth=0.7;c.beginPath();
    c.moveTo(-10,0);c.lineTo(-13,-3);c.lineTo(-12,-0.5);c.lineTo(-15,-2.5);c.stroke();
    break;}
  case 'claws':{     // three curved kinetic blades on a grip
    c.fillStyle='#2a2d34';rrp(c,-9,-3,7,6,1.6);c.fill();
    c.strokeStyle='#d9e6f2';c.lineWidth=1.5;c.lineCap='round';
    [-2.4,0,2.4].forEach((o,i)=>{c.beginPath();c.moveTo(-2,o);c.quadraticCurveTo(6,o*1.4,12,o*2.2-1.5);c.stroke();});
    c.strokeStyle='rgba(120,210,255,.7)';c.lineWidth=0.6;[-2.4,0,2.4].forEach(o=>{c.beginPath();c.moveTo(0,o);c.quadraticCurveTo(6,o*1.4,11,o*2.2-1.5);c.stroke();});
    break;}
  case 'portal':case 'portalcore':{
    if(kind==='portalcore'){
      g=c.createRadialGradient(-2,-2,0.5,0,0,8);g.addColorStop(0,'#c9ced8');g.addColorStop(0.6,'#4b515c');g.addColorStop(1,'#15171c');
      c.fillStyle=g;c.beginPath();c.arc(0,0,7.4,0,TAU);c.fill();
      c.strokeStyle='#b07cff';c.lineWidth=1;c.beginPath();c.arc(0,0,7.4,0,TAU);c.stroke();
      c.strokeStyle='rgba(176,124,255,.7)';c.beginPath();c.arc(0,0,4,t*6,t*6+2);c.stroke();break;
    }
    c.save();c.rotate(spin*0.8);
    for(let i=0;i<3;i++){c.strokeStyle=i%2?'#5ad1ff':'#b07cff';c.lineWidth=1.3;c.beginPath();c.arc(0,0,3+i*2.2,t*8+i*2,t*8+i*2+4.2);c.stroke();}
    c.fillStyle='#07040f';c.beginPath();c.arc(0,0,2.4,0,TAU);c.fill();
    c.restore();break;}
  case 'sonic':{     // a dart with resonator rings
    c.fillStyle='#4b515c';c.beginPath();c.moveTo(11,0);c.lineTo(2,-2.6);c.lineTo(-9,-2);c.lineTo(-9,2);c.lineTo(2,2.6);c.closePath();c.fill();
    c.fillStyle='#d9e6f2';c.beginPath();c.moveTo(11,0);c.lineTo(5,-1.6);c.lineTo(5,1.6);c.closePath();c.fill();
    c.strokeStyle='rgba(190,230,255,.85)';c.lineWidth=0.9;
    for(let i=0;i<3;i++){const q=((t*4+i/3)%1);c.globalAlpha=1-q;c.beginPath();c.ellipse(-2-q*8,0,1.2+q*1.5,3+q*4,0,0,TAU);c.stroke();}
    c.globalAlpha=1;
    break;}
  }
}

/* what a shell leaves behind as it flies; called once per frame */
function shellTrail(p){
  const bx=p.x-p.vx*0.014,by=p.y-p.vy*0.014;
  const steam=(pr,s,gr,a)=>{if(Math.random()<pr)P({type:'puff',sp:'steam',x:bx,y:by,size:s,grow:gr,a,life:rand(0.3,0.7),grav:-6,windy:1});};
  const smoke=(pr,s,gr,a)=>{if(Math.random()<pr)P({type:'puff',sp:'smoke',x:bx,y:by,vx:rand(-8,8),vy:rand(-8,8),size:s,grow:gr,a,life:rand(0.6,1.2),grav:-10,windy:1});};
  const spark=(pr,c,sp)=>{if(Math.random()<pr)P({type:'spark',x:bx,y:by,vx:rand(-sp,sp),vy:rand(-sp,sp),grav:70,life:rand(0.3,0.7),c});};
  const flame=()=>P({type:'fire',sp:'fire',x:bx,y:by,vx:-p.vx*0.2,vy:-p.vy*0.2,size:rand(8,12),life:rand(0.1,0.2)});
  switch(p.kind){
    case 'pebble':steam(0.35,3,10,0.2);break;
    case 'thumper':smoke(1,7,26,0.5);spark(0.3,0,30);break;
    case 'nuke':if(Math.random()<0.9)P({type:'puff',sp:'steam',x:bx,y:by,size:8,grow:30,a:0.55,life:rand(0.8,1.5),grav:-8,windy:1});break;
    case 'scatter':case 'swarm':case 'fountain':steam(0.55,5,16,0.3);break;
    case 'bomblet':case 'bomb':case 'jack':steam(0.3,3,9,0.25);break;
    case 'mole':case 'quake':case 'wall':if(Math.random()<0.6)P({type:'puff',sp:'dust',x:bx,y:by,size:5,grow:14,a:0.4,life:rand(0.4,0.8),windy:1});break;
    case 'mud':if(Math.random()<0.45)P({type:'debris',x:bx,y:by,vx:p.vx*0.3+rand(-20,20),vy:p.vy*0.3+rand(0,40),grav:G,size:rand(1.6,3.2),col:'#6b4a2b',life:1.2});break;
    case 'needle':
      p.ringT+=1;
      if(p.ringT>=4){p.ringT=0;P({type:'ring',x:p.x,y:p.y,size:2,grow:30,a:0.5,life:0.3,rot:Math.atan2(p.vy,p.vx)});}
      break;
    case 'skyfall':spark(1,1,45);steam(0.5,4,14,0.25);break;
    case 'meteor':spark(1,0,45);steam(0.4,4,14,0.25);break;
    case 'missile':case 'twin':case 'seeker':flame();smoke(0.7,4,18,0.35);break;
    case 'rock':flame();smoke(0.8,6,22,0.45);spark(0.4,0,40);break;
    case 'comet':case 'frost':spark(0.8,2,40);steam(0.5,4,16,0.3);break;
    case 'firework':spark(1,5,50);break;
    case 'star':if(Math.random()<0.6)P({type:'fire',img:tint(STAR[p.tint%8]),x:bx,y:by,vx:rand(-15,15),vy:rand(-15,15),size:rand(5,9),life:rand(0.2,0.45)});break;
    case 'hydra':case 'hydra2':case 'hydra3':spark(0.6,4,30);break;
    case 'bomber':if(Math.random()<0.8)P({type:'puff',img:tint('110,220,130'),x:bx,y:by,size:5,grow:20,a:0.5,life:rand(0.6,1.1),grav:-8,windy:1});break;
    case 'fireball':P({type:'fire',sp:'fire',x:bx,y:by,vx:rand(-10,10),vy:rand(-10,10),size:rand(8,13),life:rand(0.15,0.3)});break;
    case 'phantom':if(Math.random()<0.6)P({type:'puff',img:tint('120,255,220'),x:bx,y:by,size:5,grow:16,a:0.3,life:rand(0.4,0.8)});break;
    case 'napalm':if(Math.random()<0.7)P({type:'fire',sp:'fire',x:bx,y:by,vx:rand(-10,10),vy:rand(10,50),size:rand(6,10),life:rand(0.2,0.4)});break;
    case 'acid':if(Math.random()<0.4)P({type:'debris',x:bx,y:by,vx:rand(-20,20),vy:rand(0,40),grav:G,size:rand(1.6,2.8),col:'#6ee04a',life:1,blob:1});break;
    case 'orbital':case 'emp':spark(0.5,2,30);break;
    case 'tesla':spark(0.9,2,70);break;
    case 'hole':if(Math.random()<0.7)P({type:'puff',img:tint('170,90,255'),x:bx,y:by,size:5,grow:14,a:0.4,life:rand(0.3,0.6)});break;
    case 'twister':steam(0.8,5,18,0.35);break;
    case 'chain':spark(1,5,35);break;
    case 'mjolnir':spark(0.9,2,60);break;
    case 'gungnir':case 'ra':spark(0.6,5,28);break;
    case 'horn':
      p.ringT+=1;
      if(p.ringT>=6){p.ringT=0;P({type:'ring',x:p.x,y:p.y,size:3,grow:44,a:0.45,life:0.35,rot:Math.atan2(p.vy,p.vx),col:'#ffe9a8'});}
      break;
    case 'fenrir':smoke(0.5,4,14,0.4);break;
    case 'serpent':if(Math.random()<0.4)P({type:'debris',x:bx,y:by,vx:rand(-20,20),vy:rand(0,40),grav:G,size:rand(1.6,2.8),col:'#2f7a4a',life:1,blob:1});break;
    case 'surt':case 'helios':P({type:'fire',sp:'fire',x:bx,y:by,vx:rand(-12,12),vy:rand(-12,12),size:rand(10,16),life:rand(0.18,0.34)});smoke(0.3,4,16,0.3);break;
    case 'ragnarok':flame();spark(1,0,50);smoke(0.6,5,20,0.4);break;
    case 'seed':if(Math.random()<0.5)P({type:'debris',x:bx,y:by,vx:rand(-20,20),vy:rand(-10,30),grav:60,drag:1.5,size:rand(2,3),col:'#5fbf4a',life:1,windy:1});break;
    case 'trident':if(Math.random()<0.6)P({type:'debris',x:bx,y:by,vx:rand(-20,20),vy:rand(0,40),grav:G,size:rand(1.6,2.8),col:'#9fe8ff',life:0.9,blob:1});break;
    case 'pandora':spark(0.7,4,40);break;
    case 'greekfire':if(Math.random()<0.6)P({type:'fire',sp:'fire',x:bx,y:by,vx:rand(-8,8),vy:rand(-8,8),size:rand(5,9),life:rand(0.15,0.3)});break;
    case 'anvil':if(p.plunged)spark(1,0,60);else steam(0.3,3,10,0.25);break;
    case 'scarab':spark(0.3,3,30);break;
    case 'excalibur':spark(0.7,2,30);break;
    case 'smashed':smoke(0.6,5,18,0.4);spark(0.5,0,40);break;
    case 'webshot':if(Math.random()<0.25)P({type:'puff',sp:'steam',x:bx,y:by,size:2,grow:6,a:0.25,life:0.3});break;
    case 'disc':spark(0.5,2,30);break;
    case 'thunderstrike':spark(0.8,2,50);break;
    case 'portal':case 'portalcore':if(Math.random()<0.7)P({type:'puff',img:tint('176,124,255'),x:bx,y:by,size:5,grow:14,a:0.4,life:rand(0.3,0.6)});break;
    case 'sonic':
      p.ringT+=1;
      if(p.ringT>=5){p.ringT=0;P({type:'ring',x:p.x,y:p.y,size:2,grow:36,a:0.45,life:0.3,rot:Math.atan2(p.vy,p.vx),col:'#cfe8ff'});}
      break;
    case 'sticky':case 'grenade':case 'roller':case 'skipper':case 'boomer':case 'hopper':case 'tri':case 'flak':case 'drone':case 'khopesh':case 'scarabkid':case 'volley':case 'claws':break;
  }
}
