"use client";

import { motion } from "framer-motion";
import { useEffect, useState } from "react";
import { type ReactNode } from "react";

/** Reads the user's motion preference directly, so the static fallback never
    depends on an animation library's cached value. */
export function usePrefersReducedMotion() {
  const [reduce, setReduce] = useState(false);
  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setReduce(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);
  return reduce;
}

export const EASE = [0.22, 1, 0.36, 1] as const;
export const SMOOTH = [0.44, 0, 0.56, 1] as const;

/** Spring used by the original for card + screen reveals (slight overshoot, ~0.8s). */
export const REVEAL_SPRING = {
  type: "spring" as const,
  stiffness: 55,
  damping: 12,
  mass: 1,
};

type RevealProps = {
  children: ReactNode;
  className?: string;
  delay?: number;
  y?: number;
  duration?: number;
  once?: boolean;
  amount?: number;
};

/** Fade + rise on scroll, matching the site's 16px text reveals. */
export function Reveal({
  children,
  className,
  delay = 0,
  y = 16,
  duration = 0.55,
  once = true,
  amount = 0.15,
}: RevealProps) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once, amount }}
      transition={{ duration, ease: EASE, delay }}
    >
      {children}
    </motion.div>
  );
}

type SpringRevealProps = {
  children: ReactNode;
  className?: string;
  delay?: number;
  x?: number;
  y?: number;
  scale?: number;
  once?: boolean;
  amount?: number;
};

/** The card/screen reveal: scale + offset converging with a light spring overshoot. */
export function SpringReveal({
  children,
  className,
  delay = 0,
  x = 0,
  y = 0,
  scale = 1,
  once = true,
  amount = 0.2,
}: SpringRevealProps) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, x, y, scale }}
      whileInView={{ opacity: 1, x: 0, y: 0, scale: 1 }}
      viewport={{ once, amount }}
      transition={{ ...REVEAL_SPRING, delay }}
    >
      {children}
    </motion.div>
  );
}

/** No-overshoot spring for the illustration tiles. */
export const TILE_SPRING = { type: "spring" as const, stiffness: 90, damping: 20, mass: 0.9 };

/** Staggered scroll reveal for the illustration tiles. */
export function TileReveal({
  children,
  className,
  delay = 0,
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
}) {
  const reduce = usePrefersReducedMotion();
  if (reduce) return <div className={className}>{children}</div>;
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: 22, scale: 0.985 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true, amount: 0.25 }}
      transition={{ ...TILE_SPRING, delay }}
    >
      {children}
    </motion.div>
  );
}

/** Hover lift with a deepening shadow, same easing family as the page. */
export function TileFrame({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  const reduce = usePrefersReducedMotion();
  return (
    <motion.div
      className={`relative overflow-hidden rounded-[40px] shadow-[0_10px_28px_-18px_rgba(8,37,27,0.18)] transition-shadow duration-[320ms] ease-[cubic-bezier(0.44,0,0.56,1)] hover:shadow-[0_28px_64px_-28px_rgba(8,37,27,0.3)] ${className}`}
      whileHover={reduce ? undefined : { y: -6, scale: 1.012, rotate: -0.6 }}
      transition={{ duration: 0.32, ease: SMOOTH }}
    >
      {children}
    </motion.div>
  );
}
