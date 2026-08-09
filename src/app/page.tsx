"use client";

import { useRef } from "react";
import { weddingData } from "@/data/wedding";
import Navigation from "@/components/layout/Navigation";
import CoverOverlay from "@/components/layout/CoverOverlay";
import AudioPlayer, { AudioPlayerRef } from "@/components/layout/AudioPlayer";
import HeroSection from "@/components/sections/Hero/Hero";
import QuoteSection from "@/components/sections/Quote/QuoteSection";
import KisahKami from "@/components/sections/Kisah/Kisah";
import DetailAcara from "@/components/sections/Acara/Acara";
import GaleriFoto from "@/components/sections/Galeri/Galeri";
import PetaLokasi from "@/components/sections/Peta/Peta";
import HadiahDigital from "@/components/sections/Hadiah/Hadiah";
import KonfirmasiKehadiran from "@/components/sections/Kehadiran/Kehadiran";
import Footer from "@/components/layout/Footer";

const rsvpConfig = {
  eyebrow: "Kami Menunggu Kehadiranmu",
  title: "Konfirmasi Kehadiran",
  konfirmasiAcaraOptions: weddingData.events.map((e) => e.label),
};

export default function Home() {
  const audioRef = useRef<AudioPlayerRef | null>(null);

  const handleOpenInvitation = () => {
    if (audioRef.current) {
      audioRef.current.playMusic();
    }
  };

  return (
    <>
      {/* Cover / Envelope Modal */}
      <CoverOverlay data={weddingData} onOpen={handleOpenInvitation} />

      {/* Floating Audio Controller */}
      <AudioPlayer ref={audioRef} />

      {/* Main Top Navigation */}
      <Navigation coupleInitials={weddingData.coupleInitials} />

      <main>
        {/* Hero Section with Live Countdown */}
        <HeroSection data={weddingData} />

        {/* Quran Verse & Opening Quote */}
        <QuoteSection />

        {/* Story Section */}
        <KisahKami story={weddingData.story} />

        {/* Event Details Section */}
        <DetailAcara events={weddingData.events} />

        {/* Photo Gallery Section */}
        <GaleriFoto gallery={weddingData.gallery} />

        {/* Location & Map Section */}
        <PetaLokasi location={weddingData.location} />

        {/* Digital Gift / Amplop Digital Section */}
        <HadiahDigital />

        {/* RSVP & Guestbook Section */}
        <KonfirmasiKehadiran rsvp={rsvpConfig} />
      </main>

      {/* Footer & Back-to-Top */}
      <Footer />
    </>
  );
}
