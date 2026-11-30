/* ---------- rendering ---------- */
function worldTf(par){
  const z=1-(1-cam.z)*par;
  ctx.setTransform(scale,0,0,scale,0,0);
  ctx.translate(W/2+shx*par,H+shy*par);ctx.scale(z,z);ctx.translate(-W/2,-H);
}
/* The tank: a low, sloped composite hull on articulated tracks, a wedge turret and a long barrel with coil
   rings, with faint energy accents. Drawn facing +x in its own units (pivot 24 up, barrel 30 long); callers
   scale by TS. o: {aim (radians, measured against the hull), recoil 0..1, wheel phase, dmg, night, stone, face} */
const GLOWC='110,243,255';
function paintTank(c,col,o){
  const k=(o.recoil||0)*6,wp=o.wheel||0;
  // barrel first, so the turret covers its root
  c.save();c.translate(0,-24);c.rotate(-o.aim);
  let g=c.createLinearGradient(0,-3,0,3);g.addColorStop(0,'#c9d0da');g.addColorStop(0.5,'#5f6672');g.addColorStop(1,'#23272f');
  c.fillStyle=g;c.fillRect(2-k,-1.9,28,3.8);
  c.fillStyle='#3a3f49';c.fillRect(2-k,-2.8,10,5.6);
  c.fillStyle='#1a1d23';c.fillRect(25.5-k,-2.6,4.8,5.2);c.fillStyle='#4a505c';c.fillRect(26.6-k,-2.6,1,5.2);c.fillRect(28.4-k,-2.6,1,5.2);
  c.strokeStyle='rgba('+GLOWC+',.75)';c.lineWidth=0.8;c.beginPath();c.moveTo(15-k,-1.9);c.lineTo(15-k,1.9);c.moveTo(19-k,-1.9);c.lineTo(19-k,1.9);c.stroke();
  c.fillStyle='rgba(255,255,255,.28)';c.fillRect(2-k,-1.9,28,0.9);
  c.restore();
  c.save();c.scale(o.face||1,1);
  // tracks
  c.beginPath();c.moveTo(-24,0);c.lineTo(22,0);c.quadraticCurveTo(29,-1,29,-6);c.lineTo(25,-11);c.lineTo(-25,-11);c.lineTo(-29,-6);c.quadraticCurveTo(-29,-1,-24,0);c.closePath();
  g=c.createLinearGradient(0,-11,0,0);g.addColorStop(0,'#3b3f48');g.addColorStop(1,'#0b0c10');c.fillStyle=g;c.fill();
  c.strokeStyle='#050608';c.lineWidth=0.9;c.stroke();
  const off=((wp%3.4)+3.4)%3.4;
  c.strokeStyle='rgba(140,148,162,.5)';c.lineWidth=0.9;c.beginPath();
  for(let x=-23+off;x<22;x+=3.4){c.moveTo(x,-0.4);c.lineTo(x,0.9);}
  c.stroke();
  [[-24,-5.6,3.6],[24,-5.6,3.6]].concat([-16,-8,0,8,16].map(x=>[x,-4.4,2.9])).forEach(q=>{
    c.fillStyle='#16181d';c.beginPath();c.arc(q[0],q[1],q[2],0,TAU);c.fill();
    c.fillStyle='#6f7685';c.beginPath();c.arc(q[0],q[1],q[2]*0.42,0,TAU);c.fill();
    c.strokeStyle='rgba(150,156,170,.6)';c.lineWidth=0.6;c.beginPath();c.moveTo(q[0]-Math.cos(wp)*q[2]*0.8,q[1]-Math.sin(wp)*q[2]*0.8);c.lineTo(q[0]+Math.cos(wp)*q[2]*0.8,q[1]+Math.sin(wp)*q[2]*0.8);c.stroke();
  });
  // side skirt over the top run of the track, with a thin energy strip
  c.fillStyle=shade(col,-0.55);c.beginPath();c.moveTo(-27,-8.6);c.lineTo(25.5,-8.6);c.lineTo(28.5,-12.6);c.lineTo(-24.5,-13.6);c.closePath();c.fill();
  c.strokeStyle='rgba(0,0,0,.45)';c.lineWidth=0.6;c.beginPath();[-14,-2,10].forEach(x=>{c.moveTo(x,-13.2);c.lineTo(x-0.8,-8.6);});c.stroke();
  c.strokeStyle='rgba('+GLOWC+',.55)';c.lineWidth=0.9;c.beginPath();c.moveTo(-18,-10.4);c.lineTo(14,-10.4);c.stroke();
  // hull: sloped glacis, a crease line, rear vents
  g=c.createLinearGradient(0,-21,0,-12);g.addColorStop(0,shade(col,0.26));g.addColorStop(0.5,shade(col,-0.12));g.addColorStop(1,shade(col,-0.48));
  c.fillStyle=g;c.beginPath();c.moveTo(-26.5,-12.6);c.lineTo(-22.5,-19.6);c.lineTo(10,-21.2);c.lineTo(27.5,-14.6);c.lineTo(28.5,-12.6);c.closePath();c.fill();
  c.strokeStyle='rgba(0,0,0,.55)';c.lineWidth=0.8;c.stroke();
  c.fillStyle=shade(col,0.4);c.beginPath();c.moveTo(10,-21.2);c.lineTo(27.5,-14.6);c.lineTo(25,-14.6);c.lineTo(9.5,-20.2);c.closePath();c.fill();
  c.strokeStyle='rgba(0,0,0,.28)';c.lineWidth=0.6;c.beginPath();c.moveTo(-21,-16.4);c.lineTo(23,-15.2);c.moveTo(-6,-20.4);c.lineTo(-7,-16.1);c.stroke();
  for(let i=0;i<3;i++){const x=-21+i*3;c.fillStyle='rgba('+GLOWC+',.32)';c.fillRect(x-0.2,-19,1.9,4.4);c.fillStyle='#14161b';c.fillRect(x+0.4,-18.6,0.9,3.6);}
  c.fillStyle=o.night?'#fff6c9':'#d9e6f2';c.beginPath();c.moveTo(26,-14.2);c.lineTo(28,-13.2);c.lineTo(26,-13);c.closePath();c.fill();
  // low wedge turret with a sensor block
  g=c.createLinearGradient(0,-29,0,-20);g.addColorStop(0,shade(col,0.34));g.addColorStop(0.55,shade(col,-0.08));g.addColorStop(1,shade(col,-0.45));
  c.fillStyle=g;c.beginPath();c.moveTo(-14,-20);c.lineTo(-12.5,-25.8);c.lineTo(-2,-28.6);c.lineTo(9,-28.2);c.lineTo(16.5,-23.6);c.lineTo(13,-20);c.closePath();c.fill();
  c.strokeStyle='rgba(0,0,0,.55)';c.lineWidth=0.8;c.stroke();
  c.strokeStyle='rgba(255,255,255,.35)';c.lineWidth=0.7;c.beginPath();c.moveTo(-11.5,-25.9);c.lineTo(-2,-28.2);c.lineTo(8.6,-27.8);c.stroke();
  c.fillStyle=shade(col,-0.5);c.fillRect(-9,-31.2,5.6,3);
  c.fillStyle='rgba('+GLOWC+',.95)';c.fillRect(-4.6,-30.6,1.4,1.6);
  c.fillStyle=shade(col,-0.62);c.beginPath();c.arc(0,-24,3,0,TAU);c.fill();c.fillStyle='rgba(255,255,255,.25)';c.beginPath();c.arc(-0.8,-24.8,1,0,TAU);c.fill();
  if(o.dmg>40){
    c.fillStyle='rgba(14,10,8,'+Math.min(0.62,o.dmg/210).toFixed(2)+')';
    c.beginPath();c.ellipse(-6,-17,6,2.4,0.3,0,TAU);c.fill();c.beginPath();c.ellipse(14,-15.5,5,2,-0.4,0,TAU);c.fill();c.beginPath();c.ellipse(2,-25.5,4.6,2,0.1,0,TAU);c.fill();
  }
  if(o.stone){
    c.strokeStyle='rgba(30,30,36,.6)';c.lineWidth=0.8;c.beginPath();
    c.moveTo(-18,-19);c.lineTo(-12,-15.5);c.lineTo(-14,-12.5);c.moveTo(6,-20);c.lineTo(10,-15);c.lineTo(18,-13.5);c.moveTo(-2,-28);c.lineTo(1,-24);c.lineTo(-3,-21);c.stroke();
  }
  c.restore();
}
function drawTank(t,active){
  const rot=t.tilt+t.rock+(t.airRot||0),col=t.stone>0?'#8d8f98':t.col;
  if(t.air){const gyx=gy(t.x),k=clamp(1-(gyx-t.y)/220,0.25,1);ctx.fillStyle='rgba(0,0,0,'+(0.32*k).toFixed(2)+')';ctx.beginPath();ctx.ellipse(t.x,gyx+1,24*k,3.6*k,0,0,TAU);ctx.fill();}
  ctx.save();
  ctx.translate(t.x+(t.hit>0?rand(-1.5,1.5):0),t.y);
  ctx.rotate(rot);
  if(!t.air){ctx.fillStyle='rgba(0,0,0,.36)';ctx.beginPath();ctx.ellipse(0,1.2,24,3.8,0,0,TAU);ctx.fill();}
  ctx.scale(TS,TS);
  paintTank(ctx,col,{aim:rot+t.angle*Math.PI/180,recoil:t.recoil,wheel:t.x*t.face*0.3,dmg:t.dmg,night:scene.night,stone:t.stone>0,face:t.face});
  // antenna and pennant
  const sw=Math.sin(clock*3+t.x)*0.9,wd=wind>=0?1:-1;
  ctx.scale(t.face,1);
  ctx.strokeStyle='rgba(20,20,25,.9)';ctx.lineWidth=0.8;ctx.beginPath();ctx.moveTo(-10,-27);ctx.lineTo(-12+sw,-42);ctx.stroke();
  ctx.fillStyle=t.col;ctx.beginPath();ctx.moveTo(-12+sw,-42);ctx.lineTo(-12+sw+wd*t.face*6.5,-40.6+Math.sin(clock*9)*0.8);ctx.lineTo(-12+sw,-39);ctx.closePath();ctx.fill();
  if(t.web>0){
    // pinned under strands of web
    ctx.strokeStyle='rgba(240,244,250,.85)';ctx.lineWidth=0.9;ctx.beginPath();
    for(let i=-3;i<=3;i++){ctx.moveTo(i*8,2);ctx.quadraticCurveTo(i*5,-18,i*2.4,-30);}
    for(let r=1;r<=3;r++){ctx.moveTo(-26+r*2,-r*8+2);ctx.quadraticCurveTo(0,-r*9-4,26-r*2,-r*8+2);}
    ctx.stroke();
  }
  ctx.restore();
  if(t.shield){
    const cy=t.y-11,r=32,hitK=Math.max(0,t.shieldHit)/0.5,pu=0.5+0.5*Math.sin(clock*4);
    ctx.save();ctx.globalCompositeOperation='lighter';
    const sg=ctx.createRadialGradient(t.x,cy,r*0.55,t.x,cy,r);sg.addColorStop(0,'rgba(255,215,120,0)');sg.addColorStop(1,'rgba(255,215,120,'+(0.16+hitK*0.4).toFixed(2)+')');
    ctx.fillStyle=sg;ctx.beginPath();ctx.arc(t.x,cy,r,Math.PI,TAU);ctx.lineTo(t.x+r,t.y+2);ctx.lineTo(t.x-r,t.y+2);ctx.closePath();ctx.fill();
    ctx.strokeStyle='rgba(255,233,168,'+(0.5+pu*0.25+hitK*0.25).toFixed(2)+')';ctx.lineWidth=1.6+hitK*2;
    ctx.beginPath();ctx.moveTo(t.x-r,t.y+2);ctx.lineTo(t.x-r,cy);ctx.arc(t.x,cy,r,Math.PI,TAU);ctx.lineTo(t.x+r,t.y+2);ctx.stroke();
    ctx.strokeStyle='rgba(255,233,168,.22)';ctx.lineWidth=1;ctx.beginPath();
    for(let i=1;i<6;i++){const a=Math.PI+i/6*Math.PI;ctx.moveTo(t.x,cy);ctx.lineTo(t.x+Math.cos(a)*r,cy+Math.sin(a)*r);}
    ctx.stroke();ctx.restore();
  }
  if(active){
    const b=Math.sin(clock*5)*3;ctx.fillStyle=t.col;ctx.strokeStyle='rgba(0,0,0,.55)';ctx.lineWidth=1;
    ctx.beginPath();ctx.moveTo(t.x-6,t.y-60+b);ctx.lineTo(t.x+6,t.y-60+b);ctx.lineTo(t.x,t.y-50+b);ctx.closePath();ctx.fill();ctx.stroke();
  }
}
function drawProj(p){
  const k=p.kind,ox=p.ox||0,oy=p.oy||0;
  if(p.burrowing){
    ctx.lineCap='round';
    for(let i=2;i>=0;i--){
      const hx=clamp(p.x-p.dir*i*13,0,W),hy=gy(hx),r=6.5-i*1.2,bob=Math.sin(clock*16-i*1.4)*1.5;
      ctx.strokeStyle='#2f7a4a';ctx.lineWidth=5.4-i;ctx.beginPath();ctx.arc(hx,hy+3+bob,r,Math.PI,TAU);ctx.stroke();
      ctx.strokeStyle='#8fe08a';ctx.lineWidth=1;ctx.beginPath();ctx.arc(hx,hy+3+bob,r,Math.PI*1.2,Math.PI*1.8);ctx.stroke();
    }
    return;
  }
  ctx.save();ctx.translate(p.x+ox,p.y+oy);
  if(FLIPX[k]){ctx.scale(p.vx<0?-1:1,1);ctx.rotate(Math.atan2(p.vy,Math.abs(p.vx)));}
  else if(!TUMBLE[k])ctx.rotate(Math.atan2(p.vy,p.vx));
  ctx.scale(1.2,1.2);
  if(p.squash>0){const q=p.squash/0.16;ctx.scale(1+0.3*q,1-0.35*q);}
  if(p.drill)ctx.translate(rand(-0.6,0.6),rand(-0.6,0.6));
  drawShell(ctx,k,clock,p.drill?clock*30:p.spin);
  ctx.restore();
}
function render(){
  if(terrDirty)renderTerrain();
  shx=shake>0.05?rand(-shake,shake):0;shy=shake>0.05?rand(-shake,shake):0;
  const z=cam.z,sc=scene;
  ctx.setTransform(scale,0,0,scale,0,0);
  ctx.globalCompositeOperation='source-over';ctx.globalAlpha=1;
  if(bg.width>2)ctx.drawImage(bg,-6+shx*0.25,-6+shy*0.25,W+12,H+12);
  else{ctx.fillStyle='#000';ctx.fillRect(0,0,W,H);}
  if(stars.length){
    ctx.fillStyle='#fff';
    for(let i=0;i<stars.length;i+=3){const s=stars[i];ctx.globalAlpha=0.35+0.55*Math.max(0,Math.sin(clock*2.2+s.ph));ctx.beginPath();ctx.arc(s.x,s.y,s.r*1.15,0,TAU);ctx.fill();}
    ctx.globalAlpha=1;
  }
  drawSkyEvents();
  // rain dims the whole sky, more the harder it falls
  if(rainVal>0){ctx.fillStyle='rgba(22,30,44,'+(rainVal*0.003).toFixed(3)+')';ctx.fillRect(0,0,W,H);}
  // clouds and creatures sit between the sky and the battlefield
  worldTf(0.35);
  if(cloudSp&&clouds.length){ctx.globalAlpha=Math.min(1,sc.cloudA+rainVal*0.004);for(const c of clouds)ctx.drawImage(cloudSp,c.x,c.y,250*c.s,100*c.s);ctx.globalAlpha=1;}
  worldTf(0.6);
  drawFauna();
  // battlefield
  worldTf(1);
  const vx0=Math.max(-EXT,W/2-W/(2*z)-12),vx1=Math.min(W+EXT,W/2+W/(2*z)+12);
  ctx.drawImage(terr,(vx0+EXT)*terrScale,0,(vx1-vx0)*terrScale,terr.height,vx0,0,vx1-vx0,H);
  if(sc.lava){
    ctx.globalCompositeOperation='lighter';
    const g=ctx.createLinearGradient(0,FLOOR-26,0,H);
    g.addColorStop(0,'rgba(255,90,10,0)');g.addColorStop(0.4,'rgba(255,100,20,'+(0.22+0.07*Math.sin(clock*1.7)).toFixed(3)+')');g.addColorStop(1,'rgba(255,150,40,.26)');
    ctx.fillStyle=g;ctx.fillRect(vx0,FLOOR-26,vx1-vx0,H-FLOOR+26);
    ctx.globalCompositeOperation='source-over';
  }
  // glowing crater rims
  if(hots.length){
    ctx.globalCompositeOperation='lighter';ctx.lineCap='round';ctx.lineJoin='round';
    for(const h of hots){
      const a=Math.pow(1-h.t/h.life,1.5),x0=Math.max(0,Math.floor(h.x-h.r)),x1=Math.min(W,Math.ceil(h.x+h.r));
      if(x1<=x0)continue;
      ctx.beginPath();ctx.moveTo(x0,ground[x0]+1);
      for(let x=x0+3;x<=x1;x+=3)ctx.lineTo(x,ground[x]+1);
      ctx.strokeStyle='rgba(255,105,25,'+(a*0.45).toFixed(3)+')';ctx.lineWidth=10;ctx.stroke();
      ctx.strokeStyle='rgba(255,205,95,'+(a*0.75).toFixed(3)+')';ctx.lineWidth=2.6;ctx.stroke();
    }
    ctx.globalCompositeOperation='source-over';
  }
  // swaying grass
  if(sc.blades){
    const tall=sc.blades>1?1.7:1;
    ctx.strokeStyle=sc.grass[2];ctx.lineWidth=1.2;ctx.lineCap='round';ctx.beginPath();
    for(let x=Math.ceil(vx0/5)*5+3;x<vx1;x+=5){
      if(x>=0&&x<=W&&(bare[x]||ice[x]))continue;
      const g0=gy(x),hh=(4+((x%7)+7)%7)*tall,lean=Math.sin(clock*2+x*0.13)*1.4*tall+wind*0.05*tall;
      ctx.moveTo(x,g0+1);ctx.lineTo(x+lean,g0-hh);
    }
    ctx.stroke();
  }
  for(const tr of trees)if(tr.alive)drawTree(tr);
  drawWeather();drawRain();
  // aim guide
  if(isHumanTurn()){
    const t=tanks[cur],w=WEAPONS[t.weapons[t.sel]]||WEAPONS.pebble,r=t.angle*Math.PI/180,sp=speedOf(t.power,w);
    let x=pivX(t)+Math.cos(r)*BL,y=pivY(t)-Math.sin(r)*BL;const o={vx:Math.cos(r)*sp,vy:-Math.sin(r)*sp};
    ctx.fillStyle=w.ray==='bolt'?'#ffe08a':w.ray==='gaze'?'#9dffa8':w.hitscan?'#ff8a8a':'#fff';
    for(let i=1;i<=(w.self?0:24);i++){
      if(w.hitscan){x+=Math.cos(r)*7;y-=Math.sin(r)*7;}
      else{airPush(o,w,1/60,false);x+=o.vx/60;y+=o.vy/60;}
      if(i%4===0){ctx.globalAlpha=0.85-i/30;ctx.beginPath();ctx.arc(x,y,2.4,0,TAU);ctx.fill();}
    }
    ctx.globalAlpha=1;
  }
  tanks.forEach((t,i)=>drawTank(t,state==='aim'&&i===cur));
  for(const e of ents)if(e.d)e.d();
  // smoke, dust, debris, rings
  for(const p of parts){
    const k=p.t/p.life;
    if(p.type==='puff'){const s=p.size+p.grow*p.t;ctx.globalAlpha=p.a*(1-k);ctx.drawImage(p.img||SP[p.sp],p.x-s/2,p.y-s/2,s,s);}
    else if(p.type==='debris'){
      ctx.globalAlpha=k>0.8?(1-k)*5:1;ctx.fillStyle=p.col;
      if(p.blob){ctx.beginPath();ctx.arc(p.x,p.y,p.size/2,0,TAU);ctx.fill();}
      else ctx.fillRect(p.x-p.size/2,p.y-p.size/2,p.size,p.size);
    }else if(p.type==='ring'){
      const s=p.size+p.grow*p.t;ctx.globalAlpha=p.a*(1-k);ctx.strokeStyle=p.col||'#eaf8ff';ctx.lineWidth=1.2;
      ctx.beginPath();ctx.ellipse(p.x,p.y,p.round?s*0.5:s*0.3,s*0.5,p.rot,0,TAU);ctx.stroke();
    }
  }
  ctx.globalAlpha=1;
  // everything that glows
  ctx.globalCompositeOperation='lighter';
  for(const f of fires){
    const xi=clamp(Math.round(f.x),0,W),s=46*f.s*(0.85+0.15*Math.sin(clock*17+f.x));
    ctx.globalAlpha=0.45*(1-f.t/f.life)+0.1;ctx.drawImage(SP.glow,xi-s/2,ground[xi]-s*0.6,s,s);
  }
  if(flies.length){
    const fs=tint(sc.flies);
    for(const fl of flies){ctx.globalAlpha=0.25+0.75*Math.max(0,Math.sin(clock*3+fl.ph));ctx.drawImage(fs,fl.x-5,fl.y-5,10,10);}
  }
  drawWeatherGlow();
  for(const tr of trees){
    const m=FLORA[tr.kind];
    if(!tr.alive||!m.g)continue;
    const s=tr.kind==='lamp'?34:tr.h*1.5,gx=tr.x+(tr.kind==='lamp'?7:0),gyy=gy(tr.x)-tr.h*m.g;
    ctx.globalAlpha=0.5+0.12*Math.sin(clock*3+tr.ph);ctx.drawImage(tint(sc.glowRGB[tr.ci%3]),gx-s/2,gyy-s/2,s,s);
  }
  if(sc.night)for(const t of tanks){ctx.globalAlpha=0.7;ctx.drawImage(SP.glow,t.x+t.face*23-8,t.y-12-8,16,16);}
  ctx.globalAlpha=1;
  for(const e of ents)if(e.g)e.g();
  for(const b of booms){
    const k=b.t/0.5,st=b.style;
    if(st==='mud')continue;
    const wide=st==='emp'||st==='sonic';
    ctx.globalAlpha=0.6*(1-k);ctx.strokeStyle=st==='pierce'||st==='ice'||st==='emp'||st==='water'?'#bfe9ff':st==='void'?'#d9a8ff':st==='acid'?'#c8ff9a':'#ffe2b0';
    ctx.lineWidth=(wide?6:3.5)*(1-k)+0.5;
    ctx.beginPath();ctx.arc(b.x,b.y,st==='void'?b.r*(2-1.6*k):b.r*(0.4+(wide?0.7:1.6)*k),0,TAU);ctx.stroke();
    if(wide){ctx.globalAlpha=0.3*(1-k);ctx.beginPath();ctx.arc(b.x,b.y,b.r*(0.2+0.6*k),0,TAU);ctx.stroke();continue;}
    const sp=st==='pierce'||st==='ice'||st==='water'?SP.blue:st==='flare'?SP.red:st==='acid'?SP.green:st==='void'?SP.purple:st==='star'?tint(b.tint||STAR[3]):SP.fire;
    const s=Math.min(b.r,80)*2.8*(0.45+k*0.8)*(st==='nuke'?1.5:1);ctx.globalAlpha=(1-k)*(1-k);
    ctx.drawImage(sp,b.x-s/2,b.y-s/2,s,s);
    if(st==='pierce'){
      const L=b.r*3.2*(1-k);ctx.lineWidth=2*(1-k)+0.4;ctx.beginPath();
      ctx.moveTo(b.x-L,b.y);ctx.lineTo(b.x+L,b.y);ctx.moveTo(b.x,b.y-L);ctx.lineTo(b.x,b.y+L);ctx.stroke();
    }
  }
  ctx.lineCap='round';
  for(const p of parts){
    const k=p.t/p.life;
    if(p.type==='fire'){const s=p.size*(1-k*0.5);ctx.globalAlpha=1-k;ctx.drawImage(p.img||SP[p.sp],p.x-s/2,p.y-s/2,s,s);}
    else if(p.type==='spark'){
      ctx.globalAlpha=1-k;ctx.strokeStyle=SPK[p.c][k<0.4?0:1];
      ctx.lineWidth=1.6;ctx.beginPath();ctx.moveTo(p.x,p.y);ctx.lineTo(p.x-p.vx*0.035,p.y-p.vy*0.035);ctx.stroke();
    }
  }
  for(const p of projs){
    if(p.delay>0||p.drill||p.burrowing)continue;
    const n=p.trail.length/2;
    if(n>1){
      const col=p.kind==='star'?STAR[p.tint%8]:(STREAKCOL[p.kind]||'255,255,255'),soft=p.kind==='hopper'||p.kind==='boomer'||p.kind==='skipper'||p.kind==='khopesh';
      const lw=soft?5:p.kind==='needle'||p.kind==='comet'||p.kind==='gungnir'||p.kind==='excalibur'?2.8:2;
      ctx.globalAlpha=1;
      for(let i=1;i<n;i++){
        ctx.strokeStyle='rgba('+col+','+(i/n*(soft?0.3:0.85)).toFixed(2)+')';ctx.lineWidth=lw*(0.4+0.6*i/n);
        ctx.beginPath();ctx.moveTo(p.trail[i*2-2],p.trail[i*2-1]);ctx.lineTo(p.trail[i*2],p.trail[i*2+1]);ctx.stroke();
      }
      ctx.strokeStyle='rgba('+col+','+(soft?0.3:0.9)+')';ctx.lineWidth=lw;ctx.beginPath();ctx.moveTo(p.trail[n*2-2],p.trail[n*2-1]);ctx.lineTo(p.x+(p.ox||0),p.y+(p.oy||0));ctx.stroke();
    }
    if(p.kind==='star'){ctx.globalAlpha=0.95;ctx.drawImage(tint(STAR[p.tint%8]),p.x+(p.ox||0)-10,p.y+(p.oy||0)-10,20,20);continue;}
    const gl=GLOW[p.kind];
    if(gl){
      const s=gl[1]*(p.kind==='skyfall'||p.kind==='meteor'||p.kind==='tesla'||p.kind==='ragnarok'||p.kind==='helios'?1+Math.sin(clock*30)*0.16:1);
      ctx.globalAlpha=gl[2];ctx.drawImage(SP[gl[0]],p.x+(p.ox||0)-s/2,p.y+(p.oy||0)-s/2,s,s);
    }
    if(p.stuck&&Math.sin(clock*(p.fuse<0.5?40:16))>0){ctx.globalAlpha=0.9;ctx.drawImage(SP.red,p.x-9,p.y-9,18,18);}
  }
  ctx.globalCompositeOperation='source-over';ctx.globalAlpha=1;
  for(const p of projs)if(p.delay<=0)drawProj(p);
  for(const b of booms){
    if(b.style!=='mud')continue;
    const k=b.t/0.5,s=b.r*2.6*(0.5+k*0.7);ctx.globalAlpha=0.8*(1-k);ctx.drawImage(SP.dust,b.x-s/2,b.y-s/2,s,s);
  }
  ctx.globalAlpha=1;
  ctx.textAlign='center';
  for(const f of floats){
    ctx.font=f.sm?'700 15px system-ui,sans-serif':'800 24px system-ui,sans-serif';
    ctx.globalAlpha=clamp(1.3-f.t,0,1);ctx.lineWidth=f.sm?3:4;ctx.strokeStyle='rgba(8,12,24,.85)';ctx.strokeText(f.txt,f.x,f.y);
    ctx.fillStyle=f.col;ctx.fillText(f.txt,f.x,f.y);
  }
  // damage taken, shown on the tank that took it; the points go to the counter at the top
  for(const t of tanks){
    if(t.popT<=0)continue;
    const txt='-'+t.pop,py=t.y-56-(1.25-t.popT)*12,grow=1+Math.max(0,t.popT-1.1)*2.2;
    ctx.font='900 '+Math.round(27*grow)+'px system-ui,sans-serif';ctx.globalAlpha=clamp(t.popT/0.35,0,1);
    ctx.lineWidth=5;ctx.strokeStyle='rgba(40,6,6,.9)';ctx.strokeText(txt,t.x,py);ctx.fillStyle='#ff6558';ctx.fillText(txt,t.x,py);
  }
  // the points that hit was worth: smaller, in the scorer's colour, above the damage
  ctx.lineJoin='round';
  for(const t of tanks){
    if(!(t.gainT>0)||!t.gain)continue;
    const py=t.y-94-(1.35-t.gainT)*16;
    ctx.font='800 15px system-ui,sans-serif';ctx.globalAlpha=clamp(t.gainT/0.4,0,1);
    const txt='+'+t.gain;ctx.lineWidth=4;ctx.strokeStyle='rgba(6,10,20,.92)';ctx.strokeText(txt,t.x,py);ctx.fillStyle=t.gainC||'#fff';ctx.fillText(txt,t.x,py);
  }
  ctx.globalAlpha=1;
  // screen-space overlays
  ctx.setTransform(scale,0,0,scale,0,0);
  for(const p of projs){
    if(p.delay>0||p.drill)continue;
    const sy=(p.y-H)*z+H;
    if(sy<-6){
      const sx=clamp((p.x-W/2)*z+W/2,14,W-14);
      ctx.fillStyle='rgba(255,255,255,.85)';ctx.beginPath();ctx.moveTo(sx,5);ctx.lineTo(sx-7,16);ctx.lineTo(sx+7,16);ctx.closePath();ctx.fill();
    }
  }
  if(sc.under){ctx.fillStyle='rgba(20,110,150,.12)';ctx.fillRect(0,0,W,H);}
  if(flash>0){ctx.fillStyle='rgba(255,240,210,'+Math.min(0.9,flash*2.2).toFixed(3)+')';ctx.fillRect(-10,-10,W+20,H+20);}
}
