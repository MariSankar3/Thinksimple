import { Outfit, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";

const outfit = Outfit({
  subsets: ["latin"],
  variable: "--font-outfit",
  display: "swap",
});

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-jakarta",
  display: "swap",
});

export const metadata = {
  metadataBase: new URL("https://thinksimple.agency"),
  title: "Thinksimple | Premium Custom Websites for Just ₹3,000",
  description: "Get a stunning, high-converting, lightning-fast, and fully responsive custom website built for your business. No templates, no hidden fees, just pure performance.",
  keywords: [
    "website design agency",
    "cheap website making",
    "affordable web development",
    "single page website",
    "premium web design",
    "custom business websites",
    "responsive web development India",
    "Thinksimple web agency",
    "website making 3000 rupees"
  ],
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: "Thinksimple | Premium Custom Websites for Just ₹3,000",
    description: "Get a stunning, high-converting, lightning-fast, and fully responsive custom website built for your business.",
    url: "https://thinksimple.agency",
    siteName: "Thinksimple Agency",
    locale: "en_IN",
    type: "website",
    images: [
      {
        url: "/assets/portfolio-1.png",
        width: 1200,
        height: 630,
        alt: "Thinksimple Web Agency Portfolio Preview",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Thinksimple | Premium Custom Websites for Just ₹3,000",
    description: "Get a stunning, high-converting, lightning-fast, and fully responsive custom website built for your business.",
    images: ["/assets/portfolio-1.png"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  icons: {
    icon: "/logo2.png",
    apple: "/logo2.png",
  },
};

export default function RootLayout({ children }) {
  // JSON-LD structured schema data for SEO
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "WebDesignCompany",
    "name": "Thinksimple",
    "url": "https://thinksimple.agency",
    "logo": "https://thinksimple.agency/logo.png",
    "image": "https://thinksimple.agency/assets/portfolio-1.png",
    "description": "Premium custom website development agency offering single-page responsive websites starting at just ₹3,000.",
    "address": {
      "@type": "PostalAddress",
      "addressCountry": "IN"
    },
    "priceRange": "INR 3000 - 15000",
    "offers": {
      "@type": "Offer",
      "price": "3000.00",
      "priceCurrency": "INR",
      "priceValidUntil": "2027-12-31",
      "availability": "https://schema.org/InStock",
      "url": "https://thinksimple.agency#pricing"
    },
    "areaServed": "Worldwide",
    "sameAs": [
      "https://github.com/thinksimple",
      "https://twitter.com/thinksimple"
    ]
  };

  return (
    <html lang="en" className={`${outfit.variable} ${jakarta.variable}`}>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body>{children}</body>
    </html>
  );
}
