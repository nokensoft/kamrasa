# Kamrasa Cafe — Landing Page

Website resmi Kamrasa Cafe: **https://nokensoft.github.io/kamrasa/**

> Kam Ngopi · Kam Makan — *Kalo su duduk, lupa pulang.*

Situs statis multi halaman (HTML + Tailwind CSS CDN + Alpine.js + Font Awesome), tanpa proses build. Cocok untuk GitHub Pages.

## Halaman

| URL | File | Isi |
| --- | --- | --- |
| `/` | `index.html` | Beranda: hero, menu andalan, cerita bar, menu transparan, galeri ringkas, CTA |
| `/menu/` | `menu/index.html` | Menu lengkap dengan pencarian, filter kategori, filter rekomendasi, kartu menu asli + unduh PDF |
| `/galeri/` | `galeri/index.html` | Galeri foto dengan lightbox |
| `/tentang/` | `tentang/index.html` | Cerita dan nilai Kamrasa |
| `/kontak/` | `kontak/index.html` | Info kontak, petunjuk arah Google Maps, QR code ke website |
| | `404.html` | Halaman tidak ditemukan |

Setiap halaman ada di subfolder sendiri supaya URL tanpa `.html`. File `menu.html`, `galeri.html`, `tentang.html`, `kontak.html` di root hanya pengalih ke URL baru. Halaman di subfolder memakai path `../assets/...`.

## Mengubah konten

- **Menu & harga:** `assets/js/menu-data.js` (satu file untuk semua halaman).
- **Alamat, jam buka, WhatsApp, Instagram, TikTok, Google Maps:** `assets/js/site-config.js`. Kolom kosong otomatis disembunyikan.
- **Warna brand:** konfigurasi `tailwind.config` di `<head>` setiap halaman dan variabel di `assets/css/style.css`.

## Warna & font brand

| Nama | Hex | Pemakaian |
| --- | --- | --- |
| Brand green | `#00653D` | Warna utama (latar menu "Kam Ngopi", judul menu) |
| Deep green | `#0B3D2A` | Footer, overlay foto, tombol gelap |
| Mint | `#9FE3C0` | Aksen di atas hijau |
| Kraft | `#AE8B61` | Aksen dari latar menu "Kam Makan" |
| Paper | `#F4F2EE` | Latar halaman |
| Ink | `#1B1B18` | Teks |

Font: **Bebas Neue** (judul, mengikuti poster "USE IT" di dinding cafe) dan **DM Sans** (teks), via fonts.bunny.net.

## Aset

```
assets/
├── img/
│   ├── logo/       Logo & ikon Kamrasa (SVG + PNG transparan: hijau, putih, gelap)
│   ├── products/   Foto produk dipotong dari menu PDF
│   ├── menu/       Kartu menu (JPG) + daftar menu transparan (PNG, versi gelap & putih)
│   ├── gallery/    Foto suasana cafe (+ versi -thumb)
│   ├── og/         Gambar preview link (1200×630)
│   └── qr-kamrasa.(svg|png)  QR code ke website
├── posters/        Poster IG feed 4:5 (1080×1350) & story 9:16 (1080×1920)
├── pdf/            Menu PDF asli
├── css/style.css
└── js/ (main.js, menu-data.js, site-config.js)
```

Logo divektorkan ulang dari menu PDF (resolusi sumber rendah). Jika ada file logo asli (AI/SVG/PNG besar), ganti file di `assets/img/logo/`.

## GitHub Pages

Settings → Pages → Source: *Deploy from a branch* → Branch `main` / `(root)`.

---
Dikembangkan oleh [Nokensoft](https://nokensoft.com).
