import type { Metadata } from "next";
import { Merriweather, Inter } from "next/font/google";
import "./globals.css";

const merriweather = Merriweather({
  weight: ["300", "400", "700", "900"],
  subsets: ["latin"],
  variable: "--font-heading",
});

const inter = Inter({
  weight: ["300", "400", "500", "600", "700"],
  subsets: ["latin"],
  variable: "--font-body",
});

export const metadata: Metadata = {
  title: {
    default: "The Law Office of Perham Makabi | Immigration Attorneys in Queens & Nassau County",
    template: "%s | Makabi Law",
  },
  description: "Experienced immigration attorneys in Queens, Nassau County, and NYC providing expert legal representation for deportation defense, citizenship, green cards, and business immigration.",
  keywords: ["immigration lawyer", "Queens immigration attorney", "Nassau County immigration", "deportation defense", "citizenship lawyer", "green card attorney", "H-1B visa", "NYC immigration law"],
  authors: [{ name: "The Law Office of Perham Makabi" }],
  creator: "The Law Office of Perham Makabi",
  publisher: "The Law Office of Perham Makabi",
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  openGraph: {
    title: "The Law Office of Perham Makabi | Immigration Attorneys",
    description: "Expert immigration legal services in Queens, Nassau County, and NYC",
    url: "https://www.makabilaw.com",
    siteName: "Makabi Law",
    locale: "en_US",
    type: "website",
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
    icon: [
      { url: "/favicon-16x16.png", sizes: "16x16", type: "image/png" },
      { url: "/favicon-32x32.png", sizes: "32x32", type: "image/png" },
      { url: "/favicon.ico", sizes: "any" },
    ],
    apple: [
      { url: "/apple-touch-icon.png", sizes: "180x180", type: "image/png" },
    ],
    other: [
      { rel: "android-chrome", url: "/android-chrome-192x192.png", sizes: "192x192", type: "image/png" },
      { rel: "android-chrome", url: "/android-chrome-512x512.png", sizes: "512x512", type: "image/png" },
    ],
  },
  manifest: "/site.webmanifest",
  verification: {
    google: "your-google-verification-code",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${merriweather.variable} ${inter.variable} antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
