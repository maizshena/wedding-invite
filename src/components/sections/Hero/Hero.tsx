import Image from "next/image";
import Link from "next/link";
import type { WeddingData } from "@/types/wedding";
import BatikFrame from "./BatikFrame";
import CountdownTimer from "./CountdownTimer";

interface HeroSectionProps {
  data: WeddingData;
}

export default function HeroSection({ data }: HeroSectionProps) {
  const { groomName, brideName, weddingDate } = data;

  return (
    <section
      id="hero"
      className="relative flex min-h-screen flex-col items-center justify-center overflow-hidden bg-[#FAF6EF] px-6 py-24"
    >
      {/* Full-bleed background photo */}
      <div className="absolute inset-0 z-0">
        <Image
          src="/images/couple/hero.jpg"
          alt={`Foto prewedding ${brideName} dan ${groomName}`}
          fill
          sizes="100vw"
          className="object-cover object-center"
          priority
        />
        {/* Soft cream overlay so text remains readable */}
        <div className="absolute inset-0 bg-[#FAF6EF]/50" />
      </div>

      {/* Screen reader heading */}
      <h2 className="sr-only">
        Undangan Pernikahan {brideName} dan {groomName}
      </h2>

      {/* Content layer */}
      <div className="relative z-10 flex flex-col items-center">

        {/* Opening blessing */}
        <p className="mb-8 text-center font-sans text-[11px] uppercase tracking-[0.22em] text-[#5A7A5A]">
          Dengan Rahmat Tuhan Yang Maha Esa
        </p>

        {/* Framed couple photo — portrait with BatikFrame overlay */}
        <div className="relative mb-8 h-[290px] w-[220px]">
          <div
            data-testid="couple-photo"
            aria-label={`Foto ${brideName} dan ${groomName}`}
            className="relative h-full w-full overflow-hidden rounded-sm"
          >
            <Image
              src="/images/couple/hero.jpg"
              alt={`Foto prewedding ${brideName} dan ${groomName}`}
              fill
              sizes="220px"
              className="object-cover object-top"
              priority
            />
          </div>
          {/* Decorative frame overlaid on top of the photo */}
          <BatikFrame />
        </div>

        {/* Couple names */}
        <div className="mb-4 flex items-center gap-4">
          <span className="font-serif text-3xl italic text-[#5A7A5A]">
            {brideName}
          </span>
          <span
            data-testid="couple-separator"
            className="font-serif text-xl italic text-[#5A7A5A]/60"
            aria-hidden="true"
          >
            &amp;
          </span>
          <span className="font-serif text-3xl italic text-[#5A7A5A]">
            {groomName}
          </span>
        </div>

        {/* Wedding date */}
        <p className="mb-4 font-sans text-[11px] uppercase tracking-[0.22em] text-[#5A7A5A]/70">
          {weddingDate}
        </p>

        {/* Live Countdown Timer */}
        <CountdownTimer targetDateStr="2025-08-24T08:00:00" />

        {/* Scroll CTA */}
        <Link
          href="#kisah-kami"
          aria-label="Gulir ke bawah"
        >
          <button
            type="button"
            aria-label="Gulir ke bawah"
            className="flex h-8 w-8 items-center justify-center rounded-full border border-[#5A7A5A]/40 text-[#5A7A5A] transition-colors hover:border-[#5A7A5A] hover:bg-[#5A7A5A]/10 cursor-pointer"
          >
            <span aria-hidden="true">↓</span>
          </button>
        </Link>
      </div>
    </section>
  );
}