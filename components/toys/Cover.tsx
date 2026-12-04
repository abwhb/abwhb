"use client";
import { useEffect, useState } from "react";
import { motion, AnimatePresence, useReducedMotion } from "motion/react";

/** Notebook cover that swings open on the first visit of a session (skipped with reduced motion). */
export function Cover({ name }: { name: string }) {
  const [open, setOpen] = useState<boolean | null>(null);
  const still = useReducedMotion();
  useEffect(() => {
    let seen = false;
    try { seen = sessionStorage.getItem("nb-opened") === "1"; } catch {}
    if (seen || still) { setOpen(true); return; }
    setOpen(false);
    const id = setTimeout(() => setOpen(true), 1700);
    return () => clearTimeout(id);
  }, [still]);
  useEffect(() => {
    if (open) try { sessionStorage.setItem("nb-opened", "1"); } catch {}
  }, [open]);
  return (
    <AnimatePresence>
      {open === false && (
        <motion.div className="cover-wrap" onClick={() => setOpen(true)} exit={{ opacity: 0, transition: { delay: 0.75, duration: 0.25 } }}>
          <motion.div
            className="cover"
            initial={{ rotateY: 0, scale: 0.9, y: 30 }} animate={{ scale: 1, y: 0 }}
            exit={{ rotateY: -105, transition: { duration: 0.95, ease: [0.6, 0, 0.3, 1] } }}
            transition={{ type: "spring", stiffness: 160, damping: 18 }}
          >
            <div className="cover-band" />
            <div className="cover-label">
              <span className="cover-small">property of</span>
              <span className="cover-name">{name}</span>
              <span className="cover-small">notes · ideas · things i built</span>
            </div>
            <span className="cover-hint">click to open</span>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
