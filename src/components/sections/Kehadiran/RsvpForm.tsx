"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { rsvpSchema, type RsvpSchema } from "@/lib/rsvpSchema";

interface RsvpFormProps {
  konfirmasiAcaraOptions: string[];
  onSuccess: () => void;
}

export default function RsvpForm({
  konfirmasiAcaraOptions,
  onSuccess,
}: RsvpFormProps) {
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<RsvpSchema>({
    resolver: zodResolver(rsvpSchema),
    defaultValues: {
      jumlahTamu: 1,
      konfirmasiAcara: konfirmasiAcaraOptions[0],
    },
  });

  async function onSubmit(_data: RsvpSchema) {
    // Simulate async API call — replace with real fetch in production
    await new Promise((resolve) => setTimeout(resolve, 300));
    onSuccess();
  }

  const inputClass = `
    w-full rounded-sm border border-[#5A7A5A]/30 bg-[#FAF6EF]
    px-3.5 py-2.5 font-sans text-sm text-[#5A7A5A]
    placeholder:text-[#5A7A5A]/40 outline-none
    focus:border-[#5A7A5A] focus:ring-1 focus:ring-[#5A7A5A]/30
    transition-colors
  `;

  const labelClass = `
    block font-sans text-[10px] uppercase tracking-[0.18em]
    text-[#5A7A5A] font-medium mb-1.5
  `;

  const errorClass = "mt-1 font-sans text-[11px] text-red-500";

  return (
    <form
      aria-label="Formulir konfirmasi kehadiran"
      onSubmit={handleSubmit(onSubmit)}
      noValidate
    >
      {/* Nama Tamu */}
      <div className="mb-5">
        <label htmlFor="namaTamu" className={labelClass}>
          Nama Tamu
        </label>
        <input
          id="namaTamu"
          type="text"
          placeholder="Nama lengkap Anda"
          aria-label="Nama Tamu"
          className={inputClass}
          {...register("namaTamu")}
        />
        {errors.namaTamu && (
          <p className={errorClass} role="alert">
            {errors.namaTamu.message}
          </p>
        )}
      </div>

      {/* Status Kehadiran */}
      <div className="mb-5">
        <fieldset>
          <legend className={labelClass}>
            Status Kehadiran
          </legend>
          <div className="flex flex-col gap-2 sm:flex-row sm:gap-6">
            <label className="flex cursor-pointer items-center gap-2 font-sans text-sm text-[#5A7A5A]/80">
              <input
                type="radio"
                value="hadir"
                aria-label="Hadir dengan senang hati"
                className="accent-[#5A7A5A]"
                {...register("statusKehadiran")}
              />
              Hadir dengan senang hati
            </label>
            <label className="flex cursor-pointer items-center gap-2 font-sans text-sm text-[#5A7A5A]/80">
              <input
                type="radio"
                value="tidak-hadir"
                aria-label="Tidak dapat hadir"
                className="accent-[#5A7A5A]"
                {...register("statusKehadiran")}
              />
              Tidak dapat hadir
            </label>
          </div>
          {errors.statusKehadiran && (
            <p className={errorClass} role="alert">
              {errors.statusKehadiran.message}
            </p>
          )}
        </fieldset>
      </div>

      {/* Jumlah Tamu & Konfirmasi Acara — two column grid */}
      <div className="mb-5 grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="jumlahTamu" className={labelClass}>
            Jumlah Tamu / Porsi
          </label>
          <input
            id="jumlahTamu"
            data-testid="jumlah-tamu-input"
            type="number"
            min={1}
            max={10}
            className={inputClass}
            {...register("jumlahTamu", { valueAsNumber: true })}
          />
          {errors.jumlahTamu && (
            <p className={errorClass} role="alert">
              {errors.jumlahTamu.message}
            </p>
          )}
        </div>

        <div>
          <label htmlFor="konfirmasiAcara" className={labelClass}>
            Konfirmasi Acara
          </label>
          <select
            id="konfirmasiAcara"
            aria-label="Konfirmasi Acara"
            className={inputClass}
            {...register("konfirmasiAcara")}
          >
            {konfirmasiAcaraOptions.map((option) => (
              <option key={option} value={option}>
                {option}
              </option>
            ))}
          </select>
          {errors.konfirmasiAcara && (
            <p className={errorClass} role="alert">
              {errors.konfirmasiAcara.message}
            </p>
          )}
        </div>
      </div>

      {/* Ucapan & Doa Restu */}
      <div className="mb-6">
        <label htmlFor="ucapan" className={labelClass}>
          Ucapan &amp; Doa Restu
        </label>
        <textarea
          id="ucapan"
          aria-label="Ucapan & Doa Restu"
          rows={4}
          placeholder="Tuliskan ucapan dan doa tulus Anda untuk kedua mempelai..."
          className={`${inputClass} resize-none leading-relaxed`}
          {...register("ucapan")}
        />
      </div>

      {/* Submit */}
      <button
        type="submit"
        disabled={isSubmitting}
        className="w-full rounded-sm bg-[#5A7A5A] px-6 py-3 font-sans text-[11px] uppercase tracking-[0.2em] text-[#FAF6EF] transition-colors hover:bg-[#8FAF8F] disabled:cursor-not-allowed disabled:opacity-60"
      >
        {isSubmitting ? "Mengirim..." : "Kirim Konfirmasi"}
      </button>
    </form>
  );
}