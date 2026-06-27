import type { AcaraEvent } from "@/types/wedding";
import AcaraCard from "./AcaraCard";

interface DetailAcaraProps {
  events: AcaraEvent[];
}

function SekarJagadOrnament() {
  return (
    <svg
      data-testid="sekar-jagad-ornament"
      aria-hidden="true"
      viewBox="0 0 200 200"
      xmlns="http://www.w3.org/2000/svg"
      className="pointer-events-none absolute -right-10 -top-10 h-48 w-48 opacity-[0.08]"
    >
      <g stroke="#FAF6EF" strokeWidth="1.5" fill="none">
        <path d="M20,100 Q100,20 180,100 Q100,180 20,100Z" />
        <path d="M40,100 Q100,40 160,100 Q100,160 40,100Z" />
        <path d="M60,100 Q100,60 140,100 Q100,140 60,100Z" />
        <circle cx="100" cy="100" r="12" />
        <path d="M100,30 L100,88 M100,112 L100,170" />
        <path d="M30,100 L88,100 M112,100 L170,100" />
      </g>
    </svg>
  );
}

export default function DetailAcara({ events }: DetailAcaraProps) {
  return (
    <section
      id="detail-acara"
      className="relative overflow-hidden bg-[#5A7A5A] px-6 py-20"
    >
      <SekarJagadOrnament />

      {/* Section header */}
      <div className="mb-10">
        <span className="block font-sans text-[10px] uppercase tracking-[0.24em] text-[#FAF6EF]/70">
          Tandai Kalender Anda
        </span>
        <h2 className="mt-2 font-serif text-3xl font-normal text-[#FAF6EF]">
          Detail Acara
        </h2>
        <div
          data-testid="section-divider"
          className="mt-4 h-px w-10 bg-[#FAF6EF]/40"
        />
      </div>

      {/* Event cards grid */}
      <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
        {events.map((event) => (
          <AcaraCard key={event.id} event={event} />
        ))}
      </div>
    </section>
  );
}