"use client";

import { useState, useEffect } from "react";
import { CountdownDigit } from "@/components/homepage/countdown-digit";
import { EventInfo } from "@/components/homepage/event-info";
import { getTranslations, type Locale } from "@/i18n/translations";

type CountdownProps = {
  locale: Locale;
};

function calculateTimeLeft(targetDate: Date) {
  const now = new Date();
  const diff = targetDate.getTime() - now.getTime();

  if (diff <= 0) {
    return { days: 0, hours: 0, minutes: 0, isExpired: true };
  }

  const days = Math.floor(diff / (1000 * 60 * 60 * 24));
  const hours = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
  const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));

  return { days, hours, minutes, isExpired: false };
}

function padDigits(value: number): [string, string] {
  const padded = String(value).padStart(2, "0");
  return [padded[0], padded[1]];
}

export function Countdown({ locale }: CountdownProps) {
  const t = getTranslations(locale);
  const eventDatetime = process.env.NEXT_PUBLIC_EVENT_DATETIME;
  const targetDate = eventDatetime ? new Date(eventDatetime) : null;
  const isValidDate = targetDate && !isNaN(targetDate.getTime());

  const [timeLeft, setTimeLeft] = useState(() =>
    isValidDate
      ? calculateTimeLeft(targetDate)
      : { days: 0, hours: 0, minutes: 0, isExpired: true },
  );

  useEffect(() => {
    if (!isValidDate) return;

    setTimeLeft(calculateTimeLeft(targetDate));
    const interval = setInterval(() => {
      setTimeLeft(calculateTimeLeft(targetDate));
    }, 1_000);

    return () => clearInterval(interval);
  }, [isValidDate, targetDate]);

  const [d1, d2] = padDigits(timeLeft.days);
  const [h1, h2] = padDigits(timeLeft.hours);
  const [m1, m2] = padDigits(timeLeft.minutes);

  return (
    <div
      aria-live="polite"
      aria-label="Countdown to event"
      className="flex flex-col items-center gap-3"
    >
      {!timeLeft.isExpired && (
        <p className="text-2xl font-medium leading-8 text-white font-[family-name:var(--font-montserrat)]">
          {t["countdown.commingSoon"]}
        </p>
      )}

      <div className="flex items-start gap-4">
        {/* Days */}
        <div className="flex flex-col items-center gap-1">
          <div className="flex gap-1">
            <CountdownDigit value={d1} />
            <CountdownDigit value={d2} />
          </div>
          <span className="text-base font-bold leading-8 tracking-[2px] uppercase text-white font-[family-name:var(--font-montserrat)]">
            {t["countdown.days"]}
          </span>
        </div>

        {/* Hours */}
        <div className="flex flex-col items-center gap-1">
          <div className="flex gap-1">
            <CountdownDigit value={h1} />
            <CountdownDigit value={h2} />
          </div>
          <span className="text-base font-bold leading-8 tracking-[2px] uppercase text-white font-[family-name:var(--font-montserrat)]">
            {t["countdown.hours"]}
          </span>
        </div>

        {/* Minutes */}
        <div className="flex flex-col items-center gap-1">
          <div className="flex gap-1">
            <CountdownDigit value={m1} />
            <CountdownDigit value={m2} />
          </div>
          <span className="text-base font-bold leading-8 tracking-[2px] uppercase text-white font-[family-name:var(--font-montserrat)]">
            {t["countdown.minutes"]}
          </span>
        </div>

      </div>

      <EventInfo locale={locale} />
    </div>
  );
}
