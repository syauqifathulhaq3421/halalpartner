# Panduan Website halallegalpartner.id

Website statis (HTML, CSS, JS biasa). Tidak butuh database atau server khusus. Setiap halaman punya URL sendiri (misalnya `/layanan.html`), sehingga semuanya bisa diindeks Google.

## 1. Data yang sudah terisi

Nomor WhatsApp (0821-1551-2356), email, nama, nomor sertifikat BNSP, wilayah layanan, jam layanan, dan 12 foto dokumentasi sudah dimasukkan. Tombol WhatsApp di semua halaman sudah mengarah ke nomor tersebut.

Yang masih bisa ditambahkan nanti:
- `gaId` (Google Analytics 4) di `assets/js/main.js`, setelah akun GA4 dibuat.
- Link Instagram/TikTok di footer, setelah akunnya dibuat.
- Testimoni klien (hanya dari klien yang memberi izin).

## 2. Cara mengganti website di GitHub (tanpa aplikasi apa pun)

Website Anda sekarang ada di repositori GitHub `syauqifathulhaq3421/halalpartner` dan tayang lewat GitHub Pages dengan domain halallegalpartner.id (diatur oleh file `CNAME`).

1. Ekstrak zip ini di komputer.
2. Login ke github.com dengan akun pemilik repositori, buka repositori `halalpartner`.
3. Klik **Add file > Upload files**.
4. Buka folder hasil ekstrak, pilih **semua isinya** (index.html, file .html lain, folder `assets`, `CNAME`, `sitemap.xml`, `robots.txt`), lalu seret ke halaman GitHub. Jangan seret foldernya sendiri, tetapi isinya.
5. Tunggu sampai semua file selesai terunggah, lalu klik **Commit changes**.
6. Tunggu 1–5 menit, lalu buka halallegalpartner.id (tekan Ctrl+F5 untuk memuat ulang).

File `index.html` lama otomatis tertimpa. File lama lain boleh dihapus (buka file > ikon titik tiga > Delete file):
- `halalin.id - backup.html` (sebaiknya dihapus karena masih memuat nama lama)
- `favicon.svg`, `favicon.png`
- folder `Dokumentasi Fasilitasi Sertifikat Halal` (fotonya sudah dikompres dan disalin ke `assets/img/dokumentasi/`; folder aslinya berukuran besar, sekitar 175 MB)

**Jangan hapus file `CNAME`**, karena file itu yang menyambungkan domain halallegalpartner.id.

Cek juga: Settings > Pages > pastikan "Enforce HTTPS" dicentang.

## 3. Mengubah isi di kemudian hari

Buka file di GitHub, klik ikon pensil (Edit), ubah teksnya, lalu klik **Commit changes**. Perubahan tayang dalam beberapa menit.

## 4. Google Search Console (wajib, supaya muncul di Google)

1. Buka search.google.com/search-console, tambahkan properti **Domain** `halallegalpartner.id` (verifikasi lewat DNS), atau properti **URL prefix** dengan metode tag HTML.
2. Jika memakai tag HTML: tempel tag `<meta name="google-site-verification" ...>` di setiap halaman, tepat di baris komentar "Verifikasi Google Search Console" di dalam `<head>`. (Cukup di `index.html` sudah memadai untuk verifikasi.)
3. Menu **Sitemaps** > kirim `sitemap.xml`.
4. Menu **URL Inspection** > minta pengindeksan untuk beranda dan 4 artikel.

## 5. Struktur file

```
index.html                 Beranda
layanan.html               SEHATI, Reguler, SJPH berkelanjutan (#sehati, #reguler, #berkelanjutan)
sektor.html + sektor-*.html   6 halaman sektor
wilayah-jawa-barat.html, wilayah-indonesia-luar-negeri.html   halaman wilayah
portofolio.html, tentang.html, faq.html, cek-kelayakan.html, blog.html, 404.html
artikel-*.html             4 artikel pertama
en/                        versi bahasa Inggris (17 halaman)
sitemap.xml, robots.txt
assets/css/style.css, assets/js/main.js
assets/img/                logo, favicon, og-image (gambar saat link dibagikan di WA/medsos)
assets/img/dokumentasi/    12 foto dokumentasi (dikompres)
CNAME                      domain untuk GitHub Pages (jangan dihapus)
```

## 6. Menambah artikel baru

Salin salah satu file `artikel-*.html`, ganti judul (di `<title>`, `og:title`, `<h1>`, dan JSON-LD), deskripsi, isi, tanggal, dan sumber. Lalu:
- tambahkan kartunya di `blog.html` (pindahkan dari bagian "Segera terbit"),
- tambahkan URL-nya di `sitemap.xml`,
- minta pengindeksan di Search Console.

Target: 1 artikel per minggu, sesuai daftar judul di dokumen Rencana Promosi.

## 7. Hal yang sengaja tidak dipakai

- **Label Halal Indonesia dan logo BPJPH tidak dipakai** di website. Label itu hanya untuk produk yang bersertifikat, bukan untuk jasa konsultan.
- Disclaimer di footer menegaskan bahwa Halal Legal Partner bukan kantor hukum dan bukan bagian dari BPJPH, LPH, MUI, atau program pemerintah. Pertahankan disclaimer ini.
- Angka aturan (PP 40/2026, tenggat 2028) sesuai penjelasan BPJPH per Oktober 2026. Periksa kembali bila ada aturan baru, lalu perbarui notice-bar, FAQ, dan artikel.

## 8. Versi bahasa Inggris

Versi Inggris ada di folder `en/` (alamat: halallegalpartner.id/en/). Ada 17 halaman: beranda, layanan, 6 sektor, halaman khusus produsen luar negeri (`international.html`), portofolio, tentang, FAQ, kontak/cek rute, insights, dan 2 artikel (jadwal wajib halal PP 40/2026 dan langkah skema reguler).

- Tombol **EN / ID** di kanan atas setiap halaman berpindah ke halaman pasangannya.
- Setiap pasangan halaman saling ditautkan dengan tag `hreflang`, sehingga Google menampilkan versi yang sesuai bahasa pencarinya. Sitemap sudah memuat URL kedua bahasa.
- Halaman yang hanya ada dalam bahasa Indonesia: halaman Jawa Barat (SEHATI) serta artikel SPPG dan RPU. Tombol EN di halaman tersebut mengarah ke beranda atau Insights versi Inggris.
- Formulir di `en/contact.html` menanyakan lokasi produksi (Indonesia/luar negeri) dan mengirim pesan WhatsApp dalam bahasa Inggris.
- Saat mengunggah ke GitHub, pastikan folder `en` ikut terunggah (seret bersama folder `assets`).
- Jika mengubah isi di satu bahasa, ubah juga di bahasa lainnya agar tetap sama.
