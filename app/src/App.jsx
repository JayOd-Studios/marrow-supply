"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import Image from "next/image";
import { MotionConfig } from "motion/react";

import { Marquee } from "@/components/magicui/marquee";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { MotionButton } from "@/components/ui/motion-button";
import CartDrawer from "./components/CartDrawer.jsx";
import ProductCard from "./components/ProductCard.jsx";
import Reveal from "./components/Reveal.jsx";
import {
  FREE_SHIPPING,
  heroImage,
  journalNotes,
  products,
  workshopImage
} from "./content.js";

const filters = [
  { kind: "all", label: "All" },
  { kind: "table", label: "Table" },
  { kind: "textiles", label: "Textiles" },
  { kind: "glass", label: "Glass" }
];

const spring = { type: "spring", stiffness: 420, damping: 26 };

export default function App() {
  const [cart, setCart] = useState([]);
  const [cartOpen, setCartOpen] = useState(false);
  const [toast, setToast] = useState("");
  const [category, setCategory] = useState("all");
  const [query, setQuery] = useState("");
  const [menuOpen, setMenuOpen] = useState(false);
  const [email, setEmail] = useState("");
  const [error, setError] = useState("");
  const [fine, setFine] = useState("Sample form — nothing is sent or stored.");
  const [inLocalGallery, setInLocalGallery] = useState(false);
  const toastTimerRef = useRef(null);
  const menuBtnRef = useRef(null);
  const emailRef = useRef(null);

  useEffect(() => {
    setInLocalGallery(
      !window.location.hostname.endsWith(".github.io") &&
      window.location.pathname.includes("/marrow-supply/")
    );
  }, []);

  useEffect(() => {
    return () => window.clearTimeout(toastTimerRef.current);
  }, []);

  useEffect(() => {
    if (!menuOpen) return;

    const onKeyDown = (event) => {
      if (event.key !== "Escape") return;
      setMenuOpen(false);
      menuBtnRef.current?.focus();
    };

    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [menuOpen]);

  function announce(message) {
    setToast(message);
    window.clearTimeout(toastTimerRef.current);
    toastTimerRef.current = window.setTimeout(() => setToast(""), 2600);
  }

  function addItem(product) {
    setCart((current) => {
      const existing = current.find((item) => item.id === product.id);
      if (existing) {
        return current.map((item) =>
          item.id === product.id ? { ...item, qty: item.qty + 1 } : item
        );
      }
      return [
        ...current,
        {
          id: product.id,
          name: product.name,
          price: product.price,
          image: product.image,
          qty: 1
        }
      ];
    });
    announce(`${product.name} added to your bag.`);
    setCartOpen(true);
  }

  function changeQty(id, delta) {
    const item = cart.find((entry) => entry.id === id);
    if (!item) return;

    const nextQty = item.qty + delta;
    if (nextQty < 1) {
      setCart((current) => current.filter((entry) => entry.id !== id));
      announce(`${item.name} removed from your bag.`);
      return;
    }

    setCart((current) =>
      current.map((entry) =>
        entry.id === id ? { ...entry, qty: nextQty } : entry
      )
    );
  }

  function removeItem(id) {
    const item = cart.find((entry) => entry.id === id);
    setCart((current) => current.filter((entry) => entry.id !== id));
    if (item) announce(`${item.name} removed from your bag.`);
  }

  function handleCheckout() {
    announce(cart.length ? "This is a sample — no payment is taken." : "Your bag is empty.");
  }

  function handleSignup(event) {
    event.preventDefault();
    const value = email.trim();

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(value)) {
      setError("That address looks incomplete — try name@example.com.");
      emailRef.current?.focus();
      return;
    }

    setError("");
    setEmail("");
    setFine("Thank you — a live shop would send a confirmation. This sample sends nothing.");
  }

  function handleResetShop() {
    setCategory("all");
    setQuery("");
  }

  const subtotal = useMemo(
    () => cart.reduce((sum, item) => sum + item.price * item.qty, 0),
    [cart]
  );

  const totalQty = useMemo(
    () => cart.reduce((sum, item) => sum + item.qty, 0),
    [cart]
  );

  const visibleProducts = useMemo(() => {
    const term = query.trim().toLowerCase();
    return products.filter((product) => {
      const matchesCategory = category === "all" || product.category === category;
      const matchesTerm = !term || product.searchText.includes(term);
      return matchesCategory && matchesTerm;
    });
  }, [category, query]);

  const visibleIds = useMemo(
    () => new Set(visibleProducts.map((product) => product.id)),
    [visibleProducts]
  );

  const announcementItems = Array.from({ length: 4 }).flatMap((_, index) => [
    <span key={`offer-${index}`}>Winter drop — 20% off until Sunday</span>,
    <span key={`code-${index}`} className="announce-code">
      Code: MARROW20
    </span>
  ]);

  return (
    <MotionConfig reducedMotion="user">
      <a className="skip" href="#main">Skip to content</a>
      {inLocalGallery ? (
        <a className="back-gallery" href="../index.html">
          <span aria-hidden="true">←</span> All samples
        </a>
      ) : null}

      <div className="announce" role="region" aria-label="Announcement">
        <Marquee>{announcementItems}</Marquee>
        <p className="sr">Winter drop — 20% off until Sunday. Code: MARROW20.</p>
      </div>

      <header className="site-head">
        <div className="head-row">
          <button
            ref={menuBtnRef}
            className="menu-btn"
            id="menuBtn"
            type="button"
            aria-expanded={menuOpen}
            aria-controls="siteNav"
            onClick={() => setMenuOpen((open) => !open)}
          >
            <span className="bars" aria-hidden="true"></span>
            <span className="sr">{menuOpen ? "Close menu" : "Open menu"}</span>
          </button>

          <a className="wordmark" href="#main">Marrow</a>

          <nav id="siteNav" aria-label="Shop" className={menuOpen ? "is-open" : ""}>
            <a href="#shop" onClick={() => setMenuOpen(false)}>Shop</a>
            <a href="#workshop" onClick={() => setMenuOpen(false)}>Workshop</a>
            <a href="#journal" onClick={() => setMenuOpen(false)}>Journal</a>
            <a href="#stockists" onClick={() => setMenuOpen(false)}>Stockists</a>
          </nav>

          <div className="head-tools">
            <label className="search">
              <span className="sr">Search the shop</span>
              <svg viewBox="0 0 20 20" aria-hidden="true">
                <circle cx="9" cy="9" r="5.2" />
                <path d="m13 13 4 4" />
              </svg>
              <Input
                type="search"
                id="q"
                placeholder="Search"
                autoComplete="off"
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                className="h-auto w-full rounded-none px-0 py-0 leading-normal shadow-none focus-visible:ring-0"
              />
            </label>
            <button
              className="cart-btn"
              id="cartBtn"
              type="button"
              aria-expanded={cartOpen}
              aria-controls="cart"
              onClick={() => setCartOpen((open) => !open)}
            >
              <span className="sr">Open bag</span>
              <svg viewBox="0 0 22 22" aria-hidden="true">
                <path d="M4 7h14l-1.2 12H5.2zM8 7V5.4a3 3 0 0 1 6 0V7" />
              </svg>
              <span className="count" id="cartCount" aria-live="polite" aria-atomic="true">
                {totalQty}
              </span>
            </button>
          </div>
        </div>
      </header>

      <main id="main">
        <section className="hero" aria-labelledby="heroTitle">
          <div className="warm-shapes" aria-hidden="true">
            <span />
            <span />
            <span />
          </div>

          <div className="hero-copy">
            <p className="eyebrow">Small-batch goods · Somerset</p>
            <h1 id="heroTitle">
              For the everyday
              <br />
              <em>table.</em>
            </h1>
            <p className="hero-lede">
              Trays, throws and glassware made in short runs by six workshops we can name. Nothing here is designed to be replaced next season.
            </p>
            <div className="hero-actions">
              <Button
                asChild
                className="solid h-auto rounded-none px-0 py-0 focus-visible:ring-0"
              >
                <a href="#shop">Shop the collection</a>
              </Button>
              <a className="ghost-link" href="#workshop">
                Inside the workshop <span aria-hidden="true">→</span>
              </a>
            </div>
            <ul className="hero-notes" role="list">
              <li>Free shipping over $60</li>
              <li>30-day returns</li>
              <li>Repairs, not replacements</li>
            </ul>
          </div>

          <figure className="hero-art">
            <div className="hero-plate">
              <Image
                src={heroImage}
                alt="A white ceramic jug and cup on rumpled linen, with an olive branch and a candle behind."
                width={1400}
                height={1120}
                loading="eager"
                fetchPriority="high"
                decoding="async"
              />
            </div>
            <figcaption>Winter collection, photographed in natural light.</figcaption>
          </figure>
        </section>

        <section className="shop" id="shop" aria-labelledby="shopTitle">
          <Reveal as="div" className="shop-head" variant="up">
            <div>
              <p className="eyebrow">The collection</p>
              <h2 id="shopTitle">Six pieces, made to be used</h2>
            </div>
            <div className="filters" role="group" aria-label="Filter by material">
              {filters.map(({ kind, label }) => (
                <MotionButton
                  key={kind}
                  type="button"
                  variant="ghost"
                  size="sm"
                  className="chip h-auto font-normal focus-visible:ring-0"
                  data-filter={kind}
                  aria-pressed={category === kind}
                  onClick={() => setCategory(kind)}
                  whileHover={{ y: -1 }}
                  whileTap={{ scale: 0.96 }}
                  transition={spring}
                >
                  {label}
                </MotionButton>
              ))}
            </div>
          </Reveal>

          <div className="grid" id="grid">
            {products.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                visible={visibleIds.has(product.id)}
                onAdd={addItem}
              />
            ))}
          </div>

          <p className="empty" id="shopEmpty" hidden={visibleProducts.length !== 0}>
            Nothing matches that.{" "}
            <button className="link-btn" type="button" id="resetShop" onClick={handleResetShop}>
              Show everything
            </button>
          </p>
        </section>

        <section className="workshop" id="workshop" aria-labelledby="workshopTitle">
          <Reveal as="div" className="workshop-art" variant="clip">
            <Image
              src={workshopImage}
              alt="A woodworking bench with a hand plane, chisels and timber shavings."
              width={1200}
              height={900}
              loading="lazy"
              decoding="async"
            />
          </Reveal>
          <Reveal as="div" className="workshop-copy" variant="left">
            <p className="eyebrow">The workshop</p>
            <h2 id="workshopTitle">Six makers. One town.</h2>
            <p>
              We started in 2018 with a market stall and a borrowed kiln. Everything still comes from workshops within twenty miles of Bruton — which is why the collection changes slowly and why we can tell you who made your tray.
            </p>
            <dl className="facts">
              <div><dt>Made by</dt><dd>6 workshops</dd></div>
              <div><dt>Materials</dt><dd>FSC oak, European linen, recycled glass</dd></div>
              <div><dt>Packaging</dt><dd>Paper only, no plastic</dd></div>
              <div><dt>Repairs</dt><dd>Free, for life</dd></div>
            </dl>
            <a className="ghost-link" href="#journal">
              Read the making notes <span aria-hidden="true">→</span>
            </a>
          </Reveal>
        </section>

        <Reveal as="section" className="quotes" aria-label="Customer reviews" variant="up">
          <figure>
            <blockquote>“Four years of daily use and the tray has one mark. I like the mark.”</blockquote>
            <figcaption>Ada R. — verified buyer, Cedar Tray</figcaption>
          </figure>
          <figure>
            <blockquote>“The only throw in the house the dog has not managed to destroy.”</blockquote>
            <figcaption>Tom H. — verified buyer, Linen Throw</figcaption>
          </figure>
          <figure>
            <blockquote>“Arrived in paper, wrapped by hand, with the maker&apos;s initials on the card.”</blockquote>
            <figcaption>Priya N. — verified buyer, Stone Carafe</figcaption>
          </figure>
        </Reveal>

        <section className="journal" id="journal" aria-labelledby="journalTitle">
          <Reveal as="div" className="section-head" variant="up">
            <div>
              <p className="eyebrow">Journal</p>
              <h2 id="journalTitle">Notes from the bench</h2>
            </div>
            <a className="ghost-link" href="#journal">
              All notes <span aria-hidden="true">→</span>
            </a>
          </Reveal>
          <div className="journal-grid">
            {journalNotes.map((note, index) => (
              <Reveal as="article" key={note.title} variant="up" delay={index * 90}>
                <p className="meta">{note.meta}</p>
                <h3>{note.title}</h3>
                <p className="muted">{note.blurb}</p>
              </Reveal>
            ))}
          </div>
        </section>

        <section className="signup" id="stockists" aria-labelledby="signupTitle">
          <Reveal as="div" variant="left">
            <p className="eyebrow">Stockists &amp; letters</p>
            <h2 id="signupTitle">Find us, or hear from us</h2>
            <p className="muted">
              Twelve shops in the UK and three in Europe. Or one short letter each month — new pieces, workshop notes, nothing else.
            </p>
          </Reveal>
          <Reveal as="form" id="signupForm" noValidate onSubmit={handleSignup} variant="up">
            <label htmlFor="email">Email address</label>
            <div className="field">
              <Input
                ref={emailRef}
                id="email"
                type="email"
                autoComplete="email"
                placeholder="you@example.com"
                required
                aria-describedby="emailError"
                aria-invalid={error ? "true" : undefined}
                className="h-auto w-auto rounded-none px-0 py-0 leading-normal shadow-none focus-visible:ring-0 aria-invalid:ring-0"
                value={email}
                onChange={(event) => {
                  setEmail(event.target.value);
                  if (error) setError("");
                }}
              />
              <MotionButton
                className="solid h-auto rounded-none focus-visible:ring-0"
                type="submit"
                whileHover={{ y: -1 }}
                whileTap={{ scale: 0.98 }}
                transition={spring}
              >
                Join
              </MotionButton>
            </div>
            <p className="error" id="emailError" role="alert">{error}</p>
            <p className="fine">{fine}</p>
          </Reveal>
        </section>
      </main>

      <footer className="footer">
        <div className="footer-brand">
          <p className="wordmark small-mark">Marrow</p>
          <p className="muted small">
            Small-batch goods for the everyday table.
            <br />
            Unit 4, Bruton Yard, Somerset.
          </p>
        </div>
        <nav aria-label="Footer">
          <a href="#shop">Shop</a>
          <a href="#workshop">Workshop</a>
          <a href="#journal">Journal</a>
          <a href="#stockists">Stockists</a>
          <a href="#stockists">Shipping &amp; returns</a>
        </nav>
        <p className="muted small">
          Sample project — Marrow Supply is fictional. A portfolio template by JayOd Studios.
        </p>
      </footer>

      <CartDrawer
        open={cartOpen}
        onClose={() => setCartOpen(false)}
        cart={cart}
        subtotal={subtotal}
        freeShipping={FREE_SHIPPING}
        onChangeQty={changeQty}
        onRemove={removeItem}
        onCheckout={handleCheckout}
      />

      <p className={`toast${toast ? " show" : ""}`} id="toast" role="status" aria-live="polite">
        {toast}
      </p>
    </MotionConfig>
  );
}
