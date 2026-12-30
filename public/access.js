const Access=(()=>{
 let key=null,bank=null,overrides={},lockTimer,epoch=0
 const bytes=x=>Uint8Array.from(atob(x),c=>c.charCodeAt(0))
 const enc=new TextEncoder(),dec=new TextDecoder(),base=buf=>btoa(Array.from(new Uint8Array(buf),n=>String.fromCharCode(n)).join(''))
 const importKey=b=>crypto.subtle.importKey('raw',b,'AES-GCM',false,['decrypt','encrypt'])
 const unpack=(k,[iv,body])=>crypto.subtle.decrypt({name:'AES-GCM',iv:bytes(iv)},k,bytes(body))
 async function digest(id,j,v){
  let buf=await crypto.subtle.digest('SHA-256',enc.encode(id+'/'+j+'/'+norm(v)))
  return '#'+Array.from(new Uint8Array(buf),b=>b.toString(16).padStart(2,'0')).join('')
 }
 function reset(){
  clearTimeout(lockTimer)
  if(key)lockTimer=setTimeout(lock,5*60*1000)
 }
 function lock(){
  epoch++;key=null;bank=null;overrides={};clearTimeout(lockTimer)
  document.querySelectorAll('dialog').forEach(e=>e.remove());Grade.forget();Gemini.forget()
  if(db)home()
 }
 async function unlock(code){
  const seq=++epoch
  if(!code.trim().match(/^[\w-]{22}$/))throw Error()
  const wrapping=await importKey(bytes(code.trim().replaceAll('-','+').replaceAll('_','/')+'=='))
  let k=await importKey(await unpack(wrapping,library.adult))
  let model=JSON.parse(dec.decode(await unpack(k,library.bundle)))
  let changes=st.accessBox?JSON.parse(dec.decode(await unpack(k,st.accessBox))):{}
  if(seq!==epoch||document.hidden)throw Error()
  bank=model;overrides=changes;key=k;reset()
  for(let d of st.custom)for(let [j,q] of d.qs.entries())if(q[1]&&!isHash(q[1]))overrides[d.id+'_'+j]=q[1]
  for(let [n,v] of Object.entries(st.keys))if(!isHash(v))overrides[n]=v
  for(const d of st.custom.filter(d=>d.generated))for(const [j,q] of d.qs.entries()){
   const name=d.id+'_'+j
   if(!isHash(q[1])||Object.hasOwn(changes,name))continue
   for(const v of q[2])if(await digest(d.id,j,v)===q[1]){changes[name]=v;break}
  }
  if(seq!==epoch||!key)throw Error()
  await commit({})
  if(seq!==epoch)throw Error()
  Gemini.unlock(wrapping)
 }
 const isHash=a=>/^#[a-f0-9]{64}$/.test(a)
 async function commit(entries){
  if(!key)throw Error()
  let seq=epoch,values={...overrides,...entries},iv=crypto.getRandomValues(new Uint8Array(12))
  let body=await crypto.subtle.encrypt({name:'AES-GCM',iv},key,enc.encode(JSON.stringify(values)))
  let hashes={}
  for(let [n,v] of Object.entries(values)){
   const [id,j]=n.split('_')
   hashes[n]=v?await digest(id,j,v):''
  }
  if(seq!==epoch||!key)throw Error()
  let custom=st.custom.map(d=>({...d,qs:d.qs.map(q=>[q[0],'',...q.slice(2)])}))
  let next={...st,custom,keys:hashes,accessBox:[base(iv),base(body)]}
  await Accounts.write(next);if(seq!==epoch)throw Error();st=next;overrides=values
 }
 function value(id,j,fallback){return key?overrides[id+'_'+j]??([6,7].includes(get(id).i)&&get(id).page?'':bank[id]?.values[j]??''):st.keys[id+'_'+j]??fallback}
 async function matches(id,j,v){
  let a=byId(id)[j][1]
  return !!norm(v)&&(isHash(a)?await digest(id,j,v)===a:norm(v)===norm(a))
 }
 function login(){
  if(key)return manage()
  let modal=document.createElement('dialog')
  modal.className='roleBox'
  modal.innerHTML='<form class="stack"><h2>Phụ huynh / Giáo viên</h2><div class="btns"><button type="button" data-scan>Quét mã QR</button><button type="button" data-pick>Chọn ảnh QR</button></div><input type="file" data-file accept="image/png,image/jpeg,image/webp" hidden><video playsinline muted hidden style="width:100%;max-height:35vh;border-radius:14px"></video><small>Ảnh và camera chỉ được xử lý trên máy. Bạn cũng có thể nhập mã bên dưới.</small><label>Mã mở khóa<input type="password" name="secret" required autocomplete="off" placeholder="Dán mã chung"></label><small>Phiên tự khóa sau 5 phút không hoạt động hoặc khi chuyển sang thẻ khác. Bấm Khóa trước khi giao máy cho học sinh.</small><div role="alert"></div><button class="primary">Mở khóa</button><button type="button" data-back>Quay lại</button></form>'
  document.body.append(modal);let form=modal.querySelector('form')
  modal.onclose=()=>modal.remove()
  form.querySelector('[data-back]').onclick=()=>modal.close()
  form.onsubmit=async e=>{
   e.preventDefault();let b=form.querySelector('.primary');b.disabled=true
   try{await unlock(form.elements.secret.value);if(!modal.open)return lock();modal.close();home()}
   catch{if(key)lock();form.querySelector('[role=alert]').textContent='Chưa mở được. Kiểm tra lại mã chung.';form.elements.secret.value='';b.disabled=false}
  }
  modal.showModal();attachScanner(modal,form)
 }
 for(let event of ['pointerdown','keydown','input'])document.addEventListener(event,reset,true)
 document.addEventListener('visibilitychange',()=>{if(document.hidden&&key)lock()})
 window.addEventListener('pagehide',()=>{if(key)lock()})
 return {login,lock,commit,digest,matches,isHash,value,adult:()=>!!key,guide:id=>bank?.[id]?.guide||'',suggest:(id,j)=>bank?.[id]?.values[j]||'',label:()=>'Phụ huynh / Giáo viên'}
})()
