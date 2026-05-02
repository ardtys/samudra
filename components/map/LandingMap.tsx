"use client";

import { useEffect, useRef, useState } from "react";
import clsx from "clsx";
import maplibregl from "maplibre-gl";
import { plannedRoute, deviationRoute, shipment } from "@/lib/mockData";
import { StylizedMap } from "./StylizedMap";

const STYLE_URL = "https://tiles.openfreemap.org/styles/positron";

type Bounds = [[number, number], [number, number]];

const VOYAGE_BOUNDS: Bounds = [
  [110.5, -8.6],
  [120.6, -3.6],
];

const ARCHIPELAGO_BOUNDS: Bounds = [
  [94.5, -11.2],
  [141.5, 6.5],
];

type Props = {
  variant?: "light" | "dark";
  bounds?: Bounds;
  showRoute?: boolean;
  showDeviation?: boolean;
  showPorts?: boolean;
  className?: string;
};

export function LandingMap({
  variant = "light",
  bounds = VOYAGE_BOUNDS,
  showRoute = true,
  showDeviation = false,
  showPorts = true,
  className,
}: Props) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const mapRef = useRef<maplibregl.Map | null>(null);
  const observerRef = useRef<ResizeObserver | null>(null);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    const containerEl = containerRef.current;
    if (!containerEl) return;
    let cancelled = false;

    const cx = (bounds[0][0] + bounds[1][0]) / 2;
    const cy = (bounds[0][1] + bounds[1][1]) / 2;

    let map: maplibregl.Map;
    try {
      map = new maplibregl.Map({
        container: containerEl,
        style: STYLE_URL,
        center: [cx, cy],
        zoom: 4.6,
        interactive: false,
        attributionControl: false,
        fadeDuration: 200,
        renderWorldCopies: false,
      });
      mapRef.current = map;
      console.log(
        `[LandingMap:${variant}] mounted · container ${containerEl.clientWidth}×${containerEl.clientHeight}`,
      );
    } catch (err) {
      console.error("[LandingMap] maplibre constructor failed", err);
      return;
    }

    // Keep canvas synced with container size. Fixes the 0×0-at-mount race.
    if (typeof ResizeObserver !== "undefined") {
      const ro = new ResizeObserver(() => {
        try {
          map.resize();
        } catch {}
      });
      ro.observe(containerEl);
      observerRef.current = ro;
    }

    map.on("load", () => {
      if (cancelled) return;
      console.log(
        `[LandingMap:${variant}] loaded · ${containerEl.clientWidth}×${containerEl.clientHeight}`,
      );

      requestAnimationFrame(() => {
        try {
          map.resize();
          map.fitBounds(bounds, { padding: 28, animate: false });
        } catch {}
      });

      // Strip noisy clutter from positron.
      const style = map.getStyle();
      if (style?.layers) {
        for (const layer of style.layers) {
          const id = layer.id ?? "";
          if (
            id.includes("poi") ||
            id.includes("transportation_name") ||
            id.includes("housenumber") ||
            id.includes("aerodrome") ||
            id.includes("park")
          ) {
            try {
              map.setLayoutProperty(id, "visibility", "none");
            } catch {}
          }
        }
      }

      if (showRoute) {
        map.addSource("planned", {
          type: "geojson",
          data: {
            type: "Feature",
            properties: {},
            geometry: { type: "LineString", coordinates: plannedRoute },
          },
        });
        map.addLayer({
          id: "planned-line",
          type: "line",
          source: "planned",
          layout: { "line-cap": "round", "line-join": "round" },
          paint: {
            "line-color": variant === "dark" ? "#A8DADC" : "#1D3557",
            "line-width": 1.6,
            "line-opacity": variant === "dark" ? 0.9 : 0.55,
            "line-dasharray": [3, 3],
          },
        });
      }

      if (showDeviation) {
        map.addSource("deviation", {
          type: "geojson",
          data: {
            type: "Feature",
            properties: {},
            geometry: { type: "LineString", coordinates: deviationRoute },
          },
        });
        map.addLayer({
          id: "deviation-line",
          type: "line",
          source: "deviation",
          layout: { "line-cap": "round", "line-join": "round" },
          paint: {
            "line-color": "#FF9500",
            "line-width": 2.4,
            "line-opacity": 0.92,
          },
        });
      }

      if (showPorts) {
        const dotColor = variant === "dark" ? "#FAFAFA" : "#1D3557";
        const dotRing =
          variant === "dark"
            ? "rgba(250,250,250,0.18)"
            : "rgba(29,53,87,0.14)";
        const labelColor = variant === "dark" ? "#FAFAFA" : "#0A0A0A";
        const labelBg =
          variant === "dark"
            ? "rgba(10,10,10,0.78)"
            : "rgba(250,250,250,0.92)";

        for (const p of [shipment.origin, shipment.destination]) {
          const el = document.createElement("div");
          el.style.cssText =
            "display:flex;align-items:center;gap:6px;pointer-events:none;";
          el.innerHTML = `
            <span style="width:8px;height:8px;border-radius:999px;background:${dotColor};box-shadow:0 0 0 4px ${dotRing};"></span>
            <span style="font-family:var(--font-mono,ui-monospace,monospace);font-size:9px;font-weight:500;letter-spacing:0.12em;color:${labelColor};background:${labelBg};padding:2px 6px;border-radius:999px;backdrop-filter:blur(8px);white-space:nowrap;">${p.city.toUpperCase()}</span>
          `;
          new maplibregl.Marker({ element: el, anchor: "left" })
            .setLngLat([p.lng, p.lat])
            .addTo(map);
        }
      }

      setLoaded(true);
    });

    map.on("error", (e) => {
      // Sparse-tile 404s are normal at the edges; ignore them.
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      if ((e as any)?.error?.status === 404) return;
      console.warn(`[LandingMap:${variant}] error`, e);
    });

    return () => {
      cancelled = true;
      try {
        observerRef.current?.disconnect();
      } catch {}
      observerRef.current = null;
      try {
        mapRef.current?.remove();
      } catch {}
      mapRef.current = null;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const darkFilter =
    variant === "dark" ? "[filter:invert(0.93)_hue-rotate(180deg)]" : "";

  return (
    <div
      className={clsx(
        "relative h-full w-full overflow-hidden",
        variant === "dark" ? "bg-bg-dark" : "bg-bg",
        className,
      )}
    >
      {/* Always-visible base: stylized SVG. If maplibre fails or is slow,
          the user still sees a map. */}
      <div className={clsx("absolute inset-0", darkFilter)}>
        <StylizedMap
          hour={showDeviation ? 24 : 6}
          showDeviation={showDeviation}
        />
      </div>

      {/* Real OSM basemap. Fades in over the SVG when ready. */}
      <div
        ref={containerRef}
        className={clsx(
          "absolute inset-0 transition-opacity duration-700 ease-out",
          loaded ? "opacity-100" : "opacity-0",
          darkFilter,
        )}
      />
    </div>
  );
}

export { ARCHIPELAGO_BOUNDS, VOYAGE_BOUNDS };
