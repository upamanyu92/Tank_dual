/* ---------- sound (all synthesised) and haptics ---------- */
let AC=null,master=null,muffle=null,noiseBuf=null,muted=false,whis=null,amb=null;
function audio(){
  try{
    if(!AC){
      const C=window.AudioContext||window.webkitAudioContext;if(!C)return;
      AC=new C();
      const comp=AC.createDynamicsCompressor();master=AC.createGain();master.gain.value=0.9;
      muffle=AC.createBiquadFilter();muffle.type='lowpass';muffle.frequency.value=20000;
      master.connect(muffle);muffle.connect(comp);comp.connect(AC.destination);
      const n=Math.floor(AC.sampleRate*2);noiseBuf=AC.createBuffer(1,n,AC.sampleRate);
      const d=noiseBuf.getChannelData(0);for(let i=0;i<n;i++)d[i]=Math.random()*2-1;
      const s=AC.createBufferSource();s.buffer=noiseBuf;s.loop=true;
      const f=AC.createBiquadFilter();f.type='bandpass';f.frequency.value=420;f.Q.value=0.6;
      const g=AC.createGain();g.gain.value=0.0001;s.connect(f);f.connect(g);g.connect(master);s.start();
      amb={g,f};setAmb();
    }
    if(AC.state==='suspended'&&!document.hidden){const p=AC.resume();if(p&&p.catch)p.catch(()=>{});}
  }catch(e){AC=null;}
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
function noise(dur,vol,f0,f1,type,q,delay){
  if(!AC||muted)return;
  try{
    const t=AC.currentTime+(delay||0),s=AC.createBufferSource();s.buffer=noiseBuf;s.loop=true;
    const f=AC.createBiquadFilter();f.type=type||'lowpass';f.Q.value=q||0.7;
    f.frequency.setValueAtTime(f0,t);f.frequency.exponentialRampToValueAtTime(Math.max(30,f1),t+dur);
    const g=AC.createGain();g.gain.setValueAtTime(0.0001,t);g.gain.exponentialRampToValueAtTime(vol,t+0.008);g.gain.exponentialRampToValueAtTime(0.0001,t+dur);
    s.connect(f);f.connect(g);g.connect(master);s.start(t,Math.random()*1.5);s.stop(t+dur+0.05);
  }catch(e){}
}
function tone(type,f0,f1,dur,vol,delay){
  if(!AC||muted)return;
  try{
    const t=AC.currentTime+(delay||0),o=AC.createOscillator(),g=AC.createGain();
    o.type=type;o.frequency.setValueAtTime(f0,t);o.frequency.exponentialRampToValueAtTime(Math.max(20,f1),t+dur);
    g.gain.setValueAtTime(0.0001,t);g.gain.exponentialRampToValueAtTime(vol,t+0.006);g.gain.exponentialRampToValueAtTime(0.0001,t+dur);
    o.connect(g);g.connect(master);o.start(t);o.stop(t+dur+0.05);
  }catch(e){}
}
/* Every weapon has its own launch voice and its own impact accent.
   A voice is a list of layers: ['n',dur,vol,f0,f1,filter,q,delay] is filtered noise,
   [wave,f0,f1,dur,vol,delay] is a tone (s sine, q square, w sawtooth, t triangle). */
const WV={s:'sine',q:'square',w:'sawtooth',t:'triangle'};
const VOICE={
  pebble:[['n',.3,.7,1800,180],['s',170,45,.32,.7],['n',.06,.35,6000,3000,'highpass']],
  thumper:[['n',.45,.8,1100,120],['s',120,34,.5,.85]],
  tri:[['n',.1,.5,3200,600],['q',420,160,.06,.1],['n',.1,.5,3200,600,'lowpass',.7,.07],['q',420,160,.06,.1,.07],['n',.1,.5,3200,600,'lowpass',.7,.14],['q',420,160,.06,.1,.14]],
  scatter:[['n',.28,.65,1700,200],['s',180,50,.3,.6],['q',1100,700,.03,.07,.1],['q',900,600,.03,.07,.16],['q',1300,800,.03,.07,.22]],
  mole:[['n',.3,.7,1500,160],['s',150,40,.35,.7],['n',.3,.2,400,200,'bandpass',3,.05]],
  mud:[['n',.3,.6,600,140],['s',210,80,.25,.35],['s',320,150,.12,.2,.06]],
  hopper:[['n',.2,.5,1500,300],['s',260,620,.14,.3]],
  needle:[['n',.16,.4,7000,2500,'highpass'],['w',2600,500,.18,.1],['s',200,60,.15,.4]],
  skyfall:[['n',.6,.3,2500,5000,'bandpass',1.2],['s',500,1500,.5,.1],['n',.15,.5,1500,300]],
  nuke:[['n',.6,.85,900,90],['s',90,26,.7,.9],['s',45,30,.9,.5,.05]],
  flak:[['n',.07,.4,4200,900],['n',.07,.4,4200,900,'lowpass',.7,.035],['n',.07,.4,4200,900,'lowpass',.7,.07],['n',.07,.4,4200,900,'lowpass',.7,.105],['n',.07,.4,4200,900,'lowpass',.7,.14],['s',150,60,.2,.4]],
  twin:[['n',.6,.35,900,2600,'bandpass',.8],['n',.6,.35,1000,2900,'bandpass',.8,.09],['n',.2,.5,1800,300],['s',140,50,.25,.5]],
  comet:[['n',.2,.4,8000,3000,'highpass'],['s',3200,1600,.3,.07],['s',2400,1200,.3,.07,.04],['s',190,60,.15,.4]],
  quake:[['n',.5,.7,400,70],['s',60,30,.6,.85],['q',80,50,.3,.1,.05]],
  wall:[['n',.25,.6,1200,200],['s',140,50,.25,.6],['q',180,90,.08,.12,.08],['q',150,80,.08,.12,.16]],
  frost:[['n',.2,.4,9000,4000,'highpass'],['s',3100,2900,.25,.07],['s',3900,3700,.25,.06,.05],['s',180,60,.18,.45]],
  firework:[['n',.5,.25,3000,7000,'bandpass',2],['s',700,2400,.6,.12]],
  hydra:[['n',.26,.6,1600,200],['s',170,50,.28,.6],['q',900,500,.07,.08,.08],['q',700,400,.07,.08,.16],['q',500,300,.07,.08,.24]],
  meteor:[['n',.6,.3,2000,4200,'bandpass',1.2],['n',.5,.4,300,90,'lowpass',.7,.05],['s',400,1100,.5,.1]],
  bomber:[['n',.4,.3,2500,5000,'bandpass',1.2],['q',1000,1000,.06,.07,.1],['q',1300,1300,.06,.07,.2],['n',.15,.5,1500,300]],
  fountain:[['n',.26,.6,1500,220],['s',190,60,.26,.55],['n',.4,.18,5000,7000,'bandpass',3,.08]],
  swarm:[['n',.5,.3,900,2400,'bandpass',.8],['w',180,240,.5,.12],['w',271,362,.5,.07],['s',140,50,.2,.45]],
  seeker:[['n',.7,.4,900,2600,'bandpass',.8],['n',.2,.5,1800,300],['s',140,50,.25,.5],['q',1500,1500,.05,.07,.25]],
  boomer:[['n',.22,.3,500,1400,'bandpass',2],['n',.22,.3,500,1400,'bandpass',2,.2],['s',240,420,.4,.12]],
  phantom:[['s',500,120,.6,.25],['s',760,180,.6,.12,.03],['n',.5,.15,1800,400,'bandpass',2]],
  skipper:[['n',.15,.45,1800,400],['s',420,840,.1,.28],['s',840,420,.08,.12,.1]],
  roller:[['n',.2,.5,1300,250],['q',120,70,.12,.15],['n',.5,.3,200,110,'lowpass',.7,.08]],
  sticky:[['n',.18,.5,1400,300],['s',230,460,.12,.3],['q',2000,2000,.03,.08,.14]],
  grenade:[['n',.2,.5,1500,300],['s',200,90,.18,.4],['s',2400,2300,.14,.07,.06]],
  napalm:[['n',.4,.6,500,120],['w',110,70,.35,.2],['n',.3,.2,2000,4000,'bandpass',1,.1]],
  acid:[['n',.25,.5,700,180],['s',320,150,.14,.3],['s',150,320,.14,.2,.12],['n',.3,.15,5000,6500,'highpass',.7,.1]],
  orbital:[['q',1200,1200,.05,.07],['q',1600,1600,.05,.07,.07],['q',2000,2000,.08,.07,.14],['n',.5,.3,2500,5000,'bandpass',1.2,.1],['n',.15,.5,1500,300]],
  laser:[['w',2400,300,.35,.16],['q',1200,150,.35,.08],['n',.3,.3,9000,2000,'highpass']],
  tesla:[['n',.25,.4,5000,1200,'highpass'],['w',900,200,.25,.12],['s',170,50,.2,.5]],
  hole:[['s',80,300,.4,.4],['s',500,120,.6,.25,.1],['n',.5,.15,1800,400,'bandpass',2]],
  twister:[['n',.7,.35,400,1600,'bandpass',1.4],['s',170,50,.2,.4]],
  emp:[['w',300,1400,.3,.12],['n',.25,.4,5000,1200,'highpass'],['s',170,50,.2,.5]],
  chain:[['n',.3,.7,1800,180],['s',170,45,.3,.65],['n',.5,.14,6000,7000,'highpass',.7,.05]],
  jack:[['n',.3,.7,1500,160],['s',150,40,.3,.6],['q',320,200,.06,.14,.1],['q',320,200,.06,.14,.2]],
  mjolnir:[['n',.4,.75,1200,130],['s',110,36,.45,.8],['t',520,500,.6,.14],['t',783,760,.5,.08,.02]],
  gungnir:[['n',.3,.4,5000,1500,'highpass'],['s',900,1400,.3,.12],['s',180,60,.15,.4]],
  horn:[['w',146,150,.6,.2],['w',220,224,.6,.13],['t',293,296,.5,.1,.08],['n',.2,.4,1200,250]],
  fenrir:[['w',90,60,.5,.24],['n',.5,.3,300,150,'bandpass',4],['s',380,620,.5,.1,.12],['n',.2,.5,1500,300]],
  serpent:[['n',.6,.3,4500,6500,'highpass'],['s',200,90,.3,.4],['n',.2,.5,1300,250]],
  surt:[['n',.5,.5,700,2400],['w',80,50,.5,.28],['n',.2,.5,1500,300]],
  ragnarok:[['w',73,73,.9,.24],['w',110,110,.9,.14],['n',.6,.3,2500,5000,'bandpass',1.2],['n',.2,.5,1500,300]],
  seed:[['n',.2,.5,900,200],['t',330,220,.12,.2],['s',660,880,.2,.1,.08],['s',880,1320,.2,.07,.16]],
  keraunos:[['n',.12,.7,9000,1500,'highpass'],['w',3000,200,.2,.2],['n',.9,.5,800,60,'lowpass',.7,.08]],
  trident:[['n',.4,.4,900,2600,'bandpass',.8],['s',300,180,.25,.3],['n',.2,.5,1500,300]],
  aegis:[['t',392,392,.6,.14],['t',494,494,.6,.12,.06],['t',587,587,.7,.12,.12],['n',.5,.12,7000,5000,'highpass']],
  medusa:[['n',.5,.25,6000,3000,'highpass'],['w',466,233,.5,.1],['s',311,155,.5,.12,.05]],
  pandora:[['t',1047,1047,.09,.12],['t',1319,1319,.09,.12,.08],['t',1568,1568,.14,.12,.16],['w',180,120,.3,.1],['n',.2,.5,1400,300]],
  greekfire:[['n',.12,.5,1200,300],['n',.12,.5,1200,300,'lowpass',.7,.08],['n',.12,.5,1200,300,'lowpass',.7,.16],['n',.4,.16,4000,6000,'bandpass',2,.1],['s',160,60,.2,.4]],
  helios:[['s',440,880,.5,.14],['s',660,1320,.5,.09],['n',.5,.25,2000,5000,'bandpass',1],['n',.2,.5,1500,300]],
  anvil:[['q',220,215,.5,.1],['t',1320,1300,.5,.14],['s',2640,2600,.3,.05],['n',.35,.75,1100,130],['s',110,36,.4,.8]],
  ra:[['s',1200,1800,.4,.1],['s',900,1350,.4,.08,.05],['n',.3,.25,7000,4000,'highpass'],['n',.2,.5,1500,300]],
  scarab:[['q',2400,2200,.03,.07],['q',2800,2500,.03,.07,.05],['q',2500,2300,.03,.07,.1],['q',3000,2600,.03,.07,.15],['q',2600,2400,.03,.07,.2],['n',.2,.5,1500,300]],
  khopesh:[['n',.15,.35,800,2000,'bandpass',3],['n',.15,.35,800,2000,'bandpass',3,.14],['n',.15,.35,800,2000,'bandpass',3,.28],['s',170,60,.15,.4]],
  excalibur:[['t',1760,1740,.7,.13],['t',2637,2600,.7,.07],['n',.15,.3,8000,4000,'highpass'],['s',170,55,.2,.45]]
};
/* impact accent laid over the blast: [wave,f0,f1,dur] */
const HIT={
  pebble:['s',220,90,.18],thumper:['s',70,30,.6],tri:['q',520,260,.07],scatter:['q',700,350,.06],mole:['w',90,45,.35],mud:['s',150,60,.25],
  hopper:['s',300,600,.12],needle:['w',2800,900,.1],skyfall:['w',400,100,.25],nuke:['s',36,18,1.6],flak:['q',900,500,.04],twin:['w',240,80,.2],
  comet:['s',2600,1300,.25],quake:['s',52,28,.9],wall:['q',160,80,.2],frost:['t',3400,2200,.3],firework:['t',1800,900,.2],hydra:['q',620,210,.1],
  meteor:['w',130,50,.4],bomber:['s',100,40,.3],fountain:['t',760,380,.1],swarm:['w',340,170,.12],seeker:['q',1500,300,.12],boomer:['t',440,220,.15],
  phantom:['s',520,65,.6],skipper:['s',840,420,.08],roller:['q',110,55,.3],sticky:['q',2000,1000,.1],grenade:['s',180,60,.3],napalm:['w',160,60,.5],
  acid:['s',380,95,.35],orbital:['w',1900,95,.5],laser:['w',2400,600,.15],tesla:['w',1100,180,.2],hole:['s',45,180,.5],twister:['t',260,520,.4],
  emp:['w',1400,70,.5],chain:['q',260,130,.12],jack:['q',330,165,.09],
  mjolnir:['t',196,98,.6],gungnir:['t',1568,784,.2],horn:['w',147,110,.7],fenrir:['w',95,55,.45],serpent:['s',240,60,.5],surt:['w',85,40,.6],
  ragnarok:['s',62,31,1.1],seed:['t',660,990,.35],keraunos:['w',3200,160,.3],trident:['s',420,140,.3],aegis:['t',784,1175,.5],medusa:['w',466,117,.5],
  pandora:['t',1319,330,.3],greekfire:['w',200,90,.35],helios:['t',880,440,.3],anvil:['q',233,220,.6],ra:['t',1245,622,.4],scarab:['q',2600,1300,.05],
  khopesh:['t',1100,550,.12],excalibur:['t',1760,1175,.7]
};
const hitAt={};
function playVoice(L){
  for(const l of L){
    if(l[0]==='n')noise(l[1],l[2],l[3],l[4],l[5]||'lowpass',l[6]||0.7,l[7]||0);
    else tone(WV[l[0]],l[1],l[2],l[3],l[4],l[5]||0);
  }
}
const SFX={
  fire(k){playVoice(VOICE[k]||VOICE.pebble);},
  hit(k){
    const h=HIT[k];if(!h||!AC||muted)return;
    const n=AC.currentTime;if(hitAt[k]!=null&&n-hitAt[k]<0.09)return;
    hitAt[k]=n;tone(WV[h[0]],h[1],h[2],h[3],0.16);
  },
  boom(s,style){
    if(style==='pop'||style==='star'){noise(0.25,0.55,3500,300);tone('sine',160,50,0.2,0.5);noise(0.05,0.4,6000,2000,'highpass');return;}
    if(style==='pierce'){noise(0.2,0.5,8000,1500,'highpass');tone('sawtooth',1900,140,0.28,0.18);tone('sine',140,40,0.3,0.6);noise(0.3,0.4,2500,200);return;}
    if(style==='ice'){noise(0.3,0.5,9000,2500,'highpass');[2400,3100,3900].forEach((f,i)=>tone('sine',f,f*0.7,0.25,0.07,i*0.03));tone('sine',130,40,0.3,0.6);noise(0.3,0.4,2000,200);return;}
    if(style==='acid'){noise(0.9,0.3,5000,2500,'highpass');noise(0.4,0.4,700,150);tone('sine',300,90,0.3,0.2);return;}
    if(style==='water'){noise(0.5,0.5,1800,300,'bandpass',0.8);noise(0.35,0.35,5000,1500,'highpass');tone('sine',180,60,0.3,0.45);return;}
    if(style==='void'){tone('sine',60,220,0.12,0.6);tone('sine',240,30,0.8,0.8,0.1);noise(0.7,0.5,3000,80,'lowpass',0.7,0.1);return;}
    noise(0.5+s*0.9,0.5+s*0.4,2400-s*900,60);tone('sine',110-s*30,28,0.5+s*0.6,0.85);
    noise(0.12,0.5,5000,800,'bandpass',1);
    for(let i=0;i<3;i++)noise(0.05,0.1,3000,1400,'bandpass',2,rand(0.25,0.7));
    if(style==='big'||style==='nuke'){tone('sine',55,24,1.4,0.7,0.05);noise(1.6,0.3,300,50,'lowpass',0.7,0.1);}
    if(style==='nuke'){tone('sine',40,20,2.6,0.8,0.1);noise(3,0.35,220,40,'lowpass',0.7,0.2);noise(0.5,0.6,6000,400,'lowpass',0.7);}
    if(style==='dirt')noise(0.8,0.4,500,90,'lowpass',0.7,0.05);
  },
  dirt(){noise(0.55,0.55,700,90);tone('sine',90,40,0.3,0.4);noise(0.2,0.3,1200,300,'bandpass',1.5,0.05);},
  bounce(){tone('sine',240,520,0.11,0.3);noise(0.05,0.2,2500,900,'bandpass',2);},
  split(){tone('square',900,300,0.12,0.1);noise(0.1,0.25,4000,1500,'highpass');},
  burst(){noise(0.3,0.5,5000,600);for(let i=0;i<6;i++)noise(0.04,0.12,6000,3000,'bandpass',3,rand(0.1,0.6));tone('sine',220,70,0.2,0.4);},
  drill(){noise(0.09,0.22,520,240,'bandpass',3);},
  flare(){tone('sine',1200,500,0.3,0.15);noise(0.4,0.2,3000,6000,'bandpass',1.5);},
  tick(){tone('square',1400,1100,0.03,0.04);},
  beep(){tone('square',1900,1900,0.05,0.07);},
  lock(){tone('square',1200,1200,0.06,0.07);tone('square',1600,1600,0.06,0.07,0.1);tone('square',2000,2000,0.1,0.07,0.2);},
  engine(){tone('sawtooth',58,72,0.55,0.2);noise(0.55,0.12,320,200);},
  plane(){tone('sawtooth',95,80,3.2,0.14);tone('sawtooth',143,120,3.2,0.07);noise(3.2,0.12,500,300,'bandpass',1);},
  thud(){tone('sine',90,40,0.15,0.4);noise(0.1,0.2,500,120);},
  crack(){noise(0.12,0.3,2600,700,'bandpass',1.5);tone('square',300,90,0.08,0.08);},
  crackle(){noise(0.03,0.06,3200,1500,'bandpass',3);},
  sizzle(){noise(0.25,0.1,6000,3500,'highpass');},
  gust(){noise(0.5,0.18,500,1500,'bandpass',1.6);},
  zap(){for(let i=0;i<4;i++){noise(0.08,0.4,7000,2000,'highpass',0.7,i*0.09);tone('sawtooth',rand(700,1500),rand(100,300),0.1,0.12,i*0.09);}},
  beam(){tone('sawtooth',90,40,0.9,0.5);tone('sine',1800,200,0.6,0.2);noise(0.9,0.6,6000,200);tone('sine',60,28,1,0.8);},
  emp(){tone('sawtooth',1400,60,0.7,0.2);tone('sine',90,40,0.5,0.6);noise(0.4,0.3,8000,1000,'highpass');},
  quake(){tone('sine',48,26,1.3,0.9);noise(1.3,0.6,260,60);for(let i=0;i<6;i++)noise(0.08,0.2,900,300,'bandpass',2,rand(0.1,1.1));},
  voidIn(){tone('sine',260,50,1.7,0.35);tone('sine',390,70,1.7,0.18);noise(1.7,0.2,300,2400,'bandpass',2);},
  strike(){noise(0.1,0.8,9000,1200,'highpass');tone('sawtooth',2400,120,0.25,0.25);noise(1.6,0.6,600,50,'lowpass',0.7,0.05);tone('sine',70,28,1.2,0.6,0.05);},
  thunder(){noise(1.8,0.5,500,50,'lowpass',0.7,0.25);tone('sine',70,30,1.4,0.5,0.25);noise(0.12,0.35,5000,800,'bandpass',1,0.2);},
  block(){tone('triangle',880,660,0.25,0.14);tone('triangle',1320,990,0.25,0.08);noise(0.08,0.3,6000,2000,'highpass');},
  coin(){tone('triangle',1319,1319,0.08,0.12);tone('triangle',1760,1760,0.22,0.12,0.08);},
  medal(){[784,988,1175,1568].forEach((f,i)=>tone('triangle',f,f,0.2,0.14,i*0.09));},
  turn(){tone('sine',660,660,0.09,0.1);tone('sine',880,880,0.14,0.1,0.09);},
  win(){[523,659,784,1047].forEach((f,i)=>tone('triangle',f,f,0.24,0.2,i*0.13));},
  lose(){[392,330,262].forEach((f,i)=>tone('triangle',f,f,0.3,0.2,i*0.18));}
};
function whistle(){
  if(!AC||muted){whistleStop();return;}
  let lead=null;for(const p of projs)if(p.delay<=0&&!p.drill&&!p.stuck&&!p.rolling&&!p.burrowing){lead=p;break;}
  try{
    if(!whis){
      const o=AC.createOscillator(),g=AC.createGain();o.type='sine';o.frequency.value=900;g.gain.value=0.0001;
      o.connect(g);g.connect(master);o.start();whis={o,g};
    }
    const t=AC.currentTime;
    if(lead){
      whis.o.frequency.setTargetAtTime(clamp(1150-lead.vy*1.7,320,1800),t,0.05);
      whis.g.gain.setTargetAtTime(lead.vy>0?0.05:0.014,t,0.08);
    }else whis.g.gain.setTargetAtTime(0.0001,t,0.03);
  }catch(e){}
}
function whistleStop(){
  if(!whis)return;
  try{whis.g.gain.setTargetAtTime(0.0001,AC.currentTime,0.03);whis.o.stop(AC.currentTime+0.25);}catch(e){}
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
