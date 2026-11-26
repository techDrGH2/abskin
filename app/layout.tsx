import type { Metadata } from "next";
import Link from "next/link";
import { Phone } from "lucide-react";
import { Fraunces, Inter_Tight } from "next/font/google";
import "./globals.css";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { JsonLd } from "@/components/shared/JsonLd";
import { clinicGraph } from "@/lib/structured-data";
import { site } from "@/lib/site";

const interTight = Inter_Tight({ subsets: ["latin"], variable: "--font-inter-tight" });
const fraunces = Fraunces({ subsets: ["latin"], variable: "--font-fraunces" });

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: "AB Skin Clinic | Dermatologist in KPHB and Manikonda",
    template: "%s | AB Skin Clinic",
  },
  description: site.description,
  applicationName: site.name,
  icons: {
    icon: [{ url: "/icon.png", type: "image/png", sizes: "32x32" }],
    apple: [{ url: "/apple-icon.png", sizes: "180x180" }],
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body className={`${interTight.variable} ${fraunces.variable} antialiased`}>
        <a href="#main" className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50 focus:bg-white focus:px-3 focus:py-2">
          Skip to content
        </a>
        <JsonLd data={clinicGraph()} />
        <Header />
        <main id="main">{children}</main>
        <Footer />
        <div className="fixed right-4 bottom-4 z-30 flex items-center gap-2">
          <Link
            href={site.bookingUrl}
            target="_blank"
            rel="noreferrer"
            className="inline-flex min-h-12 items-center rounded-full bg-teal px-5 text-sm font-semibold text-white shadow-lg shadow-teal/30"
          >
            Book appointment
          </Link>
          <a
            href="tel:+919494946701"
            aria-label="Call AB Skin Clinic on 94949 46701"
            className="inline-flex h-12 w-12 items-center justify-center rounded-full bg-teal-dark text-white shadow-lg"
          >
            <Phone size={18} aria-hidden="true" />
          </a>
        </div>
      </body>
    </html>
  );
}
