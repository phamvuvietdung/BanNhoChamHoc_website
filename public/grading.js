const Grade=(()=>{
 let host=location.hostname.endsWith('.chatgpt.site')?'':location.origin,code='',busy=false
 const button='<button onclick="Grade.open()" type="button">Cài đặt AI · Gemini</button>'
 const has=a=>a!=null&&!['','?'].includes(String(a).trim())
 function open(){return Gemini.open()}
 function workerOpen(){if(!Access.adult())return Access.login();
 let d=document.createElement('dialog')
 d.style='width:min(530px,94vw);border:none;border-radius:20px;color:#193850;padding:22px'
 d.innerHTML=`<div class="stack"><div class="line"><h2>Workers AI · Tạo đề và chấm bài</h2><button id="gclose">Đóng</button></div>
 <b>Có đáp án → chấm trực tiếp trên máy</b><p>Chỉ gửi câu thiếu đáp án khi đã có bài làm. AI nhận câu hỏi, các lựa chọn và câu trả lời qua Cloudflare Workers AI. Không nhập thông tin cá nhân. Giáo viên cần kiểm tra điểm AI.</p>
 <label>Địa chỉ Worker của giáo viên<input id="ghost" value="${esc(host)}" placeholder="https://ten-ung-dung.ten-ban.workers.dev"></label>
 <label>Mã chấm bài<input id="gcode" type="password" autocomplete="off" placeholder="GRADING_CODE"></label>
 <small>Chỉ bật trên máy giáo viên. Mã dùng trong phiên này. Có thể phát sinh chi phí trên Cloudflare. Khi chưa bật, câu thiếu đáp án sẽ chờ chấm.</small>
 <p id="gstatus" role="status">${code?'Đang bật':'Chưa bật'}</p><button id="gon" class="primary">Bật tự chấm khi nộp bài</button><button id="goff">Tắt và quên mã</button></div>`
 document.body.append(d);d.showModal();d.onclose=()=>d.remove();$('gclose').onclick=()=>d.close()
 $('goff').onclick=()=>{code='';d.close()}
 $('gon').onclick=()=>{
 let url;try{url=new URL($('ghost').value.trim())}catch{}
 if(!url||url.protocol!=='https:'||url.username||url.password||!(url.hostname.endsWith('.workers.dev')||url.origin===location.origin&&!location.hostname.endsWith('.chatgpt.site')))return $('gstatus').textContent='Nhập đúng địa chỉ Worker HTTPS.'
 let token=$('gcode').value.trim()
 if(!/^[A-Za-z0-9_-]{16,100}$/.test(token))return $('gstatus').textContent='Mã gồm 16–100 chữ không dấu, số, gạch ngang hoặc gạch dưới.'
 Gemini.stop();host=url.origin;code=token;d.close();alert('Đã bật tự chấm cho phiên này. Nếu đã nộp, chọn Chấm câu đang chờ trong kết quả.')
 }
 }
 function score(x){
 let keys=byId(x.id)
 if(!x.verdict&&!Access.adult())return; x.wait=[];x.bad=[];x.good=0;x.points=0
 for(let j of x.order){
 let a=keys[j][1],v=x.ans[j],g=x.ai?.[j]
 if(!Access.isHash(a)&&has(a))(x.verdict??={})[j]=norm(v)===norm(a);let p=!norm(v)?0:has(a)?(x.verdict?.[j]?10:0):g?.score
 if(!Number.isFinite(p)||p<0||p>10){x.wait.push(j);continue}
 x.points+=p;if(p===10)x.good++;else x.bad.push(j)
 }
 }
 const pending=x=>x.wait?.length||0
 const mark=x=>pending(x)?'Chờ chấm '+pending(x)+' câu':((x.points??10*x.good)/x.total).toFixed(1)+'/10'
 function show(n,automatic){if(!Access.adult())return;
 let x=st.log[n],box=$('grading'),qs=byId(x.id)
 if(!box)return
 let ai=(x.order||[]).filter(j=>!has(qs[j][1])&&x.ai?.[j])
 box.innerHTML=(ai.length?'<div class="panel stack"><h3>Nhận xét AI · Giáo viên cần xem lại</h3>'+ai.map(j=>'<p><b>'+esc(qs[j][4])+' · '+Number(x.ai[j].score)+'/10</b><br>'+esc(x.ai[j].feedback)+'</p>').join('')+'</div>':'')+(pending(x)?'<div class="panel stack"><b>Chưa tính điểm cuối bài</b>'+x.wait.map(j=>'<p>'+esc(qs[j][4]||'Câu có hình '+qs[j][0])+'<br>Trả lời · '+esc(x.ans[j])+'</p>').join('')+'<small>AI chỉ xử lý câu có đủ văn bản. Với hình ảnh hoặc câu thiếu dữ kiện, giáo viên bổ sung đáp án rồi mở lại bài.</small><p id="gmsg" role="status"></p>'+button+btn('Chấm câu đang chờ','Grade.run('+n+')','primary')+btn('Bổ sung đáp án','edit('+idarg(get(x.id))+')')+'</div>':'')
 if(automatic&&pending(x)&&(Gemini.ready()||code))run(n)
 }
 async function run(n){if(!Access.adult())return Access.login();
 const google=Gemini.ready()
 if(!google&&!code)return open()
 let x=st.log[n],msg=$('gmsg')
 if(busy){msg.textContent='Đang chấm một bài khác.';return}
 busy=true
 let issue=''
 try{
 score(x)
 let qs=byId(x.id),jobs=x.wait.filter(j=>qs[j][4]&&!qs[j][3]&&!qs[j][5])
 for(let j of jobs){
 if(!Access.adult()||!st.log.includes(x)||!(google?Gemini.ready():code))break
 let q=byId(x.id)[j];if(has(q[1]))continue
 msg.textContent='AI đang chấm · còn '+pending(x)+' câu'
 let g
 if(google)g=await Gemini.grade(q[4],q[2],x.ans[j])
 else{
 let r=await fetch(host+'/api/grade',{method:'POST',headers:{'Content-Type':'application/json','Authorization':'Bearer '+code},body:JSON.stringify({question:q[4],options:q[2],answer:x.ans[j]}),credentials:'omit',redirect:'error',signal:AbortSignal.timeout(60000)})
 if(!r.ok){issue=({401:'Sai mã chấm bài.',413:'Câu quá dài.',503:'Worker chưa có mã GRADING_CODE.',429:'Đã vượt hạn mức.'})[r.status]||'Chưa có kết quả từ AI.';break}
 g=await r.json()
 }
 if(!Access.adult()||!st.log.includes(x))break
 if(g.review===true){issue='Có câu AI chưa đủ dữ kiện để chấm.';continue}
 if(!Number.isFinite(g.score)||g.score<0||g.score>10||typeof g.feedback!=='string'||!g.feedback.trim()||(q[2].length&&![0,10].includes(g.score)))throw Error()
 if(has(byId(x.id)[j][1]))continue
 ;(x.ai??={})[j]={score:g.score,feedback:g.feedback.slice(0,800)}
 score(x);save()
 }
 }catch(e){issue=google?Gemini.describe(e):'Không kết nối được hoặc phản hồi không hợp lệ. Kiểm tra Worker và thử lại.'}
 finally{busy=false;if(st.log.includes(x)){score(x);save()}if(msg.isConnected&&st.log.includes(x)){review(st.log.indexOf(x));if($('gmsg'))$('gmsg').textContent=issue||'Cần giáo viên bổ sung đáp án.'}}
 }
 async function study(path,data){
  if(!Access.adult()||!code||!['extract','study'].includes(path))throw Error('Cần bật Workers AI trong phiên người lớn.')
  const pdf=path==='extract'
  const r=await fetch(host+'/api/'+path,{method:'POST',headers:{'Content-Type':pdf?'application/pdf':'application/json',Authorization:'Bearer '+code},body:pdf?data:JSON.stringify(data),credentials:'omit',redirect:'error',signal:AbortSignal.timeout(90000)})
  if(!r.ok)throw Error(({401:'Sai mã chấm bài.',503:'Worker chưa đặt GRADING_CODE.',422:'Không đọc được PDF. Hãy dán đoạn văn bản.',429:'Đã đạt giới hạn. Vui lòng thử lại sau.',413:'Tài liệu quá dài. Hãy chọn đoạn ngắn hơn.'})[r.status]||'AI chưa tạo được bộ câu hợp lệ. Hãy thử lại hoặc chọn luyện theo SGK.')
  return r.json()
 }
 return {study,open,workerOpen,workerOn:()=>!!code,stopWorker(){code=''},button,has,score,pending,mark,show,run,forget(){code=''}}
})()
