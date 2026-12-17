"use client";

import { motion } from "motion/react";
import { money } from "../money.js";

export default function ProductCard({
  product,
  onOpen,
  onAdd,
  markLoaded
}) {
  return (
    <article className="product-card" data-product={product.id}>
      <div className="product-media">
        <button
          type="button"
          className="product-open"
          onClick={onOpen}
          aria-label={`View ${product.name}`}
        >
          <motion.div
            layoutId={`product-image-${product.id}`}
            className="product-img-wrap"
            transition={{ type: "spring", stiffness: 260, damping: 30 }}
          >
            <img
              src={product.image.src}
              alt={product.alt}
              loading="lazy"
              decoding="async"
              draggable={false}
              style={{ objectPosition: product.objectPosition || "50% 50%" }}
              ref={(img) => {
                if (img?.complete && img.naturalWidth) markLoaded();
              }}
              onLoad={markLoaded}
              onError={markLoaded}
            />
          </motion.div>
        </button>

        {product.badge ? (
          <span className={`stamp stamp-${product.badge.toLowerCase()}`}>
            {product.badge}
          </span>
        ) : null}

        <button
          type="button"
          className="product-add"
          onClick={(event) => {
            event.stopPropagation();
            onAdd(product);
          }}
          aria-label={`Add ${product.name} to basket`}
        >
          Add to basket
        </button>
      </div>

      <div className="product-info">
        <div className="product-title-row">
          <h3 className="product-name">
            <button
              type="button"
              className="product-title-btn"
              onClick={onOpen}
            >
              <motion.span
                layoutId={`product-title-${product.id}`}
                transition={{ type: "spring", stiffness: 260, damping: 30 }}
              >
                {product.name}
              </motion.span>
            </button>
          </h3>
          {product.note ? (
            <span className="product-note">{product.note}</span>
          ) : null}
        </div>

        <p className="product-price">
          {money(product.price)}
          {product.wasPrice ? <s>{money(product.wasPrice)}</s> : null}
        </p>

        <motion.p
          layoutId={`product-desc-${product.id}`}
          className="product-desc"
          transition={{ type: "spring", stiffness: 260, damping: 30 }}
        >
          {product.description}
        </motion.p>

        <dl className="product-meta">
          <div>
            <dt>Maker</dt>
            <dd className={!product.maker ? "is-missing" : ""}>
              {product.maker ?? "Not recorded"}
            </dd>
          </div>
          <div>
            <dt>Material</dt>
            <dd>{product.material}</dd>
          </div>
          <div>
            <dt>Dimensions</dt>
            <dd className={!product.dimensions ? "is-missing" : ""}>
              {product.dimensions ?? "Not recorded"}
            </dd>
          </div>
        </dl>
      </div>
    </article>
  );
}
