/* ---------- battlefields: data, backdrop painters, plants, creatures, weather ---------- */
const GLOWSUN=['rgba(255,225,160,.75)','rgba(255,170,100,.35)','rgba(255,140,90,0)'];
const GLOWDAY=['rgba(255,255,230,.8)','rgba(255,250,200,.3)','rgba(255,250,200,0)'];
const GLOWMOON=['rgba(200,215,255,.5)','rgba(150,175,240,.18)','rgba(120,150,230,0)'];
const GLOWRED=['rgba(255,120,80,.6)','rgba(255,60,30,.25)','rgba(255,40,0,0)'];
const SC0={
  sky:['#0b1230','#2a2d63','#84507a','#de7b55','#f8c486'],
  body:{t:'sun',x:0.72,y:0.5,r:22,col:'#fff3cf',glow:GLOWSUN,rays:0.05},stars:0,nebula:null,
  back:[{t:'mtn',c:['#5a4a7c','#b8707a'],base:0.58,amp:0.2},{t:'mtn',c:['#2e2a50','#6d4a66'],base:0.64,amp:0.12,f:1.8,jag:3}],
  haze:'250,180,120',hazeA:0.26,vig:0.4,cloud:'255,214,196',cloudA:0.6,cloudN:6,
  soil:['#5a4230','#3d2c20','#1c1512'],top:'#6f4f31',bareTop:'#4a3524',grass:['#3f7a36','#8fcf5c','#7dbf52'],blades:1,
  rock:'#7d746c',bed:['#2b2a33','#15141b'],gridT:0,
  flora:['pine','round'],leaf:['#2f6a38','#1f4d2a','#4f8f45'],glowRGB:['124,240,255','176,124,255','255,124,217'],trunk:'#4a3220',floraN:1,
  fauna:'birds',faunaCol:'22,22,32',weather:'motes',wCol:'255,236,200',wN:30,flies:null,event:'none',
  shape:'hills',grav:1,windMax:10,night:0,lava:0,under:0,
  pack:'classic',stone:'#e6dcc6',flag:['#c0392b','#2f5fb8','#d9a52a']
};
const mkScene=(id,name,o)=>Object.assign({},SC0,o,{id,name});
const SCENES=[
  mkScene('dusk','Sunset Valley',{stars:0.7,event:'meteor'}),
  mkScene('day','Alpine Meadow',{sky:['#2a78d2','#6db3ee','#bfe3fa','#eaf7ff'],body:{t:'sun',x:0.2,y:0.2,r:24,col:'#fffbe8',glow:GLOWDAY,rays:0.06},
    back:[{t:'mtn',c:['#7da3c9','#bdd6ea'],base:0.58,amp:0.24,snow:1},{t:'mtn',c:['#4f7f9f','#94b9d2'],base:0.64,amp:0.12,f:1.8,jag:3}],
    haze:'225,242,255',vig:0.3,cloud:'255,255,255',cloudA:0.9,soil:['#7b5b3d','#58402b','#2a1e16'],top:'#8a6a45',bareTop:'#5f4830',
    grass:['#4a9a38','#a8e56c','#8fd45c'],leaf:['#3a8a3a','#2a6a2e','#62ad4c'],rock:'#9a948c',bed:['#3a3a44','#1d1c24'],wCol:'255,255,255'}),
  mkScene('night','Moonlit Hills',{sky:['#02040c','#091130','#18244c','#2a3968'],body:{t:'moon',x:0.26,y:0.22,r:19,col:'#e9eefb',glow:GLOWMOON,rays:0},stars:1.7,
    back:[{t:'mtn',c:['#151e3e','#27355f'],base:0.58,amp:0.2},{t:'mtn',c:['#0b1229','#1a2649'],base:0.64,amp:0.12,f:1.8,jag:3}],
    haze:'110,140,215',vig:0.5,cloud:'140,156,200',cloudA:0.38,soil:['#3b3443','#27222f','#121019'],top:'#4b4049',bareTop:'#352c33',
    grass:['#1f4a36','#4a9a6c','#3f8a5e'],leaf:['#1f4a36','#143325','#2f6a4c'],rock:'#5c5a68',bed:['#1d1c26','#0c0b11'],
    fauna:'bats',faunaCol:'10,10,18',wCol:'180,200,255',flies:'170,255,90',event:'meteor',night:1}),
  mkScene('tundra','Frozen Tundra',{sky:['#5f8fb8','#a9cbe4','#e6f1f8'],body:{t:'sun',x:0.3,y:0.34,r:18,col:'#ffffff',glow:GLOWDAY,rays:0.03},
    back:[{t:'mtn',c:['#8fb0cc','#dbe8f2'],base:0.58,amp:0.22,snow:1},{t:'ice',c:['#a9cfe8','#e8f4fb'],base:0.66,amp:0.12}],
    haze:'235,245,255',hazeA:0.35,vig:0.3,cloud:'255,255,255',cloudA:0.75,soil:['#7d8f9e','#566673','#2b363f'],top:'#dfeaf2',bareTop:'#6b7c8a',
    grass:['#e3eef5','#ffffff','#ffffff'],blades:0,flora:['snowpine'],leaf:['#2d5a44','#1f4334','#3f7358'],rock:'#b9c6d0',bed:['#3a4955','#1c252d'],
    fauna:'birds',weather:'snow',wCol:'255,255,255',wN:80,windMax:14}),
  mkScene('dunes','Desert Dunes',{sky:['#2f86cf','#8fc9ee','#f7e3b5'],body:{t:'sun',x:0.78,y:0.2,r:26,col:'#fffbe8',glow:GLOWDAY,rays:0.07},
    back:[{t:'dunes',c:['#e2b872','#f3d9a2'],base:0.6,amp:0.14},{t:'dunes',c:['#c99a54','#e2bd7c'],base:0.67,amp:0.1}],
    haze:'255,230,170',hazeA:0.3,vig:0.28,cloud:'255,255,255',cloudA:0.4,cloudN:3,soil:['#d9b06e','#b98b4e','#6e4f2c'],top:'#e8c684',bareTop:'#b08a52',
    grass:['#e2bd7c','#f8e3ac','#f8e3ac'],blades:0,flora:['cactus','stone'],leaf:['#4d8a4a','#3a6e3a','#6aa35a'],rock:'#b89a6e',bed:['#5a4326','#2c2012'],
    weather:'sand',wCol:'240,215,160',wN:36,shape:'dunes',windMax:12}),
  mkScene('volcano','Volcanic Rift',{sky:['#120505','#4a0f0a','#a3320f','#f08a2a'],body:{t:'sun',x:0.2,y:0.3,r:14,col:'#ff9a6a',glow:GLOWRED,rays:0},
    back:[{t:'volcano',c:['#2a1512','#5a2218'],base:0.62,amp:0.22},{t:'mtn',c:['#170c0c','#3a1712'],base:0.66,amp:0.1,f:2,jag:5}],
    haze:'255,110,40',hazeA:0.3,vig:0.5,cloud:'70,52,52',cloudA:0.6,cloudN:7,soil:['#3a2f2f','#241c1c','#0f0a0a'],top:'#4a3c3a',bareTop:'#2c2222',
    grass:['#2a2424','#6a4a3c','#6a4a3c'],blades:0,flora:['dead','stone'],trunk:'#1c1614',rock:'#55504e',bed:['#6a1a06','#c8520c'],lava:1,
    fauna:'none',weather:'embers',wCol:'255,150,50',wN:50,shape:'jagged',windMax:8,night:1}),
  mkScene('neon','Neon Skyline',{sky:['#050312','#1b0f3a','#4a1a66','#b0306e'],body:{t:'moon',x:0.8,y:0.16,r:13,col:'#f3e8ff',glow:GLOWMOON,rays:0},stars:0.4,
    back:[{t:'city',c:['#1a1440','#2a1c5a'],base:0.62,amp:0.3,lit:'120,220,255',win:0.3},{t:'city',c:['#0c0a24','#161038'],base:0.7,amp:0.2,lit:'255,120,220',win:0.4}],
    haze:'255,60,160',hazeA:0.2,vig:0.5,cloud:'120,80,160',cloudA:0.3,cloudN:4,soil:['#2a2a34','#1c1c24','#0c0c12'],top:'#3a3a48',bareTop:'#26262e',
    grass:['#22222c','#ff3fa4','#ff3fa4'],blades:0,flora:['lamp'],glowRGB:['255,90,200','90,230,255','255,220,120'],rock:'#4a4a58',bed:['#17171f','#08080c'],
    fauna:'none',weather:'rain',wCol:'170,195,255',wN:80,event:'search',shape:'steps',windMax:8,night:1}),
  mkScene('jungle','Jungle Ruins',{sky:['#1b6a66','#58b59a','#cfeeb8'],body:{t:'sun',x:0.5,y:0.2,r:22,col:'#fbffe0',glow:GLOWDAY,rays:0.07},
    back:[{t:'ruins',c:['#2f6b55','#6aa884'],base:0.6,amp:0.2},{t:'pines',c:['#1d4c3c','#3f8062'],base:0.66,amp:0.08}],
    haze:'200,255,210',hazeA:0.34,vig:0.4,cloud:'255,255,255',cloudA:0.5,soil:['#4a3a24','#33281a','#17120c'],top:'#5a4a2c',bareTop:'#3d3220',
    grass:['#2f7d32','#7fd14f','#62c043'],blades:2,flora:['palm','round','bamboo'],floraN:1.4,leaf:['#2f8a3a','#1f6a2c','#55b548'],rock:'#6f7a66',
    faunaCol:'205,50,40',weather:'leaves',wCol:'120,200,90',wN:30,flies:'190,255,120'}),
  mkScene('lunar','Lunar Outpost',{sky:['#000000','#04050a','#0b0d16'],body:{t:'planet',x:0.74,y:0.22,r:34,col:'#3f8fe0',glow:['rgba(120,180,255,.3)','rgba(90,150,255,.1)','rgba(60,120,255,0)'],rays:0},stars:2,
    back:[{t:'mtn',c:['#2a2c34','#4a4d58'],base:0.6,amp:0.14,jag:2},{t:'domes',c:['#3a3d48','#6a6e7c'],base:0.67,amp:0.08}],
    haze:'150,160,190',hazeA:0.08,vig:0.5,cloudN:0,soil:['#7c7f88','#565963','#2a2c33'],top:'#9da0aa',bareTop:'#62656e',
    grass:['#8a8d97','#cfd2da','#cfd2da'],blades:0,flora:['dish','stone'],floraN:0.6,rock:'#a0a3ad',bed:['#33353d','#17181d'],
    fauna:'none',weather:'none',event:'sat',shape:'craters',grav:0.55,windMax:0,night:1}),
  mkScene('mars','Red Planet',{sky:['#5f331e','#b9693c','#e3a56e','#f0c79a'],body:{t:'sun',x:0.3,y:0.26,r:11,col:'#eaf6ff',glow:['rgba(200,230,255,.6)','rgba(180,210,255,.2)','rgba(160,200,255,0)'],rays:0},
    back:[{t:'mesa',c:['#8a4a2c','#c0744a'],base:0.6,amp:0.2},{t:'mtn',c:['#6e3620','#964e2e'],base:0.67,amp:0.09,f:1.6,jag:3}],
    haze:'240,170,110',hazeA:0.34,vig:0.4,cloud:'240,200,160',cloudA:0.22,cloudN:3,soil:['#8a4526','#6a3219','#35170c'],top:'#a85a34',bareTop:'#6e3820',
    grass:['#9a4f2c','#d9824f','#d9824f'],blades:0,flora:['stone','dish'],floraN:0.6,rock:'#7a4a36',bed:['#3d1c10','#1c0c06'],
    fauna:'none',weather:'sand',wCol:'235,160,110',wN:40,shape:'mesa',grav:0.75,windMax:12}),
  mkScene('autumn','Autumn Forest',{sky:['#4f76a2','#b9a98c','#f3d9a4'],body:{t:'sun',x:0.66,y:0.34,r:22,col:'#fff1cf',glow:GLOWSUN,rays:0.06},
    back:[{t:'mtn',c:['#9a6a4a','#d99a5a'],base:0.58,amp:0.18},{t:'pines',c:['#6a3f24','#a8622f'],base:0.66,amp:0.08}],
    haze:'255,210,150',vig:0.36,cloud:'255,240,220',cloudA:0.7,grass:['#7a6a2a','#d0ae44','#bd9a34'],
    flora:['round','pine','round'],floraN:1.3,leaf:['#d9622b','#b5411f','#f0a534'],weather:'leaves',wCol:'230,130,50',wN:45}),
  mkScene('blossom','Blossom Garden',{sky:['#6fa8e0','#c9c0ea','#f7c9d9','#ffe9ef'],body:{t:'sun',x:0.3,y:0.26,r:20,col:'#fff6f0',glow:GLOWDAY,rays:0.05},
    back:[{t:'pagoda',c:['#8a6a9a','#d9a9c4'],base:0.6,amp:0.2},{t:'mtn',c:['#6a4f86','#b98ab4'],base:0.66,amp:0.1,f:1.7,jag:2}],
    haze:'255,215,230',hazeA:0.32,vig:0.3,cloud:'255,235,242',cloudA:0.8,soil:['#6a4a3a','#4a3328','#241812'],
    grass:['#4f9a4a','#a9e07a','#8fd063'],flora:['round'],floraN:1.3,leaf:['#f6a9c6','#e77fab','#ffd3e2'],weather:'petals',wCol:'255,190,215',wN:50}),
  mkScene('storm','Storm Coast',{sky:['#0c1016','#232b38','#44505f','#6a7684'],body:{t:'none'},
    back:[{t:'sea',c:['#33424f','#141c24'],base:0.6,amp:0},{t:'mtn',c:['#161c26','#2b3644'],base:0.66,amp:0.12,f:1.5,jag:5}],
    haze:'120,140,160',hazeA:0.3,vig:0.5,cloud:'62,70,84',cloudA:0.85,cloudN:9,soil:['#3d3a36','#2a2826','#141312'],top:'#4a463f',bareTop:'#302d2a',
    grass:['#2f4a3a','#5f8f6a','#4f7f5c'],flora:['dead','pine'],leaf:['#274a38','#1a3528','#35604a'],rock:'#5a5a5e',
    faunaCol:'225,228,235',weather:'rain',wCol:'190,205,225',wN:110,event:'lightning',shape:'jagged',windMax:16,night:1}),
  mkScene('savanna','Savanna Dawn',{sky:['#e8742f','#f7b45a','#fde6a8'],body:{t:'sun',x:0.5,y:0.5,r:40,col:'#fff0b8',glow:GLOWSUN,rays:0.05},
    back:[{t:'mtn',c:['#b0683a','#e8a860'],base:0.6,amp:0.1,f:0.7,jag:1},{t:'dunes',c:['#8a5a2a','#c98a44'],base:0.67,amp:0.06}],
    haze:'255,200,120',hazeA:0.32,vig:0.36,cloud:'255,220,170',cloudA:0.5,cloudN:4,soil:['#7a5a30','#5a4022','#2a1c0e'],top:'#9a7a3c',bareTop:'#6a5028',
    grass:['#b89a3c','#ecd470','#dcc058'],blades:2,flora:['acacia'],floraN:0.8,leaf:['#5a7a2c','#44601f','#7a9a3c'],wCol:'255,225,150',shape:'dunes'}),
  mkScene('canyon','Canyon Mesa',{sky:['#2a78c4','#8fc4ea','#f3d9b0'],body:{t:'sun',x:0.16,y:0.2,r:24,col:'#fffbe8',glow:GLOWDAY,rays:0.06},
    back:[{t:'mesa',c:['#b5542c','#e08a4a'],base:0.58,amp:0.24},{t:'mesa',c:['#8a3a1e','#b85a30'],base:0.67,amp:0.12}],
    haze:'255,205,160',vig:0.3,cloud:'255,255,255',cloudA:0.6,cloudN:4,soil:['#b05a30','#8a3f20','#4a1f0f'],top:'#c96f3c',bareTop:'#8a4826',
    grass:['#b86434','#ee9f60','#ee9f60'],blades:0,flora:['cactus','dead','stone'],floraN:0.8,leaf:['#5a8a4a','#44703a','#7aa35a'],rock:'#a86a48',bed:['#4a2010','#220e06'],
    weather:'sand',wCol:'240,180,130',wN:20,shape:'mesa'}),
  mkScene('swamp','Misty Swamp',{sky:['#16241c','#3a5a44','#8aa37a'],body:{t:'moon',x:0.7,y:0.2,r:22,col:'#e8f3d0',glow:['rgba(220,240,190,.4)','rgba(190,220,160,.16)','rgba(170,200,140,0)'],rays:0},stars:0.3,
    back:[{t:'pines',c:['#22382c','#3f5f48'],base:0.6,amp:0.1},{t:'pines',c:['#16261c','#2c4434'],base:0.67,amp:0.06}],
    haze:'170,200,160',hazeA:0.48,vig:0.5,cloud:'150,180,150',cloudA:0.5,soil:['#3a3a24','#28281a','#12120c'],top:'#4a4a2a',bareTop:'#30301e',
    grass:['#3a5a2a','#7a9a4a','#6a8a3f'],blades:2,flora:['dead','round','kelp'],floraN:1.2,leaf:['#3f6a34','#2c4f26','#5f8a44'],trunk:'#2c2418',rock:'#5a5f4a',
    fauna:'bats',faunaCol:'12,16,12',weather:'rain',wCol:'190,215,190',wN:40,flies:'200,255,120',night:1,windMax:6}),
  mkScene('crystal','Crystal Cavern',{sky:['#08051a','#1a0f3a','#2a1a55'],body:{t:'none'},
    back:[{t:'cave',c:['#140c2c','#241848'],base:0.66,amp:0.2},{t:'spires',c:['#1c1238','#34225c'],base:0.7,amp:0.14}],
    haze:'150,90,255',hazeA:0.16,vig:0.55,cloudN:0,soil:['#2f2848','#211c36','#0f0c1c'],top:'#3f3660',bareTop:'#2a2444',
    grass:['#3a3058','#a88cff','#a88cff'],blades:0,flora:['crystal'],floraN:1.2,leaf:['#7cf0ff','#b07cff','#ff7cd9'],rock:'#6a5fa8',bed:['#1a1430','#0a0814'],
    fauna:'bats',faunaCol:'10,6,20',weather:'spores',wCol:'160,220,255',wN:40,shape:'jagged',windMax:3,night:1}),
  mkScene('sky','Sky Islands',{sky:['#1a5cbc','#58a8f0','#bfe6ff','#ffffff'],body:{t:'sun',x:0.84,y:0.14,r:26,col:'#ffffff',glow:GLOWDAY,rays:0.08},
    back:[{t:'islands',c:['#6aa84f','#7a6a58'],base:0.6,amp:0.2},{t:'dunes',c:['#e8f4ff','#ffffff'],base:0.74,amp:0.06}],
    haze:'255,255,255',hazeA:0.34,vig:0.25,cloud:'255,255,255',cloudA:0.95,cloudN:11,soil:['#6a5a44','#4a3e2e','#231d15'],top:'#7a6a4c',
    grass:['#4aa53a','#b4f274','#97e259'],leaf:['#3f9a3a','#2c7a2e','#6abf4c'],wCol:'255,255,255',shape:'peak',windMax:15}),
  mkScene('space','Asteroid Belt',{sky:['#04020c','#150a2e','#2b1048','#0a1a3a'],nebula:['180,60,220','60,120,255','255,90,140'],
    body:{t:'ring',x:0.76,y:0.26,r:30,col:'#e0a86a',glow:['rgba(255,200,140,.25)','rgba(255,170,110,.08)','rgba(255,150,90,0)'],rays:0},stars:2,
    back:[{t:'asteroids',c:['#5a566c','#2a2836'],base:0.6,amp:0.2}],
    haze:'120,90,200',hazeA:0.1,vig:0.5,cloudN:0,soil:['#4a4658','#33303f','#17151f'],top:'#5c586c',bareTop:'#3c3948',
    grass:['#55516a','#a29dc0','#a29dc0'],blades:0,flora:['stone'],floraN:0.5,rock:'#7a7690',bed:['#232130','#0e0d14'],
    fauna:'none',weather:'spores',wCol:'200,190,255',wN:22,event:'meteor',shape:'craters',grav:0.5,windMax:0,night:1}),
  mkScene('mushroom','Mushroom Grove',{sky:['#070c1e','#1a2a4a','#2a5a6a','#3f8a80'],body:{t:'moon',x:0.24,y:0.2,r:20,col:'#c9fff0',glow:['rgba(150,255,230,.45)','rgba(110,230,210,.16)','rgba(90,210,190,0)'],rays:0},stars:0.8,
    back:[{t:'spires',c:['#14283c','#2a5a66'],base:0.62,amp:0.2},{t:'pines',c:['#0e1c2c','#1c3c48'],base:0.68,amp:0.07}],
    haze:'120,255,220',hazeA:0.22,vig:0.5,cloud:'110,170,180',cloudA:0.3,cloudN:4,soil:['#2f2a3a','#201c2a','#0f0d16'],top:'#3f384c',bareTop:'#2a2536',
    grass:['#2a5a4a','#5fd0a0','#4fbf90'],flora:['mushroom'],floraN:1.3,leaf:['#ff6a9a','#7cf0ff','#ffd36a'],glowRGB:['255,106,154','124,240,255','255,211,106'],rock:'#4a465c',
    fauna:'bats',faunaCol:'8,12,20',weather:'spores',wCol:'255,180,230',wN:36,flies:'120,255,220',night:1}),
  mkScene('aurora','Aurora Fjord',{sky:['#02060f','#061a2c','#0c3040','#1a4a4a'],body:{t:'moon',x:0.84,y:0.14,r:11,col:'#f0f8ff',glow:GLOWMOON,rays:0},stars:1.5,
    back:[{t:'mtn',c:['#16283c','#3a5a70'],base:0.58,amp:0.24,snow:1},{t:'ice',c:['#24465c','#4f7f96'],base:0.67,amp:0.1}],
    haze:'90,220,200',hazeA:0.16,vig:0.5,cloud:'120,160,180',cloudA:0.25,cloudN:2,soil:['#5d7080','#40505c','#1f2930'],top:'#cfe0ea',bareTop:'#566673',
    grass:['#dbe8f0','#ffffff','#ffffff'],blades:0,flora:['snowpine'],leaf:['#1f4a3c','#16362c','#2c6050'],rock:'#9ab0be',bed:['#24323c','#10181d'],
    fauna:'none',weather:'snow',wCol:'255,255,255',wN:50,event:'aurora',windMax:9,night:1}),
  mkScene('beach','Tropical Beach',{sky:['#1688d4','#6fd0f0','#e8fbff'],body:{t:'sun',x:0.7,y:0.18,r:26,col:'#fffbe8',glow:GLOWDAY,rays:0.07},
    back:[{t:'sea',c:['#5fd0e0','#1a7fb8'],base:0.58,amp:0},{t:'dunes',c:['#3f9a5a','#8fd08a'],base:0.63,amp:0.05}],
    haze:'230,250,255',vig:0.25,cloud:'255,255,255',cloudA:0.9,soil:['#e8d49a','#c9b074','#8a7448'],top:'#f3e2ae',bareTop:'#c4ad78',
    grass:['#eedca0','#fff5cc','#fff5cc'],blades:0,flora:['palm','stone'],leaf:['#3fa04a','#2a7f38','#6cc05a'],rock:'#a89a80',bed:['#6a5a3a','#342c1c'],
    faunaCol:'240,240,245',wCol:'255,255,255',shape:'dunes',windMax:9}),
  mkScene('wheat','Golden Fields',{sky:['#4288d4','#a9d4f3','#fdf3d0'],body:{t:'sun',x:0.24,y:0.24,r:24,col:'#fffbe8',glow:GLOWDAY,rays:0.06},
    back:[{t:'dunes',c:['#7aa85a','#c0dc8a'],base:0.6,amp:0.1},{t:'dunes',c:['#c9a83a','#ecd472'],base:0.67,amp:0.07}],
    haze:'255,240,190',vig:0.28,cloud:'255,255,255',cloudA:0.85,top:'#8a6a3a',grass:['#c9a22f','#f5dc70','#ebcc50'],blades:2,
    flora:['mill','round'],floraN:0.7,leaf:['#4f9a3a','#3a7a2e','#74b54c'],wCol:'255,235,160',shape:'dunes'}),
  mkScene('haunted','Haunted Hollow',{sky:['#07040f','#1a0f2e','#3a1f4a','#5a3a5a'],body:{t:'moon',x:0.5,y:0.3,r:44,col:'#f3ecc0',glow:['rgba(255,245,190,.4)','rgba(230,210,160,.14)','rgba(210,190,140,0)'],rays:0},stars:0.8,
    back:[{t:'ruins',c:['#150d22','#2a1a3a'],base:0.6,amp:0.2},{t:'pines',c:['#0c0716','#1c1128'],base:0.67,amp:0.08}],
    haze:'180,150,220',hazeA:0.36,vig:0.55,cloud:'90,70,120',cloudA:0.5,soil:['#2f2a2f','#1f1c20','#0f0d10'],top:'#3a343c',bareTop:'#262228',
    grass:['#2a3a2f','#5a7a5f','#4a6a50'],flora:['dead','grave','grave'],trunk:'#1a1418',rock:'#5a5560',
    fauna:'bats',faunaCol:'6,4,10',weather:'ash',wCol:'200,190,220',wN:40,flies:'150,255,170',night:1}),
  mkScene('synth','Synth Grid',{sky:['#0a0220','#2a0a4a','#7a1a7a','#ff5a8a'],body:{t:'stripe',x:0.5,y:0.44,r:46,col:'#ffe36a',col2:'#ff3fa4',cut:'#5a1468',glow:['rgba(255,120,200,.5)','rgba(255,60,180,.2)','rgba(255,40,160,0)'],rays:0},stars:1,
    back:[{t:'grid',c:['#3ff0ff','#12052a'],base:0.62,amp:0.18}],
    haze:'255,80,200',hazeA:0.14,vig:0.5,cloudN:0,soil:['#14062a','#0d041c','#06020e'],top:'#1c0a3a',bareTop:'#12062a',
    grass:['#2a0a4a','#ff3fd4','#ff3fd4'],blades:0,gridT:1,flora:[],rock:'#3a1a6a',bed:['#12052a','#05010e'],
    fauna:'none',weather:'none',event:'meteor',shape:'peak',night:1}),
  mkScene('bamboo','Bamboo Highlands',{sky:['#628e9c','#b5d0c8','#e8f0e0'],body:{t:'sun',x:0.6,y:0.22,r:20,col:'#ffffff',glow:GLOWDAY,rays:0.03},
    back:[{t:'mtn',c:['#5a8a7a','#b0d0c0'],base:0.56,amp:0.26,f:0.8,jag:2},{t:'mtn',c:['#3f6f5f','#7fae98'],base:0.64,amp:0.14,f:1.4,jag:2}],
    haze:'230,245,235',hazeA:0.46,vig:0.32,cloud:'255,255,255',cloudA:0.7,cloudN:8,soil:['#54432c','#3a2e1e','#1a150e'],
    grass:['#3f8a3a','#9adf6a','#7fca55'],flora:['bamboo','bamboo','round'],floraN:1.4,leaf:['#5aa04a','#3f8038','#8ac86a'],
    weather:'rain',wCol:'220,235,240',wN:35}),
  mkScene('reef','Coral Reef',{sky:['#2aa6b8','#1a8ab0','#0f6a9a','#0a4a7a'],body:{t:'none'},
    back:[{t:'mtn',c:['#0c4a6a','#1a6f8a'],base:0.58,amp:0.2,f:0.9,jag:6},{t:'spires',c:['#083a55','#125a74'],base:0.68,amp:0.12}],
    haze:'80,200,220',hazeA:0.26,vig:0.5,cloudN:0,soil:['#c9b98a','#9a8c66','#5a5038'],top:'#e0d2a0',bareTop:'#a89a70',
    grass:['#d9cc9a','#f5ebc4','#f5ebc4'],blades:0,flora:['kelp','coral','coral'],floraN:1.3,leaf:['#ff7a6a','#ffb04a','#3fd0a0'],rock:'#7a8a8a',bed:['#3a4a4a','#1a2424'],
    fauna:'fish',faunaCol:'255,170,60',weather:'bubbles',wCol:'220,250,255',wN:40,event:'rays',grav:0.7,windMax:6,under:1}),
  mkScene('waste','Ashen Wasteland',{sky:['#262626','#5a5248','#8a7a66','#b09a7a'],body:{t:'sun',x:0.3,y:0.3,r:20,col:'#e8a070',glow:GLOWRED,rays:0},
    back:[{t:'city',c:['#3a3632','#5a5248'],base:0.62,amp:0.24,lit:'0,0,0',win:0.12},{t:'ruins',c:['#24211e','#3a3530'],base:0.68,amp:0.14}],
    haze:'170,150,120',hazeA:0.42,vig:0.45,cloud:'80,75,70',cloudA:0.7,cloudN:7,soil:['#4a443c','#332f2a','#181614'],top:'#5a534a',bareTop:'#3a3530',
    grass:['#4a443a','#7f7666','#7f7666'],blades:0,flora:['dead','stone'],trunk:'#221d18',rock:'#6a655c',
    faunaCol:'12,12,12',weather:'ash',wCol:'190,185,175',wN:60,windMax:11}),
  mkScene('ice','Glacier Canyon',{sky:['#34689e','#8ac0e8','#e0f3ff'],body:{t:'sun',x:0.5,y:0.16,r:20,col:'#ffffff',glow:GLOWDAY,rays:0.05},
    back:[{t:'ice',c:['#9ad0f0','#e4f6ff'],base:0.58,amp:0.26},{t:'ice',c:['#6aa8d0','#b9e2f6'],base:0.67,amp:0.13}],
    haze:'220,240,255',hazeA:0.3,vig:0.3,cloud:'255,255,255',cloudA:0.6,cloudN:4,soil:['#8ac6e8','#5a9ac8','#2a5a8a'],top:'#bfe6fa',bareTop:'#6aa6d0',
    grass:['#cfeeff','#ffffff','#ffffff'],blades:0,flora:['crystal','snowpine'],leaf:['#dff6ff','#a9e0ff','#ffffff'],glowRGB:['200,240,255','170,225,255','255,255,255'],
    rock:'#e0f3ff',bed:['#1f4a78','#0c2444'],fauna:'none',weather:'sparkle',wCol:'255,255,255',wN:44,shape:'jagged'}),
  mkScene('xeno','Xeno Garden',{sky:['#180a38','#5a1f7a','#c94f9a','#ffb08a'],body:{t:'twin',x:0.66,y:0.3,r:22,col:'#fff0c9',col2:'#9ae8ff',glow:['rgba(255,200,220,.55)','rgba(255,140,200,.2)','rgba(255,120,190,0)'],rays:0.03},stars:0.6,
    back:[{t:'spires',c:['#3a1a6a','#8a3f9a'],base:0.6,amp:0.24},{t:'mtn',c:['#24104a','#5a2a7a'],base:0.67,amp:0.1,f:1.6,jag:2}],
    haze:'255,140,210',hazeA:0.24,vig:0.42,cloud:'255,170,220',cloudA:0.4,cloudN:5,soil:['#3a2a5a','#281c40','#120c20'],top:'#4f3a78',bareTop:'#342650',
    grass:['#2fa0a0','#6ff0e0','#55e0d0'],blades:2,flora:['bulb','mushroom','bulb'],floraN:1.2,leaf:['#6ff0e0','#ff7ad9','#ffe36a'],glowRGB:['111,240,224','255,122,217','255,227,106'],
    trunk:'#2a6a7a',rock:'#6a5a9a',bed:['#1c1234','#0b0716'],fauna:'jelly',faunaCol:'160,255,240',weather:'spores',wCol:'255,230,150',wN:36,grav:0.85}),
  mkScene('salt','Salt Flats',{sky:['#5f86d2','#c9b8e8','#ffd9c9','#fff3e0'],body:{t:'sun',x:0.5,y:0.52,r:26,col:'#fff6e0',glow:GLOWSUN,rays:0.04},
    back:[{t:'mtn',c:['#8a7ab0','#d9b8c9'],base:0.62,amp:0.1,f:0.8,jag:1}],
    haze:'255,225,215',hazeA:0.36,vig:0.25,cloud:'255,240,240',cloudA:0.6,cloudN:4,soil:['#e8e6e0','#bfbcb4','#7a7872'],top:'#f6f4ee',bareTop:'#b5b2aa',
    grass:['#eeeae2','#ffffff','#ffffff'],blades:0,flora:[],rock:'#cfcac0',bed:['#5a5852','#2c2b28'],wCol:'255,255,255',shape:'flat',windMax:7}),
  mkScene('yard','Steel Yard',{sky:['#353f4a','#6a7682','#a9aeb0','#d9d0c0'],body:{t:'sun',x:0.72,y:0.3,r:20,col:'#fff3dc',glow:GLOWSUN,rays:0.02},
    back:[{t:'factory',c:['#2c333c','#4a545f'],base:0.62,amp:0.26},{t:'city',c:['#1c2228','#343c46'],base:0.69,amp:0.12,lit:'255,200,110',win:0.2}],
    haze:'200,190,170',hazeA:0.32,vig:0.42,cloud:'120,125,130',cloudA:0.7,cloudN:7,soil:['#4a4a4e','#343438','#18181b'],top:'#5c5c62',bareTop:'#3c3c42',
    grass:['#4a4a50','#f0b030','#f0b030'],blades:0,flora:['lamp','stone'],floraN:0.7,glowRGB:['255,200,110','255,200,110','255,200,110'],rock:'#6a6a72',
    weather:'embers',wCol:'255,170,70',wN:14,shape:'steps'}),
  mkScene('lantern','Lantern Night',{sky:['#050818','#101c3c','#2a2a5a','#5a3a5a'],body:{t:'moon',x:0.18,y:0.2,r:16,col:'#f3ecd8',glow:GLOWMOON,rays:0},stars:1.2,
    back:[{t:'pagoda',c:['#141a38','#2a2c58'],base:0.6,amp:0.2},{t:'mtn',c:['#0c1028','#1c2044'],base:0.66,amp:0.1,f:1.7,jag:2}],
    haze:'255,150,90',hazeA:0.16,vig:0.5,cloud:'90,90,140',cloudA:0.3,cloudN:4,soil:['#3b3443','#27222f','#121019'],top:'#4b4049',bareTop:'#352c33',
    grass:['#254a3a','#4f9a6c','#3f8a5e'],flora:['round','lamp'],leaf:['#1f4a36','#143325','#2f6a4c'],glowRGB:['255,170,90','255,150,70','255,190,110'],
    fauna:'none',weather:'lanterns',wCol:'255,160,70',wN:26,night:1,windMax:6}),
  /* ----- myth pack: places from Norse, Greek, Egyptian and Arthurian legend ----- */
  mkScene('valhalla','Valhalla',{pack:'myth',sky:['#2a1a3a','#7a3a4a','#e08a3a','#ffd98a'],body:{t:'sun',x:0.5,y:0.46,r:30,col:'#fff0c0',glow:GLOWSUN,rays:0.06},stars:0.3,
    back:[{t:'mtn',c:['#5a3a5a','#c9785a'],base:0.58,amp:0.2,snow:1},{t:'halls',c:['#3a2418','#7a4a24'],base:0.62,amp:0.26}],
    haze:'255,200,120',hazeA:0.3,vig:0.42,cloud:'255,210,160',cloudA:0.55,cloudN:5,
    grass:['#4a7a36','#a8d45c','#8fc452'],flora:['banner','brazier','pine','banner'],floraN:1.1,flag:['#b8322a','#d9a52a','#2f5f9a'],glowRGB:['255,170,80','255,150,60','255,200,110'],
    faunaCol:'12,10,14',weather:'embers',wCol:'255,190,90',wN:18,windMax:9}),
  mkScene('bifrost','Bifröst',{pack:'myth',sky:['#050818','#101c4a','#2a3a7a','#6a5a9a'],body:{t:'moon',x:0.82,y:0.14,r:12,col:'#f3f6ff',glow:GLOWMOON,rays:0},stars:1.8,
    back:[{t:'rainbow',c:['#1a2a5a','#3a4a8a'],base:0.62,amp:0.16},{t:'mtn',c:['#16204a','#3a4a7a'],base:0.66,amp:0.14,f:1.4,jag:3,snow:1}],
    haze:'150,170,255',hazeA:0.2,vig:0.5,cloud:'150,160,220',cloudA:0.3,cloudN:4,soil:['#5d6a8a','#40496a','#1f2438'],top:'#cfd8f0',bareTop:'#566080',
    grass:['#dbe4f6','#ffffff','#ffffff'],blades:0,flora:['rune','snowpine','rune'],leaf:['#1f4a4c','#16363c','#2c6060'],glowRGB:['255,120,120','120,255,170','140,170,255'],rock:'#8a94b4',bed:['#242a44','#101424'],
    fauna:'none',weather:'sparkle',wCol:'255,255,255',wN:44,event:'aurora',shape:'peak',windMax:12,night:1}),
  mkScene('yggdrasil','Roots of Yggdrasil',{pack:'myth',sky:['#0e3a34','#2f7a5a','#9ad08a','#e8f6c0'],body:{t:'sun',x:0.2,y:0.34,r:18,col:'#fbffe0',glow:GLOWDAY,rays:0.08},
    back:[{t:'tree',c:['#2f7a3a','#3a2a1c','#4f9a45'],base:0.62,amp:0.2},{t:'pines',c:['#1d4c34','#3f8058'],base:0.68,amp:0.07}],
    haze:'200,255,200',hazeA:0.36,vig:0.42,cloud:'255,255,255',cloudA:0.35,cloudN:3,soil:['#4a3a24','#33281a','#17120c'],top:'#5a4a2c',bareTop:'#3d3220',
    grass:['#2f7d32','#8fdc5a','#72c94a'],blades:2,flora:['round','rune','mushroom','round'],floraN:1.3,leaf:['#3f9a3a','#2c7a2e','#7fcf5a'],glowRGB:['150,255,170','120,240,255','255,230,130'],rock:'#6f7a66',
    weather:'leaves',wCol:'150,220,110',wN:34,flies:'200,255,140',windMax:7}),
  mkScene('jotunheim','Jötunheim',{pack:'myth',sky:['#3a5a7a','#8fb0cc','#dbe8f2'],body:{t:'sun',x:0.7,y:0.3,r:14,col:'#ffffff',glow:GLOWDAY,rays:0.02},
    back:[{t:'ice',c:['#8fc0e0','#e4f4ff'],base:0.56,amp:0.34},{t:'mtn',c:['#5f88a8','#b8d4e6'],base:0.66,amp:0.16,f:1.3,jag:6,snow:1}],
    haze:'230,242,255',hazeA:0.42,vig:0.36,cloud:'235,242,250',cloudA:0.8,cloudN:8,soil:['#7d8f9e','#566673','#2b363f'],top:'#e6f0f6',bareTop:'#6b7c8a',
    grass:['#e3eef5','#ffffff','#ffffff'],blades:0,flora:['snowpine','rune','stone'],leaf:['#2d5a44','#1f4334','#3f7358'],glowRGB:['160,220,255','200,240,255','120,200,255'],rock:'#b9c6d0',bed:['#3a4955','#1c252d'],
    fauna:'none',weather:'snow',wCol:'255,255,255',wN:110,shape:'jagged',windMax:16}),
  mkScene('muspelheim','Muspelheim',{pack:'myth',sky:['#0c0303','#3a0a06','#8a1f0a','#e0601a'],body:{t:'eclipse',x:0.7,y:0.22,r:22,col:'#ffb060',glow:GLOWRED,rays:0},
    back:[{t:'volcano',c:['#241010','#5a1c12'],base:0.6,amp:0.24},{t:'spires',c:['#140808','#3a120c'],base:0.68,amp:0.16}],
    haze:'255,90,30',hazeA:0.34,vig:0.55,cloud:'60,40,40',cloudA:0.7,cloudN:8,soil:['#3a2a2a','#221818','#0e0808'],top:'#4a3430',bareTop:'#2a1e1e',
    grass:['#2a2020','#ff7a2a','#ff7a2a'],blades:0,flora:['dead','brazier','stone'],trunk:'#1a1210',glowRGB:['255,140,50','255,100,40','255,180,80'],rock:'#55484a',bed:['#6a1a06','#c8520c'],lava:1,
    fauna:'none',weather:'embers',wCol:'255,140,40',wN:60,shape:'jagged',windMax:7,night:1}),
  mkScene('niflheim','Niflheim',{pack:'myth',sky:['#10161e','#2a3a4a','#5a7080','#8aa0aa'],body:{t:'moon',x:0.3,y:0.22,r:20,col:'#dfeaf0',glow:GLOWMOON,rays:0},stars:0.3,
    back:[{t:'ice',c:['#3a5466','#7a98a8'],base:0.58,amp:0.22},{t:'pines',c:['#16222a','#2c3e48'],base:0.67,amp:0.07}],
    haze:'190,215,225',hazeA:0.62,vig:0.5,cloud:'150,170,180',cloudA:0.6,cloudN:9,soil:['#4a5660','#333d46','#161b20'],top:'#9fb2bc',bareTop:'#46525c',
    grass:['#a9bcc6','#dfeaf0','#dfeaf0'],blades:0,flora:['dead','rune','grave'],trunk:'#1c2226',glowRGB:['150,230,255','170,255,230','200,220,255'],rock:'#7a8a94',bed:['#1c262e','#0a0e12'],
    fauna:'none',weather:'ash',wCol:'225,238,245',wN:70,windMax:5,night:1}),
  mkScene('fjord','Longship Fjord',{pack:'myth',sky:['#2a6ab8','#7ab8e8','#d0ecfa'],body:{t:'sun',x:0.76,y:0.2,r:22,col:'#fffbe8',glow:GLOWDAY,rays:0.06},
    back:[{t:'mtn',c:['#5a7a94','#b8d0e0'],base:0.56,amp:0.3,f:0.8,jag:5,snow:1},{t:'sea',c:['#3f8fb8','#14486a'],base:0.62,amp:0},{t:'ships',c:['#3a2a1c','#3a2a1c'],base:0.63,amp:0.1,n:3,sail:'#c9463a'}],
    haze:'220,240,255',hazeA:0.26,vig:0.3,cloud:'255,255,255',cloudA:0.85,cloudN:6,soil:['#5a5046','#3d362e','#1c1814'],top:'#6a5e4c',
    grass:['#3f8a3a','#9adf6a','#7fca55'],flora:['pine','banner','stone','pine'],flag:['#c9463a','#e8e0d0','#2f5f9a'],leaf:['#2f6a38','#1f4d2a','#4f8f45'],rock:'#8a8a8e',
    faunaCol:'245,245,250',wCol:'255,255,255',shape:'peak',windMax:13}),
  mkScene('olympus','Mount Olympus',{pack:'myth',sky:['#1a4aa8','#5a9ae8','#c0e0ff','#ffffff'],body:{t:'sun',x:0.5,y:0.12,r:26,col:'#ffffff',glow:GLOWDAY,rays:0.09},
    back:[{t:'mtn',c:['#8a9ac0','#e0e8f6'],base:0.56,amp:0.28,f:0.7,jag:3,snow:1},{t:'temple',c:['#f6f0e0','#c9c0a8'],base:0.62,amp:0.2,n:2,big:1.3},{t:'dunes',c:['#f0f6ff','#ffffff'],base:0.72,amp:0.06}],
    haze:'255,255,255',hazeA:0.38,vig:0.25,cloud:'255,255,255',cloudA:0.95,cloudN:11,soil:['#d9d2c0','#a8a08c','#5a5446'],top:'#efe8d6',bareTop:'#b0a892',
    grass:['#5aa04a','#b4f274','#97e259'],flora:['column','cypress','brazier','column'],stone:'#f3ecdc',leaf:['#2f6a3a','#245a30','#3f8048'],glowRGB:['255,200,110','255,180,90','255,220,140'],rock:'#d0c8b4',bed:['#6a6456','#33302a'],
    faunaCol:'250,250,255',weather:'motes',wCol:'255,240,190',wN:30,shape:'peak',windMax:14}),
  mkScene('styx','River Styx',{pack:'myth',sky:['#020806','#0a1c18','#16342c','#24483c'],body:{t:'none'},
    back:[{t:'cave',c:['#0a1412','#16282a'],base:0.64,amp:0.2},{t:'sea',c:['#1c4a44','#06100e'],base:0.63,amp:0},{t:'ships',c:['#040806','#040806'],base:0.64,amp:0.08,n:1,boat:1}],
    haze:'90,220,170',hazeA:0.2,vig:0.6,cloudN:0,soil:['#2a322e','#1c2220','#0c100e'],top:'#3a4640',bareTop:'#262e2a',
    grass:['#2a3a34','#6ad0a0','#6ad0a0'],blades:0,flora:['dead','brazier','grave','dead'],trunk:'#141a18',glowRGB:['110,255,190','90,230,200','150,255,170'],rock:'#4a5a54',bed:['#101816','#040807'],
    fauna:'bats',faunaCol:'4,8,6',weather:'spores',wCol:'170,255,210',wN:40,flies:'150,255,200',shape:'jagged',windMax:3,night:1}),
  mkScene('labyrinth','Labyrinth of Crete',{pack:'myth',sky:['#3a7ac8','#9acaf0','#f6e6c0'],body:{t:'sun',x:0.24,y:0.18,r:24,col:'#fffbe8',glow:GLOWDAY,rays:0.06},
    back:[{t:'dunes',c:['#8aa86a','#c8d8a0'],base:0.56,amp:0.1},{t:'maze',c:['#e0c79a','#a8824e'],base:0.68,amp:0.24}],
    haze:'255,235,190',hazeA:0.3,vig:0.3,cloud:'255,255,255',cloudA:0.7,cloudN:4,soil:['#c9a878','#a07e50','#5a4426'],top:'#dcc090',bareTop:'#a88a5c',
    grass:['#d4b884','#f3e0b0','#f3e0b0'],blades:0,flora:['column','brazier','cypress','stone'],stone:'#efe2c4',leaf:['#2f6a3a','#245a30','#3f8048'],glowRGB:['255,190,100','255,170,80','255,210,130'],rock:'#b89a6e',bed:['#5a4326','#2c2012'],
    wCol:'255,235,190',shape:'steps',windMax:6}),
  mkScene('forge','Forge of Hephaestus',{pack:'myth',sky:['#0a0606','#2a1008','#6a2a0c','#c8641a'],body:{t:'none'},
    back:[{t:'forge',c:['#1c1210','#4a2014'],base:0.62,amp:0.24}],
    haze:'255,120,40',hazeA:0.3,vig:0.55,cloud:'50,40,40',cloudA:0.7,cloudN:6,soil:['#3a3434','#242020','#0f0c0c'],top:'#4a4444',bareTop:'#2a2626',
    grass:['#2c2828','#ffa040','#ffa040'],blades:0,flora:['brazier','stone','brazier'],floraN:0.9,glowRGB:['255,170,70','255,130,40','255,200,110'],rock:'#5a5456',bed:['#6a1a06','#c8520c'],lava:1,
    fauna:'none',weather:'embers',wCol:'255,170,60',wN:44,shape:'steps',windMax:5,night:1}),
  mkScene('aegean','Aegean Isles',{pack:'myth',sky:['#1478d0','#62c4f0','#e0f8ff'],body:{t:'sun',x:0.3,y:0.16,r:26,col:'#fffbe8',glow:GLOWDAY,rays:0.07},
    back:[{t:'sea',c:['#4ac0e0','#1466a8'],base:0.57,amp:0},{t:'ships',c:['#5a3a20','#5a3a20'],base:0.58,amp:0.08,n:3,sail:'#f3ecd8',oars:1},{t:'dunes',c:['#6aa85a','#b8d88a'],base:0.66,amp:0.07}],
    haze:'230,250,255',hazeA:0.24,vig:0.25,cloud:'255,255,255',cloudA:0.9,cloudN:5,soil:['#e0d0a0','#c0a878','#80684a'],top:'#efe0b4',bareTop:'#c0a87c',
    grass:['#8fb85a','#d8ee9a','#c4e080'],flora:['cypress','column','round','stone'],stone:'#f6f0e2',leaf:['#7a9a6a','#5f8054','#a8c090'],rock:'#b0a48c',bed:['#6a5a3a','#342c1c'],
    faunaCol:'245,245,250',wCol:'255,255,255',shape:'dunes',windMax:12}),
  mkScene('troy','Fields of Troy',{pack:'myth',sky:['#3a2a4a','#8a4a4a','#e08a4a','#ffd9a0'],body:{t:'sun',x:0.2,y:0.5,r:30,col:'#ffe9b8',glow:GLOWSUN,rays:0.05},stars:0.3,
    back:[{t:'horse',c:['#c9a070','#7a5a3a'],base:0.64,amp:0.22,wood:'#4a3018'},{t:'dunes',c:['#8a6a3a','#c09a5a'],base:0.7,amp:0.05}],
    haze:'255,190,120',hazeA:0.34,vig:0.42,cloud:'255,200,160',cloudA:0.5,cloudN:5,soil:['#7a5a34','#5a4024','#2a1c0e'],top:'#9a7a44',bareTop:'#6a5028',
    grass:['#a88a3c','#e0c870','#d0b458'],blades:2,flora:['banner','dead','stone','banner'],floraN:0.9,flag:['#b8322a','#2a2a6a','#e0c060'],rock:'#8a7a5c',
    faunaCol:'16,12,10',weather:'ash',wCol:'240,220,190',wN:30,shape:'dunes',windMax:10}),
  mkScene('giza','Giza at Sunset',{pack:'myth',sky:['#3a1a4a','#b8442a','#f08a2a','#ffd080'],body:{t:'sun',x:0.62,y:0.52,r:44,col:'#fff0b0',glow:GLOWSUN,rays:0.05},
    back:[{t:'pyramids',c:['#e8b060','#8a5a2a'],base:0.64,amp:0.26,cap:1},{t:'dunes',c:['#c98a44','#e8b870'],base:0.69,amp:0.07}],
    haze:'255,180,100',hazeA:0.34,vig:0.36,cloud:'255,190,140',cloudA:0.4,cloudN:3,soil:['#d9a860','#b08040','#6a4a24'],top:'#e8be78',bareTop:'#b08a4c',
    grass:['#e0b46c','#f8dca0','#f8dca0'],blades:0,flora:['obelisk','palm','stone','palm'],floraN:0.8,stone:'#d9a86a',leaf:['#4d8a4a','#3a6e3a','#6aa35a'],rock:'#b8925e',bed:['#5a3c1c','#2c1c0c'],
    weather:'sand',wCol:'245,205,140',wN:34,shape:'dunes',windMax:11}),
  mkScene('karnak','Halls of Karnak',{pack:'myth',sky:['#2a70c0','#86c0ec','#f6e2b0'],body:{t:'sun',x:0.8,y:0.18,r:26,col:'#fffbe8',glow:GLOWDAY,rays:0.07},
    back:[{t:'pyramids',c:['#e0c08a','#b0905a'],base:0.6,amp:0.12},{t:'temple',c:['#e8c88a','#a87c44'],base:0.67,amp:0.24,n:2,eg:1,big:1.4}],
    haze:'255,230,170',hazeA:0.3,vig:0.28,cloud:'255,255,255',cloudA:0.5,cloudN:3,soil:['#d4aa68','#b0864a','#684a26'],top:'#e6c480',bareTop:'#ae8a50',
    grass:['#dcb878','#f6e0a8','#f6e0a8'],blades:0,flora:['obelisk','column','palm','brazier'],stone:'#e0b878',leaf:['#4d8a4a','#3a6e3a','#6aa35a'],glowRGB:['255,190,100','255,170,80','255,210,130'],rock:'#b89a6a',bed:['#5a4020','#2c1e0e'],
    wCol:'255,230,170',shape:'steps',windMax:7}),
  mkScene('duat','The Duat',{pack:'myth',sky:['#04020e','#120a34','#2a1a5a','#1a4a6a'],nebula:['60,120,255','200,150,60','90,40,200'],body:{t:'sun',x:0.5,y:0.56,r:18,col:'#ff9a4a',glow:GLOWRED,rays:0.03},stars:2,
    back:[{t:'temple',c:['#1a1840','#0c0a24'],base:0.66,amp:0.26,n:2,eg:1,big:1.5},{t:'spires',c:['#100e2c','#241c4a'],base:0.7,amp:0.1}],
    haze:'90,140,255',hazeA:0.16,vig:0.55,cloudN:0,soil:['#2a2850','#1c1a38','#0c0b1a'],top:'#3a3868',bareTop:'#262446',
    grass:['#2c2a58','#e0b84a','#e0b84a'],blades:0,flora:['obelisk','brazier','reed','brazier'],stone:'#3a3a6a',leaf:['#3a6a8a','#2a5070','#5a8aa8'],glowRGB:['90,200,255','120,160,255','255,210,110'],rock:'#4a4880',bed:['#16142e','#080712'],
    fauna:'bats',faunaCol:'6,4,14',weather:'spores',wCol:'255,215,120',wN:40,flies:'255,220,130',grav:0.9,windMax:4,night:1}),
  mkScene('nile','Nile Delta',{pack:'myth',sky:['#3a8ad8','#9ad4f4','#f0f6d0'],body:{t:'sun',x:0.2,y:0.2,r:24,col:'#fffbe8',glow:GLOWDAY,rays:0.06},
    back:[{t:'pyramids',c:['#e8cc94','#b89a64'],base:0.58,amp:0.1},{t:'sea',c:['#6ac0d0','#1f6a8a'],base:0.6,amp:0},{t:'dunes',c:['#5a9a4a','#a8d47a'],base:0.67,amp:0.05}],
    haze:'235,250,220',hazeA:0.28,vig:0.28,cloud:'255,255,255',cloudA:0.8,cloudN:5,soil:['#5a4a2c','#3d321e','#1c160c'],top:'#6a5a34',
    grass:['#3f9a3a','#a4e868','#88d850'],blades:2,flora:['reed','palm','reed','palm'],floraN:1.4,leaf:['#3fa04a','#2a7f38','#6cc05a'],rock:'#8a8468',
    faunaCol:'250,250,250',wCol:'255,255,230',flies:'220,255,150',shape:'dunes',windMax:8}),
  mkScene('camelot','Camelot',{pack:'myth',sky:['#2a70d0','#7ab8f0','#d0ecff'],body:{t:'sun',x:0.18,y:0.18,r:24,col:'#fffbe8',glow:GLOWDAY,rays:0.07},
    back:[{t:'dunes',c:['#6aa85a','#b0d88a'],base:0.58,amp:0.12},{t:'castle',c:['#b8b4ac','#7a766e'],base:0.66,amp:0.26,roof:'#3a5aa8',flag:'#d23a2a'}],
    haze:'230,245,255',hazeA:0.26,vig:0.28,cloud:'255,255,255',cloudA:0.9,cloudN:7,soil:['#6a5236','#4a3826','#221a12'],top:'#7a6040',
    grass:['#3f9a36','#a4ec68','#88dc52'],flora:['round','banner','apple','round'],floraN:1.2,flag:['#d23a2a','#2f5fb8','#e0b830'],leaf:['#3a8a3a','#2a6a2e','#62ad4c'],rock:'#9a968e',
    faunaCol:'30,30,40',wCol:'255,255,255',windMax:9}),
  mkScene('avalon','Isle of Avalon',{pack:'myth',sky:['#5a6a9a','#b0a8c8','#f0c8c0','#fff0dc'],body:{t:'sun',x:0.5,y:0.5,r:22,col:'#fff6e0',glow:GLOWSUN,rays:0.04},
    back:[{t:'mtn',c:['#8a8ab0','#d0c0d0'],base:0.56,amp:0.12,f:0.6,jag:1},{t:'sea',c:['#b8c4dc','#5a6a94'],base:0.6,amp:0},{t:'dunes',c:['#5a8a6a','#a8c8a0'],base:0.66,amp:0.08}],
    haze:'245,230,235',hazeA:0.56,vig:0.3,cloud:'255,245,245',cloudA:0.7,cloudN:8,soil:['#5a4a3a','#3d3228','#1c1612'],top:'#6a5a44',
    grass:['#4a9a52','#a8e890','#8cd878'],blades:2,flora:['apple','reed','round','apple'],floraN:1.3,leaf:['#4a9a4a','#357a3a','#74b860'],rock:'#8a8a94',
    faunaCol:'250,250,255',weather:'petals',wCol:'255,255,255',wN:40,flies:'255,240,190',shape:'dunes',windMax:6}),
  mkScene('atlantis','Atlantis',{pack:'myth',sky:['#1a9ab0','#127a9e','#0a5a88','#063a66'],body:{t:'none'},
    back:[{t:'temple',c:['#0c5a78','#083a54'],base:0.62,amp:0.26,n:3,ruin:1,big:1.3},{t:'domes',c:['#0a4a66','#06304a'],base:0.69,amp:0.1}],
    haze:'70,190,220',hazeA:0.28,vig:0.5,cloudN:0,soil:['#a8c0b8','#7a968e','#3a5450'],top:'#c8dcd4',bareTop:'#86a098',
    grass:['#b8d0c8','#e6f6f0','#e6f6f0'],blades:0,flora:['column','kelp','coral','column'],floraN:1.3,stone:'#cfe6e0',leaf:['#ff8a7a','#ffc04a','#4fe0b0'],rock:'#7a9a94',bed:['#2a4444','#122222'],
    fauna:'fish',faunaCol:'255,210,90',weather:'bubbles',wCol:'220,250,255',wN:44,event:'rays',grav:0.7,windMax:6,under:1})
];

/* ---------- difficulty tiers and rainfall ---------- */
/* Easy places have gentle ground and mild weather; Hard ones have steep ground, chasms and the worst weather.
   need: how many different battlefields of the tier below must be won before this tier opens. */
const TIERS={
  easy:{name:'Easy',amp:[0.62,0.5,0.4],wind:0.75,rain:0.6,score:PKR(140),need:null},
  normal:{name:'Normal',amp:[1,1,1],wind:1,rain:1,score:PKR(170),need:['easy',4]},
  hard:{name:'Hard',amp:[1.25,1.2,1.2],wind:1.2,rain:1.2,score:PKR(200),need:['normal',6]}
};
const TIER_ORDER=['easy','normal','hard'];
const TIEROF={
  easy:['day','dusk','salt','beach','wheat','savanna','dunes','blossom','lantern','swamp','camelot','nile','avalon','aegean','troy','giza','valhalla'],
  normal:['night','autumn','jungle','bamboo','mushroom','aurora','haunted','tundra','neon','yard','canyon','reef','xeno','waste','yggdrasil','labyrinth','karnak','niflheim'],
  hard:['storm','volcano','crystal','sky','synth','ice','lunar','space','mars','bifrost','jotunheim','muspelheim','fjord','olympus','styx','forge','duat','atlantis']
};
/* heaviest rain each place can see, before its tier is applied; places not listed never get rain */
const RAINOF={storm:100,neon:80,swamp:80,jungle:80,bamboo:70,fjord:70,autumn:60,haunted:60,yggdrasil:60,camelot:60,avalon:60,day:50,night:50,beach:50,yard:50,olympus:50,aegean:50,
  dusk:40,blossom:40,wheat:40,waste:40,mushroom:40,xeno:40,valhalla:40,troy:40,nile:40,savanna:30,lantern:30,sky:30,canyon:20,salt:20,labyrinth:20};
SCENES.forEach(sc=>{
  sc.tier=TIER_ORDER.find(t=>TIEROF[t].indexOf(sc.id)>=0)||'normal';
  sc.rain=RAINOF[sc.id]||0;
  sc.wet=sc.weather==='rain'?1:0;                 // places where it is usually raining
  if(sc.wet)sc.weather='none';                    // rain is drawn by its own layer now, at whatever strength it has this turn
});
/* strongest wind a place can have, 1 to 100; 0 means there is no air to move. Hard places with any air at all are never calm. */
const windCap=sc=>sc.windMax<=0?0:Math.min(100,Math.max(sc.tier==='hard'?45:0,Math.round(sc.windMax*7.5*TIERS[sc.tier].wind)));
const rainCap=sc=>Math.min(100,Math.round(sc.rain*TIERS[sc.tier].rain));
function updRain(dt){
  const want=Math.round(rainVal*1.3*(dprCap<=1?0.6:1));
  while(drops.length<want)drops.push({x:rand(-EXT,W+EXT),y:rand(-H*0.2,H*0.92),sp:rand(0.5,1.25)});
  if(drops.length>want)drops.length=Math.max(want,drops.length-4);
  for(const m of drops){
    m.x+=wind*3.2*dt;m.y+=(430+m.sp*160)*dt;
    if(m.x>W+EXT)m.x=-EXT;else if(m.x<-EXT)m.x=W+EXT;
    if(m.y>H*0.96){m.y=-6;m.x=rand(-EXT,W+EXT);}
  }
}
function drawRain(){
  if(!drops.length)return;
  ctx.strokeStyle='rgba(190,208,230,'+(0.28+rainVal*0.002).toFixed(2)+')';ctx.lineWidth=1;ctx.beginPath();
  const k=wind*3.2/500;
  for(const m of drops){ctx.moveTo(m.x,m.y);ctx.lineTo(m.x-k*11,m.y-11);}
  ctx.stroke();
}

/* ---------- sky and backdrop painting (world units; the caller sets the scale) ---------- */
function paintBody(b,B,w,h){
  if(!B||B.t==='none')return;
  const x=w*B.x,y=h*B.y,u=Math.min(h/430,1.5),r=B.r*u,GR=r*11;
  if(B.glow){
    const gl=b.createRadialGradient(x,y,0,x,y,GR);gl.addColorStop(0,B.glow[0]);gl.addColorStop(0.25,B.glow[1]);gl.addColorStop(1,B.glow[2]);
    b.fillStyle=gl;b.fillRect(x-GR,y-GR,GR*2,GR*2);
  }
  if(B.rays>0){
    b.fillStyle='rgba(255,244,210,'+B.rays+')';
    for(let k=0;k<12;k++){
      const a=k/12*TAU+0.2,wd=0.035+((k*7)%5)*0.012,R=w*0.9;
      b.beginPath();b.moveTo(x,y);b.lineTo(x+Math.cos(a-wd)*R,y+Math.sin(a-wd)*R);b.lineTo(x+Math.cos(a+wd)*R,y+Math.sin(a+wd)*R);b.closePath();b.fill();
    }
  }
  let g;
  switch(B.t){
    case 'moon':
      b.fillStyle=B.col;b.beginPath();b.arc(x,y,r,0,TAU);b.fill();
      b.fillStyle='rgba(120,130,160,.35)';
      [[-0.32,-0.2,0.2],[0.28,0.16,0.16],[0.1,-0.42,0.11],[-0.16,0.36,0.14]].forEach(c=>{b.beginPath();b.arc(x+c[0]*r,y+c[1]*r,c[2]*r,0,TAU);b.fill();});
      break;
    case 'planet':
      g=b.createRadialGradient(x-r*0.4,y-r*0.4,r*0.1,x,y,r);g.addColorStop(0,'#9fd0ff');g.addColorStop(0.6,B.col);g.addColorStop(1,'#0c2a5a');
      b.fillStyle=g;b.beginPath();b.arc(x,y,r,0,TAU);b.fill();
      b.save();b.clip();b.fillStyle='rgba(255,255,255,.55)';
      [[-0.3,-0.3,0.5,0.12],[0.2,0.1,0.6,0.1],[-0.1,0.5,0.4,0.09]].forEach(c=>{b.beginPath();b.ellipse(x+c[0]*r,y+c[1]*r,c[2]*r,c[3]*r,-0.3,0,TAU);b.fill();});
      b.fillStyle='rgba(60,150,90,.5)';b.beginPath();b.ellipse(x+r*0.3,y-r*0.3,r*0.3,r*0.2,0.5,0,TAU);b.fill();
      b.fillStyle='rgba(0,0,10,.5)';b.beginPath();b.arc(x+r*0.5,y+r*0.3,r*1.05,0,TAU);b.fill();
      b.restore();break;
    case 'ring':
      b.strokeStyle='rgba(240,210,170,.55)';b.lineWidth=r*0.16;b.beginPath();b.ellipse(x,y,r*1.9,r*0.42,-0.35,Math.PI,TAU);b.stroke();
      g=b.createLinearGradient(x,y-r,x,y+r);g.addColorStop(0,'#f6d4a0');g.addColorStop(0.4,B.col);g.addColorStop(0.6,'#b87a4a');g.addColorStop(1,'#6a3f24');
      b.fillStyle=g;b.beginPath();b.arc(x,y,r,0,TAU);b.fill();
      b.strokeStyle='rgba(240,210,170,.8)';b.lineWidth=r*0.16;b.beginPath();b.ellipse(x,y,r*1.9,r*0.42,-0.35,0,Math.PI);b.stroke();
      break;
    case 'twin':
      b.fillStyle=B.col;b.beginPath();b.arc(x,y,r,0,TAU);b.fill();
      b.fillStyle=B.col2;b.beginPath();b.arc(x+r*2.3,y-r*1.1,r*0.5,0,TAU);b.fill();
      break;
    case 'eclipse':
      b.fillStyle='#07060a';b.beginPath();b.arc(x,y,r,0,TAU);b.fill();
      b.strokeStyle=B.col;b.lineWidth=r*0.09;b.beginPath();b.arc(x,y,r*1.02,0,TAU);b.stroke();
      b.fillStyle=B.col;b.beginPath();b.arc(x+r*0.72,y-r*0.72,r*0.1,0,TAU);b.fill();
      break;
    case 'stripe':
      g=b.createLinearGradient(x,y-r,x,y+r);g.addColorStop(0,B.col);g.addColorStop(1,B.col2);
      b.fillStyle=g;b.beginPath();b.arc(x,y,r,0,TAU);b.fill();
      b.fillStyle=B.cut;
      for(let k=0;k<5;k++){const yy=y+r*(0.1+k*0.19),hh=r*(0.035+k*0.022);b.fillRect(x-r-1,yy,r*2+2,hh);}
      break;
    default:
      b.fillStyle=B.col;b.beginPath();b.arc(x,y,r,0,TAU);b.fill();
  }
}
function paintBack(b,L,w,h,R){
  const base=h*L.base,amp=h*L.amp,top=L.c[0],bot=L.c[1];
  const grad=y0=>{const g=b.createLinearGradient(0,y0,0,Math.max(y0+1,h*0.86));g.addColorStop(0,top);g.addColorStop(1,bot);return g;};
  const lowRidge=(a)=>{
    const p=R()*6.3;b.fillStyle=grad(base-a);b.beginPath();b.moveTo(0,h);
    for(let x=0;x<=w+10;x+=10)b.lineTo(x,base-(Math.sin(x*0.008+p)*0.5+0.5)*a);
    b.lineTo(w,h);b.closePath();b.fill();
  };
  switch(L.t){
  case 'mtn':case 'dunes':{
    const dn=L.t==='dunes',p1=R()*6.3,p2=R()*6.3,p3=R()*6.3,f=dn?0.0045:0.006*(L.f||1),jag=dn?0:(L.jag==null?4:L.jag),ys=[];let mn=h;
    for(let x=0;x<=w+8;x+=8){
      const y=dn?base-(Math.sin(x*f+p1)*0.5+0.5)*amp-(Math.sin(x*f*2.3+p2)*0.5+0.5)*amp*0.35
        :base-Math.abs(Math.sin(x*f+p1))*amp-Math.abs(Math.sin(x*f*2.7+p2))*amp*0.4-Math.sin(x*f*9+p3)*jag;
      ys.push(y);mn=Math.min(mn,y);
    }
    b.fillStyle=grad(mn);b.beginPath();b.moveTo(0,h);ys.forEach((y,i)=>b.lineTo(i*8,y));b.lineTo(w,h);b.closePath();b.fill();
    if(L.snow){
      b.save();b.clip();const sg=b.createLinearGradient(0,mn,0,mn+amp*0.5);sg.addColorStop(0,'rgba(255,255,255,.95)');sg.addColorStop(1,'rgba(255,255,255,0)');
      b.fillStyle=sg;b.fillRect(0,mn,w,amp*0.55);b.restore();
    }
    break;}
  case 'mesa':{
    b.fillStyle=grad(base-amp);b.beginPath();b.moveTo(0,h);let x=0,y=base-R()*amp;b.lineTo(0,y);
    while(x<w){x+=40+R()*110;b.lineTo(x-8,y);y=base-(R()<0.35?0.1:R())*amp;b.lineTo(x,y);}
    b.lineTo(w+10,h);b.closePath();b.fill();
    b.save();b.clip();b.strokeStyle='rgba(0,0,0,.13)';b.lineWidth=2;
    for(let k=1;k<5;k++){b.beginPath();b.moveTo(0,base-amp+k*amp*0.27);b.lineTo(w,base-amp+k*amp*0.27);b.stroke();}
    b.restore();break;}
  case 'city':{
    let x=-10;const lit=L.lit||'255,220,140',win=L.win||0.35;
    while(x<w){
      const bw=16+R()*34,bh=amp*(0.25+R()*0.75);
      b.fillStyle=grad(base-amp);b.fillRect(x,base-bh,bw,h-(base-bh));
      if(R()<0.3)b.fillRect(x+bw*0.45,base-bh-10-R()*14,1.6,26);
      b.fillStyle='rgba('+lit+',.75)';
      for(let wy=base-bh+5;wy<base+34;wy+=7)for(let wx=x+3;wx<x+bw-3;wx+=5)if(R()<win)b.fillRect(wx,wy,2,3);
      x+=bw+R()*5;
    }
    break;}
  case 'pines':{
    const p=R()*6.3,ys=[];
    for(let x=0;x<=w+9;x+=9)ys.push(base-(Math.sin(x*0.007+p)*0.5+0.5)*amp);
    b.fillStyle=grad(base-amp-20);b.beginPath();b.moveTo(0,h);ys.forEach((y,i)=>b.lineTo(i*9,y));b.lineTo(w,h);b.closePath();b.fill();
    b.beginPath();ys.forEach((y,i)=>{const th=8+R()*18,x=i*9;b.moveTo(x-5.5,y+3);b.lineTo(x,y-th);b.lineTo(x+5.5,y+3);});b.fill();
    break;}
  case 'volcano':{
    lowRidge(amp*0.35);
    const cx=w*(0.3+R()*0.4),ch=amp*1.5,cw=w*0.3;
    b.fillStyle=grad(base-ch);b.beginPath();b.moveTo(cx-cw,h);b.lineTo(cx-cw,base);b.quadraticCurveTo(cx-cw*0.3,base-ch*0.4,cx-cw*0.12,base-ch);
    b.lineTo(cx-cw*0.04,base-ch+8);b.lineTo(cx+cw*0.05,base-ch+5);b.lineTo(cx+cw*0.12,base-ch);
    b.quadraticCurveTo(cx+cw*0.3,base-ch*0.4,cx+cw,base);b.lineTo(cx+cw,h);b.closePath();b.fill();
    const gl=b.createRadialGradient(cx,base-ch,0,cx,base-ch,cw*0.45);gl.addColorStop(0,'rgba(255,170,60,.85)');gl.addColorStop(0.3,'rgba(255,80,20,.35)');gl.addColorStop(1,'rgba(255,60,0,0)');
    b.fillStyle=gl;b.fillRect(cx-cw*0.5,base-ch-cw*0.45,cw,cw*0.9);
    b.strokeStyle='rgba(255,130,40,.8)';b.lineWidth=2.2;b.lineCap='round';
    for(let k=0;k<4;k++){
      const s=k%2?1:-1,o=R()*0.1;
      b.beginPath();b.moveTo(cx+s*cw*(0.04+o),base-ch+6);b.quadraticCurveTo(cx+s*cw*(0.12+o),base-ch*0.6,cx+s*cw*(0.2+o+R()*0.15),base-ch*(0.25+R()*0.2));b.stroke();
    }
    break;}
  case 'ice':{
    b.fillStyle=grad(base-amp);b.beginPath();b.moveTo(0,h);let x=0;b.lineTo(0,base);const pk=[];
    while(x<w){
      const ww=30+R()*70,ph=amp*(0.3+R()*0.7);
      b.lineTo(x+ww*0.45,base-ph);pk.push(x+ww*0.45,base-ph,ww);b.lineTo(x+ww*0.62,base-ph*0.55);b.lineTo(x+ww,base-R()*amp*0.15);x+=ww;
    }
    b.lineTo(w+10,h);b.closePath();b.fill();
    b.fillStyle='rgba(255,255,255,.3)';
    for(let i=0;i<pk.length;i+=3){b.beginPath();b.moveTo(pk[i],pk[i+1]);b.lineTo(pk[i]-pk[i+2]*0.3,base);b.lineTo(pk[i]-pk[i+2]*0.05,base);b.closePath();b.fill();}
    break;}
  case 'ruins':{
    lowRidge(amp*0.3);
    b.fillStyle=top;
    const px=w*(0.2+R()*0.6),pw=90+R()*60;
    for(let k=0;k<5;k++){const ww=pw*(1-k*0.18);b.fillRect(px-ww/2,base-amp*0.15-(k+1)*amp*0.16,ww,amp*0.17);}
    for(let k=0;k<9;k++){
      const cx=R()*w,chh=amp*(0.25+R()*0.55);b.fillRect(cx,base-chh,5,chh+24);
      if(R()<0.5)b.fillRect(cx-2.5,base-chh,10,3.4);
      if(R()<0.3){b.fillRect(cx+18,base-chh*0.8,5,chh+24);b.fillRect(cx-2,base-chh-3,27,4);}
    }
    break;}
  case 'domes':{
    lowRidge(amp*0.5);
    for(let k=0;k<4;k++){
      const dx=w*(0.1+R()*0.8),dr=18+R()*26;
      b.fillStyle=top;b.beginPath();b.arc(dx,base,dr,Math.PI,0);b.fill();
      b.strokeStyle='rgba(255,255,255,.2)';b.lineWidth=1;b.beginPath();b.arc(dx,base,dr*0.6,Math.PI,0);b.moveTo(dx,base);b.lineTo(dx,base-dr);b.stroke();
      b.fillStyle=bot;b.fillRect(dx+dr+6,base-dr*1.3,4,dr*1.3+10);
      b.fillStyle='rgba(120,220,255,.95)';b.fillRect(dx+dr+6,base-dr*1.3-2,4,2.4);b.fillRect(dx-dr*0.4,base-5,3,2.4);b.fillRect(dx+dr*0.25,base-5,3,2.4);
    }
    break;}
  case 'islands':{
    for(let k=0;k<5;k++){
      const ix=w*(0.08+R()*0.84),iy=h*(0.2+R()*0.36),iw=34+R()*64;
      b.fillStyle=bot;b.beginPath();b.moveTo(ix-iw,iy);b.lineTo(ix-iw*0.3,iy+iw*0.5);b.lineTo(ix+iw*0.1,iy+iw*0.85);b.lineTo(ix+iw*0.4,iy+iw*0.4);b.lineTo(ix+iw,iy);b.closePath();b.fill();
      b.fillStyle='rgba(0,0,0,.18)';b.beginPath();b.moveTo(ix+iw*0.1,iy);b.lineTo(ix+iw*0.1,iy+iw*0.85);b.lineTo(ix+iw*0.4,iy+iw*0.4);b.lineTo(ix+iw,iy);b.closePath();b.fill();
      b.fillStyle=top;b.beginPath();b.ellipse(ix,iy,iw,iw*0.14,0,0,TAU);b.fill();
      if(R()<0.5){b.strokeStyle='rgba(255,255,255,.55)';b.lineWidth=1.6;b.beginPath();b.moveTo(ix+iw*0.5,iy);b.lineTo(ix+iw*0.5,iy+iw*1.3);b.stroke();}
    }
    break;}
  case 'cave':{
    b.fillStyle=grad(0);b.beginPath();b.moveTo(0,0);let x=0;
    while(x<w){const ww=14+R()*40;b.lineTo(x,h*0.04);b.lineTo(x+ww*0.5,h*(0.06+R()*L.amp*1.4));x+=ww;}
    b.lineTo(w,h*0.04);b.lineTo(w,0);b.closePath();b.fill();
    b.beginPath();b.moveTo(0,h);x=0;
    while(x<w){const ww=18+R()*46;b.lineTo(x,base);b.lineTo(x+ww*0.5,base-amp*(0.2+R()*0.8));x+=ww;}
    b.lineTo(w,base);b.lineTo(w,h);b.closePath();b.fill();
    break;}
  case 'sea':{
    const g=b.createLinearGradient(0,base,0,h);g.addColorStop(0,top);g.addColorStop(1,bot);b.fillStyle=g;b.fillRect(0,base,w,h-base);
    b.strokeStyle='rgba(255,255,255,.24)';b.lineWidth=1;
    for(let k=0;k<30;k++){const yy=base+2+R()*(h*0.14),xx=R()*w,l=10+R()*40;b.beginPath();b.moveTo(xx,yy);b.lineTo(xx+l,yy);b.stroke();}
    b.fillStyle='rgba(255,255,255,.38)';b.fillRect(0,base,w,1.2);
    break;}
  case 'grid':{
    b.strokeStyle=top;b.lineWidth=1.3;let x=-20;
    while(x<w){
      const ww=50+R()*90,ph=amp*(0.3+R()*0.7);
      b.fillStyle=bot;b.beginPath();b.moveTo(x,base);b.lineTo(x+ww*0.5,base-ph);b.lineTo(x+ww,base);b.closePath();b.fill();b.stroke();
      b.beginPath();b.moveTo(x+ww*0.5,base-ph);b.lineTo(x+ww*0.35,base);b.moveTo(x+ww*0.5,base-ph);b.lineTo(x+ww*0.7,base);b.stroke();
      x+=ww*0.75;
    }
    b.fillStyle=bot;b.fillRect(0,base,w,h-base);b.strokeStyle='rgba(255,60,210,.55)';b.lineWidth=1;
    for(let k=0;k<12;k++){const yy=base+Math.pow(k/12,2)*(h-base);b.beginPath();b.moveTo(0,yy);b.lineTo(w,yy);b.stroke();}
    for(let k=-14;k<=14;k++){b.beginPath();b.moveTo(w/2+k*14,base);b.lineTo(w/2+k*120,h);b.stroke();}
    break;}
  case 'factory':{
    b.fillStyle=grad(base-amp);
    for(let k=0;k<5;k++){
      const sx=R()*w,sw=50+R()*70,sh=amp*(0.25+R()*0.2);
      b.beginPath();b.moveTo(sx,h);b.lineTo(sx,base-sh);
      for(let i=0;i<4;i++){b.lineTo(sx+sw*(i+0.7)/4,base-sh-9);b.lineTo(sx+sw*(i+1)/4,base-sh);}
      b.lineTo(sx+sw,h);b.closePath();b.fill();
    }
    for(let k=0;k<5;k++){
      const cx=R()*w,chh=amp*(0.5+R()*0.5);
      b.fillStyle=grad(base-amp);b.fillRect(cx,base-chh,7,chh+30);
      b.fillStyle='rgba(220,70,50,.7)';b.fillRect(cx,base-chh+3,7,3);b.fillRect(cx,base-chh+10,7,3);
      b.fillStyle='rgba(215,215,215,.16)';
      for(let i=0;i<5;i++){b.beginPath();b.ellipse(cx+6+i*13,base-chh-8-i*9,9+i*4,6+i*2.4,0,0,TAU);b.fill();}
    }
    b.strokeStyle=top;b.lineWidth=2.2;
    {const kx=w*(0.2+R()*0.6);b.beginPath();b.moveTo(kx,base+20);b.lineTo(kx,base-amp*0.9);b.lineTo(kx+70,base-amp*0.9);b.moveTo(kx-22,base-amp*0.9);b.lineTo(kx,base-amp*0.9);b.moveTo(kx+52,base-amp*0.9);b.lineTo(kx+52,base-amp*0.5);b.stroke();}
    break;}
  case 'pagoda':{
    paintBack(b,{t:'mtn',c:L.c,base:L.base,amp:L.amp*0.6,f:0.8,jag:2},w,h,R);
    b.fillStyle=top;
    for(let k=0;k<2;k++){
      const px=w*(0.14+k*0.44+R()*0.22),tiers=3+((R()*3)|0);let yy=base-amp*0.15,tw=36;
      for(let t=0;t<tiers;t++){
        b.fillRect(px-tw*0.32,yy-13,tw*0.64,13);
        b.beginPath();b.moveTo(px-tw*0.78,yy-11);b.quadraticCurveTo(px-tw*0.4,yy-15,px-tw*0.3,yy-19);b.lineTo(px+tw*0.3,yy-19);b.quadraticCurveTo(px+tw*0.4,yy-15,px+tw*0.78,yy-11);b.closePath();b.fill();
        yy-=17;tw*=0.82;
      }
      b.fillRect(px-0.9,yy-14,1.8,16);
    }
    break;}
  case 'spires':{
    lowRidge(amp*0.3);
    for(let k=0;k<9;k++){
      const sx=R()*w,sh=amp*(0.4+R()*0.9),sw=8+R()*16,lean=(R()-0.5)*20;
      b.fillStyle=grad(base-amp);b.beginPath();b.moveTo(sx-sw,h);b.lineTo(sx-sw,base);b.quadraticCurveTo(sx-sw*0.3,base-sh*0.5,sx+lean,base-sh);
      b.quadraticCurveTo(sx+sw*0.5,base-sh*0.5,sx+sw,base);b.lineTo(sx+sw,h);b.closePath();b.fill();
      if(R()<0.6){b.fillStyle='rgba(255,225,255,.85)';b.beginPath();b.arc(sx+lean,base-sh,2.2,0,TAU);b.fill();}
    }
    break;}
  case 'asteroids':{
    for(let k=0;k<12;k++){
      const ax=R()*w,ay=h*(0.06+R()*0.5),ar=5+R()*22;
      b.fillStyle=top;b.beginPath();
      for(let i=0;i<8;i++){const a=i/8*TAU,rr=ar*(0.7+R()*0.5);if(i)b.lineTo(ax+Math.cos(a)*rr,ay+Math.sin(a)*rr*0.8);else b.moveTo(ax+rr,ay);}
      b.closePath();b.fill();
      b.fillStyle='rgba(0,0,0,.4)';b.beginPath();b.ellipse(ax+ar*0.2,ay+ar*0.2,ar*0.55,ar*0.36,0,0,TAU);b.fill();
      b.fillStyle='rgba(255,255,255,.14)';b.beginPath();b.ellipse(ax-ar*0.25,ay-ar*0.25,ar*0.35,ar*0.2,0,0,TAU);b.fill();
    }
    break;}
  /* ----- myth pack backdrops ----- */
  case 'halls':{     // Norse great hall: long steep roof, crossed gable beams, a row of round shields
    lowRidge(amp*0.3);
    const hx=w*(0.3+R()*0.4),hw=Math.max(200,w*0.3),hh=amp*0.95,wall=amp*0.22,by=base+6;
    for(let k=0;k<3;k++){
      const sx=R()*w,sw=44+R()*40,sh=amp*(0.3+R()*0.2);
      if(Math.abs(sx-hx)<hw*0.62)continue;
      b.fillStyle=grad(base-hh);b.beginPath();b.moveTo(sx-sw/2,by);b.lineTo(sx-sw/2,by-sh*0.3);b.lineTo(sx-sw*0.3,by-sh);b.lineTo(sx+sw*0.3,by-sh);b.lineTo(sx+sw/2,by-sh*0.3);b.lineTo(sx+sw/2,by);b.closePath();b.fill();
      b.fillStyle='rgba(255,200,110,.8)';b.fillRect(sx-2,by-sh*0.28,4,sh*0.28);
    }
    b.fillStyle=grad(base-hh);
    b.beginPath();b.moveTo(hx-hw/2,by);b.lineTo(hx-hw/2,by-wall);b.lineTo(hx-hw*0.36,by-hh);b.lineTo(hx+hw*0.36,by-hh);b.lineTo(hx+hw/2,by-wall);b.lineTo(hx+hw/2,by);b.closePath();b.fill();
    b.strokeStyle=top;b.lineWidth=2.2;b.lineCap='round';
    [-1,1].forEach(s=>{const gx=hx+s*hw*0.36;b.beginPath();b.moveTo(gx-7,by-hh+6);b.lineTo(gx+6,by-hh-10);b.moveTo(gx+7,by-hh+6);b.lineTo(gx-6,by-hh-10);b.stroke();});
    b.strokeStyle='rgba(0,0,0,.16)';b.lineWidth=1;
    for(let k=1;k<12;k++){const xx=hx-hw*0.36+k*hw*0.72/12;b.beginPath();b.moveTo(xx,by-hh);b.lineTo(xx+(xx-hx)*0.19,by-wall);b.stroke();}
    for(let k=0;k<11;k++){const sx=hx-hw*0.44+k*hw*0.88/10;if(Math.abs(sx-hx)<11)continue;b.fillStyle=k%2?'rgba(255,210,120,.85)':'rgba(200,70,50,.85)';b.beginPath();b.arc(sx,by-wall*0.5,3.2,0,TAU);b.fill();}
    b.fillStyle='rgba(255,200,110,.92)';b.beginPath();b.moveTo(hx-6,by);b.lineTo(hx-6,by-wall*0.7);b.arc(hx,by-wall*0.7,6,Math.PI,0);b.lineTo(hx+6,by);b.closePath();b.fill();
    break;}
  case 'tree':{      // the world tree: one vast trunk and a canopy that roofs the sky
    const tx=w*(0.4+R()*0.2),tw=w*0.05;
    b.strokeStyle=bot;b.lineCap='round';
    for(let k=0;k<8;k++){const s=k%2?1:-1,y0=h*(0.3-k*0.012),len=w*(0.16+R()*0.24);b.lineWidth=8-k*0.7;b.beginPath();b.moveTo(tx+s*tw*0.4,y0+20);b.quadraticCurveTo(tx+s*len*0.5,y0-10-R()*20,tx+s*len,y0-30-R()*40);b.stroke();}
    for(let k=0;k<52;k++){const cx=tx+(R()-0.5)*w*1.05,cy=h*(0.01+R()*0.18)+Math.abs(cx-tx)/w*h*0.2,cr=26+R()*44;b.fillStyle=k%3?top:(L.c[2]||top);b.globalAlpha=0.9;b.beginPath();b.arc(cx,cy,cr,0,TAU);b.fill();}
    b.globalAlpha=1;b.fillStyle=bot;
    b.beginPath();b.moveTo(tx-tw*2.8,h);b.quadraticCurveTo(tx-tw*1.1,base,tx-tw*0.8,h*0.2);b.lineTo(tx+tw*0.8,h*0.2);b.quadraticCurveTo(tx+tw*1.1,base,tx+tw*3,h);b.closePath();b.fill();
    b.strokeStyle='rgba(0,0,0,.22)';b.lineWidth=1.4;
    for(let k=0;k<6;k++){const ox=(k-2.5)*tw*0.3;b.beginPath();b.moveTo(tx+ox,h*0.24);b.quadraticCurveTo(tx+ox*1.3,base*0.7,tx+ox*2.4,h);b.stroke();}
    b.strokeStyle='rgba(255,255,255,.1)';b.lineWidth=3;b.beginPath();b.moveTo(tx-tw*0.55,h*0.24);b.quadraticCurveTo(tx-tw*0.8,base*0.8,tx-tw*1.9,h);b.stroke();
    break;}
  case 'rainbow':{   // a bridge of light arching over a far shore
    const cx=w*(0.3+R()*0.4),cy=base+amp*0.4,r0=Math.max(w*0.42,amp*3.2),cols=['255,80,80','255,170,60','255,235,90','110,230,120','90,170,255','150,110,255'];
    b.lineWidth=r0*0.024;
    cols.forEach((c,i)=>{b.strokeStyle='rgba('+c+',.55)';b.beginPath();b.arc(cx,cy,r0-i*r0*0.022,Math.PI,TAU);b.stroke();});
    b.strokeStyle='rgba(255,255,255,.12)';b.lineWidth=r0*0.2;b.beginPath();b.arc(cx,cy,r0-r0*0.06,Math.PI,TAU);b.stroke();
    lowRidge(amp*0.5);
    break;}
  case 'temple':{    // eg: Egyptian pylon temple with obelisks; otherwise a Greek colonnade (ruin: fallen in places)
    lowRidge(amp*0.3);
    const n=L.n||2;
    for(let k=0;k<n;k++){
      const tx=w*((k+0.5)/n+(R()-0.5)*0.2),tw=(70+R()*50)*(L.big||1),th=amp*(0.5+R()*0.3),by=base+4;
      b.fillStyle=grad(base-amp);
      if(L.eg){
        [-1,1].forEach(s=>{
          b.beginPath();b.moveTo(tx+s*tw*0.5,by);b.lineTo(tx+s*tw*0.44,by-th);b.lineTo(tx+s*tw*0.1,by-th);b.lineTo(tx+s*tw*0.08,by);b.closePath();b.fill();
          b.fillRect(tx+s*tw*0.27-tw*0.2,by-th-3,tw*0.4,3);
        });
        b.fillRect(tx-tw*0.1,by-th*0.6,tw*0.2,th*0.6);
        b.fillStyle='rgba(255,210,120,.6)';b.fillRect(tx-tw*0.05,by-th*0.45,tw*0.1,th*0.45);
        b.fillStyle=top;
        [-1,1].forEach(s=>{const ox=tx+s*tw*0.66;b.beginPath();b.moveTo(ox-2.6,by);b.lineTo(ox-1.6,by-th*1.05);b.lineTo(ox,by-th*1.05-5);b.lineTo(ox+1.6,by-th*1.05);b.lineTo(ox+2.6,by);b.closePath();b.fill();});
      }else{
        const cols=Math.max(4,Math.round(tw/11)),whole=!L.ruin||R()>0.6;
        b.fillRect(tx-tw/2-4,by-4,tw+8,6);b.fillRect(tx-tw/2-2,by-7,tw+4,4);
        for(let i=0;i<cols;i++){
          const cx=tx-tw/2+3+i*(tw-6)/(cols-1),chh=(!whole&&R()<0.5)?th*(0.25+R()*0.5):th;
          b.fillRect(cx-1.8,by-7-chh,3.6,chh);b.fillRect(cx-2.6,by-7-chh,5.2,2);
        }
        if(whole){b.fillRect(tx-tw/2-2,by-9-th,tw+4,4);b.beginPath();b.moveTo(tx-tw/2-4,by-9-th);b.lineTo(tx,by-9-th-tw*0.14);b.lineTo(tx+tw/2+4,by-9-th);b.closePath();b.fill();}
      }
    }
    break;}
  case 'pyramids':{  // c[0] is the lit face, c[1] the shaded one
    lowRidge(amp*0.2);
    for(let k=0;k<3;k++){
      const px=w*(0.18+k*0.3+R()*0.1),ph=amp*(0.6+R()*0.5)*(k===1?1.2:1),pw=ph*1.5;
      b.fillStyle=top;b.beginPath();b.moveTo(px-pw,base+6);b.lineTo(px,base-ph);b.lineTo(px+pw*0.25,base+6);b.closePath();b.fill();
      b.fillStyle=bot;b.beginPath();b.moveTo(px+pw*0.25,base+6);b.lineTo(px,base-ph);b.lineTo(px+pw,base+6);b.closePath();b.fill();
      if(L.cap){b.fillStyle='rgba(255,236,160,.95)';b.beginPath();b.moveTo(px-pw*0.1,base-ph*0.9);b.lineTo(px,base-ph);b.lineTo(px+pw*0.1,base-ph*0.9);b.closePath();b.fill();}
    }
    break;}
  case 'castle':{    // curtain wall, round towers with pointed roofs, pennants
    lowRidge(amp*0.35);
    const cx=w*(0.3+R()*0.4),cw=Math.max(190,w*0.26),by=base+6,wh=amp*0.42;
    b.fillStyle=grad(base-amp);
    b.fillRect(cx-cw/2,by-wh,cw,wh);
    for(let x=cx-cw/2;x<cx+cw/2;x+=7)b.fillRect(x,by-wh-4,4,4);
    [[-0.5,1.5],[-0.2,1.9],[0.16,2.3],[0.5,1.6]].forEach((t,i)=>{
      const tx=cx+t[0]*cw,th=wh*t[1],r=i===2?11:8,ry=by-th-3,ty=ry-(L.roof?r*2.4:0);
      b.fillStyle=grad(base-amp);b.fillRect(tx-r,by-th,r*2,th);
      for(let x=tx-r-1;x<tx+r;x+=5)b.fillRect(x,ry,3,3);
      if(L.roof){b.fillStyle=L.roof;b.beginPath();b.moveTo(tx-r-2,ry);b.lineTo(tx,ty);b.lineTo(tx+r+2,ry);b.closePath();b.fill();}
      b.strokeStyle=bot;b.lineWidth=1;b.beginPath();b.moveTo(tx,ty);b.lineTo(tx,ty-11);b.stroke();
      b.fillStyle=L.flag||'#d23a2a';b.beginPath();b.moveTo(tx,ty-11);b.lineTo(tx+9,ty-8.5);b.lineTo(tx,ty-6);b.closePath();b.fill();
      b.fillStyle='rgba(40,30,20,.6)';b.fillRect(tx-1,by-th*0.72,2,5);
    });
    b.fillStyle='rgba(20,14,10,.6)';b.beginPath();b.moveTo(cx-8,by);b.lineTo(cx-8,by-wh*0.5);b.arc(cx,by-wh*0.5,8,Math.PI,0);b.lineTo(cx+8,by);b.closePath();b.fill();
    break;}
  case 'ships':{     // longships with a striped square sail and shields, galleys with oars, or one ferryman's boat
    const n=L.n||3;
    for(let k=0;k<n;k++){
      const sx=w*((k+0.5)/n+(R()-0.5)*0.16),sy=base+amp*(0.2+R()*0.6),sc=0.7+R()*0.6,d=R()<0.5?1:-1;
      b.save();b.translate(sx,sy);b.scale(sc*d,sc);b.fillStyle=top;b.strokeStyle=top;
      if(L.boat){
        b.beginPath();b.moveTo(-22,-4);b.quadraticCurveTo(0,8,24,-6);b.lineTo(20,2);b.quadraticCurveTo(0,7,-18,2);b.closePath();b.fill();
        b.beginPath();b.moveTo(-9,0);b.lineTo(-5,-22);b.lineTo(-1,0);b.closePath();b.fill();b.beginPath();b.arc(-5,-24,2.6,0,TAU);b.fill();
        b.lineWidth=1.1;b.beginPath();b.moveTo(-2,-26);b.lineTo(8,10);b.stroke();
        b.fillStyle='rgba(160,255,220,.95)';b.beginPath();b.arc(20,-9,1.8,0,TAU);b.fill();
        b.restore();continue;
      }
      b.beginPath();b.moveTo(-26,-3);b.quadraticCurveTo(-30,-10,-27,-15);b.lineTo(-25,-14);b.quadraticCurveTo(-26,-8,-20,-3);b.lineTo(20,-3);b.quadraticCurveTo(27,-6,28,-16);b.lineTo(31,-17);b.lineTo(30,-13);b.quadraticCurveTo(30,-2,22,3);b.lineTo(-20,3);b.closePath();b.fill();
      b.lineWidth=1.3;b.beginPath();b.moveTo(0,-3);b.lineTo(0,-34);b.stroke();
      b.fillStyle=L.sail||'#c94a3a';b.beginPath();b.moveTo(-13,-31);b.lineTo(13,-31);b.quadraticCurveTo(16,-20,12,-10);b.lineTo(-12,-10);b.quadraticCurveTo(-16,-20,-13,-31);b.closePath();b.fill();
      if(L.oars){b.lineWidth=0.8;b.beginPath();for(let i=-4;i<=4;i++){b.moveTo(i*4.4,1);b.lineTo(i*4.4-3,8);}b.stroke();}
      else{
        b.fillStyle='rgba(255,255,255,.4)';for(let i=-1;i<=1;i++)b.fillRect(i*8-1.5,-31,3,21);
        for(let i=-3;i<=3;i++){b.fillStyle=i%2?'rgba(255,210,120,.9)':'rgba(220,80,60,.9)';b.beginPath();b.arc(i*5.4,-1,2,0,TAU);b.fill();}
      }
      b.restore();
    }
    break;}
  case 'maze':{      // three rows of walls with a key-pattern frieze and dark doorways
    for(let r=0;r<3;r++){
      const y0=base-amp*(0.8-r*0.32);
      b.fillStyle=r===2?bot:top;b.globalAlpha=0.55+r*0.22;
      b.beginPath();b.moveTo(0,h);let x=0;
      while(x<w){const ww=30+R()*70,up=R()<0.4?amp*0.16:0;b.lineTo(x,y0-up);b.lineTo(x+ww,y0-up);x+=ww;}
      b.lineTo(w,h);b.closePath();b.fill();b.globalAlpha=1;
      b.strokeStyle=r===2?'rgba(255,235,190,.32)':'rgba(90,60,30,.3)';b.lineWidth=1.2;b.beginPath();
      for(let mx=0;mx<w;mx+=12){b.moveTo(mx,y0+10);b.lineTo(mx,y0+4);b.lineTo(mx+8,y0+4);b.lineTo(mx+8,y0+8);b.lineTo(mx+4,y0+8);}
      b.stroke();
      b.fillStyle='rgba(0,0,0,.35)';for(let k=0;k<4;k++){const dx=R()*w;b.fillRect(dx,y0+15,9,amp*0.3);}
    }
    break;}
  case 'forge':{     // smithies with glowing furnace mouths under a smoking mountain
    paintBack(b,{t:'volcano',c:L.c,base:L.base,amp:L.amp},w,h,R);
    for(let k=0;k<4;k++){
      const fx=w*(0.1+k*0.25+R()*0.1),fw=34+R()*26,fh=amp*(0.3+R()*0.25),by=base+8;
      b.fillStyle=top;b.fillRect(fx-fw/2,by-fh,fw,fh);b.fillRect(fx+fw*0.2,by-fh-amp*0.3,6,amp*0.3);
      b.beginPath();b.moveTo(fx-fw/2-4,by-fh);b.lineTo(fx,by-fh-10);b.lineTo(fx+fw/2+4,by-fh);b.closePath();b.fill();
      const gl=b.createRadialGradient(fx,by-5,0,fx,by-5,fw*0.7);gl.addColorStop(0,'rgba(255,190,80,.95)');gl.addColorStop(0.4,'rgba(255,90,20,.4)');gl.addColorStop(1,'rgba(255,60,0,0)');
      b.fillStyle=gl;b.fillRect(fx-fw,by-5-fw*0.7,fw*2,fw*1.4);
      b.fillStyle='rgba(255,220,140,.95)';b.beginPath();b.moveTo(fx-6,by);b.lineTo(fx-6,by-8);b.arc(fx,by-8,6,Math.PI,0);b.lineTo(fx+6,by);b.closePath();b.fill();
    }
    break;}
  case 'horse':{     // a city wall with towers, and the wooden horse on its wheeled platform
    lowRidge(amp*0.25);
    const by=base+6,wh=amp*0.55;
    b.fillStyle=grad(base-amp);
    b.fillRect(0,by-wh,w,wh+h);for(let x=0;x<w;x+=8)b.fillRect(x,by-wh-4,5,4);
    for(let k=0;k<4;k++){const tx=w*(0.08+k*0.28+R()*0.05);b.fillRect(tx-9,by-wh*1.5,18,wh*1.5);for(let x=tx-10;x<tx+9;x+=6)b.fillRect(x,by-wh*1.5-4,4,4);}
    b.strokeStyle='rgba(0,0,0,.14)';b.lineWidth=1;for(let yy=by-wh+6;yy<by;yy+=7){b.beginPath();b.moveTo(0,yy);b.lineTo(w,yy);b.stroke();}
    const hx=w*(0.3+R()*0.4),sc=amp/46;
    b.save();b.translate(hx,by);b.scale(sc,sc);b.fillStyle=L.wood||bot;b.strokeStyle=L.wood||bot;
    b.fillRect(-26,-4,52,3);[-18,18].forEach(x=>{b.beginPath();b.arc(x,0,5,0,TAU);b.fill();});
    b.fillRect(-18,-26,5,22);b.fillRect(12,-26,5,22);b.fillRect(-6,-24,4,20);b.fillRect(2,-24,4,20);
    b.beginPath();b.ellipse(0,-34,22,11,0,0,TAU);b.fill();
    b.beginPath();b.moveTo(12,-40);b.lineTo(24,-62);b.lineTo(36,-56);b.lineTo(40,-48);b.lineTo(33,-48);b.lineTo(22,-36);b.closePath();b.fill();
    b.beginPath();b.moveTo(24,-62);b.lineTo(26,-69);b.lineTo(29,-61);b.closePath();b.fill();
    b.lineWidth=2.4;b.beginPath();b.moveTo(-21,-36);b.quadraticCurveTo(-30,-34,-30,-20);b.stroke();
    b.strokeStyle='rgba(255,230,190,.28)';b.lineWidth=1;for(let i=-16;i<=16;i+=6){b.beginPath();b.moveTo(i,-44);b.lineTo(i,-24);b.stroke();}
    b.restore();
    break;}
  }
}
function paintSky(b,sc,w,h,R,starList){
  const sky=b.createLinearGradient(0,0,0,h*0.74),n=sc.sky.length;
  sc.sky.forEach((c,i)=>sky.addColorStop(n>1?i/(n-1):0,c));
  b.fillStyle=sky;b.fillRect(0,0,w,h);
  if(sc.nebula)for(let k=0;k<8;k++){
    const nx=R()*w,ny=R()*h*0.6,nr=80+R()*150,col=sc.nebula[k%sc.nebula.length];
    const g=b.createRadialGradient(nx,ny,0,nx,ny,nr);g.addColorStop(0,'rgba('+col+',.22)');g.addColorStop(1,'rgba('+col+',0)');
    b.fillStyle=g;b.fillRect(nx-nr,ny-nr,nr*2,nr*2);
  }
  b.fillStyle='#fff';
  for(const s of starList){b.globalAlpha=s.a*0.8;b.beginPath();b.arc(s.x,s.y,s.r,0,TAU);b.fill();}
  b.globalAlpha=1;
  paintBody(b,sc.body,w,h);
  for(const L of sc.back)paintBack(b,L,w,h,R);
  const hz=b.createLinearGradient(0,h*0.45,0,h);hz.addColorStop(0,'rgba('+sc.haze+',0)');hz.addColorStop(1,'rgba('+sc.haze+','+sc.hazeA+')');
  b.fillStyle=hz;b.fillRect(0,h*0.45,w,h*0.55);
  const vg=b.createRadialGradient(w/2,h/2,Math.min(w,h)*0.5,w/2,h/2,Math.max(w,h)*0.78);
  vg.addColorStop(0,'rgba(0,0,0,0)');vg.addColorStop(1,'rgba(0,0,10,'+sc.vig+')');
  b.fillStyle=vg;b.fillRect(0,0,w,h);
}
function sceneThumb(sc,i){
  const c=mkCanvas(288,128),b=c.getContext('2d'),R=mulberry(1000+i*77),VW=960,VH=430;
  b.scale(288/VW,128/VH);
  const st=[];
  if(sc.stars>0)for(let k=0;k<Math.round(40*sc.stars);k++)st.push({x:R()*VW,y:R()*190,r:1.2+R()*1.8,a:0.5+R()*0.5});
  paintSky(b,sc,VW,VH,R,st);
  const p1=R()*6.3;
  b.beginPath();b.moveTo(0,VH);
  for(let x=0;x<=VW;x+=12)b.lineTo(x,305+Math.sin(x*0.007+p1)*(sc.shape==='flat'?5:34)+Math.sin(x*0.021+p1*2)*(sc.shape==='flat'?1:10));
  b.lineTo(VW,VH);b.closePath();
  const g=b.createLinearGradient(0,270,0,VH);g.addColorStop(0,sc.soil[0]);g.addColorStop(1,sc.soil[2]);b.fillStyle=g;b.fill();
  b.save();b.clip();b.lineWidth=24;b.strokeStyle=sc.grass[0];b.stroke();b.lineWidth=9;b.strokeStyle=sc.grass[1];b.stroke();
  if(sc.lava){b.fillStyle='rgba(255,130,30,.85)';b.fillRect(0,VH-26,VW,26);}
  b.restore();
  return c;
}

/* ---------- plants and scenery objects ---------- */
const FLORA={
  pine:{b:1,h:[26,46]},snowpine:{b:1,h:[26,46]},round:{b:1,h:[26,44]},palm:{b:1,h:[36,52]},cactus:{b:0,h:[18,34]},dead:{b:1,h:[24,42]},
  acacia:{b:1,h:[30,42]},bamboo:{b:1,h:[40,60]},mushroom:{b:0,g:0.75,h:[16,40]},crystal:{b:0,g:0.5,s:1,h:[14,34]},lamp:{b:0,g:0.95,s:1,h:[30,40]},
  kelp:{b:0,h:[30,58]},coral:{b:0,s:1,h:[12,24]},bulb:{b:0,g:0.95,h:[22,40]},stone:{b:0,s:1,h:[8,16]},grave:{b:0,s:1,h:[12,18]},
  dish:{b:0,s:1,h:[16,24]},mill:{b:1,s:1,h:[46,56]},
  brazier:{b:0,g:1,s:1,h:[18,26]},column:{b:0,s:1,h:[20,38]},obelisk:{b:0,s:1,h:[30,46]},banner:{b:1,s:1,h:[30,42]},rune:{b:0,g:0.55,s:1,h:[16,26]},
  reed:{b:1,h:[20,34]},cypress:{b:1,h:[34,54]},apple:{b:1,h:[26,40]}
};
function drawTree(tr){
  const by=gy(tr.x)+1,h=tr.h,L=scene.leaf,burning=tr.burn>0,m=FLORA[tr.kind];
  ctx.save();ctx.translate(tr.x,by);
  ctx.fillStyle='rgba(0,0,0,.25)';ctx.beginPath();ctx.ellipse(0,0,Math.max(4,h*0.22),2.3,0,0,TAU);ctx.fill();
  if(!m.s)ctx.rotate((Math.sin(clock*1.6+tr.ph)*0.025+wind*0.0016)*(tr.kind==='kelp'?4:1));
  const trunk=tr.char?'#1a1411':scene.trunk,lf=i=>burning?'#3a2414':L[i%L.length];
  ctx.lineCap='round';
  switch(tr.kind){
  case 'pine':case 'snowpine':{
    ctx.fillStyle=trunk;ctx.fillRect(-1.7,-h*0.3,3.4,h*0.3);
    if(tr.char){
      ctx.strokeStyle=trunk;ctx.lineWidth=1.7;ctx.beginPath();
      ctx.moveTo(0,-h*0.3);ctx.lineTo(0,-h*0.82);ctx.moveTo(0,-h*0.5);ctx.lineTo(-h*0.15,-h*0.63);ctx.moveTo(0,-h*0.42);ctx.lineTo(h*0.13,-h*0.56);ctx.stroke();
    }else for(let i=0;i<3;i++){
      const y0=-h*(0.22+i*0.24),y1=-h*(0.62+i*0.19),w=h*(0.31-i*0.065);
      ctx.fillStyle=lf(i);ctx.beginPath();ctx.moveTo(-w,y0);ctx.lineTo(0,y1);ctx.lineTo(w,y0);ctx.closePath();ctx.fill();
      ctx.fillStyle=burning?'rgba(255,140,40,.28)':'rgba(255,255,255,.11)';ctx.beginPath();ctx.moveTo(-w,y0);ctx.lineTo(0,y1);ctx.lineTo(-w*0.2,y0);ctx.closePath();ctx.fill();
      if(tr.kind==='snowpine'&&!burning){
        ctx.fillStyle='rgba(255,255,255,.92)';ctx.beginPath();ctx.moveTo(0,y1);ctx.lineTo(-w*0.5,y1+(y0-y1)*0.5);ctx.lineTo(-w*0.15,y1+(y0-y1)*0.38);ctx.lineTo(w*0.12,y1+(y0-y1)*0.55);ctx.lineTo(w*0.5,y1+(y0-y1)*0.5);ctx.closePath();ctx.fill();
      }
    }
    break;}
  case 'round':case 'apple':{
    ctx.fillStyle=trunk;ctx.fillRect(-2,-h*0.5,4,h*0.5);
    ctx.strokeStyle=trunk;ctx.lineWidth=1.6;ctx.beginPath();
    ctx.moveTo(0,-h*0.4);ctx.lineTo(-h*0.16,-h*0.6);ctx.moveTo(0,-h*0.45);ctx.lineTo(h*0.16,-h*0.62);
    if(tr.char){ctx.moveTo(0,-h*0.5);ctx.lineTo(0,-h*0.78);}
    ctx.stroke();
    if(!tr.char){
      const cy=-h*0.72,r=h*0.26;
      [[-0.6,0.25,0.82,1],[0.6,0.2,0.86,1],[0,-0.48,1,0],[-0.08,0.12,1.06,2]].forEach(c=>{ctx.fillStyle=lf(c[3]);ctx.beginPath();ctx.arc(c[0]*r,cy+c[1]*r,r*c[2],0,TAU);ctx.fill();});
      ctx.fillStyle=burning?'rgba(255,140,40,.25)':'rgba(255,255,255,.13)';ctx.beginPath();ctx.arc(-r*0.35,cy-r*0.4,r*0.55,0,TAU);ctx.fill();
      if(tr.kind==='apple'&&!burning){ctx.fillStyle='#e23b3b';[[-0.5,0.1],[0.4,-0.2],[0,0.5],[0.7,0.4],[-0.8,0.5]].forEach(d=>{ctx.beginPath();ctx.arc(d[0]*r,cy+d[1]*r,1.7,0,TAU);ctx.fill();});}
    }
    break;}
  case 'palm':{
    const tx=h*0.14;
    ctx.strokeStyle=trunk;ctx.lineWidth=3.4;ctx.beginPath();ctx.moveTo(0,0);ctx.quadraticCurveTo(-h*0.08,-h*0.5,tx,-h);ctx.stroke();
    ctx.strokeStyle='rgba(0,0,0,.2)';ctx.lineWidth=1;ctx.beginPath();for(let i=1;i<6;i++){const k=i/6;ctx.moveTo(-2+tx*k*k,-h*k);ctx.lineTo(2+tx*k*k,-h*k-1);}ctx.stroke();
    if(!tr.char){
      ctx.lineWidth=2.8;
      for(let i=0;i<7;i++){
        const a=-2.9+i*0.45,len=h*0.42;ctx.strokeStyle=lf(i);
        ctx.beginPath();ctx.moveTo(tx,-h);ctx.quadraticCurveTo(tx+Math.cos(a)*len*0.6,-h+Math.sin(a)*len*0.6-6,tx+Math.cos(a)*len,-h+Math.sin(a)*len*0.5+8);ctx.stroke();
      }
      ctx.fillStyle='#5a3a1c';ctx.beginPath();ctx.arc(tx-2,-h+3,2,0,TAU);ctx.fill();ctx.beginPath();ctx.arc(tx+2.4,-h+3.6,2,0,TAU);ctx.fill();
    }
    break;}
  case 'cactus':{
    ctx.fillStyle=L[0];rrp(ctx,-3.2,-h,6.4,h,3.2);ctx.fill();
    rrp(ctx,-9.5,-h*0.72,4.4,h*0.3,2.2);ctx.fill();ctx.fillRect(-7.5,-h*0.47,6,3.6);
    rrp(ctx,5.2,-h*0.88,4.4,h*0.34,2.2);ctx.fill();ctx.fillRect(2,-h*0.6,5.5,3.6);
    ctx.strokeStyle='rgba(255,255,255,.25)';ctx.lineWidth=0.8;ctx.beginPath();ctx.moveTo(-1,-h+3);ctx.lineTo(-1,-2);ctx.moveTo(1.4,-h+3);ctx.lineTo(1.4,-2);ctx.stroke();
    break;}
  case 'dead':{
    ctx.strokeStyle=trunk;ctx.lineWidth=3;ctx.beginPath();ctx.moveTo(0,0);ctx.lineTo(0,-h*0.6);ctx.stroke();
    ctx.lineWidth=1.7;ctx.beginPath();
    ctx.moveTo(0,-h*0.6);ctx.lineTo(-h*0.1,-h);ctx.moveTo(0,-h*0.6);ctx.lineTo(h*0.2,-h*0.9);
    ctx.moveTo(0,-h*0.42);ctx.lineTo(-h*0.26,-h*0.66);ctx.moveTo(-h*0.14,-h*0.55);ctx.lineTo(-h*0.3,-h*0.52);
    ctx.moveTo(0,-h*0.36);ctx.lineTo(h*0.24,-h*0.56);ctx.moveTo(h*0.12,-h*0.76);ctx.lineTo(h*0.3,-h*0.78);
    ctx.stroke();break;}
  case 'acacia':{
    ctx.strokeStyle=trunk;ctx.lineWidth=3;ctx.beginPath();ctx.moveTo(0,0);ctx.lineTo(0,-h*0.5);ctx.stroke();
    ctx.lineWidth=2;ctx.beginPath();ctx.moveTo(0,-h*0.5);ctx.lineTo(-h*0.36,-h*0.84);ctx.moveTo(0,-h*0.5);ctx.lineTo(h*0.36,-h*0.84);ctx.moveTo(0,-h*0.5);ctx.lineTo(0,-h*0.88);ctx.stroke();
    if(!tr.char){
      ctx.fillStyle=lf(1);ctx.beginPath();ctx.ellipse(0,-h*0.86,h*0.6,h*0.13,0,0,TAU);ctx.fill();
      ctx.fillStyle=lf(0);ctx.beginPath();ctx.ellipse(-h*0.08,-h*0.92,h*0.44,h*0.1,0,0,TAU);ctx.fill();
      ctx.fillStyle=lf(2);ctx.beginPath();ctx.ellipse(-h*0.16,-h*0.96,h*0.24,h*0.05,0,0,TAU);ctx.fill();
    }
    break;}
  case 'bamboo':{
    for(let s=0;s<3;s++){
      const ox=(s-1)*5,hh=h*(0.75+s*0.12),ln=(s-1)*3;
      ctx.strokeStyle=tr.char?'#1a1411':(burning?'#4a3a1c':'#7fae4a');ctx.lineWidth=2.2;ctx.beginPath();ctx.moveTo(ox,0);ctx.lineTo(ox+ln,-hh);ctx.stroke();
      ctx.strokeStyle='rgba(30,60,20,.6)';ctx.lineWidth=0.9;ctx.beginPath();
      for(let k=1;k<5;k++){const y=-hh*k/5;ctx.moveTo(ox+ln*k/5-1.6,y);ctx.lineTo(ox+ln*k/5+1.6,y);}
      ctx.stroke();
      if(!tr.char){ctx.fillStyle=lf(s);for(let k=0;k<3;k++){ctx.beginPath();ctx.ellipse(ox+ln+(k-1)*5,-hh+k*3,5,1.5,(k-1)*0.7,0,TAU);ctx.fill();}}
    }
    break;}
  case 'mushroom':{
    const cw=h*0.42;
    ctx.fillStyle='#e8e0d0';ctx.beginPath();ctx.moveTo(-h*0.07,0);ctx.quadraticCurveTo(-h*0.04,-h*0.5,-h*0.06,-h*0.7);ctx.lineTo(h*0.06,-h*0.7);ctx.quadraticCurveTo(h*0.04,-h*0.5,h*0.07,0);ctx.closePath();ctx.fill();
    ctx.fillStyle=L[tr.ci];ctx.beginPath();ctx.moveTo(-cw,-h*0.66);ctx.quadraticCurveTo(-cw*0.9,-h*1.05,0,-h*1.05);ctx.quadraticCurveTo(cw*0.9,-h*1.05,cw,-h*0.66);ctx.quadraticCurveTo(0,-h*0.74,-cw,-h*0.66);ctx.closePath();ctx.fill();
    ctx.fillStyle='rgba(255,255,255,.75)';
    [[-0.5,-0.82,0.09],[0.1,-0.94,0.07],[0.5,-0.8,0.08],[-0.1,-0.8,0.05]].forEach(s=>{ctx.beginPath();ctx.ellipse(s[0]*cw,s[1]*h,s[2]*h,s[2]*h*0.7,0,0,TAU);ctx.fill();});
    break;}
  case 'crystal':{
    [[-0.22,0.7,-0.3],[0.2,0.6,0.32],[0,1,0]].forEach((s,i)=>{
      const hh=h*s[1],w=h*0.13;
      ctx.save();ctx.translate(h*s[0],0);ctx.rotate(s[2]);
      ctx.fillStyle=L[(tr.ci+i)%L.length];ctx.globalAlpha=0.88;
      ctx.beginPath();ctx.moveTo(-w,0);ctx.lineTo(-w,-hh*0.78);ctx.lineTo(0,-hh);ctx.lineTo(w,-hh*0.78);ctx.lineTo(w,0);ctx.closePath();ctx.fill();
      ctx.globalAlpha=1;ctx.fillStyle='rgba(255,255,255,.4)';ctx.beginPath();ctx.moveTo(-w,0);ctx.lineTo(-w,-hh*0.78);ctx.lineTo(0,-hh);ctx.lineTo(-w*0.2,0);ctx.closePath();ctx.fill();
      ctx.restore();
    });
    break;}
  case 'lamp':{
    ctx.strokeStyle='#22242c';ctx.lineWidth=2.2;ctx.beginPath();ctx.moveTo(0,0);ctx.lineTo(0,-h);ctx.lineTo(7,-h);ctx.stroke();
    ctx.fillStyle='#22242c';ctx.fillRect(-2.4,-3,4.8,3);ctx.fillRect(4,-h-1.6,7,2.6);
    ctx.fillStyle='rgb('+scene.glowRGB[tr.ci%3]+')';ctx.fillRect(4.6,-h+1,5.8,1.8);
    break;}
  case 'kelp':{
    for(let s=0;s<2;s++){
      ctx.strokeStyle=s?'#2f8a4a':'#3fa85a';ctx.lineWidth=3-s;ctx.beginPath();ctx.moveTo((s-0.5)*6,0);
      for(let k=1;k<=8;k++){const y=-h*(0.85+s*0.15)*k/8;ctx.lineTo((s-0.5)*6+Math.sin(clock*2+k*0.9+tr.ph+s*2)*4,y);}
      ctx.stroke();
    }
    break;}
  case 'coral':{
    ctx.strokeStyle=L[tr.ci];ctx.lineWidth=3;ctx.beginPath();
    for(let k=0;k<5;k++){const a=-Math.PI/2+(k-2)*0.42;ctx.moveTo(0,0);ctx.quadraticCurveTo(Math.cos(a)*h*0.5,-h*0.3,Math.cos(a)*h*0.7,Math.sin(a)*h);}
    ctx.stroke();
    ctx.fillStyle='rgba(255,255,255,.5)';for(let k=0;k<5;k++){const a=-Math.PI/2+(k-2)*0.42;ctx.beginPath();ctx.arc(Math.cos(a)*h*0.7,Math.sin(a)*h,1.5,0,TAU);ctx.fill();}
    break;}
  case 'bulb':{
    ctx.strokeStyle=trunk;ctx.lineWidth=2.4;ctx.beginPath();ctx.moveTo(0,0);ctx.quadraticCurveTo(h*0.3,-h*0.5,-h*0.05,-h*0.86);ctx.stroke();
    ctx.lineWidth=1.2;ctx.beginPath();ctx.moveTo(h*0.1,-h*0.4);ctx.quadraticCurveTo(h*0.4,-h*0.5,h*0.36,-h*0.68);ctx.moveTo(h*0.02,-h*0.2);ctx.quadraticCurveTo(-h*0.3,-h*0.3,-h*0.3,-h*0.46);ctx.stroke();
    ctx.fillStyle=L[tr.ci];ctx.beginPath();ctx.arc(-h*0.05,-h*0.92,h*0.16,0,TAU);ctx.fill();
    ctx.fillStyle='rgba(255,255,255,.6)';ctx.beginPath();ctx.arc(-h*0.1,-h*0.97,h*0.05,0,TAU);ctx.fill();
    break;}
  case 'stone':{
    ctx.fillStyle=scene.rock;ctx.beginPath();ctx.moveTo(-h*0.9,0);ctx.lineTo(-h*0.7,-h*0.6);ctx.lineTo(-h*0.1,-h);ctx.lineTo(h*0.6,-h*0.7);ctx.lineTo(h*0.95,0);ctx.closePath();ctx.fill();
    ctx.fillStyle='rgba(255,255,255,.2)';ctx.beginPath();ctx.moveTo(-h*0.7,-h*0.6);ctx.lineTo(-h*0.1,-h);ctx.lineTo(-h*0.2,-h*0.4);ctx.closePath();ctx.fill();
    ctx.fillStyle='rgba(0,0,0,.2)';ctx.beginPath();ctx.moveTo(h*0.6,-h*0.7);ctx.lineTo(h*0.95,0);ctx.lineTo(h*0.2,0);ctx.closePath();ctx.fill();
    break;}
  case 'grave':{
    ctx.fillStyle='#7f7f8a';ctx.beginPath();ctx.moveTo(-5,0);ctx.lineTo(-5,-h+5);ctx.arc(0,-h+5,5,Math.PI,0);ctx.lineTo(5,0);ctx.closePath();ctx.fill();
    ctx.fillStyle='rgba(255,255,255,.18)';ctx.fillRect(-5,-h+5,2,h-5);
    ctx.strokeStyle='rgba(30,30,40,.7)';ctx.lineWidth=1;ctx.beginPath();ctx.moveTo(0,-h+3);ctx.lineTo(0,-h+10);ctx.moveTo(-2.4,-h+5.6);ctx.lineTo(2.4,-h+5.6);ctx.stroke();
    break;}
  case 'dish':{
    ctx.strokeStyle='#8a8f9a';ctx.lineWidth=1.8;ctx.beginPath();ctx.moveTo(-4,0);ctx.lineTo(0,-h*0.7);ctx.lineTo(4,0);ctx.stroke();
    ctx.fillStyle='#d9dde6';ctx.beginPath();ctx.ellipse(1,-h*0.8,h*0.4,h*0.16,-0.6,0,Math.PI);ctx.fill();
    ctx.strokeStyle='#8a8f9a';ctx.lineWidth=1;ctx.beginPath();ctx.moveTo(1,-h*0.8);ctx.lineTo(-h*0.2,-h*1.1);ctx.stroke();
    ctx.fillStyle=Math.sin(clock*4+tr.ph)>0?'#ff4a4a':'#5a1a1a';ctx.beginPath();ctx.arc(-h*0.2,-h*1.1,1.5,0,TAU);ctx.fill();
    break;}
  case 'mill':{
    ctx.fillStyle=tr.char?'#2a2420':(burning?'#6a4a3a':'#efe6d2');ctx.beginPath();ctx.moveTo(-7,0);ctx.lineTo(-4,-h*0.8);ctx.lineTo(4,-h*0.8);ctx.lineTo(7,0);ctx.closePath();ctx.fill();
    ctx.fillStyle='#8a4a2c';ctx.beginPath();ctx.moveTo(-5,-h*0.8);ctx.lineTo(0,-h*0.95);ctx.lineTo(5,-h*0.8);ctx.closePath();ctx.fill();
    ctx.fillStyle='#5a3a24';ctx.fillRect(-1.8,-7,3.6,7);
    if(!tr.char){
      ctx.save();ctx.translate(0,-h*0.82);ctx.rotate(clock*(0.6+Math.abs(wind)*0.03)+tr.ph);
      ctx.strokeStyle='#5a4632';ctx.lineWidth=1.4;ctx.fillStyle='rgba(240,230,205,.9)';
      for(let k=0;k<4;k++){ctx.rotate(Math.PI/2);ctx.beginPath();ctx.moveTo(0,0);ctx.lineTo(0,-h*0.42);ctx.stroke();ctx.fillRect(0.6,-h*0.42,4.6,h*0.3);}
      ctx.restore();
    }
    break;}
  case 'brazier':{
    ctx.strokeStyle='#3a2c20';ctx.lineWidth=1.6;ctx.beginPath();ctx.moveTo(-4,0);ctx.lineTo(0,-h*0.7);ctx.lineTo(4,0);ctx.moveTo(-2.4,-h*0.3);ctx.lineTo(2.4,-h*0.3);ctx.stroke();
    ctx.fillStyle='#5a4630';ctx.beginPath();ctx.moveTo(-6,-h*0.9);ctx.lineTo(6,-h*0.9);ctx.lineTo(3.4,-h*0.66);ctx.lineTo(-3.4,-h*0.66);ctx.closePath();ctx.fill();
    const fl=Math.sin(clock*13+tr.ph)*1.6;
    ctx.fillStyle='rgb('+scene.glowRGB[tr.ci%3]+')';ctx.beginPath();ctx.moveTo(-4,-h*0.9);ctx.quadraticCurveTo(-1+fl*0.5,-h*1.25-fl,3.6,-h*0.9);ctx.closePath();ctx.fill();
    ctx.fillStyle='rgba(255,255,230,.85)';ctx.beginPath();ctx.moveTo(-1.8,-h*0.9);ctx.quadraticCurveTo(0,-h*1.06,1.8,-h*0.9);ctx.closePath();ctx.fill();
    break;}
  case 'column':{
    const cw=4.4,whole=tr.ci!==0;
    ctx.fillStyle=scene.stone;ctx.fillRect(-cw-2,-3,cw*2+4,3);
    ctx.beginPath();ctx.moveTo(-cw,-3);ctx.lineTo(-cw,-h);ctx.lineTo(cw,whole?-h:-h*0.8);ctx.lineTo(cw,-3);ctx.closePath();ctx.fill();
    if(whole)ctx.fillRect(-cw-2.4,-h-3,cw*2+4.8,3);
    ctx.strokeStyle='rgba(0,0,0,.16)';ctx.lineWidth=0.8;ctx.beginPath();for(let i=-1;i<=1;i++){ctx.moveTo(i*2.6,-h*0.78);ctx.lineTo(i*2.6,-4);}ctx.stroke();
    ctx.fillStyle='rgba(255,255,255,.22)';ctx.fillRect(-cw,-h*0.8,1.6,h*0.8-3);
    break;}
  case 'obelisk':{
    ctx.fillStyle=scene.stone;ctx.beginPath();ctx.moveTo(-4,0);ctx.lineTo(-2.6,-h*0.9);ctx.lineTo(0,-h);ctx.lineTo(2.6,-h*0.9);ctx.lineTo(4,0);ctx.closePath();ctx.fill();
    ctx.fillStyle='rgba(0,0,0,.2)';ctx.beginPath();ctx.moveTo(0,-h);ctx.lineTo(2.6,-h*0.9);ctx.lineTo(4,0);ctx.lineTo(0.6,0);ctx.closePath();ctx.fill();
    ctx.fillStyle='#ffd86a';ctx.beginPath();ctx.moveTo(-2.6,-h*0.9);ctx.lineTo(0,-h);ctx.lineTo(2.6,-h*0.9);ctx.closePath();ctx.fill();
    ctx.fillStyle='rgba(40,26,12,.5)';for(let k=0;k<5;k++)ctx.fillRect(-1.8,-h*0.8+k*h*0.15,2+((k*7)%3)*0.5,1.6);
    break;}
  case 'banner':{
    ctx.strokeStyle=trunk;ctx.lineWidth=1.8;ctx.beginPath();ctx.moveTo(0,0);ctx.lineTo(0,-h);ctx.stroke();
    ctx.fillStyle='#ffd86a';ctx.beginPath();ctx.arc(0,-h-1.6,1.8,0,TAU);ctx.fill();
    if(!tr.char){
      const d=wind>=0?1:-1,wv=Math.sin(clock*5+tr.ph)*2.2;
      ctx.fillStyle=burning?'#3a2414':scene.flag[tr.ci%3];
      ctx.beginPath();ctx.moveTo(0,-h+1);ctx.quadraticCurveTo(d*7,-h+1+wv,d*15,-h+3-wv);ctx.lineTo(d*11,-h+8);ctx.lineTo(d*15,-h+13+wv);ctx.quadraticCurveTo(d*7,-h+12-wv,0,-h+12);ctx.closePath();ctx.fill();
    }
    break;}
  case 'rune':{      // standing stone cut with a rune from the elder futhark
    ctx.fillStyle=scene.rock;ctx.beginPath();ctx.moveTo(-6,0);ctx.lineTo(-5,-h*0.8);ctx.quadraticCurveTo(0,-h*1.1,5,-h*0.8);ctx.lineTo(6.6,0);ctx.closePath();ctx.fill();
    ctx.fillStyle='rgba(255,255,255,.16)';ctx.beginPath();ctx.moveTo(-6,0);ctx.lineTo(-5,-h*0.8);ctx.quadraticCurveTo(-2,-h,-1,-h);ctx.lineTo(-2.6,0);ctx.closePath();ctx.fill();
    ctx.strokeStyle='rgb('+scene.glowRGB[tr.ci%3]+')';ctx.lineWidth=1.1;ctx.beginPath();
    {const ry=-h*0.55;ctx.moveTo(0,ry-6);ctx.lineTo(0,ry+6);
    if(tr.ci===0){ctx.moveTo(-3,ry-3);ctx.lineTo(0,ry-6);ctx.lineTo(3,ry-3);}
    else if(tr.ci===1){ctx.moveTo(0,ry-1);ctx.lineTo(3.4,ry-5);ctx.moveTo(0,ry+2);ctx.lineTo(3.4,ry-2);}
    else{ctx.moveTo(-3.2,ry-5.4);ctx.lineTo(0,ry-1);ctx.lineTo(3.2,ry-5.4);}}
    ctx.stroke();break;}
  case 'reed':{
    ctx.lineWidth=1.3;
    for(let s=0;s<5;s++){
      const ox=(s-2)*2.6,hh=h*(0.6+((s*37)%5)*0.1),bend=(s-2)*2.2;
      ctx.strokeStyle=tr.char?'#1a1411':lf(s);ctx.beginPath();ctx.moveTo(ox,0);ctx.quadraticCurveTo(ox,-hh*0.6,ox+bend,-hh);ctx.stroke();
      if(!tr.char&&s%2===0){ctx.fillStyle=burning?'#3a2414':'#c9a86a';ctx.beginPath();ctx.ellipse(ox+bend,-hh-2.4,1.5,3.6,bend*0.08,0,TAU);ctx.fill();}
    }
    break;}
  case 'cypress':{
    ctx.fillStyle=trunk;ctx.fillRect(-1.5,-h*0.16,3,h*0.16);
    if(tr.char){ctx.strokeStyle=trunk;ctx.lineWidth=1.7;ctx.beginPath();ctx.moveTo(0,-h*0.16);ctx.lineTo(0,-h*0.8);ctx.stroke();}
    else{
      ctx.fillStyle=lf(1);ctx.beginPath();ctx.moveTo(0,-h);ctx.quadraticCurveTo(h*0.16,-h*0.5,h*0.1,-h*0.12);ctx.lineTo(-h*0.1,-h*0.12);ctx.quadraticCurveTo(-h*0.16,-h*0.5,0,-h);ctx.closePath();ctx.fill();
      ctx.fillStyle=burning?'rgba(255,140,40,.25)':'rgba(255,255,255,.1)';ctx.beginPath();ctx.moveTo(0,-h);ctx.quadraticCurveTo(-h*0.16,-h*0.5,-h*0.1,-h*0.12);ctx.lineTo(-h*0.02,-h*0.12);ctx.closePath();ctx.fill();
    }
    break;}
  }
  ctx.restore();
}

/* ---------- creatures ---------- */
function spawnFauna(){
  const f=scene.fauna;
  if(f==='none')return;
  if(f==='jelly'){for(let i=0;i<5;i++)fauna.push({k:'jelly',x:rand(40,W-40),y:rand(H*0.1,H*0.42),vx:rand(-6,6),vy:0,ph:rand(0,6.3)});return;}
  const dir=Math.random()<0.5?1:-1,n=(f==='fish'?7:4)+Math.floor(Math.random()*4),y0=rand(H*0.08,H*0.32),x0=dir>0?-30:W+30,sp=f==='bats'?1.3:f==='fish'?0.7:1;
  for(let i=0;i<n;i++)fauna.push({k:f,x:x0-dir*i*rand(14,22),y:y0+rand(-12,12)+i*3,vx:dir*rand(40,52)*sp,vy:0,ph:rand(0,6.3),scared:false});
}
function scareFauna(){for(const b of fauna)if(b.k!=='jelly')b.scared=true;}
function updFauna(dt){
  if(scene.fauna==='none')return;
  if(!fauna.length){faunaT-=dt;if(faunaT<=0){spawnFauna();faunaT=rand(6,14);}return;}
  for(const b of fauna){
    if(b.k==='jelly'){
      b.x+=(b.vx+wind*0.15)*dt;b.y+=Math.sin(clock*0.8+b.ph)*6*dt;
      if(b.x>W+30)b.x=-30;else if(b.x<-30)b.x=W+30;
      continue;
    }
    if(b.scared){b.vy+=(-95-b.vy)*Math.min(1,dt*3);b.vx*=1+dt*0.6;}
    const wob=b.k==='bats'?Math.sin(clock*7+b.ph)*34:Math.sin(clock*2+b.ph)*5;
    b.x+=b.vx*dt;b.y+=(b.vy+wob)*dt;
  }
  fauna=fauna.filter(b=>b.k==='jelly'||(b.x>-EXT-60&&b.x<W+EXT+60&&b.y>-H));
}
function drawFauna(){
  if(!fauna.length)return;
  const col=scene.faunaCol,k=fauna[0].k;
  if(k==='fish'){
    ctx.fillStyle='rgba('+col+',.9)';
    for(const b of fauna){
      const d=b.vx>=0?1:-1,wg=Math.sin(clock*12+b.ph)*1.6;
      ctx.beginPath();ctx.ellipse(b.x,b.y,6,2.6,0,0,TAU);ctx.fill();
      ctx.beginPath();ctx.moveTo(b.x-d*5,b.y);ctx.lineTo(b.x-d*10,b.y-3+wg);ctx.lineTo(b.x-d*10,b.y+3+wg);ctx.closePath();ctx.fill();
    }
    return;
  }
  if(k==='jelly'){
    ctx.globalCompositeOperation='lighter';
    for(const b of fauna){
      const pu=1+Math.sin(clock*2.4+b.ph)*0.12;
      ctx.fillStyle='rgba('+col+',.42)';ctx.beginPath();ctx.ellipse(b.x,b.y,9*pu,7/pu,0,Math.PI,TAU);ctx.fill();
      ctx.strokeStyle='rgba('+col+',.55)';ctx.lineWidth=1;ctx.beginPath();
      for(let i=-2;i<=2;i++){ctx.moveTo(b.x+i*3.2,b.y);ctx.quadraticCurveTo(b.x+i*3.2+Math.sin(clock*3+i+b.ph)*3,b.y+8,b.x+i*3.2,b.y+15+Math.sin(clock*2+i)*2);}
      ctx.stroke();
    }
    ctx.globalCompositeOperation='source-over';
    return;
  }
  ctx.strokeStyle='rgba('+col+',.88)';ctx.lineWidth=k==='bats'?1.8:1.4;ctx.lineCap='round';ctx.beginPath();
  for(const b of fauna){
    const f=Math.sin(clock*(b.scared||k==='bats'?22:11)+b.ph);
    ctx.moveTo(b.x-5.5,b.y-f*3.6);ctx.quadraticCurveTo(b.x-2,b.y-1-f,b.x,b.y);ctx.quadraticCurveTo(b.x+2,b.y-1-f,b.x+5.5,b.y-f*3.6);
  }
  ctx.stroke();
}

/* ---------- weather and drifting particles ---------- */
function initWeather(){
  wx=[];
  if(scene.weather==='none')return;
  const n=Math.round(scene.wN*(dprCap<=1?0.6:1)),lv=scene.weather==='leaves'?scene.leaf:['rgb('+scene.wCol+')','#ffe3ee','#ffc4da'];
  for(let i=0;i<n;i++)wx.push({x:rand(-EXT,W+EXT),y:rand(0,H*0.92),sp:rand(0.5,1.25),ph:rand(0,6.3),c:lv[i%lv.length]});
}
function updWeather(dt){
  const t=scene.weather;
  if(t==='none')return;
  for(const m of wx){
    switch(t){
      case 'snow':m.x+=(wind*1.6+Math.sin(clock*1.5+m.ph)*14)*dt;m.y+=(38+m.sp*30)*dt;break;
      case 'rain':m.x+=wind*3.2*dt;m.y+=(430+m.sp*160)*dt;break;
      case 'leaves':case 'petals':m.x+=(wind*2+Math.sin(clock*1.8+m.ph)*26)*dt;m.y+=(26+m.sp*26)*dt;break;
      case 'embers':m.x+=(wind*1.4+Math.sin(clock*2.4+m.ph)*16)*dt;m.y-=(26+m.sp*40)*dt;break;
      case 'ash':m.x+=(wind*1.2+Math.sin(clock+m.ph)*8)*dt;m.y+=(14+m.sp*18)*dt;break;
      case 'sand':m.x+=(wind*5+(wind<0?-70:70))*m.sp*dt;m.y+=Math.sin(clock*3+m.ph)*10*dt;break;
      case 'spores':m.x+=(wind*0.5+Math.sin(clock*0.8+m.ph)*9)*dt;m.y+=(Math.cos(clock*0.6+m.ph*1.3)*7-3)*dt;break;
      case 'bubbles':m.x+=(wind*0.8+Math.sin(clock*2.2+m.ph)*12)*dt;m.y-=(34+m.sp*40)*dt;break;
      case 'lanterns':m.x+=(wind*0.5+Math.sin(clock*0.5+m.ph)*4)*dt;m.y-=(8+m.sp*9)*dt;break;
      case 'sparkle':break;
      default:m.x+=(wind*2.4+12)*m.sp*dt;m.y+=(Math.sin(clock*1.3+m.ph)*7+5)*dt;
    }
    if(m.x>W+EXT)m.x=-EXT;else if(m.x<-EXT)m.x=W+EXT;
    if(m.y>H*0.96)m.y=-6;else if(m.y<-10)m.y=gy(m.x)-rand(0,10);
  }
}
function drawWeather(){
  const t=scene.weather,c=scene.wCol;
  if(t==='none'||!wx.length)return;
  switch(t){
    case 'snow':ctx.fillStyle='rgba('+c+',.85)';ctx.beginPath();for(const m of wx){const r=0.9+m.sp*1.2;ctx.moveTo(m.x+r,m.y);ctx.arc(m.x,m.y,r,0,TAU);}ctx.fill();break;
    case 'rain':{ctx.strokeStyle='rgba('+c+',.4)';ctx.lineWidth=1;ctx.beginPath();const k=wind*3.2/500;for(const m of wx){ctx.moveTo(m.x,m.y);ctx.lineTo(m.x-k*11,m.y-11);}ctx.stroke();break;}
    case 'leaves':case 'petals':for(const m of wx){ctx.fillStyle=m.c;ctx.beginPath();ctx.ellipse(m.x,m.y,2.6*m.sp+1,1.3,clock*2*m.sp+m.ph,0,TAU);ctx.fill();}break;
    case 'ash':ctx.fillStyle='rgba('+c+',.5)';ctx.beginPath();for(const m of wx){const r=0.8+m.sp*0.8;ctx.moveTo(m.x+r,m.y);ctx.arc(m.x,m.y,r,0,TAU);}ctx.fill();break;
    case 'sand':{ctx.strokeStyle='rgba('+c+',.35)';ctx.lineWidth=1;ctx.beginPath();const sg=wind<0?-1:1,l=8+Math.abs(wind)*0.5;for(const m of wx){ctx.moveTo(m.x,m.y);ctx.lineTo(m.x-sg*l*m.sp,m.y);}ctx.stroke();break;}
    case 'bubbles':ctx.strokeStyle='rgba('+c+',.55)';ctx.lineWidth=0.9;ctx.beginPath();for(const m of wx){const r=1.4+m.sp*2.4;ctx.moveTo(m.x+r,m.y);ctx.arc(m.x,m.y,r,0,TAU);}ctx.stroke();break;
    case 'lanterns':for(const m of wx){ctx.fillStyle='#e8762a';rrp(ctx,m.x-2.4,m.y-3.4,4.8,6.8,1.6);ctx.fill();ctx.fillStyle='#ffd98a';ctx.fillRect(m.x-1.4,m.y-1.2,2.8,3);}break;
    case 'embers':case 'spores':case 'sparkle':break;
    default:{
      const ml=3+Math.abs(wind)*0.24,sg=wind<0?-1:1;
      ctx.strokeStyle='rgba('+c+',.3)';ctx.lineWidth=1;ctx.beginPath();
      for(const m of wx){ctx.moveTo(m.x,m.y);ctx.lineTo(m.x-sg*ml*m.sp,m.y-1);}
      ctx.stroke();
    }
  }
}
/* called inside the additive pass */
function drawWeatherGlow(){
  const t=scene.weather;
  if(t!=='embers'&&t!=='spores'&&t!=='sparkle'&&t!=='lanterns')return;
  const sp=tint(scene.wCol);
  for(const m of wx){
    const a=t==='lanterns'?0.75:t==='sparkle'?Math.max(0,Math.sin(clock*3+m.ph*3)):0.45+0.5*Math.sin(clock*5+m.ph);
    if(a<=0.02)continue;
    const s=t==='lanterns'?16:t==='embers'?5+m.sp*3:t==='sparkle'?6:7+m.sp*3;
    ctx.globalAlpha=a;ctx.drawImage(sp,m.x-s/2,m.y-s/2,s,s);
  }
  ctx.globalAlpha=1;
}

/* ---------- things that happen in the sky ---------- */
function updEvents(dt){
  const e=scene.event;
  if(meteor){meteor.t+=dt;meteor.x+=meteor.vx*dt;meteor.y+=meteor.vy*dt;if(meteor.t>meteor.life)meteor=null;}
  else if(e==='meteor'&&Math.random()<dt*0.07)meteor={x:rand(W*0.15,W*0.85),y:rand(0,H*0.18),vx:rand(260,420)*(Math.random()<0.5?1:-1),vy:rand(90,160),t:0,life:0.7};
  else if(e==='sat'&&Math.random()<dt*0.08)meteor={x:-10,y:rand(H*0.05,H*0.3),vx:rand(40,70),vy:rand(-4,4),t:0,life:(W+20)/40,sat:1};
  if(bolt){bolt.t+=dt;if(bolt.t>0.24)bolt=null;}
  if(e==='lightning'||rainVal>=STORMY){      // far-off lightning whenever a storm is overhead
    boltT-=dt;
    if(boltT<=0){
      boltT=rand(3.5,9);
      const pts=[];let x=rand(W*0.1,W*0.9),y=0;const end=H*rand(0.3,0.5);
      pts.push(x,y);while(y<end){x+=rand(-22,22);y+=rand(10,24);pts.push(x,y);}
      bolt={pts,t:0};flash=Math.max(flash,0.07);SFX.thunder();scareFauna();
    }
  }
}
/* drawn in screen space, behind the clouds */
function drawSkyEvents(){
  const e=scene.event;
  if(meteor){
    ctx.globalCompositeOperation='lighter';ctx.lineCap='round';
    if(meteor.sat){
      ctx.fillStyle='rgba(255,255,255,'+(0.5+0.5*Math.sin(clock*8)).toFixed(2)+')';ctx.beginPath();ctx.arc(meteor.x,meteor.y,1.4,0,TAU);ctx.fill();
    }else{
      const a=1-meteor.t/meteor.life;
      ctx.strokeStyle='rgba(255,255,255,'+(a*0.9).toFixed(2)+')';ctx.lineWidth=1.6;
      ctx.beginPath();ctx.moveTo(meteor.x,meteor.y);ctx.lineTo(meteor.x-meteor.vx*0.09,meteor.y-meteor.vy*0.09);ctx.stroke();
    }
    ctx.globalCompositeOperation='source-over';
  }
  if(e==='aurora'){
    ctx.globalCompositeOperation='lighter';
    for(let r=0;r<3;r++)for(let x=-20;x<W+20;x+=14){
      const y0=H*(0.08+r*0.06)+Math.sin(x*0.007+clock*0.25+r*2)*16+Math.sin(x*0.02+clock*0.6)*5,hh=70+Math.sin(x*0.013+clock*0.4+r)*26;
      ctx.globalAlpha=Math.max(0,0.17+0.11*Math.sin(x*0.011-clock*0.5+r*3));ctx.drawImage(auroraSp,x,y0,15,hh);
    }
    ctx.globalAlpha=1;ctx.globalCompositeOperation='source-over';
  }else if(e==='search'){
    ctx.globalCompositeOperation='lighter';ctx.fillStyle='rgba(160,200,255,.07)';
    for(let i=0;i<3;i++){
      const bx=W*(0.2+0.3*i),by=H*0.64,a=-Math.PI/2+Math.sin(clock*0.35+i*2)*0.7,L=H*0.95;
      ctx.beginPath();ctx.moveTo(bx,by);ctx.lineTo(bx+Math.cos(a-0.06)*L,by+Math.sin(a-0.06)*L);ctx.lineTo(bx+Math.cos(a+0.06)*L,by+Math.sin(a+0.06)*L);ctx.closePath();ctx.fill();
    }
    ctx.globalCompositeOperation='source-over';
  }else if(e==='rays'){
    ctx.globalCompositeOperation='lighter';ctx.fillStyle='rgba(190,240,255,.06)';
    for(let i=0;i<6;i++){
      const x0=W*(i+0.5)/6+Math.sin(clock*0.3+i)*30;
      ctx.beginPath();ctx.moveTo(x0-10,0);ctx.lineTo(x0+16,0);ctx.lineTo(x0+110,H*0.82);ctx.lineTo(x0+44,H*0.82);ctx.closePath();ctx.fill();
    }
    ctx.globalCompositeOperation='source-over';
  }
  if(bolt){
    const a=1-bolt.t/0.24;
    ctx.globalCompositeOperation='lighter';ctx.lineCap='round';ctx.lineJoin='round';
    ctx.beginPath();ctx.moveTo(bolt.pts[0],bolt.pts[1]);for(let i=2;i<bolt.pts.length;i+=2)ctx.lineTo(bolt.pts[i],bolt.pts[i+1]);
    ctx.strokeStyle='rgba(150,190,255,'+(a*0.5).toFixed(2)+')';ctx.lineWidth=6;ctx.stroke();
    ctx.strokeStyle='rgba(255,255,255,'+a.toFixed(2)+')';ctx.lineWidth=1.8;ctx.stroke();
    ctx.globalCompositeOperation='source-over';
  }
}
