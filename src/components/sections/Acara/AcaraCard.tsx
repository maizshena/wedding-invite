import type { AcaraEvent } from "@/types/wedding";

interface AcaraCardProps {
  event: AcaraEvent;
}

function BatikCorner({ position, cardId }: { position: string; cardId: string }) {
  return (
    <svg
      data-testid={`batik-corner-${cardId}-${position}`}
      aria-hidden="true"
      viewBox="0 0 20 20"
      xmlns="http://www.w3.org/2000/svg"
      className={`absolute h-5 w-5 ${
        position === "tl" ? "left-1.5 top-1.5" :
        position === "tr" ? "right-1.5 top-1.5 -scale-x-100" :
        position === "bl" ? "bottom-1.5 left-1.5 -scale-y-100" :
        "bottom-1.5 right-1.5 scale-[-1]"
      }`}
    >
      <g stroke="#5A7A5A" strokeWidth="0.8" fill="none">
        <path d="M2,2 L12,2 L12,5 L5,5 L5,12 L2,12 Z" />
        <path d="M7,7 Q9,5 11,7 Q9,9 7,7Z" strokeWidth="0.6" />
      </g>
    </svg>
  );
}

export default function AcaraCard({ event }: AcaraCardProps) {
  const { id, label, type, date, time, venue, address } = event;

  return (
    <article
      data-testid={`acara-card-${id}`}
      className="relative border border-[#5A7A5A]/25 bg-[#FAF6EF] p-6 rounded-sm"
    >
      <BatikCorner position="tl" cardId={id} />
      <BatikCorner position="tr" cardId={id} />
      <BatikCorner position="bl" cardId={id} />
      <BatikCorner position="br" cardId={id} />

      <span className="block font-sans text-[10px] uppercase tracking-[0.22em] text-[#5A7A5A] mb-3">
        {label}
      </span>

      <h3 className="font-serif text-xl font-normal text-[#5A7A5A] mb-4">
        {type}
      </h3>

      <dl className="font-sans text-sm leading-loose text-[#5A7A5A]/70 space-y-1">
        <div>
          <dt className="sr-only">Tanggal</dt>
          <dd className="font-medium text-[#5A7A5A] text-[13px]">{date}</dd>
        </div>
        <div>
          <dt className="sr-only">Waktu</dt>
          <dd>{time}</dd>
        </div>
        <div>
          <dt className="sr-only">Tempat</dt>
          <dd>{venue}</dd>
        </div>
        <div>
          <dt className="sr-only">Alamat</dt>
          <dd>{address}</dd>
        </div>
      </dl>

      <a
        href={`https://calendar.google.com/calendar/render?action=TEMPLATE&text=${encodeURIComponent(
          `Pernikahan Ratih & Satrio - ${type}`
        )}&dates=20250824T010000Z/20250824T090000Z&details=${encodeURIComponent(
          `${type} Pernikahan Ratih & Satrio di ${venue}`
        )}&location=${encodeURIComponent(address)}`}
        target="_blank"
        rel="noopener noreferrer"
        className="mt-5 inline-flex items-center gap-2 rounded border border-[#5A7A5A]/40 bg-[#5A7A5A]/10 px-4 py-2 font-sans text-xs font-medium text-[#5A7A5A] transition-colors hover:bg-[#5A7A5A] hover:text-[#FAF6EF]"
      >
        <svg
          xmlns="http://www.w3.org/2000/svg"
          className="h-4 w-4"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
          strokeWidth={1.75}
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"
          />
        </svg>
        <span>Simpan ke Kalender</span>
      </a>
    </article>
  );
}