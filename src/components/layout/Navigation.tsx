import Link from "next/link";

interface NavigationProps {
  coupleInitials: string;
}

const NAV_LINKS = [
  { label: "Kisah Kami",   href: "#kisah-kami" },
  { label: "Detail Acara", href: "#detail-acara" },
  { label: "Lokasi",       href: "#peta-lokasi" },
  { label: "Galeri",       href: "#galeri-foto" },
  { label: "Konfirmasi",   href: "#konfirmasi-kehadiran" },
] as const;

export default function Navigation({ coupleInitials }: NavigationProps) {
  return (
    <nav className="sticky top-0 z-50 w-full border-b border-[#5A7A5A]/20 bg-[#FAF6EF]/95 backdrop-blur-sm">
      <div className="mx-auto flex h-14 max-w-6xl items-center justify-between px-6">

        <h1 className="font-serif text-lg italic tracking-widest text-[#5A7A5A]">
          {coupleInitials}
        </h1>

        <ul className="flex items-center gap-6" role="list">
          {NAV_LINKS.map(({ label, href }) => (
            <li key={href}>
              <Link
                href={href}
                className="text-[11px] uppercase tracking-widest text-[#5A7A5A]/70 transition-colors hover:text-[#5A7A5A]"
              >
                {label}
              </Link>
            </li>
          ))}
        </ul>

      </div>
    </nav>
  );
}   