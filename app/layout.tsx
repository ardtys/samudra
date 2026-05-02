import type { Metadata, Viewport } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import "maplibre-gl/dist/maplibre-gl.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  weight: ["300", "500", "700"],
  display: "swap",
});

const jetbrains = JetBrains_Mono({
  variable: "--font-mono",
  subsets: ["latin"],
  weight: ["400", "500"],
  display: "swap",
});

const TITLE = "Samudra · The digital twin for maritime trust";
const DESCRIPTION =
  "Samudra fuses electronic Bills of Lading with IoT telemetry on-chain. Automatically detects cargo tampering during inter-island maritime transit in Indonesia.";

// Resolves absolute URLs for OG / Twitter images:
//   • Vercel preview / prod: VERCEL_URL is set automatically.
//   • Override via NEXT_PUBLIC_SITE_URL when running behind a custom domain.
//   • Local dev: falls back to localhost.
const baseUrl =
  process.env.NEXT_PUBLIC_SITE_URL ??
  (process.env.VERCEL_URL
    ? `https://${process.env.VERCEL_URL}`
    : "http://localhost:3000");

export const metadata: Metadata = {
  metadataBase: new URL(baseUrl),
  title: TITLE,
  description: DESCRIPTION,
  applicationName: "Samudra",
  authors: [{ name: "Samudra" }],
  keywords: [
    "Samudra",
    "eBL",
    "electronic bill of lading",
    "IoT",
    "telemetry",
    "smart contract",
    "maritime",
    "Indonesia",
    "cold chain",
    "container twin",
    "parametric insurance",
  ],
  robots: {
    index: true,
    follow: true,
  },
  openGraph: {
    type: "website",
    siteName: "Samudra",
    title: TITLE,
    description: DESCRIPTION,
    locale: "en_US",
    images: [
      {
        url: "/samudra-logo.png",
        width: 512,
        height: 512,
        alt: "Samudra",
      },
    ],
  },
  twitter: {
    card: "summary",
    title: TITLE,
    description: DESCRIPTION,
    images: ["/samudra-logo.png"],
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
  themeColor: "#FAFAFA",
  colorScheme: "light",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${jetbrains.variable} h-full antialiased`}
    >
      <body className="min-h-full bg-bg text-fg">{children}</body>
    </html>
  );
}
