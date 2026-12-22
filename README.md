# MAININ — Digital Game Store UI (React Part 1 & Part 2)

Aplikasi web **Game Store Ecommerce Dashboard** berbasis **React 19**, **Vite**, **Swiper.js**, dan **Tailwind CSS** untuk Tes Kemampuan Web Developer — Funtasya Academy (mencakup seluruh materi React Game Store UI Part 1 & Part 2).

## Fitur Utama
- **Animated Collapsible Side Menu:** Navigasi responsif (`Home`, `Categories`, `My Library`, `My Bag`) + bottom bar mobile.
- **Dynamic Hero Carousel (Swiper.js) + Video Trailer Toggle:** Slide interaktif dengan tombol **Watch Trailer** (YouTube embed toggle) dan selector vertikal ala Epic Games Store.
- **Fetch Mock API (`public/api/gamesData.json`):** Memuat 8 judul game dengan harga Rupiah, persentase diskon, dan rating.
- **Categories + Live Search & Sort:** Filter genre real-time (`All`, `RPG`, `Action`, `FPS`, `Racing`), pencarian instan, dan pengurutan harga/diskon/rating.
- **My Library & My Shopping Bag (`localStorage`):** Simpan favorit, kelola jumlah item (`+`/`-`), hitung subtotal & total penghematan diskon, serta konfirmasi checkout.

## Menjalankan di Lokal
```bash
npm install
npm run dev
```
Untuk build produksi (siap deploy langsung ke **Vercel / Netlify**):
```bash
npm run build
```
