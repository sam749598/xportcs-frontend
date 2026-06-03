import type { Metadata } from "next";
import { Playfair_Display, DM_Sans, DM_Mono } from "next/font/google";
import { Toaster } from "react-hot-toast";
import "./globals.css";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-playfair",
  display: "swap",
  weight: ["400", "500", "600", "700"],
});

const dmSans = DM_Sans({
  subsets: ["latin"],
  variable: "--font-dm-sans",
  display: "swap",
  weight: ["300", "400", "500", "600"],
});

const dmMono = DM_Mono({
  subsets: ["latin"],
  variable: "--font-dm-mono",
  display: "swap",
  weight: ["400", "500"],
});

export const metadata: Metadata = {
  title: {
    default: "Creative Solution | Trusted Bangladesh Export Agency",
    template: "%s | Creative Solution — xportcs",
  },
  description:
    "Creative Solution (xportcs) is a Bangladesh-based export agency built on honesty, commitment, and reliability. We connect international buyers with premium Bangladeshi products.",
  keywords: [
    "Bangladesh export agency",
    "export from Bangladesh",
    "Bangladeshi products",
    "reliable export partner",
    "xportcs",
    "Creative Solution Bangladesh",
  ],
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://xportcs.com",
    siteName: "Creative Solution",
    title: "Creative Solution | Trusted Bangladesh Export Agency",
    description:
      "Honest. Committed. Reliable. Your trusted source for Bangladeshi exports.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Creative Solution | Bangladesh Export Agency",
    description: "Honest. Committed. Reliable. Your trusted export partner.",
  },
  metadataBase: new URL("https://xportcs.com"),
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`${playfair.variable} ${dmSans.variable} ${dmMono.variable}`}
    >
      <body>
        <Navbar />
        <main>{children}</main>
        <Footer />
        <Toaster
          position="top-right"
          toastOptions={{
            style: {
              fontFamily: "var(--font-dm-sans)",
              fontSize: "14px",
              borderRadius: "4px",
            },
            success: {
              iconTheme: { primary: "#e8a020", secondary: "#fff" },
            },
          }}
        />
      </body>
    </html>
  );
}
