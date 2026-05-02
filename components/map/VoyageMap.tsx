"use client";

import { useEffect, useRef, useState } from "react";
import clsx from "clsx";
import maplibregl from "maplibre-gl";
import { StylizedMap } from "./StylizedMap";
import { plannedRoute, deviationRoute, shipment } from "@/lib/mockData";
import { positionAtHour } from "@/lib/sensorCurves";

const STYLE_URL = "https://tiles.openfreemap.org/styles/positron";

const VOYAGE_BOUNDS: [[number, number], [number, number]] = [
  [110.5, -8.6],
  [120.6, -3.6],
];

type Inst = {
  map: maplibregl.Map;
  marker: maplibregl.Marker;
  ro: ResizeObserver | null;
};

export function VoyageMap({
  hour,
  showDeviation,
  className,
}: {
  hour: number;
  showDeviation: boolean;
  className?: string;
}) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const instanceRef = useRef<Inst | null>(null);
  const [loaded, setLoaded] = useState(false);

  // Mount once. Hour/deviation flow through the second effect.
  useEffect(() => {
    const containerEl = containerRef.current;
    if (!containerEl) return;
    let cancelled = false;

    let map: maplibregl.Map;
    try {
      map = new maplibregl.Map({
        container: containerEl,
        style: STYLE_URL,
        center: [115.6, -6.2],
        zoom: 5.4,
        interactive: false,
        attributionControl: false,
        fadeDuration: 200,
        renderWorldCopies: false,
      });
      console.log(
        `[VoyageMap] mounted · container ${containerEl.clientWidth}×${containerEl.clientHeight}`,
      );
    } catch (err) {
      console.error("[VoyageMap] maplibre constructor failed", err);
      return;
    }

    let ro: ResizeObserver | null = null;
    if (typeof ResizeObserver !== "undefined") {
      ro = new ResizeObserver(() => {
        try {
          map.resize();
        } catch {}
      });
      ro.observe(containerEl);
    }

    map.on("load", () => {
      if (cancelled) return;
      console.log(
        `[VoyageMap] loaded · container ${containerEl.clientWidth}×${containerEl.clientHeight}`,
      );

      requestAnimationFrame(() => {
        try {
          map.resize();
          map.fitBounds(VOYAGE_BOUNDS, { padding: 48, animate: false });
        } catch {}
      });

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

      // Planned route: dashed navy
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
          "line-color": "#1D3557",
          "line-width": 1.6,
          "line-opacity": 0.45,
          "line-dasharray": [3, 3],
        },
      });

      // Deviation route. Empty until showDeviation flips on.
      map.addSource("deviation", {
        type: "geojson",
        data: { type: "FeatureCollection", features: [] },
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

      // Port pins
      addPortMarker(map, shipment.origin.lng, shipment.origin.lat, "SURABAYA");
      addPortMarker(
        map,
        shipment.destination.lng,
        shipment.destination.lat,
        "MAKASSAR",
      );

      // Container marker
      const markerEl = document.createElement("div");
      markerEl.style.cssText =
        "position:relative;width:18px;height:18px;display:flex;align-items:center;justify-content:center;";
      markerEl.innerHTML = `
        <span style="position:absolute;inset:-8px;border-radius:999px;background:rgba(52,199,89,0.18);transition:background-color 320ms ease;"></span>
        <span class="ct-marker-dot" style="position:relative;width:12px;height:12px;border-radius:999px;background:#34C759;border:2px solid #FFFFFF;box-shadow:0 1px 4px rgba(0,0,0,0.18);transition:background-color 320ms ease;"></span>
      `;
      const marker = new maplibregl.Marker({ element: markerEl })
        .setLngLat(positionAtHour(hour).position)
        .addTo(map);

      instanceRef.current = { map, marker, ro };
      setLoaded(true);
    });

    map.on("error", (e) => {
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      if ((e as any)?.error?.status === 404) return;
      console.warn("[VoyageMap] error", e);
    });

    return () => {
      cancelled = true;
      try {
        ro?.disconnect();
      } catch {}
      try {
        instanceRef.current?.map.remove();
      } catch {}
      instanceRef.current = null;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Push hour/deviation updates into the live map.
  useEffect(() => {
    const inst = instanceRef.current;
    if (!inst || !loaded) return;
    const { map, marker } = inst;

    const pos = positionAtHour(hour);
    marker.setLngLat(pos.position);

    const el = marker.getElement();
    const dot = el.querySelector(".ct-marker-dot") as HTMLElement | null;
    const ring = el.firstElementChild as HTMLElement | null;
    const color = pos.onRoute ? "#34C759" : "#FF9500";
    const ringBg = pos.onRoute
      ? "rgba(52,199,89,0.18)"
      : "rgba(255,149,0,0.22)";
    if (dot) dot.style.background = color;
    if (ring) ring.style.background = ringBg;

    try {
      const src = map.getSource("deviation");
      if (src && "setData" in src) {
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        (src as any).setData({
          type: "Feature",
          properties: {},
          geometry: {
            type: "LineString",
            coordinates: showDeviation ? deviationRoute : [],
          },
        });
      }
    } catch {}
  }, [hour, showDeviation, loaded]);

  return (
    <div className={clsx("relative h-full w-full overflow-hidden bg-bg", className)}>
      {/* Always-visible base: stylized SVG. */}
      <div className="absolute inset-0">
        <StylizedMap hour={hour} showDeviation={showDeviation} />
      </div>

      {/* Real OSM basemap on top. Fades in once tiles are ready. */}
      <div
        ref={containerRef}
        className={clsx(
          "absolute inset-0 transition-opacity duration-700 ease-out",
          loaded ? "opacity-100" : "opacity-0",
        )}
      />
    </div>
  );
}

function addPortMarker(
  map: maplibregl.Map,
  lng: number,
  lat: number,
  label: string,
) {
  const el = document.createElement("div");
  el.style.cssText = "display:flex;align-items:center;gap:8px;pointer-events:none;";
  el.innerHTML = `
    <span style="width:10px;height:10px;border-radius:999px;background:#1D3557;box-shadow:0 0 0 4px rgba(29,53,87,0.14);"></span>
    <span style="font-family:var(--font-mono,ui-monospace,monospace);font-size:10px;font-weight:500;letter-spacing:0.12em;color:#0A0A0A;background:rgba(250,250,250,0.92);padding:3px 8px;border-radius:999px;backdrop-filter:blur(8px);white-space:nowrap;box-shadow:0 1px 3px rgba(0,0,0,0.08);">${label}</span>
  `;
  new maplibregl.Marker({ element: el, anchor: "left" })
    .setLngLat([lng, lat])
    .addTo(map);
}
