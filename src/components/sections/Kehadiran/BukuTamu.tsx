"use client";

import { useState, useEffect } from "react";

export interface WishMessage {
  id: string;
  name: string;
  relation: string;
  attendance: "hadir" | "tidak_hadir" | "ragu";
  message: string;
  createdAt: string;
}

const initialWishes: WishMessage[] = [
  {
    id: "w1",
    name: "Budi Kurniawan & Keluarga",
    relation: "Teman Kuliah",
    attendance: "hadir",
    message: "Selamat ya Satrio dan Ratih! Semoga menjadi keluarga yang sakinah, mawaddah, warahmah. Lancar terus sampai hari H!",
    createdAt: "Baru saja",
  },
  {
    id: "w2",
    name: "Siti Rahmawati",
    relation: "Sahabat Ratih",
    attendance: "hadir",
    message: "Happy wedding Ratih & Satrio! Cantik banget undangannya. Nggak sabar mau mampir dan foto bareng kalian!",
    createdAt: "1 jam yang lalu",
  },
  {
    id: "w3",
    name: "Dodi & Anita",
    relation: "Rekan Kerja",
    attendance: "tidak_hadir",
    message: "Selamat atas pernikahan kalian. Maaf belum bisa hadir langsung karena dinas luar kota, tapi doa terbaik dari kami selalu menyertai!",
    createdAt: "3 jam yang lalu",
  },
];

export default function BukuTamu() {
  const [wishes, setWishes] = useState<WishMessage[]>(initialWishes);
  const [name, setName] = useState("");
  const [relation, setRelation] = useState("");
  const [attendance, setAttendance] = useState<"hadir" | "tidak_hadir" | "ragu">("hadir");
  const [message, setMessage] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    const saved = localStorage.getItem("wedding_wishes");
    if (saved) {
      try {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed) && parsed.length > 0) {
          setWishes(parsed);
        }
      } catch (e) {
        console.error("Failed to load wishes", e);
      }
    }
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !message.trim()) return;

    setIsSubmitting(true);
    const newWish: WishMessage = {
      id: Date.now().toString(),
      name: name.trim(),
      relation: relation.trim() || "Tamu Undangan",
      attendance,
      message: message.trim(),
      createdAt: "Baru saja",
    };

    const updated = [newWish, ...wishes];
    setWishes(updated);
    localStorage.setItem("wedding_wishes", JSON.stringify(updated));

    setName("");
    setRelation("");
    setMessage("");
    setIsSubmitting(false);
  };

  const getAttendanceBadge = (status: "hadir" | "tidak_hadir" | "ragu") => {
    switch (status) {
      case "hadir":
        return <span className="rounded bg-emerald-100 px-2 py-0.5 text-[10px] font-medium text-emerald-800">Akan Hadir</span>;
      case "tidak_hadir":
        return <span className="rounded bg-rose-100 px-2 py-0.5 text-[10px] font-medium text-rose-800">Maaf, Tidak Bisa Hadir</span>;
      default:
        return <span className="rounded bg-amber-100 px-2 py-0.5 text-[10px] font-medium text-amber-800">Masih Ragu</span>;
    }
  };

  return (
    <div className="mt-12 rounded-lg border border-[#FAF6EF]/30 bg-[#FAF6EF] p-6 shadow-sm md:p-8">
      <h3 className="font-serif text-2xl font-normal text-[#5A7A5A]">
        Buku Tamu &amp; Ucapan Doa
      </h3>
      <p className="mt-1 font-sans text-xs text-[#5A7A5A]/80">
        Kirimkan doa dan harapan terbaik Anda untuk kedua mempelai:
      </p>

      {/* Wish form */}
      <form onSubmit={handleSubmit} className="mt-6 space-y-4">
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div>
            <label className="block font-sans text-[11px] uppercase tracking-wider text-[#5A7A5A]">
              Nama Lengkap *
            </label>
            <input
              type="text"
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Contoh: Ahmad & Keluarga"
              className="mt-1 w-full rounded border border-[#5A7A5A]/30 bg-white px-3 py-2 font-sans text-sm text-[#5A7A5A] outline-none focus:border-[#5A7A5A] focus:ring-1 focus:ring-[#5A7A5A]"
            />
          </div>
          <div>
            <label className="block font-sans text-[11px] uppercase tracking-wider text-[#5A7A5A]">
              Hubungan / Kerabat
            </label>
            <input
              type="text"
              value={relation}
              onChange={(e) => setRelation(e.target.value)}
              placeholder="Contoh: Teman SMA / Keluarga Groom"
              className="mt-1 w-full rounded border border-[#5A7A5A]/30 bg-white px-3 py-2 font-sans text-sm text-[#5A7A5A] outline-none focus:border-[#5A7A5A] focus:ring-1 focus:ring-[#5A7A5A]"
            />
          </div>
        </div>

        <div>
          <label className="block font-sans text-[11px] uppercase tracking-wider text-[#5A7A5A]">
            Pilihan Kehadiran
          </label>
          <select
            value={attendance}
            onChange={(e) => setAttendance(e.target.value as any)}
            className="mt-1 w-full rounded border border-[#5A7A5A]/30 bg-white px-3 py-2 font-sans text-sm text-[#5A7A5A] outline-none focus:border-[#5A7A5A] focus:ring-1 focus:ring-[#5A7A5A]"
          >
            <option value="hadir">Akan Hadir</option>
            <option value="tidak_hadir">Maaf, Tidak Bisa Hadir</option>
            <option value="ragu">Masih Ragu</option>
          </select>
        </div>

        <div>
          <label className="block font-sans text-[11px] uppercase tracking-wider text-[#5A7A5A]">
            Pesan &amp; Doa Restu *
          </label>
          <textarea
            required
            rows={3}
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            placeholder="Tuliskan harapan & ucapan selamat..."
            className="mt-1 w-full rounded border border-[#5A7A5A]/30 bg-white px-3 py-2 font-sans text-sm text-[#5A7A5A] outline-none focus:border-[#5A7A5A] focus:ring-1 focus:ring-[#5A7A5A]"
          />
        </div>

        <button
          type="submit"
          disabled={isSubmitting}
          className="flex w-full items-center justify-center gap-2 rounded bg-[#5A7A5A] py-2.5 font-sans text-xs font-medium uppercase tracking-wider text-[#FAF6EF] transition-all hover:bg-[#486348] active:scale-98 cursor-pointer"
        >
          <span>Kirim Ucapan &amp; Doa</span>
        </button>
      </form>

      {/* Wishes List */}
      <div className="mt-8 space-y-4 max-h-[400px] overflow-y-auto pr-1">
        <h4 className="font-sans text-xs font-semibold uppercase tracking-wider text-[#5A7A5A]/70">
          Ucapan dari Tamu ({wishes.length})
        </h4>
        {wishes.map((item) => (
          <div
            key={item.id}
            className="rounded border border-[#5A7A5A]/15 bg-white p-4 text-left shadow-2xs"
          >
            <div className="flex items-center justify-between gap-2">
              <div>
                <span className="font-serif text-sm font-bold text-[#5A7A5A]">
                  {item.name}
                </span>
                <span className="ml-2 font-sans text-[11px] text-[#5A7A5A]/60">
                  ({item.relation})
                </span>
              </div>
              {getAttendanceBadge(item.attendance)}
            </div>
            <p className="mt-2 font-sans text-xs leading-relaxed text-[#5A7A5A]/90">
              {item.message}
            </p>
            <span className="mt-2 block font-sans text-[10px] text-[#5A7A5A]/50">
              {item.createdAt}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
