const WA='6285601618914',U=(id,w=700)=>`https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${w}&q=85`;
const products=[
{c:'coffee',name:'Kopi Susu Gula Aren',desc:'Espresso, susu segar, dan manis gula aren yang seimbang.',price:22000,img:U('1461023058943-07fcbe16d735')},
{c:'coffee',name:'Cappuccino',desc:'Espresso dengan susu steamed dan foam lembut.',price:24000,img:U('1514432324607-a09d9b4aefdd')},
{c:'coffee',name:'Cafe Latte',desc:'Espresso dan susu hangat dengan rasa yang halus.',price:23000,img:U('1534778101976-62847782c213')},
{c:'coffee',name:'Iced Americano',desc:'Kopi hitam dingin dengan karakter yang segar.',price:18000,img:U('1517701604599-bb29b565090c')},
{c:'coffee',name:'Mocha',desc:'Perpaduan espresso, cokelat, dan susu.',price:26000,img:U('1578314675249-a6910f80cc4e')},
{c:'coffee',name:'Vanilla Latte',desc:'Latte lembut dengan aroma vanilla.',price:25000,img:U('1570968915860-54d5c301fa9f')},
{c:'noncoffee',name:'Matcha Latte',desc:'Matcha berpadu susu, lembut dan menenangkan.',price:25000,img:U('1515823064-d6e0c04616a7')},
{c:'noncoffee',name:'Chocolate',desc:'Minuman cokelat creamy, tersedia dingin atau hangat.',price:23000,img:U('1542990253-0d0f5be5f0ed')},
{c:'noncoffee',name:'Lemon Tea',desc:'Teh segar dengan sentuhan lemon yang ringan.',price:16000,img:U('1556679343-c7306c1976bc')},
{c:'food',name:'Croissant Butter',desc:'Pastry berlapis dengan aroma butter yang harum.',price:19000,img:U('1555507036-ab1f4038808a')},
{c:'food',name:'Chocolate Cake',desc:'Kue cokelat lembut untuk teman minum kopi.',price:23000,img:U('1578985545062-69928b1d9587')},
{c:'food',name:'French Fries',desc:'Kentang goreng hangat dengan taburan bumbu.',price:17000,img:U('1573080496219-bb080dd4f877')},
{c:'food',name:'Chicken Sandwich',desc:'Roti isi ayam dan sayuran segar.',price:28000,img:U('1528735602780-2552fd46c7af')},
{c:'food',name:'Chicken Toast',desc:'Roti panggang dengan isian ayam gurih.',price:26000,img:U('1525351484163-7529414344d8')},
{c:'food',name:'Waffle',desc:'Waffle hangat dengan topping manis.',price:24000,img:U('1562376552-0d160a2f238d')},
{c:'food',name:'Onion Rings',desc:'Bawang bombay renyah untuk camilan santai.',price:18000,img:U('1639024471283-03518883512d')}];
const FB={coffee:U('1495474472287-4d71bcdd2085'),noncoffee:U('1515823064-d6e0c04616a7'),food:U('1528735602780-2552fd46c7af')};
window.fb=(el,c)=>{el.onerror=()=>{el.style.visibility='hidden'};el.src=FB[c]};
const num=n=>n.toLocaleString('id-ID'),rp=n=>'Rp'+num(n),$=s=>document.querySelector(s);
const BUNDLES=[
{name:'Paket Ngopi Berdua',tag:'Untuk 2 orang',items:[[0,2],[9,1]],price:55000,ref:0},
{name:'Paket Santai Sendiri',tag:'Untuk 1 orang',items:[[2,1],[9,1]],price:36000,ref:2},
{name:'Paket Kerja Seharian',tag:'Untuk 1 orang',items:[[3,1],[12,1],[11,1]],price:52000,ref:12},
{name:'Paket Ramai-ramai',tag:'Untuk 4 orang',items:[[0,4],[11,1],[15,1]],price:99000,ref:0},
{name:'Paket Manis',tag:'Untuk 1–2 orang',items:[[6,1],[10,1]],price:40000,ref:6},
{name:'Paket Non-Kopi Berdua',tag:'Untuk 2 orang',items:[[7,1],[8,1],[14,1]],price:52000,ref:7}];
BUNDLES.forEach(b=>{b.old=b.items.reduce((s,[i,q])=>s+products[i].price*q,0);products.push({c:'paket',name:b.name,desc:b.items.map(([i,q])=>q+' '+products[i].name).join(' + '),price:b.price,old:b.old,img:products[b.ref].img,fbc:products[b.ref].c})});
const B0=products.length-BUNDLES.length,minB=Math.min(...BUNDLES.map(b=>b.price));
// Isi link media sosial di sini (kosongkan jika belum ada; ikon hanya muncul jika terisi)
const SOCIAL={instagram:'',tiktok:''};
const ICON={"wa": "<svg viewBox=\"0 0 24 24\" width=\"22\" height=\"22\" fill=\"currentColor\" aria-hidden=\"true\"><path d=\"M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z\"/></svg>", "ig": "<svg viewBox=\"0 0 24 24\" width=\"22\" height=\"22\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" aria-hidden=\"true\"><rect x=\"3\" y=\"3\" width=\"18\" height=\"18\" rx=\"5.5\"/><circle cx=\"12\" cy=\"12\" r=\"4.2\"/><circle cx=\"17.4\" cy=\"6.6\" r=\"1\" fill=\"currentColor\" stroke=\"none\"/></svg>", "tt": "<svg viewBox=\"0 0 24 24\" width=\"22\" height=\"22\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2.2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><path d=\"M15 3v11.2a4.2 4.2 0 1 1-4.2-4.2\"/><path d=\"M15 3c.3 2.6 2 4.3 4.6 4.6\"/></svg>", "ml": "<svg viewBox=\"0 0 24 24\" width=\"22\" height=\"22\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><rect x=\"3\" y=\"5\" width=\"18\" height=\"14\" rx=\"3\"/><path d=\"m4 8 8 6 8-6\"/></svg>", "mp": "<svg viewBox=\"0 0 24 24\" width=\"22\" height=\"22\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><path d=\"M12 21s-7-6.2-7-11.5a7 7 0 0 1 14 0C19 14.800 12 21 12 21Z\"/><circle cx=\"12\" cy=\"9.5\" r=\"2.5\"/></svg>"};
const soc=[['https://wa.me/'+WA,'WhatsApp',ICON.wa],SOCIAL.instagram&&[SOCIAL.instagram,'Instagram',ICON.ig],SOCIAL.tiktok&&[SOCIAL.tiktok,'TikTok',ICON.tt],['mailto:aurabilqis147@gmail.com','Email',ICON.ml],['https://www.google.com/maps/search/?api=1&query=Jalan+Slamet+Riyadi+Keprabon+Surakarta','Lokasi di Google Maps',ICON.mp]].filter(Boolean).map(([u,t,i])=>`<a href="${u}" target="_blank" rel="noopener" aria-label="${t}" title="${t}">${i}</a>`).join('');
const pages=[['index','Beranda'],['menu','Menu'],['payment','Hubungi Kami'],['about','Tentang'],['articles','Artikel'],['feedback','Kritik & Saran'],['location','Lokasi']];
const cur=(location.pathname.split('/').pop()||'index.html').replace('.html','')||'index';
const logo='<a class="logo" href="index.html">HideSpace<span>coffee & cafe</span></a>';
document.body.insertAdjacentHTML('afterbegin',`<div class="promo">Paket hemat mulai ${rp(minB)} · Pesan lewat WhatsApp · Buka setiap hari 09.00–23.00 WIB</div><header class="wrap">${logo}<nav aria-label="Navigasi utama">${pages.map(([f,t])=>`<a href="${f}.html"${f==cur?' class="on" aria-current="page"':''}>${t}</a>`).join('')}</nav><a class="pill" href="menu.html">Pesan sekarang</a></header>`);
document.body.insertAdjacentHTML('beforeend',`<footer class="wrap"><div>${logo}<p>Good Coffee. Cozy Space. Better Moments.</p></div><div class="soc">${soc}</div><p>© 2026 HideSpace Coffee & Cafe</p></footer><a class="wa" href="https://wa.me/${WA}" target="_blank" rel="noopener" aria-label="Chat WhatsApp"><svg viewBox="0 0 24 24" width="32" height="32" fill="#fff" aria-hidden="true"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z"/></svg></a>`);
const cart={};
const card=(p,i,home)=>`<article class="card" data-i="${i}" data-c="${p.c}"><div class="ph">${p.old?`<span class="save">Hemat ${rp(p.old-p.price)}</span>`:''}<img src="${p.img}" alt="${p.name}" loading="lazy" onerror="fb(this,'${p.fbc||p.c}')"></div><div class="in"><h3>${p.name}</h3><p>${p.desc}</p><div class="price"><small>Rp</small>${num(p.price)}${p.old?`<s class="old">${rp(p.old)}</s>`:''}</div>${home?`<a class="add" style="text-align:center;text-decoration:none;display:block" href="menu.html${p.c=='paket'?'#paket':''}">Pesan di menu</a>`:`<button class="add" type="button">Tambah</button><div class="qty"><button type="button" data-d="-1" aria-label="Kurangi">−</button><b>1</b><button type="button" data-d="1" aria-label="Tambah">+</button></div>`}</div></article>`;
const feat=$('#featured');
if(feat)feat.innerHTML=[0,1,3,6].map(i=>card(products[i],i,true)).join('');
const bun=$('#bundles');
if(bun)bun.innerHTML=[0,1,2,3].map(i=>card(products[B0+i],B0+i,true)).join('');
const list=$('#products');
if(list){
 list.innerHTML=[...products.keys()].sort((a,b)=>(products[b].c=='paket')-(products[a].c=='paket')).map(i=>card(products[i],i)).join('');
 document.body.classList.add('hasCart');
 const setQ=(i,q)=>{if(q<=0)delete cart[i];else cart[i]=q;const el=list.querySelector(`[data-i="${i}"]`);el.classList.toggle('has',q>0);el.querySelector('.qty b').textContent=q;render()};
 list.addEventListener('click',e=>{const el=e.target.closest('.card');if(!el)return;const i=el.dataset.i,b=e.target.closest('button');if(!b)return;setQ(i,b.classList.contains('add')?1:(cart[i]||0)+ +b.dataset.d)});
 const show=c=>{document.querySelectorAll('.tab').forEach(t=>t.classList.toggle('on',t.dataset.c==c));list.querySelectorAll('.card').forEach(el=>el.hidden=c!='all'&&el.dataset.c!=c)};
 document.querySelectorAll('.tab').forEach(t=>t.onclick=()=>{show(t.dataset.c);history.replaceState(null,'','#'+t.dataset.c)});
 const h=location.hash.slice(1);show(['paket','coffee','noncoffee','food','all'].includes(h)?h:'paket');
 const total=()=>Object.entries(cart).reduce((s,[i,q])=>s+products[i].price*q,0);
 function render(){const e=Object.entries(cart);$('#cartText').textContent=e.length?e.map(([i,q])=>`${products[i].name} × ${q}`).join(' · '):'Belum ada menu yang dipilih.';$('#total').innerHTML='<small>Total</small>'+rp(total())}
 $('#checkout').onclick=()=>{const e=Object.entries(cart);if(!e.length){alert('Pilih menu terlebih dahulu ya.');return}
  const lines=e.map(([i,q])=>`- ${products[i].name}${products[i].c=='paket'?' ('+products[i].desc+')':''} x${q} = ${rp(products[i].price*q)}`);
  const msg=`Halo HideSpace Coffee, saya ingin memesan:\n${lines.join('\n')}\n\nTotal: ${rp(total())}\nMetode pembayaran pilihan: ${$('#paymentMethod').value}\nMohon konfirmasi pesanan dan instruksi pembayaran.\nNama:\nMetode pengambilan:`;
  window.open(`https://wa.me/${WA}?text=`+encodeURIComponent(msg),'_blank')};
 render();
}

const stage=$('#stage');
if(stage){
 const S=[0,3,6,2].map(i=>products[i]),reduce=matchMedia('(prefers-reduced-motion:reduce)').matches,img=$('#sImg'),th=$('#thumbs');let k=0,t;
 th.innerHTML=S.map((p,j)=>`<button type="button" class="th" aria-label="${p.name}"><img src="${p.img}" alt="" onerror="fb(this,'${p.c}')"></button>`).join('');
 const btn=[...th.children];
 function go(n){k=n;const p=S[k];stage.classList.remove('in');void stage.offsetWidth;
  $('#sName').textContent=p.name;$('#sDesc').textContent=p.desc;$('#sPrice').innerHTML=`<small>Rp</small>${num(p.price)}`;
  img.alt=p.name;img.onerror=()=>fb(img,p.c);img.src=p.img.replace('w=700','w=900');
  $('#ghost').textContent=(p.name+'   ·   ').repeat(3);
  btn.forEach((b,j)=>b.classList.toggle('on',j==k));stage.classList.add('in')}
 const stop=()=>clearInterval(t),start=()=>{stop();if(!reduce)t=setInterval(()=>go((k+1)%S.length),5000)};
 btn.forEach((b,j)=>b.onclick=()=>{go(j);start()});
 stage.addEventListener('pointerenter',stop);stage.addEventListener('pointerleave',()=>{go(k);start()});
 go(0);start();
}

// video: pemutar foto sinematik, otomatis diganti video asli jika file/link YouTube tersedia
// Isi di bawah ini jika punya video asli: file MP4 di folder videos/ atau ID video YouTube (contoh 'dQw4w9WgXcQ')
const VIDEO={beranda:{file:'videos/beranda.mp4',poster:'videos/beranda.jpg',yt:''},iklan:{file:'videos/iklan.mp4',poster:'videos/iklan.jpg',yt:''}};
const PH=(id)=>`https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=1600&q=85`;
const REELS={
produk:[['1445116572660-236099ec97a0','Tur HideSpace','Sudut nyaman untuk bersantai','Buka setiap hari 09.00–23.00 WIB'],['1461023058943-07fcbe16d735','Menu favorit','Kopi Susu Gula Aren','Rp22.000'],['1515823064-d6e0c04616a7','Menu favorit','Matcha Latte','Rp25.000'],['1534778101976-62847782c213','Menu favorit','Cafe Latte','Rp23.000'],['1555507036-ab1f4038808a','Teman minum kopi','Croissant Butter','Rp19.000'],['1501339847302-ac426a4a7cbb','Tur HideSpace','Selamat datang di HideSpace','Good Coffee. Cozy Space. Better Moments.']]};
// video menu: foto tiap menu bergerak seperti kamera, tanpa teks dan harga.
// Jika nanti ada rekaman asli, simpan sebagai videos/iklan.mp4 dan otomatis dipakai.
function menuReel(r){
 const still=matchMedia('(prefers-reduced-motion:reduce)').matches;let k=0,user=still,seen=true;
 r.classList.add('real','menu');
 r.innerHTML=products.filter(p=>p.c!='paket').map(p=>`<div class="sl"><img src="${p.img.replace('w=700','w=1600')}" alt="${p.name}"></div>`).join('')+'<button type="button" class="rbtn"></button>';
 const btn=r.querySelector('.rbtn');
 const sync=()=>{r.classList.toggle('paused',user||!seen);btn.textContent=user?'▶':'❚❚';btn.setAttribute('aria-label',user?'Putar video':'Jeda video')};
 const show=n=>{const sl=r.querySelectorAll('.sl');if(!sl.length)return;k=n%sl.length;sl.forEach((e,i)=>e.classList.toggle('on',i==k))};
 r.querySelectorAll('.sl img').forEach(i=>i.onerror=()=>{const s=i.parentNode,on=s.classList.contains('on');s.remove();if(on)show(k)});
 r.addEventListener('animationend',e=>{if(e.animationName.startsWith('cam'))show(k+1)});
 r.onclick=e=>{if(e.target==btn){user=!user;sync()}else if(r.querySelector('.sl'))show(k+1)};
 new IntersectionObserver(([e])=>{seen=e.isIntersecting;sync()},{threshold:.25}).observe(r);
 show(0);sync();
 const v=document.createElement('video');v.preload='metadata';v.muted=v.loop=v.autoplay=v.controls=v.playsInline=true;
 if(VIDEO.iklan.poster)v.poster=VIDEO.iklan.poster;
 v.onloadedmetadata=()=>{r.onclick=null;r.innerHTML='';v.setAttribute('aria-label',r.getAttribute('aria-label'));r.appendChild(v);new IntersectionObserver(([e])=>e.isIntersecting?v.play().catch(()=>{}):v.pause(),{threshold:.25}).observe(v)};
 v.src=VIDEO.iklan.file;
}
document.querySelectorAll('.reel').forEach(r=>{
 if(r.dataset.reel=='menu')return menuReel(r);
 const slides=REELS[r.dataset.reel],cfg=VIDEO[r.dataset.v]||{},loop=r.dataset.mode!='controls',ad=r.dataset.mode=='ad',still=matchMedia('(prefers-reduced-motion:reduce)').matches;let k=0,user=still,seen=true;
 if(cfg.yt){r.classList.add('real');r.innerHTML=`<iframe src="https://www.youtube-nocookie.com/embed/${cfg.yt}?rel=0&modestbranding=1&playsinline=1${loop?`&autoplay=1&mute=1&loop=1&controls=${ad?1:0}&playlist=${cfg.yt}`:''}" title="${r.getAttribute('aria-label')}" allow="autoplay; encrypted-media; picture-in-picture" allowfullscreen loading="lazy"></iframe>`;return}
 r.innerHTML=slides.map((x,i)=>`<div class="sl"><img src="${PH(x[0])}" alt="" ${i?'loading="lazy"':''} style="--tx:${['-2%','2%','-1.5%','1.5%'][i%4]};--ty:${['-1%','1%','1%','-1%'][i%4]}" onerror="this.style.visibility='hidden'"></div>`).join('')+'<div class="cap"><small></small><b></b><span></span></div><div class="bar">'+slides.map(()=>'<i></i>').join('')+'</div><button type="button" class="rbtn" aria-label="Jeda video"></button>';
 const sl=[...r.querySelectorAll('.sl')],bars=[...r.querySelectorAll('.bar i')],cap=r.querySelector('.cap'),btn=r.querySelector('.rbtn');
 const sync=()=>{r.classList.toggle('paused',user||!seen);btn.textContent=user?'▶':'❚❚';btn.setAttribute('aria-label',user?'Putar video':'Jeda video')};
 const show=n=>{k=(n+slides.length)%slides.length;const x=slides[k];sl.forEach((e,i)=>e.classList.toggle('on',i==k));bars.forEach((b,i)=>{b.classList.remove('on','done');if(i<k)b.classList.add('done')});void r.offsetWidth;bars[k].classList.add('on');
  cap.classList.remove('in');void cap.offsetWidth;cap.children[0].textContent=x[1];cap.children[1].textContent=x[2];cap.children[2].textContent=x[3];cap.classList.add('in')};
 bars.forEach((b,i)=>b.onclick=()=>show(i));
 r.querySelector('.bar').addEventListener('animationend',e=>{if(e.animationName=='rprog')show(k+1)});
 btn.onclick=()=>{user=!user;sync()};
 new IntersectionObserver(([e])=>{seen=e.isIntersecting;sync()},{threshold:.25}).observe(r);
 show(0);sync();
 // jika video asli tersedia, ganti pemutar foto
 const v=document.createElement('video');v.preload='metadata';v.muted=true;v.src=cfg.file||'';
 v.onloadedmetadata=()=>{r.classList.add('real');r.innerHTML='';v.className='';v.playsInline=true;if(cfg.poster)v.poster=cfg.poster;if(loop){v.loop=true;v.autoplay=true;v.controls=false;v.muted=true;v.preload='metadata';v.setAttribute('aria-label',r.getAttribute('aria-label'));new IntersectionObserver(([e])=>e.isIntersecting?v.play().catch(()=>{}):v.pause(),{threshold:.25}).observe(v);const sb=document.createElement('button');sb.type='button';sb.className='vsound';const ss=()=>{sb.textContent=v.muted?'🔇 Suara mati':'🔊 Suara hidup';sb.setAttribute('aria-pressed',String(!v.muted));sb.setAttribute('aria-label',v.muted?'Aktifkan suara video':'Matikan suara video')};sb.onclick=()=>{v.muted=!v.muted;if(!v.muted)v.play().catch(()=>{});ss()};ss();setTimeout(()=>r.appendChild(sb),0)}else{v.muted=false;v.controls=true}r.appendChild(v)};
});

// formulir komplain & layanan
if($('#fb')){
 const TOPIC={komplain:['Komplain','Klik produk yang ingin dikomplain'],tanya:['Tanya Menu','Klik menu yang ingin ditanyakan'],saran:['Saran Layanan',''],acara:['Pesanan Acara','Klik menu untuk acaramu']};
 const KEL={'Kasir & Staf':['Sikap dan respons staf di kasir maupun meja.',['Staf kurang ramah','Respons lambat','Informasi menu/promo kurang jelas']],
 'Makanan & Minuman':['Rasa, suhu, porsi, dan penyajian.',['Rasa tidak sesuai','Terlalu manis / kurang manis','Suhu kurang pas','Porsi terlalu sedikit','Penyajian kurang rapi']],
 'Pesanan & Antrean':['Ketepatan pesanan dan waktu tunggu.',['Pesanan salah atau tertukar','Antrean terlalu lama','Penyajian terlalu lama','Menu habis']],
 'Kebersihan & Bayar':['Kebersihan area serta pembayaran.',['Meja/lantai kotor','Peralatan kurang bersih','Toilet kurang bersih','QRIS bermasalah','Tagihan tidak sesuai']]};
 const Q={tanya:['Apa yang ingin ditanyakan?',['Apakah tersedia hari ini?','Bisa kurang gula atau es?','Apa saja bahannya?','Ada promo atau paket?']],
 saran:['Pilih saranmu',['Tambah variasi menu','Tambah paket hemat','Percepat penyajian','Tambah tempat duduk','Tambah colokan dan perkuat WiFi','Perpanjang jam buka']]};
 const CATS={all:'Semua Menu',coffee:'Kopi',noncoffee:'Non-Kopi',food:'Makanan',paket:'Paket'};
 let topic='komplain',cat='all',kel='Makanan & Minuman';
 const picked=new Set(),sel=new Set();
 const btn=(a,v,t,on)=>`<button type="button" class="fxBtn" data-${a}="${v}" aria-pressed="${on}">${t}</button>`;
 const checks=(k,l)=>`<div class="fxChecks">${l.map(t=>{const v=k+': '+t;return `<label class="chk"><input type="checkbox" value="${v}"${sel.has(v)?' checked':''}><span>${t}</span></label>`}).join('')}</div>`;
 const st=$('#fStatus'),say=(m,ok)=>{st.textContent=m;st.className=ok?'ok':'err'};
 const picks=()=>{
  $('#pList').querySelectorAll('input').forEach(x=>x.checked=picked.has(+x.value));
  $('#pClear').hidden=!picked.size;$('#pClear').textContent=`Hapus pilihan (${picked.size})`;
  $('#pPicked').innerHTML=picked.size?`<span>Produk dipilih (${picked.size}):</span>`+[...picked].map(i=>`<button type="button" data-x="${i}" aria-label="Hapus ${products[i].name}">${products[i].name} ×</button>`).join(''):'';
 };
 const list=()=>{
  $('#pCats').innerHTML=Object.entries(CATS).map(([k,t])=>btn('c',k,t,k==cat)).join('');
  $('#pList').innerHTML=products.map((p,i)=>cat=='all'||p.c==cat?`<label class="fxItem"><img src="${p.img}" alt="" loading="lazy" onerror="fb(this,'${p.fbc||p.c}')"><span><b>${p.name}</b><small>${rp(p.price)}</small></span><input type="checkbox" value="${i}"></label>`:'').join('');
  picks();
 };
 const draw=()=>{
  $('#fTopics').innerHTML=Object.entries(TOPIC).map(([k,v])=>btn('k',k,v[0],k==topic)).join('');
  document.querySelectorAll('#fb [data-t]').forEach(e=>e.hidden=!e.dataset.t.includes(topic));
  $('#pTitle').textContent=TOPIC[topic][1];
  $('#kTabs').innerHTML=Object.keys(KEL).map(k=>btn('g',k,k,k==kel)).join('');
  $('#kDesc').textContent=KEL[kel][0];$('#kOpts').innerHTML=checks(kel,KEL[kel][1]);
  if(Q[topic]){$('#qTitle').textContent=Q[topic][0];$('#qOpts').innerHTML=checks(topic,Q[topic][1])}
 };
 draw();list();
 $('#fb').addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;const d=b.dataset;
  if(d.k){topic=d.k;say('');draw()}else if(d.g){kel=d.g;draw()}else if(d.c){cat=d.c;list()}
  else if(d.x){picked.delete(+d.x);picks()}else if(b.id=='pClear'){picked.clear();picks()}});
 $('#fb').addEventListener('change',e=>{const t=e.target;say('');
  if(t.closest('#pList')){t.checked?picked.add(+t.value):picked.delete(+t.value);picks()}
  else if(t.closest('.fxChecks'))t.checked?sel.add(t.value):sel.delete(t.value)});
 const build=()=>{
  const items=topic=='saran'?[]:[...picked].map(i=>products[i].name),
  opts=[...sel].filter(v=>topic=='komplain'?KEL[v.split(': ')[0]]:v.startsWith(topic+': ')).map(v=>topic=='komplain'?v:v.slice(topic.length+2)),
  note=$('#fNote').value.trim(),qty=$('#aQty').value,date=$('#aDate').value;
  if(topic=='komplain'&&!opts.length&&!note)return say('Pilih minimal satu keluhan atau tulis catatan.');
  if((topic=='tanya'||topic=='saran')&&!opts.length&&!note)return say('Pilih minimal satu pilihan atau tulis catatan.');
  if(topic=='acara'&&(!items.length||!qty||!date))return say('Lengkapi menu, jumlah porsi, dan tanggal acara.');
  const L=[`Halo HideSpace Coffee, saya ingin menyampaikan: ${TOPIC[topic][0]}`];
  if(items.length)L.push('','Produk:',...items.map(t=>'- '+t));
  if(opts.length)L.push('','Detail:',...opts.map(t=>'- '+t));
  if(topic=='acara')L.push('',`Jumlah porsi: ${qty}`,`Tanggal: ${date}`);
  if(note)L.push('','Catatan: '+note);
  return L.join('\n')};
 $('#fb').onsubmit=e=>{e.preventDefault();const m=build();if(!m)return;window.open(`https://wa.me/${WA}?text=`+encodeURIComponent(m),'_blank');say('WhatsApp dibuka. Tekan kirim di sana.',1)};
 $('#fMail').onclick=()=>{const m=build();if(!m)return;location.href='mailto:aurabilqis147@gmail.com?subject='+encodeURIComponent('Layanan pelanggan HideSpace')+'&body='+encodeURIComponent(m);say('Aplikasi email dibuka. Tekan kirim di sana.',1)};
}

// video latar hero beranda: otomatis dipakai jika videos/hero.mp4 tersedia
(()=>{const hp=document.querySelector('.hxPhoto');if(!hp)return;
 const v=document.createElement('video'),calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
 v.className='hxVid';v.muted=v.loop=v.playsInline=true;v.autoplay=!calm;v.preload='metadata';v.setAttribute('aria-hidden','true');v.poster='videos/hero.jpg';
 v.onloadedmetadata=()=>{hp.insertBefore(v,hp.firstChild);hp.classList.add('hasVid');
  const b=document.createElement('button');b.type='button';b.className='vsound hxSound';
  const s=()=>{b.textContent=v.muted?'🔇 Suara mati':'🔊 Suara hidup';b.setAttribute('aria-pressed',String(!v.muted));b.setAttribute('aria-label',v.muted?'Aktifkan suara video':'Matikan suara video')};
  b.onclick=()=>{v.muted=!v.muted;if(!v.muted)v.play().catch(()=>{});s()};s();hp.appendChild(b);
  if(!calm)new IntersectionObserver(([e])=>e.isIntersecting?v.play().catch(()=>{}):v.pause(),{threshold:.25}).observe(v)};
 v.src='videos/hero.mp4'})();
