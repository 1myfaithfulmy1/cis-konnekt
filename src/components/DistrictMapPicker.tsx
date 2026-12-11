"use client";

import { useState } from "react";
import { X } from "lucide-react";
import { DISTRICTS, DISTRICT_MAP_SHAPES, DISTRICT_MAP_VIEWBOX } from "@/data/districts";
import { ru } from "@/content/ru";

type DistrictName = (typeof DISTRICTS)[number];

export function DistrictMapPicker({
  value,
  onSelect,
  onClose,
}: {
  value: string;
  onSelect: (district: string) => void;
  onClose: () => void;
}) {
  const [hovered, setHovered] = useState<DistrictName | null>(null);

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-background/80 p-4 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        className="max-h-[85vh] w-full max-w-sm overflow-y-auto rounded-2xl border border-border bg-surface p-5"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between">
          <p className="font-display text-xl text-foreground">{ru.feed.districtMap.title}</p>
          <button
            onClick={onClose}
            aria-label={ru.feed.districtMap.close}
            className="rounded-full p-1.5 text-muted transition-colors duration-150 hover:text-foreground"
          >
            <X size={20} />
          </button>
        </div>
        <p className="mt-1 text-xs text-muted">{ru.feed.districtMap.hint}</p>

        <svg
          viewBox={DISTRICT_MAP_VIEWBOX}
          className="mt-4 w-full rounded-xl"
          style={{ background: "color-mix(in srgb, var(--cyan) 8%, var(--surface-2))" }}
        >
          {DISTRICTS.map((district) => {
            const shape = DISTRICT_MAP_SHAPES[district];
            const isActive = hovered === district || value === district;
            return (
              <path
                key={district}
                d={shape.d}
                tabIndex={0}
                role="button"
                aria-label={district}
                onClick={() => onSelect(district)}
                onMouseEnter={() => setHovered(district)}
                onMouseLeave={() => setHovered(null)}
                onFocus={() => setHovered(district)}
                onBlur={() => setHovered(null)}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    onSelect(district);
                  }
                }}
                className={`cursor-pointer outline-none transition-colors duration-150 ${
                  isActive ? "fill-accent2/55 stroke-accent2" : "fill-transparent stroke-accent2/60"
                }`}
                strokeWidth={isActive ? 1.4 : 0.8}
              />
            );
          })}
        </svg>

        <p className="mt-2 min-h-[20px] text-center text-sm font-semibold text-foreground">
          {hovered ?? " "}
        </p>

        <p className="mt-1 text-[10px] text-muted/70">{ru.feed.districtMap.attribution}</p>

        <button
          type="button"
          onClick={() => onSelect("all")}
          className="mt-3 min-h-[44px] w-full rounded-xl border border-border text-sm text-muted transition-colors duration-150 hover:text-foreground"
        >
          {ru.feed.districtMap.allCity}
        </button>
      </div>
    </div>
  );
}
