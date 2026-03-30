"use client";

import { useState, useEffect, useRef, useCallback } from "react";
import type { KudosWithDetails } from "@/types/kudos";
import { KudoPostCard } from "./kudo-post-card";
import { EmptyState } from "./empty-state";

type KudosFeedProps = {
  initialKudos: KudosWithDetails[];
};

export function KudosFeed({ initialKudos }: KudosFeedProps) {
  const [kudos, setKudos] = useState<KudosWithDetails[]>(initialKudos);
  const [isLoading, setIsLoading] = useState(false);
  const [hasMore, setHasMore] = useState(true);
  const [page, setPage] = useState(1);
  const sentinelRef = useRef<HTMLDivElement>(null);

  const loadMore = useCallback(async () => {
    if (isLoading || !hasMore) return;
    setIsLoading(true);

    // Mock API call - will be replaced with real fetch
    await new Promise((resolve) => setTimeout(resolve, 800));

    // Simulate no more data after page 3
    if (page >= 3) {
      setHasMore(false);
      setIsLoading(false);
      return;
    }

    setPage((p) => p + 1);
    setIsLoading(false);
  }, [isLoading, hasMore, page]);

  useEffect(() => {
    const sentinel = sentinelRef.current;
    if (!sentinel) return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) {
          loadMore();
        }
      },
      { rootMargin: "200px" }
    );

    observer.observe(sentinel);
    return () => observer.disconnect();
  }, [loadMore]);

  if (kudos.length === 0 && !isLoading) {
    return <EmptyState />;
  }

  return (
    <div className="flex flex-col gap-10 w-full lg:w-[680px]">
      {kudos.map((kudo) => (
        <KudoPostCard key={kudo.id} kudos={kudo} />
      ))}

      {/* Loading spinner */}
      {isLoading && (
        <div className="flex justify-center py-8">
          <div className="w-8 h-8 border-2 border-[#FFEA9E] border-t-transparent rounded-full animate-spin" />
        </div>
      )}

      {/* Sentinel for infinite scroll */}
      {hasMore && <div ref={sentinelRef} className="h-1" />}
    </div>
  );
}
