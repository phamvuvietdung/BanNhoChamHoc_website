const GradeFive=(()=>{
// Biên soạn bài tập mới; đối chiếu mục lục và trang 4–67 của SGK đã cung cấp.
const lessonRows=[
[36,4,"Tỉ số. Tỉ số phần trăm",7,2],[37,8,"Tỉ lệ bản đồ và ứng dụng",7,2],[38,12,"Tìm hai số khi biết tổng và tỉ số",7,2],[39,15,"Tìm hai số khi biết hiệu và tỉ số",7,2],[40,18,"Tìm tỉ số phần trăm của hai số",7,2],[41,21,"Tìm giá trị phần trăm của một số",7,2],[42,23,"Máy tính cầm tay",7,2],[43,27,"Thực hành sử dụng máy tính cầm tay",7,1],[44,28,"Luyện tập chung về tỉ số",7,2],
[45,30,"Thể tích của một hình",8,1],[46,33,"Xăng-ti-mét khối. Đề-xi-mét khối",8,2],[47,35,"Mét khối",8,2],[48,38,"Luyện tập chung về thể tích",8,2],
[49,40,"Hình khai triển của hình lập phương, hình hộp chữ nhật và hình trụ",9,2],[50,44,"Diện tích xung quanh và toàn phần của hình hộp chữ nhật",9,3],[51,48,"Diện tích xung quanh và toàn phần của hình lập phương",9,2],[52,51,"Thể tích của hình hộp chữ nhật",9,2],[53,54,"Thể tích của hình lập phương",9,2],[54,58,"Thực hành tính toán và ước lượng thể tích",9,1],[55,60,"Luyện tập chung về hình khối",9,3],
[56,64,"Các đơn vị đo thời gian",10,1],[57,67,"Cộng, trừ số đo thời gian",10,2],[58,71,"Nhân, chia số đo thời gian với một số",10,3],[59,76,"Vận tốc của một chuyển động đều",10,2],[60,78,"Quãng đường, thời gian của chuyển động đều",10,3],[61,82,"Thực hành ước lượng vận tốc, quãng đường, thời gian",10,2],[62,84,"Luyện tập chung về chuyển động đều",10,3],[63,87,"Thu thập, phân loại, sắp xếp số liệu",11,1],[64,90,"Biểu đồ hình quạt tròn",11,2],[65,94,"Tỉ số số lần lặp lại một sự kiện",11,1],[66,96,"Thực hành thu thập, phân tích và biểu diễn số liệu",11,2],[67,100,"Luyện tập chung về thống kê, xác suất",11,1],[68,103,"Ôn tập số tự nhiên, phân số, số thập phân",12,3],[69,107,"Ôn tập các phép tính với số tự nhiên, phân số, số thập phân",12,4],[70,111,"Ôn tập tỉ số, tỉ số phần trăm",12,2],[71,113,"Ôn tập hình học",12,4],[72,119,"Ôn tập đo lường",12,2],[73,121,"Ôn tập toán chuyển động đều",12,2],[74,123,"Ôn tập thống kê và xác suất",12,2],[75,128,"Ôn tập chung cuối năm",12,4]];
const topics={7:"Tỉ số và các bài toán liên quan",8:"Thể tích và đơn vị đo thể tích",9:"Diện tích và thể tích hình khối",10:"Số đo thời gian và chuyển động đều",11:"Thống kê và xác suất",12:"Ôn tập cuối năm"};

const toc=Object.entries(topics).map(([n,t])=>({
 title:'Chủ đề '+n+' · '+t,
 lessons:lessonRows.filter(row=>row[3]===+n).map(([id,page,name])=>({id,title:'Bài '+id+'. '+name+' · tr. '+page}))
}))
const fmt=n=>Number.isInteger(n)?String(n):String(Math.round(n*1e8)/1e8).replace(".",",");
const rand=(a,b)=>a+Math.floor(Math.random()*(b-a+1));
function shuffle(arr){let a=[...arr];for(let i=a.length-1;i>0;i--){let j=rand(0,i);[a[i],a[j]]=[a[j],a[i]]}return a}
const Q=(prompt,answer,solution,hint,unit="",options=null)=>({prompt,answer:String(answer),solution,hint,unit,options});
function mc(prompt,answer,wrong,solution,hint){return Q(prompt,answer,solution,hint,"",shuffle([answer,...wrong]))}
function question(id,A,i=0){
 const x=rand(2,8),y=rand(2,9),z=rand(2,7),k=rand(3,12),a=x+3,b=y+2,c=z+1,v=a*b*c,odd=i%2;
 switch(Number(id)){
 case 36: {let p=x*10+y;if(A){let total=200,part=2*p;return Q("Trong "+total+" bông hoa có "+part+" bông màu vàng. Viết tỉ số số hoa vàng và tổng số hoa dưới dạng phần trăm.",p,part+" / 200 = "+p+"/100 = "+p+"%.","Rút gọn phân số về mẫu 100.","%")} return odd?mc("Có "+x+" bút đỏ và "+(y+10)+" bút xanh. Tỉ số bút đỏ và bút xanh là?",x+"/"+(y+10),[(y+10)+"/"+x,x+"/"+(x+y+10),(y+10)+"/"+(x+y+10)],"Lấy số bút đỏ chia số bút xanh theo đúng thứ tự.","Số thứ nhất là tử số."):Q("Viết "+p+"/100 dưới dạng phần trăm.",p,p+"/100 = "+p+"%.","Mẫu số 100 biểu thị phần trăm.","%")}
 case 37: {let scale=x*10000,d=y,real=d*scale/100;if(A&&odd)return Q("Một đường dài "+real+" m. Trên bản đồ tỉ lệ 1 : "+scale+", đường dài bao nhiêu cm?",d,real+" m = "+real*100+" cm. Chia "+scale+" được "+d+" cm.","Đổi về cm rồi chia mẫu số tỉ lệ.","cm");let d1=A?d+z:d;return Q("Bản đồ tỉ lệ 1 : "+scale+". "+(A?"Hai đoạn dài "+d+" cm và "+z+" cm. Tổng độ dài thật":"Đoạn đường dài "+d+" cm. Độ dài thật")+" là bao nhiêu mét?",d1*scale/100,d1+" × "+scale+" : 100 = "+d1*scale/100+" m.","Nhân tỉ lệ rồi đổi cm sang m.","m")}
 case 38: case 39:{let p=x,q=x+y,total=(p+q)*k,delta=(q-p)*k,sum=Number(id)===38,known=sum?total:delta,parts=sum?p+q:q-p;let target=A?(sum?"hiệu":"tổng"):odd?"lớn":"bé",answer=A?(sum?delta:total):(odd?q:p)*k;return Q("Hai số có "+(sum?"tổng ":"hiệu ")+known+", tỉ số số bé : số lớn = "+p+" : "+q+". "+(A?"Tính "+target+" hai số.":"Tìm số "+target+"."),answer,"Một phần = "+known+" : "+parts+" = "+k+". Số bé "+p*k+", số lớn "+q*k+". Kết quả "+answer+".","Vẽ sơ đồ đoạn thẳng; tìm "+(sum?"tổng":"hiệu")+" số phần.")}
 case 40:{let total=x*20,part=x*y,rest=total-part;return Q(A?"Câu lạc bộ có "+total+" bạn, "+part+" bạn thích bóng đá, còn lại thích bơi. Bao nhiêu phần trăm thích bơi?":"Tìm tỉ số phần trăm của "+part+" và "+total+".",A?100-5*y:5*y,(A?rest:part)+" : "+total+" × 100 = "+(A?100-5*y:5*y)+"%.",A?"Tìm số bạn còn lại trước.":"Chia số thứ nhất cho số thứ hai rồi nhân 100.","%")}
 case 41:{let total=x*100,p=5*y,part=total*p/100;return Q(A?"Cửa hàng có "+total+" sản phẩm, đã bán "+p+"%. Còn bao nhiêu sản phẩm?":"Tìm "+p+"% của "+total+".",A?total-part:part,total+" × "+p+" : 100 = "+part+(A?". Còn "+total+" − "+part+" = "+(total-part):"")+".","Tìm giá trị phần trăm bằng phép nhân rồi chia 100.",A?"sản phẩm":"")}
 case 42:case 43:{let price=(x+10)*1000,qty=y+10,t=price*qty;if(A)return Q("Mua "+qty+" quyển vở giá "+price+" đồng/quyển, trả "+(t+5000*z)+" đồng. Dùng máy tính tìm tiền thừa.",5000*z,qty+" × "+price+" = "+t+". Tiền thừa "+(t+5000*z)+" − "+t+" = "+5000*z+".","Tính tổng tiền mua trước.","đồng");return odd?Q("Dùng máy tính tính "+t+" : "+qty+".",price,t+" : "+qty+" = "+price+".","Bấm số bị chia trước."):Q("Dùng máy tính tính "+price+" × "+qty+".",t,price+" × "+qty+" = "+t+".","Bấm số, dấu nhân, số rồi dấu bằng.")}
 case 44:return question([36,37,38,39,40,41][i%6],A,i);
 case 45:{let cubes=(x+4)*y;return Q("Hình gồm "+(x+4)+" lớp, mỗi lớp "+y+" khối lập phương đơn vị. "+(A?"Bớt "+z+" khối. Còn bao nhiêu khối?":"Có tất cả bao nhiêu khối?"),A?cubes-z:cubes,(x+4)+" × "+y+" = "+cubes+(A?". "+cubes+" − "+z+" = "+(cubes-z):"")+".","Nhân số lớp với số khối mỗi lớp.","khối")}
 case 46:{let val=x*1000+y*100;return A?Q("Tính "+x+" dm³ + "+y*100+" cm³ bằng cm³.",val,x+" dm³ = "+x*1000+" cm³. Cộng "+y*100+" được "+val+".","1 dm³ = 1000 cm³.","cm³"):odd?Q("Đổi "+val+" cm³ sang dm³.",val/1000,val+" : 1000 = "+fmt(val/1000)+".","Chia 1000.","dm³"):Q("Đổi "+fmt(val/1000)+" dm³ sang cm³.",val,fmt(val/1000)+" × 1000 = "+val+".","Nhân 1000.","cm³")}
 case 47:{let m=x+y/10,coef=A?1000000:1000;return Q("Đổi "+fmt(m)+" m³ sang "+(A?"cm³":"dm³")+".",Math.round(m*coef),fmt(m)+" × "+coef+" = "+Math.round(m*coef)+".","1 m³ = 1000 dm³ = 1 000 000 cm³.",A?"cm³":"dm³")}
 case 48:return question(odd?46:47,A,i);
 case 49:{
  if(i%3!==0){
   let nets=rand(2,25),missing=rand(1,5)
   return {...Q(`Mỗi tấm hình khai triển dưới đây gấp được một hình lập phương. Cần bao nhiêu ô vuông để làm ${nets} tấm${A?' nếu đã có '+missing+' ô rời và chỉ cần tính số ô còn thiếu':''}?`,6*nets-(A?missing:0),'','Đếm số ô của một tấm rồi tính cho tất cả các tấm.','ô'),net:true}
  }
  let q=[
 ["Hình lập phương có bao nhiêu mặt hình vuông?","6",["4","5","8"],"Có 6 mặt vuông bằng nhau."],
 ["Hình khai triển của hình trụ gồm?","2 hình tròn và 1 hình chữ nhật",["6 hình vuông","2 hình tam giác và 3 hình chữ nhật","1 hình tròn và 1 hình vuông"],"Hai đáy tròn và mặt xung quanh là hình chữ nhật."],
 ["Hình hộp chữ nhật có bao nhiêu cặp mặt đối diện?","3",["2","4","6"],"6 mặt ghép thành 3 cặp đối diện."],
 ["Mỗi mặt của hình lập phương có bao nhiêu cạnh?","4",["3","5","6"],"Mỗi mặt là hình vuông."],
 ["Hình hộp chữ nhật có 6 mặt. Nếu bỏ một mặt làm nắp thì còn bao nhiêu mặt?","5",["3","4","6"],"6 − 1 = 5."],
 ["Có "+x+" khối lập phương rời nhau. Tổng số mặt của các khối là?",String(6*x),[String(4*x),String(5*x),String(8*x)],x+" × 6 = "+6*x+"."]
 ][rand(0,5)];return mc(...q,"Hình dung các mặt của hình khi mở ra.")}
 case 50:{let sx=2*(a+b)*c,sp=sx+2*a*b,ans=A?sx+a*b:odd?sp:sx;return Q("Hộp dài "+a+" cm, rộng "+b+" cm, cao "+c+" cm. "+(A?"Tính diện tích bìa làm hộp không nắp.":"Tính diện tích "+(odd?"toàn phần":"xung quanh")+"."),ans,"Sxq = 2 × ("+a+" + "+b+") × "+c+" = "+sx+(A?". Cộng một đáy "+a*b:odd?". Cộng hai đáy "+2*a*b:"")+". Kết quả "+ans+".","Chu vi đáy × chiều cao; cộng các đáy cần dùng.","cm²")}
 case 51:{let s=rand(2,39),f=A?5:odd?6:4;return Q("Khối lập phương cạnh "+s+" cm. "+(A?"Tính diện tích bìa hộp không nắp.":"Tính diện tích "+(odd?"toàn phần":"xung quanh")+"."),s*s*f,s+" × "+s+" × "+f+" = "+s*s*f+".","Tính diện tích một mặt rồi nhân số mặt.","cm²")}
 case 52:return A?Q("Hộp chữ nhật có thể tích "+v+" cm³, dài "+a+" cm, rộng "+b+" cm. Tìm chiều cao.",c,v+" : ("+a+" × "+b+") = "+c+".","Thể tích chia diện tích đáy.","cm"):Q("Hộp chữ nhật dài "+a+" cm, rộng "+b+" cm, cao "+c+" cm. Tính thể tích.",v,a+" × "+b+" × "+c+" = "+v+".","Nhân ba kích thước.","cm³");
 case 53:{let s=rand(2,39);return Q(A?"Có "+y+" khối lập phương rời nhau, cạnh "+s+" dm. Tổng thể tích?":"Khối lập phương cạnh "+s+" dm. Tính thể tích.",s**3*(A?y:1),s+" × "+s+" × "+s+" = "+s**3+(A?". Nhân "+y+" = "+s**3*y:"")+".","Nhân cạnh ba lần.","dm³")}
 case 54:return Q("Thùng dạng hộp dài "+a*10+" cm, rộng "+b*10+" cm, cao "+c*10+" cm. "+(A?"Đặt một khối lập phương cạnh 10 cm vào thùng. Thể tích phần không gian còn lại?":"Ước lượng thể tích thùng theo dm³."),v-(A?1:0),"Đổi kích thước thành "+a+", "+b+", "+c+" dm. Nhân được "+v+" dm³"+(A?", trừ 1 dm³ còn "+(v-1):"")+".","Đổi kích thước ra dm trước.","dm³");
 case 55:return question([49,50,51,52,53,54][i%6],A,i);
 case 56:return A?Q("Đổi "+x+" giờ "+y*5+" phút "+z*5+" giây sang giây.",x*3600+y*300+z*5,x+" × 3600 + "+y*5+" × 60 + "+z*5+" = "+(x*3600+y*300+z*5)+".","1 giờ = 3600 giây.","giây"):odd?Q("Đổi "+x+" ngày sang giờ.",x*24,x+" × 24 = "+x*24+".","1 ngày = 24 giờ.","giờ"):Q("Đổi "+x+" giờ "+y*5+" phút sang phút.",x*60+y*5,x+" × 60 + "+y*5+" = "+(x*60+y*5)+".","1 giờ = 60 phút.","phút");
 case 57:if(odd){
  let m=rand(1,24),n=rand(31,59)
  return Q(`Từ 8 giờ ${n} phút đến ${9+x} giờ ${m} phút cùng ngày${A?' có nghỉ '+k+' phút. Thời gian làm việc thực tế':' là'} bao nhiêu phút?`,(1+x)*60+m-n-(A?k:0),'','Đổi cả hai mốc thành phút và lấy mốc sau trừ mốc trước.'+(A?' Nhớ trừ lúc nghỉ.':''),'phút')
 }
 return Q(`${x} giờ ${y*5} phút + ${z} giờ 45 phút${A?' − '+k+' phút':''} bằng bao nhiêu phút?`,(x+z)*60+y*5+45-(A?k:0),'','Mỗi giờ có 60 phút. Đổi về cùng đơn vị trước khi tính.','phút')
 case 58:{
  let t=rand(61,179),m=odd?t*k:t
  return Q(`${Math.floor(m/60)} phút ${m%60} giây ${odd?':':'×'} ${k}${A?' + '+x+' giây':''} bằng bao nhiêu giây?`,(odd?t:t*k)+(A?x:0),'','Đổi phút thành giây. Làm phép nhân hoặc chia trước.','giây')
 }
 case 59:case 60:case 61:{
  let speed=rand(18,42)*2,minutes=rand(2,8)*30,d=speed*minutes/60,rest=A?k:0
  if(id===61)return Q(`Đi bộ đều trong ${a*10} giây, An đi được ${a*(y+8)} m. Với vận tốc đó, trong ${A?k+' phút':'100 giây'} An đi được bao nhiêu mét?`,a*(y+8)/(a*10)*(A?k*60:100),'','Tính số mét trong một giây rồi nhân số giây cần đi.','m')
  const h='Tính thời gian xe chạy, đổi phút sang giờ. Quãng đường bằng vận tốc nhân thời gian.'
  if(id===59)return Q(`Xe đi ${d} km trong ${minutes+rest} phút${A?', gồm '+rest+' phút nghỉ':''}. Vận tốc khi chạy đều là bao nhiêu?`,speed,'',h,'km/h')
  if(odd)return Q(`Xe chạy đều với vận tốc ${speed} km/h trong ${minutes+rest} phút${A?', tính cả '+rest+' phút dừng':''}. Xe đi được bao nhiêu ki-lô-mét?`,d,'',h,'km')
  return Q(`Xe đi ${d} km với vận tốc ${speed} km/h${A?', dừng nghỉ thêm '+rest+' phút':''}. Tổng thời gian là bao nhiêu phút?`,minutes+rest,'','Chia quãng đường cho vận tốc, đổi ra phút và tính cả thời gian nghỉ nếu có.','phút')
 }
 case 62:return question(rand(56,61),A,i)
 case 63:{
  let values=Array.from({length:9},()=>rand(1,9)),m=A?x:5
  return Q(`Số sách 9 bạn đọc được là ${values.join(', ')}. Có mấy bạn đọc ${A?'từ '+m+' đến '+(m+2)+' quyển (kể cả hai đầu)':'ít nhất 5 quyển'}?`,values.filter(v=>v>=m&&(!A||v<=m+2)).length,'','Đánh dấu từng số thỏa mãn, kể cả các số xuất hiện nhiều lần.','bạn')
 }
 case 64:{
  let p=rand(12,50),r=rand(10,35),n=k*100
  return {...Q(`Biểu đồ sở thích của ${n} bạn. Mỗi bạn chọn một hoạt động. Có bao nhiêu bạn chọn ${A?'vẽ':'đọc sách'}? (Đọc sách ${p}%, bơi ${r}%, còn lại là vẽ.)`,k*(A?100-p-r:p),'','Cả hình tròn ứng với 100%. Tìm tỉ lệ cần dùng rồi nhân với tổng số bạn và chia 100.','bạn'),pie:[p,r]}
 }
 case 65:{
  let n=rand(15,45),m=rand(2,n-2),v=A?n-m:m
  return mc(`Tung đồng xu ${n} lần, mặt hình xuất hiện ${m} lần, còn lại là mặt số. Tỉ số số lần xuất hiện mặt ${A?'số':'hình'} so với tổng số lần tung là bao nhiêu?`,v+'/'+n,[(v-1)+'/'+n,(v+1)+'/'+n,n+'/'+v],'','Xác định số lần xảy ra sự kiện cần tìm, đặt trên tổng số lần thử.')
 }
 case 66:return Q(`Lớp thu được ${a} kg giấy ngày đầu, ${b} kg ngày sau và ${c} kg ngày cuối. ${A?'Để đủ '+(a+b+c+k)+' kg cần thêm bao nhiêu?':'Tổng cộng có bao nhiêu ki-lô-gam giấy?'}`,A?k:a+b+c,'','Lập bảng ba ngày rồi tính tổng.','kg')
 case 67:return question(rand(63,66),A,i)
 case 68:case 69:{
  let m=rand(105,980),r=rand(11,99)
  if(id===68)return odd?Q(`Viết ${m}/${A?1000:100} dưới dạng số thập phân.`,m/(A?1000:100),'','Đếm số chữ số 0 ở mẫu để đặt dấu phẩy.'):Q(`Làm tròn ${m*1000+r*10} đến hàng ${A?'chục nghìn':'nghìn'}.`,Math.round((m*1000+r*10)/(A?10000:1000))*(A?10000:1000),'','Xét chữ số ngay bên phải hàng cần làm tròn.')
  if(odd)return Q(`Tính (${fmt(m/10)} − ${fmt(r/10)}) × ${A?fmt(x/10):x}.`,(m-r)*x/(A?100:10),'','Tính trong ngoặc trước, chú ý số chữ số ở phần thập phân.')
  return Q(`Tính ${x}/10 + ${r}/100${A?' − '+z+'/100':''}. Viết kết quả theo dạng thập phân.`,(10*x+r-(A?z:0))/100,'','Quy đồng về mẫu 100 rồi cộng, trừ tử số.')
 }
 case 70:return question(rand(36,41),A,i)
 case 71:if(odd)return question(rand(49,53),A,i)
 return A?Q(`Hình thang có hai đáy ${a+b} m và ${b} m, cao ${c} m. Tính diện tích.`,(a+2*b)*c/2,'','Nhân tổng độ dài hai đáy với chiều cao rồi chia đôi.','m²'):Q(`Tính diện tích tam giác đáy ${a} cm, cao ${b} cm.`,a*b/2,'','Nhân độ dài đáy với chiều cao tương ứng rồi chia đôi.','cm²')
 case 72:if(odd)return question([46,47,56,57][rand(0,3)],A,i)
 return Q(`Đổi ${a} ha ${k*100} m² ra ${A?'km²':'m²'}.`,(a*10000+k*100)/(A?1000000:1),'','1 ha bằng 10 000 m² và 1 km² bằng 100 ha.',A?'km²':'m²')
 case 73:return question(rand(59,61),A,i)
 case 74:return question(rand(63,66),A,i)
 case 75:return question(rand(68,74),A,i)
 default:throw Error('Bài không hợp lệ')
 }
}
function generate(id,hard){
 const q=question(id,hard,rand(0,59))
 let ans=q.answer,options=q.options
 if(!options){
  const n=Number(ans),unit=q.unit?(q.unit==='%'?'':' ')+q.unit:''
  ans=fmt(n)+unit
  let values=new Set([ans]),step=10**-((fmt(n).split(',')[1]||'').length)
  for(const delta of shuffle([-1,1,-2,2,-5,5,10,3,4,6])){
   let v=n+delta*step
   if(v>=0&&values.size<4)values.add(fmt(v)+unit)
  }
  options=shuffle([...values])
 }
 return {question:q.prompt,options,correctIndex:options.indexOf(ans),hint:q.hint,pie:q.pie,net:q.net}
}
return {toc,generate}
})()
// Mục lục từ phamvuvietdung/ToanLop3, src/data/toc.ts
const School=(()=>{
const toc3=[
 {
  "title": "Chủ đề 1: Ôn tập và bổ sung",
  "lessons": [
   {
    "id": 1,
    "title": "Bài 1. Ôn tập các số đến 1000"
   },
   {
    "id": 2,
    "title": "Bài 2. Ôn tập phép cộng, phép trừ trong phạm vi 1000"
   },
   {
    "id": 3,
    "title": "Bài 3. Tìm thành phần trong phép cộng, phép trừ"
   },
   {
    "id": 4,
    "title": "Bài 4. Ôn tập bảng nhân 2; 5, bảng chia 2; 5"
   },
   {
    "id": 5,
    "title": "Bài 5. Bảng nhân 3, bảng chia 3"
   },
   {
    "id": 6,
    "title": "Bài 6. Bảng nhân 4, bảng chia 4"
   },
   {
    "id": 7,
    "title": "Bài 7. Ôn tập hình học và đo lường"
   },
   {
    "id": 8,
    "title": "Bài 8. Luyện tập chung"
   }
  ]
 },
 {
  "title": "Chủ đề 2: Bảng nhân, bảng chia",
  "lessons": [
   {
    "id": 9,
    "title": "Bài 9. Bảng nhân 6, bảng chia 6"
   },
   {
    "id": 10,
    "title": "Bài 10. Bảng nhân 7, bảng chia 7"
   },
   {
    "id": 11,
    "title": "Bài 11. Bảng nhân 8, bảng chia 8"
   },
   {
    "id": 12,
    "title": "Bài 12. Bảng nhân 9, bảng chia 9"
   },
   {
    "id": 13,
    "title": "Bài 13. Tìm thành phần trong phép nhân, phép chia"
   },
   {
    "id": 14,
    "title": "Bài 14. Một phần mấy"
   },
   {
    "id": 15,
    "title": "Bài 15. Luyện tập chung"
   }
  ]
 },
 {
  "title": "Chủ đề 3: Làm quen với hình phẳng, hình khối",
  "lessons": [
   {
    "id": 16,
    "title": "Bài 16. Điểm ở giữa, trung điểm của đoạn thẳng"
   },
   {
    "id": 17,
    "title": "Bài 17. Hình tròn. Tâm, bán kính, đường kính của hình tròn"
   },
   {
    "id": 18,
    "title": "Bài 18. Góc, góc vuông, góc không vuông"
   },
   {
    "id": 19,
    "title": "Bài 19. Hình tam giác, hình tứ giác. Hình chữ nhật, hình vuông"
   },
   {
    "id": 20,
    "title": "Bài 20. Thực hành vẽ góc vuông, vẽ đường tròn, hình vuông, hình chữ nhật và vẽ trang trí"
   },
   {
    "id": 21,
    "title": "Bài 21. Khối lập phương, khối hộp chữ nhật"
   },
   {
    "id": 22,
    "title": "Bài 22. Luyện tập chung"
   }
  ]
 },
 {
  "title": "Chủ đề 4: Phép nhân, phép chia trong phạm vi 100",
  "lessons": [
   {
    "id": 23,
    "title": "Bài 23. Nhân số có hai chữ số với số có một chữ số"
   },
   {
    "id": 24,
    "title": "Bài 24. Gấp một số lên một số lần"
   },
   {
    "id": 25,
    "title": "Bài 25. Phép chia hết, phép chia có dư"
   },
   {
    "id": 26,
    "title": "Bài 26. Chia số có hai chữ số cho số có một chữ số"
   },
   {
    "id": 27,
    "title": "Bài 27. Giảm một số đi một số lần"
   },
   {
    "id": 28,
    "title": "Bài 28. Bài toán giải bằng hai bước tính"
   },
   {
    "id": 29,
    "title": "Bài 29. Luyện tập chung"
   }
  ]
 },
 {
  "title": "Chủ đề 5: Một số đơn vị đo độ dài, khối lượng, dung tích, nhiệt độ",
  "lessons": [
   {
    "id": 30,
    "title": "Bài 30. Mi-li-mét"
   },
   {
    "id": 31,
    "title": "Bài 31. Gam"
   },
   {
    "id": 32,
    "title": "Bài 32. Mi-li-lít"
   },
   {
    "id": 33,
    "title": "Bài 33. Nhiệt độ. Đơn vị đo nhiệt độ"
   },
   {
    "id": 34,
    "title": "Bài 34. Thực hành và trải nghiệm"
   },
   {
    "id": 35,
    "title": "Bài 35. Luyện tập chung"
   }
  ]
 },
 {
  "title": "Chủ đề 6: Phép nhân, phép chia trong phạm vi 1000",
  "lessons": [
   {
    "id": 36,
    "title": "Bài 36. Nhân số có ba chữ số với số có một chữ số"
   },
   {
    "id": 37,
    "title": "Bài 37. Chia số có ba chữ số cho số có một chữ số"
   },
   {
    "id": 38,
    "title": "Bài 38. Biểu thức số. Tính giá trị của biểu thức số"
   },
   {
    "id": 39,
    "title": "Bài 39. So sánh số lớn gấp mấy lần số bé"
   },
   {
    "id": 40,
    "title": "Bài 40. Luyện tập chung"
   }
  ]
 },
 {
  "title": "Chủ đề 7: Ôn tập học kì 1",
  "lessons": [
   {
    "id": 41,
    "title": "Bài 41. Ôn tập phép nhân, phép chia trong phạm vi 100, 1000"
   },
   {
    "id": 42,
    "title": "Bài 42. Ôn tập biểu thức số"
   },
   {
    "id": 43,
    "title": "Bài 43. Ôn tập hình học và đo lường"
   },
   {
    "id": 44,
    "title": "Bài 44. Ôn tập chung"
   }
  ]
 }
]
const toc32=[
 ['Các số đến 10 000',[4,'Các số có bốn chữ số. Số 10 000'],[9,'So sánh các số trong phạm vi 10 000'],[12,'Làm quen với chữ số La Mã'],[15,'Làm tròn số đến hàng chục, hàng trăm'],[17]],
 ['Chu vi, diện tích một số hình phẳng',[21,'Chu vi hình tam giác, hình tứ giác, hình chữ nhật, hình vuông'],[26,'Diện tích của một hình. Xăng-ti-mét vuông'],[30,'Diện tích hình chữ nhật, diện tích hình vuông'],[35]],
 ['Cộng, trừ, nhân, chia trong phạm vi 10 000',[38,'Phép cộng trong phạm vi 10 000'],[41,'Phép trừ trong phạm vi 10 000'],[43,'Nhân số có bốn chữ số với số có một chữ số'],[47,'Chia số có bốn chữ số cho số có một chữ số'],[52]],
 ['Các số đến 100 000',[56,'Các số có năm chữ số. Số 100 000'],[61,'So sánh các số trong phạm vi 100 000'],[64,'Làm tròn số đến hàng nghìn, hàng chục nghìn'],[66]],
 ['Cộng, trừ trong phạm vi 100 000',[70,'Phép cộng trong phạm vi 100 000'],[73,'Phép trừ trong phạm vi 100 000'],[76]],
 ['Xem đồng hồ. Tháng – năm. Tiền Việt Nam',[77,'Xem đồng hồ. Tháng – năm'],[81,'Thực hành xem đồng hồ, xem lịch'],[85,'Tiền Việt Nam'],[88]],
 ['Nhân, chia trong phạm vi 100 000',[94,'Nhân số có năm chữ số với số có một chữ số'],[97,'Chia số có năm chữ số cho số có một chữ số'],[101]],
 ['Làm quen với yếu tố thống kê, xác suất',[103,'Thu thập, phân loại, ghi chép số liệu. Bảng số liệu'],[108,'Khả năng xảy ra của một sự kiện'],[110,'Thực hành và trải nghiệm thu thập, phân loại, ghi chép số liệu, đọc bảng số liệu']],
 ['Ôn tập cuối năm',[112,'Ôn tập các số trong phạm vi 10 000, 100 000'],[115,'Ôn tập phép cộng, phép trừ trong phạm vi 100 000'],[118,'Ôn tập phép nhân, phép chia trong phạm vi 100 000'],[121,'Ôn tập hình học và đo lường'],[123,'Ôn tập bảng số liệu, khả năng xảy ra của một sự kiện'],[125,'Ôn tập chung']]
].map(([name,...rows],i)=>{
 const first=[45,50,54,59,63,66,70,73,76][i]
 return {title:'Chủ đề '+(8+i)+' · '+name,lessons:rows.map(([page,title='Luyện tập chung'],j)=>({id:first+j,title:'Bài '+(first+j)+'. '+title+' · tr. '+page}))}
})
function second(n,hard){
 const review={49:[45,46,47,48],53:[50,51,52],58:[54,55,56,57],62:[59,60,61],65:[63,64],69:[66,67,68],72:[70,71],76:[45,46,48,59,60,61],77:[63,64],78:[70,71],79:[50,51,52,66,67,68],80:[73,74,75],81:[76,77,78,79,80]}
 if(review[n])return second(pick(review[n]),hard)
 function ask(question,answer,choices,hint,visual){
  const options=shuffle(choices.map(String))
  return {question,options,correctIndex:options.indexOf(String(answer)),hint,visual}
 }
 function count(question,v,hint,unit='',step=1,visual){
  const choices=[v,...shuffle([-2,-1,1,2,3,4].map(k=>v+k*step).filter(x=>x>=0)).slice(0,3)]
  return ask(question,v+unit,choices.map(x=>x+unit),hint,visual)
 }
 const base=n>=59?10000:1000,a=rand(2,9),b=rand(2,9),x=[54,55,63,64].includes(n)?rand(4*base+10,6*base):rand(base,9*base),y=rand(base,4*base)
 if(n===45||n===59){
  const k=rand(0,String(base).length-1),p=10**k,place=['đơn vị','chục','trăm','nghìn','chục nghìn'][k]
  const d=Math.floor(x/p)%10
  if(rand(1,4)===1){
   const limit=base*10,part=rand(1,hard?999:99)
   return count('Cần cộng thêm bao nhiêu vào '+(limit-part)+' để được '+limit+'?',part,'Lấy số tròn lớn hơn trừ đi số đã cho.')
  }
  if(hard){
   const start=x+2*p>base*10?x-2*p:x-p
   return ask('Cộng thêm 1 đơn vị ở hàng '+place+' vào số '+x+' thì được số nào?',x+p,[start,start+p,start+2*p,start+3*p],'Mỗi đơn vị của hàng '+place+' có giá trị '+p+'.')
  }
  return ask('Chữ số hàng '+place+' của '+x+' là chữ số nào?',d,[d,...shuffle([0,1,2,3,4,5,6,7,8,9].filter(t=>t!==d)).slice(0,3)],'Đếm từ phải sang trái, bắt đầu từ hàng đơn vị.')
 }
 if(n===46||n===60){
  const set=shuffle([x,x+rand(1,9),x+rand(10,99),x+rand(100,999)])
  const high=pick([true,false]),sorted=[...set].sort((u,v)=>high?v-u:u-v)
  return ask('Trong các số '+set.join(', ')+', số nào '+(high?'lớn':'nhỏ')+(hard?' thứ hai':' nhất')+'?',sorted[+hard],set,'So sánh lần lượt các chữ số cùng hàng từ trái sang phải rồi sắp xếp.')
 }
 if(n===47){
  const romans='I II III IV V VI VII VIII IX X XI XII XIII XIV XV XVI XVII XVIII XIX XX'.split(' ')
  const v=rand(2,20),k=rand(1,v-1),opts=[v,...shuffle(romans.map((_,i)=>i+1).filter(i=>i!==v)).slice(0,3)]
  const hint='I là 1, V là 5, X là 10. Chú ý IV là 4 và IX là 9.'
  if(hard)return ask(romans[v-k-1]+' + '+k+' = ? (Viết bằng số La Mã)',romans[v-1],opts.map(i=>romans[i-1]),hint+' Đổi số rồi cộng.')
  return pick([true,false])?ask('Số La Mã '+romans[v-1]+' chỉ số nào?',v,opts,hint):ask('Viết '+v+' bằng số La Mã.',romans[v-1],opts.map(i=>romans[i-1]),hint)
 }
 if(n===48||n===61){
  const p=pick(n===48?[10,100]:[1000,10000]),place={10:'chục',100:'trăm',1000:'nghìn',10000:'chục nghìn'}[p]
  const v=Math.round(x/p)*p,start=Math.max(0,Math.min(v-rand(0,3)*p,10*base-3*p))
  return ask('Làm tròn '+(hard?'tổng của '+(x-b)+' và '+b:x)+' đến hàng '+place+'.',v,[start,start+p,start+2*p,start+3*p],'Xét chữ số ngay bên phải hàng cần làm tròn. Từ 5 trở lên thì làm tròn lên.')
 }
 if(n===50){
  const s=rand(10,40)
  if(hard)return count('Khu vườn hình chữ nhật dài '+(s+a)+' m, rộng '+s+' m. Chừa cổng rộng '+b+' m, cần bao nhiêu mét hàng rào?',4*s+2*a-b,'Tính chu vi rồi trừ chiều rộng cổng.',' m')
  const [shape,sides]=pick([['tam giác',[s,s+1,s+2]],['tứ giác',[s,s+1,s+2,s+3]],['hình chữ nhật',[s+a,s,s+a,s]],['hình vuông',[s,s,s,s]]])
  return count('Tính chu vi '+shape+' có các cạnh lần lượt dài '+sides.join(' cm, ')+' cm.',sides.reduce((u,v)=>u+v),'Cộng độ dài tất cả các cạnh.',' cm')
 }
 if(n===51){
  const cut=hard?rand(1,a-1):0
  return count('Mỗi ô có diện tích 1 cm². Phần tô màu trong lưới '+a+' cột, '+b+' hàng'+(cut?', có '+cut+' ô trắng':'')+' rộng bao nhiêu?',a*b-cut,'Đếm số ô trong từng hàng, chỉ tính những ô đã tô màu.',' cm²',1,['grid',a,b,cut])
 }
 if(n===52){
  const w=rand(4,25),l=pick([w,w+a])
  const shape=l===w?'hình vuông cạnh '+w+' cm':'hình chữ nhật dài '+l+' cm, rộng '+w+' cm'
  return count('Một tấm bìa '+shape+(hard?' được cắt đi một miếng rộng '+b+' cm². Phần còn lại':'')+' có diện tích bao nhiêu?',l*w-(hard?b:0),'Nhân hai kích thước rồi trừ diện tích đã cắt nếu có.',' cm²')
 }
 if([54,55,63,64].includes(n)){
  const plus=n===54||n===63
  if(hard)return count('Kho có '+x+' cuốn vở, '+(plus?'nhập thêm ':'xuất đi ')+y+' cuốn rồi tặng '+a+' cuốn. Kho còn bao nhiêu cuốn?',x+(plus?y:-y)-a,'Tính số vở sau lần nhập hoặc xuất, rồi trừ số đã tặng.',' cuốn',10)
  return count(x+(plus?' + ':' − ')+y+' = ?',plus?x+y:x-y,'Đặt tính thẳng hàng rồi tính từ phải sang trái.','',pick([1,10,100]))
 }
 if([56,57,70,71].includes(n)){
  const t=rand(base,Math.floor((base*10-1)/a))
  if(n===56||n===70)return count(hard?'Có '+a+' thùng, mỗi thùng '+t+' chiếc bút. Đã bán '+b+' chiếc. Còn mấy chiếc?':t+' × '+a+' = ?',t*a-(hard?b:0),'Nhân từ phải sang trái, nhớ chuyển sang hàng tiếp theo. Nếu đã bán bút thì trừ số bút bán đi.')
  const r=hard?rand(1,a-1):0,q=Math.max(Math.ceil(base/a),Math.floor(x/a))
  return count(hard?'Có '+(q*a+r)+' quả cam, xếp mỗi hộp '+a+' quả. Xếp được nhiều nhất bao nhiêu hộp đầy?':q*a+' : '+a+' = ?',q,'Chia từ trái sang phải. Số dư phải nhỏ hơn số chia.')
 }
 if(n===66||n===67){
  if(pick([true,false])){
   const m=rand(1,12),days=new Date(Date.UTC(2025,m,0)).getUTCDate(),day=rand(1,days-7)
   return count(hard?'Hôm nay là ngày '+day+' tháng '+m+' năm 2025. Không tính hôm nay, còn mấy ngày nữa là hết tháng?':n===66?'Tháng '+m+' năm 2025 có bao nhiêu ngày?':'Một tuần sau ngày '+day+' tháng '+m+' năm 2025 là ngày bao nhiêu trong tháng đó?',hard?days-day:n===66?days:day+7,'Một tuần có 7 ngày. Tháng 2 năm 2025 có 28 ngày, tháng 4, 6, 9 và 11 có 30 ngày, các tháng còn lại có 31 ngày.',!hard&&n===67?'':' ngày')
  }
  const time=rand(360,629),delta=hard?rand(10,55):0
  const fmt=t=>Math.floor(t/60)+' giờ '+t%60+' phút'
  const result=time+delta
  return ask('Đồng hồ dưới đây'+(hard?' đang chỉ giờ bắt đầu đọc sách. Sau '+delta+' phút, em đọc xong lúc mấy giờ?':' đang chỉ mấy giờ?'),fmt(result),[result,result+5,result-5,result+30].map(fmt),'Kim ngắn chỉ giờ, kim dài chỉ phút. Mỗi khoảng giữa hai số liên tiếp là 5 phút.',['clock',time])
 }
 if(n===68){
  const price=rand(1,19)*1000,qty=rand(1,5),total=qty*price
  return count(hard?'Mua '+qty+' quyển vở giá '+price+' đồng mỗi quyển. Trả 100 000 đồng, em nhận lại bao nhiêu?':'Có '+a+' tờ 5 000 đồng và '+b+' tờ 2 000 đồng. Tổng cộng có bao nhiêu tiền?',hard?100000-total:5000*a+2000*b,hard?'Tính tiền mua vở rồi lấy tiền đã trả trừ đi số đó.':'Nhân từng mệnh giá với số tờ rồi cộng lại.',' đồng',1000)
 }
 if(n===74){
  const red=rand(2,20),green=rand(2,20)
  const bag='Túi chỉ có '+red+' viên bi đỏ và '+green+' viên bi xanh. '
  if(hard)return count(bag+'Lấy ít nhất bao nhiêu viên, không bỏ lại, để chắc chắn có bi xanh?',red+1,'Hãy nghĩ đến trường hợp lấy hết bi đỏ trước.',' viên')
  const colors=shuffle(['đỏ','xanh','vàng','tím']),[u,v,w]=colors
  const possible=pick([true,false])
  const yes=['Hai viên '+u,'Hai viên '+v,'Một viên '+u+' và một viên '+v]
  const no=['Hai viên '+w,'Một viên '+u+' và một viên '+w,'Một viên '+v+' và một viên '+w]
  const answer=pick(possible?yes:no)
  return ask('Túi chỉ có '+red+' viên bi '+u+' và '+green+' viên bi '+v+'. Lấy cùng lúc hai viên. Kết quả nào '+(possible?'có thể':'không thể')+' xảy ra?',answer,[answer,...(possible?no:yes)],'Đối chiếu màu và số lượng bi trong túi.')
 }
 if(n===75&&pick([true,false])){
  const tags=Array.from({length:12},()=>pick(['cam','ổi','lê']))
  const total=tags.filter(t=>t==='ổi'||hard&&t==='cam').length
  return count('Các bạn ghi lại loại quả yêu thích như sau: '+tags.join(', ')+'. Có bao nhiêu bạn chọn '+(hard?'ổi hoặc cam':'ổi')+'?',total,'Gạch một dấu cho mỗi lần xuất hiện của từng loại quả rồi đếm các dấu.',' bạn')
 }
 const values=[rand(10,35),rand(10,35),rand(10,35)]
 const names=['An','Bình','Chi'],i=rand(0,2),j=(i+1)%3
 const pair=names[i]+' và '+names[j]
 const context=n===75?'Lớp ghi lại số chai nhựa mỗi bạn thu gom trong ngày ':'Bảng ghi số trang mỗi bạn đọc trong ngày '
 return count(context+rand(1,28)+'. '+(hard?pair+' chênh nhau bao nhiêu':n===75?pair+' thu gom tổng cộng bao nhiêu':names[i]+' đọc bao nhiêu')+(n===75?' chai?':' trang?'),hard?Math.abs(values[i]-values[j]):n===75?values[i]+values[j]:values[i],hard?'Tìm hai số tương ứng rồi lấy số lớn trừ số bé.':'Tìm cột của từng bạn được hỏi. Nếu hỏi tổng, hãy cộng các số đó.','',1,['data',...values])
}
function drawSecond([kind,a,b,c]){
 if(kind==='data')return '<table style="margin:auto;text-align:center;width:min(100%,360px)"><tr><th>An</th><th>Bình</th><th>Chi</th></tr><tr><td>'+a+'</td><td>'+b+'</td><td>'+c+'</td></tr></table>'
 if(kind==='grid'&&a>=2&&a<=9&&b>=2&&b<=9)return '<svg role="img" aria-label="Lưới ô vuông" style="display:block;margin:auto;max-width:100%" width="'+(24*a+2)+'" height="'+(24*b+2)+'">'+Array.from({length:a*b},(_,i)=>'<rect x="'+(1+i%a*24)+'" y="'+(1+Math.floor(i/a)*24)+'" width="24" height="24" fill="'+(i<a*b-c?'#8cdaca':'white')+'" stroke="#17635c"/>').join('')+'</svg>'
 if(kind!=='clock')return ''
 const hand=(angle,length,width,color)=>'<path d="M0 0 V-'+length+'" transform="rotate('+angle+')" stroke="'+color+'" stroke-width="'+width+'" stroke-linecap="round"/>'
 return '<svg role="img" aria-label="Mặt đồng hồ" style="display:block;margin:auto;width:190px" viewBox="-102 -102 204 204"><circle r="99" fill="white" stroke="#17635c" stroke-width="3"/>'+Array.from({length:60},(_,i)=>'<path d="M0 -98 V-'+(i%5?94:90)+'" stroke="#17354a" transform="rotate('+i*6+')"/>'+(i%5?'':'<text text-anchor="middle" x="'+77*Math.sin(i*Math.PI/30)+'" y="'+(6-77*Math.cos(i*Math.PI/30))+'" font-size="16">'+(i/5||12)+'</text>')).join('')+hand(a/2,49,7,'#17354a')+hand(a*6,88,3,'#bc4620')+'<circle r="5" fill="#17354a"/></svg>'
}
const hasBook=()=>[3,5].includes(st.grade)
const contents=()=>st.grade===5?GradeFive.toc:[...toc3,...toc32]
const bookTitle=()=>'Toán '+st.grade+' · Kết nối tri thức'

const rand=(a,b)=>a+Math.floor(Math.random()*(b-a+1)),pick=a=>a[rand(0,a.length-1)]
function sample(n,hard){
 if(n>=45)return second(n,hard)
 const mixed={7:[16,17,30],8:[1,2,3,4,5,6,7],15:[9,10,11,12,13,14],22:[16,17,18,19,20,21],29:[23,24,25,26,27,28],34:[30,31,32,33],35:[30,31,32,33],40:[36,37,38,39],41:[23,26,36,37],42:[38],43:[7,22,35],44:[8,15,22,29,35,40]}
 if(mixed[n])return sample(pick(mixed[n]),hard)
 let a=rand(2,9),b=rand(2,9),c=rand(1,9),x=rand(105,450),y=rand(11,99),k=hard?c:0
 function make(question,value,hint,unit=''){
  const values=new Set([value])
  for(const delta of shuffle([-1,1,2,-2,5,-5,10,-10,3,4]))if(value+delta>=0&&values.size<4)values.add(value+delta)
  const options=shuffle([...values]).map(v=>String(v)+unit)
  return {question,options,correctIndex:options.indexOf(String(value)+unit),hint}
 }
 if(n===1)return hard?make('Số liền trước của '+(x+y)+' giảm đi '+y+' đơn vị là số nào?',x-1,'Tìm số liền trước rồi mới trừ.'):make('Số gồm '+a+' trăm, '+b+' chục và '+c+' đơn vị là số nào?',100*a+10*b+c,'Viết lần lượt các chữ số hàng trăm, chục, đơn vị.')
 if(n===2)return make(hard?'Kho có '+x+' kg gạo, nhập thêm '+y+' kg rồi bán '+a+' kg. Còn bao nhiêu ki-lô-gam?':x+' + '+y+' = ?',x+y-(hard?a:0),hard?'Cộng số gạo nhập vào rồi trừ số bán đi.':'Cộng từ hàng đơn vị, nhớ chuyển chục khi cần.')
 if(n===3)return make('Tìm số còn thiếu: □ + '+y+(hard?' − '+a:'')+' = '+(x+y-(hard?a:0)),x,hard?'Cộng lại phần đã trừ trước khi tìm số hạng.':'Lấy tổng trừ số hạng đã biết.')
 if([4,5,6,9,10,11,12].includes(n)){
  const m=n===4?pick([2,5]):n<=6?n-2:n-3,t=rand(1,10)
  if(hard)return make('Có '+t+' hộp, mỗi hộp '+m+' viên bi. An cho bạn '+c+' viên sau khi được tặng thêm '+y+' viên. An còn mấy viên?',t*m+y-c,'Tìm số bi trong các hộp, cộng phần nhận thêm rồi trừ phần cho đi.')
  return pick([true,false])?make(m+' × '+t+' = ?',m*t,'Cộng '+m+' với chính nó theo số nhóm đã cho.'):make((m*t)+' : '+m+' = ?',t,'Tìm số nhân với '+m+' để được số bị chia.')
 }
 if(n===13)return make('Tìm □: '+a+' × □'+(hard?' + '+c:'')+' = '+(a*b+k),b,'Tìm tích trước, sau đó chia cho thừa số đã biết.')
 if(n===14)return make('Có '+a*b+' quả cam. Lấy một phần '+['','','hai','ba','tư','năm','sáu','bảy','tám','chín'][a]+' số cam. '+(hard?'Còn lại':'Đã lấy')+' mấy quả?',hard?a*b-b:b,'Chia đều thành '+a+' phần. Mỗi phần có bao nhiêu quả?')
 if(n===16||n===17){
  const m=rand(2,49)
  return n===16?make('M là trung điểm AB. '+(hard?'AM dài '+m+' cm. Tính AB.':'AB dài '+2*m+' cm. Tính AM.'),hard?2*m:m,'Hai đoạn AM và MB dài bằng nhau.',' cm'):make('Hình tròn có '+(hard?'đường kính '+2*m+' cm. Bán kính bằng bao nhiêu?':'bán kính '+m+' cm. Đường kính bằng bao nhiêu?'),hard?m:2*m,'Đường kính bằng hai lần bán kính.',' cm')
 }
 if([18,19,20,21].includes(n)){
  const m=rand(1,25),name={18:'góc vuông',19:'cạnh',20:'đoạn thẳng',21:'mặt'}[n],shape=n===21?'khối lập phương':n===19?'hình tam giác':'hình vuông',u=n===21?6:n===19?3:4
  return make('Có '+m+' '+shape+' rời nhau.'+(hard?' Vẽ thêm '+c+' hình cùng loại.':'')+' Tất cả có bao nhiêu '+name+'?',(m+k)*u,'Đếm số '+name+' của một hình rồi nhân số hình.')
 }
 if([23,24,36].includes(n)){
  const m=n===36?rand(100,Math.floor(999/a)):n===23?rand(10,Math.floor(100/a)):b
  return make(n===24?'Gấp '+m+' lên '+a+' lần'+(hard?', sau đó thêm '+c:'')+' thì được bao nhiêu?':hard?'Mỗi hộp có '+m+' hạt. Có '+a+' hộp và '+c+' hạt lẻ. Tất cả có mấy hạt?':m+' × '+a+' = ?',m*a+k,'Nhân số lượng một nhóm với số nhóm trước.')
 }
 if(n===25){let r=rand(0,a-1),m=a*rand(2,10)+r;return make(m+' chia cho '+a+' có số '+(hard?'dư':'thương')+' bằng bao nhiêu?',hard?r:Math.floor(m/a),'Tìm tích lớn nhất của '+a+' không vượt quá '+m+'.')}
 if([26,27,37,39].includes(n)){
  const m=n===37?rand(51,105):n===26?rand(5,Math.floor(99/a)):rand(5,11)
  return make(n===39?'An có '+a+' nhãn vở. Bình có '+(m*a-k)+' nhãn vở'+(hard?' và nhận thêm '+k+' nhãn vở':'')+'. Số nhãn vở của Bình gấp mấy lần của An?':n===27?'Giảm '+a*m+' đi '+a+' lần'+(hard?', sau đó thêm '+k:'')+' thì được bao nhiêu?':hard?'Chia đều '+a*m+' quyển vở cho '+a+' bạn. Mỗi bạn được thêm '+k+' quyển. Mỗi bạn có bao nhiêu quyển?':a*m+' : '+a+' = ?',m+(n===39?0:k),'Chia số lớn cho số bé để tìm số lần hoặc phần bằng nhau.')
 }
 if(n===28)c=Math.min(c,a*b)
 if(n===28)return make("Mai có "+a+" hộp, mỗi hộp "+b+" viên bi. Mai "+(hard?"cho bạn "+c+" viên":"nhận thêm "+c+" viên")+". Mai còn bao nhiêu viên?",a*b+(hard?-c:c),"Tính tổng số bi trong các hộp trước.")
 if(n===38)return make((hard?'('+a+' + '+b+') × '+c:a+' + '+b+' × '+c)+' = ?',hard?(a+b)*c:a+b*c,'Tính trong ngoặc trước. Nếu không có ngoặc, nhân trước khi cộng.')
 if(n===30)return make(y+' cm '+a+' mm'+(hard?' bớt đi '+c+' mm':'')+' bằng bao nhiêu mi-li-mét?',10*y+a-k,'Đổi từng xăng-ti-mét thành 10 mi-li-mét.',' mm')
 if(n===33)return make('Sáng nay nhiệt độ là '+(15+a)+' °C. Buổi trưa tăng '+b+' °C.'+(hard?' Buổi chiều giảm '+c+' °C.':'')+' Nhiệt độ lúc '+(hard?'chiều':'trưa')+' là bao nhiêu?',15+a+b-k,'Tăng thì cộng, giảm thì trừ.',' °C')
 let unit=n===31?' g':' ml'
 return make('Một '+(n===31?'túi đường nặng ':'chai nước chứa ')+y+unit+'. '+a+' '+(n===31?'túi':'chai')+' như vậy'+(hard?' và thêm '+k+unit:'')+' có tổng cộng bao nhiêu?',y*a+k,'Tìm tổng của các phần bằng nhau trước.',unit)
}
function banner(){
 if(!hasBook()&&!Access.adult())return ''
 return '<section class="panel line wrap" style="margin-top:18px;background:#e7f7f3"><div><h3>'+(hasBook()?bookTitle():'Soạn đề lớp '+st.grade)+'</h3><small>'+(hasBook()?(st.grade===5?'Tập 2 · 6 chủ đề · 40 bài':'Tập 1 và 2 · 16 chủ đề · 81 bài'):'Tạo bài tập từ tài liệu của bạn')+'</small></div><div class="btns">'+(hasBook()?btn('Luyện theo SGK','School.open()','primary'):'')+(Access.adult()?btn('Tạo đề bằng AI','School.open(true)'):'')+'</div></section>'
}
const palettes=[
 ['#0879bf','#2458c7','🧮'],['#07806e','#087654','✖️'],['#864ace','#6235bb','📐'],
 ['#ce6410','#b44219','💡'],['#cb4777','#ac2754','📏'],['#097c9c','#145797','🔢'],['#7153d9','#4938b7','🏆']
]
function open(ai=false){
 if(ai&&!Access.adult())return Access.login()
 if(!hasBook()&&!ai)return home()
 const toc=hasBook()?contents():[],scores=new Map()
 for(const x of mine()){
  if(x.retry||x.mode===4)continue
  const d=get(x.id),ids=d?.generated?.ids
  if(ids?.length===1&&grade(d.i)===st.grade&&!scores.has(ids[0]))scores.set(ids[0],Grade.mark(x))
 }
 const allLessons=toc.flatMap(t=>t.lessons)
 const next=allLessons.find(l=>!scores.has(l.id))
 const action=(i,id=0)=>'School.choose('+i+','+id+','+ai+')'
 const books=st.grade===3?[[1,0,7],[2,7,16]]:[[2,0,toc.length]]
 const cards=books.map(([vol,start,end])=>{
  const chapters=toc.slice(start,end),lessons=chapters.flatMap(t=>t.lessons)
  const done=lessons.filter(l=>scores.has(l.id)).length
  return `<section class="bookPart" id="book${vol}">
   <div class="line wrap bookHeading"><h2>Tập ${vol} <small>· Bài ${lessons[0].id}–${lessons.at(-1).id}</small></h2>
   <span>${done}/${lessons.length} bài đã nộp <progress value="${done}" max="${lessons.length}"></progress></span></div>
   <div class="bookGrid">${chapters.map((t,j)=>{
    const i=start+j,[a,b,emoji]=palettes[i%palettes.length]
    const tag=t.title.match(/^Chủ đề \d+/)[0],name=t.title.slice(tag.length).replace(/^[ :·]+/,'')
    return `<article style="--a:${a};--b:${b}">
     <div class="bookTop"><span aria-hidden="true">${emoji}</span><div><small>${esc(tag)} · ${t.lessons.length} bài</small><h3>${esc(name)}</h3></div></div>
     ${t.lessons.map(l=>{
      const [title,pg]=l.title.replace(/^Bài \d+\.\s*/,'').split(' · tr. ')
      const score=scores.get(l.id)
      return `<button class="bookLesson" data-id="${l.id}" data-name="${esc(title)}" onclick="${action(i,l.id)}"><b><span class="bookSR">Bài </span>${l.id}</b><span>${esc(title)}${pg?'<small>tr. '+esc(pg)+'</small>':''}</span>${score?'<strong title="Lần nộp gần nhất">'+esc(score)+'</strong>':'<i aria-hidden="true">›</i>'}</button>`
     }).join('')}
     ${btn('Ôn cả chủ đề',action(i),'bookAll')}
    </article>`
   }).join('')}</div></section>`
 }).join('')
 const tools=`<div class="panel stack bookTools">
  <div class="line wrap"><div><h2>${ai?'Soạn đề với AI · Lớp '+st.grade:bookTitle()}</h2>
  <small>Chọn bài theo thứ tự trong sách hoặc mở bất kỳ bài nào em muốn ôn.</small></div>
  ${!ai&&next?btn('Học bài '+next.id+' →',action(toc.findIndex(t=>t.lessons.includes(next)),next.id),'primary'):''}</div>
  <input id="bookSearch" type="search" placeholder="Tìm theo số bài hoặc tên bài…" aria-label="Tìm bài học" oninput="School.filter()">
  <div class="btns wrap">${btn('Tất cả bài','School.clearSearch()')}${books.map(([v])=>btn('Tập '+v,'School.jumpBook('+v+')')).join('')}
  ${btn('Ôn nhiều chủ đề',action(-1),'bookMix')+(!ai?btn('🏝️ Truy tìm kho báu','quest()'):'')}${ai?btn('Tài liệu riêng hoặc môn khác',action(-2)):''}</div>
  <div id="noBook" role="status" hidden>Chưa tìm thấy bài. Em thử nhập số bài hoặc từ khác nhé.</div></div>`
 page(0,back()+(toc.length?tools+cards:'')+'<dialog id="bookDialog" aria-labelledby="bookTitle"></dialog>')
 if(!toc.length)choose(-2,0,true)
}
function returnTo(id){
 open()
 const row=document.querySelector('.bookLesson[data-id="'+Number(id)+'"]')
 if(row){row.scrollIntoView({block:'center'});row.focus({preventScroll:true})}
}
function filter(){
 const clean=s=>s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/đ/g,'d').replace(/(\d)\s+(?=\d)/g,'$1').trim()
 const q=clean($('bookSearch').value),num=q.match(/^(?:bai\s*)?(\d+)$/)
 let hits=0
 for(const part of document.querySelectorAll('.bookPart')){
  for(const card of part.querySelectorAll('article')){
   const match=clean(card.querySelector('h3').textContent).includes(q)
   for(const row of card.querySelectorAll('.bookLesson')){
    row.hidden=num?+row.dataset.id!==+num[1]:!match&&!clean(row.dataset.name).includes(q)
    if(!row.hidden)hits++
   }
   card.hidden=!card.querySelector('.bookLesson:not([hidden])')
  }
  part.hidden=!part.querySelector('article:not([hidden])')
 }
 $('noBook').hidden=hits>0
}
function clearSearch(){$('bookSearch').value='';filter()}
function jumpBook(v){clearSearch();$('book'+v).scrollIntoView({block:'start'})}
function choose(c,lesson,ai){
 if(ai&&!Access.adult())return Access.login()
 const math=hasBook(),toc=math?contents():[],dialog=$('bookDialog')
 const heading=c===-2?'Tài liệu riêng hoặc môn khác':c===-1?'Ôn nhiều chủ đề':lesson?toc[c].lessons.find(l=>l.id===lesson).title:toc[c].title
 dialog.innerHTML='<div class="stack"><div class="line"><h2 id="bookTitle">'+esc(heading)+'</h2>'+btn('Đóng',math?"document.getElementById('bookDialog').close()":"home()")+'</div>'+
 (c===-1?'<div class="bookChecklist">'+toc.map((t,i)=>'<label class="practice"><input type="checkbox" name="sMix" value="'+i+'"> '+esc(t.title)+'</label>').join('')+'</div>':'')+
 '<div class="line wrap"><label>Mức độ<select id="level"><option>Cơ bản</option><option>Nâng cao</option></select></label><label>Số câu<select id="size"><option>5</option><option selected>10</option><option>15</option><option>20</option></select></label></div>'+
 (ai?'<label>Môn học<input id="sSubject" maxlength="65" value="'+(math?'Toán':'')+'"></label><label>Tên bài hoặc yêu cầu<textarea id="topic" maxlength="500" rows="2" placeholder="Ví dụ, tạo bài tương tự, thay số liệu"></textarea></label><label>Trích đoạn SGK · PDF hoặc TXT tối đa 5 MB<input id="sFile" type="file" accept=".txt,.pdf"></label><label>Nội dung tham khảo<textarea id="sText" rows="4" maxlength="6000" placeholder="Có thể dán nội dung thay cho tệp"></textarea></label><small>Chỉ gửi tài liệu được phép sử dụng, đã bỏ thông tin cá nhân. Khi tạo, Cloudflare xử lý tệp và dùng tối đa 6.000 ký tự đầu cùng yêu cầu. Có thể phát sinh chi phí Workers AI.</small>'+btn('Cài đặt Workers AI','Grade.workerOpen()'):'<small>Tạo trực tiếp trên thiết bị, không cần API. Sau khi nộp bài, em có thể xem gợi ý từng câu.</small>')+
 (!ai?Games.duelButtons(i=>'School.run(this,false,'+c+','+lesson+','+i+')'):'')+
 btn(ai?'Tạo bản nháp bằng Workers AI':'Tạo đề mới','School.run(this,'+ai+','+c+','+lesson+')','primary')+'<div role="status" id="sMsg"></div><div id="sPreview"></div></div>'
 dialog.oncancel=()=>{if(!math)home()}
 dialog.showModal()
}
function local(ids,size,hard){
 let recent=new Set(st.custom.filter(d=>d.generated).slice(-2).flatMap(d=>d.qs.map((q,i)=>q[4]+(typeof d.figures?.[i]?.[0]==='string'?JSON.stringify(d.figures[i]):''))))
 const used=new Set(),out=[],cycle=[]
 const pools=shuffle(contents().map(c=>shuffle(c.lessons.map(l=>l.id).filter(id=>ids.includes(id)))).filter(a=>a.length))
 if(!pools.length)throw Error('Chưa chọn bài.')
 while(pools.some(a=>a.length))for(const pool of pools)if(pool.length)cycle.push(pool.pop())
 for(let i=0;i<size;i++){
  let n=cycle[i%cycle.length]
  for(let j=0;j<450;j++){
   let q=st.grade===5?GradeFive.generate(n,hard):sample(n,hard)
   const key=q.question+(q.visual?JSON.stringify(q.visual):'')
   if(used.has(key)||j<100&&recent.has(key))continue
   used.add(key);out.push(q);break
  }
 }
 return out
}
async function storeSet(rows,name,label,generated,owner,game){
 const id=String(Date.now()),i=[...subjects(),...st.custom.filter(d=>grade(d.i)===st.grade).map(d=>d.i)].find(x=>norm(subject(x))===norm(name))??st.grade*100+1+st.custom.filter(d=>grade(d.i)==st.grade).length
 const changes={},qs=await Promise.all(rows.map(async(q,j)=>{
  let v=q.options[q.correctIndex];changes[id+'_'+j]=v
  return [String(j+1),await Access.digest(id,j,v),q.options,'',q.question]
 }))
 if(st!==owner||generated.ai&&!Access.adult())return
 const d={i,id,subject:name,title:label,generated,figures:rows.map(q=>q.visual||(q.net?1:q.pie)),hints:rows.map(q=>q.hint),qs}
 st.custom.push(d)
 try{if(Access.adult())await Access.commit(changes);else await Accounts.write(st)}
 catch(e){owner.custom=owner.custom.filter(x=>x!==d);throw e}
 if(get(id)&&st===owner&&grade(d.i)===st.grade){
  if(game)start(id,generated.quest?4:3,null,false,game)
  else setup(id)
 }
}
async function run(button,ai,c,lesson,opponent){
 const toc=contents(),owner=st,msg=$('sMsg'),preview=$('sPreview'),size=+$('size').value,level=opponent==null?$('level').value:opponent?'Nâng cao':'Cơ bản'
 const chapters=c===-1?[...document.querySelectorAll('[name=sMix]:checked')].map(x=>+x.value):c>=0?[c]:[]
 if(c===-1&&!chapters.length)return msg.textContent='Hãy chọn ít nhất một chủ đề.'
 const ids=lesson?[lesson]:chapters.flatMap(i=>toc[i].lessons.map(l=>l.id))
 const topic=lesson?toc[c].lessons.find(l=>l.id===lesson).title:chapters.map(i=>toc[i].title).join(', ')
 const name=ai?$('sSubject').value.trim():'Toán',detail=ai?$('topic').value.trim():''
 const label=(topic||detail||name).slice(0,100)+' · '+level+(ai?' · AI':'')
 if(!name||ai&&ids.length&&norm(name)!=='toán')return msg.textContent='Nhập môn học. Với môn khác ở lớp này, chọn “Tài liệu riêng hoặc môn khác”.'
 button.disabled=true;preview.innerHTML='';msg.textContent='Đang tạo đề…'
 try{
  if(!ai)return await storeSet(local(ids,size,level==='Nâng cao'),name,label,{ai,ids,size,level},owner,opponent==null?null:Games.rival(opponent))
  if(!Access.adult()||!Grade.workerOn())return msg.textContent='Hãy cài đặt Workers AI bằng mã chấm bài trước khi tạo.'
  const file=$('sFile').files[0],rows=[]
  let source=$('sText').value.trim()
  if(file){
   if(file.size>5242880||!/[.](txt|pdf)$/i.test(file.name))throw Error('Chọn PDF hoặc TXT tối đa 5 MB.')
   const content=/[.]pdf$/i.test(file.name)?(await Grade.study('extract',file)).text:await file.text()
   if(!content?.trim())throw Error('Không đọc được tài liệu. Hãy dán văn bản.')
   source=(source+'\n'+content).trim().slice(0,6000)
  }
  if(!topic&&!detail&&!source)throw Error('Hãy chọn bài hoặc cung cấp tài liệu.')
  for(let j=0;j<size;j+=5){
   if(!msg.isConnected||!Access.adult()||owner!==st)return
   msg.textContent='Đang soạn câu '+(j+1)+' đến '+(j+5)+'…'
   const r=await Grade.study('study',{grade:owner.grade,name,topic:lesson&&owner.grade===3&&lesson>=45?toc[c].title+' · '+topic:topic,detail,level,source,avoid:rows.map(q=>q.question.slice(0,120))})
   for(let q of r.items)if(!rows.some(v=>norm(v.question)===norm(q.question)))rows.push(q)
  }
  if(!msg.isConnected||!Access.adult()||owner!==st)return
  msg.textContent='Có '+rows.length+' câu khác nhau. Hãy kiểm tra đáp án và loại bỏ gợi ý làm lộ kết quả trước khi lưu.'
  preview.innerHTML='<form class="stack">'+rows.map((q,j)=>'<section class="panel stack"><b>Câu '+(j+1)+'</b><textarea required rows="3">'+esc(q.question)+'</textarea>'+q.options.map((v,k)=>'<label class="row"><input type="radio" name="correct'+j+'" value="'+k+'" '+(k===q.correctIndex?'checked':'')+'>'+('ABCD'[k])+'. <input required type="text" value="'+esc(v)+'"></label>').join('')+'<label>Gợi ý<textarea required>'+esc(q.hint)+'</textarea></label></section>').join('')+'<button class="primary">Duyệt và lưu đề</button></form>'
  preview.firstChild.onsubmit=async e=>{
   e.preventDefault()
   if(!Access.adult()||owner!==st)return
   let edited=[...preview.querySelectorAll('section')].map(el=>({question:el.querySelector('textarea').value.trim(),options:[...el.querySelectorAll('input[type=text]')].map(x=>x.value.trim()),correctIndex:+el.querySelector(':checked').value,hint:el.querySelectorAll('textarea')[1].value.trim()}))
   if(edited.some(q=>!q.question||!q.hint||q.options.some(o=>!norm(o))||new Set(q.options.map(norm)).size!==4))return alert('Hãy điền đầy đủ và chọn bốn phương án khác nhau.')
   e.target.lastChild.disabled=true
   try{await storeSet(edited,name,label,{ai},owner)}catch{alert('Không thể lưu đề.');e.target.lastChild.disabled=false}
  }
  msg.scrollIntoView()
 }catch(e){msg.textContent=ai?e.message:'Chưa lưu được đề, hãy kiểm tra bộ nhớ.'}
 finally{button.disabled=false}
}
function hint(d,j){return d.hints?.[j]?'<details class="note"><summary style="cursor:pointer">💡 Gợi ý cách giải</summary><p>'+esc(d.hints[j])+'</p></details>':''}
async function again(id){
 const d=get(id),cfg=d.generated
 if(grade(d.i)!==st.grade||!hasBook()||cfg?.ai||!cfg?.ids)return home()
 try{await storeSet(local(cfg.ids,cfg.size,cfg.level==='Nâng cao'),'Toán',d.title,cfg,st)}
 catch{alert('Không tạo được đề mới. Hãy kiểm tra bộ nhớ.')}
}
function figure(d,j){
 const f=d.figures?.[j]
 if(Array.isArray(f)&&typeof f[0]==='string'&&f.slice(1).every(Number.isInteger))return drawSecond(f)
 if(f===1)return '<svg style="display:block;margin:auto;width:190px;height:144px" viewBox="0 0 164 124" aria-label="Hình khai triển khối lập phương" role="img">'+[[1,0],[0,1],[1,1],[2,1],[3,1],[1,2]].map(([x,y])=>'<rect width="40" height="40" x="'+(2+x*40)+'" y="'+(2+y*40)+'" stroke="#17635c" fill="#b6eee0" stroke-width="2"/>').join('')+'</svg>'
 if(!Array.isArray(f)||f.length!==2||!f.every(Number.isInteger))return ''
 const [p,r]=f
 return '<div class="row wrap"><div aria-hidden="true" style="width:136px;height:136px;border-radius:50%;background:conic-gradient(#3165bd '+p+'%,#188768 0 '+(p+r)+'%,#fbac39 0)"></div><div>🔵 Đọc sách '+p+'%<br>🟢 Bơi '+r+'%<br>🟠 Vẽ</div></div>'
}
return {open,choose,run,banner,hint,again,figure,contents,local,storeSet,returnTo,filter,clearSearch,jumpBook}
})()
