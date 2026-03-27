import type { Metadata } from "next";
import { Press_Start_2P, Share_Tech_Mono } from "next/font/google";
import "./globals.css";

const pressStart = Press_Start_2P({
  weight: "400",
  variable: "--font-press-start",
  subsets: ["latin"],
  display: "swap",
});

const shareTech = Share_Tech_Mono({
  weight: "400",
  variable: "--font-share-tech",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "TruthLens — See what was said. See what actually happened.",
  description:
    "An interactive platform comparing Donald Trump's public statements with real-world outcomes.",
  openGraph: {
    title: "TruthLens",
    description: "See what was said. See what actually happened.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${pressStart.variable} ${shareTech.variable} h-full`}
    >
      <body className="min-h-full bg-[#0a0a0f] text-[#e0e0ff]">{children}</body>
    </html>
  );
}
