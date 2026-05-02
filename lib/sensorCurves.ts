import type { SensorState, SensorStatus } from "@/types/story";
import { plannedRoute, deviationRoute } from "@/lib/mockData";

// Deterministic pseudo-random for stable demo runs.
function hash01(seed: number): number {
  // Mulberry32-style: deterministic, stable across runs
  let t = (seed * 1664525 + 1013904223) >>> 0;
  t = (t ^ (t >>> 16)) >>> 0;
  t = Math.imul(t, 0x85ebca6b) >>> 0;
  t = (t ^ (t >>> 13)) >>> 0;
  t = Math.imul(t, 0xc2b2ae35) >>> 0;
  t = (t ^ (t >>> 16)) >>> 0;
  return (t >>> 0) / 4294967296;
}

function lerp(a: number, b: number, t: number) {
  return a + (b - a) * t;
}

function lerpPoint(
  a: [number, number],
  b: [number, number],
  t: number,
): [number, number] {
  return [lerp(a[0], b[0], t), lerp(a[1], b[1], t)];
}

function pointOnPath(
  path: [number, number][],
  progress: number,
): [number, number] {
  const p = Math.max(0, Math.min(1, progress));
  if (p === 0) return path[0];
  if (p === 1) return path[path.length - 1];
  const segments = path.length - 1;
  const scaled = p * segments;
  const idx = Math.min(Math.floor(scaled), segments - 1);
  const tLocal = scaled - idx;
  return lerpPoint(path[idx], path[idx + 1], tLocal);
}

export function positionAtHour(hour: number): {
  position: [number, number];
  onRoute: boolean;
  deviationNm: number;
} {
  const totalHours = 36;
  const progress = Math.max(0, Math.min(1, hour / totalHours));

  // Deviation begins at hour 18 (50% of voyage)
  if (progress < 0.5) {
    const point = pointOnPath(plannedRoute, progress * 2 * 0.5);
    // small noise for organic motion
    const noise = (hash01(Math.floor(hour * 100)) - 0.5) * 0.04;
    return {
      position: [point[0] + noise * 0.3, point[1] + noise * 0.2],
      onRoute: true,
      deviationNm: 0,
    };
  }

  const point = pointOnPath(deviationRoute, progress);
  const planned = pointOnPath(plannedRoute, progress);
  // Approx nautical miles between two close points (1 deg lat ~ 60 nm)
  const dlat = (point[1] - planned[1]) * 60;
  const dlng =
    (point[0] - planned[0]) * 60 * Math.cos((planned[1] * Math.PI) / 180);
  const deviationNm = Math.sqrt(dlat * dlat + dlng * dlng);
  return {
    position: point,
    onRoute: false,
    deviationNm,
  };
}

export function temperatureAtHour(hour: number): number {
  // Hours 0–24: oscillate 3.8–5.2 with noise sigma 0.15
  // Hours 24–25: ramp 5.2 → 8.0
  // Hours 25–28: rise to 11.5
  // Hours 28+: stay elevated then slight cooling effect
  if (hour < 24) {
    const base = 4.5 + Math.sin(hour * 0.6) * 0.7;
    const noise = (hash01(Math.floor(hour * 60)) - 0.5) * 0.3;
    return Math.round((base + noise) * 10) / 10;
  }
  if (hour < 25) {
    const t = hour - 24;
    return Math.round((lerp(5.2, 8.0, t) + 0.05) * 10) / 10;
  }
  if (hour < 28) {
    const t = (hour - 25) / 3;
    return Math.round(lerp(8.0, 11.5, t) * 10) / 10;
  }
  // After tamper, rises briefly then plateaus
  return Math.round((11.5 + Math.sin((hour - 28) * 0.4) * 0.3) * 10) / 10;
}

export function sealStateAtHour(hour: number): {
  intact: boolean;
  brokenAt: string | null;
} {
  if (hour < 28) return { intact: true, brokenAt: null };
  return { intact: false, brokenAt: "15:29:14 WIB" };
}

export function temperatureStatus(value: number): SensorStatus {
  if (value < 2 || value > 9.5) return "critical";
  if (value > 8) return "warning";
  return "normal";
}

export function gpsStatus(onRoute: boolean, deviationNm: number): SensorStatus {
  if (!onRoute && deviationNm > 5) return "critical";
  if (!onRoute) return "warning";
  return "normal";
}

export function cumulativeBreachMinutes(hour: number): number {
  // Build cumulative time above 8°C
  if (hour < 24) return 0;
  // Sample every 5 min from 24h forward
  let total = 0;
  for (let h = 24; h <= hour; h += 5 / 60) {
    if (temperatureAtHour(h) > 8) total += 5;
  }
  return total;
}

export function generateSensorReadings(hour: number): SensorState {
  const pos = positionAtHour(hour);
  const temp = temperatureAtHour(hour);
  const seal = sealStateAtHour(hour);
  return {
    hour,
    gps: {
      lng: pos.position[0],
      lat: pos.position[1],
      onRoute: pos.onRoute,
      deviationNm: pos.deviationNm,
      status: gpsStatus(pos.onRoute, pos.deviationNm),
    },
    temperature: {
      value: temp,
      status: temperatureStatus(temp),
      cumulativeBreachMin: cumulativeBreachMinutes(hour),
    },
    seal: {
      intact: seal.intact,
      status: seal.intact ? "normal" : "critical",
      brokenAt: seal.brokenAt,
    },
  };
}

export function temperatureSeries(
  fromHour: number,
  toHour: number,
  stepMinutes = 5,
) {
  const points: { t: number; value: number }[] = [];
  for (let h = fromHour; h <= toHour + 0.0001; h += stepMinutes / 60) {
    points.push({ t: h, value: temperatureAtHour(h) });
  }
  return points;
}
