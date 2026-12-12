"use client";

import * as React from "react";
import { m } from "framer-motion";

interface MotionRevealProps {
  children: React.ReactNode;
  className?: string;
  delay?: number;
}

/**
 * Lightweight GPU-only scroll entrance animation for below-the-fold sections.
 */
export function MotionReveal({
  children,
  className,
  delay = 0,
}: MotionRevealProps): React.JSX.Element {
  return (
    <m.div
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{ duration: 0.38, delay, ease: [0.22, 1, 0.36, 1] }}
      className={className}
    >
      {children}
    </m.div>
  );
}

interface MotionHoverCardProps {
  children: React.ReactNode;
  className?: string;
}

/**
 * Smooth hardware-accelerated card lift for grids & interactive cards.
 */
export function MotionHoverCard({
  children,
  className,
}: MotionHoverCardProps): React.JSX.Element {
  return (
    <m.div
      whileHover={{ y: -4 }}
      whileTap={{ scale: 0.99 }}
      transition={{ type: "spring", stiffness: 380, damping: 28 }}
      className={className}
    >
      {children}
    </m.div>
  );
}

interface MotionBrandCardProps {
  children: React.ReactNode;
  className?: string;
  index?: number;
}

/**
 * 3D perspective card container for popular motorcycle brand plaques.
 */
export function MotionBrandCard({
  children,
  className,
  index = 0,
}: MotionBrandCardProps): React.JSX.Element {
  return (
    <m.div
      initial={{ opacity: 0, y: 14, scale: 0.97 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{
        duration: 0.32,
        delay: Math.min(index * 0.04, 0.24),
        ease: [0.22, 1, 0.36, 1],
      }}
      whileHover={{ y: -6, scale: 1.02 }}
      whileTap={{ scale: 0.98 }}
      className={className}
    >
      {children}
    </m.div>
  );
}
