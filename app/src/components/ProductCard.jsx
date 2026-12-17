"use client";

import Image from "next/image";
import { motion, useMotionValue, useReducedMotion, useSpring, useTransform } from "motion/react";

import { MotionButton } from "@/components/ui/motion-button";
import { money } from "../money.js";

export default function ProductCard({ product, visible, onAdd }) {
  const reduceMotion = useReducedMotion();
  const pointerX = useMotionValue(0.5);
  const pointerY = useMotionValue(0.5);
  const rotateX = useSpring(useTransform(pointerY, [0, 1], [2.2, -2.2]), {
    stiffness: 180,
    damping: 20
  });
  const rotateY = useSpring(useTransform(pointerX, [0, 1], [-2.2, 2.2]), {
    stiffness: 180,
    damping: 20
  });

  function handlePointerMove(event) {
    if (reduceMotion) return;
    const rect = event.currentTarget.getBoundingClientRect();
    const x = (event.clientX - rect.left) / rect.width;
    const y = (event.clientY - rect.top) / rect.height;
    pointerX.set(x);
    pointerY.set(y);
    event.currentTarget.style.setProperty("--mx", `${(x * 100).toFixed(1)}%`);
    event.currentTarget.style.setProperty("--my", `${(y * 100).toFixed(1)}%`);
  }

  function handlePointerLeave(event) {
    pointerX.set(0.5);
    pointerY.set(0.5);
    event.currentTarget.style.removeProperty("--mx");
    event.currentTarget.style.removeProperty("--my");
  }

  return (
    <motion.article
      className="product"
      data-cat={product.category}
      data-name={product.name.toLowerCase()}
      hidden={!visible}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      style={
        reduceMotion
          ? undefined
          : { rotateX, rotateY, transformPerspective: 900 }
      }
    >
      <div className="product-art">
        <Image
          src={product.image}
          alt={product.alt}
          width={900}
          height={1125}
          loading="lazy"
          decoding="async"
        />
        {product.badge ? (
          <span className={`badge${product.badge === "New" ? " new" : ""}`}>
            {product.badge}
          </span>
        ) : null}
        <span className="product-spotlight" aria-hidden="true" />
      </div>

      <div className="product-info">
        <h3>
          {product.title}
          {product.note ? (
            <>
              {" "}
              <span className="muted small">{product.note}</span>
            </>
          ) : null}
        </h3>
        <p className="price">
          {money(product.price)}
          {product.wasPrice ? (
            <>
              {" "}
              <s>{money(product.wasPrice)}</s>
            </>
          ) : null}
        </p>
        <p className="rating">
          <span aria-hidden="true">{product.stars}</span>
          <span className="sr">{product.ratingLabel}</span>
        </p>
        <MotionButton
          type="button"
          className="add h-auto rounded-none px-0 py-0 focus-visible:ring-0"
          data-id={product.id}
          data-name={product.name}
          data-price={product.price}
          data-img={product.image.src}
          onClick={() => onAdd(product)}
          whileHover={{ y: -1 }}
          whileTap={{ scale: 0.98 }}
          transition={{ type: "spring", stiffness: 420, damping: 26 }}
        >
          Add to bag
        </MotionButton>
      </div>
    </motion.article>
  );
}
