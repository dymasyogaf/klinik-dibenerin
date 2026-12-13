# TECHNICAL MIGRATION & DEPLOYMENT BRIEF: `klinik.dibenerin.com` (Astro + Cloudflare Pages)

## 1. KONTEKS & TUJUAN EKSEKUSI
* **Peran AI Agent:** Anda adalah Senior Fullstack & Astro Frontend Engineer.
* **Tugas Utama:** Melakukan migrasi prototipe single-file HTML (`klinik-demo.html`) menjadi proyek **Astro** yang modular, bersih, cepat (*Lighthouse 95+*), ramah SEO, dan siap di-*deploy* langsung ke **Cloudflare Pages** pada subdomain `klinik.dibenerin.com`.
* **Aturan Desain:** Pertahankan 100% estetika visual, palet warna (*Teal + Slate*), tipografi (*Plus Jakarta Sans & Inter*), *bespoke SVG logo*, *zero emoji* (gunakan Lucide Icons), dan seluruh fungsionalitas interaktif dari `klinik-demo.html`.

---

## 2. TECH STACK & DEPENDENCIES
Inisialisasi proyek menggunakan stack berikut:
* **Framework:** Astro (latest stable, mode `static` untuk performa maksimal di Cloudflare Pages).
* **Styling:** Tailwind CSS (`@tailwindcss/vite` atau `@astrojs/tailwind` sesuai versi Astro yang terpasang).
* **Icons:** `lucide` atau `lucide-astro` (JANGAN gunakan CDN script di production jika bisa di-bundle langsung).
* **Fonts:** `@fontsource/plus-jakarta-sans` & `@fontsource/inter` (atau Google Fonts dengan `preconnect` & `display=swap`).
* **Deployment Target:** Cloudflare Pages (Static Site).

---

## 3. STRUKTUR FOLDER & ORGANISASI FILE (WAJIB RAPI)
Pecah kode monolitik dari `klinik-demo.html` menjadi struktur modular berikut:

```text
klinik/
├── public/
│   ├── favicon.svg              # Bespoke SVG logo Sentosa Dental Care
│   ├── robots.txt               # Allow all + sitemap reference
│   └── og-image.jpg             # Thumbnail preview saat link dikirim via WhatsApp!
├── src/
│   ├── assets/
│   │   └── images/              # Simpan gambar dokter, interior, & artikel secara lokal
│   ├── components/
│   │   ├── AgencyTopBar.astro   # Sticky bar identitas dibenerin.com
│   │   ├── Navbar.astro         # Header glassmorphism + mobile drawer
│   │   ├── Footer.astro         # Pre-footer pitch pemilik klinik + 4-col enterprise footer
│   │   ├── MobileStickyBar.astro# Sticky bottom CTA khusus mobile
│   │   ├── HeroSection.astro    # Hero + Live Operational Status Badge
│   │   ├── BookingWidget.astro  # Smart Booking, Cost Estimator & Live WA Ticket Preview
│   │   ├── ServiceCard.astro    # Kartu layanan reusable
│   │   ├── DoctorCard.astro     # Kartu profil dokter + nomor SIP
│   │   └── ReviewsSection.astro # Kartu ulasan gaya Google Maps
│   ├── data/
│   │   ├── clinicConfig.ts      # Variabel terpusat (No WA Klinik, No WA Agency, Alamat, Jam)
│   │   ├── services.ts          # Data array layanan, kategori, harga, durasi, ikon
│   │   └── doctors.ts           # Data array dokter, SIP, almamater, jadwal & slot jam
│   ├── layouts/
│   │   └── BaseLayout.astro     # Wrapper HTML, Meta SEO, OpenGraph WA, Fonts, TopBar, Navbar, Footer
│   ├── pages/
│   │   ├── index.astro          # Halaman Beranda (Hero, BookingWidget, Featured Services, Doctors, Reviews, Map)
│   │   ├── layanan.astro        # Halaman Katalog Layanan & Filter Kategori
│   │   ├── dokter.astro         # Halaman Profil Dokter & Matriks Jadwal Mingguan
│   │   ├── edukasi.astro        # Halaman Artikel Edukasi SEO + FAQ Accordion
│   │   └── tentang.astro        # Halaman Tentang Klinik, Legalitas, & Pilar Sterilisasi
│   └── styles/
│       └── global.css           # Tailwind directives & custom utility classes
├── astro.config.mjs
├── package.json
└── tsconfig.json
```

---

## 4. MANAJEMEN ASET & DATA TERPUSAT (CENTRALIZED CONFIG)

### A. Konfigurasi Terpusat (`src/data/clinicConfig.ts`)
Buat satu file konfigurasi agar developer mudah mengganti data saat *duplikasi* untuk klien asli nanti:
```ts
export const CLINIC_CONFIG = {
  brandName: "Sentosa Dental Care",
  agencyName: "dibenerin.com",
  clinicWaNumber: "6281234567890", // Ganti dengan nomor WA admin demo/agen
  agencyWaNumber: "6281234567890", // Nomor WA resmi dibenerin.com
  address: "Jl. Kaliurang KM 7,5 No. 48, Condongcatur, Kec. Depok, Sleman, DIY 55281",
  phoneDisplay: "(0274) 884-2910",
  email: "halo@sentosadental.id",
  mapsUrl: "https://maps.google.com/?q=Jalan+Kaliurang+KM+7.5+Sleman+Yogyakarta",
};
```

### B. Optimasi Gambar & Aset
1. Unduh atau siapkan gambar lokal untuk foto dokter dan interior klinik di `src/assets/images/` agar tidak bergantung pada hotlink eksternal yang bisa *broken*, lalu render menggunakan komponen `<Image />` bawaan Astro (otomatis convert ke WebP & lazy-load).
2. Jika sementara masih menggunakan URL Unsplash, pastikan tetap menggunakan parameter `?auto=format&fit=crop&w=800&q=80` dan atribut `loading="lazy"` (kecuali gambar Hero gunakan `loading="eager"`).
3. Ekstrak SVG logo *Sentosa Dental Care* menjadi `public/favicon.svg` agar tab browser terlihat profesional.

---

## 5. MIGRASI ROUTING & INTERAKTIVITAS
1. **Multi-Page Routing Asli:** Ubah sistem *tab switcher* (`switchPage()`) di prototipe HTML menjadi *routing* halaman asli Astro (`/`, `/layanan`, `/dokter`, `/edukasi`, `/tentang`).
2. **State Passing via URL Query Params:**
   * Saat user mengklik tombol *"Pilih di Booking"* dari halaman `/layanan` atau *"Booking Dokter Ini"* dari halaman `/dokter`, arahkan ke `/?service=scaling#booking-widget-section` atau `/?doctor=dr-anisa#booking-widget-section`.
   * Script di `BookingWidget.astro` harus membaca `URLSearchParams` saat halaman dimuat agar layanan/dokter tersebut otomatis terpilih.
3. **Interaktivitas Client-Side (`<script>` di Astro):**
   * Pastikan fitur **Smart Booking & Cost Estimator** (multi-select layanan, hitung total biaya & durasi, pilih dokter & slot jam, live preview bubble WhatsApp, generate kode `#KLN-XXX`, copy text, dan link `wa.me`) berjalan 100% mulus tanpa error di console.
   * Pastikan **Live Operational Status Badge** di Hero menghitung jam lokal browser secara dinamis.
   * Pastikan **Mobile Navigation Drawer**, **Filter Kategori Layanan**, dan **FAQ Accordion** berfungsi sempurna.

---

## 6. SEO, WHATSAPP PREVIEW (OPEN GRAPH), & CLOUDFLARE PAGES SETUP

### A. Open Graph (Wajib untuk Outreach via WhatsApp!)
Karena link `klinik.dibenerin.com` akan dikirim lewat *cold/warm outreach* di WhatsApp, `BaseLayout.astro` **WAJIB** memiliki meta tag Open Graph lengkap:
* `og:title`: `"Sentosa Dental Care — Demo Sistem Web & Reservasi Klinik oleh dibenerin.com"`
* `og:description`: `"Lihat simulasi biaya perawatan transparan, jadwal dokter real-time, dan sistem booking otomatis ke WhatsApp."`
* `og:image`: `https://klinik.dibenerin.com/og-image.jpg`
* `og:type`: `website`

### B. Konfigurasi Astro untuk Cloudflare Pages (`astro.config.mjs`)
```js
import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  site: 'https://klinik.dibenerin.com',
  output: 'static',
  vite: {
    plugins: [tailwindcss()],
  },
});
```

### C. Verifikasi Sebelum Deploy
AI Agent wajib menjalankan langkah pengecekan ini di terminal sebelum menyatakan selesai:
1. `npm run build` — Pastikan build selesai tanpa error TypeScript maupun Astro.
2. `npm run preview` — Pastikan seluruh rute (`/`, `/layanan`, `/dokter`, `/edukasi`, `/tentang`) dan widget interaktif berjalan normal.
3. Hapus file prototipe mentah `klinik-demo.html` dari root (atau pindahkan ke folder `_archive/` yang di-ignore `.gitignore`) agar repositori bersih saat di-push ke GitHub dan dihubungkan ke **Cloudflare Pages** (Build command: `npm run build`, Build output directory: `dist`).