# 💍 Undangan Pernikahan Digital (Digital Wedding Invitation)

A modern, elegant, and interactive digital wedding invitation application built with **Next.js 16 (App Router)**, **React 19**, **Tailwind CSS v4**, and **TypeScript**.

![Wedding Invitation Cover Overlay](public/images/couple/hero.jpg)

---

## ✨ Fitur Utama

- 💌 **Sampul & Cover Amplop Interaktif**: Tampilan sampul pembuka elegan dengan sapaan tamu personalisasi via query URL (`?to=Nama+Tamu`).
- 🎵 **Musik Latar Floating (`AudioPlayer`)**: Kontroler audio melayang di sudut layar dengan animasi piringan berputar saat musik diputar.
- ⏳ **Hitung Mundur Live (`CountdownTimer`)**: Timer hitung mundur real-time menuju hari pernikahan (Hari, Jam, Menit, Detik).
- 📜 **Kutipan Doa & Ayat Suci (`QuoteSection`)**: Tampilan tipografi Arab dan terjemahan QS. Ar-Rum: 21.
- 📖 **Kisah Kami (`KisahKami`)**: Perjalanan cinta mempelai dengan tata letak foto kenangan asimetris.
- 📅 **Detail Acara & Simpan ke Kalender (`AcaraCard`)**: Informasi Akad Nikah & Resepsi lengkap dengan tombol *1-click Add to Google Calendar*.
- 📸 **Galeri Foto Polaroid (`GaleriFoto`)**: Galeri foto interaktif bergaya polaroid dengan kontroler slide.
- 🗺️ **Peta Lokasi & Navigasi (`PetaLokasi`)**: Integrasi Google Maps embed iframe & tombol penunjuk arah lokasi *venue*.
- 💳 **Amplop Digital / Hadiah Pernikahan (`HadiahDigital`)**: Kartu transfer bank (BCA & Mandiri) dengan tombol *Salin Rekening* dan notifikasi feedback toast.
- ✉️ **RSVP & Buku Tamu / Ucapan (`BukuTamu`)**: Formulir konfirmasi kehadiran serta dinding ucapan & doa restu real-time.
- 📱 **Responsif & Aksesibel**: Dioptimalkan penuh untuk perangkat *mobile*, tablet, maupun *desktop* serta ramah *screen reader*.

---

## 🛠️ Teknologi & Stack

- **Framework**: [Next.js 16](https://nextjs.org/) (App Router & Turbopack)
- **UI Library**: [React 19](https://react.dev/)
- **Styling**: [Tailwind CSS v4](https://tailwindcss.com/)
- **Bahasa**: [TypeScript](https://www.typescriptlang.org/)
- **Testing**: [Jest](https://jestjs.io/) & [React Testing Library](https://testing-library.com/docs/react-testing-library/intro/)

---

## 🚀 Memulai (Getting Started)

### 1. Prasyarat
Pastikan Anda sudah menginstall **Node.js** (v18.x atau lebih baru) dan `npm`.

### 2. Instalasi Dependensi
```bash
npm install
```

### 3. Menjalankan Server Development
```bash
npm run dev
```
Buka [http://localhost:3000](http://localhost:3000) di browser Anda.

#### 💡 Personalisasi Nama Tamu
Tambahkan parameter `?to=` pada URL untuk menguji sapaan nama tamu di sampul pembuka:
```text
http://localhost:3000?to=Keluarga+Budi+Kurniawan
```

---

## 📜 Skrip NPM yang Tersedia

| Skrip | Deskripsi |
|---|---|
| `npm run dev` | Menjalankan server development Next.js |
| `npm run test:run` | Menjalankan seluruh pengujian unit (*unit tests*) |
| `npm run build` | Mengompilasi aplikasi untuk produksi (*production build*) |
| `npm start` | Menjalankan server hasil *build* produksi |
| `npm run lint` | Menjalankan linter ESLint |

---

## 📂 Struktur Proyek

```text
wedding-invite/
├── public/
│   └── images/
│       ├── couple/        # Foto mempelai (hero & prewedding)
│       └── gallery/       # Foto galeri polaroid
├── src/
│   ├── app/
│   │   ├── globals.css    # Style utama & Tailwind import
│   │   ├── layout.tsx     # Root layout metadata
│   │   └── page.tsx       # Halaman utama undangan
│   ├── components/
│   │   ├── layout/        # CoverOverlay, AudioPlayer, Navigation, Footer
│   │   └── sections/      # Hero, Quote, Kisah, Acara, Galeri, Peta, Hadiah, Kehadiran (BukuTamu)
│   ├── data/              # Konfigurasi data pernikahan (wedding.ts)
│   └── types/             # TypeScript interfaces & types
├── package.json
└── README.md
```

---

## 📄 Lisensi

Dibuat untuk perayaan pernikahan Ratih & Satrio. Seluruh hak cipta dilindungi.
