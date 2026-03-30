"use client";

import { useState, useEffect, useCallback, useRef } from "react";

type ActivityItem = {
  id: string;
  time: string;
  name: string;
  message: string;
};

// Mock initial data
const MOCK_ACTIVITIES: ActivityItem[] = [
  {
    id: "1",
    time: "08:30PM",
    name: "Nguyen Ba Chuc",
    message: "da nhan duoc mot Kudos moi",
  },
  {
    id: "2",
    time: "08:25PM",
    name: "Tran Minh Duc",
    message: "da nhan duoc mot Kudos moi",
  },
  {
    id: "3",
    time: "08:20PM",
    name: "Le Thi Huong",
    message: "da nhan duoc mot Kudos moi",
  },
  {
    id: "4",
    time: "07:45PM",
    name: "Pham Van An",
    message: "da nhan duoc mot Kudos moi",
  },
  {
    id: "5",
    time: "07:30PM",
    name: "Hoang Thanh Tung",
    message: "da nhan duoc mot Kudos moi",
  },
];

const OPACITY_LEVELS = [1, 0.7, 0.5, 0.3, 0.1];

function formatActivityTime(dateStr: string): string {
  try {
    const d = new Date(dateStr);
    if (isNaN(d.getTime())) return dateStr;
    const hours = d.getHours();
    const minutes = d.getMinutes().toString().padStart(2, "0");
    const period = hours >= 12 ? "PM" : "AM";
    const h12 = hours % 12 || 12;
    return `${h12.toString().padStart(2, "0")}:${minutes}${period}`;
  } catch {
    return dateStr;
  }
}

export function SpotlightActivityFeed() {
  const [activities, setActivities] = useState<ActivityItem[]>(MOCK_ACTIVITIES);
  const containerRef = useRef<HTMLDivElement>(null);
  const prefersReducedMotion = useRef(false);

  useEffect(() => {
    prefersReducedMotion.current = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
  }, []);

  // Poll for new activities every 30s
  const fetchActivities = useCallback(async () => {
    try {
      const res = await fetch("/api/kudos?limit=5&page=1");
      if (!res.ok) return;
      const data = (await res.json()) as { data?: Array<{ id: string; receiver?: { full_name: string }; created_at: string }> };
      if (data.data && Array.isArray(data.data)) {
        const newActivities: ActivityItem[] = data.data.map(
          (k) => ({
            id: k.id,
            time: formatActivityTime(k.created_at),
            name: k.receiver?.full_name ?? "Sunner",
            message: "da nhan duoc mot Kudos moi",
          }),
        );
        if (newActivities.length > 0) {
          setActivities(newActivities);
        }
      }
    } catch {
      // Keep existing mock data on failure
    }
  }, []);

  useEffect(() => {
    const interval = setInterval(fetchActivities, 30000);
    return () => clearInterval(interval);
  }, [fetchActivities]);

  return (
    <div
      ref={containerRef}
      className="
        w-[320px] lg:w-[400px]
        flex flex-col gap-1
        overflow-hidden
      "
      aria-label="Recent kudos activity"
      role="log"
    >
      {activities.map((activity, index) => {
        const opacity = OPACITY_LEVELS[index] ?? 0.1;
        return (
          <div
            key={activity.id}
            className="
              text-sm text-white
              font-[family-name:var(--font-montserrat)]
              transition-opacity duration-500 motion-reduce:transition-none
            "
            style={{ opacity }}
          >
            <span className="font-medium text-white/60">
              {activity.time}
            </span>{" "}
            <span className="font-bold">{activity.name}</span>{" "}
            <span className="font-medium">{activity.message}</span>
          </div>
        );
      })}
    </div>
  );
}
