import type { ActId } from "@/types/story";

// Maps an act + elapsed-in-act time to the voyage hour shown on the map.
// Centralized so MapBackdrop and individual scenes stay in sync.
export function voyageStateFor(
  actId: ActId | undefined,
  elapsedMs: number,
): { hour: number; showDeviation: boolean; visible: boolean } {
  const t = elapsedMs / 1000;
  switch (actId) {
    case "departure":
      // 0 → 12 over 32s
      return {
        hour: Math.min(12, (t / 32) * 12),
        showDeviation: false,
        visible: true,
      };
    case "gps-anomaly":
      // 12 → 22 over 36s; deviation begins to draw after 6s
      return {
        hour: 12 + Math.min(10, (t / 36) * 10),
        showDeviation: t > 6,
        visible: true,
      };
    case "temperature":
      // 22 → 27 over 40s
      return {
        hour: 22 + Math.min(5, (t / 40) * 5),
        showDeviation: true,
        visible: true,
      };
    case "seal":
      // 27 → 29 over 36s
      return {
        hour: 27 + Math.min(2, (t / 36) * 2),
        showDeviation: true,
        visible: true,
      };
    default:
      return { hour: 0, showDeviation: false, visible: false };
  }
}
