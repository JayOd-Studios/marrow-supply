"use client";

import Stack from "@/components/Stack";
import Kicker from "./Kicker.jsx";
import SectionHeading from "./SectionHeading.jsx";
import { quotes } from "../content.js";

export default function Quotes({ onOpenProduct }) {
  const cards = quotes.map((quote) => (
    <article key={quote.id} className="quote-card">
      <p className="quote-mark" aria-hidden="true">
        “
      </p>
      <blockquote>{quote.quote}</blockquote>
      <footer>
        <p className="quote-attr">
          {quote.name} <span>· {quote.proof}</span>
        </p>
        <button
          type="button"
          className="quote-link"
          onPointerDown={(event) => event.stopPropagation()}
          onClick={() => onOpenProduct(quote.productId)}
        >
          {quote.productName} <span aria-hidden="true">→</span>
        </button>
      </footer>
    </article>
  ));

  return (
    <section className="quotes" id="quotes" aria-labelledby="quotesTitle">
      <div className="quotes-head">
        <div>
          <Kicker>Buyer notes</Kicker>
          <SectionHeading id="quotesTitle">
            From the <em>table</em>.
          </SectionHeading>
        </div>
        <p className="quotes-hint">
          Drag or click the top card to send it to the back.
        </p>
      </div>

      <div
        className="quotes-stack"
        role="region"
        aria-label="Verified buyer quotes"
      >
        <Stack
          cards={cards}
          layout="pile"
          visible={3}
          spread={0.55}
          depth={0.4}
          radius={2}
          shadow={false}
          tilt={18}
          threshold={80}
          sendToBackOnClick
          autoplay={false}
          className="quote-stack"
        />
      </div>

      <ul className="sr-only">
        {quotes.map((quote) => (
          <li key={quote.id}>
            {quote.quote} — {quote.name}, {quote.proof}, {quote.productName}.
          </li>
        ))}
      </ul>
    </section>
  );
}
