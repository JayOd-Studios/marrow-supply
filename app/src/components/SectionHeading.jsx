"use client";

import { useRef } from "react";
import { gsap, useGSAP } from "../gsap.js";

export default function SectionHeading({
  id,
  children,
  className = "",
  as: Tag = "h2"
}) {
  const ref = useRef(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.fromTo(
          ref.current,
          { opacity: 0, filter: "blur(8px)", y: 12 },
          {
            opacity: 1,
            filter: "blur(0px)",
            y: 0,
            duration: 0.9,
            ease: "power2.out",
            scrollTrigger: {
              trigger: ref.current,
              start: "top 84%",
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
    <Tag ref={ref} id={id} className={`section-title ${className}`.trim()}>
      {children}
    </Tag>
  );
}
