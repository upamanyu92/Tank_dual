/* ---------- rendering ---------- */
function worldTf(par){
  const z=1-(1-cam.z)*par;
  ctx.setTransform(scale,0,0,scale,0,0);
  ctx.translate(W/2+shx*par,H+shy*par);ctx.scale(z,z);ctx.translate(-W/2,-H);
}
function wheel(x,y,r,rot){
  ctx.fillStyle='#1b1d24';ctx.beginPath();ctx.arc(x,y,r,0,TAU);ctx.fill();
  ctx.strokeStyle='#6f7687';ctx.lineWidth=0.9;ctx.stroke();
  ctx.fillStyle='#8a91a3';ctx.beginPath();ctx.arc(x,y,r*0.32,0,TAU);ctx.fill();
  ctx.strokeStyle='rgba(140,146,160,.7)';ctx.beginPath();
  ctx.moveTo(x-Math.cos(rot)*r*0.8,y-Math.sin(rot)*r*0.8);ctx.lineTo(x+Math.cos(rot)*r*0.8,y+Math.sin(rot)*r*0.8);ctx.stroke();
}
function drawTank(t,active){
  const rot=t.tilt+t.rock,col=t.stone>0?'#8d8f98':t.col;
  ctx.save();
  ctx.translate(t.x+(t.hit>0?rand(-1.5,1.5):0),t.y);
  ctx.rotate(rot);
  ctx.fillStyle='rgba(0,0,0,.38)';ctx.beginPath();ctx.ellipse(0,1.5,28,4.5,0,0,TAU);ctx.fill();
  // barrel keeps its world angle
  ctx.save();
  ctx.translate(0,-PV);ctx.rotate(-rot-t.angle*Math.PI/180);
  const k=t.recoil*6;
  let g=ctx.createLinearGradient(0,-3,0,3);g.addColorStop(0,'#bcc2cd');g.addColorStop(0.5,'#666c78');g.addColorStop(1,'#2a2e37');
  ctx.fillStyle=g;ctx.fillRect(3-k,-2.4,BL-8,4.8);
  ctx.fillStyle='#4a505c';ctx.fillRect(13-k,-3,6,6);
  ctx.fillStyle='#22252d';ctx.fillRect(BL-6-k,-3.7,6,7.4);
  ctx.fillStyle='rgba(255,255,255,.28)';ctx.fillRect(3-k,-2.4,BL-3,1.1);
  ctx.restore();
  ctx.scale(t.face,1);
  // tracks
  g=ctx.createLinearGradient(0,-11,0,1);g.addColorStop(0,'#3d404a');g.addColorStop(1,'#0c0d11');
  ctx.fillStyle=g;rrp(ctx,-26,-11,52,12,6);ctx.fill();
  ctx.strokeStyle='#050608';ctx.lineWidth=1;ctx.stroke();
  const off=((t.x*t.face*0.9)%4+4)%4,wr=t.x*t.face*0.25;
  ctx.strokeStyle='rgba(130,135,150,.55)';ctx.lineWidth=1;ctx.beginPath();
  for(let x=-22+off;x<23;x+=4){ctx.moveTo(x,-0.3);ctx.lineTo(x,1);ctx.moveTo(x,-11);ctx.lineTo(x,-9.8);}
  ctx.stroke();
  wheel(-20,-5.2,4,wr);wheel(20,-5.4,4.3,wr);
  for(let i=-11;i<=11;i+=7.3)wheel(i,-4.2,3.5,wr);
  // hull
  ctx.fillStyle=shade(col,-0.62);ctx.beginPath();ctx.moveTo(-25,-10.5);ctx.lineTo(-23,-14);ctx.lineTo(25,-14);ctx.lineTo(27,-10.5);ctx.closePath();ctx.fill();
  g=ctx.createLinearGradient(0,-21,0,-12);g.addColorStop(0,shade(col,0.22));g.addColorStop(0.5,shade(col,-0.18));g.addColorStop(1,shade(col,-0.5));
  ctx.fillStyle=g;ctx.beginPath();ctx.moveTo(-25,-13);ctx.lineTo(-22,-20);ctx.lineTo(13,-20);ctx.lineTo(28,-13.5);ctx.lineTo(28,-12);ctx.lineTo(-25,-12);ctx.closePath();ctx.fill();
  ctx.strokeStyle='rgba(0,0,0,.6)';ctx.lineWidth=0.9;ctx.stroke();
  ctx.strokeStyle='rgba(255,255,255,.38)';ctx.beginPath();ctx.moveTo(-21.5,-19.5);ctx.lineTo(12.5,-19.5);ctx.stroke();
  ctx.fillStyle='rgba(0,0,0,.17)';
  ctx.beginPath();ctx.ellipse(-12,-16,5,2.2,0.2,0,TAU);ctx.fill();ctx.beginPath();ctx.ellipse(7,-15.5,6,2,-0.2,0,TAU);ctx.fill();
  ctx.strokeStyle='rgba(0,0,0,.45)';ctx.lineWidth=0.8;ctx.beginPath();
  for(let x=-21;x<=-15;x+=2){ctx.moveTo(x,-18.5);ctx.lineTo(x,-14.5);}
  ctx.stroke();
  ctx.fillStyle='#2a2d35';ctx.fillRect(-27.5,-16,3.6,2.8);
  ctx.fillStyle=scene.night?'#fff6c9':'#d9dde6';ctx.beginPath();ctx.arc(23,-14.6,1.3,0,TAU);ctx.fill();
  // turret
  g=ctx.createLinearGradient(0,-31,0,-20);g.addColorStop(0,shade(col,0.34));g.addColorStop(0.55,shade(col,-0.12));g.addColorStop(1,shade(col,-0.48));
  ctx.fillStyle=g;ctx.beginPath();ctx.moveTo(-12,-20);ctx.lineTo(-13.5,-26);ctx.lineTo(-8,-30.5);ctx.lineTo(5,-30.5);ctx.lineTo(13.5,-25);ctx.lineTo(12.5,-20);ctx.closePath();ctx.fill();
  ctx.strokeStyle='rgba(0,0,0,.6)';ctx.lineWidth=0.9;ctx.stroke();
  ctx.strokeStyle='rgba(255,255,255,.42)';ctx.beginPath();ctx.moveTo(-7.5,-29.9);ctx.lineTo(4.6,-29.9);ctx.stroke();
  ctx.fillStyle=shade(col,-0.42);rrp(ctx,-7,-32.8,8,2.6,1.2);ctx.fill();
  ctx.fillStyle='#2d313a';ctx.beginPath();ctx.arc(0,-PV,3.6,0,TAU);ctx.fill();
  ctx.fillStyle='#6a7080';ctx.beginPath();ctx.arc(0,-PV,1.4,0,TAU);ctx.fill();
  if(t.stone>0){
    // cracks across the petrified hull
    ctx.strokeStyle='rgba(30,30,36,.6)';ctx.lineWidth=0.8;ctx.beginPath();
    ctx.moveTo(-18,-20);ctx.lineTo(-12,-16);ctx.lineTo(-14,-12);ctx.moveTo(6,-20);ctx.lineTo(10,-15);ctx.lineTo(18,-13);ctx.moveTo(-2,-30);ctx.lineTo(1,-25);ctx.lineTo(-3,-21);ctx.stroke();
  }
  // battle damage
  if(t.dmg>40){
    ctx.fillStyle='rgba(14,10,8,'+Math.min(0.62,t.dmg/210).toFixed(2)+')';
    ctx.beginPath();ctx.ellipse(-6,-17,6,2.6,0.3,0,TAU);ctx.fill();
    ctx.beginPath();ctx.ellipse(13,-15,5,2.2,-0.4,0,TAU);ctx.fill();
    ctx.beginPath();ctx.ellipse(2,-26,5,2.4,0.1,0,TAU);ctx.fill();
  }
  // antenna and pennant
  const sw=Math.sin(clock*3+t.x)*0.9,wd=(wind>=0?1:-1)*t.face;
  ctx.strokeStyle='rgba(20,20,25,.9)';ctx.lineWidth=0.8;ctx.beginPath();ctx.moveTo(-9,-28);ctx.lineTo(-11+sw,-45);ctx.stroke();
  ctx.fillStyle=t.col;ctx.beginPath();ctx.moveTo(-11+sw,-45);ctx.lineTo(-11+sw+wd*7,-43.4+Math.sin(clock*9)*0.8);ctx.lineTo(-11+sw,-41.6);ctx.closePath();ctx.fill();
  ctx.restore();
  if(t.shield){
    const cy=t.y-13,r=37,hitK=Math.max(0,t.shieldHit)/0.5,pu=0.5+0.5*Math.sin(clock*4);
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
    ctx.beginPath();ctx.moveTo(t.x-7,t.y-68+b);ctx.lineTo(t.x+7,t.y-68+b);ctx.lineTo(t.x,t.y-57+b);ctx.closePath();ctx.fill();ctx.stroke();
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
  if(sc.night)for(const t of tanks){ctx.globalAlpha=0.7;ctx.drawImage(SP.glow,t.x+t.face*23-9,t.y-15-9,18,18);}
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
    const txt='-'+t.pop,py=t.y-60-(1.25-t.popT)*12,grow=1+Math.max(0,t.popT-1.1)*2.2;
    ctx.font='900 '+Math.round(27*grow)+'px system-ui,sans-serif';ctx.globalAlpha=clamp(t.popT/0.35,0,1);
    ctx.lineWidth=5;ctx.strokeStyle='rgba(40,6,6,.9)';ctx.strokeText(txt,t.x,py);ctx.fillStyle='#ff6558';ctx.fillText(txt,t.x,py);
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
