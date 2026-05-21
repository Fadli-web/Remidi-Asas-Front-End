# Mohammad Faddli - Professional Portfolio Ecosystem    

**Link Vercel : https://remidi-asas-front-end.vercel.app/**

Sebuah platform portofolio modern, responsif, dan berkinerja tinggi yang dibangun menggunakan **Next.js 14+ (App Router)** dan **Tailwind CSS**. Proyek ini dirancang secara khusus untuk merepresentasikan identitas akademis, kompetensi teknis, serta rekam jejak projek dari **Mohammad Faddli**, siswa kelas **XI RPL 6** (Rekayasa Perangkat Lunak).

---

## 🚀 Fitur Utama (Core Features)

Aplikasi ini menggunakan arsitektur *Single Page Layering* dengan sistem navigasi sidebar statis pada desktop dan top-bar responsif pada perangkat mobile. Terbagi menjadi 5 modul utama:

1. **👤 Personal Profile:** Halaman introduksi eksekutif yang memuat bio-data formal, status akademis, pas foto studio, serta ringkasan fokus karier.
2. **🎓 Education Journey:** Visualisasi linimasa (*timeline node*) interaktif yang memetakan riwayat pendidikan formal beserta fokus capaian kurikulum.
3. **💡 Skills Matrix:** Grafik persentase tingkat kemahiran *core tech-stack* (HTML/CSS, JS, Next.js, Tailwind, SQL) murni menggunakan utilitas Tailwind CSS tanpa dependensi pihak ketiga.
4. **💼 Project Experience:** Dokumentasi portofolio projek (baik mandiri maupun kelompok) lengkap dengan detail peran (*role*), durasi, dan tag teknologi yang digunakan.
5. **✉️ Contact Bridge:** Formulir korespondensi formal terintegrasi yang responsif untuk kebutuhan kolaborasi atau diskusi proyek.

---

## 🛠️ Tech Stack & Arsitektur

* **Framework Utama:** [Next.js 14+ (App Router)](https://nextjs.org/) - Memanfaatkan *React Server Components (RSC)* untuk pemuatan halaman yang instan dan optimalisasi SEO.
* **Styling Engine:** [Tailwind CSS](https://tailwindcss.com/) - Menggunakan skema warna *Deep Slate & Emerald Dark Mode* untuk impresi visual yang mewah, bersih, dan profesional.
* **Font Rim:** `Plus Jakarta Sans` via `@next/font` untuk tipografi bergaya korporat/SaaS modern.
* **Animasi:** Transisi halaman berbasis *custom CSS Keyframes* untuk efek *smooth fade-in*.

---

## 📂 Struktur Direktori Proyek

```text
mohammad-faddli-portfolio/
├── public/
│   └── images/
│       └── profile.jpg       # Foto profil utama (lokal)
├── src/
│   ├── app/
│   │   ├── layout.tsx        # Bingkai aplikasi, Metadata, & Sidebar Navigasi
│   │   ├── page.tsx          # Fitur 1: Profile (Halaman Utama)
│   │   ├── education/
│   │   │   └── page.tsx      # Fitur 2: Riwayat Pendidikan
│   │   ├── skills/
│   │   │   └── page.tsx      # Fitur 3: Matriks Kompetensi Skill
│   │   ├── experience/
│   │   │   └── page.tsx      # Fitur 4: Pengalaman Projek
│   │   ├── contact/
│   │   │   └── page.tsx      # Fitur 5: Formulir Kontak Interaktif
│   │   └── globals.css       # Konfigurasi Tailwind, Reset Base, & Animasi
└── next.config.mjs           # Konfigurasi Optimasi Gambar Next.js
