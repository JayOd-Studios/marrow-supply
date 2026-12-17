"use client";

import { AnimatePresence, motion } from "motion/react";
import Counter from "@/components/Counter";
import {
  SheetClose,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle
} from "@/components/ui/sheet";
import { money } from "../money.js";

export default function BasketSheet({
  cart,
  subtotal,
  freeShipping,
  onChangeQty,
  onRemove,
  onCheckout,
  notice
}) {
  const empty = cart.length === 0;
  const remaining = Math.max(0, freeShipping - subtotal);
  const progress = Math.min(1, subtotal / freeShipping);

  return (
    <SheetContent
      side="right"
      showCloseButton={false}
      className="basket-sheet w-full sm:max-w-[420px]"
      transition={{ type: "spring", stiffness: 320, damping: 34 }}
    >
      <SheetHeader className="basket-head">
        <div>
          <SheetTitle className="basket-title">Your basket</SheetTitle>
          <SheetDescription className="basket-desc">
            A working sample basket. Nothing is charged.
          </SheetDescription>
        </div>
        <SheetClose asChild>
          <button type="button" className="sheet-close">
            Close <span aria-hidden="true">×</span>
          </button>
        </SheetClose>
      </SheetHeader>

      <div className="basket-body">
        {empty ? (
          <p className="basket-empty">
            Your basket is empty.{" "}
            <SheetClose asChild>
              <a className="text-link" href="#shop">
                Browse the collection
              </a>
            </SheetClose>
          </p>
        ) : (
          <>
            <motion.ul className="basket-list" layout>
              <AnimatePresence initial={false}>
                {cart.map((item) => (
                  <motion.li
                    className="basket-item"
                    key={item.id}
                    layout
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, x: 16 }}
                    transition={{ type: "spring", stiffness: 320, damping: 32 }}
                  >
                    <div className="basket-thumb" aria-hidden="true">
                      <img
                        src={item.image.src}
                        alt=""
                        loading="lazy"
                        decoding="async"
                      />
                    </div>
                    <div>
                      <h3>{item.name}</h3>
                      <p className="basket-unit">{money(item.price)} each</p>
                      <div className="basket-qty">
                        <button
                          type="button"
                          aria-label={`One fewer ${item.name}`}
                          onClick={() => onChangeQty(item.id, -1)}
                        >
                          −
                        </button>
                        <span aria-live="polite">{item.qty}</span>
                        <button
                          type="button"
                          aria-label={`One more ${item.name}`}
                          onClick={() => onChangeQty(item.id, 1)}
                        >
                          +
                        </button>
                      </div>
                    </div>
                    <p className="basket-line-total">
                      {money(item.price * item.qty)}
                    </p>
                    <button
                      type="button"
                      className="basket-remove"
                      onClick={() => onRemove(item.id)}
                    >
                      Remove
                    </button>
                  </motion.li>
                ))}
              </AnimatePresence>
            </motion.ul>

            <div className="ship-progress">
              <p>
                {remaining > 0 ? (
                  <>
                    You&apos;re{" "}
                    <Counter
                      value={remaining}
                      prefix="£"
                      decimals={0}
                      fontSize="0.95rem"
                      duration={0.7}
                    />{" "}
                    from free shipping.
                  </>
                ) : (
                  "Free shipping unlocked."
                )}
              </p>
              <div
                className="ship-track"
                role="progressbar"
                aria-label="Free shipping progress"
                aria-valuemin={0}
                aria-valuemax={freeShipping}
                aria-valuenow={Math.min(subtotal, freeShipping)}
              >
                <span style={{ transform: `scaleX(${progress})` }} />
              </div>
            </div>
          </>
        )}
      </div>

      <div className="basket-foot">
        <p className="basket-total">
          <span>Subtotal</span>
          <strong>
            <Counter
              value={subtotal}
              prefix="£"
              decimals={0}
              fontSize="1.25rem"
              fontWeight={600}
              duration={0.8}
              bounce={0.18}
            />
          </strong>
        </p>
        <p className="basket-fine">
          Free shipping over £60. Sample shop — no payment is taken.
        </p>
        <button
          type="button"
          className="ink-button basket-checkout"
          onClick={onCheckout}
        >
          <span>Continue to checkout</span>
        </button>
        {notice ? (
          <p className="sheet-notice" role="status">
            {notice}
          </p>
        ) : null}
      </div>
    </SheetContent>
  );
}
