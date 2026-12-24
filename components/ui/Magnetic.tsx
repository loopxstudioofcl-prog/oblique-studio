"use client";

import { useRef, type MouseEvent, type ReactNode } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";

type MagneticProps = {
  children: ReactNode;
  className?: string;
  strength?: number;
  as?: "div" | "button" | "a";
  href?: string;
  target?: string;
  rel?: string;
  type?: "button" | "submit";
  onClick?: () => void;
  ariaLabel?: string;
  disabled?: boolean;
  dataCursor?: string;
};

export function Magnetic({
  children,
  className = "",
  strength = 0.28,
  as = "div",
  href,
  target,
  rel,
  type,
  onClick,
  ariaLabel,
  disabled,
  dataCursor,
}: MagneticProps) {
  const ref = useRef<HTMLElement | null>(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const springX = useSpring(x, { stiffness: 260, damping: 20, mass: 0.4 });
  const springY = useSpring(y, { stiffness: 260, damping: 20, mass: 0.4 });

  function handleMove(e: MouseEvent<HTMLElement>) {
    if (disabled) return;
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    x.set((e.clientX - rect.left - rect.width / 2) * strength);
    y.set((e.clientY - rect.top - rect.height / 2) * strength);
  }

  function handleLeave() {
    x.set(0);
    y.set(0);
  }

  const shared = {
    ref: ref as never,
    style: { x: springX, y: springY },
    onMouseMove: handleMove,
    onMouseLeave: handleLeave,
    className,
    "aria-label": ariaLabel,
    "data-cursor": dataCursor,
  };

  if (as === "a") {
    return (
      <motion.a href={href} target={target} rel={rel} onClick={onClick} {...shared}>
        {children}
      </motion.a>
    );
  }
  if (as === "button") {
    return (
      <motion.button type={type ?? "button"} onClick={onClick} disabled={disabled} {...shared}>
        {children}
      </motion.button>
    );
  }
  return <motion.div {...shared}>{children}</motion.div>;
}
