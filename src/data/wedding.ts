import type { WeddingData } from "@/types/wedding";

export const weddingData: WeddingData = {
  groomName: "Satrio",
  brideName: "Ratih",
  coupleInitials: "R & S",
  weddingDate: "Sabtu, 24 Agustus 2025",
  mapEmbedUrl: "",
  venueAddress: "The Glasshouse Venue, Jl. Sudirman No. 88, Jakarta",
  events: [
    {
      id: "akad",
      label: "Akad Nikah",
      type: "Akad Nikah",
      date: "Sabtu, 24 Agustus 2025",
      time: "08.00 – 10.00 WIB",
      venue: "Masjid Al-Hikmah",
      address: "Jl. Merdeka No. 12, Jakarta",
    },
    {
      id: "resepsi",
      label: "Resepsi",
      type: "Resepsi",
      date: "Sabtu, 24 Agustus 2025",
      time: "12.00 – 16.00 WIB",
      venue: "The Glasshouse Venue",
      address: "Jl. Sudirman No. 88, Jakarta",
    },
  ],
  gallery: {
    eyebrow: "Sekilas Tentang Kami",
    title: "Galeri Foto",
    captionMain: "Dari selfie konyol hingga senja yang tenang — momen yang kami kenang selamanya",
    photos: [
      { id: "1", src: "/images/gallery/01.jpg", alt: "Pertemuan Pertama", caption: "Pertemuan Pertama" },
      { id: "2", src: "/images/gallery/02.jpg", alt: "Hari Pertunangan", caption: "Hari Pertunangan" },
      { id: "3", src: "/images/gallery/03.jpg", alt: "Prewedding Jogja", caption: "Prewedding Jogja" },
      { id: "4", src: "/images/gallery/04.jpg", alt: "Senja Berdua", caption: "Senja Berdua" },
      { id: "5", src: "/images/gallery/05.jpg", alt: "Perjalanan Kami", caption: "Perjalanan Kami" },
    ],
  },
  story: { // Memperbaiki spasasi/indentasi
    eyebrow: "Perjalanan Cinta Kami",
    title: "Kisah Kami",
    paragraphs: [
      "Perkenalan sederhana di sebuah sore yang cerah menjadi awal dari perjalanan panjang yang penuh warna.",
      "Dari percakapan ringan hingga malam-malam penuh bintang, setiap momen membawa kami lebih dekat ke satu tujuan yang sama.",
      "Hari ini, kami mengundang Anda untuk menjadi bagian dari babak baru dalam kisah cinta kami — sebuah perayaan yang penuh syukur.",
    ],
    accentParagraphIndex: 1,
    photos: [
      { id: "1", src: "/images/couple/01.jpg", alt: "Foto prewedding pertama" },
      { id: "2", src: "/images/couple/02.jpg", alt: "Foto prewedding kedua" },
      { id: "3", src: "/images/couple/03.jpg", alt: "Foto prewedding ketiga" },
    ],
  },
  location: { // Memperbaiki spasasi/indentasi
    eyebrow: "Temukan Kami Di Sini",
    title: "Peta Lokasi",
    venueName: "The Glasshouse Venue", // Jika nanti akad & resepsi mau digabung petanya, pastikan komponen mendengarkan ini
    venueAddress: "Jl. Sudirman No. 88, Jakarta",
    mapEmbedUrl: "", // Sisa diisi link embed iframe dari Google Maps jika sudah ada
    googleMapsUrl: "https://maps.google.com/?q=The+Glasshouse+Jakarta",
  },
};