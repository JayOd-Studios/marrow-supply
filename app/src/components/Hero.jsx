"use client";

import { useRef } from "react";
import Image from "next/image";
import TrueFocus from "@/components/TrueFocus";
import GradualBlur from "@/components/GradualBlur";
import Kicker from "./Kicker.jsx";
import { gsap, useGSAP } from "../gsap.js";
import { heroImage, trustPoints } from "../content.js";

export default function Hero() {
  const ref = useRef(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const tl = gsap.timeline({ defaults: { ease: "power3.out" } });
        tl.fromTo(
          ".hero-plate",
          { clipPath: "inset(0 0 100% 0)" },
          { clipPath: "inset(0 0 0% 0)", duration: 1.4 },
          0
        ).fromTo(
          ".hero-img",
          { scale: 1.08 },
          { scale: 1, duration: 1.8 },
          0
        );

        gsap.fromTo(
          ".hero-parallax",
          { yPercent: -3 },
          {
            yPercent: 3,
            ease: "none",
            scrollTrigger: {
              trigger: ".hero-art",
              start: "top top",
              end: "bottom top",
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
    <section ref={ref} className="hero" aria-labelledby="heroTitle">
      <div className="hero-copy">
        <Kicker className="hero-kicker">Small-batch goods · Somerset</Kicker>
        <TrueFocus
          as="h1"
          id="heroTitle"
          sentence="For the everyday table."
          stopOnLast
          focusStyle="none"
          blurAmount={0.9}
          unfocusedOpacity={0.78}
          animationDuration={0.7}
          pauseBetweenAnimations={0.35}
          className="hero-focus"
          wordClassName="hero-focus-word"
        />
        <p className="hero-lede">
          Trays, throws and glassware made in short runs by six workshops we
          can name. Nothing here is designed to be replaced next season.
        </p>
        <div className="hero-actions">
          <a className="ink-button" href="#shop">
            <span>Shop the collection</span>
          </a>
          <a className="text-link" href="#workshop">
            Inside the workshop <span aria-hidden="true">→</span>
          </a>
        </div>
        <ul className="trust-points" aria-label="Shop promises">
          {trustPoints.map((point) => (
            <li key={point}>{point}</li>
          ))}
        </ul>
      </div>

      <figure className="hero-art">
        <div className="hero-plate">
          <div className="hero-parallax">
            <div className="hero-img">
              <Image
                src={heroImage}
                alt="A white ceramic jug and cup on rumpled linen, with an olive branch and a candle behind."
                fill
                sizes="(max-width: 980px) 100vw, 55vw"
                loading="eager"
                fetchPriority="high"
                decoding="async"
              />
            </div>
          </div>
          <GradualBlur
            position="bottom"
            height="38%"
            strength={1.5}
            layers={8}
            tint="var(--paper)"
            zIndex={2}
          />
          <figcaption className="hero-caption">
            Winter collection, photographed in natural light. Photograph by
            Polina Kovaleva.
          </figcaption>
        </div>
      </figure>
    </section>
  );
}
