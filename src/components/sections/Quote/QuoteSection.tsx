import React from "react";

export default function QuoteSection() {
  return (
    <section
      id="kutipan-doa"
      className="relative overflow-hidden bg-[#FAF6EF] px-6 py-16 text-center"
    >
      <div className="mx-auto max-w-2xl">
        {/* Subtle decorative quote mark icon */}
        <div className="mb-4 flex justify-center text-[#5A7A5A]/30">
          <svg className="h-10 w-10 fill-current" viewBox="0 0 24 24">
            <path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10h-9.983zm-14.017 0v-7.391c0-5.704 3.748-9.57 9-10.609l.996 2.151c-2.433.917-3.996 3.638-3.996 5.849h3.983v10h-9.983z" />
          </svg>
        </div>

        {/* Arabic calligraphy / quote text */}
        <p className="mb-4 font-serif text-xl leading-relaxed text-[#5A7A5A] dir-rtl font-semibold">
          وَمِنْ آيَاتِهِ أَنْ خَلَقَ لَكُم مِّنْ أَنفُسِكُمْ أَزْوَاجًا لِّتَسْكُنُوا إِلَيْهَا وَجَعَلَ بَيْنَكُم مَّوَدَّةً وَرَحْمَةً
        </p>

        {/* Translation */}
        <p className="font-serif text-sm italic leading-relaxed text-[#5A7A5A]/90">
          &ldquo;Dan di antara tanda-tanda kekuasaan-Nya ialah Dia menciptakan untukmu isteri-isteri dari jenismu sendiri, supaya kamu cenderung dan merasa tenteram kepadanya, dan dijadikan-Nya diantaramu rasa kasih dan sayang.&rdquo;
        </p>

        {/* Verse citation */}
        <span className="mt-3 block font-sans text-[11px] font-medium uppercase tracking-[0.22em] text-[#5A7A5A]">
          — QS. Ar-Rum: 21
        </span>
      </div>
    </section>
  );
}
