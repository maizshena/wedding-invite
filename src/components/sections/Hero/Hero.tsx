import Link from "next/link";
import type { WeddingData } from "@/types/wedding";
import BatikFrame from "./BatikFrame";

interface HeroSectionProps {
  data: WeddingData;
}

export default function HeroSection({ data }: HeroSectionProps) {
  const { groomName, brideName, weddingDate } = data;

  return (
    <section
      id="hero"
      className="relative flex min-h-screen flex-col items-center justify-center overflow-hidden bg-gradient-to-br from-[#2D3B2D] via-[#1A2A1A] to-[#3B2D1A] px-6 py-24"
    >
      {/* Screen reader heading */}
      <h2 className="sr-only">
        Undangan Pernikahan {brideName} dan {groomName}
      </h2>

      {/* Opening blessing */}
      <p className="mb-8 text-center font-sans text-[11px] uppercase tracking-[0.22em] text-[#C8DCC8]">
        Dengan Rahmat Tuhan Yang Maha Esa
      </p>

      {/* Framed couple photo */}
      <div className="relative mb-8 h-[290px] w-[220px]">
        <div
          data-testid="couple-photo"
          aria-label={`Foto ${brideName} dan ${groomName}`}
          className="h-full w-full rounded-sm bg-gradient-to-br from-[#4A5A3A] to-[#3A4A2A] flex items-center justify-center"
        >
          <span className="font-serif text-sm italic text-white/40 tracking-wider">
            Foto Couple
          </span>
        </div>
        <BatikFrame />
      </div>

      {/* Couple names */}
      <div className="mb-4 flex items-center gap-4">
        <span className="font-serif text-3xl italic text-[#FEFEFC]">
          {brideName}
        </span>
        <span
          data-testid="couple-separator"
          className="font-serif text-xl italic text-[#D4BB8A]"
          aria-hidden="true"
        >
          &amp;
        </span>
        <span className="font-serif text-3xl italic text-[#FEFEFC]">
          {groomName}
        </span>
      </div>

      {/* Wedding date */}
      <p className="mb-12 font-sans text-[11px] uppercase tracking-[0.22em] text-[#D4BB8A]">
        {weddingDate}
      </p>

      {/* Scroll CTA */}
      <Link
        href="#kisah-kami"
        aria-label="Gulir ke bawah"
        role="button"
        className="flex h-8 w-8 items-center justify-center rounded-full border border-[#B59A6A]/40 text-[#D4BB8A] transition-colors hover:border-[#B59A6A] hover:bg-[#B59A6A]/10"
      >
        <span aria-hidden="true">↓</span>
      </Link>
    </section>
  );
}