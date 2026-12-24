"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { agency } from "@/data/site";

export function Preloader() {
  const [show, setShow] = useState(false);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced || sessionStorage.getItem("oblique-loaded")) return;

    setShow(true);
    document.body.style.overflow = "hidden";

    const duration = 950;
    const start = performance.now();
    let raf = 0;
    function tick(now: number) {
      const t = Math.min(1, (now - start) / duration);
      setProgress(Math.round((1 - Math.pow(1 - t, 3)) * 100));
      if (t < 1) {
        raf = requestAnimationFrame(tick);
      } else {
        sessionStorage.setItem("oblique-loaded", "1");
        setTimeout(() => {
          document.body.style.overflow = "";
          setShow(false);
        }, 180);
      }
    }
    raf = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(raf);
      document.body.style.overflow = "";
    };
  }, []);

  return (
    <AnimatePresence>
      {show && (
        <motion.div
          className="fixed inset-0 z-[150] flex flex-col justify-between bg-ink px-6 py-8 text-paper md:px-12"
          initial={{ y: 0 }}
          exit={{ y: "-100%" }}
          transition={{ duration: 0.85, ease: [0.76, 0, 0.24, 1] }}
          aria-hidden="true"
        >
          <div className="label-mono flex justify-between text-paper/50">
            <span>
              {agency.name}
              {agency.suffix}
            </span>
            <span>Loading studio</span>
          </div>

          <div className="flex items-end justify-between gap-6">
            <span className="display-tight text-[clamp(5rem,18vw,15rem)] leading-none">
              {String(progress).padStart(2, "0")}
              <span className="text-accent">%</span>
            </span>
            <span className="label-mono hidden pb-4 text-paper/50 sm:block">
              Brand &amp; Digital Design
            </span>
          </div>

          <div className="h-px w-full bg-paper/20">
            <motion.div
              className="h-full bg-accent"
              style={{ width: `${progress}%` }}
              transition={{ ease: "linear" }}
            />
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
