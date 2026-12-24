import type { Metadata, Viewport } from "next";
import { Instrument_Serif, Inter, JetBrains_Mono, Space_Grotesk } from "next/font/google";
import { Providers } from "@/components/Providers";
import { CustomCursor } from "@/components/CustomCursor";
import { Preloader } from "@/components/Preloader";
import { agency } from "@/data/site";
import "./globals.css";

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-space-grotesk",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-inter",
  display: "swap",
});

const instrumentSerif = Instrument_Serif({
  subsets: ["latin"],
  weight: "400",
  style: ["normal", "italic"],
  variable: "--font-instrument-serif",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-jetbrains-mono",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://oblique.studio"),
  title: {
    default: "OBLIQUE® — Brand & Digital Design Studio",
    template: "%s | OBLIQUE®",
  },
  description:
    "Oblique is an independent creative design and digital agency building distinctive brand identities, high-performance websites and campaigns for ambitious companies.",
  keywords: [
    "creative design agency",
    "brand identity studio",
    "web design agency",
    "UI UX design",
    "packaging design",
    "art direction",
    "digital strategy",
  ],
  openGraph: {
    type: "website",
    title: "OBLIQUE® — We Build Brands That Make People Look Twice.",
    description:
      "An independent brand & digital design studio shaping identities, digital experiences and campaigns for ambitious brands.",
    siteName: "Oblique Studio",
    locale: "en_GB",
  },
  twitter: {
    card: "summary_large_image",
    title: "OBLIQUE® — Brand & Digital Design Studio",
    description: "Strategy-led, obsessively crafted design for ambitious brands.",
  },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  themeColor: "#0d0d0c",
  width: "device-width",
  initialScale: 1,
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "ProfessionalService",
  name: "Oblique Studio",
  url: "https://oblique.studio",
  email: agency.email,
  description:
    "Independent creative design and digital agency specialising in brand identity, web design, UI/UX, packaging and creative strategy.",
  areaServed: "Worldwide",
  address: {
    "@type": "PostalAddress",
    addressLocality: "London",
    addressCountry: "GB",
  },
  sameAs: agency.socials.map((s) => s.href),
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="en"
      className={`${spaceGrotesk.variable} ${inter.variable} ${instrumentSerif.variable} ${jetbrainsMono.variable}`}
    >
      <body className="grain bg-paper text-ink">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <Providers>
          <Preloader />
          <CustomCursor />
          {children}
        </Providers>
      </body>
    </html>
  );
}
