/* ---------- particles and effects ---------- */
const SPK=[['#ffe9a8','#ff8a3c'],['#ffd7dc','#ff3b5c'],['#e6f7ff','#48b4ff'],['#e9ffd0','#6ee04a'],['#f3dcff','#b060ff'],['#ffffff','#ffe08a']];
function P(o){
  if(parts.length>=(dprCap<=1?320:600))return;
  parts.push(Object.assign({t:0,vx:0,vy:0,grav:0,drag:0,size:4,grow:0,a:1,life:1,windy:0,c:0},o));
}
function fxSparks(x,y,n,sp,c){
  for(let i=0;i<n;i++){const a=rand(0,TAU),s=rand(sp*0.3,sp);P({type:'spark',x,y,vx:Math.cos(a)*s,vy:Math.sin(a)*s-sp*0.25,grav:G,life:rand(0.35,0.9),c:c||0});}
}
function fxDust(x,y,n,size){
  for(let i=0;i<n;i++)P({type:'puff',sp:'dust',x:x+rand(-size,size)*0.5,y:y+rand(-3,3),vx:rand(-30,30),vy:rand(-35,-5),drag:2,grav:-6,size:size*rand(0.6,1),grow:size*1.4,a:0.55,life:rand(0.6,1.3),windy:1});
}
function fxDebris(x,y,n,sp,dirt,fountain,cols){
  cols=cols||(dirt?[scene.bareTop,scene.top,scene.soil[1]]:[scene.soil[1],scene.bareTop,scene.soil[2],scene.grass[0]]);
  for(let i=0;i<n;i++){
    const a=fountain?rand(-2.05,-1.1):rand(-2.9,-0.25),s=rand(sp*0.3,sp);
    P({type:'debris',x:x+rand(-6,6),y:y-2,vx:Math.cos(a)*s,vy:Math.sin(a)*s,grav:G*1.3,size:rand(2,4.8),col:cols[i%cols.length],life:rand(1,2.4)});
  }
}
function fxExplosion(x,y,r,style,tn){
  if(style==='none')return;
  booms.push({x,y,r,t:0,style,tint:tn});
  scareFauna();
  if(style==='flare')return;
  if(style==='mud'){
    fxDust(x,y,10,r*0.6);fxDebris(x,y,Math.round(r/2),230,true);
    for(let i=0;i<8;i++){const a=rand(-2.8,-0.35),s=rand(60,200);P({type:'debris',x,y:y-3,vx:Math.cos(a)*s,vy:Math.sin(a)*s,grav:G*1.2,size:rand(4.5,7.5),col:scene.bareTop,life:rand(1,2),blob:1});}
    shake=Math.max(shake,r/12);return;
  }
  if(style==='emp'){fxSparks(x,y,26,460,2);shake=Math.max(shake,5);return;}
  if(style==='star'){
    fxSparks(x,y,8,190,5);
    for(let i=0;i<5;i++){const a=rand(0,TAU);P({type:'fire',img:tint(tn||STAR[0]),x,y,vx:Math.cos(a)*rand(20,90),vy:Math.sin(a)*rand(20,90),drag:2,size:r*rand(0.8,1.3),life:rand(0.3,0.6)});}
    shake=Math.max(shake,1.5);return;
  }
  const cold=style==='ice',acid=style==='acid',vd=style==='void',blue=style==='pierce',pop=style==='pop',nuke=style==='nuke',big=style==='big'||nuke,dirtB=style==='dirt';
  const fsp=cold||blue?'blue':acid?'green':vd?'purple':'fire',sc=cold||blue?2:acid?3:vd?4:0,plain=!cold&&!acid&&!vd;
  if(!cold&&!acid){
    scorch.push({x,y,r:r*1.2});if(scorch.length>40)scorch.shift();terrDirty=true;
    hots.push({x,r:r*1.05,t:0,life:big?4.2:2.6});if(hots.length>14)hots.shift();
  }
  const nF=Math.min(34,Math.round(r/(pop?5:3.2)));
  for(let i=0;i<nF;i++){
    const a=rand(0,TAU),d=rand(0,r*0.45),s=rand(15,90);
    P({type:'fire',sp:fsp,x:x+Math.cos(a)*d,y:y+Math.sin(a)*d,vx:Math.cos(a)*s,vy:Math.sin(a)*s-30,drag:2.5,grav:-40,size:Math.min(r,70)*rand(0.6,1.1),life:rand(0.3,0.75)});
  }
  const nS=Math.min(16,Math.round(r/(pop||blue?9:5)));
  for(let i=0;i<nS;i++)
    P({type:'puff',sp:cold?'steam':'smoke',img:acid?tint('120,255,90'):vd?tint('150,90,230'):null,x:x+rand(-r,r)*0.4,y:y+rand(-r,r)*0.3,vx:rand(-25,25),vy:rand(-60,-20),drag:1.2,grav:-14,
      size:Math.min(r,60)*rand(0.5,0.8),grow:Math.min(r,60)*0.9,a:cold?0.4:0.6,life:rand(1.3,2.6),windy:1});
  fxSparks(x,y,Math.min(40,Math.round(r/(pop||blue||cold?1.1:2.5))),170+Math.min(r,60)*4+(blue?160:0),sc);
  fxDebris(x,y,Math.min(46,Math.round(r/(dirtB?1:3))),(dirtB?230:140)+Math.min(r,60)*3.5,dirtB,dirtB,cold?['#dff6ff','#a9e0ff','#ffffff']:acid?['#6ee04a','#a8ff7a','#3a8a2a']:null);
  if(dirtB)fxDust(x,y,8,r*0.7);
  if(plain){
    const gyx=gy(x);
    for(let i=0;i<(pop?3:7);i++){
      const side=i%2?1:-1;
      P({type:'puff',sp:'dust',x:x+side*rand(0,r*0.5),y:gyx-2,vx:side*rand(60,170),vy:rand(-12,2),drag:3,size:Math.min(r,60)*0.3,grow:Math.min(r,60)*0.9,a:0.4,life:rand(0.7,1.2)});
    }
  }
  if(big){
    const rr=Math.min(r,70);
    for(let i=0;i<10;i++)P({type:'fire',sp:'fire',x:x+rand(-8,8),y:y-rand(0,r*0.6),vx:rand(-14,14),vy:rand(-150,-70)*(nuke?1.5:1),drag:1.6,size:rr*rand(0.7,1.1),life:rand(0.5,1)*(nuke?1.6:1)});
    for(let i=0;i<8;i++)P({type:'puff',sp:'smoke',x:x+rand(-10,10),y:y-rand(0,r*0.5),vx:rand(-12,12),vy:rand(-95,-50)*(nuke?1.5:1),drag:0.9,grav:-10,size:rr*0.6,grow:rr*1.3,a:0.65,life:rand(2,3.4),windy:1});
    for(let i=0;i<4;i++)fires.push({x:x+rand(-r,r)*0.85,t:0,life:rand(2.5,5),s:rand(0.8,1.3)});
    flash=Math.max(flash,0.2);
  }
  if(nuke){
    for(let i=0;i<14;i++){
      const side=i%2?1:-1;
      P({type:'puff',sp:'smoke',x:x+side*rand(0,30),y:y-r*rand(1.2,1.6),vx:side*rand(30,120),vy:rand(-40,-10),drag:1.1,grav:-6,size:46,grow:60,a:0.7,life:rand(2.6,4),windy:1});
      P({type:'fire',sp:'fire',x:x+side*rand(0,26),y:y-r*rand(1.1,1.5),vx:side*rand(20,90),vy:rand(-50,-10),drag:1.4,size:rand(50,80),life:rand(0.8,1.6)});
    }
    for(let i=0;i<3;i++)fires.push({x:x+rand(-r,r),t:0,life:rand(3,5),s:rand(1,1.5)});
  }else if(!big&&r>=28&&!pop&&!blue&&plain&&Math.random()<0.8)fires.push({x:x+rand(-r,r)*0.5,t:0,life:rand(1.5,3.2),s:rand(0.6,1)});
  if(fires.length>14)fires.splice(0,fires.length-14);
  shake=Math.max(shake,nuke?16:r/(big?4:5.5));
  if(r>=45)flash=Math.max(flash,nuke?0.45:0.16);
}
function killTree(tr){
  tr.alive=false;
  const by=gy(tr.x),m=FLORA[tr.kind],hard=m.s||tr.kind==='crystal'||tr.kind==='cactus';
  const cols=tr.kind==='crystal'||tr.kind==='mushroom'||tr.kind==='coral'||tr.kind==='bulb'?[scene.leaf[tr.ci],'#ffffff']:hard?['#8a8a92','#5a5a62']:scene.leaf;
  if(!tr.char)for(let i=0;i<12;i++)P({type:'debris',x:tr.x+rand(-8,8),y:by-tr.h*rand(0.4,0.9),vx:rand(-90,90),vy:rand(-150,-20),grav:G*(hard?1:0.35),drag:hard?0:1.4,size:rand(2,3.6),col:cols[i%cols.length],life:rand(1.4,2.6),windy:hard?0:1});
  if(!hard)for(let i=0;i<5;i++)P({type:'debris',x:tr.x,y:by-tr.h*rand(0.1,0.5),vx:rand(-120,120),vy:rand(-200,-60),grav:G,size:rand(2,4),col:scene.trunk,life:rand(1,2)});
  SFX.crack();
}
function burnTrees(x,y,R){
  for(const tr of trees){
    if(tr.alive&&!tr.char&&!tr.fixed&&FLORA[tr.kind].b&&Math.abs(tr.x-x)<R&&Math.abs(gy(tr.x)-tr.h*0.5-y)<R+tr.h*0.5)tr.burn=Math.max(tr.burn,rand(2.5,4.5));
  }
}

/* ---------- damage ---------- */
function award(t,dmg,owner,fromX){
  t.hit=0.4;t.dmg+=dmg;t.rockV+=(t.x>=fromX?1:-1)*0.6;
  const yy=t.y-46-rand(0,12);
  if(t!==owner){owner.score+=dmg;floats.push({x:t.x,y:yy,txt:'+'+dmg,col:owner.col,t:0});}
  else{const o=enemyOf(owner),pts=Math.ceil(dmg/2);o.score+=pts;floats.push({x:t.x,y:yy,txt:'+'+pts,col:o.col,t:0});}
  updateHud();
}
function hurt(x,y,reach,d,owner){
  let human=false;
  for(const t of tanks){
    const dist=Math.hypot(x-t.x,y-(t.y-12));
    if(dist<reach){award(t,clamp(Math.round(d*(1-dist/reach)*1.15),1,d),owner,x);if(!t.ai)human=true;}
  }
  return human;
}
/* w only needs r, d and boom here, so one-off blasts can pass a plain object */
function explode(x,y,w,owner){
  const b=w.boom;
  if(w.dirt)addDirt(x,y,w.r);else if(b!=='none')carve(x,y,w.r);
  fxExplosion(x,y,w.r,b,w.tint);
  if(b==='mud')SFX.dirt();else if(b!=='none')SFX.boom(clamp(w.r/56,0.3,1),b);
  if(b==='fire'||b==='big'||b==='nuke'||b==='dirt'||b==='pop')burnTrees(x,y,w.r*1.7);
  const human=hurt(x,y,w.r+17,w.d,owner);
  vib(human?[70,40,160]:Math.round(25+Math.min(w.r,90)*1.5));
}

/* ---------- lasting effects: each has u(dt) -> still alive, and optional d() / g() draws ---------- */
function mkPool(x,kind,owner){
  const fire=kind==='fire',blobs=[];
  x=clamp(x,2,W-2);
  if(fire)for(let i=0;i<9;i++)blobs.push({x:clamp(x+rand(-10,10),2,W-2),v:(i-4)*rand(14,26)});
  else blobs.push({x,v:0});
  let t=0,tick=0;const life=fire?3.2:2.4;
  return {
    u(dt){
      t+=dt;tick+=dt;
      for(const b of blobs){
        if(fire){
          const s=(gy(b.x+3)-gy(b.x-3))/6;b.v+=clamp(s,-2,2)*GV*0.5*dt;b.v*=1-Math.min(1,1.6*dt);b.x=clamp(b.x+b.v*dt,2,W-2);
          if(Math.random()<0.55)P({type:'fire',sp:'fire',x:b.x+rand(-3,3),y:gy(b.x)-2,vx:rand(-6,6)+wind*0.1,vy:rand(-60,-25),size:rand(9,16),life:rand(0.22,0.45)});
          if(Math.random()<0.05)P({type:'puff',sp:'smoke',x:b.x,y:gy(b.x)-12,vx:rand(-6,6),vy:rand(-45,-20),grav:-8,size:6,grow:20,a:0.4,life:rand(0.9,1.6),windy:1});
        }else{
          if(Math.random()<dt*8)carve(b.x+rand(-7,7),gy(b.x)+3,9);
          if(Math.random()<0.5)P({type:'ring',x:b.x+rand(-12,12),y:gy(b.x)-rand(0,6),size:1,grow:11,a:0.85,life:0.35,rot:0,col:'#a8ff7a',round:1});
          if(Math.random()<0.3)P({type:'puff',img:tint('120,255,90'),x:b.x+rand(-8,8),y:gy(b.x)-4,vy:rand(-30,-12),size:5,grow:14,a:0.35,life:rand(0.5,0.9)});
        }
      }
      if(tick>0.3){
        tick=0;
        for(const tk of tanks)if(blobs.some(b=>Math.abs(b.x-tk.x)<(fire?18:23)&&Math.abs(gy(b.x)-tk.y)<32)){award(tk,3,owner,x);if(!tk.ai)vib(15);}
        if(fire){for(const b of blobs)burnTrees(b.x,gy(b.x),16);SFX.crackle();}else SFX.sizzle();
      }
      return t<life;
    },
    g(){
      for(const b of blobs){
        const s=fire?34:32;ctx.globalAlpha=0.5*(1-t/life)+0.15;
        ctx.drawImage(fire?SP.glow:SP.green,b.x-s/2,gy(b.x)-s*0.6,s,s);
      }
    }
  };
}
function mkVortex(x,y,w,owner){
  let t=0;const life=1.7;
  x=clamp(x,0,W);
  return {
    u(dt){
      t+=dt;
      for(const p of parts){const dx=x-p.x,dy=y-p.y,d=Math.hypot(dx,dy)+1;if(d<230){const f=9000/(d+30)*dt;p.vx+=dx/d*f;p.vy+=dy/d*f;}}
      if(Math.random()<0.85){const a=rand(0,TAU),d=rand(40,110);P({type:'spark',x:x+Math.cos(a)*d,y:y+Math.sin(a)*d,vx:-Math.sin(a)*120,vy:Math.cos(a)*120,life:0.5,c:4});}
      for(const tk of tanks){const dx=x-tk.x;if(Math.abs(dx)<190&&Math.abs(dx)>8)tk.tx=clamp(tk.tx+Math.sign(dx)*30*dt,24,W-24);}
      shake=Math.max(shake,2+t*2);
      if(t>=life){
        carve(x,y,w.r);fxExplosion(x,y,w.r,'void');SFX.boom(1,'void');
        const human=hurt(x,y,w.r+17,w.d,owner);vib(human?[70,40,160]:90);
        return false;
      }
      return true;
    },
    d(){
      const r=6+10*Math.min(1,t/0.4);
      ctx.fillStyle='#04010a';ctx.beginPath();ctx.arc(x,y,r,0,TAU);ctx.fill();
    },
    g(){
      const r=6+10*Math.min(1,t/0.4),s=r*5;
      ctx.globalAlpha=0.8;ctx.drawImage(SP.purple,x-s/2,y-s/2,s,s);
      ctx.strokeStyle='#d9a8ff';ctx.lineWidth=1.6;
      for(let i=0;i<3;i++){ctx.globalAlpha=0.7-i*0.18;ctx.beginPath();ctx.ellipse(x,y,r*(1.5+i*0.7),r*(0.5+i*0.24),clock*(3-i*0.7)+i,0,TAU);ctx.stroke();}
      ctx.globalAlpha=1;
    }
  };
}
function mkTwister(x,dir,w,owner){
  let t=0,moved=0;const done=[],life=2.6;
  SFX.gust();
  return {
    u(dt){
      t+=dt;const v=(dir*70+wind*0.9)*dt;x+=v;moved+=Math.abs(v);
      if(x<4||x>W-4)return false;
      const y=gy(x);
      if(moved>12){moved=0;carve(x,y+2,7);fxDebris(x,y,2,220,true,true);}
      if(Math.random()<0.7)P({type:'puff',sp:'dust',x:x+rand(-10,10),y:y-rand(0,50),vx:rand(-60,60),vy:rand(-80,-20),size:6,grow:16,a:0.4,life:rand(0.4,0.8)});
      for(const tk of tanks){
        if(done.indexOf(tk)<0&&Math.abs(tk.x-x)<18&&Math.abs(tk.y-y)<40){
          done.push(tk);award(tk,w.d,owner,x-dir);tk.tx=clamp(tk.tx+dir*30,24,W-24);vib(tk.ai?40:[60,30,100]);
        }
      }
      if(Math.random()<dt*5)SFX.gust();
      shake=Math.max(shake,1.5);
      return t<life;
    },
    d(){
      const y=gy(clamp(x,0,W)),fade=Math.min(1,(life-t)*3);
      for(let i=0;i<10;i++){
        const k=i/9,ox=Math.sin(clock*9+i*0.7)*(2+k*7);
        ctx.globalAlpha=(0.55-k*0.28)*fade;ctx.fillStyle=i%2?'#d5d9e0':'#9aa0ab';
        ctx.beginPath();ctx.ellipse(x+ox,y-k*80,5+k*22,3.6+k*2.5,0,0,TAU);ctx.fill();
      }
      ctx.globalAlpha=1;
    }
  };
}
function mkChain(x,dir,w,owner){
  let t=0.13,i=0;
  return {u(dt){
    t+=dt;
    while(t>=0.13&&i<w.chain){
      t-=0.13;const xi=x+dir*i*30;i++;
      if(xi<2||xi>W-2){i=w.chain;break;}
      explode(xi,gy(xi),{r:w.r,d:w.d,boom:'fire'},owner);
    }
    return i<w.chain;
  }};
}
function mkFount(x,w,owner){
  let t=0,n=0;const kid=kidOf(w);
  x=clamp(x,4,W-4);
  return {u(dt){
    t+=dt;
    while(t>=0.1&&n<w.fount){
      t-=0.1;n++;
      projs.push(mkProj({x,y:gy(x)-8,vx:rand(-130,130),vy:rand(-340,-230),w:kid,kind:w.child,owner,age:1,child:true,safe:0.3}));
      fxSparks(x,gy(x)-6,3,150);SFX.tick();
    }
    P({type:'fire',sp:'fire',x:x+rand(-4,4),y:gy(x)-4,vy:rand(-90,-40),size:rand(10,18),life:rand(0.2,0.4)});
    return n<w.fount;
  },
  g(){const s=44;ctx.globalAlpha=0.6;ctx.drawImage(SP.glow,x-s/2,gy(x)-s*0.6,s,s);ctx.globalAlpha=1;}};
}
function mkBeam(x,w,owner){
  let t=0,fired=false;
  x=clamp(x,13,W-13);
  return {
    u(dt){
      t+=dt;
      if(!fired&&t>=0.75){
        fired=true;
        for(let i=Math.ceil(x-13);i<=Math.floor(x+13);i++){const k=(i-x)/13;ground[i]=Math.min(FLOOR,ground[i]+84*(1-k*k));bare[i]=1;ice[i]=0;}
        terrDirty=true;
        const gx=gy(x);
        fxExplosion(x,gx,34,'pierce');fxDebris(x,gx,14,320,true,true);flash=Math.max(flash,0.22);shake=Math.max(shake,9);SFX.beam();
        let human=false;
        for(const tk of tanks){const dx=Math.abs(tk.x-x);if(dx<30){award(tk,clamp(Math.round(w.d*(1-dx/30)*1.15),1,w.d),owner,x);if(!tk.ai)human=true;}}
        vib(human?[90,40,200]:110);
      }
      return t<1.25;
    },
    g(){
      const gx=gy(x),top=-H*1.2;
      if(!fired){
        ctx.globalAlpha=0.35+0.35*Math.sin(clock*30);ctx.strokeStyle='#7fd0ff';ctx.lineWidth=1.2;
        ctx.beginPath();ctx.moveTo(x,top);ctx.lineTo(x,gx);ctx.stroke();
        ctx.beginPath();ctx.arc(x,gx,14-t*10,0,TAU);ctx.stroke();
      }else{
        const k=clamp((t-0.75)/0.5,0,1);
        ctx.globalAlpha=1-k;ctx.fillStyle='rgba(90,180,255,.55)';ctx.fillRect(x-17*(1-k*0.5),top,34*(1-k*0.5),gx-top);
        ctx.fillStyle='rgba(200,235,255,.9)';ctx.fillRect(x-9*(1-k),top,18*(1-k),gx-top);
        ctx.fillStyle='#fff';ctx.fillRect(x-4*(1-k),top,8*(1-k),gx-top);
        const s=110*(1-k*0.5);ctx.drawImage(SP.blue,x-s/2,gx-s/2,s,s);
      }
      ctx.globalAlpha=1;
    }
  };
}
function mkPlane(tx,w,owner){
  const dir=owner.face,py=H*0.14,speed=330,kid=kidOf(w),bvx=dir*speed*0.4;
  tx=clamp(tx,0,W);
  const tf=Math.sqrt(2*Math.max(40,gy(tx)-py)/GV),drops=[];
  for(let i=0;i<w.plane;i++)drops.push(tx+(i-(w.plane-1)/2)*26-bvx*tf);
  if(dir<0)drops.reverse();
  let x=dir>0?-EXT*0.6:W+EXT*0.6,next=0;
  SFX.plane();
  return {
    u(dt){
      x+=dir*speed*dt;
      while(next<drops.length&&(dir>0?x>=drops[next]:x<=drops[next])){
        projs.push(mkProj({x:drops[next],y:py+7,vx:bvx,vy:20,w:kid,kind:w.child,owner,age:1,child:true}));next++;SFX.tick();
      }
      if(Math.random()<0.5)P({type:'puff',sp:'steam',x:x-dir*22,y:py,size:4,grow:12,a:0.3,life:rand(0.5,1)});
      return dir>0?x<W+EXT*0.7:x>-EXT*0.7;
    },
    d(){
      ctx.save();ctx.translate(x,py+Math.sin(clock*6)*1.2);ctx.scale(dir,1);
      ctx.fillStyle='#3d4a3a';ctx.beginPath();ctx.moveTo(-22,-2);ctx.lineTo(-30,-12);ctx.lineTo(-24,-12);ctx.lineTo(-14,-3);ctx.closePath();ctx.fill();
      let g=ctx.createLinearGradient(0,-6,0,6);g.addColorStop(0,'#8a9a84');g.addColorStop(1,'#3d4a3a');
      ctx.fillStyle=g;ctx.beginPath();ctx.ellipse(0,0,26,5.5,0,0,TAU);ctx.fill();
      ctx.fillStyle='#2c362a';ctx.beginPath();ctx.ellipse(-2,3,13,2.6,0.12,0,TAU);ctx.fill();
      ctx.fillStyle='#bfe3ff';ctx.beginPath();ctx.ellipse(14,-2.4,5,2.2,0,Math.PI,TAU);ctx.fill();
      ctx.fillStyle='rgba(220,225,235,.45)';ctx.beginPath();ctx.ellipse(27,0,1.6,9,0,0,TAU);ctx.fill();
      ctx.fillStyle='#d23a2a';ctx.fillRect(-27,-11,4,2.4);
      ctx.restore();
    }
  };
}
function mkRay(x0,y0,x1,y1){
  let t=0;
  return {u(dt){t+=dt;return t<0.45;},
    g(){
      const a=1-t/0.45;ctx.lineCap='round';
      ctx.strokeStyle='rgba(255,50,50,'+(a*0.55).toFixed(2)+')';ctx.lineWidth=9*a+2;ctx.beginPath();ctx.moveTo(x0,y0);ctx.lineTo(x1,y1);ctx.stroke();
      ctx.strokeStyle='rgba(255,235,235,'+a.toFixed(2)+')';ctx.lineWidth=2.4*a+0.6;ctx.stroke();
      const s=40*a;ctx.globalAlpha=a;ctx.drawImage(SP.red,x1-s/2,y1-s/2,s,s);ctx.globalAlpha=1;
    }};
}
function mkBolts(x,y,targets){
  let t=0,acc=1,paths=[];
  const jag=(x0,y0,x1,y1)=>{
    const p=[x0,y0],n=8;
    for(let i=1;i<n;i++){const k=i/n,off=(1-Math.abs(k-0.5)*2)*18;p.push(x0+(x1-x0)*k+rand(-off,off),y0+(y1-y0)*k+rand(-off,off));}
    p.push(x1,y1);return p;
  };
  return {u(dt){
      t+=dt;acc+=dt;
      if(acc>0.05){
        acc=0;paths=targets.map(q=>jag(x,y,q[0],q[1]));
        for(let i=0;i<3;i++){const ex=x+rand(-70,70);paths.push(jag(x,y,ex,gy(ex)));}
      }
      return t<0.55;
    },
    g(){
      const a=1-t/0.55;ctx.lineCap='round';ctx.lineJoin='round';
      for(const p of paths){
        ctx.beginPath();ctx.moveTo(p[0],p[1]);for(let i=2;i<p.length;i+=2)ctx.lineTo(p[i],p[i+1]);
        ctx.strokeStyle='rgba(90,170,255,'+(a*0.55).toFixed(2)+')';ctx.lineWidth=5;ctx.stroke();
        ctx.strokeStyle='rgba(255,255,255,'+a.toFixed(2)+')';ctx.lineWidth=1.5;ctx.stroke();
      }
    }};
}
function mkQuake(x,w,owner){
  let t=0,acc=0;const R=w.r,ph=rand(0,6.3);
  x=clamp(x,0,W);
  let human=false;
  for(const tk of tanks){
    const dx=Math.abs(tk.x-x);
    if(dx<R){award(tk,clamp(Math.round(w.d*(1-dx/R)*1.15),1,w.d),owner,x);if(!tk.ai)human=true;}
  }
  vib(human?[80,40,80,40,160]:[60,40,60,40,60]);SFX.quake();scareFauna();
  return {u(dt){
    t+=dt;acc+=dt;shake=Math.max(shake,7*(1-t/1.1));
    if(acc>0.07){
      acc=0;
      const x0=Math.max(0,Math.ceil(x-R)),x1=Math.min(W,Math.floor(x+R));
      for(let i=x0;i<=x1;i++){
        const k=1-Math.abs(i-x)/R;
        ground[i]=clamp(ground[i]+(Math.sin(i*0.21+ph+t*30)*2.4+Math.sin(i*0.07+t*17)*1.6+0.35)*k,H*0.12,FLOOR);
        if(k>0.25&&Math.random()<0.03)bare[i]=1;
      }
      terrDirty=true;
      const dx=clamp(x+rand(-R,R),0,W);fxDust(dx,gy(dx),1,12);if(Math.random()<0.6)fxDebris(dx,gy(dx),2,170,true,true);
    }
    return t<1.1;
  }};
}
function raiseWall(x,w,owner){
  x=clamp(x,0,W);
  const x0=Math.max(0,Math.ceil(x-16)),x1=Math.min(W,Math.floor(x+16));
  for(let i=x0;i<=x1;i++){ground[i]=Math.max(H*0.14,ground[i]-78*(1-Math.pow(Math.abs(i-x)/16.5,4)));bare[i]=1;ice[i]=0;}
  terrDirty=true;
  const y=gy(x);
  fxDust(x,y+30,10,22);fxDebris(x,y+40,14,200,true,true);SFX.dirt();shake=Math.max(shake,4);
  let human=false;
  for(const tk of tanks)if(Math.abs(tk.x-x)<18){award(tk,w.d,owner,x);if(!tk.ai)human=true;}
  vib(human?[50,30,80]:45);
}
function iceSpikes(x,r){
  [-1,-0.35,0.3,0.95].forEach(k=>{
    const cx=x+k*r*0.9+rand(-3,3),hh=rand(18,32);
    for(let i=Math.max(0,Math.ceil(cx-6));i<=Math.min(W,Math.floor(cx+6));i++){ground[i]=Math.max(H*0.12,ground[i]-hh*(1-Math.abs(i-cx)/6.5));ice[i]=1;bare[i]=1;}
  });
  terrDirty=true;
}
function teslaArcs(x,y,w,owner){
  const targets=[];let human=false;
  for(const tk of tanks){
    const d=Math.hypot(x-tk.x,y-(tk.y-12));
    if(d<w.arc){targets.push([tk.x,tk.y-14]);award(tk,clamp(Math.round(w.d*(1-d/w.arc)*1.15)+3,1,w.d),owner,x);fxSparks(tk.x,tk.y-12,10,240,2);if(!tk.ai)human=true;}
  }
  ents.push(mkBolts(x,y-4,targets));SFX.zap();vib(human?[40,30,40,30,120]:[30,30,30]);
}
function fireLaser(t,w){
  const a=t.angle*Math.PI/180,dx=Math.cos(a),dy=-Math.sin(a),x0=pivX(t)+dx*BL,y0=pivY(t)+dy*BL;
  let x=x0,y=y0,solid=0,since=0,hit=null;
  for(let i=0;i<1100;i++){
    x+=dx*2;y+=dy*2;
    if(x<-EXT||x>W+EXT||y<-H*1.2||y>H)break;
    for(const k of tanks)if(k!==t&&Math.hypot(x-k.x,y-(k.y-12))<16)hit=k;
    if(hit)break;
    if(y>=gy(x)){solid+=2;since+=2;if(since>=6){carve(x,y,4.5);since=0;}if(solid>=80)break;}
  }
  ents.push(mkRay(x0,y0,x,y));
  fxExplosion(x,y,hit?20:12,'pierce');
  if(hit){award(hit,w.d,t,x0);vib(hit.ai?60:[70,40,160]);}
  SFX.laser();
}

/* ---------- firing and projectile physics ---------- */
function mkProj(o){
  return Object.assign({age:0,bounces:0,child:false,delay:0,drill:false,drillT:0,lastC:0,spin:rand(0,6),squash:0,trail:[],ringT:0,
    gen:0,splitT:0,hops:0,tint:0,rolling:false,stuck:false,fuse:null,hm:0,hmAfter:0,hmSp:260,safe:0},o);
}
function fire(){
  if(state!=='aim')return;
  const t=tanks[cur];
  if(Math.abs(t.x-t.tx)>0.5||!t.weapons.length)return;
  const key=t.weapons.splice(t.sel,1)[0];
  t.sel=Math.min(t.sel,Math.max(0,t.weapons.length-1));
  const w=WEAPONS[key],sp=speedOf(t.power,w),n=w.count||1,px=pivX(t),py=pivY(t);
  if(w.hitscan)fireLaser(t,w);
  else for(let i=0;i<n;i++){
    const a=(t.angle+(i-(n-1)/2)*(w.spread||5))*Math.PI/180,s=sp*(n>3?rand(0.95,1.05):1);
    const p=mkProj({x:px+Math.cos(a)*BL,y:py-Math.sin(a)*BL,vx:Math.cos(a)*s,vy:-Math.sin(a)*s,w,kind:key,owner:t});
    if(w.homing){p.hm=w.homing;p.hmAfter=0.45;p.hmSp=270;}
    if(w.boomerang){p.dir0=p.vx>=0?1:-1;p.vx0=Math.abs(p.vx);}
    if(w.fuse)p.fuse=w.fuse;
    projs.push(p);
  }
  const a=t.angle*Math.PI/180,mx=px+Math.cos(a)*(BL+3),my=py-Math.sin(a)*(BL+3),dx=Math.cos(a),dy=-Math.sin(a);
  if(key==='mud'||key==='wall'||key==='acid'){
    for(let i=0;i<7;i++)P({type:'puff',sp:'dust',x:mx,y:my,vx:dx*rand(20,120)+rand(-20,20),vy:dy*rand(20,120)+rand(-20,20),drag:3,size:8,grow:22,a:0.6,life:rand(0.5,1)});
    for(let i=0;i<6;i++)P({type:'debris',x:mx,y:my,vx:dx*rand(60,220)+rand(-40,40),vy:dy*rand(60,220)+rand(-40,40),grav:G,size:rand(2,4),col:key==='acid'?'#6ee04a':scene.bareTop,life:1.2});
  }else{
    const cool=key==='needle'||key==='comet'||key==='frost'||key==='tesla'||key==='emp'||key==='orbital',sp2=cool?'blue':key==='laser'?'red':key==='hole'||key==='phantom'?'purple':'fire';
    for(let i=0;i<5;i++)P({type:'fire',sp:sp2,x:mx+dx*i*4,y:my+dy*i*4,vx:dx*rand(60,170),vy:dy*rand(60,170),drag:6,size:rand(13,24),life:rand(0.12,0.26)});
    if(!w.hitscan)for(let i=0;i<7;i++)P({type:'puff',sp:'smoke',x:mx,y:my,vx:dx*rand(20,120)+rand(-15,15),vy:dy*rand(20,120)+rand(-15,15),drag:3,grav:-10,size:8,grow:28,a:0.5,life:rand(0.6,1.3),windy:1});
    fxSparks(mx,my,4,120,cool?2:0);
  }
  fxDust(t.x,t.y,4,11);
  const heavy=key==='thumper'||key==='nuke';
  t.recoil=1;t.rockV+=-Math.cos(a)*(heavy?1.4:0.95);shake=Math.max(shake,heavy?4.5:2.5);
  floats.push({x:t.x,y:t.y-52,txt:w.name,col:'#fff',t:0,sm:1});
  state='fly';ai=null;pause=0;drag=false;
  clearTimeout(bannerT);$('banner').style.opacity='0';
  if(!w.hitscan)SFX.fire(key);
  vib(t.ai?15:(heavy?55:35));
  refreshUI();
}
/* the weapon's own finale; children and plain shells just explode */
function detonate(p){
  const w=p.w,x=p.x,y=p.y,o=p.owner;
  if(p.child){explode(x,y,p.kind==='star'?{r:w.r,d:w.d,boom:'star',tint:STAR[p.tint%8]}:w,o);return;}
  if(w.quake){ents.push(mkQuake(x,w,o));return;}
  if(w.wall){raiseWall(x,w,o);return;}
  if(w.spikes){explode(x,y,w,o);iceSpikes(x,w.r);return;}
  if(w.pool){explode(x,y,w,o);ents.push(mkPool(x,w.pool,o));return;}
  if(w.arc){explode(x,y,{r:w.r,d:8,boom:'pierce'},o);teslaArcs(x,y,w,o);return;}
  if(w.vortex){ents.push(mkVortex(x,Math.min(y,gy(x))-12,w,o));SFX.voidIn();return;}
  if(w.twist){ents.push(mkTwister(clamp(x,5,W-5),p.vx>=0?1:-1,w,o));return;}
  if(w.pulse){fxExplosion(x,y,w.r,'emp');SFX.emp();const human=hurt(x,y,w.r,w.d,o);vib(human?[60,30,120]:60);return;}
  if(w.chain){ents.push(mkChain(x,p.vx>=0?1:-1,w,o));return;}
  if(w.hop){explode(x,y,{r:w.r+8,d:w.d+6,boom:'fire'},o);return;}
  explode(x,y,w,o);
}
function doSplit(p){
  const w=p.w,n=w.split,kind=w.kids[Math.min(p.gen,w.kids.length-1)];
  for(let i=0;i<n;i++){
    let vx,vy;
    if(w.radial){const a=i/n*TAU+rand(0,0.3);vx=p.vx*0.35+Math.cos(a)*w.radial;vy=p.vy*0.35+Math.sin(a)*w.radial-40;}
    else{vx=p.vx+(i-(n-1)/2)*(p.gen?30:38);vy=p.vy+rand(-12,12)-(p.gen?40:0);}
    const c=mkProj({x:p.x,y:p.y,vx,vy,w,kind,owner:p.owner,age:1,child:true,gen:p.gen+1,splitT:0.42,tint:i});
    if(w.kidHoming){c.hm=w.kidHoming;c.hmAfter=1.2;c.hmSp=205;}
    spawn.push(c);
  }
  if(w.radial){
    booms.push({x:p.x,y:p.y,r:26,t:0,style:'star',tint:STAR[3]});fxSparks(p.x,p.y,26,260,5);SFX.burst();flash=Math.max(flash,0.05);
  }else{
    booms.push({x:p.x,y:p.y,r:13,t:0,style:'pop'});fxSparks(p.x,p.y,10,160,p.kind.indexOf('hydra')===0?4:0);
    for(let i=0;i<5;i++)P({type:'debris',x:p.x,y:p.y,vx:rand(-90,90),vy:rand(-90,60),grav:G,size:rand(2,3.5),col:p.kind.indexOf('hydra')===0?'#7a3fd0':'#5d7a3a',life:1.2});
    SFX.split();
  }
  vib(12);
}
function impact(p,tk){
  const w=p.w,o=p.owner;
  if(p.child){detonate(p);return false;}
  if(!tk&&w.hop&&p.hops<w.hop-1){
    explode(p.x,p.y,{r:w.r,d:w.d,boom:'pop'},o);p.hops++;p.vx=0;p.vy=-150;p.y=gy(p.x)-4;p.age=0.4;return true;
  }
  if(!tk&&w.bounce&&p.bounces<w.bounce){
    const xi=clamp(Math.round(p.x),4,W-4),s=(ground[xi+4]-ground[xi-4])/8,l=Math.hypot(s,1),nx=s/l,ny=-1/l,rs=w.rest||0.62;
    const dot=p.vx*nx+p.vy*ny;
    if(dot<0){p.vx=(p.vx-2*dot*nx)*rs;p.vy=(p.vy-2*dot*ny)*rs;}
    p.y=gy(p.x)-2;p.bounces++;p.squash=0.16;
    if(Math.hypot(p.vx,p.vy)>45){
      fxSparks(p.x,p.y,5,140,w.fuse?0:2);fxDust(p.x,p.y,3,9);SFX.bounce();vib(12);
      if(p.kind==='skipper')P({type:'ring',x:p.x,y:p.y+2,size:4,grow:60,a:0.6,life:0.4,rot:Math.PI/2});
      return true;
    }
    if(w.fuse){p.stuck=true;p.vx=p.vy=0;p.beep=0.2;return true;}
  }
  if(w.stick&&!p.stuck){
    p.stuck=true;p.fuse=w.stick;p.beep=0;p.vx=p.vy=0;
    if(tk){p.to=tk;p.ox=p.x-tk.x;p.oy=p.y-tk.y;}
    SFX.thud();vib(10);return true;
  }
  if(!tk&&w.roll&&!p.rolling){p.rolling=true;p.rv=clamp(p.vx*0.55,-220,220);p.rt=0;p.y=gy(p.x)-5;SFX.thud();fxDust(p.x,p.y,3,9);return true;}
  if(!tk&&w.drill&&!p.drill){
    const sp=Math.hypot(p.vx,p.vy)||1;
    p.vx=p.vx/sp*240;p.vy=p.vy/sp*240;p.drill=true;p.drillT=0.5;p.lastC=9;
    fxDust(p.x,p.y,4,12);fxDebris(p.x,p.y,6,160,true,true);SFX.thud();
    return true;
  }
  if(w.rain){
    booms.push({x:p.x,y:p.y,r:16,t:0,style:w.rainVx?'pop':'flare'});fxSparks(p.x,p.y,12,180,w.rainVx?0:1);SFX.flare();vib(12);
    const kid=kidOf(w),vx=(w.rainVx||0)*o.face,vy=250;
    for(let i=0;i<w.rain;i++){
      const tx=clamp(p.x+(i-(w.rain-1)/2)*26+rand(-6,6),5,W-5),hgt=gy(tx)+40,tf=(-vy+Math.sqrt(vy*vy+2*GV*hgt))/GV;
      spawn.push(mkProj({x:tx-vx*tf,y:-40,vx,vy,w:kid,kind:w.child,owner:o,age:1,child:true,delay:0.3+i*0.13}));
    }
    return false;
  }
  if(w.plane){
    for(let i=0;i<10;i++)P({type:'puff',img:tint('110,220,130'),x:p.x+rand(-6,6),y:p.y-4,vx:rand(-14,14),vy:rand(-50,-15),grav:-10,size:8,grow:26,a:0.55,life:rand(1,2.2),windy:1});
    ents.push(mkPlane(p.x,w,o));vib(12);return false;
  }
  if(w.beam){ents.push(mkBeam(p.x,w,o));SFX.lock();vib(12);return false;}
  if(w.fount){explode(p.x,p.y,{r:14,d:6,boom:'pop'},o);ents.push(mkFount(p.x,w,o));return false;}
  detonate(p);
  return false;
}
function stepProj(p,dt){
  if(p.delay>0){p.delay-=dt;return true;}
  p.age+=dt;
  const w=p.w;
  if(p.fuse!=null){p.fuse-=dt;if(p.fuse<=0){detonate(p);return false;}}
  if(p.stuck){
    if(p.to){p.x=p.to.x+p.ox;p.y=p.to.y+p.oy;}else p.y=gy(p.x)-3;
    p.beep-=dt;if(p.beep<=0){p.beep=Math.max(0.09,(p.fuse||0)*0.25);SFX.beep();}
    return true;
  }
  if(p.drill){
    const mx=p.vx*dt,my=p.vy*dt;
    p.x+=mx;p.y+=my;p.drillT-=dt;p.lastC+=Math.hypot(mx,my);
    if(p.lastC>=9){
      carve(p.x,p.y,9);p.lastC=0;
      const sx=clamp(p.x,0,W),sy=gy(sx);
      fxDust(sx,sy,1,9);if(Math.random()<0.7)fxDebris(sx,sy,1,170,true,true);
      SFX.drill();vib(6);shake=Math.max(shake,1.2);
    }
    const e=enemyOf(p.owner),near=Math.hypot(p.x-e.x,p.y-(e.y-12))<21;
    if(p.drillT<=0||near||p.x<0||p.x>W||p.y>FLOOR-4){detonate(p);return false;}
    return true;
  }
  if(p.rolling){
    p.rt+=dt;
    const s=(gy(p.x+3)-gy(p.x-3))/6;
    p.rv+=clamp(s,-1.5,1.5)*GV*0.9*dt;p.rv*=1-Math.min(1,0.5*dt);
    const nx=p.x+p.rv*dt/Math.sqrt(1+s*s);
    if(gy(nx)<p.y-9)p.rv*=-0.4;else p.x=nx;
    p.y=gy(p.x)-5;p.spin+=p.rv*dt*0.2;
    if(Math.random()<0.12)P({type:'puff',sp:'dust',x:p.x,y:p.y+4,size:4,grow:10,a:0.35,life:rand(0.3,0.6)});
    let near=false;
    for(const t of tanks)if((t!==p.owner||p.rt>0.6)&&Math.hypot(p.x-t.x,p.y-(t.y-12))<20)near=true;
    if(near||p.rt>3.5||(p.rt>0.6&&Math.abs(p.rv)<7)||p.x<2||p.x>W-2){detonate(p);return false;}
    return true;
  }
  if(p.hm&&p.age>p.hmAfter&&p.age<p.hmAfter+4.5){
    const e=enemyOf(p.owner),ta=Math.atan2(e.y-12-p.y,e.x-p.x);
    let a=Math.atan2(p.vy,p.vx),da=ta-a;
    while(da>Math.PI)da-=TAU;while(da<-Math.PI)da+=TAU;
    a+=clamp(da,-p.hm*dt,p.hm*dt);
    let sp=Math.hypot(p.vx,p.vy);sp+=(p.hmSp-sp)*Math.min(1,dt*3);
    p.vx=Math.cos(a)*sp;p.vy=Math.sin(a)*sp;
  }else{
    p.vy+=GV*dt;if(!w.nowind)p.vx+=wind*dt;
  }
  if(w.boomerang&&p.vy>0){p.vx-=p.dir0*420*dt;if(p.vx*p.dir0<-p.vx0*1.1)p.vx=-p.dir0*p.vx0*1.1;}
  p.x+=p.vx*dt;p.y+=p.vy*dt;
  if(p.x<-EXT-40||p.x>W+EXT+40||p.y>H+60)return false;
  if(p.age>12){detonate(p);return false;}
  if(p.gen>0&&p.splitT>0)p.splitT-=dt;
  if(w.split&&p.gen<(w.gens||1)&&(p.gen===0?(p.vy>0&&p.age>0.25):p.splitT<=0)){doSplit(p);return false;}
  const hr=w.ghost?22:16;
  if(p.safe>0)p.safe-=dt;
  else for(const t of tanks){
    if((t!==p.owner||p.age>0.35)&&Math.hypot(p.x-t.x,p.y-(t.y-12))<hr)return impact(p,t);
  }
  if(w.ghost){
    if(p.y>=FLOOR-3){detonate(p);return false;}
    return true;
  }
  if(p.y>=gy(p.x))return impact(p,null);
  return true;
}

/* ---------- AI ---------- */
function sim(t,a,pw,w){
  const r=a*Math.PI/180,sp=speedOf(pw,w),e=enemyOf(t),dt=1/60,hr=w.ghost?22:16;
  let x=pivX(t)+Math.cos(r)*BL,y=pivY(t)-Math.sin(r)*BL,vx=Math.cos(r)*sp,vy=-Math.sin(r)*sp;
  const d0=vx>=0?1:-1,v0=Math.abs(vx);
  for(let i=0;i<1100;i++){
    vy+=GV*dt;if(!w.nowind)vx+=wind*dt;
    if(w.boomerang&&vy>0){vx-=d0*420*dt;if(vx*d0<-v0*1.1)vx=-d0*v0*1.1;}
    x+=vx*dt;y+=vy*dt;
    if(x<-EXT-40||x>W+EXT+40||y>H+60)return null;
    if(Math.hypot(x-e.x,y-(e.y-12))<hr)return {x,y};
    if(w.ghost){if(y>=FLOOR-3)return {x,y};}
    else if(y>=gy(x))return {x,y};
  }
  return null;
}
function aiPlan(){
  const t=tanks[cur],e=enemyOf(t);
  t.sel=Math.floor(Math.random()*t.weapons.length);
  const w=WEAPONS[t.weapons[t.sel]];
  let best=null,bd=1e9;
  if(w.hitscan){
    const a=Math.atan2(pivY(t)-(e.y-12),e.x-pivX(t))*180/Math.PI;
    best={a:clamp(a,0,180),pw:60};
  }else for(let a=12;a<=168;a+=3)for(let pw=14;pw<=100;pw+=3){
    const h=sim(t,a,pw,w);if(!h)continue;
    const d=Math.hypot(h.x-e.x,h.y-(e.y-12));
    if(d<bd){bd=d;best={a,pw};}
  }
  if(!best)best={a:t.x<e.x?55:125,pw:70};
  const k=mode.k*(w.hitscan?0.5:1);
  ai={a:clamp(Math.round(best.a+gauss()*2.6*k),2,178),pw:clamp(Math.round(best.pw+gauss()*4*k),8,100),t:0};
  refreshUI();
}

/* ---------- turn flow ---------- */
function endTurn(){
  if(!tanks[0].weapons.length&&!tanks[1].weapons.length){
    state='over';updateHud();setAmb();
    const a=tanks[0],b=tanks[1],tt=$('ovT');
    if(a.score===b.score){tt.textContent='Draw!';tt.style.color='#fff';SFX.turn();}
    else{
      const w=a.score>b.score?a:b;tt.textContent=w.name==='You'?'You win!':w.name+' wins!';tt.style.color=w.col;
      if(w.ai){SFX.lose();vib([200,80,200]);}else{SFX.win();vib([50,60,50,60,50,60,220]);}
    }
    $('ovP').textContent=a.name+' '+a.score+'  ·  '+b.name+' '+b.score+'  ·  '+scene.name;
    $('over').classList.remove('hide');
    return;
  }
  cur=1-cur;if(!tanks[cur].weapons.length)cur=1-cur;
  wind=newWind();state='aim';refreshUI();setAmb();
  const t=tanks[cur];
  if(t.ai){aiPlan();showBanner('CPU TURN',t.col);}
  else{SFX.turn();vib(12);showBanner(mode.ai?'YOUR TURN':t.name.toUpperCase(),t.col);}
}

/* everything that keeps moving whether or not a match is on */
function ambient(dt){
  for(const c of clouds){
    c.x+=(wind*0.22+5*c.v)*dt;const w=250*c.s;
    if(c.x>W+EXT)c.x=-EXT-w;else if(c.x<-EXT-w)c.x=W+EXT;
  }
  updFauna(dt);updWeather(dt);updEvents(dt);
  for(const f of flies){f.x+=Math.sin(clock*0.7+f.ph)*12*dt;f.y+=Math.cos(clock*0.9+f.ph*1.7)*9*dt;}
  for(const tr of trees){
    if(!tr.alive||tr.fixed)continue;
    if(bare[tr.x]){killTree(tr);continue;}
    if(tr.burn>0){
      tr.burn-=dt;
      const by=gy(tr.x);
      if(Math.random()<0.75)P({type:'fire',sp:'fire',x:tr.x+rand(-tr.h*0.2,tr.h*0.2),y:by-tr.h*rand(0.35,0.95),vx:rand(-8,8)+wind*0.15,vy:rand(-60,-25),size:rand(9,16),life:rand(0.25,0.5)});
      if(Math.random()<0.2)P({type:'puff',sp:'smoke',x:tr.x,y:by-tr.h,vx:rand(-6,6),vy:rand(-50,-25),grav:-8,size:7,grow:22,a:0.45,life:rand(1,1.8),windy:1});
      if(Math.random()<dt*7)SFX.crackle();
      if(tr.burn<=0)tr.char=true;
    }
  }
  for(const f of fires){
    f.t+=dt;
    const xi=clamp(Math.round(f.x),0,W),k=1-f.t/f.life;
    if(Math.random()<0.7*k+0.15)P({type:'fire',sp:'fire',x:xi+rand(-4,4),y:ground[xi]-2,vx:rand(-7,7)+wind*0.12,vy:rand(-55,-22),size:rand(8,15)*f.s,life:rand(0.22,0.5)});
    if(Math.random()<0.1)P({type:'puff',sp:'smoke',x:xi,y:ground[xi]-10,vx:rand(-6,6),vy:rand(-45,-20),grav:-8,size:6,grow:20,a:0.4,life:rand(0.9,1.7),windy:1});
    if(Math.random()<dt*5)SFX.crackle();
  }
  fires=fires.filter(f=>f.t<f.life);
  for(const h of hots)h.t+=dt;hots=hots.filter(h=>h.t<h.life);
  for(const p of parts){
    p.t+=dt;p.vy+=p.grav*dt;
    if(p.drag){const d=Math.exp(-p.drag*dt);p.vx*=d;p.vy*=d;}
    if(p.windy)p.vx+=wind*0.6*dt;
    p.x+=p.vx*dt;p.y+=p.vy*dt;
    if(p.type==='debris'&&p.vy>0&&p.y>gy(p.x))p.t=p.life;
  }
  parts=parts.filter(p=>p.t<p.life);
  for(const b of booms)b.t+=dt;booms=booms.filter(b=>b.t<0.5);
  for(const f of floats){f.t+=dt;f.y-=26*dt;}floats=floats.filter(f=>f.t<1.3);
  if(shake>0)shake=Math.max(0,shake-dt*(14+shake*3));
  if(flash>0)flash=Math.max(0,flash-dt);
}

function update(dt){
  clock+=dt;
  let settled=true;
  for(const t of tanks){
    if(Math.abs(t.x-t.tx)>0.5){
      const s=Math.sign(t.tx-t.x)*Math.min(Math.abs(t.tx-t.x),70*dt);t.x+=s;t.y=gy(t.x);settled=false;
      if(Math.random()<0.4)fxDust(t.x-Math.sign(s)*20,t.y,1,7);
    }else{
      t.x=t.tx;const g=gy(t.x);
      if(t.y<g-0.5){const d=Math.min(g-t.y,260*dt);t.y+=d;t.fall+=d;settled=false;}
      else{
        t.y=g;
        if(t.fall>6){fxDust(t.x,t.y,5,13);SFX.thud();vib(20);shake=Math.max(shake,Math.min(5,t.fall/8));t.rockV+=rand(-0.5,0.5);}
        t.fall=0;
      }
    }
    t.tilt+=(slopeAt(t.x)-t.tilt)*Math.min(1,dt*10);
    t.rockV+=(-t.rock*90-t.rockV*9)*dt;t.rock+=t.rockV*dt;
    if(t.hit>0)t.hit-=dt;
    if(t.recoil>0)t.recoil=Math.max(0,t.recoil-dt*3.5);
    t.exh-=dt;
    if(t.exh<=0){
      t.exh=rand(0.3,0.65);
      P({type:'puff',sp:scene.under?'steam':'smoke',x:t.x-t.face*27,y:t.y-15,vx:-t.face*rand(8,18),vy:rand(-14,-6),size:3,grow:9,a:0.22,life:rand(0.5,0.9),windy:1});
    }
    if(t.dmg>60&&Math.random()<Math.min(0.4,t.dmg/450))
      P({type:'puff',sp:'smoke',x:t.x-t.face*12+rand(-5,5),y:t.y-20,vx:rand(-8,8),vy:rand(-42,-20),grav:-10,drag:0.8,size:6,grow:21,a:0.45,life:rand(0.9,1.6),windy:1});
    if(t.dmg>130&&Math.random()<0.3)
      P({type:'fire',sp:'fire',x:t.x-t.face*12+rand(-4,4),y:t.y-21,vx:rand(-6,6),vy:rand(-45,-20),size:rand(7,12),life:rand(0.2,0.4)});
  }
  if(state==='aim'&&ai){
    const t=tanks[cur];ai.t+=dt;
    const da=ai.a-t.angle,dp=ai.pw-t.power;
    t.angle+=Math.sign(da)*Math.min(Math.abs(da),70*dt);
    t.power+=Math.sign(dp)*Math.min(Math.abs(dp),55*dt);
    aimLabels();
    if(Math.abs(da)<0.01&&Math.abs(dp)<0.01&&ai.t>1){t.angle=ai.a;t.power=ai.pw;fire();}
  }
  let top=0;
  if(projs.length){
    const keep=[],sub=4,h=dt/sub;
    for(const p of projs){
      let alive=true;
      for(let i=0;i<sub&&alive;i++)alive=stepProj(p,h);
      if(alive){
        if(p.delay<=0){
          if(!p.rolling)p.spin+=dt*(p.vx>=0?1:-1)*(8+Math.hypot(p.vx,p.vy)*0.02);
          if(p.squash>0)p.squash-=dt;
          if(!p.drill&&!p.stuck&&!p.rolling){
            shellTrail(p);
            const n=STREAK[p.kind];
            if(n){p.trail.push(p.x,p.y);if(p.trail.length>n*2)p.trail.splice(0,2);}
            top=Math.min(top,p.y-46);
          }
        }
        keep.push(p);
      }
    }
    projs=keep.concat(spawn);spawn=[];
    if(projs.length)whistle();else whistleStop();
  }
  if(ents.length)ents=ents.filter(e=>e.u(dt));
  if(spawn.length){projs=projs.concat(spawn);spawn=[];}
  const tz=clamp(H/(H-top),ZMIN,1);
  cam.z+=(tz-cam.z)*Math.min(1,dt*(tz<cam.z?7:2.2));
  ambient(dt);
  if(state==='fly'&&!projs.length&&!booms.length&&!ents.length&&settled){pause+=dt;if(pause>0.55)endTurn();}
}
