# ZXCO Stores

Website katalog produk ZXCO Stores. Dibangun sebagai static site mobile-first agar mudah dijalankan dan dipublikasikan melalui GitHub Pages.

## Fitur
- Katalog produk dan filter kategori
- Drawer navigasi dengan pencarian kategori
- Favorit tersimpan di localStorage
- Halaman testimoni dengan penanda placeholder
- Responsive mobile, tablet, dan desktop

## Menambahkan gambar
Salin aset dari ZIP proyek ke struktur berikut:
```
assets/logo.webp
assets/products/produk01.webp
...
assets/products/produk10.webp
```
Jika aset belum tersedia, website menampilkan fallback tanpa broken image.

## Menjalankan
Buka `index.html` langsung di browser. Tidak membutuhkan build step atau dependency.

## Deploy GitHub Pages
Settings → Pages → Deploy from a branch → pilih `main` dan folder `/ (root)`.
