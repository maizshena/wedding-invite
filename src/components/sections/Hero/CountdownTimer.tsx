"use client";

import { useEffect, useState } from "react";

interface CountdownProps {
  targetDateStr?: string;
}

interface TimeLeft {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
}

export default function CountdownTimer({ targetDateStr = "2025-08-24T08:00:00" }: CountdownProps) {
  const [timeLeft, setTimeLeft] = useState<TimeLeft>({ days: 0, hours: 0, minutes: 0, seconds: 0 });

  useEffect(() => {
    const targetDate = new Date(targetDateStr).getTime();

    const updateCountdown = () => {
      const now = new Date().getTime();
      const difference = targetDate - now;

      if (difference > 0) {
        const days = Math.floor(difference / (1000 * 60 * 60 * 24));
        const hours = Math.floor((difference % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
        const minutes = Math.floor((difference % (1000 * 60 * 60)) / (1000 * 60));
        const seconds = Math.floor((difference % (1000 * 60)) / 1000);
        setTimeLeft({ days, hours, minutes, seconds });
      } else {
        setTimeLeft({ days: 0, hours: 0, minutes: 0, seconds: 0 });
      }
    };

    updateCountdown();
    const interval = setInterval(updateCountdown, 1000);
    return () => clearInterval(interval);
  }, [targetDateStr]);

  const items = [
    { label: "Hari", value: timeLeft.days },
    { label: "Jam", value: timeLeft.hours },
    { label: "Menit", value: timeLeft.minutes },
    { label: "Detik", value: timeLeft.seconds },
  ];

  return (
    <div data-testid="countdown-timer" className="my-8 flex items-center justify-center gap-3 md:gap-6">
      {items.map((item, idx) => (
        <div
          key={idx}
          className="flex flex-col items-center justify-center rounded-lg border border-[#5A7A5A]/30 bg-[#FAF6EF]/90 px-3 py-2 text-center shadow-sm backdrop-blur-sm min-w-[65px] md:min-w-[80px]"
        >
          <span className="font-serif text-2xl font-bold text-[#5A7A5A] md:text-3xl">
            {String(item.value).padStart(2, "0")}
          </span>
          <span className="font-sans text-[10px] uppercase tracking-widest text-[#5A7A5A]/80">
            {item.label}
          </span>
        </div>
      ))}
    </div>
  );
}
