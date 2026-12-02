import type { Metadata, Viewport } from "next";
import { Inter, Space_Grotesk } from "next/font/google";
import { CartButton } from "@/components/feature/cart/CartButton";
import { CartProvider } from "@/components/feature/cart/CartContext";
import { CartDrawer } from "@/components/feature/cart/CartDrawer";
import { CheckoutButton } from "@/components/feature/checkout/CheckoutButton";
import { Footer } from "@/components/feature/layout/Footer";
import { Header } from "@/components/feature/layout/Header";
import { THEME_INIT_SCRIPT } from "@/components/ui/ThemeToggle/themeScript";
import { SITE } from "@/lib/constants";
import { siteUrl } from "@/lib/env";
import "@/styles/globals.scss";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter", display: "swap" });
const grotesk = Space_Grotesk({ subsets: ["latin"], variable: "--font-grotesk", display: "swap" });

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: { default: `${SITE.name}: ${SITE.tagline}`, template: `%s · ${SITE.name}` },
  description: SITE.description,
  applicationName: SITE.name,
  keywords: ["student deals", "student discounts", "merch drops", "college", "university"],
  openGraph: {
    type: "website",
    siteName: SITE.name,
    title: `${SITE.name}: ${SITE.tagline}`,
    description: SITE.description,
    url: "/",
  },
  twitter: { card: "summary_large_image" },
  alternates: { canonical: "/" },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#f7f6fb" },
    { media: "(prefers-color-scheme: dark)", color: "#0e0c16" },
  ],
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${inter.variable} ${grotesk.variable}`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: THEME_INIT_SCRIPT }} />
      </head>
      <body>
        <a href="#main" className="skip-link">
          Skip to content
        </a>
        <CartProvider>
          <Header actions={<CartButton />} />
          <main id="main">{children}</main>
          <Footer />
          <CartDrawer checkout={<CheckoutButton />} />
        </CartProvider>
      </body>
    </html>
  );
}
