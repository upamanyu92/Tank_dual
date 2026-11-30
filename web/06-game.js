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
  if(style==='water'){
    for(let i=0;i<Math.round(r*0.9);i++){const a=rand(-2.3,-0.85),s=rand(120,330);P({type:'debris',x:x+rand(-6,6),y:y-2,vx:Math.cos(a)*s,vy:Math.sin(a)*s,grav:G*1.2,size:rand(2,4.2),col:i%3?'#9fe8ff':'#eaffff',life:rand(0.8,1.6),blob:1});}
    for(let i=0;i<7;i++)P({type:'puff',sp:'steam',x:x+rand(-r,r)*0.4,y:y-rand(0,r*0.6),vx:rand(-20,20),vy:rand(-70,-25),drag:1.4,size:r*0.5,grow:r*0.9,a:0.45,life:rand(0.6,1.2),windy:1});
    P({type:'ring',x,y:y-2,size:6,grow:r*3,a:0.7,life:0.45,rot:Math.PI/2,col:'#bff3ff'});
    shake=Math.max(shake,r/7);return;
  }
  if(style==='sonic'){
    for(let i=0;i<4;i++)P({type:'ring',x,y,size:8+i*14,grow:r*2.6,a:0.7-i*0.12,life:0.5+i*0.08,rot:0,col:'#ffe9a8',round:1});
    fxDust(x,gy(x),8,16);shake=Math.max(shake,7);return;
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

/* ---------- damage and points ---------- */
/* A hit shows twice: the damage as a red number on the tank that took it, and the points it is worth as a smaller
   "+N" in the scorer's colour, which also count up in that player's counter at the top. Hits close together add
   up into one of each. key: the weapon (points come from its PTS entry); hazard: the weather did it. */
function award(t,dmg,owner,fromX,key,hazard){
  if(t.shield&&t!==owner&&!hazard){
    // Aegis: the hit is swallowed and half its points go to the defender
    const pts=Math.max(1,ptsOf(key,dmg)>>1);
    t.score+=pts;t.shieldHit=0.5;t.st.blocked+=dmg;
    floats.push({x:t.x,y:t.y-50-rand(0,10),txt:'BLOCKED',col:'#ffe9a8',t:0,sm:1});
    gainPop(t,pts,t.col);SFX.block();updateHud();return;
  }
  if(t.stone>0)dmg=Math.round(dmg*1.5);
  t.hit=0.4;t.dmg+=dmg;t.rockV+=(t.x>=fromX?1:-1)*0.6;
  t.pop=(t.popT>0?t.pop:0)+dmg;t.popT=1.25;
  const pts=ptsOf(hazard?null:key,dmg);
  if(t!==owner&&!hazard){
    owner.score+=pts;owner.st.hits++;owner.st.dealt+=dmg;if(pts>owner.st.maxHit)owner.st.maxHit=pts;
    gainPop(t,pts,owner.col);
  }else{
    // hurting yourself, or being caught by the weather, gives the other side half
    const o=enemyOf(t),half=Math.ceil(pts/2);o.score+=half;if(!hazard)owner.st.self+=half;
    gainPop(t,half,o.col);
  }
  updateHud();
}
/* the "+N" points popup over a tank; c is the scorer's colour */
function gainPop(t,n,c){
  if(t.gainT>0&&t.gainC===c)t.gain+=n;else t.gain=n;
  t.gainC=c;t.gainT=1.35;
}
function knockback(x,reach,power){
  for(const t of tanks){
    const dx=t.x-x,ad=Math.abs(dx);
    if(ad<reach){const s=dx>=0?1:-1;t.tx=clamp(t.tx+s*power*(1-ad/reach*0.5),24,W-24);t.rockV+=s*1.2;}
  }
}
function hurt(x,y,reach,d,owner,cls,key){
  const c=CLASSES[cls]||CLASSES.shell;
  let human=false;
  for(const t of tanks){
    const dist=Math.hypot(x-t.x,y-(t.y-12));
    if(dist<reach){
      const u=dist/reach,f=u<=c.core?1:Math.pow(1-(u-c.core)/(1-c.core),c.exp);
      award(t,clamp(Math.round(d*Math.max(c.floor,f)*1.1),1,d),owner,x,key);if(!t.ai)human=true;
    }
  }
  return human;
}
/* w only needs r, d and boom here (and cls for its damage profile), so one-off blasts can pass a plain object */
function explode(x,y,w,owner){
  const b=w.boom;
  if(w.dirt)addDirt(x,y,w.r);else if(b==='water')carve(x,y,w.r*0.55);else if(b!=='none')carve(x,y,w.r);
  fxExplosion(x,y,w.r,b,w.tint);
  if(w.key&&HIT[w.key])SFX.impact(w.key,w.r);else if(b==='mud')SFX.dirt();else if(b!=='none')SFX.boom(clamp(w.r/56,0.3,1),b);
  if(b==='fire'||b==='big'||b==='nuke'||b==='dirt'||b==='pop')burnTrees(x,y,w.r*1.7);
  const human=hurt(x,y,w.r+17,w.d,owner,w.cls,w.key);
  if(w.knock)knockback(x,w.r+34,w.knock);
  vib(human?[70,40,160]:Math.round(25+Math.min(w.r,90)*1.5));
}

/* ---------- lasting effects: each has u(dt) -> still alive, and optional d() / g() draws ---------- */
function mkPool(x,kind,owner,w){
  const fire=kind==='fire',blobs=[],n=(w&&w.poolN)||9;
  x=clamp(x,2,W-2);
  if(fire)for(let i=0;i<n;i++)blobs.push({x:clamp(x+grand(-10,10),2,W-2),v:(i-(n-1)/2)*grand(14,26)});
  else blobs.push({x,v:0});
  let t=0,tick=0;const life=fire?((w&&w.poolLife)||3.2)*(1-rainVal*0.004):2.4;      // rain puts fire out sooner
  return {
    u(dt){
      t+=dt;tick+=dt;
      for(const b of blobs){
        if(fire){
          const s=(gy(b.x+3)-gy(b.x-3))/6;b.v+=clamp(s,-2,2)*GV*0.5*dt;b.v*=1-Math.min(1,1.6*dt);b.x=clamp(b.x+b.v*dt,2,W-2);
          if(Math.random()<0.55)P({type:'fire',sp:'fire',x:b.x+rand(-3,3),y:gy(b.x)-2,vx:rand(-6,6)+wind*0.1,vy:rand(-60,-25),size:rand(9,16),life:rand(0.22,0.45)});
          if(Math.random()<0.05)P({type:'puff',sp:'smoke',x:b.x,y:gy(b.x)-12,vx:rand(-6,6),vy:rand(-45,-20),grav:-8,size:6,grow:20,a:0.4,life:rand(0.9,1.6),windy:1});
        }else{
          if(grnd()<dt*8)carve(b.x+grand(-7,7),gy(b.x)+3,9);
          if(Math.random()<0.5)P({type:'ring',x:b.x+rand(-12,12),y:gy(b.x)-rand(0,6),size:1,grow:11,a:0.85,life:0.35,rot:0,col:'#a8ff7a',round:1});
          if(Math.random()<0.3)P({type:'puff',img:tint('120,255,90'),x:b.x+rand(-8,8),y:gy(b.x)-4,vy:rand(-30,-12),size:5,grow:14,a:0.35,life:rand(0.5,0.9)});
        }
      }
      if(tick>0.3){
        tick=0;
        for(const tk of tanks)if(blobs.some(b=>Math.abs(b.x-tk.x)<(fire?18:23)&&Math.abs(gy(b.x)-tk.y)<32)){award(tk,3,owner,x,w&&w.key);if(!tk.ai)vib(15);}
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
        const human=hurt(x,y,w.r+17,w.d,owner,w.cls,w.key);vib(human?[70,40,160]:90);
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
/* F5 Tornado: a towering funnel that grinds along the ground. A tank it reaches is torn up into the air and thrown;
   where and how it comes down decides the rest (landing damage, and bonus points for the time it spent airborne). */
function mkTwister(x,dir,w,owner){
  let t=0,moved=0;const done=[],life=3.6,deb=[],HT=Math.min(260,H*0.62);
  for(let i=0;i<34;i++)deb.push({a:rand(0,TAU),h:rand(0.02,1),r:rand(0.5,1.15),s:rand(1.6,4.2),sp:rand(4,8),c:i%3?scene.soil[1]:scene.trunk});
  SFX.tornado();
  const widthAt=k=>10+k*k*72;
  return {
    u(dt){
      t+=dt;const v=(dir*58+wind*0.45)*dt;x+=v;moved+=Math.abs(v);
      if(x<4||x>W-4)return false;
      const y=gy(x);
      if(moved>9){moved=0;carve(x,y+2,9);fxDebris(x,y,3,260,true,true);}
      if(Math.random()<0.9)P({type:'puff',sp:'dust',x:x+rand(-26,26),y:y-rand(0,24),vx:rand(-90,90),vy:rand(-120,-30),size:8,grow:26,a:0.45,life:rand(0.5,1)});
      if(Math.random()<0.4)P({type:'debris',x:x+rand(-14,14),y:y-rand(0,10),vx:rand(-160,160),vy:rand(-320,-140),grav:G,size:rand(2,4),col:scene.soil[1],life:rand(1,2)});
      for(const tk of tanks){
        if(done.indexOf(tk)<0&&!tk.air&&Math.abs(tk.x-x)<24&&Math.abs(tk.y-y)<44){
          done.push(tk);award(tk,w.d,owner,x-dir,w.key);launchTank(tk,dir,owner,w.key);
        }
      }
      for(const tr of trees)if(tr.alive&&!tr.fixed&&Math.abs(tr.x-x)<18)killTree(tr);
      shake=Math.max(shake,3);
      return t<life;
    },
    d(){
      const y=gy(clamp(x,0,W)),fade=Math.min(1,(life-t)*2.5,t*3);
      // dark rotating funnel, widest at the cloud base
      for(let i=0;i<22;i++){
        const k=i/21,sw=Math.sin(clock*5+i*0.55)*(3+k*16),wd=widthAt(k);
        ctx.globalAlpha=(0.72-k*0.32)*fade;ctx.fillStyle=i%3===0?'#2b2d33':i%3===1?'#45484f':'#5d6068';
        ctx.beginPath();ctx.ellipse(x+sw,y-k*HT,wd,4+k*9,0,0,TAU);ctx.fill();
      }
      // wind bands sweeping round the funnel
      ctx.strokeStyle='rgba(200,205,215,.35)';ctx.lineWidth=1.2;
      for(let i=0;i<7;i++){
        const k=(i+0.5)/7,ph=clock*7+i*1.3,wd=widthAt(k)*1.05;ctx.globalAlpha=0.5*fade;
        ctx.beginPath();ctx.ellipse(x+Math.sin(clock*5+k*11)*(3+k*16),y-k*HT,wd,3+k*7,0,ph%TAU,ph%TAU+2.2);ctx.stroke();
      }
      // debris orbiting inside it
      for(const d of deb){
        const a=d.a+clock*d.sp,k=(d.h+clock*0.18)%1,wd=widthAt(k)*d.r,px=x+Math.cos(a)*wd+Math.sin(clock*5+k*11)*(3+k*16),py=y-k*HT+Math.sin(a)*(3+k*6);
        ctx.globalAlpha=fade*(Math.sin(a)>0?0.95:0.55);ctx.fillStyle=d.c;
        ctx.save();ctx.translate(px,py);ctx.rotate(clock*9+d.a);ctx.fillRect(-d.s/2,-d.s/3,d.s,d.s*0.66);ctx.restore();
      }
      // dust skirt at the ground
      ctx.globalAlpha=0.55*fade;ctx.drawImage(SP.dust,x-70,y-46,140,70);
      ctx.globalAlpha=1;
    }
  };
}
/* throws a tank; the flight itself is run in simStep */
function launchTank(tk,dir,owner,key){
  tk.air={vx:dir*grand(70,150)+grand(-30,30),vy:-grand(320,390),spin:(grnd()<0.5?-1:1)*grand(5,9),t:0,owner,key};
  tk.tx=tk.x;tk.fall=0;SFX.whoosh(0.5);
  floats.push({x:tk.x,y:tk.y-80,txt:'AIRBORNE',col:'#e6ecf5',t:0,sm:1});
  vib(tk.ai?40:[80,30,140]);
}
/* one step of a thrown tank's flight; returns true when it has landed this step */
function stepAir(t,dt){
  const A=t.air;A.t+=dt;A.vy+=GV*dt;A.vx+=wind*0.25*dt;
  t.x+=A.vx*dt;t.y+=A.vy*dt;t.airRot=(t.airRot||0)+A.spin*dt;
  if(t.x<24){t.x=24;A.vx=Math.abs(A.vx)*0.5;}else if(t.x>W-24){t.x=W-24;A.vx=-Math.abs(A.vx)*0.5;}
  if(A.vy>0&&t.y>=gy(t.x)){
    t.x=t.tx=Math.round(t.x*16)/16;t.y=gy(t.x);t.air=null;t.airRot=0;t.rockV+=(A.vx>0?1:-1)*2.5;
    // the harder and longer the fall, the more it hurts; the thrower also gets points for every second of air time
    const fall=clamp(Math.round(8+A.vy*0.028+A.t*5),10,32),scorer=t!==A.owner?A.owner:enemyOf(t),bonus=Math.round(A.t*45);
    award(t,fall,A.owner,t.x-A.vx,A.key);
    scorer.score+=bonus;gainPop(t,bonus,scorer.col);updateHud();
    floats.push({x:t.x,y:t.y-92,txt:'AIR TIME '+A.t.toFixed(1)+'s',col:'#e6ecf5',t:0,sm:1});
    carve(t.x,t.y+6,15);fxDust(t.x,t.y,12,22);fxDebris(t.x,t.y,16,260,true,true);
    shake=Math.max(shake,10);flash=Math.max(flash,0.08);SFX.slam();vib(t.ai?60:[120,40,200]);
    return true;
  }
  return false;
}
function mkChain(x,dir,n,step,blast,owner,gap,after){
  gap=gap||0.13;let t=gap,i=0;
  return {u(dt){
    t+=dt;
    while(t>=gap&&i<n){
      t-=gap;const xi=x+dir*i*step;i++;
      if(xi<2||xi>W-2){i=n;break;}
      explode(xi,gy(xi),blast,owner);if(after)after(xi);
    }
    return i<n;
  }};
}
function flamePillar(x){
  const y=gy(x);
  for(let i=0;i<7;i++)P({type:'fire',sp:'fire',x:x+rand(-5,5),y:y-rand(0,12),vx:rand(-10,10),vy:rand(-230,-90),drag:1.4,size:rand(14,24),life:rand(0.3,0.6)});
  fires.push({x,t:0,life:rand(2.4,4),s:rand(0.9,1.3)});if(fires.length>14)fires.splice(0,fires.length-14);
}
function mkFount(x,w,owner){
  let t=0,n=0;const kid=kidOf(w),mixed=w.child==='*';
  x=clamp(x,4,W-4);
  return {u(dt){
    t+=dt;
    while(t>=0.1&&n<w.fount){
      t-=0.1;n++;
      const kind=mixed?gpick(PANDORA):w.child,c=mkProj({x,y:gy(x)-8,vx:grand(-130,130),vy:grand(-340,-230),w:kid,kind,owner,age:1,child:true,safe:0.3,tint:n});
      if(kind==='drone'){c.hm=3;c.hmAfter=1.1;c.hmSp=200;}
      projs.push(c);
      fxSparks(x,gy(x)-6,3,150,mixed?4:0);SFX.tick();
    }
    P({type:'fire',sp:mixed?'purple':'fire',x:x+rand(-4,4),y:gy(x)-4,vy:rand(-90,-40),size:rand(10,18),life:rand(0.2,0.4)});
    return n<w.fount;
  },
  g(){const s=44;ctx.globalAlpha=0.6;ctx.drawImage(mixed?SP.purple:SP.glow,x-s/2,gy(x)-s*0.6,s,s);ctx.globalAlpha=1;}};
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
        for(const tk of tanks){const dx=Math.abs(tk.x-x);if(dx<30){award(tk,clamp(Math.round(w.d*(1-dx/30)*1.15),1,w.d),owner,x,w.key);if(!tk.ai)human=true;}}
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
        projs.push(mkProj({x:drops[next],y:py+7,vx:bvx,vy:20,w:kid,kind:w.child,owner,age:1,child:true}));next++;SFX.bombfall();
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
function mkRay(x0,y0,x1,y1,style){
  let t=0,life=style==='bolt'?0.5:0.45;const bolt=style==='bolt',pts=[x0,y0];
  if(bolt){const n=Math.max(4,Math.round(Math.hypot(x1-x0,y1-y0)/26));for(let i=1;i<n;i++){const k=i/n;pts.push(x0+(x1-x0)*k+rand(-9,9),y0+(y1-y0)*k+rand(-9,9));}}
  pts.push(x1,y1);
  const heat=style==='heat';if(heat)life=1;
  const C=bolt?['255,215,110','255,255,235',SP.glow]:style==='gaze'?['90,255,120','235,255,225',SP.green]:heat?['255,120,30','255,245,210',SP.fire]:['255,50,50','255,235,235',SP.red];
  return {u(dt){t+=dt;return t<life;},
    g(){
      const a=heat?Math.min(1,(life-t)*3)*(0.85+0.15*Math.sin(clock*60)):1-t/life;ctx.lineCap='round';ctx.lineJoin='round';
      ctx.beginPath();ctx.moveTo(pts[0],pts[1]);for(let i=2;i<pts.length;i+=2)ctx.lineTo(pts[i],pts[i+1]);
      if(heat){ctx.strokeStyle='rgba(255,70,10,'+(a*0.3).toFixed(2)+')';ctx.lineWidth=26*a;ctx.stroke();}
      ctx.strokeStyle='rgba('+C[0]+','+(a*0.55).toFixed(2)+')';ctx.lineWidth=(heat?14:9)*a+2;ctx.stroke();
      ctx.strokeStyle='rgba('+C[1]+','+a.toFixed(2)+')';ctx.lineWidth=2.4*a+0.6;ctx.stroke();
      const s=40*a;ctx.globalAlpha=a;ctx.drawImage(C[2],x1-s/2,y1-s/2,s,s);ctx.globalAlpha=1;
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
  let t=0,acc=0;const R=w.r,ph=grand(0,6.3);
  x=clamp(x,0,W);
  let human=false;
  for(const tk of tanks){
    const dx=Math.abs(tk.x-x);
    if(dx<R){award(tk,clamp(Math.round(w.d*(1-dx/R)*1.15),1,w.d),owner,x,w.key);if(!tk.ai)human=true;}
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
  for(const tk of tanks)if(Math.abs(tk.x-x)<18){award(tk,w.d,owner,x,w.key);if(!tk.ai)human=true;}
  vib(human?[50,30,80]:45);
}
function iceSpikes(x,r){
  [-1,-0.35,0.3,0.95].forEach(k=>{
    const cx=x+k*r*0.9+grand(-3,3),hh=grand(18,32);
    for(let i=Math.max(0,Math.ceil(cx-6));i<=Math.min(W,Math.floor(cx+6));i++){ground[i]=Math.max(H*0.12,ground[i]-hh*(1-Math.abs(i-cx)/6.5));ice[i]=1;bare[i]=1;}
  });
  terrDirty=true;
}
function teslaArcs(x,y,w,owner){
  const targets=[];let human=false;
  for(const tk of tanks){
    const d=Math.hypot(x-tk.x,y-(tk.y-12));
    if(d<w.arc){targets.push([tk.x,tk.y-14]);award(tk,clamp(Math.round(w.d*(1-d/w.arc)*1.15)+3,1,w.d),owner,x,w.key);fxSparks(tk.x,tk.y-12,10,240,2);if(!tk.ai)human=true;}
  }
  ents.push(mkBolts(x,y-4,targets));SFX.zap();vib(human?[40,30,40,30,120]:[30,30,30]);
}
/* instant straight shots: the laser burns a long tunnel, the thunderbolt blasts where it stops, the gaze passes through a little ground and leaves it whole */
function fireRay(t,w){
  const a=t.angle*Math.PI/180,dx=Math.cos(a),dy=-Math.sin(a),x0=pivX(t)+dx*BL,y0=pivY(t)+dy*BL;
  const bolt=w.ray==='bolt',gaze=w.ray==='gaze',heat=w.ray==='heat',lim=bolt?70:gaze?60:heat?170:80;
  let x=x0,y=y0,solid=0,since=0,hit=null;
  for(let i=0;i<1100;i++){
    x+=dx*2;y+=dy*2;
    if(x<-EXT||x>W+EXT||y<-H*1.2||y>H)break;
    for(const k of tanks)if(k!==t&&Math.hypot(x-k.x,y-(k.y-12))<16)hit=k;
    if(hit)break;
    if(y>=gy(x)){solid+=2;since+=2;if(since>=6){if(!gaze)carve(x,y,bolt?5.5:heat?8:4.5);if(heat)burnTrees(x,y,14);since=0;}if(solid>=lim)break;}
  }
  ents.push(mkRay(x0,y0,x,y,w.ray));
  if(bolt){
    explode(x,y,{r:w.r,d:w.d,boom:'pierce',key:w.key,cls:w.cls},t);
    ents.push(mkBolts(x,y-4,[]));flash=Math.max(flash,0.14);
    return;
  }
  SFX.impact(w.key,w.r);
  if(heat){
    // a held beam: the path glows and smokes, the end of it melts a pit
    const n=Math.max(2,Math.round(Math.hypot(x-x0,y-y0)/30));
    for(let i=0;i<n;i++){const k=i/n,px=x0+(x-x0)*k,py=y0+(y-y0)*k;P({type:'fire',sp:'fire',x:px,y:py,vy:rand(-50,-20),size:rand(10,18),life:rand(0.3,0.6)});}
    carve(x,y,12);fxExplosion(x,y,hit?26:16,'fire');
    hots.push({x,r:16,t:0,life:3});if(hots.length>14)hots.shift();
    if(hit){award(hit,w.d,t,x0,w.key);vib(hit.ai?60:[90,40,200]);}
    return;
  }
  if(gaze){
    fxExplosion(x,y,hit?22:12,'acid');
    if(hit){
      award(hit,w.d,t,x0,w.key);
      if(!hit.shield){
        hit.stone=3;
        floats.push({x:hit.x,y:hit.y-74,txt:'STONE',col:'#cfd3dc',t:0,sm:1});
        for(let i=0;i<10;i++)P({type:'debris',x:hit.x+rand(-18,18),y:hit.y-rand(4,28),vx:rand(-60,60),vy:rand(-90,-10),grav:G,size:rand(2,3.6),col:i%2?'#8a8a92':'#cfd3dc',life:rand(0.8,1.5)});
      }
      vib(hit.ai?60:[70,40,160]);
    }
    return;
  }
  fxExplosion(x,y,hit?20:12,'pierce');
  if(hit){award(hit,w.d,t,x0,w.key);vib(hit.ai?60:[70,40,160]);}
}
/* Seed of Yggdrasil: a smooth green mound with young trees on it */
function growHill(x,w,owner){
  x=clamp(x,0,W);
  const R=w.r,x0=Math.max(0,Math.ceil(x-R)),x1=Math.min(W,Math.floor(x+R));
  for(let i=x0;i<=x1;i++){
    const k=Math.min(1,(1-Math.abs(i-x)/R)/0.62),s=k*k*(3-2*k);      // flat on top, so a tank can stand there
    ground[i]=Math.max(H*0.14,ground[i]-56*s);
    if(s>0.06){bare[i]=0;ice[i]=0;}
  }
  terrDirty=true;
  const kinds=scene.flora.filter(f=>FLORA[f].b&&!FLORA[f].s);
  for(let k=0;k<3;k++){
    const tx=Math.round(clamp(x+(k-1)*R*0.42+rand(-5,5),2,W-2));
    if(trees.some(tr=>tr.alive&&Math.abs(tr.x-tx)<10))continue;
    const tr=mkTree(tx,false,kinds.length?pick(kinds):'round');
    tr.hT=tr.h;tr.h=3;trees.push(tr);
  }
  const y=gy(x);
  fxDust(x,y+20,8,20);
  for(let i=0;i<22;i++)P({type:'debris',x:x+rand(-R,R)*0.7,y:y+rand(0,30),vx:rand(-60,60),vy:rand(-190,-60),grav:G*0.5,drag:1.2,size:rand(2,3.6),col:i%3?'#5fbf4a':'#9be07a',life:rand(1,2),windy:1});
  for(let i=0;i<8;i++)P({type:'puff',img:tint('120,255,140'),x:x+rand(-R,R)*0.6,y:y+rand(0,24),vy:rand(-50,-20),size:10,grow:24,a:0.4,life:rand(0.6,1.2)});
  SFX.dirt();shake=Math.max(shake,4);
  // anything standing on the spot is lifted with the ground, and jolted
  let human=false;
  for(const tk of tanks){const ad=Math.abs(tk.x-x);if(ad<R*0.6){award(tk,clamp(Math.round(w.d*(1-ad/(R*0.6))*1.15),1,w.d),owner,x,w.key);if(!tk.ai)human=true;}}
  vib(human?[50,30,80]:45);
}
/* Eye of Ra: a beam from the sky that walks across the ground */
function mkSweep(x,dir,w,owner){
  let t=0,last=null,bx=x-dir*w.sweep/2;const done=[],x0=bx,warm=0.4,dur=0.95;
  return {
    u(dt){
      t+=dt;if(t<warm)return true;
      const k=Math.min(1,(t-warm)/dur);bx=clamp(x0+dir*w.sweep*k,3,W-3);
      if(last==null||Math.abs(bx-last)>=5){
        last=bx;const y=gy(bx);
        carve(bx,y+2,8);burnTrees(bx,y,18);
        P({type:'fire',sp:'fire',x:bx+rand(-4,4),y:y-2,vx:rand(-20,20),vy:rand(-120,-50),size:rand(12,20),life:rand(0.25,0.5)});
        fxSparks(bx,y,2,170,5);if(Math.random()<0.5)fxDebris(bx,y,1,170,true,true);
        SFX.sizzle();
      }
      for(const tk of tanks)if(done.indexOf(tk)<0&&Math.abs(tk.x-bx)<15){done.push(tk);award(tk,w.d,owner,bx-dir,w.key);vib(tk.ai?60:[70,40,160]);}
      shake=Math.max(shake,2.5);
      return k<1;
    },
    g(){
      const y=gy(bx),top=-H*1.2;
      if(t<warm){
        ctx.globalAlpha=0.35+0.35*Math.sin(clock*30);ctx.strokeStyle='#ffe08a';ctx.lineWidth=1.2;
        ctx.beginPath();ctx.moveTo(bx,top);ctx.lineTo(bx,y);ctx.stroke();
      }else{
        ctx.globalAlpha=0.55;ctx.fillStyle='rgba(255,170,60,.6)';ctx.fillRect(bx-9,top,18,y-top);
        ctx.globalAlpha=0.9;ctx.fillStyle='rgba(255,235,170,.9)';ctx.fillRect(bx-4,top,8,y-top);
        ctx.fillStyle='#fff';ctx.fillRect(bx-1.5,top,3,y-top);
        const s=70+Math.sin(clock*40)*8;ctx.drawImage(SP.glow,bx-s/2,y-s/2,s,s);
      }
      ctx.globalAlpha=1;
    }
  };
}
/* Excalibur: the blade stands in the ground, then light runs out along it both ways */
function mkSlash(x,w,owner){
  x=clamp(x,4,W-4);
  let t=0,cut=0;const done=[],R=w.r,sp=270,wait=0.35;
  explode(x,gy(x),{r:15,d:8,boom:'pierce',key:w.key,cls:w.cls},owner);
  return {
    u(dt){
      t+=dt;const d=Math.max(0,t-wait)*sp;
      if(t>wait){
        const step=d-cut>=12;if(step)cut=d;
        for(const s of [-1,1]){
          const fx=x+s*d;if(fx<2||fx>W-2)continue;
          const fy=gy(fx);
          if(step)carve(fx,fy+1,5);
          P({type:'spark',x:fx,y:fy-2,vx:s*rand(40,140),vy:rand(-170,-40),grav:G*0.6,life:rand(0.25,0.55),c:2});
          if(Math.random()<0.5)P({type:'fire',sp:'blue',x:fx,y:fy-rand(2,20),vy:rand(-60,-20),size:rand(10,18),life:rand(0.15,0.3)});
        }
        for(const tk of tanks){
          const ad=Math.abs(tk.x-x);
          if(done.indexOf(tk)<0&&ad<=d+10&&ad<R){done.push(tk);award(tk,clamp(Math.round(w.d*(1-ad/R*0.6)),1,w.d),owner,x,w.key);fxSparks(tk.x,tk.y-12,10,220,2);vib(tk.ai?60:[70,40,160]);}
        }
        if(Math.random()<dt*14)SFX.sizzle();
      }
      return d<R;
    },
    d(){
      const y=gy(x),a=clamp(1.6-t*1.6,0,1);if(a<=0)return;
      ctx.save();ctx.globalAlpha=a;ctx.translate(x,y+4);ctx.rotate(Math.PI/2);ctx.scale(1.5,1.5);drawShell(ctx,'excalibur',clock,0);ctx.restore();
    },
    g(){
      const y=gy(x),a=clamp(1-(t-wait)*1.2,0,1),k=Math.min(1,t/wait);
      ctx.globalAlpha=0.5*a*k;ctx.fillStyle='rgba(170,215,255,.8)';ctx.fillRect(x-5-k*5,-H,10+k*10,y+H);
      ctx.globalAlpha=0.9*a;const s=60+k*50;ctx.drawImage(SP.blue,x-s/2,y-s/2,s,s);
      const d=Math.max(0,t-wait)*sp;
      if(t>wait)for(const sgn of [-1,1]){const fx=clamp(x+sgn*d,0,W),fy=gy(fx);ctx.globalAlpha=0.85*(1-d/R);ctx.drawImage(SP.blue,fx-22,fy-30,44,44);}
      ctx.globalAlpha=1;
    }
  };
}
function castShield(t){
  t.shield=1;
  let tt=0;
  ents.push({u(dt){tt+=dt;return tt<0.8;},
    g(){const k=tt/0.8;ctx.globalAlpha=1-k;ctx.strokeStyle='#ffe9a8';ctx.lineWidth=3*(1-k)+1;ctx.beginPath();ctx.arc(t.x,t.y-14,20+k*60,0,TAU);ctx.stroke();ctx.globalAlpha=1;}});
  for(let i=0;i<14;i++){const a=rand(0,TAU);P({type:'spark',x:t.x+Math.cos(a)*30,y:t.y-14+Math.sin(a)*30,vx:Math.cos(a)*40,vy:Math.sin(a)*40-30,grav:-20,life:rand(0.4,0.9),c:5});}
  floats.push({x:t.x,y:t.y-74,txt:'SHIELD UP',col:t.col,t:0,sm:1});
}

/* Smashed: a ground slam. A wide bowl, a ring of rock spikes thrown up round it, and a heavy shock. */
function slam(x,y,w,o){
  x=clamp(x,0,W);const R=w.r,hy=y;y=Math.max(y,gy(x));
  carve(x,y+8,R*0.5);carve(x-R*0.42,y+4,R*0.36);carve(x+R*0.42,y+4,R*0.36);
  for(let k=0;k<7;k++){
    const side=k%2?1:-1,cx=x+side*R*grand(0.62,1.05),hh=grand(16,38),hw=grand(3.5,6);
    for(let i=Math.max(0,Math.ceil(cx-hw));i<=Math.min(W,Math.floor(cx+hw));i++){ground[i]=Math.max(H*0.12,ground[i]-hh*(1-Math.abs(i-cx)/(hw+0.5)));bare[i]=1;ice[i]=0;}
  }
  terrDirty=true;
  const gx=gy(x);
  fxExplosion(x,gx,R*0.7,'big');fxDust(x,gx,16,R*0.6);fxDebris(x,gx,40,360,true,true);
  for(let i=0;i<3;i++)P({type:'ring',x,y:gx-2,size:10+i*8,grow:R*3.2,a:0.75-i*0.2,life:0.45+i*0.1,rot:Math.PI/2,col:'#e8dcc4'});
  shake=Math.max(shake,14);flash=Math.max(flash,0.15);SFX.impact(w.key,R);scareFauna();burnTrees(x,gx,R*1.2);
  const human=hurt(x,Math.min(hy,gx),R+17,w.d,o,'heavy',w.key);vib(human?[120,40,220]:[90,40,90]);
}
/* WebShot: a strand that hits close to a tank pins it, so it cannot move on its next turn */
function webHit(x,y,w,o){
  for(const tk of tanks){
    if(!tk.shield&&Math.hypot(x-tk.x,y-(tk.y-12))<w.r+20){
      if(!tk.web)floats.push({x:tk.x,y:tk.y-80,txt:'WEBBED',col:'#f2f5fa',t:0,sm:1});
      tk.web=2;
    }
  }
  for(let i=0;i<8;i++)P({type:'debris',x,y,vx:rand(-80,80),vy:rand(-110,-20),grav:G*0.5,drag:1,size:rand(1.4,2.4),col:'#f2f5fa',life:rand(0.5,1)});
}
/* Thunder Strike: the spike charges, then a bolt as thick as a tree comes down on it */
function mkCallBolt(x,w,o){
  let t=0,hit=false;const charge=0.6,pts=[];x=clamp(x,4,W-4);
  SFX.charge(charge);
  return {
    u(dt){
      t+=dt;
      if(!hit&&t>=charge){
        hit=true;const y=gy(x);let px=x+rand(-30,30),py=-H*0.7;pts.push(px,py);
        while(py<y-20){px+=(x-px)*0.35+rand(-16,16);py+=rand(18,32);pts.push(px,py);}
        pts.push(x,y);
        explode(x,y,{r:w.r,d:w.d,boom:'pierce',key:w.key,cls:'beam'},o);
        teslaArcs(x,y,{arc:120,d:12,key:w.key},o);
        flash=Math.max(flash,0.28);shake=Math.max(shake,12);scorch.push({x,y,r:30});if(scorch.length>40)scorch.shift();terrDirty=true;
      }
      return t<charge+0.6;
    },
    g(){
      const y=gy(x);
      if(!hit){const k=t/charge,s=20+k*60;ctx.globalAlpha=0.3+0.5*k*(0.6+0.4*Math.sin(clock*50));ctx.drawImage(SP.blue,x-s/2,y-s/2-6,s,s);
        ctx.strokeStyle='rgba(200,230,255,'+(0.3*k).toFixed(2)+')';ctx.lineWidth=1;ctx.beginPath();ctx.moveTo(x,-H);ctx.lineTo(x,y);ctx.stroke();ctx.globalAlpha=1;return;}
      const a=clamp(1-(t-charge)/0.5,0,1);if(a<=0)return;
      ctx.lineCap='round';ctx.lineJoin='round';ctx.beginPath();ctx.moveTo(pts[0],pts[1]);for(let i=2;i<pts.length;i+=2)ctx.lineTo(pts[i],pts[i+1]);
      ctx.strokeStyle='rgba(120,170,255,'+(a*0.45).toFixed(2)+')';ctx.lineWidth=22*a;ctx.stroke();
      ctx.strokeStyle='rgba(200,225,255,'+(a*0.8).toFixed(2)+')';ctx.lineWidth=8*a;ctx.stroke();
      ctx.strokeStyle='rgba(255,255,255,'+a.toFixed(2)+')';ctx.lineWidth=3;ctx.stroke();
      const s=150*a;ctx.globalAlpha=a;ctx.drawImage(SP.blue,x-s/2,y-s/2,s,s);ctx.globalAlpha=1;
    }
  };
}
/* Kinetic Claws: three slashes in quick succession, each tearing the ground and hitting anything close */
function mkClaws(x,dir,w,o){
  let t=0,n=0;const marks=[];x=clamp(x,6,W-6);
  return {
    u(dt){
      t+=dt;
      while(n<w.claws&&t>=n*0.14){
        const y=gy(x),sx=x+dir*(n-1)*9;n++;
        for(let k=-3;k<=3;k++)carve(sx+k*3*dir,y-6+k*3,3.2);
        marks.push({x:sx,y,t:0,flip:n%2});
        fxSparks(sx,y-8,10,260,2);SFX.impact(w.key,w.r);
        for(const tk of tanks)if(Math.abs(tk.x-sx)<30&&Math.abs(tk.y-y)<42){award(tk,w.d,o,sx-dir,w.key);vib(tk.ai?30:[40,20,60]);}
        shake=Math.max(shake,4);
      }
      for(const m of marks)m.t+=dt;
      return t<w.claws*0.14+0.35;
    },
    g(){
      ctx.lineCap='round';
      for(const m of marks){
        const a=clamp(1-m.t/0.35,0,1);if(a<=0)continue;
        for(let i=-1;i<=1;i++){
          ctx.strokeStyle='rgba(190,235,255,'+a.toFixed(2)+')';ctx.lineWidth=3*a+0.5;ctx.beginPath();
          const s=m.flip?1:-1;ctx.moveTo(m.x-22*s+i*6,m.y-34);ctx.quadraticCurveTo(m.x+i*6,m.y-20,m.x+22*s+i*6,m.y+4);ctx.stroke();
        }
      }
    }
  };
}
/* Portal Drop: a rift opens on the ground and another high above it; a heavy core falls through */
function mkPortal(x,w,o){
  let t=0,dropped=false;x=clamp(x,6,W-6);const top=Math.max(-H*0.5,gy(x)-340);
  SFX.portal();
  return {
    u(dt){
      t+=dt;
      if(!dropped&&t>=0.55){
        dropped=true;
        spawn.push(mkProj({x,y:top+6,vx:0,vy:260,w:kidOf(w),kind:'portalcore',owner:o,age:1,child:true}));
      }
      return t<1.1;
    },
    g(){
      const k=Math.min(1,t/0.3)*clamp((1.1-t)/0.3,0,1),gyx=gy(x);
      for(const yy of [top,gyx-4]){
        ctx.globalAlpha=0.85*k;ctx.drawImage(SP.purple,x-40,yy-24,80,48);
        ctx.strokeStyle='rgba(120,210,255,'+(0.9*k).toFixed(2)+')';ctx.lineWidth=2;
        for(let i=0;i<3;i++){ctx.beginPath();ctx.ellipse(x,yy,(18-i*5)*k,(6-i*1.6)*k,0,clock*6+i,clock*6+i+4.4);ctx.stroke();}
      }
      ctx.globalAlpha=1;
    }
  };
}
/* Sonic Pulse: three shock rings, each wider and weaker, each shoving tanks away */
function mkSonic(x,y,w,o){
  let t=0,n=0;const R=[42,72,104],D=[w.d,Math.round(w.d*0.72),Math.round(w.d*0.5)];
  return {u(dt){
    t+=dt;
    while(n<w.rings&&t>=n*0.17){
      for(let i=0;i<2;i++)P({type:'ring',x,y,size:8,grow:R[n]*2.6,a:0.75,life:0.42,rot:0,col:'#d8ecff',round:1});
      hurt(x,y,R[n],D[n],o,'status',w.key);knockback(x,R[n]+10,14);
      SFX.impact(w.key,R[n]*0.5);shake=Math.max(shake,5);n++;
    }
    return n<w.rings;
  }};
}

/* A thunderstorm strike between turns. It comes down either on a tank or on open ground. */
function mkStrike(x){
  let t=0,hit=false;const warn=0.3,pts=[];
  x=clamp(x,4,W-4);
  return {
    u(dt){
      t+=dt;
      if(!hit&&t>=warn){
        hit=true;
        const y=gy(x);let px=x+rand(-50,50),py=-H*0.6;pts.length=0;pts.push(px,py);
        while(py<y-26){px+=(x-px)*0.3+rand(-18,18);py+=rand(16,30);pts.push(px,py);}
        pts.push(x,y);
        let struck=null;
        for(const tk of tanks)if(Math.abs(tk.x-x)<20&&!struck)struck=tk;
        if(struck){
          award(struck,Math.round(grand(8,14)),null,x,null,true);
          fxSparks(struck.x,struck.y-14,22,300,2);
          floats.push({x:struck.x,y:struck.y-78,txt:'LIGHTNING',col:'#dfeaff',t:0,sm:1});
        }else{
          carve(x,y,12);fxDebris(x,y,10,230,true,true);fxSparks(x,y,14,260,2);
          fires.push({x,t:0,life:rand(1.2,2.2),s:0.7});if(fires.length>14)fires.splice(0,fires.length-14);
        }
        scorch.push({x,y:gy(x),r:20});if(scorch.length>40)scorch.shift();terrDirty=true;
        hots.push({x,r:16,t:0,life:2});if(hots.length>14)hots.shift();
        flash=Math.max(flash,0.4);shake=Math.max(shake,8);scareFauna();SFX.strike();
        vib(struck?[90,40,220]:[30,30,60]);
      }
      return t<warn+0.6;
    },
    g(){
      if(!hit){ctx.globalAlpha=0.25+0.25*Math.sin(clock*40);ctx.drawImage(SP.blue,x-26,gy(x)-40,52,52);ctx.globalAlpha=1;return;}
      const a=clamp(1-(t-warn)/0.45,0,1);if(a<=0)return;
      ctx.lineCap='round';ctx.lineJoin='round';ctx.beginPath();ctx.moveTo(pts[0],pts[1]);
      for(let i=2;i<pts.length;i+=2)ctx.lineTo(pts[i],pts[i+1]);
      ctx.strokeStyle='rgba(150,190,255,'+(a*0.55).toFixed(2)+')';ctx.lineWidth=9;ctx.stroke();
      ctx.strokeStyle='rgba(255,255,255,'+a.toFixed(2)+')';ctx.lineWidth=2.4;ctx.stroke();
      const s=90*a;ctx.globalAlpha=a;ctx.drawImage(SP.blue,x-s/2,gy(x)-s/2,s,s);ctx.globalAlpha=1;
    }
  };
}
/* decided once per turn change; the harder it rains past STORMY, the likelier a strike */
function stormStrike(){
  if(rainVal<STORMY)return false;
  if(grnd()>=clamp((rainVal-40)/200,0,0.3))return false;
  const x=grnd()<0.3?tanks[grnd()<0.5?0:1].x+grand(-6,6):grand(30,W-30);
  ents.push(mkStrike(x));
  return true;
}

/* ---------- firing and projectile physics ---------- */
function mkProj(o){
  return Object.assign({age:0,bounces:0,child:false,delay:0,drill:false,drillT:0,lastC:0,spin:rand(0,6),squash:0,trail:[],ringT:0,
    gen:0,splitT:0,hops:0,tint:0,rolling:false,stuck:false,fuse:null,hm:0,hmAfter:0,hmSp:260,safe:0,
    run:false,burrowing:false,cleaving:false,cleft:false,plunged:false,drops:0,dropT:0.1,discHits:0,pierced:false},o);
}
/* Gravity, wind and rain on anything in free flight. The real shot, the CPU's trial shots and the aim guide
   all go through here, so they agree. Each weapon class feels the weather differently: energy not at all,
   heavy shells are dragged down hardest by rain, light and slow ones are pushed furthest by wind. */
function airPush(o,w,dt,plunged){
  const c=CLASSES[w.cls]||CLASSES.shell;
  o.vy+=GV*dt*(plunged?2.4:(w.lowg||1));
  if(!plunged&&!w.nowind)o.vx+=wind*c.wind*dt;
  if(rainVal>0&&c.rain>0){const k=rainVal*c.rain;o.vx-=o.vx*RAIN_DRAG*k*dt;o.vy+=RAIN_DROP*k*dt;}
}
/* muzzle flash colour for weapons that are not plain fire */
const MUZ={needle:'blue',comet:'blue',frost:'blue',tesla:'blue',emp:'blue',orbital:'blue',mjolnir:'blue',gungnir:'blue',trident:'blue',excalibur:'blue',keraunos:'blue',
  laser:'red',hole:'purple',phantom:'purple',pandora:'purple',medusa:'green',scarab:'green',arccore:'fire',disc:'blue',thunderstrike:'blue',claws:'blue',portal:'purple',sonic:'blue',webshot:'blue'};
const MUZDIRT={mud:1,wall:1,acid:1,seed:1,serpent:1};
function fire(){
  if(state!=='aim')return;
  const t=tanks[cur];
  if(mode.net){t.x=t.tx;t.y=gy(t.x);t.tilt=slopeAt(t.x);t.fall=0;}       // both phones start a linked shot from exactly the same stance
  if(Math.abs(t.x-t.tx)>0.5||!t.weapons.length)return;
  const key=t.weapons.splice(t.sel,1)[0];
  t.sel=Math.min(t.sel,Math.max(0,t.weapons.length-1));
  const w=WEAPONS[key],sp=speedOf(t.power,w),n=w.count||1,px=pivX(t),py=pivY(t);
  t.st.shots++;t.st.used[key]=1;if(mode.net)NET.lastKey=key;if(w.pack==='myth')t.st.myth++;
  if(w.self)castShield(t);
  else if(w.hitscan)fireRay(t,w);
  else for(let i=0;i<n;i++){
    const a=(t.angle+(i-(n-1)/2)*(w.spread||5))*Math.PI/180,s=sp*(n>3?grand(w.tight?0.993:0.95,w.tight?1.007:1.05):1);
    const p=mkProj({x:px+Math.cos(a)*BL,y:py-Math.sin(a)*BL,vx:Math.cos(a)*s,vy:-Math.sin(a)*s,w,kind:key,owner:t});
    if(w.homing){p.hm=w.homing;p.hmAfter=0.45;p.hmSp=270;}
    if(w.boomerang){p.dir0=p.vx>=0?1:-1;p.vx0=Math.abs(p.vx);}
    if(w.fuse)p.fuse=w.fuse;
    projs.push(p);
  }
  const a=t.angle*Math.PI/180,mx=px+Math.cos(a)*(BL+3),my=py-Math.sin(a)*(BL+3),dx=Math.cos(a),dy=-Math.sin(a);
  if(w.self){/* nothing leaves the barrel */}
  else if(MUZDIRT[key]){
    for(let i=0;i<7;i++)P({type:'puff',sp:'dust',x:mx,y:my,vx:dx*rand(20,120)+rand(-20,20),vy:dy*rand(20,120)+rand(-20,20),drag:3,size:8,grow:22,a:0.6,life:rand(0.5,1)});
    for(let i=0;i<6;i++)P({type:'debris',x:mx,y:my,vx:dx*rand(60,220)+rand(-40,40),vy:dy*rand(60,220)+rand(-40,40),grav:G,size:rand(2,4),col:key==='acid'?'#6ee04a':key==='seed'||key==='serpent'?'#5fbf4a':scene.bareTop,life:1.2});
  }else{
    const sp2=MUZ[key]||'fire',cool=sp2==='blue';
    for(let i=0;i<5;i++)P({type:'fire',sp:sp2,x:mx+dx*i*4,y:my+dy*i*4,vx:dx*rand(60,170),vy:dy*rand(60,170),drag:6,size:rand(13,24),life:rand(0.12,0.26)});
    if(!w.hitscan)for(let i=0;i<7;i++)P({type:'puff',sp:'smoke',x:mx,y:my,vx:dx*rand(20,120)+rand(-15,15),vy:dy*rand(20,120)+rand(-15,15),drag:3,grav:-10,size:8,grow:28,a:0.5,life:rand(0.6,1.3),windy:1});
    fxSparks(mx,my,4,120,cool?2:0);
  }
  const heavy=key==='thumper'||key==='nuke'||key==='mjolnir'||key==='anvil'||key==='smashed';
  if(!w.self){fxDust(t.x,t.y,4,11);t.recoil=1;t.rockV+=-Math.cos(a)*(heavy?1.4:0.95);shake=Math.max(shake,heavy?4.5:2.5);}
  floats.push({x:t.x,y:t.y-52,txt:w.name,col:'#fff',t:0,sm:1});
  state='fly';ai=null;pause=0;drag=false;
  clearTimeout(bannerT);$('banner').style.opacity='0';
  SFX.fire(key);
  vib(t.ai?15:(heavy?55:35));
  refreshUI();
}
/* the weapon's own finale; children and plain shells just explode */
function detonate(p){
  const w=p.w,x=p.x,y=p.y,o=p.owner,dir=p.vx>=0?1:-1;
  if(p.child){explode(x,y,p.kind==='star'?{r:w.r,d:w.d,boom:'star',tint:STAR[p.tint%8],key:w.key,cls:w.cls}:w,o);return;}
  SFX.hit(w.key);
  if(w.quake){ents.push(mkQuake(x,w,o));return;}
  if(w.wall){raiseWall(x,w,o);return;}
  if(w.spikes){explode(x,y,w,o);iceSpikes(x,w.r);return;}
  if(w.pool){explode(x,y,w,o);ents.push(mkPool(x,w.pool,o,w));return;}
  if(w.arc){explode(x,y,{r:w.r,d:8,boom:'pierce',cls:w.cls},o);teslaArcs(x,y,w,o);return;}
  if(w.vortex){ents.push(mkVortex(x,Math.min(y,gy(x))-12,w,o));SFX.voidIn();return;}
  if(w.twist){ents.push(mkTwister(clamp(x,5,W-5),dir,w,o));return;}
  if(w.pulse){
    const sonic=w.boom==='sonic';
    fxExplosion(x,y,w.r,sonic?'sonic':'emp');if(!sonic)SFX.emp();
    const human=hurt(x,y,w.r,w.d,o,w.cls,w.key);if(w.knock)knockback(x,w.r,w.knock);
    vib(human?[60,30,120]:60);return;
  }
  if(w.chain){
    const f=w.chainFire;
    ents.push(mkChain(x,dir,w.chain,f?32:30,{r:w.r,d:w.d,boom:'fire',key:w.key,cls:w.cls},o,f?0.11:0.13,f?flamePillar:null));return;
  }
  if(w.geyser){
    const n=w.geyser;
    ents.push(mkChain(clamp(x-(n-1)*15,2,W-2),1,n,30,{r:w.r,d:w.d,boom:'water',knock:w.knock,key:w.key,cls:w.cls},o,0.09));return;
  }
  if(w.hop){explode(x,y,{r:w.r+8,d:w.d+6,boom:'fire',cls:w.cls},o);return;}
  if(w.thunder){
    explode(x,y,w,o);
    ents.push(mkBolts(x+rand(-40,40),-H*0.5,[[x,y]]));flash=Math.max(flash,0.3);SFX.thunder();
    teslaArcs(x,y,{arc:w.thunder,d:16,key:w.key},o);return;
  }
  if(w.grow){growHill(x,w,o);return;}
  if(w.sweep){ents.push(mkSweep(clamp(x,4,W-4),dir,w,o));SFX.lock();return;}
  if(w.slash){ents.push(mkSlash(x,w,o));return;}
  if(w.disc){fxSparks(x,y,10,180,2);fxDust(x,y,3,9);SFX.impact(w.key,6);return;}      // a spent disc just drops; only clean hits score
  if(w.slam){slam(x,y,w,o);return;}
  if(w.web){explode(x,y,w,o);webHit(x,y,w,o);return;}
  if(w.callbolt){ents.push(mkCallBolt(x,w,o));SFX.lock();return;}
  if(w.claws){ents.push(mkClaws(x,dir,w,o));return;}
  if(w.portal){ents.push(mkPortal(x,w,o));return;}
  if(w.rings){explode(x,y,{r:w.r,d:Math.round(w.d*0.6),boom:'sonic',key:w.key,cls:'status'},o);ents.push(mkSonic(x,y,w,o));return;}
  explode(x,y,w,o);
}
function doSplit(p){
  const w=p.w,n=w.split,kind=w.kids[Math.min(p.gen,w.kids.length-1)];
  for(let i=0;i<n;i++){
    let vx,vy;
    if(w.radial){const a=i/n*TAU+grand(0,0.3);vx=p.vx*0.35+Math.cos(a)*w.radial;vy=p.vy*0.35+Math.sin(a)*w.radial-40;}
    else{vx=p.vx+(i-(n-1)/2)*(p.gen?30:38);vy=p.vy+grand(-12,12)-(p.gen?40:0);}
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
/* things that land and then run along the ground toward the enemy */
function startRun(p,speed,life){
  p.rolling=p.run=true;p.rt=0;p.rmax=life;
  p.rv=((enemyOf(p.owner).x>=p.x)?1:-1)*speed;p.y=gy(p.x)-4;p.vx=p.rv;p.vy=0;
}
function impact(p,tk){
  const w=p.w,o=p.owner;
  if(p.child){
    if(!tk&&w.kidRunner&&!p.rolling){startRun(p,w.kidRunner,1.5);return true;}
    detonate(p);return false;
  }
  if(w.disc){
    if(tk===o){fxSparks(p.x,p.y,8,160,2);SFX.impact(w.key,6);return false;}       // caught on the way back
    if(tk){
      // a clean hit: 50 points, then it rebounds and curves back for another, up to three in all
      award(tk,w.d,o,p.x,w.key);p.discHits++;fxSparks(p.x,p.y,16,280,2);SFX.impact(w.key,w.r);vib(tk.ai?30:[50,20,90]);
      if(p.discHits>=w.disc)return false;
      p.vx=(p.x>=tk.x?1:-1)*grand(190,240);p.vy=-grand(230,280);p.safe=0.3;
      p.hm=3.4;p.hmAfter=p.age+0.38;p.hmSp=310;p.bounces=0;return true;
    }
  }
  if(!tk&&w.pierce&&!p.pierced){
    // an arrow keeps going through the ground for a short way before it bursts
    const sp=Math.hypot(p.vx,p.vy)||1;p.vx=p.vx/sp*320;p.vy=p.vy/sp*320;
    p.pierced=p.drill=true;p.drillT=0.075;p.drillR=3.4;p.lastC=9;fxSparks(p.x,p.y,3,140,0);return true;
  }
  if(!tk&&w.runner&&!p.rolling){startRun(p,w.runner,1.6);SFX.thud();fxDust(p.x,p.y,4,10);return true;}
  if(!tk&&w.burrow&&!p.burrowing){
    p.burrowing=true;p.bd=0;p.dir=(enemyOf(o).x>=p.x)?1:-1;p.lastC=9;
    fxDust(p.x,p.y,5,12);fxDebris(p.x,p.y,8,170,true,true);SFX.thud();return true;
  }
  if(!tk&&w.cleave&&!p.cleft){
    // level the cut out a little and keep enough speed to come out the far side
    const d0=p.vx>=0?1:-1;p.vy=Math.min(p.vy,Math.abs(p.vx)*0.5);
    const sp=Math.hypot(p.vx,p.vy);
    if(sp<1){p.vx=d0*200;p.vy=0;}else if(sp<200){p.vx*=200/sp;p.vy*=200/sp;}
    p.cleft=p.cleaving=true;p.solid=0;p.airD=0;p.lastC=9;SFX.crack();return true;
  }
  if(!tk&&w.hop&&p.hops<w.hop-1){
    explode(p.x,p.y,{r:w.r,d:w.d,boom:'pop',cls:w.cls},o);p.hops++;p.vx=0;p.vy=-150;p.y=gy(p.x)-4;p.age=0.4;return true;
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
    const kid=kidOf(w),vx=(w.rainVx||0)*o.face,vy=250,gap=w.rainGap||26;
    if(w.rainQuake)ents.push(mkQuake(p.x,{r:120,d:8},o));
    for(let i=0;i<w.rain;i++){
      const tx=clamp(p.x+(i-(w.rain-1)/2)*gap+grand(-6,6),5,W-5),hgt=gy(tx)+40,tf=(-vy+Math.sqrt(vy*vy+2*GV*hgt))/GV;
      spawn.push(mkProj({x:tx-vx*tf,y:-40,vx,vy,w:kid,kind:w.child,owner:o,age:1,child:true,delay:0.3+i*0.13}));
    }
    return false;
  }
  if(w.plane){
    for(let i=0;i<10;i++)P({type:'puff',img:tint('110,220,130'),x:p.x+rand(-6,6),y:p.y-4,vx:rand(-14,14),vy:rand(-50,-15),grav:-10,size:8,grow:26,a:0.55,life:rand(1,2.2),windy:1});
    ents.push(mkPlane(p.x,w,o));vib(12);return false;
  }
  if(w.beam){ents.push(mkBeam(p.x,w,o));SFX.lock();vib(12);return false;}
  if(w.fount){explode(p.x,p.y,{r:14,d:6,boom:'pop',cls:w.cls},o);ents.push(mkFount(p.x,w,o));return false;}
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
      carve(p.x,p.y,p.drillR||9);p.lastC=0;
      const sx=clamp(p.x,0,W),sy=gy(sx);
      if(!p.drillR){fxDust(sx,sy,1,9);if(Math.random()<0.7)fxDebris(sx,sy,1,170,true,true);SFX.drill();vib(6);shake=Math.max(shake,1.2);}
    }
    const e=enemyOf(p.owner),near=Math.hypot(p.x-e.x,p.y-(e.y-12))<21;
    if(p.drillT<=0||near||p.x<0||p.x>W||p.y>FLOOR-4){detonate(p);return false;}
    return true;
  }
  if(p.burrowing){
    const e=enemyOf(p.owner),st=140*dt;
    p.x+=p.dir*st;p.bd+=st;p.lastC+=st;p.vx=p.dir*140;p.vy=0;
    if(p.x<4||p.x>W-4||p.bd>=w.burrow||Math.abs(p.x-e.x)<5){p.x=clamp(p.x,4,W-4);p.y=gy(p.x);detonate(p);return false;}
    p.y=gy(p.x)+10;
    if(p.lastC>=10){
      p.lastC=0;const sy=gy(p.x);
      fxDust(p.x,sy,1,8);if(Math.random()<0.6)fxDebris(p.x,sy,1,150,true,true);
      SFX.drill();vib(6);shake=Math.max(shake,1.4);
    }
    return true;
  }
  if(p.rolling&&p.run){
    p.rt+=dt;
    const nx=p.x+p.rv*dt;
    if(nx<2||nx>W-2||gy(nx)<p.y-14||p.rt>p.rmax){detonate(p);return false;}     // a sheer wall stops it
    p.x=nx;p.y=gy(nx)-4;p.vx=p.rv;p.vy=0;
    if(Math.random()<0.1)P({type:'puff',sp:'dust',x:p.x,y:p.y+4,size:4,grow:10,a:0.35,life:rand(0.3,0.6)});
    for(const t of tanks)if(t!==p.owner&&Math.hypot(p.x-t.x,p.y-(t.y-12))<20){detonate(p);return false;}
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
  }else if(!p.cleaving){
    if(w.plunge&&!p.plunged&&p.vy>=0&&p.age>0.2){
      p.plunged=true;p.vx=0;p.vy=40;SFX.bounce();
      P({type:'ring',x:p.x,y:p.y,size:6,grow:70,a:0.7,life:0.35,rot:Math.PI/2,col:'#ffd9a0'});
    }
    airPush(p,w,dt,p.plunged);
  }
  if(w.boomerang&&p.vy>0){p.vx-=p.dir0*420*dt;if(p.vx*p.dir0<-p.vx0*1.1)p.vx=-p.dir0*p.vx0*1.1;}
  p.x+=p.vx*dt;p.y+=p.vy*dt;
  if(p.x<-EXT-40||p.x>W+EXT+40||p.y>H+60)return false;
  if(p.age>12){detonate(p);return false;}
  if(p.gen>0&&p.splitT>0)p.splitT-=dt;
  if(w.split&&p.gen<(w.gens||1)&&(p.gen===0?(p.vy>0&&p.age>0.25):p.splitT<=0)){doSplit(p);return false;}
  if(w.dropper&&!p.child&&p.age>0.35&&p.drops<9){
    p.dropT-=dt;
    if(p.dropT<=0){
      p.dropT=w.dropper;p.drops++;
      spawn.push(mkProj({x:p.x,y:p.y+5,vx:p.vx*0.2,vy:30,w:kidOf(w),kind:w.child,owner:p.owner,age:1,child:true,safe:0.2}));SFX.tick();
    }
  }
  const hr=w.ghost?22:16;
  if(p.safe>0)p.safe-=dt;
  else for(const t of tanks){
    if((t!==p.owner||p.age>0.35)&&Math.hypot(p.x-t.x,p.y-(t.y-12))<hr)return impact(p,t);
  }
  if(w.ghost){
    if(p.y>=FLOOR-3){detonate(p);return false;}
    return true;
  }
  if(p.cleaving){
    const st=Math.hypot(p.vx,p.vy)*dt;
    if(p.y>=FLOOR-3||p.solid>90){detonate(p);return false;}
    if(p.y>=gy(p.x)){
      p.solid+=st;p.airD=0;p.lastC+=st;
      if(p.lastC>=6){
        carve(p.x,p.y,9);p.lastC=0;
        const sx=clamp(p.x,0,W),sy=gy(sx);
        fxSparks(p.x,p.y,2,150,5);if(Math.random()<0.6)fxDebris(sx,sy,1,170,true,true);
        SFX.drill();vib(6);
      }
    }else{p.airD+=st;if(p.airD>20)p.cleaving=false;}
    return true;
  }
  if(p.y>=gy(p.x))return impact(p,null);
  return true;
}

/* ---------- AI ---------- */
function sim(t,a,pw,w){
  const r=a*Math.PI/180,sp=speedOf(pw,w),e=enemyOf(t),dt=1/60,hr=w.ghost?22:16;
  let x=pivX(t)+Math.cos(r)*BL,y=pivY(t)-Math.sin(r)*BL,pl=false;
  const o={vx:Math.cos(r)*sp,vy:-Math.sin(r)*sp},d0=o.vx>=0?1:-1,v0=Math.abs(o.vx);
  for(let i=0;i<1100;i++){
    if(w.plunge&&!pl&&o.vy>=0&&i>12){pl=true;o.vx=0;o.vy=40;}
    airPush(o,w,dt,pl);
    if(w.boomerang&&o.vy>0){o.vx-=d0*420*dt;if(o.vx*d0<-v0*1.1)o.vx=-d0*v0*1.1;}
    x+=o.vx*dt;y+=o.vy*dt;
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
  if(w.self){ai={a:Math.round(t.angle),pw:Math.round(t.power),t:0};refreshUI();return;}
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
  turnNo++;
  for(const t of tanks){if(t.stone>0)t.stone--;if(t.web>0)t.web--;}
  if(!tanks[0].weapons.length&&!tanks[1].weapons.length){
    if(mode.net&&!netTurnReady(true))return;       // a linked guest waits here for the host's final state
    finishMatch();return;
  }
  cur=1-cur;if(!tanks[cur].weapons.length)cur=1-cur;
  tanks[cur].shield=0;          // a shield lasts through the other side's turn
  wind=newWind();newRain();updateHud();setAmb();
  if(stormStrike()){state='storm';pause=0;showBanner('THUNDERSTORM','#dfeaff');return;}
  beginTurn();
}
function beginTurn(){
  if(mode.net&&!netTurnReady(false))return;
  state='aim';refreshUI();setAmb();
  const t=tanks[cur];
  if(t.ai){aiPlan();showBanner('CPU TURN',t.col);}
  else{
    SFX.turn();vib(12);
    showBanner(mode.net?(cur===NET.me?'YOUR TURN':"RIVAL'S TURN"):mode.ai?'YOUR TURN':t.name.toUpperCase(),t.col);
  }
}
function finishMatch(){
  state='over';updateHud();setAmb();
  const a=tanks[0],b=tanks[1],tt=$('ovT'),me=mode.net?tanks[NET.me]:a;
  if(a.score===b.score){tt.textContent='Draw!';tt.style.color='#fff';SFX.turn();}
  else{
    const w=a.score>b.score?a:b,mine=mode.net?w===me:!w.ai;
    tt.textContent=w.name==='You'?'You win!':w.name+' wins!';tt.style.color=w.col;
    if(mine){SFX.win();vib([50,60,50,60,50,60,220]);}else{SFX.lose();vib([200,80,200]);}
  }
  $('ovP').textContent=a.name+' '+a.score+'  ·  '+b.name+' '+b.score+'  ·  '+scene.name;
  for(const t of tanks)t.shown=t.score;updateHud();
  renderOver(settleMatch());
  netOverUi();
  $('over').classList.remove('hide');
}

/* everything that keeps moving whether or not a match is on */
function ambient(dt){
  for(const c of clouds){
    c.x+=(wind*0.22+5*c.v)*dt;const w=250*c.s;
    if(c.x>W+EXT)c.x=-EXT-w;else if(c.x<-EXT-w)c.x=W+EXT;
  }
  updFauna(dt);updWeather(dt);updRain(dt);updEvents(dt);
  for(const t of tanks){if(t.popT>0)t.popT-=dt;if(t.gainT>0)t.gainT-=dt;}
  for(const f of flies){f.x+=Math.sin(clock*0.7+f.ph)*12*dt;f.y+=Math.cos(clock*0.9+f.ph*1.7)*9*dt;}
  for(const tr of trees){
    if(!tr.alive||tr.fixed)continue;
    if(tr.hT&&tr.h<tr.hT)tr.h=Math.min(tr.hT,tr.h+dt*45);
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

/* One fixed step of everything that decides how a turn turns out. It never looks at the clock or at effects,
   so the same inputs give the same result on any phone. */
function simStep(){
  const dt=STEP;
  let settled=true;
  for(const t of tanks){
    if(t.air){stepAir(t,dt);settled=false;continue;}
    if(Math.abs(t.x-t.tx)>0.5){
      const s=Math.sign(t.tx-t.x)*Math.min(Math.abs(t.tx-t.x),70*dt);t.x+=s;t.y=gy(t.x);settled=false;
      if(Math.random()<0.4)fxDust(t.x-Math.sign(s)*20,t.y,1,7);
    }else{
      t.x=t.tx;const g=gy(t.x);
      if(t.y<g-0.5){const d=Math.min(g-t.y,260*dt);t.y+=d;t.fall+=d;settled=false;}
      else{
        t.y=g;
        if(t.fall>6){fxDust(t.x,t.y,5,13);SFX.thud();vib(20);shake=Math.max(shake,Math.min(5,t.fall/8));t.rockV+=Math.random()-0.5;}
        t.fall=0;
      }
    }
    t.tilt+=(slopeAt(t.x)-t.tilt)*Math.min(1,dt*10);
    t.rockV+=(-t.rock*90-t.rockV*9)*dt;t.rock+=t.rockV*dt;
    if(t.hit>0)t.hit-=dt;
    if(t.shieldHit>0)t.shieldHit-=dt;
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
  if(projs.length){
    const keep=[],sub=4,h=dt/sub;
    for(const p of projs){
      let alive=true;
      for(let i=0;i<sub&&alive;i++)alive=stepProj(p,h);
      if(alive)keep.push(p);
    }
    projs=keep.concat(spawn);spawn=[];
  }
  if(ents.length)ents=ents.filter(e=>e.u(dt));
  if(spawn.length){projs=projs.concat(spawn);spawn=[];}
  if((state==='fly'||state==='storm')&&!projs.length&&!booms.length&&!ents.length&&settled){
    pause+=dt;
    if(pause>(state==='storm'?0.3:0.55)){if(state==='storm')beginTurn();else endTurn();}
  }
}
/* Everything that is only for show, once per drawn frame: trails, spin, the camera, particles, weather, HUD. */
function frameFx(dt){
  clock+=dt;
  let top=0;
  for(const p of projs){
    if(p.delay>0)continue;
    if(!p.rolling)p.spin+=dt*(p.vx>=0?1:-1)*(8+Math.hypot(p.vx,p.vy)*0.02);
    if(p.squash>0)p.squash-=dt;
    if(!p.drill&&!p.stuck&&!p.rolling&&!p.burrowing){
      shellTrail(p);
      const n=STREAK[p.kind];
      if(n){p.trail.push(p.x,p.y);if(p.trail.length>n*2)p.trail.splice(0,2);}
      top=Math.min(top,p.y-46);
    }
  }
  if(projs.length)whistle();else whistleStop();
  for(const t of tanks)if(t.air)top=Math.min(top,t.y-50);       // the camera pulls back to keep a thrown tank in view
  const tz=clamp(H/(H-top),ZMIN,1);
  cam.z+=(tz-cam.z)*Math.min(1,dt*(tz<cam.z?7:2.2));
  ambient(dt);
  hudTick(dt);
}
/* one step and one frame together; the tests and the hooks drive the game with this */
function update(dt){simStep();frameFx(dt);}
