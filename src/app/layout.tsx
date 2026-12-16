import type { Metadata, Viewport } from "next";
import { Archivo, Martian_Mono } from "next/font/google";
import "./globals.css";

// The brand's two families. Their sizes and weights come from the type tokens
// in src/styles/tokens.css.
const archivo = Archivo({
  variable: "--font-archivo",
  subsets: ["latin"],
  weight: ["400", "500", "700", "800"],
});

const martianMono = Martian_Mono({
  variable: "--font-martian-mono",
  subsets: ["latin"],
  weight: ["400", "500"],
});

const description =
  "fleetrd is an open-source infrastructure engine for Kubernetes. It plans every change, holds it for approval, runs only what was approved, and keeps a tamper-evident audit trail. Pre-alpha.";

// The design system's social card. Listed here rather than with the
// opengraph-image file convention, which doesn't emit the alt text.
const socialCard = {
  url: "/fleetrd-og-card.png",
  width: 1200,
  height: 630,
  alt: "The fleetrd logo above a grid of square tiles, one of them orange.",
};

export const metadata: Metadata = {
  metadataBase: new URL("https://fleetrd.com"),
  title: "fleetrd",
  description,
  openGraph: {
    title: "fleetrd",
    description,
    siteName: "fleetrd",
    type: "website",
    images: [socialCard],
  },
  twitter: {
    card: "summary_large_image",
    title: "fleetrd",
    description,
    images: [socialCard],
  },
};

export const viewport: Viewport = {
  // The dark theme's `bg` (ink).
  themeColor: "#111111",
  colorScheme: "dark",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      data-theme="dark"
      className={`${archivo.variable} ${martianMono.variable} h-full antialiased`}
    >
      <body className="flex min-h-full flex-col bg-bg font-sans text-fg">
        {children}
      </body>
    </html>
  );
}
