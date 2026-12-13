import type { ImageMetadata } from "astro";
import drAnisaImg from "../assets/images/dr-anisa.jpg";
import drBudiImg from "../assets/images/dr-budi.jpg";
import drClaraImg from "../assets/images/dr-clara.jpg";
import drDimasImg from "../assets/images/dr-dimas.jpg";

export interface DoctorSlot {
  time: string;
  available: boolean;
}

export interface DoctorWeeklySchedule {
  monWed: string;
  monWedMuted?: boolean;
  thuFri: string;
  satSun: string;
}

export interface ClinicDoctor {
  id: string;
  name: string;
  specialty: string;
  specialtyLong: string;
  sip: string;
  edu: string;
  todayHours: string;
  photo: ImageMetadata;
  slots: DoctorSlot[];
  weeklySchedule: DoctorWeeklySchedule;
}

export const DOCTORS: ClinicDoctor[] = [
  {
    id: "dr-anisa",
    name: "drg. Anisa Rahmawati, Sp.Ort",
    specialty: "Spesialis Ortodonti",
    specialtyLong: "Spesialis Ortodonti (Behel)",
    sip: "SIP: 503/0412/DKK/2025",
    edu: "Universitas Gadjah Mada (UGM)",
    todayHours: "Hari ini: 09.00 – 14.00",
    photo: drAnisaImg,
    slots: [
      { time: "10:00", available: true },
      { time: "11:00", available: true },
      { time: "13:00", available: false },
      { time: "14:00", available: true },
      { time: "16:00", available: true },
    ],
    weeklySchedule: {
      monWed: "09.00 – 14.00",
      thuFri: "14.00 – 20.00",
      satSun: "10.00 – 15.00 (Sabtu)",
    },
  },
  {
    id: "dr-budi",
    name: "drg. Budi Santoso, Sp.KG",
    specialty: "Spesialis Konservasi Gigi",
    specialtyLong: "Spesialis Konservasi Gigi",
    sip: "SIP: 503/0518/DKK/2025",
    edu: "Universitas Indonesia (UI)",
    todayHours: "Hari ini: 14.00 – 21.00",
    photo: drBudiImg,
    slots: [
      { time: "14:00", available: true },
      { time: "15:30", available: false },
      { time: "17:00", available: true },
      { time: "19:00", available: true },
    ],
    weeklySchedule: {
      monWed: "14.00 – 21.00",
      thuFri: "09.00 – 15.00",
      satSun: "09.00 – 14.00 (Sabtu)",
    },
  },
  {
    id: "dr-clara",
    name: "drg. Clara Wijaya, Sp.BM",
    specialty: "Spesialis Bedah Mulut",
    specialtyLong: "Spesialis Bedah Mulut",
    sip: "SIP: 503/0624/DKK/2025",
    edu: "Universitas Airlangga (Unair)",
    todayHours: "Hari ini: 15.00 – 21.00",
    photo: drClaraImg,
    slots: [
      { time: "15:00", available: true },
      { time: "16:30", available: true },
      { time: "18:00", available: false },
      { time: "19:30", available: true },
    ],
    weeklySchedule: {
      monWed: "Dengan Perjanjian",
      monWedMuted: true,
      thuFri: "15.00 – 21.00",
      satSun: "10.00 – 16.00 (Minggu)",
    },
  },
  {
    id: "dr-dimas",
    name: "drg. Dimas Pratama",
    specialty: "Dokter Gigi Umum",
    specialtyLong: "Dokter Gigi Umum & Estetika",
    sip: "SIP: 503/0731/DKK/2025",
    edu: "Universitas Gadjah Mada (UGM)",
    todayHours: "Hari ini: 09.00 – 16.00",
    photo: drDimasImg,
    slots: [
      { time: "09:30", available: true },
      { time: "11:00", available: true },
      { time: "13:00", available: false },
      { time: "14:30", available: true },
    ],
    weeklySchedule: {
      monWed: "09.00 – 16.00",
      thuFri: "09.00 – 16.00",
      satSun: "10.00 – 16.00 (Sabtu–Minggu)",
    },
  },
];
