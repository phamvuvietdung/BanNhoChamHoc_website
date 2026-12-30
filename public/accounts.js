const Accounts=(()=>{
 let current=null, pending=Promise.resolve(), connection, failed=false
 const enc=new TextEncoder(),dec=new TextDecoder(),random=n=>crypto.getRandomValues(new Uint8Array(n))
 const guest=()=>JSON.parse(localStorage.getItem('chamhoc4')||'null')||{grade:5,name:'Bạn nhỏ',cls:'',team:'',log:[],custom:[],assign:[],keys:{},draft:{}}
 const common=s=>({custom:s.custom,assign:s.assign,keys:s.keys,accessBox:s.accessBox})
 async function store(mode,work){
  if(!connection)connection=new Promise((ok,no)=>{
   const r=indexedDB.open('chamhoc-users',1)
   r.onupgradeneeded=()=>r.result.createObjectStore('users')
   r.onsuccess=()=>ok(r.result);r.onerror=()=>no(r.error)
  })
  const conn=await connection
  return new Promise((ok,no)=>{
   const tx=conn.transaction('users',mode),s=tx.objectStore('users')
   tx.onabort=()=>no(tx.error||Error('conflict'))
   const req=work(s,tx)
   tx.oncomplete=()=>ok(req?.result)
  })
 }
 const read=id=>store('readonly',s=>s.get(id))
 async function derive(password,salt){
  const p=await crypto.subtle.importKey('raw',enc.encode(password),'PBKDF2',false,['deriveKey'])
  return crypto.subtle.deriveKey({name:'PBKDF2',hash:'SHA-256',salt,iterations:600000},p,{name:'AES-GCM',length:256},false,['encrypt','decrypt'])
 }
 async function seal(user,json){
  const iv=random(12),body=await crypto.subtle.encrypt({name:'AES-GCM',iv,additionalData:enc.encode(user.id)},user.key,enc.encode(json))
  return {iv,body,salt:user.salt,version:user.version+1}
 }
 async function open(user,row){
  const buf=await crypto.subtle.decrypt({name:'AES-GCM',iv:row.iv,additionalData:enc.encode(user.id)},user.key,row.body)
  return JSON.parse(dec.decode(buf))
 }
 function write(state){
  if(!current){localStorage.setItem('chamhoc4',JSON.stringify(state));return Promise.resolve()}
  const u=current,json=JSON.stringify(state)
  pending=pending.catch(()=>{}).then(async()=>{
   const row=await seal(u,json)
   await store('readwrite',(s,tx)=>{
    const check=s.get(u.id)
    check.onsuccess=()=>check.result?.version===u.version?s.put(row,u.id):tx.abort()
   })
   u.version=row.version;failed=false
  })
  pending.catch(()=>{if(!failed)alert('Chưa lưu được bài. Kiểm tra dung lượng hoặc đóng các thẻ khác và tải lại trang.');failed=true})
  return pending
 }
 async function remember(u,keep){
  await store('readwrite',s=>keep?s.put({id:u.id,key:u.key},'session'):s.delete('session'))
 }
 function enter(u,state){
  clearInterval(timer);cur=null;current=u;st=state;failed=false;Access.lock()
 }
 async function boot(){
  if(typeof indexedDB!=='undefined')try{
   let u=await read('session')
   if(u){let row=await read(u.id);u.salt=row.salt;u.version=row.version;enter(u,await open(u,row));return}
  }catch{}
  home()
 }
 async function logout(){
  try{await pending.catch(()=>{});await remember(null,false);enter(null,guest());try{localStorage.setItem('chamhoc-logout',String(Date.now()))}catch{}}
  catch{alert('Không thể đăng xuất. Kiểm tra quyền lưu dữ liệu của trình duyệt.')}
 }
 if(typeof window!=='undefined')window.addEventListener('storage',e=>{
  if((e.key==='chamhoc-logout'||e.key===null)&&current)enter(null,guest())
 })
 function panel(create=false){
  if(current)return profile()
  Access.lock()
  let d=document.createElement('dialog');d.className='account'
  d.innerHTML=`<form class="stack" autocomplete="on">
   <div class="line"><h2>${create?'Tạo tài khoản':'Đăng nhập'}</h2><button type="button" class="plain" aria-label="Đóng">✕</button></div>
   <small>Tài khoản chỉ dùng trên trình duyệt này. Mỗi bé dùng một tên đăng nhập riêng. ${create?"Kết quả cũ vẫn ở hồ sơ khách.":""}</small>
   <label>Tên đăng nhập<input name="username" autocomplete="username" required minlength="3" maxlength="32" autocapitalize="none" spellcheck="false" placeholder="Ví dụ minhchau05"></label>
   ${create?`<label>Tên gọi của bé<input name="nickname" required maxlength="36" autocomplete="nickname" placeholder="Ví dụ Bông"></label>
   <div class="classPair"><label>Khối<select name="grade">${grades()}</select></label><label>Lớp (tùy chọn)<input name="classroom" maxlength="16" placeholder="Ví dụ 5A"></label></div>`:''}
   <label>Mật khẩu<input name="password" type="password" required minlength="8" maxlength="128" autocomplete="${create?'new':'current'}-password" placeholder="Tối thiểu 8 ký tự"></label>
   ${create?'<label>Nhập lại mật khẩu<input name="repeat" type="password" required autocomplete="new-password"></label>':''}
   <label class="keep"><input name="keep" type="checkbox"> Duy trì đăng nhập trên máy riêng</label>
   <small>Trình duyệt có thể đề nghị lưu mật khẩu. Xóa dữ liệu trang web sẽ xóa tài khoản và kết quả trên máy. Hãy sao lưu định kỳ.</small>
   <div role="alert"></div><button type="submit" class="primary">${create?'Tạo tài khoản':'Đăng nhập'}</button>
   <button type="button" class="plain other">${create?'Đã có tài khoản? Đăng nhập':'Tạo tài khoản mới'}</button></form>`
  document.body.append(d)
  const form=d.querySelector('form'),b=form.querySelector('[type=submit]'),error=form.querySelector('[role=alert]')
  d.onclose=()=>d.remove()
  form.querySelector('button').onclick=()=>d.close()
  form.querySelector('.other').onclick=()=>{d.close();panel(!create)}
  form.onsubmit=async e=>{
   e.preventDefault();if(b.disabled)return
   const f=Object.fromEntries(new FormData(form)),name=f.username.trim().normalize('NFC').toLowerCase(),id='u:'+name
   if(!/^[\p{L}\p{N}_.-]{3,32}$/u.test(name))return error.textContent='Dùng 3–32 chữ cái, số, dấu chấm, gạch ngang hoặc gạch dưới.'
   if(create&&(!f.nickname.trim()||f.repeat!==f.password))return error.textContent='Kiểm tra tên gọi và hai lần nhập mật khẩu.'
   b.disabled=true;error.textContent='Đang mở hồ sơ…'
   try{
    const row=await read(id)
    if(create&&row)return error.textContent='Tên này đã có trên máy. Hãy đăng nhập hoặc chọn tên khác.'
    const salt=row?.salt||random(16),key=await derive(f.password,salt)
    const u={id,salt,key,version:row?.version||0}
    if(!d.open)return
    let state
    if(create){
     state={...common(guest()),name:f.nickname.trim(),grade:Number(f.grade),cls:f.classroom.trim(),team:'',log:[],draft:{}}
     let record=await seal(u,JSON.stringify(state))
     if(!d.open)return
     await store('readwrite',s=>s.add(record,id));u.version=1
    }else{
     try{state=await open(u,row)}catch{return error.textContent='Tên đăng nhập hoặc mật khẩu chưa đúng trên trình duyệt này.'}
    }
    if(!d.open)return
    await remember(u,!!f.keep)
    if(!d.open){await remember(null,false);return}
    d.close();enter(u,state)
   }catch{error.textContent='Không thể mở tài khoản. Kiểm tra quyền lưu dữ liệu trang web và thử lại.'}
   finally{b.disabled=false}
  }
  d.showModal()
 }
 function bar(){
  return '<div class="userbar">'+(current?'<b>'+esc(st.name)+' · Lớp '+esc(st.cls||st.grade)+'</b><div class="btns">'+btn('Hồ sơ','profile()')+btn('Đăng xuất','Accounts.logout()')+'</div>':'<b>Đang học với tư cách khách</b><div class="btns">'+btn('Đăng nhập','Accounts.panel()','primary')+btn('Tạo tài khoản','Accounts.panel(true)')+'</div>')+'</div>'
 }
 function stats(a){
  const rows=a.filter(x=>!Grade.pending(x)&&x.total),points=x=>(x.points??x.good*10)/x.total
  const avg=r=>r.length?(r.reduce((v,x)=>v+points(x),0)/r.length).toFixed(1):'—'
  const groups=new Map()
  for(let x of a){let d=get(x.id);if(!d)continue;let k=subject(d.i)+' · Lớp '+grade(d.i);if(!groups.has(k))groups.set(k,[]);groups.get(k).push(x)}
  return '<section class="panel"><h3>Tiến độ học tập</h3><div class="metrics">'+[[a.length,'Lượt làm'],[avg(rows),'Điểm TB / 10'],[a.length-rows.length,'Chờ chấm']].map(([v,k])=>'<div><b>'+v+'</b><small>'+k+'</small></div>').join('')+'</div>'+[...groups].map(([k,r])=>'<p class="line wrap"><b>'+esc(k)+'</b><span>'+r.length+' lượt · TB '+avg(r.filter(x=>rows.includes(x)))+'</span></p>').join('')+'<small>Điểm trung bình tính theo lượt đã chấm xong, gồm cả luyện lại.</small></section>'
 }
 return {bar,boot,write,logout,panel,stats,active:()=>!!current,username:()=>current?.id.slice(2)}
})()
