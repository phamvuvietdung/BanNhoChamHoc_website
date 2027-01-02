const Games=(()=>{
 // Tiết bắt đầu của từng bài. Tuần học có 5 tiết, bài kéo dài được ôn ở cả hai tuần.
 const starts={
  3:[1,3,5,7,9,11,13,15,18,20,22,24,27,29,31,33,35,36,37,40,42,43,46,48,50,52,55,57,59,61,63,64,65,66,68,70,72,74,78,80,82,85,87,89,91,94,96,98,99,102,105,107,110,113,115,117,120,123,126,130,132,133,136,138,140,141,143,145,147,150,153,156,158,161,162,164,166,168,171,173,174],
  5:[91,93,95,97,99,101,103,105,106,108,109,111,113,115,117,120,122,124,126,127,130,131,133,136,138,141,143,146,147,149,150,152,153,156,160,162,166,168,170,172]
 }
 const rivals=['🐥 Gà con','🦊 Cáo già'],gates=['Khởi động','Qua cầu','Giải cứu','Hang pha lê','Đấu Boss']
 const first=()=>st.grade===5?19:1,limit=()=>(36-first())*5
 const need=k=>[3,3,4,4,5][k%5],hard=k=>[0,1,2,3,5][k%5]
 const week=k=>first()+Math.floor(k/5)
 const lessons=k=>{
  const a=starts[st.grade],end=week(k)*5
  return School.contents().flatMap(t=>t.lessons).filter((l,i)=>a[i]<=end&&(a[i+1]||176)>end-4)
 }
 const titleOf=k=>'Tuần '+week(k)+' · Ải '+(k%5+1)+' · '+gates[k%5]
 const passed=x=>x.mode===4&&!x.retry&&!Grade.pending(x)&&x.total===5&&x.good>=need(x.game.k)
 function progress(){
  // Completion belongs to the saved run, including runs from before combat was added.
  const wins=new Set(mine().filter(x=>x.mode===4&&x.game?.grade===st.grade&&(x.game.adventure?x.game.cleared:passed(x))).map(x=>x.game.k))
  let k=0
  while(k<limit()&&wins.has(k))k++
  return k
 }
 function duelButtons(call){
  return '<div class="arena"><b>⚔️ Thi đấu với máy</b><small>Ai được nhiều điểm hơn sau khi nộp bài sẽ thắng.</small><div>'+rivals.map((r,i)=>btn(r+' · '+(i?'Khó':'Dễ'),call(i))).join('')+'</div></div>'
 }
 function rival(i){return {rival:i,started:Date.now()}}
 function plan(game,total){
  // Simulate the opponent once per match so resuming never redraws its answers.
  const difficult=game.rival===1
  game.rounds=Array.from({length:total},()=>Math.random()<(difficult?0.81:0.48))
  game.seconds=difficult?12:22
 }
 function target(x){return x.game.rounds.filter(Boolean).length}
 function race(){
  const match=cur
  function refresh(){
   const bar=$('rivalBar')
   if(!bar||cur!==match)return
   const n=Math.min(match.order.length,Math.floor((Date.now()-match.game.started)/1000/match.game.seconds))
   bar.value=n
   $('rivalCount').textContent=n+'/'+match.order.length
  }
  refresh()
  timer=setInterval(refresh,1000)
 }
 function board(c){
  if(c.mode!==3)return ''
  return '<div class="arena"><div class="line"><b>'+rivals[c.game.rival]+'</b><span id="rivalCount"></span></div><progress id="rivalBar" max="'+c.order.length+'" value="0"></progress><small>Máy tự hoàn thành lượt còn lại khi em nộp bài. Chỉ tính điểm, không tính tốc độ.</small></div>'
 }
 function badge(c){
  if(c.mode===3)return '⚔️ Đấu với '+rivals[c.game.rival]
  if(c.mode===4)return '🗝️ '+titleOf(c.game.k)+' · Cần đúng '+need(c.game.k)+'/5'
  return ''
 }
 function report(x){
  if(x.mode===3){
   const pts=target(x)*10,score=x.points??10*x.good
   return '<div class="arena"><b>'+rivals[x.game.rival]+' · '+(pts/x.total).toFixed(1)+'/10</b><span>'+(Grade.pending(x)?'Chờ chấm đủ câu để phân thắng bại':score===pts?'🤝 Hòa điểm':score>pts?'🏆 Em đã thắng!':'Cố lên, em có thể đấu lại!')+'</span></div>'
  }
  if(x.mode!==4)return ''
  const k=x.game.k,won=passed(x)
  if(x.game.adventure&&x.game.grade===st.grade&&won&&!x.game.cleared)return '<div class="arena"><b>✨ Đã mở cổng kiến thức!</b><span>Em có '+x.good+' lượt Phép sao. Bấm Phép hoặc phím D để đánh từ xa, mỗi lượt gây 3 sát thương.</span>'+btn('Vào trận','Adventure.fight('+st.log.indexOf(x)+')','primary')+btn('Xem bản đồ','quest()')+'</div>'
  return '<div class="arena"><b>'+(won?(k%5===4?'🎁 Mở được rương tuần '+week(k)+'!':'⭐ Vượt ải thành công!'):'Cần đúng '+need(k)+'/5 câu để qua ải.')+'</b>'+
   (st.grade===x.game.grade?(won&&k+1===limit()?'<b>🏆 Hoàn thành toàn bộ bản đồ!</b>':btn(won?'Đến ải tiếp theo':'Thử lại với đề mới','Games.play('+(won?k+1:k)+',this)','primary'))+btn('Xem bản đồ','quest()'):'')+'</div>'
 }
 function landscape(floor){
  return `<svg class="island" style="filter:hue-rotate(${[0,21,-28,46,-54][floor%5]}deg)" viewBox="0 0 600 290" preserveAspectRatio="none" aria-hidden="true">
  <defs>
   <pattern id="waves" width="85" height="42" patternUnits="userSpaceOnUse"><path d="M8 22q6 6 12 0t12 0" fill="none" stroke="#bff9ff" stroke-width="3"/></pattern>
   <g id="pine"><path d="M0 0v-19" stroke="#9f6431" stroke-width="7"/><path d="M0 -62L-20 -25H-12L-26 -9H26L12 -25H20Z" fill="#177852"/><path d="M0 -62L-20 -25H-12L-26 -9H0Z" fill="#32a369"/></g>
   <path id="land" d="M23 220Q-8 166 60 141Q93 130 97 81Q117 17 203 48Q245 61 285 37Q355 2 407 45Q437 72 490 44Q550 20 577 86Q609 159 551 185Q523 196 531 218Q542 277 450 251Q401 237 330 266Q279 285 207 248Q172 230 129 248Q51 272 23 220Z"/>
  </defs>
  <rect width="600" height="290" fill="#74d9ea"/><rect width="600" height="290" fill="url(#waves)"/>
  <use href="#land" y="8" fill="#cf9342" stroke="#37b7ca" stroke-width="10"/><use href="#land" fill="#a2da69" stroke="#ffe191" stroke-width="14"/>
  <path d="M218 42Q324 80 275 146T309 271" fill="none" stroke="#64cde2" stroke-width="19"/>
  <path d="M60 199C143 194 100 81 182 98S214 217 302 198S326 99 420 134S480 76 537 87" fill="none" stroke="#ffecac" stroke-width="23"/>
  <path d="M60 199C143 194 100 81 182 98S214 217 302 198S326 99 420 134S480 76 537 87" fill="none" stroke="#bc803a" stroke-width="4" stroke-dasharray="4 9"/>
  <use href="#pine" x="350" y="104"/><use href="#pine" x="385" y="92"/><use href="#pine" x="165" y="218"/><use href="#pine" x="197" y="234"/><use href="#pine" x="485" y="214"/>
  </svg>`
 }
 function records(base){
  const best=new Map()
  for(const x of mine()){
   if(x.mode!==4||x.retry||x.game?.grade!==st.grade||Grade.pending(x)||x.total!==5)continue
   const k=x.game.k
   if(k<base||k>=base+5)continue
   if(!best.has(k)||x.good>best.get(k).good)best.set(k,x)
  }
  if(!best.size)return ''
  const rows=[...best].sort(([a],[b])=>a-b).map(([k,x])=>
   btn('Ải '+(k%5+1)+' · '+x.good+'/5','review('+st.log.indexOf(x)+')')).join('')
  return '<section class="avRecords"><b>Kết quả tốt nhất tuần '+week(base)+'</b><div>'+rows+'</div><small>Chọn một ải để xem bài. Mọi lượt đã nộp đều có trong mục Kết quả.</small></section>'
 }
 function map(index){
  if(!starts[st.grade])return quickQuest()
  const done=progress(),floor=index??Math.min(Math.floor(done/5),limit()/5-1),base=floor*5
  const items=lessons(base)
  const tiles=Array.from({length:limit()/5},(_,i)=>`<button class="${i===floor?'here':''}" aria-pressed="${i===floor}" onclick="Games.map(${i})">Tầng ${i+1} · Tuần ${first()+i} ${done>=5*i+5?'⭐':done<5*i?'🔒': '🚩'}</button>`).join('')
  const nodes=[[10,68],[30,34],[50,68],[70,46],[89,30]].map(([x,y],j)=>{
   const k=base+j
   return `<button class="node ${k===done?'current':''}" style="left:${x}%;top:${y}%" aria-label="Ải ${j+1} ${gates[j]}" ${k>done?'disabled':''} onclick="Games.play(${k},this)">${k<done?'⭐':k>done?'🔒':j===4?'🎁':j+1}<span>Ải ${j+1}</span></button>`
  }).join('')
  const k=Math.min(done,base+4),draft=st.draft[person()]
  page(1,`<div class="narrow">
   <div class="line wrap"><h2>🏝️ Truy tìm kho báu</h2>${btn('Chơi nhanh các môn','quickQuest()')}</div>
   <section class="panel stack"><div class="line wrap"><b>Toán ${st.grade} · ${done}/${limit()} ải</b><span>🎁 ${Math.floor(done/5)} rương</span></div>
   <div class="floors">${tiles}</div>
   <h3>Tầng ${floor+1} · Tuần ${week(base)}</h3>
   ${Adventure.hub(base)}
   <div class="trail">${landscape(floor)}${nodes}</div>
   ${draft?.mode===4?btn('Tiếp tục · '+badge(draft),'resume()','primary'):''}
   ${base>done?btn('🔒 Quay về ải đang chơi','quest()'):done>base+4?'<b>🏆 Đã mở rương! Em có thể chọn lại từng ải.</b>':btn(Adventure.label(k)+' · '+gates[k%5]+' · Cần đúng '+need(k)+'/5','Games.play('+k+',this)','primary')}
   <small>Vượt chướng ngại vật → làm 5 câu Toán → đấu quái giữ rương. Mỗi câu có 60 giây. Quá giờ, cứ 10 giây mất 5% máu. Bấm Đỡ khi quái sắp húc để tránh mất 2% máu. Áo giáp giảm một nửa mọi sát thương. Thắng Boss ở ải 5 để mở tầng tiếp theo.</small>
   ${records(base)}
   <details open><summary><b>Bài học tuần này</b></summary>${items.map(l=>'<p>'+esc(l.title)+'</p>').join('')}</details>
   <details><summary>Toàn bộ bản đồ theo tuần</summary><div class="allFloors">${tiles}</div></details>
   <div role="status" id="questMsg"></div></section></div>`)
  const active=document.querySelector('.floors .here')
  if(active)active.parentNode.scrollLeft=active.offsetLeft-active.parentNode.clientWidth/2+active.offsetWidth/2
 }
 function play(k,button){
  if(!starts[st.grade]||!Number.isInteger(k)||k<0||k>=limit()||k>progress())return map()
  Adventure.enter(k)
 }
 async function quiz(k,button,coins,hp){
  if(!starts[st.grade]||!Number.isInteger(k)||k<0||k>=limit()||k>progress())return map()
  if(st.draft[person()]&&!confirm('Thay bài đang làm dở bằng lượt mới?'))return
  const owner=st,grade=st.grade
  button.disabled=true
  try{
   const ids=lessons(k).map(l=>l.id),rows=School.local(ids,5-hard(k),false)
   for(let i=0;i<30&&rows.length<5;i++)for(const q of School.local(ids,5-rows.length,true)){
    if(!rows.some(r=>q.question===r.question))rows.push(q)
   }
   if(rows.length!==5)throw Error()
   if(owner===st&&grade===st.grade&&button.isConnected)await School.storeSet(shuffle(rows),'Toán',titleOf(k),{quest:true},owner,{k,grade,adventure:true,coins,hp})
  }catch{alert('Chưa tạo được ải. Em thử lại nhé.')}
  finally{button.disabled=false}
 }
 return {map,play,quiz,limit,need,passed,week,titleOf,progress,rival,plan,race,board,duelButtons,badge,report,lessons}
})()
