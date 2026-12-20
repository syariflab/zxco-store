var ICO={
menu:'<path d="M4 6h16M4 12h16M4 18h16"/>',
x:'<path d="M18 6 6 18M6 6l12 12"/>',
heart:'<path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z"/>',
home:'<path d="m3 9 9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><path d="M9 22V12h6v10"/>',
play:'<circle cx="12" cy="12" r="10"/><path d="m10 8 6 4-6 4z"/>',
folder:'<path d="M20 20a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-7.9a2 2 0 0 1-1.69-.9L9.6 3.9A2 2 0 0 0 7.93 3H4a2 2 0 0 0-2 2v13a2 2 0 0 0 2 2Z"/>',
search:'<circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/>',
refresh:'<path d="M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8"/><path d="M21 3v5h-5"/><path d="M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16"/><path d="M8 16H3v5"/>'
};
function I(n,s){s=s||24;return '<svg width="'+s+'" height="'+s+'" viewBox="0 0 24 24" aria-hidden="true">'+ICO[n]+'</svg>'}
function esc(t){return String(t).replace(/[&<>"']/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]})}

// Data (dummy: gambar & deskripsi dari screenshot referensi)
var CATS=["KAOS DISTRO ORIGINAL - 28s","KAOS DISTRO ORIGINAL - 30s","Ori Kombinasi ( Special 28s )","HOODIE KOMBINASI DEWASA","HOODIE DEWASA DTF BASIC","SUPER REDAM OVERSIZE FIT","SUPER REDAM BOXY FIT","KAOS DISTRO SALUR 24s","KEMEJA DEWASA PENDEK","KEMEJA DEWASA PANJANG","CELANA BROADSHORT CARGO","JERSEY","ATASAN WANITA 7/8","CELANA EMBOSS","Kaos Anak DTF","MUKENA ANAK","KAOS POLOS - Lengan Panjang (24s & 30s)","KULOT JUMBO","CELANA JOGGER SKENA","CELANA BROADSHORT BASIC","ATASAN RAJUT SPESIAL","ATASAN WANITA","PIYAMA ANAK","CELANA LOTTO RESLETING","KAOS POLOS - Lengan Pendek (24s & 30s)"];
var DESC={0:"Berbahan katun 28s | Sablon plastisol | size m - xl",2:"Kombinasi | Oversize | Longsleeve | Pocket | Kaos Wangky 28s | Tunik Cewe"};
var PRODUCTS=IMGS.map(function(src,i){return {id:i+1,cat:i,name:CATS[i],desc:DESC[i]||"Tidak ada deskripsi.",img:src}});

// State
var S={page:"katalog",cat:null,q:"",loading:true,error:false,open:false,favs:[]};
try{S.favs=JSON.parse(localStorage.getItem("zxco_favs")||"[]")}catch(e){S.favs=[]}
function saveFavs(){try{localStorage.setItem("zxco_favs",JSON.stringify(S.favs))}catch(e){}}
function isFav(id){return S.favs.indexOf(id)>-1}
function toggleFav(id){var i=S.favs.indexOf(id);i>-1?S.favs.splice(i,1):S.favs.push(id);saveFavs();render()}

var $m=document.getElementById("m"),$dr=document.getElementById("dr"),$ov=document.getElementById("ov"),tm;
window.fb=function(img){var d=document.createElement("div");d.className="ph";d.textContent=img.alt||"Gambar tidak tersedia";img.replaceWith(d)};

function card(p){
  var f=isFav(p.id);
  return '<article class="card"><div class="img"><img src="'+p.img+'" alt="'+esc(p.name)+'" loading="eager" decoding="async"'+(p.id<=2?' fetchpriority="high"':'')+' onerror="fb(this)">'+
  '<button class="fav'+(f?' on':'')+'" data-a="tf" data-id="'+p.id+'" aria-pressed="'+f+'" aria-label="'+(f?'Hapus dari favorit':'Tambah ke favorit')+'">'+I("heart",20)+'</button></div>'+
  '<div class="row"><h2>'+esc(p.name)+'</h2><span class="bd">Produk</span></div><p>'+esc(p.desc)+'</p></article>';
}
function empty(t,s,btn){return '<div class="empty"><b>'+t+'</b>'+s+(btn||'')+'</div>'}

function pageKatalog(){
  var h='<div class="th"><h1>Katalog Gudang</h1><button class="ib" data-a="refresh" aria-label="Muat ulang katalog">'+I("refresh",26)+'</button></div>';
  if(S.cat!==null)h+='<span class="chip">'+esc(CATS[S.cat])+'<button class="ib" style="width:28px;height:28px" data-a="clr" aria-label="Hapus filter">'+I("x",16)+'</button></span>';
  if(S.loading)return h+'<div class="grid"><div class="sk"></div><div class="sk"></div></div>';
  if(S.error)return h+empty("Gagal memuat katalog","<div>Periksa koneksi lalu coba lagi.</div>",'<br><button data-a="refresh">Coba lagi</button>');
  var l=PRODUCTS.filter(function(p){return S.cat===null||p.cat===S.cat});
  if(!l.length)return h+empty("Belum ada produk","<div>Kategori ini belum memiliki produk.</div>",'<br><button data-a="clr">Lihat semua produk</button>');
  return h+'<div class="grid">'+l.map(card).join("")+'</div>';
}
function pageFav(){
  var h='<div class="th"><h1>Favorit</h1></div>',l=PRODUCTS.filter(function(p){return isFav(p.id)});
  if(!l.length)return h+empty("Belum ada favorit","<div>Tap ikon hati pada produk untuk menyimpannya di sini.</div>",'<br><button data-a="go" data-p="katalog">Lihat katalog</button>');
  return h+'<div class="grid">'+l.map(card).join("")+'</div>';
}
function pageTesti(){
  var h='<div class="th"><h1>Testimoni</h1></div><p class="note">Data testimoni asli belum tersedia. Kartu di bawah hanya placeholder dan perlu diganti.</p><div class="grid">';
  for(var i=1;i<=2;i++)h+='<article class="card"><span class="tag" style="align-self:flex-start">PLACEHOLDER</span><h2 style="margin-top:14px">Nama pelanggan '+i+'</h2><p>Teks testimoni pelanggan akan tampil di sini.</p></article>';
  return h+'</div>';
}

function drawer(){
  var q=S.q.trim().toLowerCase(),items=CATS.map(function(c,i){return [c,i]}).filter(function(x){return !q||x[0].toLowerCase().indexOf(q)>-1});
  var nav=[["katalog","Katalog","home"],["testimoni","Testimoni","play"],["favorit","Favorit","heart"]];
  var h='<div class="dh"><img src="'+LOGO+'" alt="Zxco Stores"><button class="ib" data-a="close" aria-label="Tutup menu">'+I("x",28)+'</button></div>';
  nav.forEach(function(n){h+='<button class="nv'+(S.page===n[0]?' on':'')+'" data-a="go" data-p="'+n[0]+'">'+I(n[2],28)+n[1]+'</button>'});
  h+='<hr><label class="sb">'+I("search",24)+'<input id="q" type="search" placeholder="Cari kategori..." value="'+esc(S.q)+'" autocomplete="off"></label><hr><div class="ct">COLLECTION</div><div id="cl">'+clist(items)+'</div>';
  $dr.innerHTML=h;
}
function clist(items){
  if(!items.length)return '<div class="none">Kategori tidak ditemukan.</div>';
  return items.map(function(x){return '<button class="cl'+(S.cat===x[1]&&S.page==="katalog"?' on':'')+'" data-a="cat" data-i="'+x[1]+'">'+I("folder",28)+'<span>'+esc(x[0])+'</span></button>'}).join("");
}

function render(){
  document.querySelector('[data-a="fav"]').innerHTML=I("heart",26)+(S.favs.length?'<span class="cnt">'+S.favs.length+'</span>':'');
  document.querySelector('[data-a="open"]').innerHTML=I("menu",28);
  $m.innerHTML=S.page==="favorit"?pageFav():S.page==="testimoni"?pageTesti():pageKatalog();
  if(!S.open)drawer();
}
function setOpen(v){
  S.open=v;if(v)drawer();
  $dr.classList.toggle("on",v);$ov.classList.toggle("on",v);$dr.setAttribute("aria-hidden",!v);
  document.body.classList.toggle("lock",v);
  if(v)$dr.scrollTop=0;
}
function load(){
  clearTimeout(tm);S.loading=true;S.error=false;render();
  tm=setTimeout(function(){S.loading=false;render()},650);
}
function go(p){
  S.page=p;if(location.hash!=="#"+p)location.hash=p;
  setOpen(false);render();window.scrollTo(0,0);
}

document.addEventListener("click",function(e){
  if(e.target===$ov)return setOpen(false);
  var b=e.target.closest("[data-a]");if(!b)return;
  var a=b.dataset.a;
  if(a==="open")setOpen(true);
  else if(a==="close")setOpen(false);
  else if(a==="fav")go("favorit");
  else if(a==="go")go(b.dataset.p);
  else if(a==="tf")toggleFav(+b.dataset.id);
  else if(a==="refresh"){S.page="katalog";load()}
  else if(a==="clr"){S.cat=null;render()}
  else if(a==="cat"){var i=+b.dataset.i;S.cat=(S.cat===i&&S.page==="katalog")?null:i;S.page="katalog";if(location.hash!=="#katalog")location.hash="katalog";setOpen(false);load();window.scrollTo(0,0)}
});
document.addEventListener("input",function(e){
  if(e.target.id!=="q")return;
  S.q=e.target.value;var q=S.q.trim().toLowerCase();
  document.getElementById("cl").innerHTML=clist(CATS.map(function(c,i){return [c,i]}).filter(function(x){return !q||x[0].toLowerCase().indexOf(q)>-1}));
});
document.addEventListener("keydown",function(e){if(e.key==="Escape"&&S.open)setOpen(false)});
window.addEventListener("hashchange",function(){
  var p=location.hash.slice(1);
  if(["katalog","testimoni","favorit"].indexOf(p)>-1&&p!==S.page){S.page=p;setOpen(false);render()}
});
(function(){var p=location.hash.slice(1);if(["katalog","testimoni","favorit"].indexOf(p)>-1)S.page=p;load()})();
