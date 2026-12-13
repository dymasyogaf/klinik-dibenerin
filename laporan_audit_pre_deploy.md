# Laporan Audit Pre-Deploy

Tanggal: 13 Desember 2026

## Ringkasan

Checklist keamanan pre-deploy sudah dieksekusi. Mode demo sekarang menandai halaman `noindex, nofollow`, robots.txt dan security headers dibuat untuk Cloudflare Pages, metadata WhatsApp OG diperbaiki, dan sumber data klinik tetap terpusat di `src/data/clinicConfig.ts`.

## Perubahan

- Menambahkan `isDemoMode: true`; `BaseLayout.astro` memilih robots directive dari flag tersebut.
- Mengganti file robots statis dengan endpoint Astro yang menghasilkan `Disallow: /` untuk demo atau `Allow: /` untuk klien, serta menambahkan panduan clone.
- Menambahkan `public/_headers` dengan frame, MIME, referrer, permissions, XSS, dan cache headers sesuai checklist.
- Melengkapi OG site name, title, description, URL absolut, ukuran gambar, dan Twitter card. Karakter em dash sudah diverifikasi sebagai U+2014.
- Memeriksa `public/og-image.jpg`: JPEG 1200 x 630, 106.584 byte (di bawah 300 KB).
- Menghapus penggunaan `document.execCommand`; penyalinan tiket memakai Clipboard API dan menampilkan status jika gagal.
- Mengganti pengosongan DOM melalui `innerHTML` dengan `replaceChildren()`. Nilai input tetap ditampilkan melalui `textContent` dan di-encode sebelum membentuk URL WhatsApp.
- Memusatkan referensi nama brand di komponen dan halaman ke `CLINIC_CONFIG`.
- Memperbarui nomor WhatsApp klinik dan agency di konfigurasi menjadi `+62 896-6120-9500`.
- Menambahkan `decoding="async"` pada gambar; gambar hero tetap `loading="eager"` dengan `fetchpriority="high"`, gambar bawah lipatan memakai lazy loading.

## Hasil pemeriksaan

| Pemeriksaan | Hasil |
| --- | --- |
| `npm run check` | 0 error, 0 warning, 0 hint (22 file). |
| `npm run build` | Berhasil; 5 halaman statis dibuat. |
| Output `dist/_headers`, `dist/robots.txt`, `dist/og-image.jpg`, `dist/favicon.svg` | Semua tersedia. |
| Robots demo | `Disallow: /`. |
| OG URL | Absolut: `https://klinik.dibenerin.com/`. |
| Rute lokal termasuk `/robots.txt` | Semua HTTP 200. |
| Link `target="_blank"` | Semua memiliki `rel="noopener noreferrer"`. |
| CDN ikon/font | Tidak ditemukan; ikon Lucide dan font dibundel lokal. |
| File `.env*` | Tidak ditemukan dalam file proyek yang diperiksa. |

## Status deploy

Konfigurasi siap untuk Cloudflare Pages (`npm run build`, output `dist`). Perubahan audit ini belum di-commit atau di-push dan situs belum di-deploy; security headers perlu dikonfirmasi kembali setelah berada di edge Cloudflare.
