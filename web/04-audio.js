/* ---------- sound (all synthesised) and haptics ---------- */
/* Every sound is built from a small set of physical-sounding layers: the sharp N-wave crack of a supersonic
   round, the sub-bass thump of a heavy charge, rumbling debris, a falling-bomb whistle, an energy charge hum,
   electrical crackle, popping bursts, rushing air, struck metal, grinding rock, water and fire. A room-sized
   reverb gives explosions their tail. Each weapon has its own launch and impact recipe made from these. */
let AC=null,master=null,muffle=null,noiseBuf=null,brownBuf=null,revIn=null,driveCurve=null,muted=false,whis=null,amb=null;
/* builds the mixing graph on AC: master, compressor, reverb, noise sources */
function buildGraph(){
  const comp=AC.createDynamicsCompressor();comp.threshold.value=-16;comp.ratio.value=5;comp.attack.value=0.003;comp.release.value=0.25;
  master=AC.createGain();master.gain.value=0.85;
  muffle=AC.createBiquadFilter();muffle.type='lowpass';muffle.frequency.value=20000;
  master.connect(muffle);muffle.connect(comp);comp.connect(AC.destination);
  const sr=AC.sampleRate,n=Math.floor(sr*2);
  noiseBuf=AC.createBuffer(1,n,sr);brownBuf=AC.createBuffer(1,n,sr);
  const d=noiseBuf.getChannelData(0),b=brownBuf.getChannelData(0);let last=0;
  for(let i=0;i<n;i++){d[i]=Math.random()*2-1;last=(last+0.02*d[i])/1.02;b[i]=last*3.5;}
  // a short, dark hall: explosions and cracks ring off the hills
  const len=Math.floor(sr*2.4),ir=AC.createBuffer(2,len,sr);
  for(let ch=0;ch<2;ch++){const q=ir.getChannelData(ch);for(let i=0;i<len;i++)q[i]=(Math.random()*2-1)*Math.pow(1-i/len,3.4)*(i<sr*0.012?0.3:1);}
  const conv=AC.createConvolver();conv.buffer=ir;
  const damp=AC.createBiquadFilter();damp.type='lowpass';damp.frequency.value=3200;
  const rg=AC.createGain();rg.gain.value=0.34;
  revIn=AC.createGain();revIn.connect(damp);damp.connect(conv);conv.connect(rg);rg.connect(master);
  driveCurve=new Float32Array(1024);for(let i=0;i<1024;i++){const x=i/511.5-1;driveCurve[i]=Math.tanh(x*3.2)/Math.tanh(3.2);}
}
function audio(){
  try{
    if(!AC){
      const C=window.AudioContext||window.webkitAudioContext;if(!C)return;
      AC=new C();buildGraph();
      const s=AC.createBufferSource();s.buffer=noiseBuf;s.loop=true;
      const f=AC.createBiquadFilter();f.type='bandpass';f.frequency.value=420;f.Q.value=0.6;
      const g=AC.createGain();g.gain.value=0.0001;s.connect(f);f.connect(g);g.connect(master);s.start();
      amb={g,f};setAmb();
    }
    if(AC.state==='suspended'&&!document.hidden){const p=AC.resume();if(p&&p.catch)p.catch(()=>{});}
  }catch(e){AC=null;}
}
/* for the tests: renders one recipe offline and measures it (loudness, peak, brightness, length) */
async function renderRec(rec,sec){
  const C=window.OfflineAudioContext||window.webkitOfflineAudioContext;if(!C)return null;
  const keep=[AC,master,muffle,noiseBuf,brownBuf,revIn,driveCurve,muted];
  try{
    AC=new C(1,Math.floor(22050*(sec||2.5)),22050);muted=false;buildGraph();playRec(rec,1);
    const buf=await AC.startRendering(),d=buf.getChannelData(0);
    let ss=0,pk=0,zc=0,last=0,lastLoud=0,early=0,tpk=0;const e0=Math.floor(22050*0.06);
    for(let i=0;i<d.length;i++){const v=d[i];if(!isFinite(v))return {bad:true};ss+=v*v;if(i<e0)early+=v*v;if(Math.abs(v)>pk){pk=Math.abs(v);tpk=i/22050;}if((v>=0)!==(last>=0))zc++;last=v;if(Math.abs(v)>0.01)lastLoud=i;}
    return {rms:Math.sqrt(ss/d.length),peak:pk,zcr:zc/d.length,len:lastLoud/22050,early:ss?early/ss:0,tpk};
  }finally{[AC,master,muffle,noiseBuf,brownBuf,revIn,driveCurve,muted]=keep;}
}
/* background bed: wind by default, hiss in rain, silence in a vacuum, muffled under water */
function setAmb(){
  if(!amb||!AC||!scene)return;
  const on=!muted&&state!=='menu'&&!paused,rain=rainVal/100;
  let v=0.0001,f=380+Math.abs(wind)*7;
  if(on&&scene.windMax>0)v=0.012+Math.abs(wind)/50*0.07;
  if(on&&rain>0){v+=0.01+rain*0.055;f+=(2600-f)*Math.min(1,rain*1.4);}        // the harder it rains, the more hiss
  try{
    amb.g.gain.setTargetAtTime(v,AC.currentTime,0.6);amb.f.frequency.setTargetAtTime(f,AC.currentTime,0.6);
    muffle.frequency.setTargetAtTime(scene.under?950:20000,AC.currentTime,0.3);
  }catch(e){}
}
/* sends a finished voice to the mix, and some of it to the reverb */
function out(node,send){
  node.connect(master);
  if(send>0&&revIn){const g=AC.createGain();g.gain.value=send;node.connect(g);g.connect(revIn);}
}
function shaper(){const w=AC.createWaveShaper();w.curve=driveCurve;w.oversample='2x';return w;}
/* gain with an attack and an exponential fall, and optional tremolo */
function envelope(t,att,vol,dur,trem){
  const g=AC.createGain();
  g.gain.setValueAtTime(0.0001,t);g.gain.exponentialRampToValueAtTime(Math.max(0.0002,vol),t+Math.max(0.0005,att));
  g.gain.exponentialRampToValueAtTime(0.0001,t+Math.max(att+0.002,dur));
  if(trem){const l=AC.createOscillator(),lg=AC.createGain();l.frequency.value=trem;lg.gain.value=vol*0.45;l.connect(lg);lg.connect(g.gain);l.start(t);l.stop(t+dur+0.05);}
  return g;
}
/* filtered noise. o: {att, send, brown, drive, trem} */
function noise(dur,vol,f0,f1,type,q,delay,o){
  if(!AC||muted)return;o=o||{};
  try{
    const t=AC.currentTime+(delay||0),s=AC.createBufferSource();s.buffer=o.brown?brownBuf:noiseBuf;s.loop=true;
    const f=AC.createBiquadFilter();f.type=type||'lowpass';f.Q.value=q||0.7;
    f.frequency.setValueAtTime(Math.max(30,f0),t);f.frequency.exponentialRampToValueAtTime(Math.max(30,f1),t+dur);
    const g=envelope(t,o.att==null?0.006:o.att,vol,dur,o.trem);
    let n=s;n.connect(f);n=f;if(o.drive){const w=shaper();n.connect(w);n=w;}
    n.connect(g);out(g,o.send||0);s.start(t,Math.random()*1.5);s.stop(t+dur+0.05);
  }catch(e){}
}
/* an oscillator. o: {att, send, drive, vib:[rate,depth], lp:[from,to], trem} */
function tone(type,f0,f1,dur,vol,delay,o){
  if(!AC||muted)return;o=o||{};
  try{
    const t=AC.currentTime+(delay||0),osc=AC.createOscillator();
    osc.type=type;osc.frequency.setValueAtTime(Math.max(20,f0),t);osc.frequency.exponentialRampToValueAtTime(Math.max(20,f1),t+dur);
    if(o.vib){const l=AC.createOscillator(),lg=AC.createGain();l.frequency.value=o.vib[0];lg.gain.value=f0*o.vib[1];l.connect(lg);lg.connect(osc.frequency);l.start(t);l.stop(t+dur+0.05);}
    const g=envelope(t,o.att==null?0.005:o.att,vol,dur,o.trem);
    let n=osc;
    if(o.lp){const f=AC.createBiquadFilter();f.type='lowpass';f.Q.value=2;f.frequency.setValueAtTime(o.lp[0],t);f.frequency.exponentialRampToValueAtTime(o.lp[1],t+dur);n.connect(f);n=f;}
    if(o.drive){const w=shaper();n.connect(w);n=w;}
    n.connect(g);out(g,o.send||0);osc.start(t);osc.stop(t+dur+0.05);
  }catch(e){}
}
const rr=(a,b)=>a+Math.random()*(b-a);
/* the layers. Each takes (delay, volume, ...its own settings). */
const PR={
  // supersonic crack: a near-instant N-wave snap, the tearing air behind it, and its echo off the hills
  crack(d,v,f){
    noise(0.018,v*1.8,f*1.7,f*0.8,'highpass',0.7,d,{att:0.0005,send:0.55,drive:1});
    tone('sawtooth',f*0.5,f*0.07,0.03,v*0.6,d,{att:0.0004,drive:1});
    noise(0.14,v*0.7,f*0.9,f*0.25,'bandpass',1.2,d+0.004,{att:0.002,send:0.7});
  },
  // the chest-thump of a big charge: a dropping sine, driven a little so it carries on small speakers
  thump(d,v,f0,f1,dur){tone('sine',f0,f1,dur,v,d,{att:0.003,drive:1,send:0.18});noise(dur*0.45,v*0.45,700,90,'lowpass',0.7,d,{brown:1});},
  rumble(d,v,dur,cut){noise(dur,v,cut,cut*0.22,'lowpass',0.6,d,{brown:1,att:0.035,send:0.45});},
  // dirt and stones coming back down
  debris(d,v,n,span){for(let i=0;i<n;i++)noise(rr(0.014,0.045),v*rr(0.35,1),rr(1600,5200),rr(800,2400),'bandpass',3,d+0.12+Math.random()*span,{send:0.3});},
  // a falling bomb's whistle, dropping in pitch as it comes
  whistle(d,v,f0,f1,dur){tone('sine',f0,f1,dur,v,d,{att:dur*0.55,vib:[5.5,0.01],send:0.25});noise(dur,v*0.3,f0*1.1,f1*1.1,'bandpass',9,d,{att:dur*0.6,send:0.2});},
  // energy charge: detuned saws, a filter opening and a fast flutter
  hum(d,v,f,dur){tone('sawtooth',f,f*1.6,dur,v,d,{att:dur*0.85,lp:[260,2800],trem:19,send:0.3});tone('sawtooth',f*1.008,f*1.62,dur,v*0.6,d,{att:dur*0.85,lp:[260,2800]});},
  crackle(d,v,dur){const n=Math.max(4,Math.round(dur*40));for(let i=0;i<n;i++)noise(rr(0.006,0.02),v*rr(0.4,1),rr(3500,8000),rr(2000,4000),'highpass',0.8,d+Math.random()*dur,{att:0.0006,send:0.25});},
  // popping bursts, like kernels or bomblets going off one after another
  pops(d,v,n,span,f){for(let i=0;i<n;i++){const t=d+Math.random()*span;noise(rr(0.008,0.016),v,f*rr(0.7,1.5),f*rr(0.35,0.7),'bandpass',2.2,t,{att:0.0006,send:0.35});tone('sine',rr(140,230),55,0.06,v*0.45,t,{att:0.001});}},
  whoosh(d,v,dur,f0,f1){noise(dur,v,f0,f1,'bandpass',1.3,d,{att:dur*0.55,send:0.2});},
  // struck metal: inharmonic partials ringing down
  clang(d,v,f,dur){[1,2.76,5.4,8.93].forEach((m,i)=>tone('sine',f*m,f*m*0.997,dur*(1-i*0.17),v/(1+i*0.9),d,{att:0.0015,send:0.5}));noise(0.02,v*0.6,f*6,f*3,'bandpass',2,d,{att:0.0005});},
  // rock grinding and splitting
  crunch(d,v,dur){noise(dur,v,1300,260,'lowpass',0.9,d,{drive:1,send:0.3});for(let k=0;k<6;k++)noise(0.035,v*0.55,rr(450,1500),280,'bandpass',4,d+Math.random()*dur*0.75);},
  splash(d,v,dur){noise(dur,v,5200,500,'lowpass',0.7,d,{att:0.01,send:0.35});noise(dur*0.7,v*0.5,1500,650,'bandpass',3,d+0.03,{send:0.3});},
  roar(d,v,dur,f){noise(dur,v,f,f*0.6,'bandpass',0.8,d,{brown:1,att:dur*0.3,trem:9,send:0.3});},
  zap(d,v,f,dur){tone('sawtooth',f,f*0.14,dur,v,d,{att:0.0008,drive:1,send:0.4});noise(dur,v*0.6,7000,2000,'highpass',0.7,d,{send:0.3});},
  sizzle(d,v,dur){noise(dur,v,7600,4200,'highpass',0.7,d,{att:0.02,trem:23,send:0.15});},
  // a fast elastic flick: web strands, bowstrings
  thwip(d,v,f){noise(0.06,v*2.4,f,f*2.3,'bandpass',3,d,{att:0.003,send:0.2});noise(0.045,v*1.2,f*2,f*3.2,'bandpass',5,d+0.018);},
  // sucking in before it goes off
  swell(d,v,dur,f0,f1){noise(dur,v,f0,f1,'lowpass',1.2,d,{att:dur*0.94,send:0.4});},
  // a bowstring or rail release: a taut low twang under the crack
  twang(d,v,f){tone('triangle',f,f*0.92,0.18,v,d,{att:0.001,lp:[2600,500]});}
};
/* play a recipe: a list of [layer, delay, volume, ...settings]; k scales every volume */
function playRec(rec,k){
  if(!AC||muted||!rec)return;
  for(const l of rec){const f=PR[l[0]];if(f)f(l[1],l[2]*k,...l.slice(3));}
}
/* launch recipes, by kind of weapon. The numbers give each weapon its own size, pitch and length. */
const L={
  cannon:(cal,pitch)=>[['crack',0,0.4,2600*pitch/cal],['thump',0,0.62*Math.min(cal,1.5),120/cal,30,0.32*cal],['rumble',0.02,0.28*cal,0.55*cal,520*pitch/cal]],
  sniper:(f,echo)=>[['crack',0,0.95,f],['thump',0,0.3,170,60,0.1],['twang',0,0.14,f/22],['rumble',0.06,0.2,echo,380]],
  mortar:(f,tube)=>[['thump',0,0.55,f,f*0.42,0.24],['whoosh',0.01,0.28,tube,700,2300],['crack',0,0.12,1500]],
  rocket:(dur,f)=>[['crack',0,0.22,1700],['roar',0,0.34,dur,f],['whoosh',0.02,0.34,dur,f*0.7,f*3]],
  toss:(f,dur)=>[['whoosh',0,0.6,dur,f,f*2.2],['thump',0,0.38,150,70,0.09]],
  energy:(f,dur,zf)=>[['hum',0,0.2,f,dur],['zap',dur*0.92,0.3,zf,0.22]],
  seismic:(f,dur)=>[['thump',0,0.78,f,f*0.4,dur],['crunch',0.03,0.38,dur*0.8],['rumble',0.05,0.32,dur*1.8,190]],
  flame:(f,dur)=>[['roar',0,0.44,dur,f],['whoosh',0,0.28,dur*0.7,420,1700],['thump',0,0.26,95,40,0.14]],
  volley:(n,gap,f)=>{const r=[];for(let i=0;i<n;i++)r.push(['thwip',i*gap,0.32,f+i*23],['twang',i*gap,0.07,90+i*4]);r.push(['crack',0,0.2,3200]);return r;},
  web:(n,f)=>{const r=[];for(let i=0;i<n;i++)r.push(['thwip',i*0.055,0.42-i*0.03,f+i*70]);return r;}
};
/* impact recipes */
const I={
  blast:(sz,f)=>[['crack',0,0.32,1800*f/sz],['thump',0,0.78,92*f/sz,26,0.45*sz],['rumble',0.03,0.42*sz,1.15*sz,430*f/sz],['debris',0.1,0.22,Math.round(5*sz),0.9*sz]],
  heavy:(sz,f)=>[['crack',0,0.42,1200*f],['thump',0,0.95,70*f/sz,20,0.75*sz],['thump',0.08,0.5,46*f,22,1.1*sz],['rumble',0.04,0.6,2.1*sz,320*f],['debris',0.2,0.3,Math.round(9*sz),1.6*sz]],
  bomb:(sz,f)=>[['crack',0,0.3,1300*f],['thump',0,0.9,64*f,22,0.9*sz],['rumble',0.03,0.55,1.7*sz,300*f],['debris',0.15,0.25,7,1.2]],
  pops:(n,f,span)=>[['pops',0,0.42,n,span,f],['thump',0,0.3,140,60,0.12]],
  shock:(f,dur)=>[['zap',0,0.38,f,dur],['crackle',0.02,0.34,dur*1.6],['thump',0,0.5,100,40,0.25],['rumble',0.06,0.22,0.8,600]],
  beam:(f,dur)=>[['sizzle',0,0.36,dur],['thump',0,0.55,85*f,30,0.35],['hum',0,0.1,f*90,dur*0.6],['rumble',0.05,0.3,1,500]],
  ice:(f)=>[['clang',0,0.14,f,0.6],['crackle',0,0.3,0.3],['crunch',0.01,0.3,0.25],['thump',0,0.45,120,40,0.2]],
  dirt:(sz,f)=>[['crunch',0,0.45,0.35*sz],['thump',0,0.55,80*f,30,0.35*sz],['rumble',0.04,0.4,1.1*sz,260*f],['debris',0.1,0.3,Math.round(8*sz),1*sz]],
  splash:(sz)=>[['splash',0,0.55,0.6*sz],['thump',0,0.45,110,40,0.25],['debris',0.12,0.14,6,0.8]],
  acid:(dur)=>[['sizzle',0,0.32,dur],['splash',0,0.25,0.3],['crackle',0.1,0.2,dur*0.6]],
  fire:(sz,f)=>[['roar',0,0.5,0.9*sz,f],['thump',0,0.42,100,40,0.22*sz],['crack',0,0.15,1400],['crackle',0.15,0.2,0.8*sz]],
  void:(dur,f)=>[['swell',0,0.5,dur,200*f,2600*f],['thump',dur,0.9,60*f,22,0.7],['rumble',dur,0.4,1.2,300]],
  metal:(f,sz)=>[['clang',0,0.3,f,0.9*sz],['thump',0,0.4,110,45,0.18],['crack',0,0.15,2600]],
  web:(f)=>[['thwip',0,0.4,f],['thump',0,0.45,160,60,0.14],['splash',0,0.2,0.18]]
};
const VOICE={
  pebble:L.cannon(0.8,1),thumper:L.cannon(1.4,0.9),tri:L.cannon(0.6,1.15).concat([['crack',0.07,0.3,2900],['crack',0.14,0.28,2950]]),
  scatter:L.mortar(180,0.4),mole:L.seismic(150,0.3),mud:L.toss(300,0.3),hopper:L.cannon(0.9,1.1),needle:L.sniper(4200,0.9),
  skyfall:L.rocket(0.55,1100),nuke:L.cannon(2,0.7).concat([['rumble',0.1,0.4,1.6,160]]),
  flak:[['crack',0,0.36,3300],['crack',0.04,0.3,3100],['crack',0.08,0.3,3400],['crack',0.12,0.26,3000],['thump',0,0.4,150,60,0.2]],
  twin:L.rocket(0.7,1300).concat([['crack',0.09,0.2,1800]]),comet:L.sniper(5200,0.7),quake:L.seismic(70,0.6),wall:L.seismic(110,0.35),
  frost:L.cannon(0.85,1.3).concat([['clang',0.02,0.05,2600,0.3]]),firework:L.mortar(230,0.55),hydra:L.mortar(160,0.32),meteor:L.rocket(0.6,800),
  bomber:L.rocket(0.45,900).concat([['whistle',0.1,0.06,1800,1400,0.4]]),fountain:L.mortar(140,0.45),swarm:L.rocket(0.8,1700),seeker:L.rocket(0.9,1000),
  boomer:L.toss(500,0.45),phantom:L.energy(70,0.4,600),skipper:L.toss(650,0.22),roller:L.toss(220,0.35).concat([['rumble',0.05,0.2,0.6,300]]),
  sticky:L.toss(380,0.25),grenade:L.toss(450,0.3),napalm:L.flame(520,0.55),acid:L.toss(760,0.26),orbital:L.energy(90,0.5,1900),laser:L.energy(140,0.22,2600),
  tesla:L.energy(55,0.35,1300),hole:L.energy(40,0.7,300),twister:[['roar',0,0.5,1.1,260],['whoosh',0,0.4,1.2,300,1200],['rumble',0.1,0.35,1.4,160]],
  emp:L.energy(110,0.3,900),chain:L.mortar(200,0.35).concat([['crackle',0.05,0.15,0.3]]),jack:L.seismic(130,0.22),
  mjolnir:L.cannon(1.3,0.8).concat([['zap',0.05,0.2,1500,0.2]]),gungnir:L.sniper(3600,1.2),
  horn:[['roar',0,0.25,1.4,180],['hum',0,0.2,73,1.3],['hum',0.04,0.12,110,1.25]],
  fenrir:L.toss(260,0.4).concat([['roar',0.05,0.25,0.6,140]]),serpent:L.seismic(95,0.45),surt:L.flame(680,0.7),
  ragnarok:L.mortar(110,0.6).concat([['rumble',0.1,0.35,1.3,140]]),seed:L.toss(330,0.4),keraunos:L.energy(180,0.18,3400),
  trident:L.toss(900,0.3).concat([['splash',0.05,0.18,0.3]]),aegis:[['clang',0,0.22,520,1.2],['hum',0,0.1,196,0.7]],
  medusa:L.energy(62,0.3,700).concat([['sizzle',0.2,0.15,0.4]]),pandora:L.mortar(120,0.5).concat([['crackle',0.1,0.18,0.4]]),
  greekfire:L.toss(410,0.32).concat([['roar',0.02,0.2,0.4,600]]),helios:L.flame(820,0.8),
  anvil:L.cannon(1.6,0.85).concat([['clang',0.03,0.12,233,0.8]]),ra:L.energy(75,0.45,2200),scarab:L.mortar(200,0.25).concat([['crackle',0.1,0.2,0.5]]),
  khopesh:L.toss(560,0.3).concat([['clang',0,0.08,880,0.3]]),excalibur:L.toss(700,0.35).concat([['clang',0.02,0.16,1320,1]]),
  smashed:L.seismic(52,0.8).concat([['crack',0,0.3,900]]),webshot:L.web(5,800),arccore:L.energy(48,0.55,1100).concat([['roar',0.5,0.2,0.6,900]]),
  volley:L.volley(10,0.03,1300),disc:L.toss(1100,0.28).concat([['clang',0,0.1,780,0.4]]),thunderstrike:L.energy(85,0.3,1600).concat([['crackle',0.1,0.2,0.3]]),
  claws:L.toss(1300,0.18).concat([['clang',0,0.08,1250,0.25],['clang',0.05,0.06,1400,0.2]]),portal:[['swell',0,0.35,0.5,300,3200],['hum',0,0.14,98,0.55]],
  sonic:L.sniper(3000,0.5).concat([['thump',0,0.3,180,70,0.2]])
};
const HIT={
  pebble:I.blast(0.7,1),thumper:I.blast(1.3,0.9),tri:I.blast(0.6,1.2),scatter:I.pops(5,1300,0.4),mole:I.dirt(1,1),mud:I.dirt(0.7,1.3),hopper:I.blast(0.85,1.1),
  needle:I.blast(0.65,1.4),skyfall:I.bomb(0.6,1.2),nuke:I.heavy(2,0.8),flak:I.pops(3,1700,0.12),twin:I.blast(0.9,1.05),comet:I.ice(2600),quake:I.dirt(1.8,0.6),
  wall:I.dirt(0.9,0.8),frost:I.ice(3100),firework:I.pops(8,2200,0.5),hydra:I.pops(4,1000,0.25),meteor:I.bomb(0.9,0.85),bomber:I.bomb(1.2,0.75),
  fountain:I.fire(0.5,700),swarm:I.blast(0.75,1.25),seeker:I.blast(1,1),boomer:I.blast(0.9,0.95),phantom:I.void(0.35,1.3),skipper:I.blast(0.8,1.15),
  roller:I.blast(1,0.95),sticky:I.heavy(1.1,1.1),grenade:I.blast(1.05,1.05),napalm:I.fire(1.1,500),acid:I.acid(0.9),orbital:I.beam(1.2,0.9),
  laser:I.beam(0.8,0.5),tesla:I.shock(1400,0.3),hole:I.void(0.6,0.8),twister:I.dirt(1.2,0.7),emp:I.shock(900,0.5),chain:I.blast(0.75,1),jack:I.dirt(0.6,1.1),
  mjolnir:I.heavy(1.2,1).concat([['zap',0,0.25,1800,0.3]]),gungnir:I.metal(1046,0.8),horn:I.void(0.2,1.6),fenrir:I.blast(0.95,0.9),serpent:I.dirt(1.3,0.75),
  surt:I.fire(0.8,650),ragnarok:I.bomb(0.8,0.95),seed:I.dirt(1.1,0.9),keraunos:I.shock(2200,0.35),trident:I.splash(1),aegis:I.metal(392,1.2),
  medusa:I.acid(0.6),pandora:I.pops(6,900,0.35),greekfire:I.fire(0.6,800),helios:I.fire(0.45,900),anvil:I.heavy(1.3,1.2).concat([['clang',0,0.18,233,1.4]]),
  ra:I.beam(1,0.7),scarab:I.pops(3,1100,0.15),khopesh:I.metal(880,0.6),excalibur:I.metal(1320,1.4),
  smashed:I.heavy(1.6,0.75).concat([['crunch',0.05,0.5,0.8]]),webshot:I.web(600),arccore:I.beam(1.4,1.1),volley:I.metal(1500,0.25),disc:I.metal(780,0.7),
  thunderstrike:I.shock(1100,0.6).concat([['thump',0,0.9,55,22,1]]),claws:I.metal(1250,0.35),portal:I.heavy(1.15,0.95),sonic:I.void(0.12,2)
};
const hitAt={};
const SFX={
  fire(k){playRec(VOICE[k]||VOICE.pebble,1);},
  /* a weapon's own impact; bigger blasts play louder, and a burst of many small ones does not pile up */
  impact(k,r){
    const h=HIT[k];if(!h||!AC||muted)return;
    const n=AC.currentTime;if(hitAt[k]!=null&&n-hitAt[k]<0.07)return;
    hitAt[k]=n;playRec(h,clamp(0.55+(r||30)/110,0.5,1.15));
  },
  hit(k){SFX.impact(k,30);},
  boom(s,style){
    if(style==='pop'||style==='star'){playRec(I.pops(2,1500,0.08),0.8);return;}
    if(style==='pierce'){playRec(I.beam(0.8,0.4),0.8);return;}
    if(style==='ice'){playRec(I.ice(2800),0.8);return;}
    if(style==='acid'){playRec(I.acid(0.8),0.8);return;}
    if(style==='void'){playRec(I.void(0.5,1),0.9);return;}
    if(style==='water'){playRec(I.splash(0.9),0.9);return;}
    if(style==='sonic'){playRec(I.void(0.1,1.8),0.8);return;}
    playRec(style==='nuke'?I.heavy(2,0.8):style==='big'?I.heavy(1.1,1):style==='dirt'?I.dirt(0.9,1):I.blast(0.5+s*0.6,1),0.9);
  },
  dirt(){playRec(I.dirt(0.7,1),0.7);},
  bounce(){PR.thump(0,0.3,150,60,0.08);PR.crunch(0,0.12,0.08);},
  split(){PR.crack(0,0.22,2200);PR.whoosh(0,0.12,0.15,900,2500);},
  burst(){PR.pops(0,0.4,7,0.4,1900);PR.crack(0,0.25,2400);},
  drill(){noise(0.09,0.2,520,240,'bandpass',3,0,{drive:1});},
  flare(){PR.whoosh(0,0.2,0.4,1500,4200);PR.crackle(0.05,0.12,0.3);},
  tick(){noise(0.012,0.05,4200,2500,'bandpass',2,0,{att:0.0005});},
  beep(){tone('sine',2400,2400,0.045,0.05);},
  lock(){[0,0.1,0.2].forEach(d=>tone('sine',1750,1750,0.05,0.05,d));},
  charge(dur){PR.hum(0,0.18,60,dur);PR.crackle(dur*0.3,0.16,dur*0.7);},
  engine(){tone('sawtooth',52,66,0.55,0.16,0,{lp:[240,520]});noise(0.55,0.12,320,200,'lowpass',0.7,0,{brown:1});},
  plane(){tone('sawtooth',95,80,3.2,0.12,0,{lp:[600,500]});tone('sawtooth',143,120,3.2,0.06,0,{lp:[800,600]});noise(3.2,0.12,500,300,'bandpass',1);},
  bombfall(){PR.whistle(0,0.09,rr(1700,2000),rr(700,900),0.9);},
  thud(){PR.thump(0,0.4,90,40,0.15);},
  crack(){PR.crunch(0,0.22,0.15);noise(0.12,0.2,2600,700,'bandpass',1.5);},
  crackle(){noise(0.03,0.06,3200,1500,'bandpass',3);},
  sizzle(){noise(0.25,0.1,6000,3500,'highpass');},
  gust(){noise(0.5,0.18,500,1500,'bandpass',1.6);},
  tornado(){playRec([['roar',0,0.5,3.4,220],['rumble',0,0.5,3.6,140],['whoosh',0.2,0.3,3,300,900]],1);},
  whoosh(k){PR.whoosh(0,0.35*k,0.6,250,1400);},
  slam(){playRec(I.heavy(0.9,1),1);},
  portal(){PR.swell(0,0.3,0.55,260,3000);PR.hum(0,0.12,90,0.9);},
  zap(){PR.zap(0,0.35,1300,0.25);PR.crackle(0,0.25,0.4);},
  beam(){playRec(I.beam(1.3,1),1);},
  emp(){playRec(I.shock(900,0.5),1);},
  quake(){playRec([['rumble',0,0.8,1.4,200],['thump',0,0.8,48,26,1.2],['crunch',0.1,0.35,1]],1);},
  voidIn(){PR.swell(0,0.4,1.6,150,2400);PR.hum(0,0.12,40,1.6);},
  thunder(){noise(1.8,0.5,500,50,'lowpass',0.7,0.25,{brown:1,send:0.5});tone('sine',70,30,1.4,0.5,0.25,{drive:1});noise(0.12,0.35,5000,800,'bandpass',1,0.2);},
  strike(){PR.crack(0,0.8,3600);PR.zap(0,0.4,2400,0.25);noise(1.6,0.6,600,50,'lowpass',0.7,0.05,{brown:1,send:0.5});tone('sine',70,28,1.2,0.6,0.05,{drive:1});},
  block(){PR.clang(0,0.22,520,0.6);noise(0.08,0.25,6000,2000,'highpass');},
  coin(){PR.clang(0,0.08,1480,0.35);},
  medal(){PR.clang(0,0.12,784,0.9);PR.clang(0.12,0.1,1175,0.9);},
  turn(){tone('sine',440,440,0.12,0.06,0,{att:0.01});tone('sine',660,660,0.16,0.05,0.1,{att:0.01});},
  // brass-like swells: a major chord for a win, a falling minor one for a loss
  win(){[262,330,392,523].forEach((f,i)=>tone('sawtooth',f,f,0.9,0.07,i*0.08,{att:0.12,lp:[500,2400],send:0.4}));},
  lose(){[311,247,196].forEach((f,i)=>tone('sawtooth',f,f*0.97,0.9,0.07,i*0.16,{att:0.1,lp:[1200,300],send:0.4}));}
};
/* the rush of air round the leading shell, pitched by its speed */
function whistle(){
  if(!AC||muted){whistleStop();return;}
  let lead=null;for(const p of projs)if(p.delay<=0&&!p.drill&&!p.stuck&&!p.rolling&&!p.burrowing){lead=p;break;}
  try{
    if(!whis){
      const s=AC.createBufferSource();s.buffer=noiseBuf;s.loop=true;
      const f=AC.createBiquadFilter();f.type='bandpass';f.Q.value=3;f.frequency.value=900;
      const g=AC.createGain();g.gain.value=0.0001;s.connect(f);f.connect(g);g.connect(master);s.start();whis={s,f,g};
    }
    const t=AC.currentTime;
    if(lead){
      const sp=Math.hypot(lead.vx,lead.vy);
      whis.f.frequency.setTargetAtTime(clamp(500+sp*3.2,500,3600),t,0.05);
      whis.g.gain.setTargetAtTime(clamp(sp/9000,0.004,0.06)*(lead.vy>0?1.6:1),t,0.08);
    }else whis.g.gain.setTargetAtTime(0.0001,t,0.03);
  }catch(e){}
}
function whistleStop(){
  if(!whis)return;
  try{whis.g.gain.setTargetAtTime(0.0001,AC.currentTime,0.03);whis.s.stop(AC.currentTime+0.25);}catch(e){}
  whis=null;
}

let haptic=true;
const bridge=()=>(typeof window.AndroidBridge!=='undefined'&&window.AndroidBridge)||null;
const canVib=!!bridge()||(typeof navigator!=='undefined'&&typeof navigator.vibrate==='function');
function vib(p){
  if(!haptic||!canVib)return;
  try{
    const b=bridge();
    if(b&&b.vibrate)b.vibrate(Array.isArray(p)?p.join(','):String(p));
    else navigator.vibrate(p);
  }catch(e){}
}
