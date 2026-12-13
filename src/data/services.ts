export type ServiceCategory =
  | "Pencegahan"
  | "Estetika"
  | "Ortodonti"
  | "Bedah Mulut";

export type ServiceIcon =
  | "stethoscope"
  | "sparkles"
  | "shield-plus"
  | "sun"
  | "smile"
  | "activity";

export interface ClinicService {
  id: string;
  name: string;
  category: ServiceCategory;
  price: number;
  priceLabel: string;
  duration: number;
  icon: ServiceIcon;
  desc: string;
}

export const SERVICE_CATEGORIES: ServiceCategory[] = [
  "Pencegahan",
  "Estetika",
  "Ortodonti",
  "Bedah Mulut",
];

export const SERVICES: ClinicService[] = [
  {
    id: "konsultasi",
    name: "Konsultasi & Cek Gigi",
    category: "Pencegahan",
    price: 100000,
    priceLabel: "Rp 100.000",
    duration: 20,
    icon: "stethoscope",
    desc: "Pemeriksaan menyeluruh kondisi gigi & gusi menggunakan kamera intraoral HD.",
  },
  {
    id: "scaling",
    name: "Scaling Karang Gigi",
    category: "Pencegahan",
    price: 350000,
    priceLabel: "Rp 350.000",
    duration: 45,
    icon: "sparkles",
    desc: "Pembersihan karang gigi rahang atas & bawah dengan ultrasonic scaler minim ngilu.",
  },
  {
    id: "tambal",
    name: "Tambal Estetik",
    category: "Estetika",
    price: 400000,
    priceLabel: "Mulai Rp 400.000",
    duration: 45,
    icon: "shield-plus",
    desc: "Penambalan gigi berlubang dengan resin komposit sewarna gigi asli.",
  },
  {
    id: "bleaching",
    name: "Bleaching Gigi",
    category: "Estetika",
    price: 1800000,
    priceLabel: "Rp 1.800.000",
    duration: 60,
    icon: "sun",
    desc: "Mencerahkan warna gigi 3–5 tingkat lebih putih dalam sekali kunjungan.",
  },
  {
    id: "behel",
    name: "Konsultasi Behel",
    category: "Ortodonti",
    price: 150000,
    priceLabel: "Rp 150.000",
    duration: 30,
    icon: "smile",
    desc: "Analisis susunan gigi & rencana pemasangan behel bersama dokter spesialis.",
  },
  {
    id: "cabut",
    name: "Cabut Gigi Bungsu",
    category: "Bedah Mulut",
    price: 1500000,
    priceLabel: "Mulai Rp 1.500.000",
    duration: 60,
    icon: "activity",
    desc: "Tindakan odontektomi gigi bungsu impaksi dengan anestesi nyaman.",
  },
];
