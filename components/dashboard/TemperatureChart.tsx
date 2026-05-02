"use client";

import { motion } from "framer-motion";
import clsx from "clsx";
import { temperatureSeries } from "@/lib/sensorCurves";
import { Label } from "../primitives/Label";

export function TemperatureChart({
  fromHour,
  toHour,
  className,
  height = 160,
}: {
  fromHour: number;
  toHour: number;
  className?: string;
  height?: number;
}) {
  const series = temperatureSeries(fromHour, toHour, 5);
  const W = 360;
  const H = height;
  const padX = 28;
  const padY = 16;

  const minT = 2;
  const maxT = 12;
  const xs = (i: number) =>
    padX +
    ((W - padX * 2) * i) / Math.max(1, series.length - 1);
  const ys = (v: number) =>
    H - padY - ((v - minT) / (maxT - minT)) * (H - padY * 2);

  const dPath = series
    .map((p, i) => `${i === 0 ? "M" : "L"} ${xs(i).toFixed(1)} ${ys(p.value).toFixed(1)}`)
    .join(" ");

  // Threshold y for 8°C
  const threshY = ys(8);

  // Shaded area where line is above threshold
  const breachAreas: { x1: number; x2: number }[] = [];
  let openIdx: number | null = null;
  series.forEach((p, i) => {
    if (p.value > 8 && openIdx === null) openIdx = i;
    if ((p.value <= 8 || i === series.length - 1) && openIdx !== null) {
      const endI = p.value > 8 ? i : i - 1;
      if (endI >= openIdx) {
        breachAreas.push({ x1: xs(openIdx), x2: xs(endI) });
      }
      openIdx = null;
    }
  });

  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
      className={clsx(
        "flex flex-col gap-2 rounded-[12px] border border-border bg-white p-4 elevation",
        className,
      )}
    >
      <div className="flex items-center justify-between">
        <Label>Temperature · last 60 minutes</Label>
        <span className="text-[10px] tracking-label uppercase font-medium text-danger">
          Threshold 8°C
        </span>
      </div>
      <svg viewBox={`0 0 ${W} ${H}`} className="w-full h-auto">
        {/* Threshold line */}
        <line
          x1={padX}
          x2={W - padX}
          y1={threshY}
          y2={threshY}
          stroke="#FF3B30"
          strokeWidth="1"
          strokeDasharray="4 4"
          opacity="0.6"
        />
        {/* Breach shading */}
        {breachAreas.map((b, idx) => (
          <rect
            key={idx}
            x={b.x1}
            y={padY}
            width={Math.max(2, b.x2 - b.x1)}
            height={threshY - padY}
            fill="#FF3B30"
            opacity="0.08"
          />
        ))}
        {/* Y axis ticks */}
        {[2, 5, 8, 11].map((v) => (
          <g key={v}>
            <text
              x={padX - 6}
              y={ys(v) + 3}
              fontSize="9"
              textAnchor="end"
              fill="#9CA3AF"
              className="tabular"
            >
              {v}
            </text>
            <line
              x1={padX}
              x2={W - padX}
              y1={ys(v)}
              y2={ys(v)}
              stroke="#E5E7EB"
              strokeWidth="0.5"
            />
          </g>
        ))}
        {/* Line */}
        <motion.path
          d={dPath}
          fill="none"
          stroke="#0A0A0A"
          strokeWidth="1.5"
          strokeLinejoin="round"
          strokeLinecap="round"
          initial={{ pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ duration: 1.4, ease: [0.16, 1, 0.3, 1] }}
        />
      </svg>
    </motion.div>
  );
}
