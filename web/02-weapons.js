/* ---------- weapons: catalog, shell art, trails ---------- */
const WEAPONS={
  pebble:{name:'Pebble',info:'Plain shell',r:30,d:30,boom:'fire'},
  thumper:{name:'Thumper',info:'Big, heavy blast',r:56,d:45,boom:'big'},
  tri:{name:'Tri-Shot',info:'Three tracer rounds',r:24,d:20,count:3,spread:5,boom:'pop'},
  scatter:{name:'Scatter Pod',info:'Splits into five bomblets',r:22,d:16,split:5,kids:['bomblet'],boom:'pop'},
  mole:{name:'Mole',info:'Drills in, then bursts',r:32,d:38,drill:true,boom:'dirt'},
  mud:{name:'Mud Slinger',info:'Piles up a mound of dirt',r:46,d:8,dirt:true,boom:'mud'},
  hopper:{name:'Hopper',info:'Bounces twice',r:34,d:36,bounce:2,rest:0.62,boom:'fire'},
  needle:{name:'Needle',info:'Fast, ignores wind',r:16,d:55,nowind:true,fast:1.25,boom:'pierce'},
  skyfall:{name:'Skyfall',info:'Flare calls five missiles',r:22,d:15,rain:5,child:'missile',boom:'fire'},
  nuke:{name:'Titan',info:'Enormous blast. Stand clear',r:92,d:70,fast:0.92,boom:'nuke'},
  flak:{name:'Flak Burst',info:'Seven fast pellets',r:15,d:9,count:7,spread:2.4,fast:1.15,boom:'pop'},
  twin:{name:'Twin Rockets',info:'Two rockets side by side',r:28,d:26,count:2,spread:3.2,boom:'fire'},
  comet:{name:'Comet',info:'Very fast shard of ice',r:36,d:38,fast:1.38,boom:'ice'},
  quake:{name:'Tremor',info:'Shakes a wide stretch of ground',r:150,d:30,quake:true,boom:'none'},
  wall:{name:'Bulwark',info:'Raises a wall of earth',r:16,d:6,wall:true,boom:'mud'},
  frost:{name:'Frostbite',info:'Blast that leaves ice spikes',r:34,d:30,spikes:true,boom:'ice'},
  firework:{name:'Firework',info:'Bursts into eight stars',r:16,d:9,split:8,radial:150,kids:['star'],boom:'star'},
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
  twister:{name:'Twister',info:'Tornado that runs along the ground',r:8,d:28,twist:true,boom:'none'},
  emp:{name:'Shock Pulse',info:'Wide shock ring, no crater',r:130,d:26,pulse:true,boom:'emp'},
  chain:{name:'Chain Charge',info:'Five blasts march forward',r:22,d:14,chain:5,boom:'fire'},
  jack:{name:'Jackhammer',info:'Pounds one spot four times',r:20,d:12,hop:4,boom:'pop'}
};
const WKEYS=Object.keys(WEAPONS);
WKEYS.forEach(k=>{WEAPONS[k].key=k;});
const kidOf=w=>w._kid||(w._kid={r:w.r,d:w.d,boom:w.boom,key:w.key});
const speedOf=(pw,w)=>(130+pw*4.5)*(w.fast||1);
/* how many past positions to keep for a streak, per shell kind */
const STREAK={tri:9,needle:16,hopper:7,skyfall:6,flak:5,comet:14,boomer:8,phantom:10,star:6,skipper:5,meteor:6,seeker:4};
const STREAKCOL={needle:'90,215,255',tri:'255,212,90',skyfall:'255,80,110',hopper:'120,190,255',flak:'255,170,80',comet:'150,225,255',
  boomer:'230,190,130',phantom:'120,255,220',skipper:'200,225,255',meteor:'255,160,60',seeker:'255,200,120'};
/* additive glow drawn under a shell: [sprite, size, alpha] */
const GLOW={tri:['glow',18,0.9],needle:['blue',24,0.9],skyfall:['red',36,0.9],hopper:['blue',20,0.35],thumper:['glow',16,0.4],
  comet:['blue',30,0.9],frost:['blue',18,0.6],fireball:['fire',22,0.95],hole:['purple',30,0.9],tesla:['blue',24,0.8],emp:['blue',20,0.7],
  phantom:['green',26,0.5],meteor:['glow',30,0.9],rock:['fire',28,0.8],orbital:['blue',16,0.8],firework:['glow',14,0.7],
  hydra:['purple',16,0.6],hydra2:['purple',12,0.6],hydra3:['purple',9,0.6],napalm:['glow',16,0.6],acid:['green',16,0.6],flak:['glow',9,0.8],
  seeker:['glow',14,0.5],chain:['glow',12,0.6]};
/* shells that tumble on their own instead of pointing along their path */
const TUMBLE={pebble:1,hopper:1,scatter:1,wall:1,boomer:1,roller:1,grenade:1,sticky:1,skipper:1,rock:1,star:1,fireball:1,hole:1,emp:1,tesla:1,
  frost:1,hydra:1,hydra2:1,hydra3:1,swarm:1,flak:1,twister:1,acid:1};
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
    case 'sticky':case 'grenade':case 'roller':case 'skipper':case 'boomer':case 'hopper':case 'tri':case 'flak':case 'drone':break;
  }
}
