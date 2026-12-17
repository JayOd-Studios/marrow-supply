"use client";

import { useRef, useState } from "react";
import { useInView } from "motion/react";
import Counter from "@/components/Counter";
import { AnimatedList } from "@/components/ui/animated-list";
import Kicker from "./Kicker.jsx";
import SectionHeading from "./SectionHeading.jsx";
import { stockistCounts, stockistDataNote } from "../content.js";

const stockistRows = [
  {
    key: "data",
    region: "Data needed",
    detail:
      "Add real stockists by town in content.js. No shop names are invented here."
  },
  {
    key: "europe",
    region: "Europe",
    detail: `${stockistCounts.europe} shops claimed in the brand brief; names and towns not recorded.`
  },
  {
    key: "uk",
    region: "United Kingdom",
    detail: `${stockistCounts.uk} shops claimed in the brand brief; names and towns not recorded.`
  }
];

const stockistItems = stockistRows.map((row) => (
  <div className="stockist-row" key={row.key}>
    <span className="stockist-region">{row.region}</span>
    <span className="stockist-detail">{row.detail}</span>
  </div>
));

export default function Stockists() {
  const [email, setEmail] = useState("");
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const emailRef = useRef(null);
  const listRef = useRef(null);
  const listInView = useInView(listRef, { once: true, margin: "-10% 0px" });

  function handleSubmit(event) {
    event.preventDefault();
    const value = email.trim();

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(value)) {
      setSuccess("");
      setError("That address looks incomplete — try name@example.com.");
      emailRef.current?.focus();
      return;
    }

    setError("");
    setEmail("");
    setSuccess(
      "Thank you — the next letter will find you. This sample form does not send or store anything."
    );
  }

  return (
    <section
      className="stockists"
      id="stockists"
      aria-labelledby="stockistsTitle"
    >
      <div className="stockists-copy">
        <Kicker>Stockists &amp; letters</Kicker>
        <SectionHeading id="stockistsTitle">
          Find us, or hear from <em>us</em>.
        </SectionHeading>
        <p className="stockists-lede">
          Twelve shops in the UK and three in Europe. Or one short letter each
          month — new pieces, workshop notes, nothing else.
        </p>

        <div className="stockist-counts">
          <div>
            <Counter
              value={stockistCounts.uk}
              fontSize="2.4rem"
              duration={1}
            />
            <span className="stockist-count-label">UK shops claimed</span>
          </div>
          <div>
            <Counter
              value={stockistCounts.europe}
              fontSize="2.4rem"
              duration={1}
            />
            <span className="stockist-count-label">Europe shops claimed</span>
          </div>
        </div>
        <p className="data-note">{stockistDataNote}</p>

        <form className="letter-form" noValidate onSubmit={handleSubmit}>
          <label htmlFor="email">Monthly letter</label>
          <div className="letter-field">
            <input
              ref={emailRef}
              id="email"
              name="email"
              type="email"
              autoComplete="email"
              placeholder="you@example.com"
              required
              aria-describedby="emailError emailSuccess"
              aria-invalid={error ? "true" : undefined}
              value={email}
              onChange={(event) => {
                setEmail(event.target.value);
                if (error) setError("");
                if (success) setSuccess("");
              }}
            />
            <button className="ink-button letter-submit" type="submit">
              <span>Join the letter</span>
            </button>
          </div>
          <p className="error" id="emailError" role="alert">
            {error}
          </p>
          <p
            className="success"
            id="emailSuccess"
            role="status"
            aria-live="polite"
          >
            {success}
          </p>
        </form>
      </div>

      <div className="stockists-list-wrap" ref={listRef}>
        <h3 className="list-title">Stockists by town</h3>
        {listInView ? (
          <AnimatedList delay={180} className="stockist-list">
            {stockistItems}
          </AnimatedList>
        ) : null}
        <p className="data-note">
          Town-level grouping is ready; it needs real shop names and towns.
        </p>
      </div>
    </section>
  );
}
