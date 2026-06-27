import { z } from "zod";

export const rsvpSchema = z.object({
  namaTamu: z
    .string()
    .min(2, "Nama harus diisi minimal 2 karakter"),

  statusKehadiran: z.enum(["hadir", "tidak-hadir"] as const, {
    error: "Mohon pilih status kehadiran",
  }),

  jumlahTamu: z
    .number({ error: "Jumlah tamu harus berupa angka" })
    .min(1, "Minimal 1 tamu")
    .max(10, "Maksimal 10 tamu"),

  konfirmasiAcara: z
    .string()
    .min(1, "Mohon pilih acara yang akan dihadiri"),

  ucapan: z.string().optional(),
});

export type RsvpSchema = z.infer<typeof rsvpSchema>;