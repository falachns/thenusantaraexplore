import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import { Poppins } from "next/font/google";
import { Analytics } from "@vercel/analytics/next";
import { MotionProvider } from "@/components/providers/MotionProvider";
import { CookieBanner } from "@/components/sections/CookieBanner";
import "./globals.css";

const roseAngle = localFont({
  src: "./fonts/rose-angel.woff2",
  weight: "400",
  style: "normal",
  variable: "--font-display",
  display: "swap",
});

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  style: ["normal", "italic"],
  variable: "--font-sans",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://thenusantaraexplore.vercel.app"),
  title: {
    default: "The Nusantara Explorer | Luxury Cultural Rail by KAI",
    template: "%s | The Nusantara Explorer",
  },
  description:
    "Quiet luxury rooted in Nusantara culture. Discover PT Kereta Api Indonesia's premier tourist train featuring Compact, Advance, and Signature cabins across Java.",
  keywords: [
    "The Nusantara Explorer",
    "KAI Luxury Train",
    "PT Kereta Api Indonesia",
    "Luxury Rail Indonesia",
    "Batik Kawung Train",
    "Signature Class",
  ],
  openGraph: {
    title: "The Nusantara Explorer | Luxury Cultural Rail by KAI",
    description:
      "Quiet luxury rooted in Nusantara culture. Explore Compact, Advance, and Signature cabins and plan your rail journey across Java.",
    type: "website",
    locale: "en_ID",
    url: "https://thenusantaraexplore.vercel.app",
    siteName: "The Nusantara Explorer",
  },
  twitter: {
    card: "summary_large_image",
    title: "The Nusantara Explorer | Luxury Cultural Rail by KAI",
    description:
      "Quiet luxury rooted in Nusantara culture. PT Kereta Api Indonesia's inaugural cruise on rails.",
  },
};

export const viewport: Viewport = {
  themeColor: "#103B32",
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${roseAngle.variable} ${poppins.variable}`}
    >
      <body className="min-h-dvh antialiased">
        <a
          href="#main-content"
          className="sr-only rounded-md bg-[#F0F0EF] px-4 py-2.5 text-sm font-medium text-[#103B32] shadow-lg focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50"
        >
          Skip to main content
        </a>
        <MotionProvider>
          {children}
          <CookieBanner />
        </MotionProvider>
        <Analytics />
      </body>
    </html>
  );
}
