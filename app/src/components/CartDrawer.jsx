"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";

import { NumberTicker } from "@/components/magicui/number-ticker";
import { MotionButton } from "@/components/ui/motion-button";
import { money } from "../money.js";

export default function CartDrawer({
  open,
  onClose,
  cart,
  subtotal,
  freeShipping,
  onChangeQty,
  onRemove,
  onCheckout
}) {
  const reduceMotion = useReducedMotion();
  const drawerRef = useRef(null);
  const closeBtnRef = useRef(null);
  const lastFocusRef = useRef(null);
  const wasOpenRef = useRef(false);

  useEffect(() => {
    if (open) {
      wasOpenRef.current = true;
      lastFocusRef.current = document.activeElement;
      document.body.style.overflow = "hidden";
      const frame = window.requestAnimationFrame(() => closeBtnRef.current?.focus());
      return () => {
        window.cancelAnimationFrame(frame);
        document.body.style.overflow = "";
      };
    }

    if (wasOpenRef.current) {
      wasOpenRef.current = false;
      const last = lastFocusRef.current;
      if (last && typeof last.focus === "function") last.focus();
    }
  }, [open]);

  useEffect(() => {
    if (!open) return;

    const onKeyDown = (event) => {
      if (event.key === "Escape") {
        event.preventDefault();
        onClose();
        return;
      }

      if (event.key !== "Tab") return;
      const node = drawerRef.current;
      if (!node) return;

      const focusable = Array.from(
        node.querySelectorAll('button:not([disabled]), [href], input:not([disabled])')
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
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [open, onClose]);

  const empty = cart.length === 0;
  const remaining = Math.max(0, freeShipping - subtotal);

  return (
    <AnimatePresence>
      {open ? (
        <>
          <motion.div
            className="scrim"
            id="scrim"
            initial={reduceMotion ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={reduceMotion ? undefined : { opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={onClose}
          />
          <motion.aside
            ref={drawerRef}
            className="drawer"
            id="cart"
            role="dialog"
            aria-modal="true"
            aria-labelledby="cartTitle"
            initial={reduceMotion ? false : { x: 44, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            exit={reduceMotion ? undefined : { x: 44, opacity: 0 }}
            transition={
              reduceMotion
                ? { duration: 0 }
                : { type: "spring", stiffness: 320, damping: 32 }
            }
          >
            <header className="drawer-head">
              <h2 id="cartTitle">Your bag</h2>
              <button
                ref={closeBtnRef}
                className="close"
                id="closeCart"
                type="button"
                onClick={onClose}
              >
                <span aria-hidden="true">×</span>
                <span className="sr">Close bag</span>
              </button>
            </header>

            <div className="drawer-body">
              <p className="cart-empty" id="cartEmpty" hidden={!empty}>
                Your bag is empty.{" "}
                <a className="ghost-link" href="#shop" id="shopLink" onClick={onClose}>
                  Shop the collection
                </a>
              </p>

              <ul className="cart-list" id="cartItems" role="list" hidden={empty}>
                {cart.map((item) => (
                  <li className="cart-item" key={item.id}>
                    <div className="cart-thumb" aria-hidden="true">
                      <Image
                        src={item.image}
                        alt=""
                        width={56}
                        height={66}
                        loading="lazy"
                        decoding="async"
                      />
                    </div>
                    <div>
                      <h3>{item.name}</h3>
                      <p className="unit">{money(item.price)} each</p>
                      <div className="qty">
                        <button
                          type="button"
                          aria-label={`One fewer ${item.name}`}
                          data-act="minus"
                          data-id={item.id}
                          onClick={() => onChangeQty(item.id, -1)}
                        >
                          −
                        </button>
                        <span aria-live="polite">{item.qty}</span>
                        <button
                          type="button"
                          aria-label={`One more ${item.name}`}
                          data-act="plus"
                          data-id={item.id}
                          onClick={() => onChangeQty(item.id, 1)}
                        >
                          +
                        </button>
                      </div>
                    </div>
                    <p className="line-total">{money(item.price * item.qty)}</p>
                    <button
                      type="button"
                      className="remove"
                      data-act="remove"
                      data-id={item.id}
                      onClick={() => onRemove(item.id)}
                    >
                      Remove
                    </button>
                  </li>
                ))}
              </ul>

              <p className="ship-note" id="shipNote" hidden={empty}>
                {empty ? (
                  ""
                ) : subtotal >= freeShipping ? (
                  "Free shipping applied."
                ) : (
                  <>
                    You&apos;re{" "}
                    <NumberTicker
                      value={remaining}
                      prefix="$"
                      decimalPlaces={0}
                      stiffness={260}
                      damping={32}
                    />{" "}
                    from free shipping.
                  </>
                )}
              </p>
            </div>

            <footer className="drawer-foot">
              <p className="total-row">
                <span>Subtotal</span>{" "}
                <strong id="cartTotal">
                  <NumberTicker
                    value={subtotal}
                    prefix="$"
                    decimalPlaces={0}
                    stiffness={260}
                    damping={32}
                  />
                </strong>
              </p>
              <p className="fine">
                Shipping and taxes calculated at checkout. Free shipping over $60.
              </p>
              <MotionButton
                className="solid wide h-auto rounded-none focus-visible:ring-0"
                type="button"
                id="checkout"
                onClick={onCheckout}
                whileHover={{ y: -1 }}
                whileTap={{ scale: 0.98 }}
                transition={{ type: "spring", stiffness: 420, damping: 26 }}
              >
                Checkout
              </MotionButton>
              <p className="fine center">Sample store — no payment is taken.</p>
            </footer>
          </motion.aside>
        </>
      ) : null}
    </AnimatePresence>
  );
}
