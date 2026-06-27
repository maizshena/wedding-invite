import Image from "next/image";
import type { GalleryPhoto } from "@/types/wedding";

interface PolaroidCardProps {
  photo: GalleryPhoto;
  index: number;
  isActive: boolean;
}

const ROTATIONS = [
  "-rotate-[1.5deg]",
  "rotate-[1deg]",
  "-rotate-[0.5deg]",
  "rotate-[2deg]",
  "-rotate-[1deg]",
];

export default function PolaroidCard({
  photo,
  index,
  isActive,
}: PolaroidCardProps) {
  const isEven = (index + 1) % 2 === 0;
  const rotation = ROTATIONS[index % ROTATIONS.length];

  return (
    <div
      data-testid={`polaroid-${index + 1}`}
      className={`
        relative flex-shrink-0 w-40 border border-[#B59A6A]/20
        bg-white p-2.5 pb-8 shadow-sm transition-transform duration-300
        ${rotation}
        ${isActive ? "scale-105 shadow-md" : "scale-100"}
        ${isEven ? "bg-[#F5EDD9]" : "bg-white"}
      `}
    >
      {/* Photo */}
      <div className="relative h-28 w-full overflow-hidden">
        <Image
          src={photo.src}
          alt={photo.alt}
          fill
          className="object-cover"
          sizes="160px"
        />
      </div>

      {/* Caption */}
      <p className="mt-3 text-center font-serif text-[11px] italic text-[#8A8580]">
        {photo.caption}
      </p>
    </div>
  );
}