"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion, useMotionValue, useSpring } from "framer-motion";

type CursorVariant = "default" | "view" | "link";

export function CustomCursor() {
  const [enabled, setEnabled] = useState(false);
  const [visible, setVisible] = useState(false);
  const [variant, setVariant] = useState<CursorVariant>("default");
  const [label, setLabel] = useState("VIEW");

  const mouseX = useMotionValue(-100);
  const mouseY = useMotionValue(-100);
  const ringX = useSpring(mouseX, { stiffness: 220, damping: 26, mass: 0.45 });
  const ringY = useSpring(mouseY, { stiffness: 220, damping: 26, mass: 0.45 });
  const dotX = useSpring(mouseX, { stiffness: 900, damping: 40, mass: 0.15 });
  const dotY = useSpring(mouseY, { stiffness: 900, damping: 40, mass: 0.15 });

  useEffect(() => {
    const fine = window.matchMedia("(pointer: fine)").matches;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!fine || reduced) return;

    setEnabled(true);
    document.body.classList.add("custom-cursor");

    function onMove(e: MouseEvent) {
      mouseX.set(e.clientX);
      mouseY.set(e.clientY);
      setVisible(true);

      const target = e.target as HTMLElement | null;
      const cursorEl = target?.closest<HTMLElement>("[data-cursor]");
      const next = (cursorEl?.dataset.cursor as CursorVariant | undefined) ?? "default";
      setVariant(next);
      if (next === "view" && cursorEl?.dataset.cursorLabel) {
        setLabel(cursorEl.dataset.cursorLabel);
      }
    }

    function onLeave() {
      setVisible(false);
    }

    window.addEventListener("mousemove", onMove, { passive: true });
    document.addEventListener("mouseleave", onLeave);

    return () => {
      document.body.classList.remove("custom-cursor");
      window.removeEventListener("mousemove", onMove);
      document.removeEventListener("mouseleave", onLeave);
    };
  }, [mouseX, mouseY]);

  if (!enabled) return null;

  const expanded = variant === "view";
  const ringSize = expanded ? 92 : variant === "link" ? 52 : 38;

  return (
    <div className="pointer-events-none fixed inset-0 z-[120] hidden md:block" aria-hidden="true">
      <motion.div
        className={`fixed left-0 top-0 flex items-center justify-center rounded-full border ${
          expanded ? "" : "mix-blend-difference"
        }`}
        style={{ x: ringX, y: ringY, translateX: "-50%", translateY: "-50%" }}
        animate={{
          width: ringSize,
          height: ringSize,
          opacity: visible ? 1 : 0,
          backgroundColor: expanded ? "#ff4a1c" : "rgba(255,255,255,0)",
          borderColor: expanded ? "#ff4a1c" : "rgba(255,255,255,0.85)",
        }}
        transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
      >
        <AnimatePresence>
          {expanded && (
            <motion.span
              initial={{ opacity: 0, scale: 0.7 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.7 }}
              className="label-mono text-[10px] font-medium text-paper"
            >
              {label}
            </motion.span>
          )}
        </AnimatePresence>
      </motion.div>

      <motion.div
        className="fixed left-0 top-0 h-[6px] w-[6px] rounded-full bg-accent"
        style={{ x: dotX, y: dotY, translateX: "-50%", translateY: "-50%" }}
        animate={{ opacity: visible && !expanded ? 1 : 0, scale: variant === "link" ? 0 : 1 }}
        transition={{ duration: 0.2 }}
      />
    </div>
  );
}
