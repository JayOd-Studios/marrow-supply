import Script from "next/script";
import "./src/styles.css";

export const metadata = {
  title: "Marrow Supply — small-batch goods for the table",
  description:
    "A sample e-commerce storefront: catalogue, variants, ratings and a working cart drawer. Fictional shop, built as a portfolio template by JayOd Studios."
};

export const viewport = {
  themeColor: "#f7f2e8"
};

const motionBoot = `if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches && "IntersectionObserver" in window) { document.documentElement.classList.add("has-motion"); }`;

export default function RootLayout({ children }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body>
        <Script id="marrow-motion" strategy="beforeInteractive">
          {motionBoot}
        </Script>
        {children}
        <noscript>Marrow Supply needs JavaScript for the cart, filters and signup form.</noscript>
      </body>
    </html>
  );
}
