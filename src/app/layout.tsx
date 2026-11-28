import type { Metadata } from "next";
import "./globals.css";
import { CartProvider } from "@/context/CartContext";

export const metadata: Metadata = {
  title: {
    default: "Milk & Honey | Artisanal Bakery & Café",
    template: "%s | Milk & Honey",
  },
  description: "Freshly baked pastries, artisanal cakes, and premium coffee in the heart of Addis Ababa.",
  keywords: ["Milk and Honey", "bakery", "coffee", "pastry", "addis ababa", "cake", "artisanal"],
  authors: [{ name: "Milk and Honey" }],
  creator: "Milk and Honey",
  publisher: "Milk and Honey",
  robots: "index, follow",
  referrer: "origin-when-cross-origin",
  icons: {
    icon: "/favicon.ico",
    shortcut: "/favicon.ico",
  },
  openGraph: {
    title: "Milk & Honey | Artisanal Bakery & Café",
    description: "Freshly baked pastries, artisanal cakes, and premium coffee in the heart of Addis Ababa.",
    type: "website",
    locale: "en_ET",
    siteName: "Milk & Honey",
    images: [
      {
        url: "https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&q=80&w=1200",
        width: 1200,
        height: 630,
        alt: "Milk & Honey Bakery",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Milk & Honey | Artisanal Bakery & Café",
    description: "Freshly baked pastries, artisanal cakes, and premium coffee in the heart of Addis Ababa.",
    images: ["https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&q=80&w=1200"],
    creator: "@milkhoney",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="en"
      className="h-full antialiased"
      itemScope
      itemType="https://schema.org/"
    >
      <body className="min-h-full" itemProp="article">
        <CartProvider>
          {children}
        </CartProvider>
      </body>
    </html>
  );
}
