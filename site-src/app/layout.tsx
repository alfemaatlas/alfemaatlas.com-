import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import ScrollToTop from "@/components/ScrollToTop";

// Fonts are self-hosted (same Plus Jakarta Sans and DM Sans, from @fontsource) so builds never depend on Google Fonts.
const jakarta = localFont({
  variable: "--font-jakarta",
  display: "swap",
  src: [
    { path: "./fonts/plus-jakarta-sans-latin-500-normal.woff2", weight: "500", style: "normal" },
    { path: "./fonts/plus-jakarta-sans-latin-600-normal.woff2", weight: "600", style: "normal" },
    { path: "./fonts/plus-jakarta-sans-latin-700-normal.woff2", weight: "700", style: "normal" },
    { path: "./fonts/plus-jakarta-sans-latin-800-normal.woff2", weight: "800", style: "normal" },
  ],
});

const dmSans = localFont({
  variable: "--font-dm-sans",
  display: "swap",
  src: [
    { path: "./fonts/dm-sans-latin-400-normal.woff2", weight: "400", style: "normal" },
    { path: "./fonts/dm-sans-latin-500-normal.woff2", weight: "500", style: "normal" },
    { path: "./fonts/dm-sans-latin-600-normal.woff2", weight: "600", style: "normal" },
    { path: "./fonts/dm-sans-latin-700-normal.woff2", weight: "700", style: "normal" },
  ],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://www.alfemaatlas.com"),
  title: {
    default: "Same-day courier and van delivery from Manchester | Alfema Atlas Ltd",
    template: "%s | Alfema Atlas Ltd",
  },
  description:
    "Alfema Atlas Ltd collects from your door and delivers direct in a dedicated van. Based in Manchester, delivering anywhere in England, Scotland and Wales.",
  alternates: { canonical: "/" },
  icons: { icon: "/favicon.ico", apple: "/apple-touch-icon.png" },
  openGraph: {
    images: ["/og-image.jpg"],
    siteName: "Alfema Atlas Ltd",
    locale: "en_GB",
    type: "website",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-GB" data-scroll-behavior="smooth" className={`${jakarta.variable} ${dmSans.variable}`}>
      <head>
        {/* Staff invite and password-reset links from Supabase land on the home page; send them to the set-password page. */}
        <script
          dangerouslySetInnerHTML={{
            __html:
              "(function(){var h=location.hash;if(/(^#|&)(access_token|error_code)=/.test(h)&&/type=(invite|recovery)|error_code=/.test(h)){location.replace('/tms-set-password'+h)}})();",
          }}
        />
      </head>
      <body className="min-h-screen flex flex-col bg-paper text-ink">
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-full focus:bg-navy focus:px-5 focus:py-3 focus:text-white"
        >
          Skip to content
        </a>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: "{\"@context\": \"https://schema.org\", \"@graph\": [{\"@type\": \"Organization\", \"@id\": \"https://www.alfemaatlas.com/#organization\", \"name\": \"Alfema Atlas Ltd\", \"legalName\": \"ALFEMA ATLAS LTD\", \"alternateName\": [\"Alfema Atlas\"], \"url\": \"https://www.alfemaatlas.com/\", \"logo\": \"https://www.alfemaatlas.com/icon-512.png\", \"image\": \"https://www.alfemaatlas.com/og-image.jpg\", \"description\": \"Alfema Atlas Ltd is a Manchester logistics company providing same-day courier and dedicated van delivery across mainland Britain.\", \"identifier\": {\"@type\": \"PropertyValue\", \"propertyID\": \"Companies House company number\", \"value\": \"17283287\"}, \"address\": {\"@type\": \"PostalAddress\", \"streetAddress\": \"108 Sawmill Court, 3 Murray Street\", \"addressLocality\": \"Manchester\", \"postalCode\": \"M4 6LQ\", \"addressCountry\": \"GB\"}, \"areaServed\": {\"@type\": \"Country\", \"name\": \"United Kingdom\"}, \"email\": \"support@alfemaatlas.com\", \"telephone\": \"+44 7450 607250\", \"contactPoint\": [{\"@type\": \"ContactPoint\", \"contactType\": \"customer service\", \"telephone\": \"+44 7450 607250\", \"email\": \"support@alfemaatlas.com\", \"areaServed\": \"GB\", \"availableLanguage\": \"English\"}, {\"@type\": \"ContactPoint\", \"contactType\": \"customer service\", \"telephone\": \"+44 7481 464570\", \"areaServed\": \"GB\", \"availableLanguage\": \"English\"}]}, {\"@type\": \"WebSite\", \"@id\": \"https://www.alfemaatlas.com/#website\", \"name\": \"Alfema Atlas Ltd\", \"alternateName\": \"Alfema Atlas\", \"url\": \"https://www.alfemaatlas.com/\", \"publisher\": {\"@id\": \"https://www.alfemaatlas.com/#organization\"}}]}" }} />
        <ScrollToTop />
        <Header />
        <main id="main" className="flex-1">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}
