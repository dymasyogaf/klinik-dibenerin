import type { ImageMetadata } from "astro";
import articleScalingImg from "../assets/images/article-scaling.jpg";
import articleBehelImg from "../assets/images/article-behel.jpg";
import clinicTreatmentImg from "../assets/images/clinic-treatment.jpg";

export type ArticleCategory = "Pencegahan" | "Ortodonti" | "Estetika";

export interface ArticleSection {
  heading: string;
  paragraphs: string[];
  bullets?: string[];
}

export interface ArticleFaq {
  question: string;
  answer: string;
}

export interface ClinicArticle {
  slug: string;
  title: string;
  excerpt: string;
  category: ArticleCategory;
  readTime: string;
  publishedLabel: string;
  reviewerName: string;
  reviewerId: string;
  image: ImageMetadata;
  imageAlt: string;
  serviceId: string;
  ctaEyebrow: string;
  ctaTitle: string;
  ctaDesc: string;
  ctaButtonLabel: string;
  sections: ArticleSection[];
  faqs: ArticleFaq[];
}

export const ARTICLES: ClinicArticle[] = [
  {
    slug: "scaling-karang-gigi",
    title: "Apakah Scaling Karang Gigi Itu Sakit? Ini Fakta Medis & Estimasi Biayanya",
    excerpt:
      "Ketahui cara kerja ultrasonic scaler modern, penyebab rasa ngilu ringan saat pembersihan karang gigi, serta estimasi biaya dan durasi tindakan di klinik.",
    category: "Pencegahan",
    readTime: "4 Menit Baca",
    publishedLabel: "Ditinjau Medis • Desember 2026",
    reviewerName: "drg. Budi Santoso, Sp.KG",
    reviewerId: "dr-budi",
    image: articleScalingImg,
    imageAlt: "Prosedur scaling karang gigi dengan alat ultrasonik modern",
    serviceId: "scaling",
    ctaEyebrow: "Rekomendasi Perawatan Rutin",
    ctaTitle: "Scaling Karang Gigi + Poles Stain",
    ctaDesc: "Estimasi biaya Rp 350.000 • Durasi ± 45 menit • Tanpa antre lama.",
    ctaButtonLabel: "Booking Scaling Sekarang",
    sections: [
      {
        heading: "Mengapa Karang Gigi Tidak Bisa Hilang Hanya dengan Sikat Gigi?",
        paragraphs: [
          "Banyak pasien menunda pembersihan karang gigi (scaling) selama bertahun-tahun karena khawatir prosedur ini menyakitkan atau mengikis lapisan pelindung (email) gigi. Secara medis, anggapan tersebut tidak tepat.",
          "Karang gigi (kalkulus) terbentuk dari plak lunak yang mengalami mineralisasi oleh kalsium dan fosfat dalam air liur. Setelah mengeras dan menempel erat di garis gusi, bulu sikat gigi biasa maupun obat kumur tidak lagi mampu mengangkatnya.",
        ],
      },
      {
        heading: "Bagaimana Teknologi Ultrasonic Scaler Bekerja?",
        paragraphs: [
          "Di Sentosa Dental Care, pembersihan karang gigi menggunakan alat Ultrasonic Scaler modern yang menghasilkan getaran mikro berfrekuensi tinggi disertai semprotan air steril. Getaran ini memecah endapan karang gigi secara selektif tanpa menggores permukaan email asli gigi Anda.",
        ],
        bullets: [
          "Pada kondisi gusi sehat dengan karang ringan, scaling umumnya hanya menimbulkan sensasi geli atau getaran halus.",
          "Bila gusi sedang meradang atau karang menumpuk hingga bawah gusi (subgingiva), dokter dapat mengoleskan gel anestesi topikal agar area tersebut terasa kebas dan tetap nyaman.",
          "Setelah karang terangkat, prosedur ditutup dengan pemolesan (polishing) untuk menghaluskan permukaan gigi agar plak baru tidak mudah menempel kembali.",
        ],
      },
      {
        heading: "Kapan Waktu Ideal untuk Melakukan Scaling?",
        paragraphs: [
          "Dokter gigi menyarankan kontrol dan scaling rutin setiap 6 bulan sekali. Namun, pada perokok aktif, peminum kopi atau teh pekat, serta pengguna behel, pemeriksaan setiap 4 bulan sekali sering kali lebih optimal untuk mencegah radang gusi (gingivitis) dan bau mulut kronis.",
        ],
      },
    ],
    faqs: [
      {
        question: "Apakah gigi akan terasa renggang setelah scaling?",
        answer:
          "Tidak. Sensasi tersebut muncul karena karang gigi tebal yang sebelumnya menumpuk di sela gigi telah bersih, sehingga lidah kembali menyentuh kontur asli gigi.",
      },
      {
        question: "Apakah gusi berdarah saat scaling itu normal?",
        answer:
          "Perdarahan ringan bisa terjadi sementara bila gusi sebelumnya mengalami peradangan akibat tumpukan karang. Setelah karang dibersihkan, jaringan gusi umumnya pulih dalam beberapa hari.",
      },
      {
        question: "Berapa lama proses scaling berlangsung dan berapa biayanya?",
        answer:
          "Satu sesi scaling rahang atas dan bawah rata-rata memakan waktu 30–45 menit dengan estimasi biaya Rp 350.000 sudah termasuk pemolesan stain ringan.",
      },
    ],
  },
  {
    slug: "behel-metal-vs-self-ligating",
    title: "Panduan Memilih Behel Metal vs Self-Ligating untuk Dewasa",
    excerpt:
      "Bandingkan kenyamanan, frekuensi kontrol bulanan, durasi perawatan, serta pemeriksaan awal sebelum memasang behel bersama dokter spesialis ortodonti.",
    category: "Ortodonti",
    readTime: "4 Menit Baca",
    publishedLabel: "Ditinjau Medis • Desember 2026",
    reviewerName: "drg. Anisa Rahmawati, Sp.Ort",
    reviewerId: "dr-anisa",
    image: articleBehelImg,
    imageAlt: "Pemeriksaan susunan gigi dan perawatan ortodonti behel",
    serviceId: "behel",
    ctaEyebrow: "Konsultasi Ortodonti Spesialis",
    ctaTitle: "Analisis Susunan Gigi & Rencana Behel",
    ctaDesc: "Konsultasi awal Rp 150.000 • Durasi ± 30 menit bersama drg. Anisa, Sp.Ort.",
    ctaButtonLabel: "Booking Konsultasi Behel",
    sections: [
      {
        heading: "Pertimbangan Utama Pasien Dewasa Sebelum Memasang Behel",
        paragraphs: [
          "Pemasangan behel di usia dewasa kini semakin umum dilakukan, baik untuk memperbaiki estetika senyum maupun mengatasi gigitan yang tidak seimbang (maloklusi). Dua jenis bracket cekat yang paling sering dibandingkan adalah behel metal konvensional dan self-ligating.",
          "Keduanya sama-sama efektif menggerakkan gigi ke posisi ideal, tetapi mekanisme penguncian kawatnya memengaruhi rasa nyaman dan jadwal kunjungan kontrol ke klinik.",
        ],
      },
      {
        heading: "Perbedaan Utama Metal Konvensional vs Self-Ligating",
        paragraphs: [
          "Pada behel metal konvensional, kawat ortodonti diikat ke bracket menggunakan karet elastis kecil (power O). Sementara pada sistem self-ligating, bracket memiliki klip pengunci built-in tanpa karet pengikat.",
        ],
        bullets: [
          "Gaya gesek & kenyamanan: Self-ligating menghasilkan gesekan lebih rendah sehingga tarikan awal terasa lebih lembut pada minggu pertama aktivasi.",
          "Frekuensi kontrol: Behel konvensional umumnya perlu kontrol tiap 3–4 minggu karena karet elastis mengendur, sedangkan self-ligating dapat dijadwalkan setiap 6–8 minggu sekali.",
          "Kebersihan mulut: Tanpa karet elastis di sekitar bracket, sisa makanan lebih jarang tersangkut dan risiko perubahan warna karet oleh kopi atau teh tidak terjadi.",
          "Efisiensi biaya: Behel metal konvensional memiliki biaya awal yang lebih ekonomis dan tetap menjadi pilihan utama untuk berbagai kasus ortodonti kompleks.",
        ],
      },
      {
        heading: "Tahap Persiapan Sebelum Pemasangan Bracket",
        paragraphs: [
          "Sebelum memasang behel jenis apa pun, kondisi gigi dan gusi harus dipastikan sehat. Dokter spesialis ortodonti akan melakukan pencetakan atau pemindaian gigi, meninjau rontgen panoramik/sefalometri, serta memastikan gigi berlubang sudah ditambal dan karang gigi sudah dibersihkan lewat scaling.",
        ],
      },
    ],
    faqs: [
      {
        question: "Mana yang lebih cepat merapikan gigi: metal atau self-ligating?",
        answer:
          "Kecepatan pergerakan gigi sangat bergantung pada tingkat keparahan susunan gigi dan kedisiplinan kontrol pasien. Pada beberapa kasus berjejal ringan hingga sedang, self-ligating dapat memangkas waktu kursi saat kontrol dan berpotensi mempercepat fase perataan awal.",
      },
      {
        question: "Apakah pasien dewasa tetap bisa memakai behel?",
        answer:
          "Bisa. Selama tulang penyangga gigi (periodontal) dan gusi dalam kondisi sehat, pergerakan gigi ortodonti dapat dilakukan dengan aman di usia 20, 30, hingga 40-an.",
      },
      {
        question: "Apa yang dilakukan saat sesi konsultasi behel pertama?",
        answer:
          "Dokter akan memeriksa relasi gigitan, menjelaskan pilihan jenis bracket yang sesuai target klinis dan anggaran Anda, serta menyusun estimasi durasi perawatan dan rencana cicilan.",
      },
    ],
  },
  {
    slug: "tips-menjaga-hasil-bleaching-gigi",
    title: "Tips Menjaga Hasil Bleaching Gigi Tetap Cerah Hingga 1 Tahun",
    excerpt:
      "Pelajari aturan white diet 48 jam pertama, cara aman minum kopi atau teh, serta perawatan harian agar warna gigi pasca bleaching tidak cepat kusam.",
    category: "Estetika",
    readTime: "3 Menit Baca",
    publishedLabel: "Ditinjau Medis • Desember 2026",
    reviewerName: "drg. Dimas Pratama",
    reviewerId: "dr-dimas",
    image: clinicTreatmentImg,
    imageAlt: "Perawatan estetika dan pemutihan gigi di klinik",
    serviceId: "bleaching",
    ctaEyebrow: "Perawatan Estetika In-Office",
    ctaTitle: "Bleaching Gigi Cerah 3–5 Tingkat",
    ctaDesc: "Estimasi biaya Rp 1.800.000 • Durasi ± 60 menit dalam sekali kunjungan.",
    ctaButtonLabel: "Booking Bleaching Gigi",
    sections: [
      {
        heading: "Mengapa 48 Jam Pertama Pasca Bleaching Sangat Krusial?",
        paragraphs: [
          "Prosedur bleaching di klinik mampu mencerahkan warna gigi 3–5 tingkat dalam sekali kunjungan. Namun, selama 24 hingga 48 jam pertama setelah tindakan, pori-pori mikro pada permukaan email gigi masih berada dalam kondisi terbuka dan lebih mudah menyerap pigmen warna dari makanan maupun minuman.",
          "Menjaga pola konsumsi pada dua hari pertama menjadi kunci utama agar warna cerah bertahan stabil hingga 9–12 bulan.",
        ],
      },
      {
        heading: "Panduan White Diet & Kebiasaan Harian yang Disarankan",
        paragraphs: [
          "Selama 48 jam pertama, utamakan makanan dan minuman berwarna terang atau netral, lalu terapkan kebiasaan pelindung sederhana setelahnya.",
        ],
        bullets: [
          "Hindari sementara kopi, teh pekat, minuman bersoda gelap, kunyit, saus tomat, kecap, serta rokok selama 48 jam pertama.",
          "Pilih menu aman seperti nasi putih, ayam atau ikan tanpa bumbu pekat, telur, yoghurt tawar, susu, pisang, dan air mineral.",
          "Setelah melewati masa 48 jam, gunakan sedotan saat menikmati kopi atau es teh agar cairan tidak langsung membasahi permukaan depan gigi, lalu bilas mulut dengan air putih setelahnya.",
          "Gunakan pasta gigi khusus gigi sensitif (mengandung potassium nitrate atau hydroxyapatite) selama 1–2 minggu bila muncul rasa ngilu ringan sementara.",
        ],
      },
      {
        heading: "Kapan Perlu Scaling atau Touch-Up Ulang?",
        paragraphs: [
          "Noda permukaan (extrinsic stain) dari kopi atau teh tetap dapat menumpuk secara perlahan di atas lapisan email. Melakukan scaling rutin setiap 6 bulan membantu mengangkat stain luar sehingga warna asli hasil bleaching kembali tampak bersih tanpa harus langsung mengulang bleaching penuh.",
        ],
      },
    ],
    faqs: [
      {
        question: "Apakah bleaching gigi membuat email menjadi tipis atau rapuh?",
        answer:
          "Tidak, apabila dilakukan dengan gel berstandar medis dan konsentrasi terkontrol oleh dokter gigi. Gel bekerja mengoksidasi pigmen warna di dalam struktur gigi tanpa mengikis ketebalan email.",
      },
      {
        question: "Apakah hasil bleaching memutihkan tambalan atau mahkota gigi lama?",
        answer:
          "Bahan bleaching hanya bekerja pada jaringan gigi alami dan tidak mengubah warna resin tambalan komposit maupun veneer/mahkota porselen. Dokter akan mengevaluasi hal ini sebelum tindakan dilakukan.",
      },
      {
        question: "Berapa lama efek ngilu setelah bleaching bertahan?",
        answer:
          "Bila muncul ngilu ringan terhadap minuman dingin, kondisi ini bersifat sementara dan umumnya mereda dalam 24–48 jam dengan bantuan pasta gigi desensitizing.",
      },
    ],
  },
];
