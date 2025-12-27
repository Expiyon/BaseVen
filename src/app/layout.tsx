import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { Providers } from "./providers";
import { FarcasterProvider } from "./farcaster-provider";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "BaseVen | On-chain Event Ticketing",
  description: "Farcaster-native event ticketing on Base. Create, buy, and attend events with on-chain proof.",
  openGraph: {
    title: "BaseVen | On-chain Event Ticketing",
    description: "Farcaster-native event ticketing on Base. Create, buy, and attend events with on-chain proof.",
    type: "website",
  },
  other: {
    "fc:frame": "vNext",
    "fc:frame:image": "https://baseven.xyz/og-image.png",
    "fc:frame:button:1": "Explore Events",
    "fc:frame:button:2": "Create Event",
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
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        <Providers>
          <FarcasterProvider>
            {children}
          </FarcasterProvider>
        </Providers>
      </body>
    </html>
  );
}
