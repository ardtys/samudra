import type { Act } from "@/types/story";

export const acts: Act[] = [
  { id: "introduction", title: "Introduction", duration: 25000 },
  { id: "departure", title: "Departure", duration: 35000 },
  { id: "gps-anomaly", title: "Route Divergence", duration: 40000 },
  { id: "temperature", title: "Cold Chain Breach", duration: 45000 },
  { id: "seal", title: "Tamper Confirmed", duration: 40000 },
  { id: "response", title: "Automated Response", duration: 50000 },
  { id: "impact", title: "Impact", duration: 45000 },
];

export const totalDuration = acts.reduce((sum, a) => sum + a.duration, 0);

export function getActStartTime(index: number): number {
  let t = 0;
  for (let i = 0; i < index; i++) t += acts[i].duration;
  return t;
}
