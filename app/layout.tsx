import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Header from "../components/Header";
import Footer from "../components/Footer";
import Analytics from "../components/Analytics";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Tusonge — Let's Move Forward",
  description:
    "Tusonge is building a clip-on powered front wheel that turns a manual wheelchair into a powered one, designed in Nairobi for Kenyan roads.",
  metadataBase: new URL("https://tusonge.co.ke"),
  // Each page sets its own canonical URL. A canonical set here would be
  // inherited by every page and point them all at the home page.
  openGraph: {
    title: "Tusonge — Let's Move Forward",
    description:
      "A clip-on powered front wheel for manual wheelchairs, in development in Nairobi. Not for sale and not yet tested with riders.",
    siteName: "Tusonge",
    type: "website",
    locale: "en_KE",
  },
  twitter: {
    card: "summary_large_image",
    title: "Tusonge — Let's Move Forward",
    description:
      "A clip-on powered front wheel for manual wheelchairs, in development in Nairobi.",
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
        className={`${geistSans.variable} ${geistMono.variable} antialiased bg-background text-foreground`}
      >
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:absolute focus:top-0 focus:left-0 focus:m-4 focus:rounded focus:bg-foreground focus:text-background focus:px-3 focus:py-2"
        >
          Skip to content
        </a>
        <Header />
        <main id="main" className="min-h-[70vh]">
          {children}
        </main>
        <Footer />
        {/* Google Analytics loads only after the visitor agrees. */}
        <Analytics />
      </body>
    </html>
  );
}
