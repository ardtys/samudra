"use client";

import { motion } from "framer-motion";
import clsx from "clsx";
import { plannedRoute, deviationRoute, shipment } from "@/lib/mockData";
import { positionAtHour } from "@/lib/sensorCurves";

// Geographic bounding box of the demo viewport.
const BBOX = {
  minLng: 110.5,
  maxLng: 121.0,
  minLat: -8.8,
  maxLat: -3.3,
};

// SVG viewBox dims.
const W = 1000;
const H = 520;

function project(lng: number, lat: number): [number, number] {
  const x =
    ((lng - BBOX.minLng) / (BBOX.maxLng - BBOX.minLng)) * W;
  const y =
    H - ((lat - BBOX.minLat) / (BBOX.maxLat - BBOX.minLat)) * H;
  return [x, y];
}

function pathFromPoints(points: [number, number][]): string {
  const projected = points.map(([lng, lat]) => project(lng, lat));
  return projected
    .map((p, i) => `${i === 0 ? "M" : "L"} ${p[0].toFixed(1)} ${p[1].toFixed(1)}`)
    .join(" ");
}

// Highly stylized minimal land outlines. Hand-tuned shapes evoke Java + Bali +
// Sulawesi without geographic precision. Clean abstract forms only.
const JAVA_PATH =
  "M 80 320 Q 180 295 260 305 Q 340 312 410 318 Q 460 322 510 332 Q 545 340 575 358 Q 595 370 600 382 L 595 395 Q 555 395 510 392 Q 440 388 360 380 Q 280 372 200 360 Q 130 350 80 340 Z";

const MADURA_PATH =
  "M 320 290 Q 360 282 405 286 Q 415 290 412 298 Q 380 300 340 298 Q 320 296 320 290 Z";

const BALI_PATH =
  "M 535 358 Q 555 348 580 352 Q 595 358 590 370 Q 565 372 540 368 Q 530 365 535 358 Z";

const LOMBOK_SUMBAWA_PATH =
  "M 605 358 Q 660 350 720 358 Q 760 365 760 378 Q 720 380 670 376 Q 620 372 605 365 Z";

const SULAWESI_PATH =
  "M 800 110 Q 830 105 855 130 Q 870 160 858 195 Q 850 230 832 250 Q 855 248 870 270 Q 875 295 860 320 Q 845 340 815 348 Q 790 350 778 332 Q 770 305 778 280 Q 785 255 800 245 Q 790 240 783 222 Q 775 200 778 175 Q 783 145 800 130 Q 798 118 800 110 Z";

export function StylizedMap({
  hour,
  showDeviation,
  className,
}: {
  hour: number;
  showDeviation: boolean;
  className?: string;
}) {
  const [origLng, origLat] = [shipment.origin.lng, shipment.origin.lat];
  const [dstLng, dstLat] = [
    shipment.destination.lng,
    shipment.destination.lat,
  ];
  const [originX, originY] = project(origLng, origLat);
  const [destX, destY] = project(dstLng, dstLat);

  const pos = positionAtHour(hour);
  const [shipX, shipY] = project(pos.position[0], pos.position[1]);

  const plannedD = pathFromPoints(plannedRoute);
  const deviationD = pathFromPoints(deviationRoute);

  return (
    <div
      className={clsx(
        "relative h-full w-full overflow-hidden bg-bg",
        className,
      )}
    >
      <svg
        viewBox={`0 0 ${W} ${H}`}
        preserveAspectRatio="xMidYMid slice"
        className="absolute inset-0 h-full w-full"
        aria-hidden
      >
        {/* Ocean dot grid */}
        <defs>
          <pattern
            id="oceanDots"
            x="0"
            y="0"
            width="22"
            height="22"
            patternUnits="userSpaceOnUse"
          >
            <circle cx="2" cy="2" r="0.7" fill="#A8DADC" opacity="0.55" />
          </pattern>
          <linearGradient id="vignette" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#FAFAFA" stopOpacity="0" />
            <stop offset="100%" stopColor="#FAFAFA" stopOpacity="0.5" />
          </linearGradient>
        </defs>
        <rect width={W} height={H} fill="#FAFAFA" />
        <rect width={W} height={H} fill="url(#oceanDots)" />

        {/* Land masses */}
        <g
          fill="#FAFAFA"
          stroke="#E5E7EB"
          strokeWidth="1"
          strokeLinejoin="round"
        >
          <path d={JAVA_PATH} />
          <path d={MADURA_PATH} />
          <path d={BALI_PATH} />
          <path d={LOMBOK_SUMBAWA_PATH} />
          <path d={SULAWESI_PATH} />
        </g>

        {/* Planned route, dashed */}
        <motion.path
          d={plannedD}
          fill="none"
          stroke="#1D3557"
          strokeWidth="1.5"
          strokeDasharray="6 6"
          opacity={0.4}
          initial={{ pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ duration: 1.4, ease: [0.16, 1, 0.3, 1] }}
        />

        {/* Actual deviation path */}
        {showDeviation && (
          <motion.path
            d={deviationD}
            fill="none"
            stroke="#FF9500"
            strokeWidth="2"
            strokeLinecap="round"
            initial={{ pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ duration: 1.6, ease: [0.16, 1, 0.3, 1] }}
          />
        )}

        {/* Origin */}
        <g>
          <circle cx={originX} cy={originY} r={6} fill="#1D3557" />
          <circle
            cx={originX}
            cy={originY}
            r={11}
            fill="none"
            stroke="#1D3557"
            strokeWidth="1"
            opacity="0.3"
          />
          <text
            x={originX - 8}
            y={originY + 22}
            fontSize="10"
            fill="#0A0A0A"
            fontWeight="500"
            letterSpacing="0.08em"
            textAnchor="end"
          >
            SURABAYA
          </text>
        </g>

        {/* Destination */}
        <g>
          <circle cx={destX} cy={destY} r={6} fill="#1D3557" />
          <circle
            cx={destX}
            cy={destY}
            r={11}
            fill="none"
            stroke="#1D3557"
            strokeWidth="1"
            opacity="0.3"
          />
          <text
            x={destX + 12}
            y={destY + 4}
            fontSize="10"
            fill="#0A0A0A"
            fontWeight="500"
            letterSpacing="0.08em"
          >
            MAKASSAR
          </text>
        </g>

        {/* Container marker */}
        <motion.g
          animate={{ x: shipX, y: shipY }}
          transition={{ duration: 0.4, ease: "linear" }}
        >
          <circle
            r={14}
            fill={pos.onRoute ? "#34C759" : "#FF9500"}
            opacity={0.18}
          />
          <circle
            r={9}
            fill={pos.onRoute ? "#34C759" : "#FF9500"}
            opacity={0.32}
          />
          <circle
            r={5}
            fill={pos.onRoute ? "#34C759" : "#FF9500"}
            stroke="white"
            strokeWidth="1.5"
          />
        </motion.g>

        {/* Bottom soft vignette */}
        <rect width={W} height={H} fill="url(#vignette)" />
      </svg>
    </div>
  );
}
