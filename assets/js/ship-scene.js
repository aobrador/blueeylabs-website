/* Shape Ship's pixel art and race scene, copied from the app's public/scene.js so the website draws the real thing.
   Trimmed to what these pages use. If the art changes in the app, copy it again. */
window.Ship = (function () {
/* Each sprite is the left half of a 16x12 picture, mirrored when drawn. x: inks that stay put when the color changes, such as skin and hair. */
const ART={
crab:{n:'Crab',h:1,e:2,own:'red',tint:{l:.55},m:'#e8483f',l:'#ffb199',a:'#ffcf56',r:['.kk.....','kmmk.kk.','km.kkwk.','kmmkkwkk','.kmmmmmm','..kmmmmm','.kmmmmmk','kmkmmmmm','k.kkmlll','.kmkkkkk','.k.k....','........']},
octo:{n:'Octopus',h:1,e:3,own:'purple',tint:{l:.6},m:'#b65fcf',l:'#e4b3f0',a:'#ff8fa3',r:['....kkkk','..kkmmmm','.kmmmmmm','.kmmwwmm','.kmmwkmm','.kmmmmmm','.kmammmk','..kmmmmm','.kmmmmmm','kmmkmmkm','kmk.kmkk','kk..kk..']},
turtle:{n:'Turtle',h:1,e:2,own:'green',tint:{l:.5,a:-.35},m:'#3f9d57',l:'#b5dd6b',a:'#26703c',r:['....kkkk','...kllll','...klwkl','...kllll','..kkkllk','.kmmmkkk','kkmammma','lkmmmamm','lkmammma','.kmmmamm','..kkmmmm','..klkkkk']},
parrot:{n:'Parrot',h:1,e:3,own:'blue',tint:{},m:'#2f7de1',l:'#ffe08a',a:'#ff9f2e',r:['.....kkk','...kkmmm','...kmmmm','..kmwwmm','..kmwkma','..kmmmaa','..kkmmka','.kakmmmm','.kakmlll','.kaakmll','..kkkmmm','....kkak']},
shark:{n:'Shark',h:3,e:5,own:'grey',tint:{},m:'#7f97ab',l:'#eef5f7',a:'#fff',r:['.......k','......km','....kkmm','...kmmmm','..kmmmmm','..kmwkmm','..kmmmmm','.kkmmmmm','kmkmkwkw','kmkmwwww','.kkmllll','...kkkkk']},
penguin:{n:'Penguin',h:1,e:2,own:'navy',tint:{},m:'#39456f',l:'#fff',a:'#ff9f2e',r:['....kkkk','...kmmmm','..kmwwmw','..kmwkww','..kmwwwa','..kmmwwa','.kmmmwww','.kmkwwww','.kmkwwww','..kkwwww','...kmwww','...kaakk']},
trex:{n:'T-Rex',h:1,e:3,own:'green',tint:{l:.55,a:-.35},m:'#3f9d57',l:'#a8d5b2',a:'#296639',r:['...kkkkk','..kmmaaa','.kmmmmaa','.kmwkmmm','.kmwkmmm','.kmmmmkm','.kwkwkwk','.kkwkwkw','..kkkkkk','..kmkmll','.kmkkmll','kmmmkmll']},
wrestler:{n:'Wrestler',h:1,e:3,own:'red',tint:{a:-.35},x:{s:'#f2b48c',d:'#f0cf6a',t:'#d08a62'},m:'#e8483f',l:'#fff',a:'#972f29',r:['.....kkk','....kddd','....kdss','....kkks','....kwks','..kkksss','.ksskssk','kssmmsss','ksssmmss','kmmkmmmm','kmmkmmam','.kk.kmmm']},
caveman:{n:'Caveman',h:1,e:3,own:'orange',tint:{a:-.45},x:{s:'#e0a074',d:'#6b3f22',t:'#b97650'},m:'#f08a2c',l:'#fff',a:'#844c18',r:['..kkk.kk','.kdddkdd','kddkkkks','kddswkss','kddssstt','.kdddddd','.kddkwww','.kkddddd','kssmkddd','ksmmmakm','kskmammm','.k.kmmam']},
tycoon:{n:'Tycoon',h:1,e:4,own:'navy',tint:{a:-.3},x:{s:'#f0c19c',d:'#5b3a26',t:'#cf9470',r:'#e8483f'},m:'#39456f',l:'#fff',a:'#28304e',r:['....kkkk','...kdddd','...kddds','...kdsss','...kswks','...kssst','...ksssk','....kkss','..kkmwwr','.kmmmawr','.kmkmmar','.kmkmmmk']},
/* These seven come with Crew+ */
dragon:{plus:1,n:'Dragon',h:2,e:4,own:'purple',tint:{l:.6,a:-.35},x:{y:'#ffcf56'},m:'#b65fcf',l:'#e2bfec',a:'#763e87',r:['..kk....','..kykkkk','...kmmmm','..kmwkmm','..kmwkmm','k..kmmmm','kk.kmakm','kakkmmmm','kaakklll','kaakmlll','.kkkmlll','..kaakkk']},
robot:{plus:1,n:'Robot',h:2,e:5,own:'grey',tint:{l:.55,a:-.3},x:{r:'#e8483f',c:'#8fe3f0'},m:'#7f97ab',l:'#c5d0d9',a:'#596a78',r:['.......k','......kr','..kkkkkk','..kmllll','.kkmkkkk','kakmkcck','kakmkcck','.kkmkkkk','..kmmmmm','..kkkkkk','.kakmlrl','.kkkmmmm']},
ninja:{plus:1,n:'Ninja',h:1,e:5,own:'navy',tint:{a:-.3},x:{s:'#f2b48c',r:'#e8483f'},m:'#39456f',l:'#fff',a:'#28304e',r:['....kkkk','...kmmmm','..kmmmmm','..krrrrr','..ksssss','..kswkss','..kmmmmm','...kmmmm','.kkkkmmm','kmmkmkmm','kmmkmmkm','.kkkrrrr']},
unicorn:{plus:1,n:'Unicorn',h:3,e:6,own:'cream',tint:{l:.5},x:{y:'#ffcf56',p:'#ff7fb0'},m:'#f3e3c3',l:'#fff',a:'#ff7fb0',r:['.......k','......ky','......ky','..kk.kpp','..kmkppp','..kmmmpp','.kmmwkmp','.kmmkkmm','.kmmmmmm','..kmllll','..klkkll','...kkkkk']},
astronaut:{plus:1,n:'Astronaut',h:0,e:4,own:'orange',tint:{a:-.3},x:{s:'#f2b48c',g:'#cdd8de'},m:'#f08a2c',l:'#fff',a:'#a8611f',r:['...kkkkk','..kwwwww','.kwwkkkk','.kwkssss','kmwkskss','kmwkskss','.kwkssss','.kgwkkkk','..kkgggg','.kwwkkkk','kmmkwwkm','kwwkwwww']},
alien:{plus:1,n:'Alien',h:0,e:4,own:'green',tint:{l:.55,a:-.35},m:'#3f9d57',l:'#a8d5b2',a:'#296639',r:['...kkkkk','.kkmmmmm','kmmmmmmm','kmkkmmmm','kmkwkmmm','kmkkkkmm','.kmkkkmm','.kmmmmmm','..kmmmkk','...kkmmm','..kakmll','..kmkmll']},
frog:{plus:1,n:'Frog',h:1,e:2,own:'green',tint:{l:.6,a:-.35},x:{p:'#ff8fa3'},m:'#6cbf3c',l:'#e6f5b0',a:'#3f8a2a',r:['..kkkk..','.kmmmmk.','.kmwkmkk','.kmwkmmm','kmmmmmmm','kmppmmma','kmkmmmmm','.kmkkkkk','..kkllll','.kmkllll','kmmkmlll','kakakkkk']},
/* The Cruise pack: this, two extras, a raft and a background */
skipper:{plus:1,n:'Skipper',h:0,e:4,own:'navy',tint:{a:-.3},x:{s:'#f0c19c',y:'#ffcf56',d:'#eef2f4',t:'#c3ced5'},m:'#39456f',l:'#fff',a:'#28304e',r:['...kkkkk','..kwwwwy','..kmmmmy','..kkkkkk','...kswks','...kssss','...kdddd','...kddkk','..kktddd','.kmmmktd','.kmkmmyw','.kmkmmmw']}};
const COLORS={red:'#e8483f',orange:'#f08a2c',gold:'#e9bd2f',green:'#3f9d57',blue:'#2f7de1',purple:'#b65fcf',pink:'#f283b0',grey:'#7f97ab',navy:'#39456f',cream:'#f3e3c3'};
/* Extras are half pictures too. The bottom row rests on the animal's head. */
const EXTRAS={
captain:{n:'Captain',r:['....kkkk','...kwwwy','...kwwww','..kbbbbb','..kkkkkk']},
crown:{n:'Crown',r:['...k...k','..kyk.ky','..kyykyy','..kyyryy','..kkkkkk']},
party:{n:'Party',r:['.......y','......kp','.....kpw','....kpww','....kkkk']},
beanie:{n:'Beanie',r:['......ww','....kkrr','...krrrr','...krrrr','...kwwww']},
straw:{n:'Sun hat',r:['....kkkk','....kyyy','....krrr','.kkkyyyy','.kkkkkkk']},
bow:{n:'Bow',r:['..kk...k','.kppkkkp','.kpppkrr','.kppkkkp','..kk...k']},
shades:{n:'Shades'},
/* And these three */
viking:{plus:1,n:'Viking',r:['kk......','kwk.kkkk','kwwkgggg','.kkggggg','..kkyyyy']},
wizard:{plus:1,n:'Wizard',r:['.......k','......kb','.....kby','....kbbb','.kkkkkkk']},
halo:{plus:1,n:'Halo',r:['...kkkkk','..kyyyyy','..kykkkk','..kyyyyy','...kkkkk']},
admiral:{plus:1,n:'Admiral',r:['.....kkk','...kkbby','.kkbbbyy','kbbbbbby','kyyyyyyy']},
snorkel:{plus:1,n:'Snorkel'},
muffs:{plus:1,n:'Earmuffs',r:['...kkkkk','..kbbbbb','.kwwk...','.kwbk...','.kwwk...']},
hearts:{plus:1,n:'Heart band',r:['.kk.kk..','krrkrrk.','krrrrrk.','.krrrk..','..krkkkk']},
flower:{plus:1,n:'Flower crown',r:['..kk..kk','.kppkkyy','.kpypkyw','..kkggkk','..kggggg']},
/* The Pirate set: these two, the raft, a race theme and a banner */
pirate:{plus:1,n:'Pirate hat',r:['....kkkk','.kkkdwww','kddddwkw','kdddddww','kyyyyyyy']},
patch:{plus:1,n:'Eyepatch'}};
const EXTRA_INK={k:'#1b2340',w:'#fff',y:'#ffcf56',r:'#e8483f',b:'#2f7de1',p:'#ff7fb0',g:'#9fb0ba',d:'#3a3f5c'};
const mix=(hex,t)=>'#'+[1,3,5].map(i=>{const v=parseInt(hex.slice(i,i+2),16);return Math.round(t>0?v+(255-v)*t:v*(1+t)).toString(16).padStart(2,'0')}).join('');
const inks={};
function ink(id,color){return inks[id+color]??=(()=>{const a=ART[id],o={m:a.m,l:a.l,a:a.a,k:'#1b2340',w:'#fff',...a.x};if(color&&color!==a.own){o.m=COLORS[color];for(const k in a.tint)o[k]=mix(o.m,a.tint[k])}return o})()}
/* The animal is 16x12. An extra can reach 4 pixels above it. */
function sprite(g,s,x,y){
 const [id,color,extra]=s.split(':'),a=ART[id],c=ink(id,color||'');
 const half=(rows,top,pal)=>rows.forEach((r,j)=>{for(let i=0;i<8;i++){if(r[i]==='.')continue;g.fillStyle=pal[r[i]];g.fillRect(x+i,top+j,1,1);g.fillRect(x+15-i,top+j,1,1)}});
 half(a.r,y,c);
 if(extra==='shades'){const e=y+a.e;g.fillStyle='#1b2340';g.fillRect(x+3,e,10,1);g.fillRect(x+4,e+1,3,1);g.fillRect(x+9,e+1,3,1);g.fillStyle='#8fd6e8';g.fillRect(x+4,e,1,1);g.fillRect(x+9,e,1,1)}
 else if(extra==='snorkel'){const e=y+a.e;g.fillStyle='#1b2340';g.fillRect(x+2,e-2,12,5);g.fillRect(x+14,e-6,2,9);g.fillStyle='#8fe3f0';g.fillRect(x+3,e-1,4,3);g.fillRect(x+9,e-1,4,3);g.fillStyle='#f4625d';g.fillRect(x+7,e-1,2,1);g.fillRect(x+15,e-5,1,7);g.fillStyle='#1b2340';g.fillRect(x+5,e,1,1);g.fillRect(x+10,e,1,1);g.fillStyle='#fff';g.fillRect(x+3,e-1,1,1);g.fillRect(x+9,e-1,1,1);g.fillRect(x+15,e-6,1,2)}
 else if(extra==='patch'){const e=y+a.e;g.fillStyle='#1b2340';g.fillRect(x+2,e-1,12,1);g.fillRect(x+8,e-1,5,3);g.fillRect(x+9,e+2,3,1);g.fillStyle='#5a6080';g.fillRect(x+9,e,1,1)}
 else if(extra)half(EXTRAS[extra].r,y+a.h-4,EXTRA_INK);
}
const THEMES={
 sunset:{n:'Sunset',sky:['#c43f6b','#f4625d','#ff9a4d','#ffcf56'],sun:'#fff3b8',cloud:'#ffe3c4',sea:['#127c8a','#0f7080','#3ba3a8'],lit:['#127c8a','#1b2340']},
 day:{n:'Clear day',sky:['#2f7fd0','#4f9fe0','#7dbfee','#b5e0f7'],sun:'#fff3b8',cloud:'#ffffff',sea:['#1488a6','#117a97','#5cc0cf'],lit:['#1488a6','#1b2340']},
 night:{n:'Night',sky:['#10143a','#1a2052','#292f6e','#40458c'],moon:'#f7f1cf',cloud:'#4d539c',sea:['#173f69','#13365c','#3f74a3'],lit:['#e0a52a','#e0a52a']},
 ice:{n:'Icebergs',sky:['#4a5fa3','#7687c4','#a99cd0','#eeb9c8'],sun:'#fff3e6',cloud:'#f4ecf7',ice:['#eaf8fc','#a9d6e6'],sea:['#2b7296','#256689','#86c3d8'],lit:['#2b7296','#1b2340']},
 tropic:{n:'Tropical',sky:['#1b8fb5','#35b3c4','#7fd9cd','#ffe3a1'],sun:'#fff7d6',cloud:'#ffffff',palm:1,sea:['#0c9a9d','#0a898d','#7fe6d6'],lit:['#0c9a9d','#1b2340']},
};
let TH=THEMES.sunset;
function backdrop(g,R,W,H,SKY,LANE,tick,calm,lanes,edge=0,th=TH){ // edge: room kept clear on the right, where some iPhones put the clock
 const up=SKY-62; // extra sky, when the title needs room above the ship
 [[0,14+up],[14+up,16],[30+up,16],[46+up,16]].forEach((b,i)=>R(th.sky[i],0,b[0],W,b[1]));
 if(th.moon)for(let i=0;i<W/9;i++)if(calm||(i*7+(tick>>4))%11)R('#fff',(i*53)%W,(i*29)%(SKY-16),1,1);
 const sx=Math.round(W*.42);
 if(th.moon)for(let y=-8,m=Math.min(sx,W-edge-98);y<=8;y++){const w=Math.round(Math.sqrt(72-y*y));R(th.moon,m-w,SKY-26+y,w*2,1);if(Math.abs(y+2)<3)R(mix(th.moon,-.14),m-4,SKY-26+y,3,1);if(th.ring&&!y){R(th.ring,m-16,SKY-26,33,1);R(th.ring,m-13,SKY-25,27,1)}}
 else if(th.heart)for(let y=0;y<17;y++){const w=y<6?0:Math.max(0,16-Math.round((y-6)*1.5));if(y<6)for(const d of [-8,8]){const q=[4,6,7,8,8,8][y];R(th.sun,sx+d-q,SKY-19+y,q*2,1)}else R(th.sun,sx-w,SKY-19+y,w*2,1)}
 else for(let y=-15;y<=0;y++){const w=Math.round(Math.sqrt(256-y*y));if((y+16)%5!==4||y<-9)R(th.sun,sx-w,SKY+y,w*2,1)}
 if(th.ice)[[.07,17],[.24,11],[.55,9]].forEach(([f,h])=>{for(let y=0;y<h;y++){const w=2+Math.round(y*1.1);R(th.ice[0],W*f-w,SKY-h+y,w,1);R(th.ice[1],W*f,SKY-h+y,Math.round(w*.7),1)}});
 if(th.palm){const p=Math.round(W*.17),w=calm?0:Math.round(Math.sin(tick/16));for(let y=0;y<6;y++)R(y<5?'#f0d6a0':'#d9b878',p-8-y*3,SKY-6+y,20+y*6,1);
  for(let y=0;y<17;y++)R(y%4===3?'#6b3f22':'#8a5a33',p+Math.round(Math.sin(y/9)*4),SKY-6-y,2,1);
  for(const d of [-1,1])for(let i=0;i<11;i++){R(i%3?'#3f9d57':'#26703c',p+4+d*i,SKY-24+Math.round(i*i*.06)+(i>7?w:0),2,2);if(i<7)R('#2f8a4a',p+4+d*i,SKY-26-Math.round(Math.sin(i/2.4)*3),2,2)}R('#6b3f22',p+2,SKY-22,2,2);R('#6b3f22',p+6,SKY-21,2,2);
  if(th.brolly){R('#1b2340',p-13,SKY-17,1,14);for(let i=0;i<5;i++)R(i%2?'#fff':'#ff7fb0',p-14-i*2,SKY-19+i,3+i*4,1)}}
 if(th.vines)for(let i=0;i<W/19;i++){const x=i*19+(i*7)%9,n=7+(i*11)%13,w=calm?0:Math.round(Math.sin(tick/18+i));for(let y=0;y<n+up;y++)R(y%5===2?'#8fd05f':'#0f3a2c',x+(y>n+up-5?w:0),y,y%5===2?3:1,1)}
 [[.12,40],[.55,20],[.3,28]].forEach(([f,y],i)=>{const x=(W*f+tick*.03*(i+1))%(W+40)-30;R(th.cloud,x,y,22,3);R(th.cloud,x+5,y-3,11,3)});
 if(th.snow)for(let i=0;i<W/6;i++)R('#fff',(i*37+(calm?0:tick*.12*(1+i%3)))%W,(i*23+(calm?0:tick*.25*(1+i%2)))%(SKY-1),i%4?1:2,i%4?1:2);
 if(th.pirate){skullRock(R,Math.round(W*.16),SKY,Math.max(11,Math.min(16,Math.round(W*.05))),tick,calm);pirateShip(R,W-edge-86,SKY-7+(calm?0:Math.round(Math.sin(tick/12))),tick,calm)}
 else{ /* cruise ship */
 const x=W-edge-86,y=SKY-6+(calm?0:Math.round(Math.sin(tick/12)));
 R('#1b2340',x+4,y-1,80,1);for(let i=0;i<13;i++)R(i<9?'#fff':'#f4625d',x+Math.floor(i*.8),y+i,84-Math.floor(i*1.3),1);
 R('#fff',x+12,y-8,62,7);R('#fff',x+18,y-15,50,7);R('#fff',x+26,y-21,34,6);
 R('#d5dde4',x+12,y-2,62,1);R('#d5dde4',x+18,y-9,50,1);
 for(let i=0;i<14;i++)R(th.lit[0],x+15+i*4,y-6,2,2);for(let i=0;i<11;i++)R(th.lit[0],x+21+i*4,y-13,2,2);for(let i=0;i<7;i++)R(th.lit[1],x+29+i*4,y-19,3,2);
 R('#f4625d',x+36,y-31,8,10);R('#1b2340',x+36,y-31,8,3);R('#f4625d',x+48,y-29,7,8);R('#1b2340',x+48,y-29,7,3);
 for(let i=0;i<17;i++)R('#1b2340',x+12+i*4,y+4,2,1)}
 /* sea */
 R(th.sea[0],0,SKY,W,H-SKY);
 for(let i=0;i<lanes;i++){if(i%2)R(th.sea[1],0,SKY+3+i*LANE,W,LANE);for(let k=0;k<W/26+1;k++){const q=(k*26+i*11+(calm?0:tick*.12*(1+i*.2)))%(W+20)-10;R(th.sea[2],q,SKY+8+i*LANE,7,1);R(th.sea[2],q+3,SKY+17+i*LANE,4,1)}}
 for(let j=0;j<(H-SKY-3)/4;j++)for(let i=0;i<2;i++)R((i+j)%2?'#1b2340':'#fff',W-edge-10+i*4,SKY+3+j*4,4,4);
}

const TRICKS={dance:1,spin:1,flip:1,dive:1};
const STYLES={
 pirate:R=>{R('#8a5a33',-2,12,20,4);for(const i of [1,6,11,15])R('#6b3f22',i,12,1,4);R('#a8713e',-2,12,20,1);R('#1b2340',19,1,1,11);R('#1b2340',20,1,6,6);R('#fff',21,2,4,3);R('#1b2340',22,3,1,1);R('#1b2340',24,3,1,1)},
 flamingo:R=>{R('#ff7fb0',-2,12,20,4);R('#ffc2d8',-2,12,20,1);R('#1b2340',17,1,7,5);R('#1b2340',17,5,4,8);R('#ff7fb0',18,2,3,12);R('#ff7fb0',18,2,4,3);R('#fff',20,3,1,1);R('#ffcf56',22,3,2,2)},
 donut:R=>{R('#d9a262',-2,14,20,2);R('#f283b0',-2,12,20,2);for(const i of [1,7,13])R('#f283b0',i,14,2,1);['#fff','#ffcf56','#8fe3f0','#fff','#ffcf56','#8fe3f0'].forEach((c,i)=>R(c,i*3+(i%2),12+i%2,1,1))},
 shark:R=>{R('#7f97ab',-2,12,20,2);R('#eef5f7',-2,14,20,2);for(let i=0;i<5;i++)R('#1b2340',10+i*2,14,1,1);R('#1b2340',16,12,1,1);for(let i=0;i<6;i++){R('#1b2340',-6+i,12-i,1,i+1);if(i>1)R('#7f97ab',-6+i,13-i,1,i)}},
 gold:R=>{R('#ffcf56',-2,12,20,4);R('#fff3b8',-2,12,20,1);R('#c98f1a',-2,15,20,1);for(const i of [4,10])R('#c98f1a',i,13,1,2);R('#fff',14,13,2,1);R('#fff3b8',21,8,1,5);R('#fff3b8',19,10,5,1);R('#fff',21,10,1,1)},
 liner:R=>{R('#fff',-2,12,20,2);R('#f4625d',-2,14,20,2);R('#1b2340',18,9,7,1);R('#1b2340',18,10,6,2);R('#1b2340',18,12,5,2);R('#1b2340',18,14,4,2);R('#fff',18,10,5,2);R('#fff',18,12,4,2);R('#f4625d',18,14,3,2);for(let i=0;i<6;i++)R('#127c8a',i*3,13,1,1);R('#1b2340',-7,3,5,11);R('#f4625d',-6,4,3,9);R('#1b2340',-6,4,3,2);R('#fff',-6,8,3,1)},
 sled:R=>{R('#8a5a33',-2,12,20,2);R('#c98f54',-2,12,20,1);for(const i of [1,7,13])R('#e8483f',i,12,3,2);for(const i of [1,8,15])R('#7f97ab',i,14,1,2);R('#1b2340',-5,16,28,1);R('#eef5f7',-5,15,28,1);R('#1b2340',22,10,3,6);R('#eef5f7',22,11,2,5);R('#1b2340',19,9,5,3);R('#eef5f7',20,10,4,1)},
 swan:R=>{R('#fff',-2,12,20,4);R('#dfe7ea',-2,15,20,1);R('#1b2340',-6,8,5,6);R('#fff',-5,9,3,5);R('#1b2340',17,0,7,6);R('#1b2340',17,5,4,8);R('#fff',18,2,3,12);R('#fff',18,1,4,4);R('#1b2340',20,2,1,1);R('#ff9a4d',22,3,3,2);R('#e8483f',5,12,2,1);R('#e8483f',8,12,2,1);R('#e8483f',5,13,5,1);R('#e8483f',6,14,3,1);R('#e8483f',7,15,1,1)},
 board:R=>{R('#1b2340',-8,12,32,4);R('#ff8a5c',-7,13,30,2);R('#fff3b8',-7,13,30,1);R('#12a5b8',2,13,4,2);R('#12a5b8',11,13,4,2);R('#1b2340',-6,16,3,3);R('#ff8a5c',-5,16,1,2)}};
const raft=(R,x,y,mine,kind)=>{if(STYLES[kind]){R(mine?'#ffcf56':'#bfe9e4',x-4,y+17,25,1);R('#1b2340',x-3,y+11,22,6);return STYLES[kind]((c,i,j,w,h)=>R(c,x+i,y+j,w,h))}R('#bfe9e4',x-3,y+15,24,2);R('#1b2340',x-2,y+11,20,5);R(mine?'#ffcf56':'#fff',x-1,y+12,18,3);for(let k=0;k<3;k++)R('#f4625d',x+2+k*6,y+12,2,3)};
/* A racer partway through a move. u counts 0 to 23; anything else stands still. */
function racer(g,R,c,x,y,kind,u){
 const arc=(a,b,h)=>u>=a&&u<b?Math.round(Math.sin(Math.PI*(u-a)/(b-a))*h):0;
 if(!TRICKS[kind]||u<0||u>23)return sprite(g,c,x,y);
 if(kind==='dance')return sprite(g,c,x+[0,-2,-3,-2,0,2,3,2][u%8],y-(u%4<2?2:0));
 if(kind==='spin'){const s=Math.cos(u/24*Math.PI*4);g.save();g.translate(x+8,0);g.scale(Math.max(.35,Math.abs(s)),1);sprite(g,c,-8,y-arc(0,24,3));g.restore();return}
 if(kind==='flip'){const h=y-arc(0,24,9);if(u<7||u>16)return sprite(g,c,x,h);g.save();g.translate(0,2*h+12);g.scale(1,-1);sprite(g,c,x,h);g.restore();return}
 if(u<9)return sprite(g,c,x,y-arc(0,11,9));
 if(u>18)return sprite(g,c,x,y-arc(18,24,4));
 const w=u-9;for(let n=0;n<9;n++)R(n%3?'#bfe9e4':'#fff',x+8+(n-4)*(1+w*.35),y+9-Math.sin(Math.PI*Math.min(1,(w+1)/10))*(10-Math.abs(n-4)*1.6),2,2);
}
/* Victory dances, for whoever wins the week or the race. u counts 0 to 47, about 3.4 seconds. */
const DANCES={confetti:'Confetti',disco:'Disco',moonwalk:'Moonwalk',fireworks:'Fireworks'},SHOW=48;
function victory(g,R,c,x,y,kind,u){
 const P=['#ffcf56','#f4625d','#8fe3f0','#fff','#ff7ad9'],face=(X,Y,back)=>{if(!back)return sprite(g,c,X,Y);g.save();g.translate(X+16,0);g.scale(-1,1);sprite(g,c,0,Y);g.restore()},hop=(n,h)=>Math.round(Math.abs(Math.sin(u*Math.PI/n))*h);
 if(!DANCES[kind]||u<0||u>=SHOW)return sprite(g,c,x,y);
 if(kind==='confetti'){face(x,y-hop(8,5),u%16>7);for(let n=0;n<14;n++)R(P[n%5],x-5+(n*7)%26+Math.sin((u+n*3)/3)*1.5,y-8+(u*.8+n*5)%22,n%3?1:2,n%3?2:1);return}
 if(kind==='disco'){const s=u>>2,a=[0,-3,0,3][s%4];
  R('#1b2340',x+21,y-10,1,3);R('#1b2340',x+18,y-7,7,7);for(let i=0;i<5;i++)for(let j=0;j<5;j++)if((i%4||j%4))R(['#fff','#8fe3f0','#c9d6e2'][(i+j+s)%3],x+19+i,y-6+j,1,1);
  for(let n=0;n<4;n++){R(P[(n+s)%5],x-4+n*7,y+9-((n+s)%2)*3,2,2);R(P[(n+s+2)%5],x-6+n*8,y-3+((n+s)%2)*4,2,2)}
  return face(x+a,y-(u%4<2?2:0),s%2)}
 if(kind==='moonwalk'){const w=Math.sin(u/SHOW*Math.PI*2),X=Math.round(x-w*6),left=Math.cos(u/SHOW*Math.PI*2)>0;face(X,y-(u%6<2?1:0),!left);
  const k=u%24,nx=x+(left?20:-7)+(k%8<4?0:1),ny=y+6-(k>>1);R('#ffcf56',nx-1,ny,3,2);R('#ffcf56',nx+1,ny-5,1,6);R('#ffcf56',nx+2,ny-5,2,1);R('#ffcf56',nx+3,ny-4,1,2);return}
 face(x,y-hop(12,4));[[0,-5,-1],[12,20,-3],[24,-3,3],[33,19,2]].forEach(([at,dx,dy],i)=>{const k=u-at;if(k<0||k>13)return;for(let n=0;n<10;n++)R(k>9&&n%2?'#fff':P[(i+n%2)%5],x+dx+Math.cos(n*.63)*k*.75,y+dy+Math.sin(n*.63)*k*.6,k<8?2:1,k<8?2:1)});
}
const TOSS={
pizza:['.kkkkkkk.','kccccccck','kyyryyyyk','.kyyyryk.','.kyryyyk.','..kyyyk..','..kyryk..','...kyk...','....k....'],
fire:['....k....','...krk...','..krrk.k.','..krrrkrk','.krrorrrk','.kroooork','.kroyyork','..kryyrk.','...kkkk..'],
clap:['...k.k...','..khkhkk.','..khkhkhk','.kkhkhkhk','khkhhhhhk','khhhhhhhk','.khhhhhk.','..khhhk..','...kkk...'],
skull:['.kkkkkkk.','kwwwwwwwk','kwkkwkkwk','kwkkwkkwk','kwwwkwwwk','.kwwwwwk.','.kwkwkwk.','..kkkkk..','.........'],
tomato:['...kgk...','.kkgggkk.','krrgrgrrk','krwrrrrrk','krrrrrrrk','krrrrrrrk','krrrrrrrk','.krrrrrk.','..kkkkk..'],
heart:['.kk...kk.','krrk.krrk','krwrkrrrk','krrrrrrrk','krrrrrrrk','.krrrrrk.','..krrrk..','...krk...','....k....'],
ball:['..kkkkk..','.krrwbbk.','krrrwbbbk','krrrwbbbk','kwwwywwwk','kyyywgggk','kyyywgggk','.kyywggk.','..kkkkk..'],
water:['....k....','...kbk...','...kbk...','..kbbbk..','.kbbbbbk.','.kbwbbbk.','.kbwbbbk.','.kbbbbbk.','..kkkkk..'],
donut:['..kkkkk..','.kpppppk.','kppypbppk','kpbkkkppk','kppk.kpyk','kcpkkkppk','kccppcpck','.kccccck.','..kkkkk..'],
fish:['.........','..kkkk.kk','.kooookok','kwkoooook','koooooook','kooowoook','.kooookok','..kkkk.kk','.........'],
poop:['....kk...','...knk...','..knnnk..','.knnnnnk.','.knwnwnk.','knnknknnk','knnnnnnnk','knnkkknnk','.kkkkkkk.'],
duck:['...kkk...','..kyyyk..','..kykyk..','.kooyyk..','..kyyk..k','.kyyyykyk','kyyyyyyyk','kyyyyyyk.','.kkkkkk..'],
cactus:['...kkk...','..kgggk..','k.kgwgk.k','gkkgggkkg','ggkgwgkgg','.ggggggg.','..kgggk..','..ccccc..','...ccc...'],
banana:['......kk.','.....kck.','.....kyk.','....kyyk.','....kyyk.','...kyyyk.','kkkyyyk..','kyyyykk..','.kkkk....'],
glove:['..kkkk...','.krrrrkk.','krrrrrrrk','krwrrrrrk','krrrrkrrk','.krrrrkk.','..kkkkk..','..kwwwk..','..kkkkk..'],
bolt:['....kkkk.','...kyyk..','..kyyk...','.kyyykkk.','.kkkyyyk.','...kyyk..','..kyyk...','..kyk....','..kk.....'],
crown:['.........','k...k...k','kk.kyk.kk','kykkykkyk','kyyyyyyyk','kyrywybyk','kyyyyyyyk','kkkkkkkkk','.........'],
rocket:['....k....','...krk...','..kwwwk..','..kwbwk..','..kwwwk..','.krwwwrk.','krrwwwrrk','kkkoyokkk','...kok...'],
trophy:['.kkkkkkk.','kkyywyykk','k.kyyyk.k','.kkyyykk.','...kyk...','...kyk...','..kyyyk..','.knnnnnk.','.kkkkkkk.'],
star:['....k....','...kyk...','...kyk...','kkkyyykkk','kyyywyyyk','.kyyyyyk.','.kyyyyyk.','kyykkkyyk','kkk...kkk'],
thumb:['....kk...','...khk...','...khk...','kkkhhkkk.','kbkhhhhhk','kbkhhhkkk','kbkhhhhhk','kbkhhhkk.','kkkkkkk..'],
laugh:['..kkkkk..','.kyyyyyk.','kykkykkyk','kbyyyyybk','kbkkkkkbk','kykwwwkyk','kykrrrkyk','.kykkkyk.','..kkkkk..'],
wow:['..kkkkk..','.kyyyyyk.','kykyyykyk','kykyyykyk','kyyyyyyyk','kyyykyyyk','kyykrkyyk','.kyykyyk.','..kkkkk..'],
cry:['..kkkkk..','.kyyyyyk.','kykyyykyk','kykyyykyk','kybyyybyk','kybkkkbyk','kykyyykyk','.kyyyyyk.','..kkkkk..']};
const TOSS_INK={b:'#4aa3f0',g:'#3f9d57',p:'#ff7fb0',n:'#8a5a2b',k:'#1b2340',c:'#c9813a',y:'#ffcf56',r:'#e8483f',o:'#ff9a4d',h:'#ffd45e',w:'#fff'};
// The same art as a still picture
const bit=k=>{const by={};TOSS[k].forEach((r,y)=>[...r].forEach((c,x)=>{if(c!=='.')by[c]=(by[c]||'')+`M${x} ${y}h1v1h-1z`}));return `<svg class="bit" viewBox="0 0 9 9" shape-rendering="crispEdges" aria-hidden="true">${Object.entries(by).map(([c,d])=>`<path fill="${TOSS_INK[c]}" d="${d}"/>`).join('')}</svg>`};
return {ART, COLORS, EXTRAS, THEMES, sprite, backdrop, raft, racer, victory, bit};
})();
