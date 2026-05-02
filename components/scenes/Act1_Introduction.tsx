"use client";

import { motion, AnimatePresence } from "framer-motion";
import { Label } from "../primitives/Label";
import { ActorCard } from "../primitives/ActorCard";
import { actors, shipment } from "@/lib/mockData";
import { formatCurrency } from "@/lib/formatters";

export function Act1_Introduction({ elapsed }: { elapsed: number }) {
  const t = elapsed / 1000;

  // Stage 1: 0–8s (black + opening line)
  // Stage 2: 8–22s (white, actors + shipment metadata)
  // Stage 3: 22–25s (closing statement)

  const inStage1 = t < 8;
  const inStage3 = t >= 22;

  const metaLines = [
    `Cargo: ${shipment.cargoDescription}`,
    `Container: ${shipment.containerId}`,
    `Value: ${formatCurrency(shipment.declaredValue, shipment.currency)}`,
    `Route: ${shipment.origin.name} → ${shipment.destination.name}`,
    `Voyage: ${shipment.voyageHours} hours`,
  ];

  return (
    <div className="relative h-full w-full overflow-hidden">
      {/* Stage 1: dark intro */}
      <AnimatePresence>
        {inStage1 && (
          <motion.div
            key="stage1"
            initial={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.6, ease: [0.7, 0, 0.84, 0] }}
            className="absolute inset-0 flex flex-col items-center justify-center bg-bg-dark text-fg-inverse"
          >
            <motion.div
              initial={{ scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ duration: 1.6, ease: [0.16, 1, 0.3, 1] }}
              style={{ transformOrigin: "center" }}
              className="mb-12 h-px w-[240px] bg-fg-inverse/40"
            />
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: t > 3 ? 1 : 0 }}
              transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
              className="mb-8"
            >
              <Label tone="muted" className="text-fg-inverse/60">
                Indonesia, 2026
              </Label>
            </motion.div>
            <motion.h1
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: t > 4 ? 1 : 0, y: t > 4 ? 0 : 6 }}
              transition={{ duration: 1.4, ease: [0.16, 1, 0.3, 1] }}
              className="tracking-display font-bold leading-[1] text-[clamp(48px,7vw,96px)] text-center"
            >
              A container ship leaves port.
            </motion.h1>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Stage 2 + 3: white background, actors and metadata */}
      <AnimatePresence>
        {!inStage1 && (
          <motion.div
            key="stage2"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="absolute inset-0 flex flex-col items-center justify-center gap-12 bg-bg px-20 py-16"
          >
            <div className="grid w-full max-w-[1200px] grid-cols-3 gap-6">
              <ActorCard actor={actors.shipper} delay={0.0} />
              <ActorCard actor={actors.carrier} delay={0.2} />
              <ActorCard actor={actors.consignee} delay={0.4} />
            </div>

            <div className="flex w-full max-w-[760px] flex-col gap-2">
              <Label className="mb-2">Shipment</Label>
              <div className="flex flex-col gap-2 border-t border-border pt-4">
                {metaLines.map((line, i) => {
                  const showAt = 14 + i * 1.0;
                  return (
                    <motion.div
                      key={line}
                      initial={{ opacity: 0, y: 4 }}
                      animate={{
                        opacity: t > showAt ? 1 : 0,
                        y: t > showAt ? 0 : 4,
                      }}
                      transition={{
                        duration: 0.6,
                        ease: [0.16, 1, 0.3, 1],
                      }}
                      className="text-[18px] font-light text-fg"
                    >
                      {line}
                    </motion.div>
                  );
                })}
              </div>
            </div>

            {inStage3 && (
              <motion.div
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
                className="absolute bottom-24 text-center"
              >
                <p className="text-[20px] font-light tracking-subhead text-fg">
                  One container.{" "}
                  <span className="font-medium">One promise.</span>{" "}
                  <span className="font-bold">One verifiable truth.</span>
                </p>
              </motion.div>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
