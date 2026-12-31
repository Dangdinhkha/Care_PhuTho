'use strict';
const DEMMAU=['#348575', '#3d905f', '#45994a', '#69a34e', '#8aab56', '#a7b25b', '#bab061', '#c3a46c', '#d6b196', '#eacfc8'];
const $=s=>document.querySelector(s),so=(v,n=0)=>v==null||isNaN(v)?'–':Number(v).toLocaleString('vi-VN',{minimumFractionDigits:n,maximumFractionDigits:n});
const esc=s=>String(s??'–').replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const XA=['Quy Đức','Thượng Cốc','Quyết Thắng'];
// sườn đổ thẳng vào hồ gồm nhiều mảnh, không có một đỉnh lũ chung
D.tlv.features.forEach(f=>{if(f.properties.ma==='QĐ-VH')for(const k in f.properties)if(k.startsWith('Qmax'))f.properties[k]=null});
const XANH=['#d6eaf5','#a5cfe6','#66abd1','#2f7fb3','#0d4f82'],
CD={
 khong:{t:'Không tô màu',g:'Chọn chuyên đề để xem nguồn nước, mưa, địa hình, thảm phủ hoặc dân số.'},
 Q_1th_P95:{n:'Nguồn nước',t:'Dòng chảy tháng kiệt P = 95%',l:'tlv',b:[.03,.05,.15,.5],m:XANH,d:'m³/s',s:2,g:'Lưu lượng tháng nhỏ nhất tại cửa ra, tần suất bảo đảm 95%. TCVN 13615:2022, phụ lục tham khảo.'},
 M_1th:{n:'Nguồn nước',t:'Mô đun dòng chảy tháng kiệt',l:'tlv',b:[5.5,6.5,7.5],m:['#f6e8c3','#c7e3df','#5ab4ac','#01665e'],d:'l/s/km²',s:1,g:'Lượng nước tháng kiệt trên mỗi km², trung bình nhiều năm. Trị số thấp nghĩa là ít nước mùa kiệt.'},
 W0:{n:'Nguồn nước',t:'Tổng lượng dòng chảy năm',l:'tlv',b:[6,15,50,150],m:XANH,d:'triệu m³/năm',s:1,g:'Tại cửa ra, từ mô đun dòng chảy năm của MapBase (không thuộc TCVN 13615).'},
 Qmax1:{n:'Nguồn nước',t:'Đỉnh lũ thiết kế P = 1%',l:'tlv',b:[150,300,600,1000],m:['#efe3f3','#d0b3dc','#a97fc0','#7b4a9b','#4a1a6b'],d:'m³/s',s:0,g:'TCVN 13615:2022. Với diện tích từ 100 km² trở xuống chỉ để tham khảo.'},
 kb:{n:'Kịch bản nguồn nước 2026–2027',t:'Xã có nguy cơ thiếu nước',q:[['#b2432f','Đã thiếu nước 2025–2026, tiếp tục có nguy cơ'],['#f2a65a','Mới có nguy cơ mùa cạn 2026–2027'],['#8a5cc0','Lưu vực sông Mã: có nguy cơ vào tháng 2, 5, 6/2027']],g:'Đỏ và cam: Quyết định 4265/QĐ-BNNMT, các xã ở Phú Thọ và Sơn La. Tím: Quyết định 4647/QĐ-BNNMT, các xã ở Phú Thọ và Thanh Hóa. Tân Lạc có tên trong cả hai.'},
 nam:{n:'Mưa vệ tinh, trung bình 1998–2025',t:'Mưa năm',l:'mua',b:[1700,1750,1800,1850,1900],m:['#eef6d6','#c9e8b5','#7fcdbb','#41a5c4','#2368ad','#0c2c72'],d:'mm',s:0,g:'GPM IMERG. Mỗi ô khoảng 11 km.'},
 kho:{n:'Mưa vệ tinh, trung bình 1998–2025',t:'Mưa mùa khô, tháng 11–4',l:'mua',b:[220,230,240,250,270],m:['#eef6d6','#c9e8b5','#7fcdbb','#41a5c4','#2368ad','#0c2c72'],d:'mm',s:0,g:'GPM IMERG. Mỗi ô khoảng 11 km.'},
 h1:{n:'Mưa vệ tinh, trung bình 1998–2025',t:'Mưa tháng 1–6',l:'mua',b:[620,640,660,680,700],m:['#eef6d6','#c9e8b5','#7fcdbb','#41a5c4','#2368ad','#0c2c72'],d:'mm',s:0,g:'GPM IMERG. Mỗi ô khoảng 11 km.'},
 dem:{n:'Tự nhiên và dân cư',t:'Địa hình',a:1,q:LVL(),g:'Độ cao mặt đất (m), Copernicus DEM 30 m.'},
 doc:{n:'Tự nhiên và dân cư',t:'Độ dốc',a:1,q:[['#ffffe5','0–3°'],['#fee391','3–8°'],['#fec44f','8–15°'],['#fe9929','15–25°'],['#cc4c02','25–35°'],['#662506','trên 35°']],g:'Tính từ Copernicus DEM 30 m.'},
 phu:{n:'Tự nhiên và dân cư',t:'Thảm phủ',a:1,q:[['#1b7a2f','Cây thân gỗ (rừng, cây lâu năm)'],['#f3ee7a','Đồng cỏ, trảng cỏ'],['#e377c2','Đất trồng trọt'],['#d62728','Đất xây dựng, khu dân cư'],['#b0a99f','Đất trống'],['#2f7fd1','Mặt nước']],g:'ESA WorldCover 2021, 10 m.'},
 dan:{n:'Tự nhiên và dân cư',t:'Dân số',a:1,q:[['#fdbb84','dưới 3'],['#fc8d59','3–6'],['#ef6548','6–12'],['#b30000','12–25'],['#5c0000','trên 25']],g:'Số người trong mỗi ô 30 m, HRSL. Nơi không tô màu là không có người ở.'}};
function LVL(){const c=DEMMAU,l=[0,50,100,200,300,400,600,800,1000,1200];return c.map((m,i)=>[m,i<9?`${so(l[i])}–${so(l[i+1])}`:'trên 1.200'])}
const LOP={xa:['Ranh giới ba xã',1,'#d7191c'],lancan:['Xã lân cận',0,'#6b6b6b'],song:['Mạng lưới sông, suối',1,'#1f6fb5'],ho:['Hồ chứa lớn lân cận',1,'#0a7fd0'],khe:['Khe suối trích từ DEM',0,'#7fb9dd'],cuara:['Cửa ra tiểu lưu vực',0,'#111'],tram:['Trạm khí tượng thủy văn',1,'']};
const TR={'Khí tượng':'#e08214','Thủy văn':'#1b7837','Chất lượng nước':'#762a83','Thủy điện':'#222'};
const LY={xa:['xa-v','xa-t'],lancan:['lancan-l'],song:['song2-n','song2-l'],ho:['ho-v','ho-l'],khe:['khe-l'],cuara:['cuara-c'],tram:['tram-c']};
const NEN={osm:['Đường và địa hình',['https://server.arcgisonline.com/ArcGIS/rest/services/World_Topo_Map/MapServer/tile/{z}/{y}/{x}'],'Bản đồ © Esri và các nguồn đóng góp, gồm OpenStreetMap contributors'],anh:['Ảnh vệ tinh',['https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}'],'Ảnh © Esri, Maxar, Earthstar Geographics'],trang:['Nền trắng']};
const hop=fs=>{let a=180,b=90,c=-180,d=-90;const w=x=>typeof x[0]==='number'?(a=Math.min(a,x[0]),c=Math.max(c,x[0]),b=Math.min(b,x[1]),d=Math.max(d,x[1])):x.forEach(w);fs.forEach(f=>w(f.geometry.coordinates));return[[a,b],[c,d]]};
const RONG=[[104.62,19.8],[105.85,21.25]],DAU=innerWidth>860?[[104.76,20.42],[105.72,20.96]]:hop(D.xa.features);
// dung tích: triệu m³, nguồn ghi ở bảng hồ chứa
const HO={'Hồ Cánh Tạng':{s:'Nhánh sông Bưởi',w:90.5,g:'Cùng lưu vực sông Bưởi với Thượng Cốc và Quyết Thắng; hệ thống dẫn nước chưa hoàn thành'},'Hồ Hòa Bình':{s:'Sông Đà',w:9862,e:6062,at:[105.17,20.765],g:'Giáp xã Quy Đức, nhận nước từ phía nam xã'},'Hồ Trung Sơn':{s:'Sông Mã',w:348.53,g:'Ngoài lưu vực của ba xã'},'Hồ Quan Sơn':{s:'Sông Đáy',w:7.864,e:7.533,g:'Ngoài lưu vực của ba xã'},'Hồ Suối Hai':{s:'Sông Tích',g:'Ngoài lưu vực của ba xã'},'Hồ Đồng Mô':{s:'Sông Tích',g:'Ngoài lưu vực của ba xã'},'Hồ Cửa Đạt':{s:'Sông Chu',w:1129.2,g:'Ngoài lưu vực của ba xã; cùng hệ thống sông Mã'},'Hồ Hủa Na':{s:'Sông Chu',w:569.35,g:'Ngoài lưu vực của ba xã; cùng hệ thống sông Mã'}};
let map,cd='khong';
$('#cd').innerHTML=(()=>{let o='',n;for(const[k,v]of Object.entries(CD)){if(v.n!==n){if(n)o+='</optgroup>';if(v.n)o+=`<optgroup label="${v.n}">`;n=v.n}o+=`<option value="${k}"${k===cd?' selected':''}>${v.t}</option>`}return o+'</optgroup>'})();
$('#lp').innerHTML=Object.entries(LOP).map(([k,v])=>`<label><input type="checkbox" data-l="${k}"${v[1]?' checked':''}>${v[0]}</label>`).join('')+`<div class="cg">${Object.entries(TR).map(([k,c])=>`<div><i class="c" style="background:${c}"></i>${k==='Chất lượng nước'?'Quan trắc chất lượng nước':k==='Thủy điện'?'Nhà máy thủy điện':'Trạm '+k.toLowerCase()}</div>`).join('')}</div>`;
$('#toi').innerHTML=XA.map(x=>`<button data-x="${x}">${x}</button>`).join('')+'<button data-x="">Cả ba xã</button><button data-x="*">Toàn khu vực</button>';
$('#nen').innerHTML=Object.entries(NEN).map(([k,v])=>`<button data-n="${k}" aria-pressed="${k==='anh'}">${v[0]}</button>`).join('');
function chugiai(){const c=CD[cd];let h='';if(c.b){c.m.forEach((m,i)=>{const a=c.b[i-1],b=c.b[i],n=c.b.some(x=>x%1)?(c.b.some(x=>x*10%1>1e-9)?2:1):0;h+=`<div><i style="background:${m}"></i>${i===0?'dưới '+so(b,n):b==null?'từ '+so(a,n)+' trở lên':so(a,n)+' – '+so(b,n)}${i===0?' '+c.d:''}</div>`});if(cd.startsWith('Qmax'))h+='<div><i style="background:#d5d9d8"></i>không tính (sườn đổ thẳng vào hồ)</div>'}
 else if(c.q)h=c.q.map(q=>`<div><i style="background:${q[0]}"></i>${q[1]}</div>`).join('');$('#cg').innerHTML=h+(c.g?`<p>${c.g}</p>`:'')}
const hien=(id,v)=>map.getLayer(id)&&map.setLayoutProperty(id,'visibility',v?'visible':'none');
function doi(){const c=CD[cd];chugiai();if(!map||!map.getLayer('tlv-v'))return;['tlv','mua'].forEach(l=>{const on=c.l===l;hien(l+'-v',on);hien(l+'-l',on);if(on)map.setPaintProperty(l+'-v','fill-color',['case',['==',['get',cd],null],'#d5d9d8',['step',['to-number',['get',cd]],c.m[0],...c.b.flatMap((b,i)=>[b,c.m[i+1]])]])});
 for(const k in D.lop)D.lop[k].forEach(a=>hien('r-'+a[0],k===cd));for(const x of['v','l'])hien('kb-'+x,cd==='kb')}
const dong=(t,r)=>`<b>${t}</b><table>${r.map(x=>`<tr><td>${x[0]}</td><td class="s">${x[1]}</td></tr>`).join('')}</table>`;
const kh=(p,k,n)=>`${so(p[k],n)} (${so(p[k+'_duoi'],n)}–${so(p[k+'_tren'],n)})`;
const PU={
 song2:p=>dong(esc(p.TENSONG||'Suối không tên'),[['Chiều dài toàn sông',p.DAIKM?so(p.DAIKM,1)+' km':'–']]),
 ho:p=>{const h=HO[p.ten];return dong(esc(p.ten),[['Trên sông',h.s],['Dung tích toàn bộ',h.w?so(h.w,h.w%1?1:0)+' triệu m³':'–'],['Cách xã gần nhất',p.d<.5?'giáp ranh':so(p.d)+' km'],['Quan hệ với ba xã',h.g]])},
 tram:p=>dong(esc(p.ten),[['Loại',esc(p.loai)]]),
 cuara:p=>dong('Cửa ra '+esc(p.ma),[['Sông, suối',esc(p.song)]]),
 tlv:p=>dong(`Tiểu lưu vực ${esc(p.ma)}: ${esc(p.song)}`,[['Diện tích đến cửa ra',so(p.F_toanphan,1)+' km²'],['Cao độ trung bình',so(p.Ztb)+' m'],['Mô đun tháng kiệt, l/s/km²',kh(p,'M_1th',1)],['Q tháng kiệt trung bình',so(p.Q_1th,2)+' m³/s'],['Q tháng kiệt P95%',so(p.Q_1th_P95,2)+' m³/s'],['Dòng chảy năm',so(p.W0,1)+' triệu m³'],['Đỉnh lũ 1%, m³/s',p.Qmax1==null?'–':kh(p,'Qmax1',0)],['Đỉnh lũ 10%, m³/s',p.Qmax10==null?'–':kh(p,'Qmax10',0)]]),
 mua:p=>dong(`Ô mưa ${so(p.lat,2)}°B, ${so(p.lon,2)}°Đ`,[['Mưa năm',so(p.nam)+' mm'],['Mưa tháng 11–4',so(p.kho)+' mm'],['Mưa tháng 1–6',so(p.h1)+' mm']]),
 kb:p=>dong('Xã, phường '+esc(p.ten)+', '+esc(p.tinh),[['Lưu vực theo văn bản',esc(p.lv)],...(p.cu<0?[]:[['Năm 2025–2026',p.cu?'Đã hạn hán, thiếu nước':'Không có tên']]),['Mùa cạn 2026–2027','Có nguy cơ thiếu nước'],...(p.ma?[['Tháng có nguy cơ',p.ma+'/2027']]:[]),['Nguồn',p.cu<0?'4647/QĐ-BNNMT':p.ma?'4265 và 4647/QĐ-BNNMT':'4265/QĐ-BNNMT']]),
 xa:p=>dong('Xã '+esc(p.ten),[['Diện tích',so(p.DT_km2,1)+' km²'],['Dân số 2025',so(p.DanSo2025)],['Mật độ',so(p.MatDo)+' người/km²'],['Mưa năm (vệ tinh)',so(MUA.xa[p.ten].tk.nam)+' mm'],['Kịch bản nguồn nước',p.ten==='Quy Đức'?'Sông Hồng – Thái Bình (4265/QĐ-BNNMT)':'Sông Mã (4647/QĐ-BNNMT)'],['Có tên trong danh sách nguy cơ',p.ten==='Thượng Cốc'?'Có, tháng 2, 5, 6/2027':'Không']])};
$('#cd').onchange=e=>{cd=e.target.value;doi()};
$('#lp').onchange=e=>{const l=e.target.dataset.l;LY[l].forEach(i=>hien(i,e.target.checked));document.querySelectorAll(`#m [data-l="${l}"]`).forEach(x=>x.hidden=!e.target.checked)};
window.xemKB=()=>{cd='kb';$('#cd').value=cd;doi();$('#bando').scrollIntoView();if(map)map.fitBounds([[104.5,20.35],[105.85,21.35]],{padding:20,duration:900})};
$('#toi').onclick=e=>{const x=e.target.dataset.x;if(x==null||!map)return;map.fitBounds(x==='*'?RONG:hop(D.xa.features.filter(f=>!x||f.properties.ten===x)),{padding:x==='*'?20:46,duration:900})};
$('#nen').onclick=e=>{const n=e.target.dataset.n;if(!n)return;document.querySelectorAll('#nen button').forEach(b=>b.setAttribute('aria-pressed',b===e.target));if(map)for(const k of['osm','anh'])hien('n-'+k,k===n)};
chugiai();
try{
 const src={},lay=[{id:'bg',type:'background',paint:{'background-color':'#f3f5f4'}}];
 for(const k of['osm','anh']){src[k]={type:'raster',tiles:NEN[k][1],tileSize:256,maxzoom:18,attribution:NEN[k][2]};lay.push({id:'n-'+k,type:'raster',source:k,layout:{visibility:k==='anh'?'visible':'none'},paint:{}})}
 for(const k in D.lop)for(const[n,b]of D.lop[k]){src['r-'+n]={type:'image',url:`anh/lop/${n}.webp`,coordinates:[[b[0],b[3]],[b[2],b[3]],[b[2],b[1]],[b[0],b[1]]]};lay.push({id:'r-'+n,type:'raster',source:'r-'+n,layout:{visibility:'none'},paint:{'raster-opacity':.88,'raster-resampling':'nearest','raster-fade-duration':0}})}
 for(const k of['song2','ho','mua','kb','tlv','lancan','khe','xa','cuara','tram'])src[k]={type:'geojson',data:D[k]};
 const V=(id,v)=>({visibility:v?'visible':'none'});
 lay.push({id:'kb-v',type:'fill',source:'kb',layout:V(0,0),paint:{'fill-opacity':.68,'fill-color':['case',['==',['get','cu'],1],'#b2432f',['==',['get','cu'],0],'#f2a65a','#8a5cc0']}},{id:'kb-l',type:'line',source:'kb',layout:V(0,0),paint:{'line-color':'#fff','line-width':1}},{id:'mua-v',type:'fill',source:'mua',layout:V(0,0),paint:{'fill-opacity':.72,'fill-color':'#fff'}},{id:'mua-l',type:'line',source:'mua',layout:V(0,0),paint:{'line-color':'#fff','line-width':1}},
  {id:'ho-v',type:'fill',source:'ho',paint:{'fill-color':'#1696e0','fill-opacity':.62}},{id:'ho-l',type:'line',source:'ho',paint:{'line-color':'#d8f1ff','line-width':1}},
  {id:'tlv-v',type:'fill',source:'tlv',paint:{'fill-opacity':.76,'fill-color':'#fff'}},{id:'tlv-l',type:'line',source:'tlv',paint:{'line-color':'#3b4a4e','line-width':.9}},
  {id:'lancan-l',type:'line',source:'lancan',layout:V(0,0),paint:{'line-color':'#6b6b6b','line-width':1,'line-dasharray':[4,2]}},
  {id:'khe-l',type:'line',source:'khe',layout:V(0,0),paint:{'line-color':'#4e9fce','line-width':['interpolate',['linear'],['get','strord'],1,.7,6,2]}},
  {id:'song2-n',type:'line',source:'song2',layout:{'line-cap':'round','line-join':'round'},paint:{'line-color':'#06304d','line-opacity':.75,'line-width':['step',['get','DAIKM'],2.2,25,3.4,100,5]}},
  {id:'song2-l',type:'line',source:'song2',layout:{'line-cap':'round','line-join':'round'},paint:{'line-color':'#4cc4ff','line-width':['step',['get','DAIKM'],1,25,1.8,100,3]}},
  {id:'xa-n',type:'fill',source:'xa',paint:{'fill-opacity':0}},{id:'xa-t',type:'line',source:'xa',paint:{'line-color':'#fff','line-width':5,'line-opacity':.85}},{id:'xa-v',type:'line',source:'xa',paint:{'line-color':'#d7191c','line-width':2.4}},
  {id:'cuara-c',type:'circle',source:'cuara',layout:V(0,0),paint:{'circle-radius':4.5,'circle-color':'#111','circle-stroke-color':'#fff','circle-stroke-width':1.5}},
  {id:'tram-c',type:'circle',source:'tram',paint:{'circle-radius':6,'circle-color':['match',['get','loai'],...Object.entries(TR).flat(),'#888'],'circle-stroke-color':'#fff','circle-stroke-width':1.6}});
 map=new maplibregl.Map({container:'m',style:{version:8,sources:src,layers:lay},bounds:DAU,fitBoundsOptions:{padding:{top:52,bottom:70,left:44,right:44}},minZoom:7,maxZoom:17,attributionControl:false,cooperativeGestures:true,locale:{'CooperativeGesturesHandler.WindowsHelpText':'Giữ Ctrl và cuộn để phóng to bản đồ','CooperativeGesturesHandler.MacHelpText':'Giữ ⌘ và cuộn để phóng to bản đồ','CooperativeGesturesHandler.MobileHelpText':'Dùng hai ngón tay để di chuyển bản đồ','NavigationControl.ZoomIn':'Phóng to','NavigationControl.ZoomOut':'Thu nhỏ'}});
 window.__map=map;map.addControl(new maplibregl.AttributionControl({compact:true}));map.addControl(new maplibregl.NavigationControl({showCompass:false}),'top-right');map.addControl(new maplibregl.ScaleControl({maxWidth:120}),'bottom-left');
 D.xa.features.forEach(f=>{const b=hop([f]),el=document.createElement('div');el.className='ten';el.textContent=f.properties.ten.toUpperCase();const n=f.properties.ten;const d=n==='Quyết Thắng';new maplibregl.Marker({element:el,anchor:d?'top':'bottom',offset:[0,d?5:-5]}).setLngLat([(b[0][0]+b[1][0])/2,b[d?0:1][1]]).addTo(map)});
 const nhan=(l,t,at,c,kh)=>{const el=document.createElement(kh?'button':'div');el.className=c;el.dataset.l=l;el.textContent=t;if(kh)el.onclick=e=>{e.stopPropagation();mo(at,PU.ho(kh))};new maplibregl.Marker({element:el}).setLngLat(at).addTo(map)};
 const mo=(at,h)=>new maplibregl.Popup({maxWidth:'330px'}).setLngLat(at).setHTML(h).addTo(map);
 D.nhan.forEach(n=>nhan('song',n[0],[n[1],n[2]],'nsong'+(n[3]<140?' phu':'')));
 D.ho.features.forEach(f=>{const p=f.properties;nhan('ho',p.ten,HO[p.ten].at||[p.nx,p.ny],'nho',p)});
 const co=()=>$('#m').classList.toggle('xa',map.getZoom()<8.6);map.on('zoom',co);co();
 map.on('style.load',doi);
 const TT=['tram-c','cuara-c','ho-v','tlv-v','song2-n','kb-v','mua-v','xa-n'];
 map.on('click',e=>{const f=map.queryRenderedFeatures(e.point,{layers:TT});if(!f.length)return;f.sort((a,b)=>TT.indexOf(a.layer.id)-TT.indexOf(b.layer.id));mo(e.lngLat,PU[f[0].source](f[0].properties))});
 map.on('mousemove',e=>{map.getCanvas().style.cursor=map.queryRenderedFeatures(e.point,{layers:TT}).length?'pointer':''});
}catch(e){console.error(e);$('#m').innerHTML='<p style="padding:20px">Trình duyệt này không hiển thị được bản đồ tương tác (cần WebGL). Bộ bản đồ khổ A3 bên dưới vẫn xem được.</p>'}
// bảng xã
$('#tkxa').innerHTML=`<thead><tr><th>Xã</th><th class="s">Diện tích, km²</th><th class="s">Dân số 2025</th><th class="s">Cao độ trung bình, m</th><th class="s">Độ dốc trung bình</th><th class="s">Đất trồng trọt</th><th class="s">Dòng chảy tháng kiệt P95%, m³/s</th></tr></thead><tbody>`+XA.map(x=>{const p=D.xa.features.find(f=>f.properties.ten===x).properties,t=D.tk[x];return`<tr><th>${x}</th><td class="s">${so(p.DT_km2,1)}</td><td class="s">${so(p.DanSo2025)}</td><td class="s">${so(t.Ztb)}</td><td class="s">${so(t.S,1)}°</td><td class="s">${so(t.trong,1)}%</td><td class="s">${so({'Quy Đức':.74,'Thượng Cốc':.24,'Quyết Thắng':.21}[x],2)}</td></tr>`}).join('')+'</tbody>';
$('#tkho').innerHTML=`<thead><tr><th>Hồ chứa</th><th>Trên sông</th><th class="s">Dung tích toàn bộ, triệu m³</th><th class="s">Dung tích hữu ích, triệu m³</th><th class="s">Cách xã gần nhất, km</th><th>Quan hệ với ba xã</th></tr></thead><tbody>`+D.ho.features.map(f=>f.properties).sort((a,b)=>a.d-b.d).map(p=>{const h=HO[p.ten],n=h.w%1?1:0;return`<tr><th>${p.ten}</th><td>${h.s}</td><td class="s">${so(h.w,n)}</td><td class="s">${so(h.e,n)}</td><td class="s">${p.d<.5?'giáp ranh':so(p.d)}</td><td>${h.g}</td></tr>`}).join('')+'</tbody>';
// bộ bản đồ
const BD=[['01_vi_tri','Vị trí khu vực nghiên cứu'],['02_hanh_chinh','Hành chính'],['03_anh_Sentinel2','Ảnh vệ tinh Sentinel-2'],['04_dia_hinh','Địa hình'],['05_do_doc','Độ dốc'],['06_mang_luoi_song_suoi','Mạng lưới sông suối'],['07_tram_KTTV','Mạng lưới trạm khí tượng thủy văn'],['08_tham_phu','Thảm phủ'],['09_dan_so','Phân bố dân số'],['10_tieu_luu_vuc','Tiểu lưu vực'],['11_TNN_dong_chay_kiet','Tài nguyên nước: dòng chảy kiệt'],['12_TNN_dong_chay_lu','Tài nguyên nước: dòng chảy lũ'],['13_TNN_dong_chay_nam','Tài nguyên nước: dòng chảy năm'],['14_mua_ve_tinh','Phân bố mưa từ vệ tinh']];
$('#gal').innerHTML=BD.map(([f,t],i)=>`<figure><button data-i="${i}" aria-label="Phóng to bản đồ ${t}"><img src="anh/nho/${f}.webp" width="640" height="453" alt="Bản đồ ${t}" loading="lazy"></button><figcaption><b>${i+1}. ${t}</b><a href="pdf/${f}.pdf">Mở PDF khổ A3</a></figcaption></figure>`).join('');
$('#gal').onclick=e=>{const b=e.target.closest('button');if(!b)return;const[f,t]=BD[b.dataset.i];$('#dt').textContent=t;$('#di').src=`anh/lon/${f}.webp`;$('#di').alt='Bản đồ '+t;$('#dl').showModal()};
$('#dl').onclick=e=>{if(e.target===$('#dl'))$('#dl').close()};
const mucs=[...document.querySelectorAll('nav a')],qs=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting)mucs.forEach(a=>a.classList.toggle('on',a.hash==='#'+e.target.id))}),{rootMargin:'-30% 0px -65% 0px'});
document.querySelectorAll('section').forEach(s=>qs.observe(s));
