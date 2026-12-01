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

## Yang Perlu Diganti Sebelum Live

| Apa | Di mana |
|---|---|
| Nomor WhatsApp | `assets/js/main.js` → cari `WA_NUMBER` |
| Alamat toko | `index.html` → cari `[Alamat Toko Mirzacell]` |
| Jam buka | `index.html` (tabel jam) & `assets/js/main.js` (cari `h >= 7 && h < 21`) |
| Domain di sitemap | `sitemap.xml` & `robots.txt` → ganti `GANTI-DOMAIN-ANDA` |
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

3. **Website langsung live** di `https://mirzacell.pages.dev`

4. **Update berikutnya**: cukup edit file → `git add .` → `git commit` → `git push`. Cloudflare otomatis deploy ulang.

## Cara Pasang Domain Custom (mirzacell.my.id)

1. Di Cloudflare: **Workers & Pages** → project kamu → tab **Custom domains** → **Set up a custom domain** → masukkan `mirzacell.my.id`
2. Ikuti instruksi DNS yang muncul (domain harus dikelola di Cloudflare DNS)
3. Tunggu beberapa menit sampai SSL aktif
