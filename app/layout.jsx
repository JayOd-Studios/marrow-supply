import Script from "next/script";
import "./src/styles.css";

export const metadata = {
  title: "Marrow Supply — small-batch goods for the table",
  description:
    "A warm editorial sample storefront for Marrow Supply: six small-batch pieces, shared-element product detail, working basket, workshop notes and honest data flags. Fictional shop, built as a portfolio template by JayOd Studios."
};

export const viewport = {
  themeColor: "#f6f0e4"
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
        <noscript>
          Marrow Supply needs JavaScript for the basket, filters, product detail
          and signup form.
        </noscript>
      </body>
    </html>
  );
}
