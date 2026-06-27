"use client";

import { useRef, useState } from "react";
import type { Gallery } from "@/types/wedding";
import PolaroidCard from "./PolaroidCard";

interface GaleriFotoProps {
  gallery: Gallery;
}

export default function GaleriFoto({ gallery }: GaleriFotoProps) {
  const { eyebrow, title, captionMain, photos } = gallery;
  const [currentIndex, setCurrentIndex] = useState(0);
  const sliderRef = useRef<HTMLDivElement>(null);

  const total = photos.length;
  const isFirst = currentIndex === 0;
  const isLast = currentIndex === total - 1;

  function scrollToIndex(index: number) {
    if (!sliderRef.current) return;
    const cards = sliderRef.current.querySelectorAll("[data-testid^='polaroid-']");
    cards[index]?.scrollIntoView({
      behavior: "smooth",
      block: "nearest",
      inline: "center",
    });
  }

  function handlePrev() {
    if (isFirst) return;
    const newIndex = currentIndex - 1;
    setCurrentIndex(newIndex);
    scrollToIndex(newIndex);
  }

  function handleNext() {
    if (isLast) return;
    const newIndex = currentIndex + 1;
    setCurrentIndex(newIndex);
    scrollToIndex(newIndex);
  }

  return (
    <section
      id="galeri-foto"
      className="bg-[#FAF6EF] px-6 py-20"
    >
      {/* Section header */}
      <div className="mb-10">
        <span className="block font-sans text-[10px] uppercase tracking-[0.24em] text-[#B59A6A]">
          {eyebrow}
        </span>
        <h2 className="mt-2 font-serif text-3xl font-normal text-[#2C2C2A]">
          {title}
        </h2>
        <div
          data-testid="section-divider"
          className="mt-4 h-px w-10 bg-[#B59A6A]"
        />
      </div>

      {/* Slider track */}
      <div
        role="region"
        aria-label="Galeri foto pernikahan"
        className="relative"
      >
        <div
          ref={sliderRef}
          className="flex gap-4 overflow-x-auto scroll-smooth pb-4 scrollbar-hide snap-x snap-mandatory"
        >
          {photos.map((photo, index) => (
            <div
              key={photo.id}
              className="snap-center"
            >
              <PolaroidCard
                photo={photo}
                index={index}
                isActive={index === currentIndex}
              />
            </div>
          ))}
        </div>
      </div>

      {/* Navigation controls */}
      <div className="mt-6 flex items-center justify-center gap-4">
        <button
          onClick={handlePrev}
          disabled={isFirst}
          aria-label="Foto sebelumnya"
          className="flex h-8 w-8 items-center justify-center rounded-full border border-[#B59A6A]/40 text-[#B59A6A] transition-colors hover:bg-[#F5EDD9] disabled:cursor-not-allowed disabled:opacity-30"
        >
          <svg
            aria-hidden="true"
            xmlns="http://www.w3.org/2000/svg"
            className="h-4 w-4"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            strokeWidth={2}
          >
            <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
          </svg>
        </button>

        {/* Slide counter */}
        <span
          data-testid="slide-counter"
          className="font-sans text-[11px] tracking-[0.18em] text-[#8A8580]"
        >
          {currentIndex + 1} / {total}
        </span>

        <button
          onClick={handleNext}
          disabled={isLast}
          aria-label="Foto berikutnya"
          className="flex h-8 w-8 items-center justify-center rounded-full border border-[#B59A6A]/40 text-[#B59A6A] transition-colors hover:bg-[#F5EDD9] disabled:cursor-not-allowed disabled:opacity-30"
        >
          <svg
            aria-hidden="true"
            xmlns="http://www.w3.org/2000/svg"
            className="h-4 w-4"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            strokeWidth={2}
          >
            <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
          </svg>
        </button>
      </div>

      {/* Main caption */}
      <p className="mt-5 text-center font-sans text-[11px] uppercase tracking-[0.14em] text-[#8A8580]">
        {captionMain}
      </p>
    </section>
  );
}