import { useRef, useState } from "react";
import { asiaBox, countries, places } from "../content/worldMap.ts";
import { wrap } from "../lib/layout.ts";
import { Reveal } from "./Reveal.tsx";

const HIT = 5.5;

function nearestPlace(x: number, y: number, limit = HIT) {
  let best: (typeof places)[number] | null = null;
  let bestDist = limit;
  for (const place of places) {
    const dist = Math.hypot(place.x - x, place.y - y);
    if (dist < bestDist) {
      best = place;
      bestDist = dist;
    }
  }
  return best;
}

export function FlagIcon({
  id,
  className = "h-3.5 w-5 rounded-[2px]",
}: {
  id: string;
  className?: string;
}) {
  const baseClass = `${className} inline-block shrink-0 shadow-xs border border-white/10 overflow-hidden align-middle`;
  switch (id) {
    case "kh": // Cambodia: blue-red-blue with white Angkor Wat
      return (
        <svg viewBox="0 0 24 16" className={baseClass} aria-label="Cambodia flag">
          <rect width="24" height="4" fill="#032EA1" />
          <rect y="4" width="24" height="8" fill="#E00025" />
          <rect y="12" width="24" height="4" fill="#032EA1" />
          <path
            d="M6 11.5h12v-0.6h-0.8V9.3h-1v-1.1h-0.7V7.2h-0.8V6.2h-0.6v3.4h-0.6V5.2h-0.8V4.2h-0.8v1H11v4.4h-0.6V6.2h-0.8v1H9v1.1H8.3V9.3h-1v1.6H6.6v0.6H6z"
            fill="#FFFFFF"
          />
        </svg>
      );
    case "vn": // Vietnam: red with gold 5-point star
      return (
        <svg viewBox="0 0 24 16" className={baseClass} aria-label="Vietnam flag">
          <rect width="24" height="16" fill="#DA251D" />
          <polygon
            points="12,3 13.7,7.8 18.7,7.8 14.6,10.7 16.2,15.3 12,12.3 7.8,15.3 9.4,10.7 5.3,7.8 10.3,7.8"
            fill="#FFFF00"
          />
        </svg>
      );
    case "sg": // Singapore: red-white with crescent and 5 stars
      return (
        <svg viewBox="0 0 24 16" className={baseClass} aria-label="Singapore flag">
          <rect width="24" height="8" fill="#ED2939" />
          <rect y="8" width="24" height="8" fill="#FFFFFF" />
          <path d="M5.8 2.2a2.8 2.8 0 1 0 0 4 2.2 2.2 0 1 1 0-4z" fill="#FFFFFF" />
          <circle cx="7.2" cy="2.7" r="0.4" fill="#FFFFFF" />
          <circle cx="8.1" cy="3.5" r="0.4" fill="#FFFFFF" />
          <circle cx="7.8" cy="4.6" r="0.4" fill="#FFFFFF" />
          <circle cx="6.7" cy="4.6" r="0.4" fill="#FFFFFF" />
          <circle cx="6.3" cy="3.5" r="0.4" fill="#FFFFFF" />
        </svg>
      );
    case "hk": // Hong Kong: red with white Bauhinia flower
      return (
        <svg viewBox="0 0 24 16" className={baseClass} aria-label="Hong Kong flag">
          <rect width="24" height="16" fill="#C8102E" />
          <circle cx="12" cy="8" r="1.1" fill="#FFFFFF" />
          <ellipse cx="12" cy="5.2" rx="0.9" ry="1.6" fill="#FFFFFF" />
          <ellipse cx="14.6" cy="7.1" rx="1.6" ry="0.9" transform="rotate(20 14.6 7.1)" fill="#FFFFFF" />
          <ellipse cx="13.6" cy="10.2" rx="1.5" ry="0.9" transform="rotate(72 13.6 10.2)" fill="#FFFFFF" />
          <ellipse cx="10.4" cy="10.2" rx="1.5" ry="0.9" transform="rotate(-72 10.4 10.2)" fill="#FFFFFF" />
          <ellipse cx="9.4" cy="7.1" rx="1.6" ry="0.9" transform="rotate(-20 9.4 7.1)" fill="#FFFFFF" />
          <circle cx="12" cy="8" r="0.5" fill="#C8102E" />
        </svg>
      );
    default:
      return null;
  }
}

/**
 * Clean badge placement offsets relative to pin coordinates to avoid collisions.
 */
const labelPlacement: Record<string, string> = {
  kh: "-translate-x-[calc(100%+0.65rem)] -translate-y-1/2", // Cambodia extends left
  vn: "translate-x-2.5 -translate-y-1/2",                   // Vietnam extends right
  sg: "translate-x-2.5 -translate-y-1/2",                   // Singapore extends right
  hk: "translate-x-2.5 -translate-y-1/2",                   // Hong Kong extends right
};

export function Places() {
  const svgRef = useRef<SVGSVGElement>(null);
  const [hoverId, setHoverId] = useState<string | null>(null);
  const [pinnedId, setPinnedId] = useState<string | null>(null);
  const activeId = hoverId ?? pinnedId;

  const pointFromEvent = (event: { clientX: number; clientY: number }) => {
    const svg = svgRef.current;
    if (!svg) return null;
    const rect = svg.getBoundingClientRect();
    if (rect.width === 0 || rect.height === 0) return null;
    return {
      x: asiaBox.x + ((event.clientX - rect.left) / rect.width) * asiaBox.w,
      y: asiaBox.y + ((event.clientY - rect.top) / rect.height) * asiaBox.h,
    };
  };

  return (
    <section className={`${wrap} pb-14 sm:pb-16`} aria-labelledby="places-title">
      <Reveal>
        <div className="flex flex-col justify-between gap-1 sm:flex-row sm:items-baseline">
          <h2 id="places-title" className="font-serif text-2xl tracking-[-0.03em] text-ink">
            Places I&apos;ve Been
          </h2>
          <span className="text-xs tracking-wider uppercase text-faint">
            Asia Region · Visited Locations
          </span>
        </div>
        <div className="mt-6 border-t border-line pt-6">
          <div className="relative overflow-hidden rounded-md border border-line bg-surface/50 p-2 sm:p-4">
            <svg
              ref={svgRef}
              viewBox={`${asiaBox.x} ${asiaBox.y} ${asiaBox.w} ${asiaBox.h}`}
              role="img"
              aria-label="Map of Asia highlighting Cambodia, Vietnam, Singapore, and Hong Kong"
              className="h-auto w-full touch-pan-y select-none"
              onPointerMove={(event) => {
                if (event.pointerType === "touch") return;
                const point = pointFromEvent(event);
                if (!point) return;
                const place = nearestPlace(point.x, point.y);
                setHoverId(place?.id ?? null);
              }}
              onPointerLeave={() => setHoverId(null)}
              onClick={(event) => {
                const point = pointFromEvent(event);
                if (!point) return;
                const place = nearestPlace(point.x, point.y, 7.5);
                setPinnedId((current) => (place && current === place.id ? null : (place?.id ?? null)));
              }}
            >
              {countries.map((country, index) => (
                <path
                  key={`${country.id}-${index}`}
                  d={country.d}
                  className={country.visited ? "map-land is-visited" : "map-land"}
                />
              ))}
              {places.map((place, index) => {
                const on = place.id === activeId;
                return (
                  <g key={place.id} transform={`translate(${place.x} ${place.y})`} aria-hidden="true">
                    <circle
                      className="map-ring"
                      r={on ? 3.4 : 2.4}
                      style={{ animationDelay: `${index * 0.7}s` }}
                    />
                    <circle className={on ? "map-dot is-active" : "map-dot"} r={on ? 1 : 0.75} />
                  </g>
                );
              })}
            </svg>

            {/* Permanent Country Labels with Flags (displayed automatically without hover) */}
            {places.map((place) => {
              const on = place.id === activeId;
              const placement = labelPlacement[place.id] ?? "translate-x-2.5 -translate-y-1/2";
              return (
                <div
                  key={`label-${place.id}`}
                  className={`pointer-events-auto absolute z-10 transition-all duration-200 ${placement}`}
                  style={{
                    left: `${((place.x - asiaBox.x) / asiaBox.w) * 100}%`,
                    top: `${((place.y - asiaBox.y) / asiaBox.h) * 100}%`,
                  }}
                >
                  <button
                    type="button"
                    onClick={() =>
                      setPinnedId((current) => (current === place.id ? null : place.id))
                    }
                    onMouseEnter={() => setHoverId(place.id)}
                    onMouseLeave={() => setHoverId(null)}
                    aria-label={`${place.name}: ${place.detail}`}
                    className={`group flex items-center gap-1.5 rounded-full border px-2 py-0.5 text-[0.72rem] sm:text-xs transition-all duration-200 backdrop-blur-md shadow-md ${
                      on
                        ? "border-white/50 bg-[#21232c]/95 text-ink shadow-lg ring-1 ring-white/30"
                        : "border-white/15 bg-[#17181f]/85 text-ink/90 hover:border-white/35 hover:bg-[#21232c]/95"
                    }`}
                  >
                    <FlagIcon id={place.id} className="h-3 w-4.5 rounded-[2px]" />
                    <span className="font-medium whitespace-nowrap">{place.name}</span>
                    {on ? (
                      <span className="hidden text-[0.68rem] text-muted sm:inline whitespace-nowrap">
                        · {place.detail}
                      </span>
                    ) : null}
                  </button>
                </div>
              );
            })}
          </div>

          {/* List of visited places below the map with Flag icons */}
          <ul className="mt-4 flex flex-col gap-1 sm:flex-row sm:flex-wrap sm:gap-x-6 sm:gap-y-2">
            {places.map((place) => {
              const on = place.id === activeId;
              return (
                <li key={place.id}>
                  <button
                    type="button"
                    className={`flex items-center gap-2 text-left text-sm transition-colors ${
                      on ? "text-ink" : "text-muted hover:text-ink"
                    }`}
                    aria-pressed={on}
                    onMouseEnter={() => setHoverId(place.id)}
                    onMouseLeave={() => setHoverId(null)}
                    onFocus={() => setHoverId(place.id)}
                    onBlur={() => setHoverId(null)}
                    onClick={() =>
                      setPinnedId((current) => (current === place.id ? null : place.id))
                    }
                  >
                    <FlagIcon id={place.id} className="h-3 w-4.5 rounded-[2px]" />
                    <span className="font-medium">{place.name}</span>
                    <span className="text-faint"> — {place.detail}</span>
                  </button>
                </li>
              );
            })}
          </ul>
        </div>
      </Reveal>
    </section>
  );
}
