import Image from "next/image";
import type { Story } from "@/types/wedding";

interface KisahKamiProps {
  story: Story;
}

function BatikAccent() {
  return (
    <svg
      data-testid="batik-accent"
      aria-hidden="true"
      viewBox="0 0 40 40"
      xmlns="http://www.w3.org/2000/svg"
      className="absolute -bottom-2 -right-2 h-10 w-10 opacity-40"
    >
      <g stroke="#5A7A5A" strokeWidth="0.8" fill="none">
        <path d="M2,2 L18,2 L18,6 L6,6 L6,18 L2,18 Z" />
        <circle cx="10" cy="10" r="2.5" />
        <path d="M8,10 Q10,6 12,10 Q10,14 8,10Z" strokeWidth="0.6" />
      </g>
    </svg>
  );
}

export default function KisahKami({ story }: KisahKamiProps) {
  const { eyebrow, title, paragraphs, accentParagraphIndex, photos } = story;
  const [primaryPhoto, ...secondaryPhotos] = photos;

  return (
    <section
      id="kisah-kami"
      className="bg-[#FAF6EF] px-6 py-20"
    >
      {/* Section header */}
      <div className="mb-10">
        <span className="block font-sans text-[10px] uppercase tracking-[0.24em] text-[#5A7A5A]">
          {eyebrow}
        </span>
        <h2 className="mt-2 font-serif text-3xl font-normal text-[#5A7A5A]">
          {title}
        </h2>
        <div
          data-testid="section-divider"
          className="mt-4 h-px w-10 bg-[#5A7A5A]"
        />
      </div>

      {/* Asymmetric layout */}
      <div className="grid grid-cols-1 gap-10 md:grid-cols-2">

        {/* Left — Photos */}
        <div
          role="region"
          aria-label="Foto kenangan"
          className="flex flex-col gap-4"
        >
          {/* Primary large photo */}
          <div
            data-testid="photo-primary"
            className="relative h-56 w-full overflow-hidden rounded-sm bg-[#5A7A5A]/10"
          >
            <Image
              src={primaryPhoto.src}
              alt={primaryPhoto.alt}
              fill
              sizes="(max-width: 768px) 100vw, 50vw"
              className="object-cover"
            />
            <BatikAccent />
          </div>

          {/* Secondary photo row */}
          <div className="grid grid-cols-2 gap-4">
            {secondaryPhotos.map((photo, index) => (
              <div
                key={photo.id}
                data-testid={`photo-secondary-${index}`}
                className="relative h-32 overflow-hidden rounded-sm bg-[#5A7A5A]/10"
              >
                <Image
                  src={photo.src}
                  alt={photo.alt}
                  fill
                  sizes="(max-width: 768px) 50vw, 25vw"
                  className="object-cover"
                />
              </div>
            ))}
          </div>
        </div>

        {/* Right — Story text */}
        <div className="flex flex-col justify-center gap-4">
          {paragraphs.map((text, index) =>
            index === accentParagraphIndex ? (
              <p
                key={index}
                data-testid="accent-paragraph"
                className="border-l-2 border-[#5A7A5A]/40 pl-4 font-serif text-sm italic leading-relaxed text-[#5A7A5A]"
              >
                {text}
              </p>
            ) : (
              <p
                key={index}
                className="font-sans text-sm leading-loose text-[#5A7A5A]/80"
              >
                {text}
              </p>
            )
          )}
        </div>

      </div>
    </section>
  );
}