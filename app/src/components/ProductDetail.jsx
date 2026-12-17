"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import { Lens } from "@/components/ui/lens";
import {
  HoverCard,
  HoverCardTrigger,
  HoverCardContent
} from "@/components/ui/hover-card";
import { ImageZoom } from "@/components/animate-ui/primitives/effects/image-zoom";
import { money } from "../money.js";

export default function ProductDetail({ product, onClose, onAdd }) {
  const reduce = useReducedMotion();
  const panelRef = useRef(null);
  const closeRef = useRef(null);
  const previousFocusRef = useRef(null);
  const [qty, setQty] = useState(1);

  useEffect(() => {
    previousFocusRef.current = document.activeElement;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const frame = requestAnimationFrame(() => closeRef.current?.focus());

    const onKeyDown = (event) => {
      if (event.key === "Escape") {
        event.preventDefault();
        onClose();
        return;
      }
      if (event.key !== "Tab") return;
      const node = panelRef.current;
      if (!node) return;
      const focusable = Array.from(
        node.querySelectorAll(
          'a[href], button:not([disabled]), input:not([disabled]), [tabindex]:not([tabindex="-1"])'
        )
      ).filter((element) => element.offsetParent !== null);
      if (!focusable.length) return;
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };

    document.addEventListener("keydown", onKeyDown);
    return () => {
      cancelAnimationFrame(frame);
      document.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = previousOverflow;
      const previous = previousFocusRef.current;
      if (previous && typeof previous.focus === "function") {
        previous.focus({ preventScroll: true });
      }
    };
  }, [onClose]);

  useEffect(() => {
    setQty(1);
  }, [product.id]);

  const makerName = product.maker ?? "Not recorded — data needed";
  const makerTown = product.workshopTown ?? "Not recorded in the source data.";
  const makerMakes =
    product.makes ??
    `${product.material} pieces for the table (inferred from the product name and category).`;

  return (
    <motion.div
      className="detail-backdrop"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: reduce ? 0 : 0.25 }}
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <motion.div
        ref={panelRef}
        className="detail-panel"
        role="dialog"
        aria-modal="true"
        aria-labelledby={`detail-title-${product.id}`}
        initial={{ opacity: 0, y: reduce ? 0 : 18 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: reduce ? 0 : 12 }}
        transition={
          reduce
            ? { duration: 0 }
            : { type: "spring", stiffness: 280, damping: 32 }
        }
        onMouseDown={(event) => event.stopPropagation()}
      >
        <div className="detail-close-bar">
          <button
            ref={closeRef}
            type="button"
            className="detail-close"
            onClick={onClose}
            aria-label="Close product detail"
          >
            Close <span aria-hidden="true">×</span>
          </button>
        </div>

        <div className="detail-grid">
          <div className="detail-media">
            <motion.div
              layoutId={`product-image-${product.id}`}
              className="detail-img-wrap"
              transition={
                reduce
                  ? { duration: 0 }
                  : { type: "spring", stiffness: 260, damping: 30 }
              }
            >
              <ImageZoom
                zoomScale={2.2}
                zoomOnHover={false}
                zoomOnClick
                transition={
                  reduce
                    ? { duration: 0 }
                    : { type: "spring", stiffness: 200, damping: 28 }
                }
                width="100%"
                height="100%"
                style={{ width: "100%", height: "100%" }}
                role="group"
                aria-label={`${product.name} product image`}
              >
                <Lens
                  zoomFactor={1.8}
                  lensSize={180}
                  duration={reduce ? 0 : 0.1}
                  ariaLabel={`Inspect ${product.name}`}
                  className="detail-lens"
                >
                  <img
                    src={product.image.src}
                    alt={product.alt}
                    className="detail-img"
                    draggable={false}
                    style={{
                      objectPosition: product.objectPosition || "50% 50%"
                    }}
                  />
                </Lens>
              </ImageZoom>
            </motion.div>
            <p className="detail-hint">
              Move across the image to inspect the surface. Click or tap to
              zoom.
            </p>
          </div>

          <div className="detail-content">
            <p className="kicker detail-kicker">
              <span className="kicker-line" aria-hidden="true" />
              <span>Piece · {product.material}</span>
            </p>
            <motion.h2
              id={`detail-title-${product.id}`}
              className="detail-title"
              layoutId={`product-title-${product.id}`}
              transition={
                reduce
                  ? { duration: 0 }
                  : { type: "spring", stiffness: 260, damping: 30 }
              }
            >
              {product.name}
            </motion.h2>
            <p className="detail-price">
              {money(product.price)}
              {product.wasPrice ? <s>{money(product.wasPrice)}</s> : null}
              {product.badge ? (
                <span className={`stamp stamp-${product.badge.toLowerCase()}`}>
                  {product.badge}
                </span>
              ) : null}
            </p>
            <motion.p
              layoutId={`product-desc-${product.id}`}
              className="detail-desc"
              transition={
                reduce
                  ? { duration: 0 }
                  : { type: "spring", stiffness: 260, damping: 30 }
              }
            >
              {product.description}
            </motion.p>

            <dl className="detail-meta">
              <div>
                <dt>Maker</dt>
                <dd>
                  <HoverCard openDelay={120} closeDelay={80}>
                    <HoverCardTrigger asChild>
                      <button
                        type="button"
                        className={`maker-trigger${
                          product.maker ? "" : " is-missing"
                        }`}
                      >
                        {makerName}
                      </button>
                    </HoverCardTrigger>
                    <HoverCardContent className="maker-card" sideOffset={8}>
                      <p className="maker-card-title">Workshop notes</p>
                      <dl>
                        <div>
                          <dt>Workshop town</dt>
                          <dd>{makerTown}</dd>
                        </div>
                        <div>
                          <dt>What they make</dt>
                          <dd>{makerMakes}</dd>
                        </div>
                      </dl>
                    </HoverCardContent>
                  </HoverCard>
                </dd>
              </div>
              <div>
                <dt>Material</dt>
                <dd>{product.material}</dd>
              </div>
              <div>
                <dt>Dimensions</dt>
                <dd className={!product.dimensions ? "is-missing" : ""}>
                  {product.dimensions ?? "Not recorded — data needed"}
                </dd>
              </div>
              <div>
                <dt>Care</dt>
                <dd className={!product.care ? "is-missing" : ""}>
                  {product.care ?? "Not recorded — data needed"}
                </dd>
              </div>
              <div>
                <dt>Repair</dt>
                <dd>{product.repair}</dd>
              </div>
            </dl>

            <div className="detail-buy">
              <div className="qty-stepper" role="group" aria-label="Quantity">
                <button
                  type="button"
                  onClick={() => setQty((value) => Math.max(1, value - 1))}
                  aria-label="One fewer"
                >
                  −
                </button>
                <span aria-live="polite">{qty}</span>
                <button
                  type="button"
                  onClick={() => setQty((value) => Math.min(9, value + 1))}
                  aria-label="One more"
                >
                  +
                </button>
              </div>
              <button
                type="button"
                className="ink-button detail-add"
                onClick={() => onAdd(product, qty)}
              >
                <span>
                  Add {qty} to basket — {money(product.price * qty)}
                </span>
              </button>
            </div>

            <p className="data-note">
              Maker names, workshop towns and dimensions are not in the source
              data; fields are flagged, not filled.
            </p>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}
