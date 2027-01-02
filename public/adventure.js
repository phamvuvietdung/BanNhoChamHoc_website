// Vương quốc tri thức. One fixed-step simulation for touch, keyboard and auto-run.
const Adventure=(()=>{
 const zones=[
  ['Rừng Mầm Ngọc','Vua Cổ Thụ','#72cef8','#fff7c7','#87cf99','#389776','#b0eb58','#824f3f','#228977'],
  ['Đồi Cát Mật Ong','Chúa Bọ Cạp','#66c9e7','#ffedb2','#ffbd72','#db774b','#ffe28a','#ae5444','#109b84'],
  ['Vịnh Sao Biển','Bạch Tuộc Tím','#3865bd','#93f4ff','#4eb5ce','#21699b','#88e5d3','#26467e','#ee7085'],
  ['Đỉnh Tuyết Bông','Vua Băng Giá','#8e9cf4','#fff0fa','#afcdef','#6694cb','#f5ffff','#596197','#4092aa'],
  ['Thung Lũng Lửa','Rồng Đá Đỏ','#82379b','#ffc477','#be5875','#79375f','#ffb658','#543255','#ea5146'],
  ['Đảo Trên Mây','Đại Bàng Sấm','#6c96ef','#fff4d6','#c0b4f2','#8363cd','#ffeedb','#734a95','#9b70df'],
  ['Thành Ánh Sao','Phù Thủy Bóng Đêm','#332073','#e484be','#8741ac','#532770','#c37ffc','#322456','#694aaa']
 ]
 const colors=['#13799a','#9055cd','#d34e62','#119461'],pets=['Chim nắng','Mèo mây','Thỏ ngọc']
 const gear=[['Kiếm sao','Tăng 1 sát thương mỗi nhát kiếm',65],['Áo giáp','Giảm một nửa mọi sát thương',85],['Nhà gỗ','Dựng nhà cạnh rừng',100],['Vườn hoa','Trồng hoa và dựng hàng rào',60],['Tháp sao','Thêm tháp và cờ trên mái nhà',150]]
 const zone=k=>Math.floor((Games.week(k)-1)/5)
 const maxHp=100
 const ramDamage=2
 const damage=(p,n)=>p.items.includes(1)?n/2:n
 const pct=n=>String(n).replace('.',',')+'%'
 let stop=null,checkClock=null
 function canAct(){return !checkClock||checkClock()}
 function dispose(){stop?.();stop=null;checkClock=null}
 function profile(){
  const book=st.adventurers??={}
  const key=Accounts.active()?'member':JSON.stringify([st.name,st.cls,st.team])
  return book[key]??={auto:true,coat:0,pet:0,gold:0,xp:0,items:[],paths:{}}
 }
 const pathKey=k=>st.grade+'-'+k
 function pending(k){return mine().find(x=>x.mode===4&&x.game?.adventure&&x.game.grade===st.grade&&x.game.k===k&&!x.game.cleared&&Games.passed(x))}
 function label(k){return (pending(k)?'Đấu tiếp ải ':profile().paths[pathKey(k)]?'Tiếp tục ải ':'Chơi ải ')+(k%5+1)}
 function enter(k){
  const d=st.draft[person()]
  if(d?.mode===4&&d.game?.k===k)return resume()
  const x=pending(k)
  if(x)return fight(st.log.indexOf(x))
  run(k,null)
 }
 function fight(n){
  const x=st.log[n]
  if(!x||!mine().includes(x)||x.mode!==4||x.game.grade!==st.grade||x.game.cleared||!Games.passed(x))return quest()
  run(x.game.k,x)
 }
 function hub(base){
  const p=profile()
  return `<div class="advHub"><b>${zones[zone(base)][0]}</b><span>Cấp ${1+Math.floor(p.xp/100)} · ${p.xp} XP · 🪙 ${p.gold}</span>
   <div>${btn('Tự chạy','Adventure.mode(true,'+base+')',p.auto?'on':'')}${btn('Tự điều khiển','Adventure.mode(false,'+base+')',!p.auto?'on':'')}</div>
   ${btn('Nhân vật & nhà','Adventure.camp('+base+')')}</div>`
 }
 function mode(auto,base){profile().auto=auto;save();Games.map(base/5)}
 function change(base,field,i){
  const p=profile()
  if(field==='buy'){
   if(!gear[i]||p.items.includes(i)||p.gold<gear[i][2]||(i>2&&!p.items.includes(2)))return
   p.gold-=gear[i][2];p.items.push(i)
  }else if(field==='pet'||field==='coat')p[field]=i
  save();camp(base)
 }
 function camp(base){
  const p=profile()
  const choices=(name,arr)=>arr.map((t,i)=>btn(t,"Adventure.change("+base+",'"+name+"',"+i+")",i===p[name]?'active':'')).join('')
  page(1,`<div class="narrow"><div class="line wrap">${btn('‹ Bản đồ','Games.map('+base/5+')')}<b>🪙 ${p.gold} vàng · ${p.xp} XP</b></div>
   <section class="panel stack"><h2>Trại thám hiểm</h2><canvas id="campArt" width="740" height="240" aria-label="Nhân vật, thú cưng và nhà của em"></canvas>
   <b>Áo thám hiểm</b><div class="btns wrap">${choices('coat',['Biển xanh','Tím','Đỏ','Lá xanh'])}</div>
   <b>Bạn đồng hành · Cấp ${Math.min(3,1+Math.floor(p.xp/100))}</b><div class="btns wrap">${choices('pet',pets)}</div>
   <h3>Cửa hàng</h3><small>Qua ải để kiếm vàng. Trang bị mua một lần và tự động sử dụng.</small>
   ${gear.map(([t,d,v],i)=>`<div class="line wrap"><div><b>${t}</b><br><small>${d}</small></div><button ${p.items.includes(i)||p.gold<v||i>2&&!p.items.includes(2)?'disabled':''} onclick="Adventure.change(${base},'buy',${i})">${p.items.includes(i)?'Đã có':i>2&&!p.items.includes(2)?'Cần nhà gỗ':'Mua · '+v+' vàng'}</button></div>`).join('')}</section></div>`)
  const a=artist($('campArt').getContext('2d'),0,p)
  a.land(740,0,0,200);a.house();a.hero(163,201,1.65,1,0,0,false,false);a.pet(260,160,1.7,0)
 }
 function artist(g,z,p){
  const [,,sky,haze,far,mid,grass,soil,leaf]=zones[z],ink='#332941'
  const {sin,cos,PI}=Math
  function fill(c,s,w=2){g.fillStyle=c;g.fill();if(s){g.lineWidth=w;g.strokeStyle=s;g.stroke()}}
  function disk(x,y,r,h,c,s,w){g.beginPath();g.ellipse(x,y,r,h,0,0,2*PI);fill(c,s,w)}
  function box(x,y,w,h,c,r=0,s){g.beginPath();g.roundRect(x,y,w,h,r);fill(c,s)}
  function path(d,c,s,w=2){const a=new Path2D(d);if(c){g.fillStyle=c;g.fill(a)}if(s){g.strokeStyle=s;g.lineWidth=w;g.stroke(a)}}
  function at(x,y,f,s=1,sy=s,angle=0){g.save();g.translate(x,y);g.rotate(angle);g.scale(s,sy);f();g.restore()}
  function star(x,y,s,c){at(x,y,()=>path('M0 -10 Q1 -1 8 0 Q1 1 0 10 Q-1 1 -8 0 Q-1 -1 0 -10',c),s)}
  function eyes(y,dx,r){
   for(const i of [-1,1]){
    disk(dx*i,y,r,r*1.38,ink);disk(dx*i-r*.24,y-r*.51,r*.44,r*.44,'white')
    disk(dx*i*1.5,y+r*1.3,r,r*.49,'#f78b85')
   }
   path('M-3 '+(y+4)+'q3 4 6 0',null,ink,1.65)
  }
  function hero(x,y,s,dir,t,walk,sw,guard){
   at(x,y,()=>{
    const stride=walk?sin(t*14)*6:0
    for(const i of [-1,1])box(i*(7+stride)-6,-12-(i*stride>0?3:0),13,13,'#75402c',5,ink)
    g.translate(0,-Math.abs(stride)*.6+sin(4*t))
    path('M-9 -37 Q-26 -38 -41 -29 L-30 -26 L-36 -17 Q-21 -18 -8 -28','#f05440',ink)
    box(-16,-36,32,28,colors[p.coat],9,ink);box(-15,-17,30,5,'#663931',2)
    box(-4,-19,8,8,'#ffd363',2);box(-18,-38,36,10,'#ff6e42',5,ink)
    disk(-16,-22,6,6,'#ffca96',ink)
    at(17,-25,()=>{
     box(-3,-12,6,19,'#824526',2,ink)
     path('M-5 -9L-6 -32L0 -43L6 -32L5 -9Z',p.items.includes(0)?'#ffcd50':'#bdecff',ink)
     path('M0 -39V-13',null,'white',2);box(-10,-14,20,5,'#f9a82d',2,ink)
     disk(0,0,6,6,'#ffca96',ink)
    },1,1,sw?1.8:.56)
    disk(0,-55,25,24,'#593323',ink);disk(3,-52,22,19,'#ffd09e',ink)
    path('M-18 -46Q-14 -46 -8 -62Q1 -55 13 -59L10 -65L22 -58Q22 -81 -9 -77Q-24 -70 -18 -46','#5b3026')
    at(5,0,()=>eyes(-51,9,3.7))
    path('M-26 -64Q-24 -90 1 -89Q24 -88 25 -65Z',colors[p.coat],ink,2.6)
    box(-29,-70,58,9,'#ffb943',4,ink)
    path('M-9 -87Q-7 -80 -12 -71L1 -71L5 -89','#ffffff38')
    disk(6,-73,9,9,'#ffdf70',ink);star(6,-73,.73,'white')
    path('M-18 -86Q-27 -99 -38 -94Q-36 -81 -19 -81','#77dc83',ink)
    if(guard){disk(0,-44,51,55,'#7afaff45','#bfffff',4);star(-40,-74,1.1,'white')}
   },s*dir,s)
  }
  function pet(x,y,s,t){
   at(x,y,()=>{
    if(p.pet===0)disk(-13,1+sin(t*15)*3,8,5,'#ffbf3a',ink)
    if(p.pet===1)path('M-13 -6L-12 -19L0 -12L12 -19L13 -6','#ff9851',ink)
    if(p.pet===2)for(let i of [-6,6])disk(i,-15,4,11,'#fff1fc',ink)
    disk(0,0,14,12,['#ffde55','#ffb965','#fff1fc'][p.pet],ink);eyes(-1,5,2.3)
    if(p.xp>=100)star(1,-16,.7,'#fff090')
    if(p.xp>=200)path('M-9 -16L-12 -25L-5 -21L0 -28L6 -21L12 -25L8 -16Z','#ffdc57',ink)
   },s)
  }
  function monster(x,y,t,boss,hurt,wind){
   const c=hurt?'#fff':boss?['#5ebd5c','#e4793b','#a781fc','#78ceea','#ed5036','#eec467','#a572ea'][z]:'#9365db'
   at(x,y,()=>{
    if(boss)for(const i of [-1,1])at(0,0,()=>{
     if(z===0)path('M15 -40Q42 -40 43 -64L50 -60L50 -48L60 -54Q61 -27 20 -18','#915438',ink)
     if(z===1||z===2)path('M8 -11Q35 -34 41 -11Q53 -2 56 -20Q65 8 41 2L12 -2',c,ink)
     if(z===3)path('M0 -29L12 -65L20 -40L38 -55L29 -20','#c9f9ff',ink)
     if(z===4||z===5)path('M18 -38Q43 -60 60 -58L51 -41L60 -42Q50 -12 20 -14',c,ink)
    },i,1)
    path('M-27 -8Q-40 -37 -18 -48L-20 -58L-7 -51Q0 -54 8 -51L21 -58L19 -47Q34 -38 27 -7Q22 3 0 -3Q-26 3 -27 -8Z',c,ink,2.7)
    disk(0,-18,23,14,'#fff2cd')
    eyes(-24,11,4)
    path('M-18 -34L-6 -30M6 -30L18 -34',null,ink,3)
    if(boss){
     if(z===6)path('M-37 -45L-17 -54L8 -96L31 -78L15 -78L24 -52L36 -45Q-6 -39 -37 -45','#492572',ink)
     else path('M-16 -48L-21 -66L-8 -58L0 -73L9 -58L21 -66L16 -48Z','#ffc944',ink)
     star(0,-55,.65,'#fff')
    }
    if(wind){disk(0,-91,12,12,'#e34037','white');box(-2,-99,4,10,'white',2);disk(0,-85,2,2,'white')}
   },boss?1.4:.89,(boss?1.4:.89)*(1+.04*sin(t*6)))
  }
  function land(width,cam,t,ground){
   g.lineJoin=g.lineCap='round'
   const skyfill=g.createLinearGradient(0,0,0,ground)
   skyfill.addColorStop(0,sky);skyfill.addColorStop(1,haze)
   box(0,0,width,ground+1,skyfill)
   disk(width*.77,65,50,50,'#fffce240');disk(width*.77,65,37,37,'#fff8cd')
   function repeat(gap,offset,f){
    for(let j=Math.floor(offset/gap)-1;j<=Math.ceil((offset+width)/gap)+1;j++)f(j*gap-offset,j)
   }
   repeat(280,cam*.08+t*5,(x,j)=>{
    const y=50+35*(1+sin(j*6.92))
    if(z===2||z===6){for(let k=0;k<8;k++)star(x+k*33,y+sin(k*41+t)*28,.4+.24*cos(k*5+t),'#fff')}
    else at(x,y,()=>{box(-66,0,132,21,'#ffffffbc',12);disk(-21,2,25,19,'#ffffffb0');disk(10,-5,26,26,'#ffffffcf')})
   })
   repeat(180,cam*.14,(x,j)=>{
    const h=ground*(.44+.19*sin(j*34))
    if(z===6){
     box(x-40,ground-h,80,h,far);path('M'+(x-48)+' '+(ground-h)+'l48 -64 48 64Z',mid)
     for(let k=-1;k<=1;k++)box(x+k*23-5,ground-h+15,10,21,'#ffd17c',5)
    }else at(x,ground,()=>{
     path('M-170 0Q-21 -187 0 -200Q24 -195 170 0Z',far)
     if([3,4,5].includes(z))path('M-48 -149L0 -204L44 -151L22 -162L8 -140L-15 -162L-26 -152Z',z===4?'#ff8741':'#ffffffc9')
    },1,h/200)
   })
   repeat(240,cam*.28,(x,j)=>disk(x,ground+15,170,100+sin(j*15)*33,mid))
   repeat(255,cam*.57,(x,j)=>at(x,ground,()=>{
    if(z===1||z===2)path('M0 0V-183M0 -68Q-56 -64 -56 -131M0 -102Q42 -94 42 -150',null,leaf,24)
    else if(z===3||z===5)path('M0 -257L-58 -140H-37L-86 -53H-54L-105 0H95L51 -55H81L36 -140H59Z',leaf)
    else{
     path('M-20 0 Q0 -73 -16 -170L18 -172Q4 -62 30 0','#72504b')
     for(const [a,b,r] of [[-48,-160,56],[47,-171,56],[0,-219,66]]){
      disk(a,b,r,r,leaf);disk(a,b-16,r-6,r-13,'#ffffff27')
      disk(a-19,b-26,14,6,'#ffffff37')
     }
    }
   },vFor(j),vFor(j)))
   function vFor(j){return .75+.22*cos(j*21)}
   repeat(53,cam*.75,(x,j)=>disk(x,ground,45,21+sin(j)*13,leaf))
   box(0,ground,width,150,soil)
   repeat(55,cam,(x,j)=>{
    box(x+7,ground+34,39,16,'#0002',8);box(x-10,ground+57,36,14,'#ffffff19',7)
    disk(x,ground+5,30,16,grass)
    if(j%3===0){disk(x,ground-6,5,6,'#ff8677');disk(x+6,ground-6,5,6,'white');disk(x+3,ground-9,4,4,'#ffc033')}
   })
   box(0,ground,width,11,grass);box(0,ground,width,4,'#fff9b480')
  }
  function house(){
   if(p.items.includes(3))for(let i=0;i<9;i++){
    box(304+i*43,160,16,42,'#ffdc9f',4,ink);box(298+i*43,172,45,9,'#d99863')
    disk(327+i*43,196,9,9,i%2?'#ff7b67':'#ffe444');disk(327+i*43,196,4,4,'white')
   }
   if(p.items.includes(2)){
    if(p.items.includes(4)){
     box(524,65,63,130,'#ffdf9a',4,ink);path('M510 69L555 13L600 69Z','#735ddc',ink)
     path('M555 13L595 22L555 32Z','#ffb533',ink)
    }
    box(394,107,158,94,'#ffe3ad',6,ink);path('M371 113L473 37L575 113Z','#eb624f',ink,4)
    box(444,127,52,74,'#954f37',22,ink);disk(485,163,5,5,'#ffda59')
    for(let i of [406,509])box(i,134,28,35,'#90e4ff',5,ink)
    star(472,86,1.6,'#fff487')
   }else{
    path('M343 198L440 66L553 198Z','#ffbd53',ink,4)
    path('M402 198L440 103L484 198Z','#95563b',ink)
   }
  }
  function coin(x,y,t){
   at(x,y,()=>{disk(0,0,12,13,'#ffb520','#a7611c');disk(0,0,9,10,'#ffe665','#fffc9e');star(0,0,.8,'#fb9223')},.75+.23*sin(t*6+x),1)
  }
  function chest(x,y,open){
   at(x,y,()=>{
    if(open)for(let i=0;i<5;i++)star(i*16-33,-67+18*cos(i*2),1,'#fff587')
    box(-31,-32,62,33,'#a45528',4,ink)
    box(-33,open?-60:-49,66,23,'#f3ac38',9,ink)
    if(open)box(-28,-39,56,9,'#fff381',4)
    for(let i of [-24,15])box(i,-32,9,31,'#ffce4c',2)
    box(-9,-35,18,19,'#ffcf42',3,ink);disk(0,-25,3,5,ink)
   })
  }
  function portal(x,y,t){
   at(x,y,()=>{
    box(-42,-112,84,124,'#456799',41,ink)
    box(-32,-101,64,116,'#71fcff',30,'#17537b')
    box(-26,-94,52,122,'#1696bc',25)
    box(-53,-9,106,11,'#ffe380',5,ink)
    star(0,-109,1.75,'#ffdc4d')
    for(let i=0;i<7;i++)star(18*sin(i*7+t),-18-((i*33+t*22)%57),.53,'white')
   })
  }
  return {land,house,hero,pet,monster,coin,chest,portal,disk,box,at,star,path}
 }
 // Keep active time per question so navigation and resume cannot reset the clock.
 function challenge(c,{group,idx,count,nav,navs}){
  const {game,order}=c,k=game.k,j=group[0],p=profile(),owner=st
  const hit=damage(p,ramDamage),loss=damage(p,5)
  const clocks=game.clocks??={}
  const q=clocks[j]??={ms:0,blocked:false}
  game.hp??=maxHp
  const next=idx+1<order.length?btn('Câu tiếp →',nav(idx+1),'primary'):btn('Nộp bài','finish()','primary')
  page(1,`<section class="avQuiz">
   <div class="avTop">
    <div class="avQuizBar"><button onclick="Games.map(${Math.floor(k/5)})">‹ Lưu và thoát</button><b>Tuần ${Games.week(k)} · Ải ${k%5+1}</b><b>Đúng ≥ ${Games.need(k)}/5</b></div>
    <div class="avScene">
     <canvas id="qScene" aria-label="Nhà thám hiểm và quái vật ở cổng kiến thức"></canvas>
     <div class="avMeters"><div class="avLife"><b id="avHp"></b><progress id="avLifeBar" max="100"></progress></div>
      <b id="qClock" role="timer"></b></div>
    </div>
    <div class="avWarning"><span id="qMessage" role="status"></span><button id="qGuard" disabled>◈ Đỡ</button></div>
   </div>
   <div class="avBelow">
    <article class="sheet stack">
     <div class="line"><b>Câu ${idx+1}/${order.length}</b><small>Đã trả lời <b id="countDone">${count}</b>/${order.length}</small></div>
     <progress id="progressDone" value="${count}" max="${order.length}"></progress>
     ${questionBody(group)}
     <div class="line">${idx?btn('← Câu trước',nav(idx-1)):'<span></span>'}${next}</div>
    </article>
    <div class="btns questionNav">${navs}${idx+1<order.length?'<span id="earlySubmit" '+(count===order.length?'':'hidden')+'>'+btn('Nộp bài','finish()')+'</span>':''}</div>
   </div>
   <div id="qRetry" hidden><div><h3>Hết máu rồi!</h3><p>Em vẫn giữ các câu đã trả lời.</p><button class="primary">Hồi đầy máu và thử lại câu này</button></div></div>
  </section>`)
  const canvas=$('qScene'),g=canvas.getContext('2d'),a=artist(g,zone(k),p)
  const guard=$('qGuard'),clock=$('qClock'),msg=$('qMessage'),retry=$('qRetry')
  const answered=()=>!!norm(c.ans[j])
  const control=new AbortController(),opt={signal:control.signal}
  const setText=(el,v)=>{if(el.textContent!==v)el.textContent=v}
  const firstRam=25000,period=30000,warning=3500,grace=60000,step=10000
  const penalties=ms=>Math.max(0,Math.floor((ms-grace)/step))
  const rams=ms=>Math.floor((ms+period-firstRam)/period)
  const untilRam=()=>firstRam+rams(q.ms)*period-q.ms
  let last=performance.now(),hidden=document.hidden,frame,painted=-Infinity,savedAt=q.ms
  let notice='',until=0,impact=-Infinity,blocked=false
  function update(now){
   const dt=Math.max(0,now-last)
   last=now
   if(hidden||answered()||c.sending||c.submitted||!game.hp||st!==owner)return
   const old=q.ms
   q.ms+=dt
   const late=penalties(q.ms)-penalties(old),charges=rams(q.ms)-rams(old)
   if(charges||late){
    blocked=charges>0&&q.blocked
    if(charges){impact=now;q.blocked=false}
    const cost=(charges-Number(blocked))*hit+late*loss
    game.hp=Math.max(0,game.hp-cost)
    notice=cost?(late?'Quá giờ':'Quái húc')+' · −'+pct(cost)+' máu':'Đỡ thành công!'
    until=now+1700
   }
   if(charges||late||q.ms-savedAt>=5000){savedAt=q.ms;save()}
  }
  function hud(now){
   const done=answered(),left=untilRam(),warn=!done&&left<=warning
   const late=q.ms>=grace,s=Math.ceil((late?step-(q.ms-grace)%step:grace-q.ms)/1000)
   setText($('avHp'),'♥ '+pct(game.hp)+(p.items.includes(1)?' 🛡':''))
   if($('avLifeBar').value!==game.hp)$('avLifeBar').value=game.hp
   clock.classList.toggle('late',!done&&late)
   setText(clock,done?'✓ Đã trả lời':late?'−'+pct(loss)+' sau '+s+'s':Math.floor(s/60)+':'+String(s%60).padStart(2,'0'))
   guard.disabled=!warn||q.blocked||!game.hp
   setText(guard,warn&&q.blocked?'✓ Đã đỡ':'◈ Đỡ')
   setText(msg,done?'Em có thể đổi đáp án trước khi nộp.':
    warn?(q.blocked?'Khiên đã bật!':'Quái sắp húc! Bấm Đỡ ngay!'):
    now<until?notice:late?'Quá giờ · Mỗi 10 giây mất '+pct(loss)+' máu':
    'Quá 60 giây, mỗi 10 giây mất '+pct(loss)+' máu')
   msg.classList.toggle('urgent',warn&&!q.blocked)
   if(!game.hp&&retry.hidden){
    retry.hidden=false
    document.querySelector('.avBelow').inert=true
    document.querySelector('.avTop').inert=true
    retry.querySelector('button').focus()
   }
  }
  function paint(now){
   const w=canvas.clientWidth,height=canvas.clientHeight
   if(!w||!height)return
   const ratio=Math.min(devicePixelRatio||1,2)
   if(canvas.width!==Math.round(w*ratio)||canvas.height!==Math.round(height*ratio)){
    canvas.width=Math.round(w*ratio);canvas.height=Math.round(height*ratio)
   }
   const scale=Math.min(height/223,w/392),width=w/scale
   const ground=height/scale-Math.min(110,height/scale*.19)
   g.setTransform(scale*ratio,0,0,scale*ratio,0,0)
   const t=now/1000,x=width*.32,y=width*.72,age=now-impact
   const left=untilRam(),warn=!answered()&&left<=warning
   const rush=age<550?1-age/550:warn?Math.max(0,1-left/440):0
   const foe=y-(y-x-47)*rush
   a.land(width,k*144,t,ground)
   a.disk(x,ground,34,7,'#253d4944')
   a.pet(x-55,ground-58+Math.sin(t*4)*5,.95,t)
   a.hero(x-(age<250&&!blocked?10:0),ground,1.05,1,t,false,false,warn&&q.blocked||age<400&&blocked)
   a.disk(foe,ground,32,6,'#253d4944')
   a.monster(foe,ground,t,false,false,warn)
   if(age<450)for(let i=0;i<7;i++)a.star(x+40+age*.09*Math.cos(i*3),ground-40+age*.08*Math.sin(i*3),1-age/450,blocked?'#deffff':'#ff675c')
  }
  function sync(){
   const now=performance.now()
   update(now);hud(now)
   return game.hp>0&&!c.sending&&!c.submitted
  }
  checkClock=sync
  function loop(){
   if(!canvas.isConnected||control.signal.aborted)return
   const now=performance.now()
   if(!hidden&&now-painted>=32){
    update(now);hud(now);paint(now);painted=now
   }
   if(game.hp)frame=requestAnimationFrame(loop)
  }
  guard.onclick=()=>{
   if(!sync()||guard.disabled)return
   q.blocked=true;save();hud(last)
  }
  window.addEventListener('keydown',e=>{
   if(e.code==='KeyS'&&!e.repeat&&!e.ctrlKey&&!e.metaKey&&!e.altKey)guard.click()
  },opt)
  retry.querySelector('button').onclick=()=>{
   game.hp=maxHp;delete clocks[j];persist();draw()
  }
  function suspend(value){
   update(performance.now());hidden=value
   if(st===owner)save()
  }
  document.addEventListener('visibilitychange',()=>suspend(document.hidden),opt)
  window.addEventListener('pagehide',()=>suspend(true),opt)
  window.addEventListener('pageshow',()=>suspend(document.hidden),opt)
  stop=()=>{
   control.abort();cancelAnimationFrame(frame)
   if(st===owner&&!c.submitted&&clocks[j]===q){update(performance.now());save()}
  }
  loop()
 }
 // Each fork starts with stairs. Its upper path is optional and rejoins before combat.
 function course(k,ground){
  const stage=k%5,week=Games.week(k)
  const layouts=[
   'fence mob stairs pit wall mob spikes',
   'stairs pit fence mob wall spikes mob',
   'wall mob stairs fence pit mob spikes mob',
   'spikes mob fence stairs wall pit mob stairs pit fence mob',
   'stairs pit wall mob spikes mob stairs fence pit wall mob'
  ]
  const blocks=[],bridges=[],foes=[],coins=[],pitch=258
  const coin=(x,h)=>coins.push({x,y:ground-h,taken:false})
  const parts=layouts[stage].split(' ')
  const half={pit:38+stage*3+(week%3)*2,fence:31,stairs:90,wall:29,spikes:24}
  const rise={wall:64+(week%3)*7,fence:50,stairs:66,spikes:28,pit:0}
  for(const [i,type] of parts.entries()){
   const x=285+i*pitch
   if(type==='mob'){
    foes.push(x);coin(x-92,54);coin(x+88,54);continue
   }
   const b={type,x,l:x-half[type],r:x+half[type],h:rise[type]}
   blocks.push(b)
   if(type==='stairs'){
    // The gaps fit within a 155-unit running jump, including the uphill jump.
    const heights=[138,163+week%3*4,163]
    heights.forEach((h,j)=>{
     const left=x+[65,258,463][j],len=[127,135,128][j]
     bridges.push({l:left,r:left+len,h,last:j===2})
     for(let dx=24;dx<len;dx+=40)coin(left+dx,h+43)
    })
    // Bonus coins trace the jumping arcs between the upper platforms.
    coin(x+224,266);coin(x+429,285)
    coin(x-72,65);coin(x,109);coin(x+72,65)
   }else{
    coin(x-67,72);coin(x,parts[i-2]==='stairs'?118:128);coin(x+67,70)
   }
  }
  return {blocks,bridges,foes,coins,end:285+parts.length*pitch}
 }
 function stairHeight(b,x){
  return 22*(3-Math.min(2,Math.floor((Math.abs(x-b.x)+18)/36)))
 }
 function terrainArt(a,g,track,ground,cam,width,t,z,water){
  const edge='#322a49',light=['#93dd58','#ffd070','#59e2ce','#e3faff','#ff9954','#fff5d1','#bd9dff'][z]
  const shade=['#377c53','#be7032','#21879a','#708ec4','#b85147','#b189ca','#6651ac'][z]
  const visible=b=>b.r>=cam-48&&b.l<=cam+width+48
  for(const b of track.blocks){
   if(!visible(b))continue
   const {x,l,r,h,type}=b
   if(type==='spikes'){
    a.at(x,ground,()=>a.path('M-26 0L-17 -22L-9 -8L0 -29L10 -8L18 -21L26 0Z','#fe7962','#823954'))
   }else if(type==='pit'){
    const fill=g.createLinearGradient(0,ground-12,0,ground+78)
    fill.addColorStop(0,'#392947');fill.addColorStop(1,water?'#187ab7':'#140f29')
    a.box(l,ground-5,r-l,100,fill)
    for(const side of [l-7,r-5]){
     a.box(side,ground-3,12,95,'#412d48',3)
     for(let i=0;i<4;i++)a.box(side,ground+21*i,12,16,'#875465',2)
     a.box(side-4,ground-7,20,10,'#ffbd58',3,edge)
    }
    for(let i=0;i<4;i++){
     const y=ground+66+Math.sin(3*t+i)*4
     a.box(l+9+i*(r-l-18)/4,y,(r-l-18)/4,4,water?'#88f7ff':'#a179dc',2)
    }
    a.at(x,ground+25+Math.sin(t*4)*3,()=>a.path('M-12 -6L0 2L12 -6L12 0L0 9L-12 0Z','#ffc575'))
   }else if(type==='fence'){
    for(const y of [-32,-13])a.box(l-4,ground+y,r-l+8,10,'#b66b3b',3,edge)
    for(let i=-1;i<=1;i++)a.at(x+i*22,ground,()=>{
     a.path('M-8 0V-40L0 -50L8 -40V0Z','#ed9c51',edge)
     a.box(-5,-38,4,35,'#ffcc76',2)
     for(const y of [-27,-8])a.disk(1,y,2.5,2.5,'#5b4250')
    })
   }else if(type==='wall'){
    a.box(l,ground-h,r-l,h+3,edge,3)
    const row=(h-8)/4
    for(let i=0;i<4;i++){
     const y=ground-row*(i+1),split=i%2?[0,15,43,58]:[0,29,58]
     for(let j=1;j<split.length;j++){
      const left=l+split[j-1]+1,w=split[j]-split[j-1]-2
      a.box(left,y+1,w,row-2,i%2?'#917fb4':'#8274a2',2)
      a.box(left+2,y+2,w-4,3,'#c5b5d9',1)
     }
    }
    a.box(l-4,ground-h,r-l+8,10,light,4,edge)
    a.at(x,ground-h/2,()=>a.path('M-12 2L0 -10L12 2H5V12H-5V2Z','#ffde82',edge))
   }else if(type==='stairs'){
    for(let i=-2;i<=2;i++){
     const y=ground-stairHeight(b,x+i*36),left=x+i*36-18
     a.box(left,y,36,ground-y+3,shade,3,edge)
     a.box(left+4,y+7,6,ground-y-9,'#ffffff38',2)
     a.box(left,y,36,8,light,3,edge)
     a.disk(left+18,y+14,3,3,'#ffef9a')
    }
   }
  }
  for(const b of track.bridges){
   if(!visible(b))continue
   const w=b.r-b.l,y=ground-b.h
   a.box(b.l+7,y+5,w-14,21,shade,12,edge)
   for(let i=18;i<w-8;i+=23)a.disk(b.l+i,y+16,4,4,'#fff2a4',edge)
   a.box(b.l,y,w,13,light,6,edge)
   a.box(b.l+6,y+2,w-12,3,'#ffffffaa',2)
   for(const x of [b.l+7,b.r-7])a.star(x,y+5,.62,'white')
  }
 }
 function run(k,result){
  const p=profile(),key=pathKey(k),battle=!!result,boss=k%5===4,z=zone(k)
  const owner=st,stored=p.paths[key],saved=battle?result.game.duel:stored
  const modeText=()=>p.auto?'Tự chạy':'Tự điều khiển'
  const stage=k%5
  const guide=battle?'Chặn đòn khi thấy dấu ! rồi đánh trả. Phép sao đánh trúng từ xa.':[
   'Nhảy qua rào, leo bậc thang và tìm đường đến cổng xanh.',
   'Theo cầu gỗ hoặc nhảy lên dãy bệ để băng qua hố.',
   'Đánh bại ba quái vật để giải cứu bạn nhỏ trong lồng.',
   'Nhảy qua bẫy pha lê trong hang để tới cổng kiến thức.',
   'Mở cổng kiến thức để đối đầu với '+zones[z][1]+'.'
  ][stage]
  const buttons=[['left','←','Trái'],['right','→','Phải'],['jump','↑','Nhảy'],['guard','◈','Đỡ'],['attack','⚔','Đánh'],['spell','✦','Phép']]
  page(1,`<section class="avGame">
   <div class="avBar">${btn('‹ Bản đồ','Games.map('+Math.floor(k/5)+')')}<b>${Games.titleOf(k)}</b>
   <button id="avMode"></button><button id="avPause">Tạm dừng</button></div>
   <div class="avScene">
   <canvas id="avCanvas" aria-label="Cảnh phiêu lưu tại ${zones[z][0]}"></canvas>
   <div class="avStats"><b id="avHp"></b><b id="avGold"></b><b id="avEnemy"></b></div>
   <div id="avOverlay" hidden></div></div>
   <div class="avKeys">${buttons.map(([id,s,t])=>`<button type="button" data-key="${id}" aria-label="${t}"><b>${s}</b>${t}</button>`).join('')}</div>
   <div class="avGoal" id="avGoal" role="status"></div>
   <small>← → Di chuyển · Space Nhảy · A Đánh · S Đỡ · D Phép · P Tạm dừng</small>
   </section>`)
  const canvas=$('avCanvas'),overlay=$('avOverlay'),g=canvas.getContext('2d'),a=artist(g,z,p)
  const ground=316,track=battle?{end:660,blocks:[],bridges:[],coins:[]}:course(k,ground),end=track.end
  let width,cam=0,dead=false,finished=false,paused=false,frame,last=0,t=0,acc=0,notice='',until=0
  const taps=new Set()
  const control=new AbortController(),keys=new Set(),particles=[],drops=track.coins
  const listen=(el,name,fn)=>el.addEventListener(name,fn,{signal:control.signal})
  const player={x:72,y:ground,vy:0,grounded:true,fallBack:null,hp:battle?(result.game.hp??maxHp):maxHp,dir:1,shield:0,swing:0,cd:0,magic:battle?result.good:0,flash:0,walking:false}
  const enemy=(x,hp)=>({x,home:x,hp,max:hp,delay:.75,wind:0,hit:0,charge:0,retreat:0})
  const foes=battle?[enemy(486,(boss?13:5)+k%5+Math.floor(Games.week(k)/9))]:
    track.foes.map(x=>enemy(x,stage>=3?3:2))
  const {blocks,bridges}=track
  const solidAt=x=>blocks.find(b=>(b.type==='wall'||b.type==='fence')&&x>b.l-12&&x<b.r+12)
  const pitAt=x=>blocks.find(b=>b.type==='pit'&&x>b.l&&x<b.r)
  function floorAt(x){
   const stairs=blocks.find(b=>b.type==='stairs'&&x>=b.l&&x<=b.r)
   return ground-(stairs?stairHeight(stairs,x):solidAt(x)?.h||0)
  }
  function platformAt(h){
   return bridges.find(b=>h.x>=b.l-6&&h.x<=b.r+6&&h.y===ground-b.h)
  }
  function jumpHint(h){
   if(!h.grounded)return null
   const bridge=platformAt(h)
   if(bridge)return !bridge.last&&bridge.r-h.x<34?'Nhảy sang bệ tiếp theo!':''
   for(const b of blocks){
    if(b.type==='stairs'||h.x>=b.x||h.y<ground)continue
    if(b.x-h.x<82){
     return {wall:'Nhảy lên tường đá!',fence:'Nhảy qua hàng rào!',pit:'Nhảy qua hố!',spikes:'Nhảy qua gai!'}[b.type]
    }
   }
   return ''
  }
  function moveHero(h,move,dt){
   const wasGrounded=h.grounded,oldX=h.x,oldY=h.y
   let x=Math.max(33,Math.min(end,h.x+move*192*dt))
   const solid=solidAt(x)
   if(solid&&oldY>ground-solid.h+.01)x=oldX<solid.x?solid.l-12:solid.r+12
   h.x=x
   h.vy+=1350*dt;h.y+=h.vy*dt;h.grounded=false
   const gap=pitAt(x)
   if(gap&&h.y>ground){
    // Commit to the fall once below the lip. Recover on the side of entry.
    h.fallBack??=oldX<gap.x?gap.l-34:gap.r+34
    h.x=Math.max(gap.l+1,Math.min(gap.r-1,x))
    if(h.y>=ground+112){
     h.x=h.fallBack;h.y=ground;h.vy=0;h.grounded=true;h.fallBack=null
     release() // A held direction must not send the player straight back into the pit.
     hurt(10,'Rơi xuống hố')
    }
    return
   }
   let floor=gap?Infinity:floorAt(x)
   // A ledge catches the feet only on descent. Lower paths remain passable.
   for(const b of bridges){
    const top=ground-b.h
    if(x>=b.l-6&&x<=b.r+6&&oldY<=top&&h.vy>=0)floor=Math.min(floor,top)
   }
   if(h.vy>=0&&(h.y>=floor||wasGrounded&&Math.abs(oldY-floor)<=22)){
    h.y=floor;h.vy=0;h.grounded=true
   }
  }
  if(saved){
   Object.assign(player,saved.player)
   if(!saved.hpScale)player.hp=Math.min(maxHp,Math.round(maxHp*player.hp/(p.items.includes(1)?7:5)))
   if(!battle&&saved.course!==1){
    // Keep the same encounter, collected gold and partial progress on older maps.
    const oldEnd=1470+120*stage+35*(k%3)
    const anchors=[0,...foes.map((_,i)=>510+450*i+(k%3)*26),oldEnd]
    const dest=[0,...track.foes,end]
    const i=anchors.findIndex((x,i)=>i>0&&player.x<=x)
    const u=i>0?(player.x-anchors[i-1])/(anchors[i]-anchors[i-1]):1
    player.x=player.x>=oldEnd-21||i<1?end:dest[i-1]+u*(dest[i]-dest[i-1])
    saved.enemies.forEach((e,i)=>{if(foes[i])foes[i].hp=e.hp})
    const next=foes.find(e=>e.hp>0)
    if(next)player.x=Math.min(player.x,next.x-55)
    const gap=pitAt(player.x)
    if(gap)player.x=gap.l-34
    const spikes=blocks.find(b=>b.type==='spikes'&&Math.abs(b.x-player.x)<30)
    if(spikes)player.x=spikes.x-76
    player.y=floorAt(player.x)
    const taken=saved.coins.filter(Boolean).length
    drops.slice().sort((a,b)=>a.x-b.x).slice(0,taken).forEach(c=>c.taken=true)
   }else{
    saved.enemies.forEach((e,i)=>Object.assign(foes[i],e))
    drops.forEach((d,i)=>d.taken=!!saved.coins[i])
   }
  }
  const total=()=>battle?result.game.coins:drops.filter(c=>c.taken).length
  function checkpoint(){
   if(st!==owner||finished)return
   const x=player.fallBack??player.x
   const pose=player.fallBack!=null||dead?{x,y:floorAt(x),vy:0,grounded:true}:{x,y:player.y,vy:player.vy,grounded:player.grounded}
   const state={course:1,hpScale:100,player:{...pose,hp:dead?maxHp:player.hp,magic:dead&&battle?result.good:player.magic},enemies:foes.map(e=>({x:e.x,hp:e.hp})),coins:drops.map(d=>d.taken)}
   if(battle&&!result.game.cleared)result.game.duel=state
   else if(!pending(k))p.paths[key]=state
   save()
  }
  stop=()=>{control.abort();cancelAnimationFrame(frame);checkpoint()}
  const tell=(v,d=1.25)=>{notice=v;until=t+d}
  function resize(){
   const w=canvas.clientWidth
   width=Math.min(940,Math.max(490,w*1.15))
   if(innerHeight<520&&innerWidth>innerHeight)width=980
   canvas.width=Math.round(width*1.6);canvas.height=640
   g.setTransform(canvas.width/width,0,0,1.6,0,0)
  }
  function modal(title,body,action,next){
   paused=true;release();$('avGoal').textContent=''
   overlay.hidden=false
   overlay.innerHTML='<div><h3>'+title+'</h3><p>'+body+'</p><button class="primary" id="avGo">'+action+'</button></div>'
   $('avGo').onclick=next
  }
  function pause(){
   if(paused)return
   checkpoint()
   modal('Dừng chân nghỉ ngơi',battle?guide:'Nhảy từ đỉnh thang lên các bệ để nhặt thêm vàng, hoặc đi lối dưới. Rơi xuống hố mất '+pct(damage(p,10))+' máu và quay về mép hố.','Chơi tiếp',()=>{paused=false;overlay.hidden=true;last=0})
  }
  function release(){keys.clear();taps.clear();document.querySelectorAll('.avKeys button').forEach(b=>b.classList.remove('press'))}
  function mode(){
   $('avMode').textContent=modeText()+' ⇄'
   document.querySelector('.avGame').classList.toggle('autoWalk',p.auto)
  }
  $('avMode').onclick=()=>{p.auto=!p.auto;mode();save()}
  $('avPause').onclick=pause
  const commands={ArrowLeft:'left',ArrowRight:'right',ArrowUp:'jump',Space:'jump',KeyA:'attack',KeyS:'guard',KeyD:'spell'}
  function press(key){
   if(paused||finished)return
   keys.add(key)
   if(key==='attack'||key==='spell')taps.add(key)
   if(key==='jump'&&player.grounded){player.vy=-550;player.y-=2;player.grounded=false}
   if(key==='spell'&&!player.magic)tell(battle?'Đã hết phép. Dùng kiếm để đánh tiếp!':'Nộp bài đạt yêu cầu để nhận phép sao.')
  }
  listen(window,'keydown',e=>{
   if(e.code==='KeyP'&&!e.repeat)return pause()
   if(paused||!commands[e.code]||e.ctrlKey||e.metaKey||e.altKey)return
   e.preventDefault();if(!e.repeat)press(commands[e.code])
  })
  listen(window,'keyup',e=>keys.delete(commands[e.code]))
  for(const b of document.querySelectorAll('.avKeys button')){
   const key=b.dataset.key
   listen(b,'pointerdown',e=>{e.preventDefault();b.setPointerCapture(e.pointerId);b.classList.add('press');press(key)})
   for(const type of ['lostpointercapture','pointercancel','pointerup'])listen(b,type,()=>{b.classList.remove('press');keys.delete(key)})
   listen(b,'contextmenu',e=>e.preventDefault())
  }
  listen(window,'resize',()=>{resize();render()})
  listen(window,'blur',pause)
  listen(document,'visibilitychange',()=>{if(document.hidden)pause()})
  listen(window,'pagehide',checkpoint)
  function sparks(x,y,c,n=10){
   for(let j=0;j<n;j++)particles.push({x,y,vx:Math.cos(6.28*j/n)*116,vy:Math.sin(6.28*j/n)*127-56,c,life:.52})
  }
  function hurt(amount,source){
   if(player.flash>0&&amount===20)return
   const cost=damage(p,amount)
   player.hp=Math.max(0,player.hp-cost)
   $('avHp').style.setProperty('--hp',player.hp+'%')
   $('avHp').textContent='♥ '+pct(player.hp)
   tell((source||(amount===ramDamage?'Quái húc':'Chạm gai'))+' · −'+pct(cost)+' máu')
   player.flash=.45;sparks(player.x,player.y-42,'#ff8066')
   if(player.hp<=0){
    dead=true
    modal('Nghỉ một chút nhé!',battle?'Em đã mở cổng kiến thức. Thử đấu lại với đầy máu và phép.':'Em giữ được vàng đã nhặt. Hãy thử nhảy sớm hơn một chút.','Thử lại',()=>{
     if(battle){delete result.game.duel;result.game.hp=maxHp;save()}
     else{checkpoint()}
     finished=true;run(k,result)
    })
   }
  }
  function reward(){
   if(result.game.cleared||finished)return
   finished=true
   const amount=15+total()+result.good*3+(boss?30:0),xp=10+result.good*4+(boss?20:0)
   p.gold+=amount;p.xp+=xp
   Object.assign(result.game,{cleared:true,reward:amount,xp})
   delete result.game.duel;delete p.paths[key];save()
   const final=k+1===Games.limit()
   modal(final?'🏆 Giải cứu vương quốc!':boss?'Đã mở rương tuần '+Games.week(k)+'!':'Vượt ải thành công!',
    '+'+amount+' vàng · +'+xp+' XP · Cấp '+(1+Math.floor(p.xp/100)),
    final?'Xem bản đồ':boss?'Sang tầng tiếp theo':'Đến ải tiếp theo',()=>final?quest():Games.play(k+1))
  }
  function openGate(){
   checkpoint()
   modal('Cổng kiến thức','Nhặt được '+total()+' vàng. Đúng ít nhất '+Games.need(k)+'/5 câu để mở cổng. Mỗi câu có 60 giây, sau đó cứ 10 giây mất '+pct(damage(p,5))+' máu. Bấm Đỡ khi quái sắp húc!','Làm thử thách',()=>Games.quiz(k,$('avGo'),total(),player.hp))
  }
  function tick(dt){
   t+=dt
   const h=player
   h.cd-=dt;h.flash-=dt;h.swing-=dt
   const near=foes.filter(e=>e.hp>0).sort((a,b)=>Math.abs(a.x-h.x)-Math.abs(b.x-h.x))[0]
   const dx=near?near.x-h.x:Infinity,dist=Math.abs(dx)
   const hazard=jumpHint(h)
   const guard=keys.has('guard')
   let move=+keys.has('right')-+keys.has('left')
   if(!move&&p.auto)move=dist<77||hazard?0:dx<0?-1:1
   if(guard||h.fallBack!=null)move=0
   h.walking=!!move
   if(move)h.dir=move
   if(dist<102)h.dir=dx>=0?1:-1
   moveHero(h,move,dt)
   if(dead)return
   if(h.y>ground-22)for(const b of blocks)if(b.type==='spikes'&&Math.abs(b.x-h.x)<24){
    h.x=b.x+(move<0?76:-76);release();hurt(20);if(dead)return
   }
   for(const c of drops)if(!c.taken&&Math.hypot(h.x-c.x,h.y-46-c.y)<42){c.taken=true;sparks(c.x,c.y,'#ffea67',6)}
   if(h.cd<=0&&!guard){
    const spell=(taps.has('spell')||keys.has('spell'))&&h.magic&&near
    if(spell||keys.has('attack')||taps.has('attack')){
     h.cd=spell ? .62 : .4;h.swing=.23
     if(spell){h.magic--;keys.delete('spell');for(let i=0;i<15;i++)sparks(h.x+dx*i/15,h.y-52,'#98ffff',2)}
     if(near&&(spell||dist<105&&h.y>ground-(boss?120:85))){
      near.hp=Math.max(0,near.hp-(spell?3:1+Number(p.items.includes(0))))
      near.hit=.16;sparks(near.x,ground-48,spell?'#63ffff':'#fff388')
      if(!near.hp)tell(battle?'Tới rương để nhận thưởng!':stage===2&&foes.every(e=>!e.hp)?'Em đã giải cứu bạn nhỏ!':'Đường đã mở!')
     }
    }
   }
   if(h.cd<=0||h.swing>=.23)taps.clear()
   for(const e of foes){
    if(!e.hp)continue
    e.delay-=dt;e.hit-=dt
    const diff=h.x-e.x,d=Math.abs(diff)
    if(e.charge>0){
     const step=Math.min(e.charge,dt*410,Math.max(0,d-42),battle?Infinity:Math.max(0,e.x-e.home+63))
     e.x-=step;e.charge-=step
     const contact=e.x-h.x<=42.01
     if(contact||e.charge<=0||step===0){
      // Resolve the impact once, then recoil before starting the next wind-up.
      e.charge=0;e.retreat=36;e.delay=1.35
      if(contact&&h.y>ground-65){
       if(guard){tell('Đỡ đòn thành công!',.7);sparks(h.x,h.y-30,'#cbffff')}
       else hurt(ramDamage)
      }
      if(dead)return
     }
    }else if(e.retreat>0){
     const step=Math.min(e.retreat,dt*132)
     e.x=Math.min(end-50,e.x+step);e.retreat-=step
    }else if(e.wind>0){
     e.wind-=dt
     if(e.wind<=0)e.charge=104
    }else if(d<130&&e.delay<=0)e.wind=battle ? .8 : 1
    else if(d>65&&(battle||d<188))e.x+=Math.sign(diff)*dt*(boss?85:62)
    // Patrol within the clear strip, away from pits and the take-off side of walls.
    if(!battle)e.x=Math.max(e.home-63,Math.min(e.home+62,e.x))
    if(h.x>e.x-42)h.x=e.x-42
   }
   for(let i=particles.length-1;i>=0;i--){
    const r=particles[i];r.life-=dt;r.vy+=330*dt;r.x+=r.vx*dt;r.y+=r.vy*dt
    if(r.life<=0)particles.splice(i,1)
   }
   if(h.x>=end-21&&h.y===ground&&!foes.some(e=>e.hp))return battle?reward():openGate()
   const stairs=blocks.find(b=>b.type==='stairs'&&Math.abs(b.x-h.x)<138)
   const hint=stairs&&h.grounded&&!platformAt(h)?'Nhảy từ đỉnh thang để lên đường trên.':platformAt(h)?'Theo hàng vàng trên cao!':guide
   const msg=t<until?notice:hazard?hazard+' Bấm ↑ hoặc phím cách.':near?.wind>0?'Quái sắp húc! Giữ Đỡ hoặc nhảy.':dist<110?'Giữ Đánh để vung kiếm.':!near&&battle?'Đi đến rương vàng!':hint
   const txt=(id,v)=>{if($(id).textContent!==v)$(id).textContent=v}
   txt('avGoal',msg);txt('avHp','♥ '+pct(h.hp));txt('avGold',battle?'✦ '+h.magic:'🪙 '+total())
   $('avHp').style.setProperty('--hp',h.hp+'%')
   txt('avEnemy',battle?(boss?zones[z][1]:'Quái giữ rương'):'Cổng · '+Math.round(h.x/end*100)+'%')
  }
  function render(){
   const h=player
   cam=Math.max(0,Math.min(end+75-width,h.x-width*.31))
   const lift=Math.max(0,ground-h.y-149)
   a.land(width,cam,t,ground+lift)
   g.save();g.translate(-cam,lift)
   if(!battle&&stage===1){
    a.box(0,ground+13,end+80,90,'#52c4ec')
    for(let j=0;j<end+100;j+=35){
     a.box(j,ground-3,34,20,'#da8c48',4,'#753d30')
     a.disk(j+17,ground+6,2,2,'#773929')
     a.box(j,ground+41+6*Math.sin(t*3+j),22,4,'#adfaff',2)
     if(j%175===0){
      a.box(j,ground-32,14,122,'#97552e',4,'#653522')
      a.at(j+5,ground-21,()=>a.path('M0 0 Q80 28 175 0',null,'#ffd79b',5))
     }
    }
   }
   if(!battle&&stage===2){
    const locked=foes.some(e=>e.hp)
    a.pet(end-97,ground-(locked?29:89)+6*Math.sin(t*5),1,t)
    if(locked){
     a.box(end-128,ground-68,62,67,'#ffffff10',10,'#2c375b')
     for(let j=0;j<4;j++)a.box(end-121+j*15,ground-68,4,67,'#2c375b')
     a.box(end-111,ground-75,28,16,'#ffcf48',4,'#734639')
    }
   }
   if(!battle&&stage===3){
    a.box(0,0,end+80,ground,'#20144575')
    for(let j=0;j<end+80;j+=70){
     a.at(j,0,()=>a.path('M0 0L31 123L70 0Z','#392855'),1,.85+.4*Math.cos(j))
     a.star(j,170+40*Math.cos(j),.7+.3*Math.cos(j+t),'#c9f9ff')
    }
   }
   if(battle)a.chest(end,ground,!foes[0].hp)
   else a.portal(end,ground,t)
   if(!battle)terrainArt(a,g,track,ground,cam,width,t,z,stage===1)
   for(const c of drops)if(!c.taken&&c.x>=cam-15&&c.x<=cam+width+15)a.coin(c.x,c.y+4*Math.sin(c.x+t*4),t)
   for(const e of foes)if(e.hp){
    a.disk(e.x,ground,32,6,'#253d4944')
    if(e.charge>0)for(let j=0;j<3;j++)a.box(e.x+22,ground-14-j*11,29+j*8,3,'#fff8ce',2)
    a.monster(e.x+(e.wind>0?12*Math.sin(e.wind*3):0),ground,t,boss&&battle,e.hit>0,e.wind>0)
    const y=ground-(battle&&boss?156:98)
    a.box(e.x-32,y,64,10,'#402642',4);a.box(e.x-30,y+2,60*e.hp/e.max,6,'#ff7c72',3)
   }
   const under=bridges.find(b=>h.x>=b.l&&h.x<=b.r&&h.y<=ground-b.h)
   if(!pitAt(h.x))a.disk(h.x,under?ground-under.h:floorAt(h.x),27,6,'#253d4944')
   a.pet(h.x-39,h.y-61+Math.sin(t*4)*5,.85+Math.min(.27,p.xp/950),t)
   if(h.flash>0)g.globalAlpha=.76+.23*Math.sin(t*25)
   a.hero(h.x,h.y,1,h.dir,t,h.walking&&h.grounded,h.swing>0,keys.has('guard'))
   g.globalAlpha=1
   if(h.swing>0)a.at(h.x,h.y,()=>a.path('M44 -87 Q122 -28 53 -6 Q94 -38 44 -87','#fff8c9'),h.dir,1)
   for(const r of particles)a.star(r.x,r.y,r.life*1.4,r.c)
   g.restore()
  }
  function loop(ms){
   if(!canvas.isConnected||control.signal.aborted)return
   if(!paused){
    const prior=t
    acc+=last?Math.min(.09,(ms-last)/1000):0
    while(acc>=1/60&&!paused){tick(1/60);acc-=1/60}
    if(!paused&&Math.floor(prior/6)!==Math.floor(t/6))checkpoint()
    render()
   }
   last=ms;frame=requestAnimationFrame(loop)
  }
  resize();mode();tick(0);render();frame=requestAnimationFrame(loop)
 }
 return {enter,mode,label,hub,fight,camp,change,dispose,challenge,canAct}
})()
