// jsQR 1.4.0 (Apache-2.0), bundled locally. Camera frames never leave this page.
function attachScanner(dialog,form){
 const scan=form.querySelector('[data-scan]'),pick=form.querySelector('[data-pick]'),file=form.querySelector('[data-file]'),video=form.querySelector('video'),notice=form.querySelector('[role=alert]')
 const canvas=document.createElement('canvas'),ctx=canvas.getContext('2d',{willReadFrequently:true})
 let stream,timer,epoch=0
 function stop(){
  epoch++;clearTimeout(timer)
  stream?.getTracks().forEach(t=>t.stop());stream=null
  video.srcObject=null;video.hidden=true;canvas.width=0
  scan.textContent='Quét mã QR'
 }
 function read(source,w,h){
  if(!w||!h)return false
  const scale=Math.min(1,(source===video?720:1600)/Math.max(w,h))
  canvas.width=Math.max(1,Math.floor(w*scale));canvas.height=Math.max(1,Math.floor(h*scale))
  ctx.drawImage(source,0,0,canvas.width,canvas.height)
  const img=ctx.getImageData(0,0,canvas.width,canvas.height)
  const code=jsQR(img.data,img.width,img.height,{inversionAttempts:'dontInvert'})?.data?.trim()
  if(!code)return false
  stop()
  if(!/^[A-Za-z0-9_-]{22}$/.test(code)){notice.textContent='Hãy dùng ảnh QR mở khóa của Bạn nhỏ chăm học.';return true}
  form.elements.secret.value=code;notice.textContent='Đang kiểm tra mã…';form.requestSubmit()
  return true
 }
 scan.onclick=async()=>{
  if(!video.hidden){stop();notice.textContent='';return}
  stop();const seq=epoch;notice.textContent='Cho phép camera và đưa mã QR vào khung.'
  video.hidden=false;scan.textContent='Dừng quét'
  try{
   const media=await navigator.mediaDevices.getUserMedia({video:{facingMode:{ideal:'environment'}},audio:false})
   if(seq!==epoch||!dialog.open){media.getTracks().forEach(t=>t.stop());return}
   stream=media;video.srcObject=stream;await video.play()
   function poll(){
    if(seq!==epoch)return
    if(!dialog.open||document.hidden)return stop()
    try{if(video.readyState>=2&&read(video,video.videoWidth,video.videoHeight))return}
    catch{stop();notice.textContent='Không đọc được camera. Hãy chọn ảnh QR hoặc nhập mã.';return}
    timer=setTimeout(poll,240)
   }
   poll()
  }catch{if(seq===epoch){stop();notice.textContent='Không mở được camera. Hãy cho phép camera, chọn ảnh QR hoặc nhập mã.'}}
 }
 pick.onclick=()=>{stop();file.click()}
 file.onchange=async()=>{
  const f=file.files[0];file.value='';if(!f)return
  stop();const seq=epoch
  if(f.size>12000000){notice.textContent='Chọn ảnh QR dưới 12 MB.';return}
  const url=URL.createObjectURL(f),img=new Image()
  try{
   img.src=url;await img.decode()
   if(seq!==epoch||!dialog.open)return
   if(!read(img,img.width,img.height))notice.textContent='Không tìm thấy QR. Chọn ảnh rõ toàn bộ mã.'
  }catch{notice.textContent='Không đọc được ảnh QR. Hãy chọn ảnh PNG hoặc nhập mã.'}
  finally{URL.revokeObjectURL(url);canvas.width=0}
 }
 const hide=()=>{if(document.hidden&&!video.hidden)stop()}
 document.addEventListener('visibilitychange',hide)
 const cleanup=()=>{stop();document.removeEventListener('visibilitychange',hide);observer.disconnect()}
 const observer=new MutationObserver(()=>{if(!dialog.isConnected)cleanup()})
 observer.observe(document.body,{childList:true})
 dialog.addEventListener('close',cleanup,{once:true})
 form.addEventListener('submit',stop)
}
