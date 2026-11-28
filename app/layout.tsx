import type { Metadata, Viewport } from "next";
import { Chewy, Raleway } from "next/font/google";
import { Footer } from "@/components/Footer";
import { Navbar } from "@/components/Navbar";
import { WhatsAppFloat } from "@/components/WhatsAppFloat";
import { site } from "@/lib/site";
import "./globals.css";

/**
 * Motteka (Arterfak Project) es la fuente prevista para el logo:
 * display, bouncy y con carácter. No está en Google Fonts y su licencia
 * es comercial, así que el sitio usa Chewy como sustituta.
 * Para pasar a Motteka, guarda la webfont con licencia en public/fonts/
 * y cambia este bloque por next/font/local. El detalle está en el README.
 */
const raleway = Raleway({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-raleway",
});

const chewy = Chewy({
  subsets: ["latin"],
  weight: "400",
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
    <html lang="es" className={`${raleway.variable} ${chewy.variable}`}>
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
