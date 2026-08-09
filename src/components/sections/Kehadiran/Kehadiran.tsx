"use client";

import { useState } from "react";
import type { RsvpConfig } from "@/types/rsvp";
import RsvpForm from "./RsvpForm";
import BukuTamu from "./BukuTamu";

interface KonfirmasiKehadiranProps {
  rsvp: RsvpConfig;
}

function BgOrnament() {
  return (
    <svg
      data-testid="rsvp-bg-ornament"
      aria-hidden="true"
      viewBox="0 0 240 240"
      xmlns="http://www.w3.org/2000/svg"
      className="pointer-events-none absolute -bottom-16 -left-16 h-64 w-64 opacity-[0.08]"
    >
      <g stroke="#FAF6EF" strokeWidth="1.5" fill="none">
        <path d="M20,120 Q120,20 220,120 Q120,220 20,120Z" />
        <path d="M50,120 Q120,50 190,120 Q120,190 50,120Z" />
        <path d="M80,120 Q120,80 160,120 Q120,160 80,120Z" />
        <circle cx="120" cy="120" r="15" />
        <path d="M120,20 L120,105 M120,135 L120,220" />
        <path d="M20,120 L105,120 M135,120 L220,120" />
      </g>
    </svg>
  );
}

function SuccessMessage() {
  return (
    <div
      data-testid="rsvp-success"
      className="flex flex-col items-center gap-4 py-10 text-center"
    >
      <div className="flex h-14 w-14 items-center justify-center rounded-full border border-[#5A7A5A]/40 bg-[#FAF6EF]">
        <svg
          aria-hidden="true"
          xmlns="http://www.w3.org/2000/svg"
          className="h-6 w-6 text-[#5A7A5A]"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
          strokeWidth={2}
        >
          <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
        </svg>
      </div>
      <h3 className="font-serif text-xl font-normal text-[#FAF6EF]">
        Terima Kasih
      </h3>
      <p className="font-sans text-sm leading-relaxed text-[#FAF6EF]/80">
        Konfirmasi kehadiran Anda telah kami terima.<br />
        Kami tidak sabar untuk merayakan momen ini bersama Anda.
      </p>
    </div>
  );
}

export default function KonfirmasiKehadiran({
  rsvp,
}: KonfirmasiKehadiranProps) {
  const { eyebrow, title, konfirmasiAcaraOptions } = rsvp;
  const [submitted, setSubmitted] = useState(false);

  return (
    <section
      id="konfirmasi-kehadiran"
      className="relative overflow-hidden bg-[#5A7A5A] px-6 py-20"
    >
      <BgOrnament />

      {/* Section header */}
      <div className="mb-10">
        <span className="block font-sans text-[10px] uppercase tracking-[0.24em] text-[#FAF6EF]/70">
          {eyebrow}
        </span>
        <h2 className="mt-2 font-serif text-3xl font-normal text-[#FAF6EF]">
          {title}
        </h2>
        <div
          data-testid="section-divider"
          className="mt-4 h-px w-10 bg-[#FAF6EF]/40"
        />
      </div>

      {/* Form card */}
      <div className="relative rounded-sm border border-[#FAF6EF]/20 bg-[#FAF6EF] p-6 md:p-8">
        {submitted ? (
          <SuccessMessage />
        ) : (
          <RsvpForm
            konfirmasiAcaraOptions={konfirmasiAcaraOptions}
            onSuccess={() => setSubmitted(true)}
          />
        )}
      </div>

      {/* Interactive Guestbook & Wishes List */}
      <div className="mx-auto max-w-4xl">
        <BukuTamu />
      </div>
    </section>
  );
}