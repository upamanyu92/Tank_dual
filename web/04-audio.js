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
  const on=!muted&&state!=='menu'&&!paused,rain=scene.weather==='rain';
  let v=0.0001,f=380+Math.abs(wind)*7;
  if(on&&scene.windMax>0)v=0.012+Math.abs(wind)/50*0.07;
  if(on&&rain){v+=0.045;f=2600;}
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
const SFX={
  fire(k){
    switch(k){
      case 'thumper':case 'nuke':case 'quake':noise(0.45,0.8,1100,120);tone('sine',120,34,0.5,0.85);break;
      case 'tri':for(let i=0;i<3;i++){noise(0.1,0.5,3200,600,'lowpass',0.7,i*0.07);tone('square',420,160,0.06,0.1,i*0.07);}break;
      case 'flak':for(let i=0;i<5;i++)noise(0.07,0.4,4200,900,'lowpass',0.7,i*0.035);tone('sine',150,60,0.2,0.4);break;
      case 'needle':case 'comet':noise(0.16,0.4,7000,2500,'highpass');tone('sawtooth',2600,500,0.18,0.1);tone('sine',200,60,0.15,0.4);break;
      case 'mud':case 'acid':case 'napalm':noise(0.3,0.6,600,140);tone('sine',210,80,0.25,0.35);tone('sine',320,150,0.12,0.2,0.06);break;
      case 'hopper':case 'skipper':case 'grenade':case 'roller':case 'sticky':noise(0.2,0.5,1500,300);tone('sine',260,620,0.14,0.3);break;
      case 'skyfall':case 'meteor':case 'bomber':case 'orbital':noise(0.6,0.3,2500,5000,'bandpass',1.2);tone('sine',500,1500,0.5,0.1);noise(0.15,0.5,1500,300);break;
      case 'firework':noise(0.5,0.25,3000,7000,'bandpass',2);tone('sine',700,2400,0.6,0.12);break;
      case 'twin':case 'seeker':case 'swarm':noise(0.7,0.4,900,2600,'bandpass',0.8);noise(0.2,0.5,1800,300);tone('sine',140,50,0.25,0.5);break;
      case 'mole':case 'jack':noise(0.3,0.7,1500,160);tone('sine',150,40,0.35,0.7);noise(0.3,0.2,400,200,'bandpass',3,0.05);break;
      case 'boomer':noise(0.5,0.3,500,1400,'bandpass',2);tone('sine',240,420,0.4,0.12);break;
      case 'phantom':case 'hole':tone('sine',500,120,0.6,0.25);tone('sine',760,180,0.6,0.12,0.03);noise(0.5,0.15,1800,400,'bandpass',2);break;
      case 'tesla':case 'emp':noise(0.25,0.4,5000,1200,'highpass');tone('sawtooth',900,200,0.25,0.12);tone('sine',170,50,0.2,0.5);break;
      case 'twister':noise(0.7,0.35,400,1600,'bandpass',1.4);tone('sine',170,50,0.2,0.4);break;
      default:noise(0.3,0.7,1800,180);tone('sine',170,45,0.32,0.7);noise(0.06,0.35,6000,3000,'highpass');
    }
  },
  boom(s,style){
    if(style==='pop'||style==='star'){noise(0.25,0.55,3500,300);tone('sine',160,50,0.2,0.5);noise(0.05,0.4,6000,2000,'highpass');return;}
    if(style==='pierce'){noise(0.2,0.5,8000,1500,'highpass');tone('sawtooth',1900,140,0.28,0.18);tone('sine',140,40,0.3,0.6);noise(0.3,0.4,2500,200);return;}
    if(style==='ice'){noise(0.3,0.5,9000,2500,'highpass');[2400,3100,3900].forEach((f,i)=>tone('sine',f,f*0.7,0.25,0.07,i*0.03));tone('sine',130,40,0.3,0.6);noise(0.3,0.4,2000,200);return;}
    if(style==='acid'){noise(0.9,0.3,5000,2500,'highpass');noise(0.4,0.4,700,150);tone('sine',300,90,0.3,0.2);return;}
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
  laser(){tone('sawtooth',2400,300,0.35,0.16);tone('square',1200,150,0.35,0.08);noise(0.3,0.3,9000,2000,'highpass');},
  zap(){for(let i=0;i<4;i++){noise(0.08,0.4,7000,2000,'highpass',0.7,i*0.09);tone('sawtooth',rand(700,1500),rand(100,300),0.1,0.12,i*0.09);}},
  beam(){tone('sawtooth',90,40,0.9,0.5);tone('sine',1800,200,0.6,0.2);noise(0.9,0.6,6000,200);tone('sine',60,28,1,0.8);},
  emp(){tone('sawtooth',1400,60,0.7,0.2);tone('sine',90,40,0.5,0.6);noise(0.4,0.3,8000,1000,'highpass');},
  quake(){tone('sine',48,26,1.3,0.9);noise(1.3,0.6,260,60);for(let i=0;i<6;i++)noise(0.08,0.2,900,300,'bandpass',2,rand(0.1,1.1));},
  voidIn(){tone('sine',260,50,1.7,0.35);tone('sine',390,70,1.7,0.18);noise(1.7,0.2,300,2400,'bandpass',2);},
  thunder(){noise(1.8,0.5,500,50,'lowpass',0.7,0.25);tone('sine',70,30,1.4,0.5,0.25);noise(0.12,0.35,5000,800,'bandpass',1,0.2);},
  turn(){tone('sine',660,660,0.09,0.1);tone('sine',880,880,0.14,0.1,0.09);},
  win(){[523,659,784,1047].forEach((f,i)=>tone('triangle',f,f,0.24,0.2,i*0.13));},
  lose(){[392,330,262].forEach((f,i)=>tone('triangle',f,f,0.3,0.2,i*0.18));}
};
function whistle(){
  if(!AC||muted){whistleStop();return;}
  let lead=null;for(const p of projs)if(p.delay<=0&&!p.drill&&!p.stuck&&!p.rolling){lead=p;break;}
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
