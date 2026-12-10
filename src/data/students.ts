// src/data/students.ts
export interface Student {
  slug: string;
  nama: string;
  headline: string;
  bio: string;
  foto_url: string;
  bidang: string[];
  status: string;
  skills: { nama: string; level: string }[];
  kontak: { email?: string; linkedin?: string };
}

export const students: Student[] = [
  {
    slug: "budi-santoso",
    nama: "Budi Santoso",
    headline: "Web Developer & UI Designer",
    bio: "Saya adalah siswa yang antusias di bidang pengembangan web. Suka membangun antarmuka yang bersih dan fungsional. Saat ini sedang mendalami React dan Tailwind CSS.",
    foto_url: "https://api.dicebear.com/7.x/avataaars/svg?seed=Budi", // Pakai dummy avatar dulu
    bidang: ["Teknologi", "Desain"],
    status: "Terbuka untuk kolaborasi",
    skills: [
      { nama: "HTML & CSS", level: "Mahir" },
      { nama: "JavaScript", level: "Menengah" },
      { nama: "Figma", level: "Mahir" },
    ],
    kontak: { email: "budi@contoh.com", linkedin: "https://linkedin.com/in/budi" }
  },
  {
    slug: "siti-aminah",
    nama: "Siti Aminah",
    headline: "Content Writer & Public Speaker",
    bio: "Berpengalaman memimpin mading sekolah dan aktif di kegiatan debat. Senang menulis opini dan berbagi ide di depan publik.",
    foto_url: "https://api.dicebear.com/7.x/avataaars/svg?seed=Siti",
    bidang: ["Sastra", "Komunikasi"],
    status: "Mencari mentor",
    skills: [
      { nama: "Copywriting", level: "Ahli" },
      { nama: "Public Speaking", level: "Mahir" },
    ],
    kontak: { linkedin: "https://linkedin.com/in/siti" }
  }
];