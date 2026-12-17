"use client";

import { useRef } from "react";
import { gsap, useGSAP } from "../gsap.js";

export default function Kicker({ children, className = "" }) {
  const ref = useRef(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.fromTo(
          ref.current.querySelector(".kicker-line"),
          { scaleX: 0 },
          {
            scaleX: 1,
            duration: 0.9,
            ease: "power2.out",
            scrollTrigger: {
              trigger: ref.current,
              start: "top 86%",
              once: true
            }
          }
        );
      });
      return () => mm.revert();
    },
    { scope: ref }
  );

  return (
    <p ref={ref} className={`kicker ${className}`.trim()}>
      <span className="kicker-line" aria-hidden="true" />
      <span>{children}</span>
    </p>
  );
}
