export const CLINIC_CONFIG = {
  brandName: "Sentosa Dental Care",
  brandShortName: "Sentosa",
  brandSubName: "Dental Care",
  agencyName: "dibenerin.com",
  agencyUrl: "https://dibenerin.com",
  siteUrl: "https://klinik.dibenerin.com",
  clinicWaNumber: "6281234567890", // Ganti dengan nomor WA admin klinik asli
  agencyWaNumber: "6281234567890", // Nomor WA resmi dibenerin.com
  waDisplay: "0812-3456-7890",
  address: "Jl. Kaliurang KM 7,5 No. 48, Condongcatur, Kec. Depok, Sleman, DIY 55281",
  shortAddress: "Jl. Kaliurang KM 7,5 No. 48, Sleman, Yogyakarta 55281",
  phoneDisplay: "(0274) 884-2910",
  email: "halo@sentosadental.id",
  mapsUrl: "https://maps.google.com/?q=Jalan+Kaliurang+KM+7.5+Sleman+Yogyakarta",
  mapEmbedUrl:
    "https://www.openstreetmap.org/export/embed.html?bbox=110.3820%2C-7.7480%2C110.4020%2C-7.7340&layer=mapnik&marker=-7.7410%2C110.3920",
  hours: {
    weekdays: { label: "Senin – Sabtu", time: "09.00 – 21.00 WIB" },
    sunday: { label: "Minggu", time: "10.00 – 16.00 WIB" },
  },
  legal: {
    operationalPermit: "503/0892/DKK-SLM/2025",
    medicalDirector: "drg. Budi Santoso, Sp.KG",
    insurancePartners: "AdMedika, Mandiri Inhealth, Allianz",
  },
  rating: {
    score: "4.9 / 5.0",
    countLabel: "340+ Ulasan",
    fullCountLabel: "(340+ Ulasan Pasien)",
  },
} as const;
