import type { Metadata, Viewport } from "next";
import { Bodoni_Moda, Jost } from "next/font/google";
import { business } from "@/content/business";
import "./globals.css";

// Body: Jost — a geometric sans in the Futura tradition, the classic
// fashion-magazine partner for a Didone headline.
const jost = Jost({
  variable: "--font-body",
  subsets: ["latin"],
  display: "swap",
});

// Display: Bodoni Moda — high-contrast Didone with optical sizes, read as
// "fashion editorial" rather than "template serif".
const bodoni = Bodoni_Moda({
  variable: "--font-display",
  style: ["normal", "italic"],
  subsets: ["latin"],
  display: "swap",
});

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: business.name,
    template: `%s · ${business.name}`,
  },
  description: business.tagline,
  openGraph: {
    type: "website",
    locale: "nl_NL",
    siteName: business.name,
    images: ["/opengraph-image"],
  },
  twitter: {
    card: "summary_large_image",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: "#f4eee7",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="nl"
      className={`${jost.variable} ${bodoni.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
