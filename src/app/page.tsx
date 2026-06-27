import { weddingData } from "@/data/wedding";
import Navigation from "@/components/layout/Navigation";
import HeroSection from "@/components/sections/Hero/Hero";
import KisahKami from "@/components/sections/Kisah/Kisah";
import DetailAcara from "@/components/sections/Acara/Acara";
import GaleriFoto from "@/components/sections/Galeri/Galeri";
import PetaLokasi from "@/components/sections/Peta/Peta";
import KonfirmasiKehadiran from "@/components/sections/Kehadiran/Kehadiran";

const rsvpConfig = {
  eyebrow: "Kami Menunggu Kehadiranmu",
  title: "Konfirmasi Kehadiran",
  konfirmasiAcaraOptions: weddingData.events.map((e) => e.label),
};

export default function Home() {
  return (
    <>
      <Navigation coupleInitials={weddingData.coupleInitials} />
      <main>
        <HeroSection data={weddingData} />
        <KisahKami story={weddingData.story} />
        <DetailAcara events={weddingData.events} />
        <GaleriFoto gallery={weddingData.gallery} />
        <PetaLokasi location={weddingData.location} />
        <KonfirmasiKehadiran rsvp={rsvpConfig} />
      </main>
    </>
  );
}
