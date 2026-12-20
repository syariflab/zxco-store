ZXCO STORES - Katalog Gudang

Cara menjalankan:
1. Ekstrak zip.
2. Buka index.html di browser, atau jalankan server lokal:
   python3 -m http.server 8000  lalu buka http://localhost:8000

Struktur:
- index.html  : kerangka halaman (header, area konten, drawer)
- style.css   : desain (warna, font Quicksand, drawer, kartu)
- data.js     : daftar gambar dan logo
- app.js      : kategori, produk, state, render, favorit (localStorage), drawer
- assets/     : logo.webp dan produk/produk01-10.webp

Ganti data:
- Kategori dan produk ada di app.js (CATS, DESC, PRODUCTS).
- Ganti gambar dengan menimpa file di assets/produk/ (nama sama).
- Font Quicksand dimuat dari Google Fonts, butuh internet.
