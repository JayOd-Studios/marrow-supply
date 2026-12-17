"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { AnimatePresence, MotionConfig, useReducedMotion } from "motion/react";

import Masonry from "@/components/Masonry";
import Noise from "@/components/Noise";
import {
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger
} from "@/components/ui/tabs";
import { Sheet, SheetTrigger } from "@/components/ui/sheet";
import BasketSheet from "./components/BasketSheet.jsx";
import Hero from "./components/Hero.jsx";
import Journal from "./components/Journal.jsx";
import Kicker from "./components/Kicker.jsx";
import ProductCard from "./components/ProductCard.jsx";
import ProductDetail from "./components/ProductDetail.jsx";
import Quotes from "./components/Quotes.jsx";
import SectionHeading from "./components/SectionHeading.jsx";
import Stockists from "./components/Stockists.jsx";
import Workshop from "./components/Workshop.jsx";
import { ScrollTrigger, gsap, useGSAP } from "./gsap.js";
import { FREE_SHIPPING, products } from "./content.js";

const materials = [
  { value: "all", label: "All" },
  { value: "wood", label: "Wood" },
  { value: "textile", label: "Textile" },
  { value: "glass", label: "Glass" },
  { value: "ceramic", label: "Ceramic" }
];

export default function App() {
  const [cart, setCart] = useState([]);
  const [cartOpen, setCartOpen] = useState(false);
  const [activeProduct, setActiveProduct] = useState(null);
  const [material, setMaterial] = useState("all");
  const [query, setQuery] = useState("");
  const [menuOpen, setMenuOpen] = useState(false);
  const [notice, setNotice] = useState("");
  const [columns, setColumns] = useState(3);
  const [inLocalGallery, setInLocalGallery] = useState(false);
  const reduceMotion = useReducedMotion();
  const menuBtnRef = useRef(null);

  useEffect(() => {
    setInLocalGallery(
      !window.location.hostname.endsWith(".github.io") &&
        window.location.pathname.includes("/marrow-supply/")
    );
  }, []);

  useEffect(() => {
    const update = () => {
      const width = window.innerWidth;
      setColumns(width <= 640 ? 1 : width <= 980 ? 2 : 3);
    };
    update();
    window.addEventListener("resize", update);
    return () => window.removeEventListener("resize", update);
  }, []);

  useEffect(() => {
    const refresh = () => ScrollTrigger.refresh();
    window.addEventListener("load", refresh);
    document.fonts?.ready?.then(refresh).catch(() => {});
    return () => window.removeEventListener("load", refresh);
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

  useGSAP(() => {
    const mm = gsap.matchMedia();
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      gsap.to(".ground-linen", {
        opacity: 0.85,
        ease: "none",
        scrollTrigger: {
          trigger: ".page-shell",
          start: "top top",
          end: "bottom bottom",
          scrub: true
        }
      });
    });
    return () => mm.revert();
  });

  const openProduct = useCallback((idOrProduct) => {
    const product =
      typeof idOrProduct === "string"
        ? products.find((entry) => entry.id === idOrProduct)
        : idOrProduct;
    if (product) {
      setMenuOpen(false);
      setActiveProduct(product);
    }
  }, []);

  const closeDetail = useCallback(() => setActiveProduct(null), []);

  const addItem = useCallback((product, qty = 1) => {
    setCart((current) => {
      const existing = current.find((item) => item.id === product.id);
      if (existing) {
        return current.map((item) =>
          item.id === product.id
            ? { ...item, qty: Math.min(9, item.qty + qty) }
            : item
        );
      }
      return [
        ...current,
        {
          id: product.id,
          name: product.name,
          price: product.price,
          image: product.image,
          qty: Math.min(9, qty)
        }
      ];
    });
    setNotice("");
    setCartOpen(true);
  }, []);

  const handleDetailAdd = useCallback(
    (product, qty) => {
      addItem(product, qty);
      setActiveProduct(null);
    },
    [addItem]
  );

  function changeQty(id, delta) {
    setNotice("");
    setCart((current) => {
      const item = current.find((entry) => entry.id === id);
      if (!item) return current;
      const nextQty = item.qty + delta;
      if (nextQty < 1) return current.filter((entry) => entry.id !== id);
      return current.map((entry) =>
        entry.id === id ? { ...entry, qty: Math.min(9, nextQty) } : entry
      );
    });
  }

  function removeItem(id) {
    setNotice("");
    setCart((current) => current.filter((entry) => entry.id !== id));
  }

  const handleCheckout = useCallback(() => {
    setNotice("This is a sample — no payment is taken.");
  }, []);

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
      const matchesMaterial =
        material === "all" || product.category === material;
      const matchesTerm = !term || product.searchText.includes(term);
      return matchesMaterial && matchesTerm;
    });
  }, [material, query]);

  const masonryItems = useMemo(
    () =>
      visibleProducts.map((product) => ({
        id: product.id,
        img: product.image.src,
        alt: product.alt,
        title: product.name,
        width: product.width,
        height: product.height,
        product
      })),
    [visibleProducts]
  );

  function resetShop() {
    setMaterial("all");
    setQuery("");
  }

  return (
    <MotionConfig reducedMotion="user">
      <Sheet
        open={cartOpen}
        onOpenChange={(open) => {
          setCartOpen(open);
          if (open) setNotice("");
        }}
      >
        <div className="page-ground" aria-hidden="true">
          <div className="ground-paper" />
          <div className="ground-linen" />
        </div>

        <div className="page-shell">
          <a className="skip" href="#main">
            Skip to content
          </a>
          {inLocalGallery ? (
            <a className="back-gallery" href="../index.html">
              <span aria-hidden="true">←</span> All samples
            </a>
          ) : null}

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
                <span className="bars" aria-hidden="true" />
                <span className="sr">
                  {menuOpen ? "Close menu" : "Open menu"}
                </span>
              </button>

              <a className="wordmark" href="#main">
                Marrow
              </a>

              <nav
                id="siteNav"
                aria-label="Shop"
                className={menuOpen ? "is-open" : ""}
              >
                <a href="#shop" onClick={() => setMenuOpen(false)}>
                  Shop
                </a>
                <a href="#workshop" onClick={() => setMenuOpen(false)}>
                  Workshop
                </a>
                <a href="#journal" onClick={() => setMenuOpen(false)}>
                  Journal
                </a>
                <a href="#stockists" onClick={() => setMenuOpen(false)}>
                  Stockists
                </a>
              </nav>

              <div className="head-tools">
                <label className="search">
                  <span className="sr">Search the shop</span>
                  <svg viewBox="0 0 20 20" aria-hidden="true">
                    <circle cx="9" cy="9" r="5.2" />
                    <path d="m13 13 4 4" />
                  </svg>
                  <input
                    type="search"
                    id="q"
                    placeholder="Search"
                    autoComplete="off"
                    value={query}
                    onChange={(event) => setQuery(event.target.value)}
                  />
                </label>

                <SheetTrigger asChild>
                  <button
                    className="cart-btn"
                    id="cartBtn"
                    type="button"
                    aria-label={`Open basket, ${totalQty} ${
                      totalQty === 1 ? "item" : "items"
                    }`}
                  >
                    <svg viewBox="0 0 22 22" aria-hidden="true">
                      <path d="M4 7h14l-1.2 12H5.2zM8 7V5.4a3 3 0 0 1 6 0V7" />
                    </svg>
                    <span
                      className="count"
                      id="cartCount"
                      aria-live="polite"
                      aria-atomic="true"
                    >
                      {totalQty}
                    </span>
                  </button>
                </SheetTrigger>
              </div>
            </div>
          </header>

          <main id="main">
            <Hero />

            <section className="shop" id="shop" aria-labelledby="shopTitle">
              <div className="shop-head">
                <div>
                  <Kicker>The collection</Kicker>
                  <SectionHeading id="shopTitle">
                    Six pieces, made to be <em>used</em>.
                  </SectionHeading>
                </div>
                <Tabs
                  value={material}
                  onValueChange={setMaterial}
                  className="filter-tabs-root"
                >
                  <TabsList
                    variant="line"
                    className="filter-tabs"
                    aria-label="Filter by material"
                  >
                    {materials.map((entry) => (
                      <TabsTrigger
                        key={entry.value}
                        value={entry.value}
                        className="filter-tab"
                      >
                        {entry.label}
                      </TabsTrigger>
                    ))}
                  </TabsList>
                  {materials.map((entry) => (
                    <TabsContent
                      key={entry.value}
                      value={entry.value}
                      forceMount
                      className="hidden"
                    />
                  ))}
                </Tabs>
              </div>

              <p className="data-note collection-note">
                Six workshops within twenty miles of Bruton. Every piece carries
                its maker&apos;s name.
              </p>

              {masonryItems.length ? (
                <Masonry
                  items={masonryItems}
                  columns={columns}
                  gap={columns === 1 ? 22 : 28}
                  radius={2}
                  animateFrom="bottom"
                  stagger={0.06}
                  duration={0.7}
                  bounce={0.18}
                  blurToFocus={!reduceMotion}
                  revealOnScroll={!reduceMotion}
                  hoverEffect="none"
                  focusOnHover
                  captions="none"
                  lightbox={false}
                  draggable={false}
                  parallax={0}
                  className="masonry-root"
                  renderItem={(item, helpers) => (
                    <ProductCard
                      product={item.product}
                      onOpen={() => openProduct(item.product)}
                      onAdd={(product) => addItem(product, 1)}
                      markLoaded={helpers.markLoaded}
                    />
                  )}
                />
              ) : (
                <div className="empty">
                  <p>
                    {material === "ceramic"
                      ? "No ceramic pieces in this collection yet."
                      : "No pieces match that search."}
                  </p>
                  <button
                    type="button"
                    className="text-link"
                    onClick={resetShop}
                  >
                    Show everything
                  </button>
                </div>
              )}
            </section>

            <Workshop />
            <Quotes onOpenProduct={openProduct} />
            <Journal />
            <Stockists />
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
            <p className="muted small footer-note">
              Photography: Polina Kovaleva, Cup of Couple, qiana zhang, Anna
              Urlapova, Arina Krasnikova, Sami Raad, cottonbro studio and Ono
              Kosuki.
              <br />
              Sample project — Marrow Supply is fictional. A portfolio template
              by JayOd Studios.
            </p>
          </footer>
        </div>

        <BasketSheet
          cart={cart}
          subtotal={subtotal}
          freeShipping={FREE_SHIPPING}
          onChangeQty={changeQty}
          onRemove={removeItem}
          onCheckout={handleCheckout}
          notice={notice}
        />

        <Noise
          fixed
          opacity={0.035}
          fps={0}
          contrast={0.35}
          blendMode="multiply"
          zIndex={45}
        />

        <AnimatePresence>
          {activeProduct ? (
            <ProductDetail
              key={activeProduct.id}
              product={activeProduct}
              onClose={closeDetail}
              onAdd={handleDetailAdd}
            />
          ) : null}
        </AnimatePresence>
      </Sheet>
    </MotionConfig>
  );
}
