import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import { Raleway } from "next/font/google";
import { Footer } from "@/components/Footer";
import { Navbar } from "@/components/Navbar";
import { WhatsAppFloat } from "@/components/WhatsAppFloat";
import { site } from "@/lib/site";
import "./globals.css";

const raleway = Raleway({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-raleway",
});

const motteka = localFont({
  src: "../public/fonts/motteka-motteka-400.woff",
  weight: "400",
  style: "normal",
  display: "swap",
  variable: "--font-display",
});

export const metadata: Metadata = {
  title: {
    default: "Don Pionono",
    template: "%s · Don Pionono",
  },
  description: site.description,
  applicationName: "Don Pionono",
  authors: [{ name: "Don Pionono" }],
  creator: "Don Pionono",
  keywords: [
    "Don Pionono",
    "pastelería",
    "panadería",
    "postres artesanales",
    "cupcakes",
    "brownies",
    "galletas",
  ],
  openGraph: {
    title: "Don Pionono",
    description: site.description,
    siteName: "Don Pionono",
    locale: "es",
    type: "website",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export const viewport: Viewport = {
  themeColor: "#f4fbf8",
  colorScheme: "light",
  width: "device-width",
  initialScale: 1,
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Bakery",
  name: site.name,
  description: site.description,
  telephone: site.phoneDisplay,
  servesCuisine: "Pastelería artesanal",
  sameAs: [site.instagramUrl],
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="es" className={`${raleway.variable} ${motteka.variable}`}>
      <body>
        <Navbar />
        <main id="contenido">{children}</main>
        <Footer />
        <WhatsAppFloat />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c"),
          }}
        />
      </body>
    </html>
  );
}
