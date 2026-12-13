# PRE-DEPLOYMENT AUDIT & HARDENING CHECKLIST: `klinik.dibenerin.com`

## 1. KONTEKS & TUJUAN AUDIT
* **Peran AI Agent:** Anda adalah Senior Web Security, Performance & DevOps Engineer.
* **Tugas Utama:** Melakukan audit menyeluruh terhadap proyek Astro `klinik` sebelum di-push ke GitHub dan di-deploy ke **Cloudflare Pages** (`https://klinik.dibenerin.com`), memastikan seluruh aspek keamanan, privasi data, meta tag WhatsApp preview, dan arsitektur *clone-ready* telah terpenuhi tanpa error.
* **Aturan Penting:** Jangan merusak tampilan UI/UX yang sudah ada. Fokus pada konfigurasi, keamanan, performa, dan kebersihan kode.

---

## 2. AUDIT METADATA, SEO & WHATSAPP OPEN GRAPH (KRUSIAL UNTUK OUTREACH)

### A. Pencegahan Indeks Google pada Subdomain Demo (`noindex`)
* **Masalah:** Karena `klinik.dibenerin.com` adalah website demo dengan brand fiktif (*Sentosa Dental Care*), halaman ini **tidak boleh** terindeks oleh mesin pencari Google agar tidak membingungkan calon pasien asli atau bentrok dengan klinik klien.
* **Tugas Audit:**
  1. Periksa `src/layouts/BaseLayout.astro`.
  2. Tambahkan flag konfigurasi di `src/data/clinicConfig.ts`, misalnya: `isDemoMode: true`.
  3. Jika `isDemoMode === true`, render `<meta name="robots" content="noindex, nofollow" />` di dalam `<head>`. Jika `false` (saat dikloning untuk klien asli), render `<meta name="robots" content="index, follow" />`.
  4. Perbarui `public/robots.txt` agar menyesuaikan mode demo (`Disallow: /` saat mode demo aktif, dengan komentar panduan untuk mengaktifkannya saat mode production klien).

### B. Audit Open Graph (OG) untuk Preview WhatsApp
* **Masalah:** Link `https://klinik.dibenerin.com` akan dikirim secara masif via WhatsApp. Jika tag OG kurang lengkap atau ukuran gambar salah, preview link di WA akan terlihat rusak atau kosong.
* **Tugas Audit:**
  1. Pastikan di `BaseLayout.astro` terdapat tag lengkap dengan URL absolut:
     - `<meta property="og:site_name" content="dibenerin.com — Live Demo Sistem Klinik" />`
     - `<meta property="og:title" content="Sentosa Dental Care — Sistem Web & Reservasi Klinik" />`
     - `<meta property="og:description" content="Simulasi biaya perawatan transparan, jadwal dokter real-time, dan booking otomatis terintegrasi WhatsApp." />`
     - `<meta property="og:url" content={Astro.url.href} />`
     - `<meta property="og:image" content="https://klinik.dibenerin.com/og-image.jpg" />`
     - `<meta property="og:image:width" content="1200" />`
     - `<meta property="og:image:height" content="630" />`
     - `<meta name="twitter:card" content="summary_large_image" />`
  2. Pastikan file `public/og-image.jpg` benar-benar ada, tidak korup, dan ukurannya ringan (< 300 KB) agar cepat dimuat oleh crawler WhatsApp.

---

## 3. AUDIT KEAMANAN & CLOUDFLARE PAGES HEADERS

### A. Tambahkan File `public/_headers` (Cloudflare Pages Security)
* Buat file `public/_headers` dengan konfigurasi standar keamanan industri agar mendapatkan nilai **A** pada security headers audit:
```text
/*
  X-Frame-Options: DENY
  X-Content-Type-Options: nosniff
  Referrer-Policy: strict-origin-when-cross-origin
  Permissions-Policy: camera=(), microphone=(), geolocation=()
  X-XSS-Protection: 1; mode=block

/_astro/*
  Cache-Control: public, max-age=31536000, immutable
```

### B. Audit External Links & XSS Prevention
1. Scan seluruh file `.astro` di `src/`: pastikan **setiap** tag `<a ... target="_blank">` memiliki atribut `rel="noopener noreferrer"`.
2. Periksa input user pada `BookingWidget.astro` (Nama, No WA, Catatan): pastikan input hanya dirender menggunakan `.textContent` atau di-encode via `encodeURIComponent()` sebelum masuk ke URL `wa.me`, **jangan pernah** menggunakan `innerHTML` dengan input mentah dari user untuk mencegah DOM-based XSS.

---

## 4. AUDIT KODE, DEPRECATION & CLONE-READINESS

### A. Perbaikan Hint Deprecation (`document.execCommand`)
* Pada laporan build sebelumnya terdapat *1 hint deprecation* dari `document.execCommand("copy")` di `src/components/BookingWidget.astro`.
* **Tugas Audit:** Perbarui fungsi salin teks tiket booking agar menggunakan modern `navigator.clipboard.writeText(msg)` sebagai metode utama, dan simpan `document.execCommand("copy")` hanya sebagai fallback di dalam blok `catch` (atau bungkus dengan tipe aman agar linter/checker bersih 0 hint).

### B. Audit Konfigurasi Terpusat (1-File Clone Ready)
* Pastikan tidak ada nomor WhatsApp, alamat klinik, email, nama brand, atau link Google Maps yang di-*hardcode* di dalam komponen (`Navbar.astro`, `Footer.astro`, `BookingWidget.astro`, `AgencyTopBar.astro`, maupun halaman `/tentang`).
* Semuanya **wajib** ditarik dari satu sumber kebenaran: `src/data/clinicConfig.ts`.
* Cek ulang seluruh file di proyek dan pastikan tidak ada kredensial sensitif, API key, atau file `.env` yang tertinggal sebelum di-push ke GitHub.

### C. Audit Performa & Core Web Vitals
1. Pastikan gambar utama di `HeroSection.astro` menggunakan `loading="eager"` dan `fetchpriority="high"` agar skor **LCP (Largest Contentful Paint)** di bawah 1.2 detik.
2. Pastikan gambar di bawah lipatan layar (*below the fold* seperti foto dokter, artikel, dan interior klinik) menggunakan `loading="lazy"` dan `decoding="async"`.
3. Pastikan seluruh ikon menggunakan bundle lokal (`lucide-astro` atau inline SVG), **tidak ada** request ke CDN eksternal yang memblokir render.

---

## 5. LAPORAN AKHIR AUDIT (OUTPUT YANG DIHARAPKAN)
Setelah memperbaiki seluruh poin di atas, AI Agent wajib menjalankan:
1. `npm run check` (Pastikan 0 error, 0 warning, 0 hint).
2. `npm run build` (Pastikan folder `dist/` terbentuk bersih termasuk `_headers`, `og-image.jpg`, dan `favicon.svg`).
3. Buatkan ringkasan singkat perubahan yang dilakukan agar developer siap melakukan `git push` dan menghubungkannya ke Cloudflare Pages.