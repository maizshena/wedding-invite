import type { VenueLocation } from "@/types/wedding";

interface PetaLokasiProps {
  location: VenueLocation;
}

function MapPlaceholder({ venueName }: { venueName: string }) {
  return (
    <div
      data-testid="map-placeholder"
      className="flex flex-col items-center justify-center gap-3 bg-[#5A7A5A]/10 h-full w-full"
    >
      <svg
        data-testid="location-pin-icon"
        aria-hidden="true"
        xmlns="http://www.w3.org/2000/svg"
        className="h-8 w-8 text-[#5A7A5A]"
        fill="none"
        viewBox="0 0 24 24"
        stroke="currentColor"
        strokeWidth={1.5}
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M15 10.5a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z"
        />
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1 1 15 0Z"
        />
      </svg>
      <p className="font-serif text-sm italic text-[#5A7A5A]">
        {venueName}
      </p>
      <p className="font-sans text-xs tracking-widest text-[#5A7A5A]/50 uppercase">
        Peta akan ditampilkan di sini
      </p>
    </div>
  );
}

export default function PetaLokasi({ location }: PetaLokasiProps) {
  const {
    eyebrow,
    title,
    venueName,
    venueAddress,
    mapEmbedUrl,
    googleMapsUrl,
  } = location;

  return (
    <section
      id="peta-lokasi"
      className="bg-[#FAF6EF] px-6 py-20"
    >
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

      <div className="mb-6 space-y-1">
        <p className="font-serif text-lg italic text-[#5A7A5A]">
          {venueName}
        </p>
        <p className="font-sans text-sm text-[#5A7A5A]/70">
          {venueAddress}
        </p>
      </div>

      <div
        role="region"
        aria-label="Peta lokasi venue"
        className="relative overflow-hidden rounded-sm border border-[#5A7A5A]/30 h-64 w-full"
      >
        {mapEmbedUrl ? (
          <iframe
            data-testid="map-iframe"
            src={mapEmbedUrl}
            title={`Peta lokasi ${venueName}`}
            className="h-full w-full border-0"
            loading="lazy"
            allowFullScreen
            referrerPolicy="no-referrer-when-downgrade"
          />
        ) : (
          <MapPlaceholder venueName={venueName} />
        )}
      </div>

      <div className="mt-5 flex justify-center">
        <a
          href={googleMapsUrl}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Buka di Google Maps"
          className="inline-flex items-center gap-2 border border-[#5A7A5A] px-6 py-2.5 font-sans text-[11px] uppercase tracking-[0.18em] text-[#5A7A5A] transition-colors hover:bg-[#5A7A5A]/10 rounded-sm"
        >
          Buka di Google Maps
          <svg
            aria-hidden="true"
            xmlns="http://www.w3.org/2000/svg"
            className="h-3.5 w-3.5"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            strokeWidth={2}
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M13.5 6H5.25A2.25 2.25 0 0 0 3 8.25v10.5A2.25 2.25 0 0 0 5.25 21h10.5A2.25 2.25 0 0 0 18 18.75V10.5m-10.5 6L21 3m0 0h-5.25M21 3v5.25"
            />
          </svg>
        </a>
      </div>
    </section>
  );
}