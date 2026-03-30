"use client";

import { useState, useEffect, useMemo, useCallback } from "react";
import { useRouter } from "next/navigation";
import { CountdownUnit } from "@/components/countdown/countdown-unit";

function calculateTimeLeft(targetDate: Date) {
  const diff = targetDate.getTime() - Date.now();

  if (diff <= 0) {
    return { days: 0, hours: 0, minutes: 0, isExpired: true };
  }

  const days = Math.floor(diff / (1000 * 60 * 60 * 24));
  const hours = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
  const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));

  return { days, hours, minutes, isExpired: false };
}

export function CountdownTimer() {
  const router = useRouter();
  const eventDatetime = process.env.NEXT_PUBLIC_EVENT_DATETIME;

  const targetDate = useMemo(
    () => (eventDatetime ? new Date(eventDatetime) : null),
    [eventDatetime],
  );
  const isValidDate = targetDate !== null && !isNaN(targetDate.getTime());

  const getTimeLeft = useCallback(() => {
    if (!isValidDate || !targetDate) {
      console.warn("NEXT_PUBLIC_EVENT_DATETIME is missing or invalid");
      return { days: 0, hours: 0, minutes: 0, isExpired: false };
    }
    return calculateTimeLeft(targetDate);
  }, [isValidDate, targetDate]);

  const [timeLeft, setTimeLeft] = useState(getTimeLeft);

  useEffect(() => {
    const initial = getTimeLeft();
    if (isValidDate && initial.isExpired) {
      router.push("/");
      return;
    }

    const interval = setInterval(() => {
      const updated = getTimeLeft();
      setTimeLeft(updated);

      if (updated.isExpired) {
        clearInterval(interval);
        router.push("/");
      }
    }, 1000);

    return () => clearInterval(interval);
  }, [getTimeLeft, isValidDate, router]);

  return (
    <div
      role="timer"
      aria-live="polite"
      aria-label="Countdown to event"
      className="flex items-center gap-6 md:gap-10 lg:gap-[60px]"
    >
      <CountdownUnit value={timeLeft.days} label="DAYS" />
      <CountdownUnit value={timeLeft.hours} label="HOURS" />
      <CountdownUnit value={timeLeft.minutes} label="MINUTES" />
    </div>
  );
}
