"use client";

import { useEffect, useRef } from "react";
import {
  useInView,
  useMotionValue,
  useReducedMotion,
  useSpring
} from "motion/react";

import { cn } from "@/lib/utils";

function formatValue(value, decimalPlaces, prefix, suffix) {
  const number = Intl.NumberFormat("en-US", {
    minimumFractionDigits: decimalPlaces,
    maximumFractionDigits: decimalPlaces
  }).format(Number(value.toFixed(decimalPlaces)));

  return `${prefix}${number}${suffix}`;
}

export function NumberTicker({
  value,
  direction = "up",
  delay = 0,
  className,
  decimalPlaces = 0,
  prefix = "",
  suffix = "",
  stiffness = 100,
  damping = 60,
  ...props
}) {
  const ref = useRef(null);
  const reduceMotion = useReducedMotion();
  const motionValue = useMotionValue(direction === "down" ? value : 0);
  const springValue = useSpring(motionValue, { damping, stiffness });
  const isInView = useInView(ref, { once: true, margin: "0px" });

  useEffect(() => {
    if (reduceMotion) {
      if (ref.current) {
        ref.current.textContent = formatValue(value, decimalPlaces, prefix, suffix);
      }
      return;
    }

    if (!isInView) return;

    const timer = window.setTimeout(() => {
      motionValue.set(direction === "down" ? 0 : value);
    }, delay * 1000);

    return () => window.clearTimeout(timer);
  }, [
    motionValue,
    isInView,
    delay,
    value,
    direction,
    reduceMotion,
    decimalPlaces,
    prefix,
    suffix
  ]);

  useEffect(() => {
    if (reduceMotion) return;

    return springValue.on("change", (latest) => {
      if (ref.current) {
        ref.current.textContent = formatValue(latest, decimalPlaces, prefix, suffix);
      }
    });
  }, [springValue, decimalPlaces, prefix, suffix, reduceMotion]);

  return (
    <span
      ref={ref}
      className={cn("inline-block tabular-nums", className)}
      {...props}
    >
      {formatValue(0, decimalPlaces, prefix, suffix)}
    </span>
  );
}
