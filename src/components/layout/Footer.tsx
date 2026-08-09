"use client";

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="relative bg-[#476247] px-6 py-12 text-center text-[#FAF6EF]">
      <div className="mx-auto flex max-w-xl flex-col items-center">
        {/* Back to top button */}
        <button
          onClick={scrollToTop}
          aria-label="Kembali ke atas"
          className="mb-6 flex h-10 w-10 items-center justify-center rounded-full border border-[#FAF6EF]/30 bg-[#FAF6EF]/10 text-[#FAF6EF] transition-all hover:bg-[#FAF6EF]/20 active:scale-95 cursor-pointer"
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            className="h-5 w-5"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            strokeWidth={2}
          >
            <path strokeLinecap="round" strokeLinejoin="round" d="M5 15l7-7 7 7" />
          </svg>
        </button>

        {/* Initials & Hashtag */}
        <h3 className="font-serif text-3xl italic text-[#FAF6EF]">
          Ratih &amp; Satrio
        </h3>
        <p className="mt-2 font-sans text-xs uppercase tracking-[0.25em] text-[#FAF6EF]/80">
          #SatrioRatihSatuCinta
        </p>

        <div className="my-6 h-px w-16 bg-[#FAF6EF]/30" />

        <p className="font-sans text-xs leading-relaxed text-[#FAF6EF]/80">
          Terima kasih atas doa restu dan perhatian Bapak/Ibu/Saudara/i sekalian.<br />
          Merupakan suatu kehormatan bagi kami jika Anda berkenan hadir.
        </p>

        <p className="mt-8 font-sans text-[10px] uppercase tracking-widest text-[#FAF6EF]/50">
          &copy; 2025 Digital Wedding Invitation. All Rights Reserved.
        </p>
      </div>
    </footer>
  );
}
