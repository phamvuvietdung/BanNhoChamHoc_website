const Wires=(()=>{
 const colors=['#086eb7','#b34f05','#7e4ac6','#008065']
 let stop=()=>{}
 function layout(group,ui,idx,result){
  let nodes=group.map(j=>{let i=idx(j);return '<div class="wireCell"><button type="button" class="wireEnd from" id="field'+j+'" data-j="'+j+'" style="--wire:'+colors[i]+'" '+(cur.checked[j]?'disabled':'')+'><strong>'+(i+1)+'.</strong> '+esc(ui.left[i])+'<i></i></button>'+result(j)+'</div>'})
  let ends=ui.right.map((v,i)=>'<button type="button" class="wireEnd to" data-value="'+'abcd'[i]+'"><i></i><strong>'+'abcd'[i]+'.</strong> '+esc(v)+'</button>')
  return '<h3>Nối các ý tương ứng</h3><small>Kéo từ chấm tròn bên trái sang bên phải, hoặc chạm lần lượt vào hai ô. Chạm lại một cặp để gỡ dây.</small><div id="wBoard"><svg aria-hidden="true" xmlns="http://www.w3.org/2000/svg"></svg>'+nodes.map((v,i)=>v+ends[i]).join('')+ends.slice(nodes.length).map(v=>'<div></div>'+v).join('')+'</div><div class="line"><small id="wState" role="status"></small><button type="button" id="wClear">Xóa các dây</button></div>'
 }
 function mount(){
  let board=$('wBoard');if(!board)return
  let svg=board.querySelector('svg'),left=[...board.querySelectorAll('.from')],right=[...board.querySelectorAll('.to')],chosen=null,drag=null
  let owner=v=>left.find(l=>cur.ans[l.dataset.j]===v)
  let end=v=>right.find(r=>r.dataset.value===v)
  function point(el){
   let a=el.querySelector('i').getBoundingClientRect(),b=board.getBoundingClientRect()
   return [a.left+a.width/2-b.left,a.top+a.height/2-b.top]
  }
  function line(a,b,c,dashed=false){
   let p=document.createElementNS(svg.namespaceURI,'path'),dx=(b[0]-a[0])*.43
   p.setAttribute('d','M'+a+' C'+[a[0]+dx,a[1]]+' '+[b[0]-dx,b[1]]+' '+b)
   p.setAttribute('stroke',c);p.setAttribute('stroke-width','3.5');p.setAttribute('stroke-linecap','round');p.setAttribute('fill','none')
   if(dashed)p.setAttribute('stroke-dasharray','6 5')
   svg.appendChild(p)
  }
  function paint(){
   svg.replaceChildren()
   for(let l of left){
    let v=cur.ans[l.dataset.j],r=end(v),c=l.style.getPropertyValue('--wire')
    l.classList.toggle('joined',!!r);l.classList.toggle('picked',l===chosen)
    l.setAttribute('aria-pressed',String(l===chosen))
    l.querySelector('i').textContent=r?v:''
    if(r)line(point(l),point(r),c)
   }
   for(let r of right){
    let l=owner(r.dataset.value)
    r.classList.toggle('joined',!!l);r.style.setProperty('--wire',l?l.style.getPropertyValue('--wire'):'#70909a')
    r.disabled=left.every(n=>n.disabled)||!!l?.disabled
   }
   $('wClear').disabled=!left.some(l=>!l.disabled&&cur.ans[l.dataset.j])
   $('wState').textContent=chosen?'Chọn ô bên phải cho ý '+chosen.querySelector('strong').textContent:'Đã nối '+left.filter(l=>cur.ans[l.dataset.j]).length+'/'+left.length+' cặp'
  }
  function link(r){
   if(r.disabled)return
   if(!chosen){let l=owner(r.dataset.value);if(l&&!l.disabled)writeAnswer(+l.dataset.j,'');paint();return}
   let v=r.dataset.value,l=owner(v)
   if(l&&!l.disabled)writeAnswer(+l.dataset.j,'')
   if(l!==chosen)writeAnswer(+chosen.dataset.j,v)
   chosen=null;paint()
  }
  for(let r of right)r.onclick=()=>link(r)
  for(let l of left){
   l.onclick=e=>{if(e.detail===0&&!l.disabled){chosen=chosen===l?null:l;paint()}}
   l.onpointerdown=e=>{
    if(e.button!==0||!e.isPrimary||l.disabled)return
    drag={l,id:e.pointerId,x:e.clientX,y:e.clientY,prior:chosen}
    l.setPointerCapture(e.pointerId);chosen=l;paint()
   }
   l.onpointermove=e=>{
    if(!drag||drag.id!==e.pointerId)return
    if(Math.hypot(e.clientX-drag.x,e.clientY-drag.y)<6&&!drag.moved)return
    drag.moved=true;paint()
    let b=board.getBoundingClientRect()
    line(point(l),[e.clientX-b.left,e.clientY-b.top],l.style.getPropertyValue('--wire'),true)
   }
   l.onpointerup=e=>{
    if(!drag||drag.id!==e.pointerId)return
    let prev=drag;drag=null
    let target=document.elementFromPoint(e.clientX,e.clientY)?.closest('.to')
    if(target&&right.includes(target)&&!target.disabled)return link(target)
    if(prev.prior===l&&!prev.moved)chosen=null
    paint()
   }
   l.onpointercancel=()=>{drag=null;chosen=null;paint()}
  }
  $('wClear').onclick=()=>{for(let l of left)if(!l.disabled)writeAnswer(+l.dataset.j,'');chosen=null;paint()}
  let observer=new ResizeObserver(paint);observer.observe(board);for(let node of [...left,...right])observer.observe(node)
  stop=()=>observer.disconnect();paint()
 }
 return {layout,mount,dispose(){stop();stop=()=>{}}}
})()
