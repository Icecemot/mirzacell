# Website Toko Mirzacell 🏪

Website profil toko serba ada Mirzacell — tema hangat & ramah, responsif, siap deploy ke **Cloudflare Pages**.

## Struktur Project

```
├── index.html           → halaman utama
├── 404.html             → halaman error custom
├── favicon.svg          → ikon tab browser
├── robots.txt           → pengaturan SEO
├── sitemap.xml          → peta situs SEO
├── _headers             → aturan cache Cloudflare Pages
├── assets/
│   ├── css/style.css    → semua style
│   ├── js/main.js       → semua interaksi (WA, slider, lightbox)
│   └── img/             → semua foto
```

## Status & Informasi Live

| Item | Nilai |
|---|---|
| Domain | https://mirzacell.my.id |
| WhatsApp | 0812-6294-4771 |
| Alamat | Jl. Roman, Mulyoarjo, Gedog Wetan, Kec. Turen, Kabupaten Malang, Jawa Timur 65175 (RT 02 / RW 02) |
| Jam buka | Setiap hari 07.00 – 21.00 |

## Yang Masih Bisa Diganti

| Apa | Di mana |
|---|---|
| Nomor WhatsApp | `assets/js/main.js` → cari `WA_NUMBER` |
| Alamat toko | `index.html` → cari "Jl. Roman" |
| Jam buka | `index.html` (tabel jam) & `assets/js/main.js` (cari `h >= 7 && h < 21`) |
| Ganti foto | timpa file di `assets/img/` dengan nama file yang sama |

## Cara Deploy ke Cloudflare Pages (via GitHub)

1. **Push ke GitHub**
   ```powershell
   git init
   git add .
   git commit -m "Website Mirzacell v2"
   git branch -M main
   git remote add origin https://github.com/USERNAME-KAMU/mirzacell.git
   git push -u origin main
   ```
   (Buat dulu repository kosong bernama `mirzacell` di github.com)

2. **Hubungkan ke Cloudflare Pages**
   - Buka [dash.cloudflare.com](https://dash.cloudflare.com) → menu **Workers & Pages**
   - Klik **Create** → tab **Pages** → **Connect to Git**
   - Pilih repository `mirzacell`
   - Settings: **Framework preset** = `None`, **Build command** = kosong, **Output directory** = `/`
   - Klik **Save and Deploy** — selesai! 🎉

3. **Website langsung live** di `https://mirzacell.my.id`

4. **Update berikutnya**: cukup edit file → `git add .` → `git commit` → `git push`. Cloudflare otomatis deploy ulang.

## Domain Custom (sudah aktif)

Domain `mirzacell.my.id` sudah terpasang di Cloudflare Pages dengan SSL otomatis. Untuk menambah subdomain lain (misal `www`), tambahkan di tab Custom domains project.
