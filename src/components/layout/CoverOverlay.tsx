"use client";

import { useEffect, useState, Suspense } from "react";
import Image from "next/image";
import type { WeddingData } from "@/types/wedding";

interface CoverOverlayProps {
  data: WeddingData;
  onOpen: () => void;
}

function GuestGreetingContent() {
  const [guestName, setGuestName] = useState<string>("Tamu Undangan");

  useEffect(() => {
    if (typeof window !== "undefined") {
      const params = new URLSearchParams(window.location.search);
      const to = params.get("to");
      if (to && to.trim()) {
        setGuestName(to.trim());
      }
    }
  }, []);

  return (
    <div className="my-6 rounded-lg border border-[#5A7A5A]/30 bg-[#FAF6EF]/80 px-6 py-4 text-center backdrop-blur-sm shadow-sm max-w-sm w-full">
      <p className="font-sans text-[11px] uppercase tracking-[0.2em] text-[#5A7A5A]/80">
        Kepada Yth. Bapak/Ibu/Saudara/i:
      </p>
      <h3 className="mt-1 font-serif text-xl font-medium text-[#5A7A5A]">
        {guestName}
      </h3>
    </div>
  );
}

export default function CoverOverlay({ data, onOpen }: CoverOverlayProps) {
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    if (!isOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
    }
    return () => {
      document.body.style.overflow = "unset";
    };
  }, [isOpen]);

  const handleOpenClick = () => {
    setIsOpen(true);
    onOpen();
  };

  if (isOpen) return null;

  return (
    <div
      data-testid="cover-overlay"
      className="fixed inset-0 z-50 flex flex-col items-center justify-between overflow-y-auto bg-[#FAF6EF] px-6 py-12 text-center transition-all duration-700 animate-fadeIn"
    >
      {/* Background photo & overlay */}
      <div className="absolute inset-0 z-0">
        <Image
          src="/images/couple/hero.jpg"
          alt="Prewedding photo background"
          fill
          sizes="100vw"
          className="object-cover object-center opacity-25 filter blur-[1px]"
          priority
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#FAF6EF]/90 via-[#FAF6EF]/75 to-[#FAF6EF]" />
      </div>

      {/* Decorative Top Ornament */}
      <div className="relative z-10 flex flex-col items-center">
        <span className="font-sans text-[11px] uppercase tracking-[0.3em] text-[#5A7A5A]">
          The Wedding Of
        </span>
        <div className="mt-2 h-px w-12 bg-[#5A7A5A]/40" />
      </div>

      {/* Center Couple Info & Envelope Card */}
      <div className="relative z-10 flex flex-col items-center my-auto py-8">
        {/* Initials badge */}
        <div className="mb-6 flex h-20 w-20 items-center justify-center rounded-full border-2 border-[#5A7A5A]/40 bg-[#FAF6EF] shadow-md">
          <span className="font-serif text-2xl italic text-[#5A7A5A]">
            {data.coupleInitials}
          </span>
        </div>

        {/* Names */}
        <h1 className="font-serif text-4xl font-normal text-[#5A7A5A] md:text-5xl">
          {data.brideName} <span className="italic text-[#5A7A5A]/70">&amp;</span> {data.groomName}
        </h1>

        <p className="mt-3 font-sans text-xs uppercase tracking-[0.25em] text-[#5A7A5A]/80">
          {data.weddingDate}
        </p>

        {/* Guest Greeting Box */}
        <Suspense fallback={
          <div className="my-6 rounded-lg border border-[#5A7A5A]/30 bg-[#FAF6EF]/80 px-6 py-4 text-center">
            <p className="font-sans text-[11px] uppercase tracking-[0.2em] text-[#5A7A5A]/80">Kepada Yth. Tamu Undangan</p>
          </div>
        }>
          <GuestGreetingContent />
        </Suspense>

        {/* Open Button */}
        <button
          onClick={handleOpenClick}
          className="group relative flex items-center gap-3 rounded-full bg-[#5A7A5A] px-8 py-3 text-sm font-medium uppercase tracking-widest text-[#FAF6EF] shadow-lg transition-all hover:bg-[#486348] hover:scale-105 active:scale-95 cursor-pointer"
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            className="h-5 w-5 transition-transform group-hover:-translate-y-0.5"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            strokeWidth={1.75}
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
            />
          </svg>
          <span>Buka Undangan</span>
        </button>
      </div>

      {/* Footer hint */}
      <div className="relative z-10 font-sans text-[10px] uppercase tracking-widest text-[#5A7A5A]/60">
        Mohon Maaf Apabila Ada Kesalahan Penulisan Nama &amp; Gelar
      </div>
    </div>
  );
}
