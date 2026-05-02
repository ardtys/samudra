"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

export function KeyboardHints() {
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const t = window.setTimeout(() => setVisible(false), 5000);
    const onKey = () => {
      setVisible(true);
      window.clearTimeout(t);
      window.setTimeout(() => setVisible(false), 5000);
    };
    window.addEventListener("keydown", onKey);
    return () => {
      window.clearTimeout(t);
      window.removeEventListener("keydown", onKey);
    };
  }, []);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.4 }}
          className="fixed bottom-6 right-8 z-40 select-none text-[11px] tracking-label uppercase font-medium text-muted-light"
        >
          <span className="mr-3">Space play/pause</span>
          <span className="mr-3">← → seek</span>
          <span>R restart</span>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
