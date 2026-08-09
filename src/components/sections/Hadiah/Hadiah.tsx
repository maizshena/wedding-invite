"use client";

import { useState } from "react";

interface BankAccount {
  id: string;
  bankName: string;
  accountNumber: string;
  accountName: string;
  logoText: string;
}

const bankAccounts: BankAccount[] = [
  {
    id: "bca",
    bankName: "Bank BCA",
    accountNumber: "1234567890",
    accountName: "Ratih Permata",
    logoText: "BCA",
  },
  {
    id: "mandiri",
    bankName: "Bank Mandiri",
    accountNumber: "9876543210",
    accountName: "Satrio Utama",
    logoText: "MANDIRI",
  },
];

export default function HadiahDigital() {
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const handleCopy = (accountNumber: string, id: string) => {
    navigator.clipboard.writeText(accountNumber);
    setCopiedId(id);
    setTimeout(() => {
      setCopiedId(null);
    }, 2500);
  };

  return (
    <section
      id="amplop-digital"
      className="relative overflow-hidden bg-[#FAF6EF] px-6 py-20"
    >
      {/* Section Header */}
      <div className="mb-12 text-center">
        <span className="block font-sans text-[10px] uppercase tracking-[0.24em] text-[#5A7A5A]">
          Tanda Kasih &amp; Apresiasi
        </span>
        <h2 className="mt-2 font-serif text-3xl font-normal text-[#5A7A5A]">
          Hadiah Pernikahan (Amplop Digital)
        </h2>
        <div className="mx-auto mt-4 h-px w-10 bg-[#5A7A5A]" />
        <p className="mx-auto mt-4 max-w-md font-sans text-xs leading-relaxed text-[#5A7A5A]/80">
          Doa restu Anda merupakan hadiah terindah bagi kami. Namun jika Anda ingin memberikan tanda kasih secara digital, Anda dapat menyalurkannya melalui rekening berikut:
        </p>
      </div>

      {/* Cards container */}
      <div className="mx-auto grid max-w-2xl grid-cols-1 gap-6 md:grid-cols-2">
        {bankAccounts.map((acc) => (
          <div
            key={acc.id}
            className="flex flex-col justify-between rounded-xl border border-[#5A7A5A]/20 bg-white p-6 shadow-sm transition-all hover:shadow-md"
          >
            <div>
              <div className="flex items-center justify-between border-b border-[#5A7A5A]/10 pb-4">
                <span className="font-serif text-lg font-bold tracking-wider text-[#5A7A5A]">
                  {acc.logoText}
                </span>
                <span className="rounded bg-[#5A7A5A]/10 px-2 py-0.5 font-sans text-[10px] uppercase tracking-wider text-[#5A7A5A]">
                  Transfer Bank
                </span>
              </div>

              <div className="mt-4">
                <p className="font-sans text-[11px] uppercase tracking-widest text-[#5A7A5A]/60">
                  Nomor Rekening:
                </p>
                <p className="mt-1 font-mono text-xl font-semibold tracking-widest text-[#5A7A5A]">
                  {acc.accountNumber}
                </p>
                <p className="mt-1 font-sans text-xs text-[#5A7A5A]/80">
                  a.n. <span className="font-medium text-[#5A7A5A]">{acc.accountName}</span>
                </p>
              </div>
            </div>

            <button
              onClick={() => handleCopy(acc.accountNumber, acc.id)}
              className="mt-6 flex w-full items-center justify-center gap-2 rounded-lg border border-[#5A7A5A] bg-[#5A7A5A] py-2.5 font-sans text-xs font-medium uppercase tracking-wider text-[#FAF6EF] transition-all hover:bg-[#486348] active:scale-98 cursor-pointer"
            >
              {copiedId === acc.id ? (
                <>
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    className="h-4 w-4 text-[#FAF6EF]"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    strokeWidth={2}
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                  </svg>
                  <span>Berhasil Disalin!</span>
                </>
              ) : (
                <>
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    className="h-4 w-4"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    strokeWidth={2}
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z"
                    />
                  </svg>
                  <span>Salin Rekening</span>
                </>
              )}
            </button>
          </div>
        ))}
      </div>
    </section>
  );
}
