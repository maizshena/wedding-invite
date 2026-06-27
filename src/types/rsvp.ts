export type AttendanceStatus = "hadir" | "tidak-hadir";

export interface RsvpFormValues {
  namaTamu: string;
  statusKehadiran: AttendanceStatus;
  jumlahTamu: number;
  konfirmasiAcara: string;
  ucapan: string;
}

export interface RsvpResponse {
  success: boolean;
  message: string;
}

export interface RsvpConfig {
  eyebrow: string;
  title: string;
  konfirmasiAcaraOptions: string[];
}