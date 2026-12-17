"use client";

import { useRef } from "react";
import { gsap, useGSAP } from "../gsap.js";

export default function WordReveal({ text, className = "" }) {
  const ref = useRef(null);
  const words = text.split(/\s+/).filter(Boolean);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const nodes = ref.current.querySelectorAll(".word-reveal-word");
        gsap.fromTo(
          nodes,
          { filter: "blur(4px)" },
          {
            filter: "blur(0px)",
            ease: "none",
            stagger: 0.08,
            scrollTrigger: {
              trigger: ref.current,
              start: "top 78%",
              end: "bottom 58%",
              scrub: true
            }
          }
        );
      });
      return () => mm.revert();
    },
    { scope: ref }
  );

  return (
    <p ref={ref} className={`word-reveal ${className}`.trim()}>
      {words.map((word, index) => (
        <span key={`${word}-${index}`}>
          <span className="word-reveal-word">{word}</span>
          {index < words.length - 1 ? " " : ""}
        </span>
      ))}
    </p>
  );
}
