"use client";

import { useState, useMemo, useCallback, useRef, useEffect } from "react";
import { SearchIcon } from "@/components/ui/kudos-icons";
import type { SpotlightEntry } from "@/types/kudos";

type SpotlightBoardProps = {
  entries: SpotlightEntry[];
  totalKudos: number;
};

type PlacedItem = {
  entry: SpotlightEntry;
  x: number;
  y: number;
  fontSize: number;
  opacity: number;
};

type Rect = { x: number; y: number; w: number; h: number };

function rectsOverlap(a: Rect, b: Rect): boolean {
  return a.x < b.x + b.w && a.x + a.w > b.x && a.y < b.y + b.h && a.y + a.h > b.y;
}

function estimateTextWidth(text: string, fontSize: number): number {
  return text.length * fontSize * 0.6;
}

function computeSpiralLayout(
  entries: SpotlightEntry[],
  width: number,
  height: number,
): PlacedItem[] {
  if (entries.length === 0) return [];

  const maxCount = Math.max(...entries.map((e) => e.kudos_count));
  const minCount = Math.min(...entries.map((e) => e.kudos_count));
  const range = maxCount - minCount || 1;

  const sorted = [...entries].sort(
    (a, b) => b.kudos_count - a.kudos_count,
  );
  const placed: PlacedItem[] = [];
  const rects: Rect[] = [];

  const cx = width / 2;
  const cy = height / 2;

  for (const entry of sorted) {
    const ratio = (entry.kudos_count - minCount) / range;
    const fontSize = 12 + ratio * 24; // 12px to 36px
    const opacity = 0.2 + ratio * 0.8; // 0.2 to 1.0
    const textW = estimateTextWidth(entry.full_name, fontSize);
    const textH = fontSize * 1.4;

    let foundSpot = false;
    // Spiral outward from center
    for (let step = 0; step < 500; step++) {
      const angle = step * 0.5;
      const radius = step * 2;
      const x = cx + radius * Math.cos(angle) - textW / 2;
      const y = cy + radius * Math.sin(angle) - textH / 2;

      // Bounds check
      if (x < 0 || y < 0 || x + textW > width || y + textH > height) {
        continue;
      }

      const candidate: Rect = { x, y, w: textW, h: textH };
      const hasCollision = rects.some((r) => rectsOverlap(candidate, r));

      if (!hasCollision) {
        rects.push(candidate);
        placed.push({
          entry,
          x: x + textW / 2,
          y: y + textH / 2,
          fontSize,
          opacity,
        });
        foundSpot = true;
        break;
      }
    }

    // If no spot found, skip this entry
    if (!foundSpot && placed.length < 100) {
      // Place at random edge as fallback
      const x = Math.random() * (width - textW);
      const y = Math.random() * (height - textH);
      placed.push({
        entry,
        x: x + textW / 2,
        y: y + textH / 2,
        fontSize: Math.max(fontSize * 0.7, 10),
        opacity: opacity * 0.5,
      });
    }
  }

  return placed;
}

export function SpotlightBoard({
  entries,
  totalKudos,
}: SpotlightBoardProps) {
  const [searchQuery, setSearchQuery] = useState("");
  const [isPanning, setIsPanning] = useState(false);
  const [transform, setTransform] = useState({ x: 0, y: 0, scale: 1 });
  const svgRef = useRef<SVGSVGElement>(null);
  const dragRef = useRef({ startX: 0, startY: 0, startTx: 0, startTy: 0 });

  const boardWidth = 1157;
  const boardHeight = 548;

  const placedItems = useMemo(
    () => computeSpiralLayout(entries, boardWidth, boardHeight),
    [entries],
  );

  const matchedUserId = useMemo(() => {
    if (searchQuery.length < 2) return null;
    const q = searchQuery.toLowerCase();
    const match = entries.find((e) =>
      e.full_name.toLowerCase().includes(q),
    );
    return match?.user_id ?? null;
  }, [searchQuery, entries]);

  // Auto-zoom to matched name
  useEffect(() => {
    if (!matchedUserId) {
      setTransform({ x: 0, y: 0, scale: 1 });
      return;
    }
    const item = placedItems.find(
      (p) => p.entry.user_id === matchedUserId,
    );
    if (item) {
      setTransform({
        x: boardWidth / 2 - item.x,
        y: boardHeight / 2 - item.y,
        scale: 1.5,
      });
    }
  }, [matchedUserId, placedItems]);

  const handleMouseDown = useCallback(
    (e: React.MouseEvent) => {
      if (!isPanning) return;
      dragRef.current = {
        startX: e.clientX,
        startY: e.clientY,
        startTx: transform.x,
        startTy: transform.y,
      };
    },
    [isPanning, transform],
  );

  const handleMouseMove = useCallback(
    (e: React.MouseEvent) => {
      if (!isPanning || e.buttons !== 1) return;
      const dx = e.clientX - dragRef.current.startX;
      const dy = e.clientY - dragRef.current.startY;
      setTransform((prev) => ({
        ...prev,
        x: dragRef.current.startTx + dx / prev.scale,
        y: dragRef.current.startTy + dy / prev.scale,
      }));
    },
    [isPanning],
  );

  const handleWheel = useCallback((e: React.WheelEvent) => {
    e.preventDefault();
    setTransform((prev) => ({
      ...prev,
      scale: Math.max(0.5, Math.min(3, prev.scale - e.deltaY * 0.001)),
    }));
  }, []);

  const togglePan = useCallback(() => setIsPanning((prev) => !prev), []);

  return (
    <div
      className="
        w-full lg:w-[1157px] h-[300px] lg:h-[548px]
        border border-[#998C5F] relative overflow-hidden
        bg-[#00101A]
      "
    >
      {/* Total counter */}
      <div className="absolute top-4 left-4 z-10">
        <span className="text-[36px] leading-[44px] font-bold text-white font-[family-name:var(--font-montserrat)]">
          {new Intl.NumberFormat("vi-VN").format(totalKudos)} KUDOS
        </span>
      </div>

      {/* Search input */}
      <div className="absolute top-4 right-4 z-10">
        <div className="flex items-center gap-1 w-[180px] lg:w-[219px] h-[39px] border-[0.682px] border-[#998C5F] bg-[rgba(255,234,158,0.1)] rounded px-2">
          <SearchIcon className="w-3 h-3 text-white/60 shrink-0" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Tim kiem"
            className="
              flex-1 bg-transparent text-white
              text-[10.92px] leading-[16.38px] font-medium tracking-[0.1px]
              placeholder:text-white/40
              outline-none
              font-[family-name:var(--font-montserrat)]
            "
          />
        </div>
      </div>

      {/* Pan/Zoom toggle */}
      <button
        type="button"
        onClick={togglePan}
        aria-label={isPanning ? "Disable pan mode" : "Enable pan mode"}
        className={`
          absolute bottom-4 right-4 z-10
          w-8 h-8 rounded flex items-center justify-center
          border border-[#998C5F]
          transition-colors
          ${isPanning ? "bg-[rgba(255,234,158,0.3)]" : "bg-[rgba(255,234,158,0.1)]"}
        `}
      >
        <svg
          width="16"
          height="16"
          viewBox="0 0 16 16"
          fill="none"
          stroke="white"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <path d="M8 2v12M2 8h12M4 4l8 8M12 4l-8 8" />
        </svg>
      </button>

      {/* SVG word cloud */}
      <svg
        ref={svgRef}
        width="100%"
        height="100%"
        viewBox={`0 0 ${boardWidth} ${boardHeight}`}
        onMouseDown={handleMouseDown}
        onMouseMove={handleMouseMove}
        onWheel={handleWheel}
        className={isPanning ? "cursor-grab active:cursor-grabbing" : ""}
        role="img"
        aria-label="Spotlight board showing Sunner names sized by kudos received"
      >
        <g
          transform={`translate(${boardWidth / 2}, ${boardHeight / 2}) scale(${transform.scale}) translate(${-boardWidth / 2 + transform.x}, ${-boardHeight / 2 + transform.y})`}
          className="transition-transform duration-300 motion-reduce:transition-none"
        >
          {placedItems.map((item) => {
            const isMatched = item.entry.user_id === matchedUserId;
            return (
              <text
                key={item.entry.user_id}
                x={item.x}
                y={item.y}
                textAnchor="middle"
                dominantBaseline="central"
                fill={isMatched ? "#FFEA9E" : "#FFFFFF"}
                opacity={isMatched ? 1 : item.opacity}
                fontSize={item.fontSize}
                fontWeight={700}
                fontFamily="var(--font-montserrat), Montserrat, sans-serif"
                className="cursor-pointer select-none"
                tabIndex={0}
                role="link"
                aria-label={`${item.entry.full_name}: ${item.entry.kudos_count} kudos`}
              >
                <title>
                  {item.entry.full_name}: {item.entry.kudos_count} kudos
                </title>
                {item.entry.full_name}
              </text>
            );
          })}
        </g>
      </svg>
    </div>
  );
}
