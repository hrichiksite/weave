import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Weave — Build a LoRa Mesh Network, Get the Hardware | Hack Club YSWS",
  description:
    "Ship a working Meshtastic mesh network project and Hack Club will send you a free LoRa radio kit. Open to high school hackers worldwide.",
  openGraph: {
    title: "Weave — Hack Club YSWS",
    description:
      "Build a LoRa mesh network project. Get free Meshtastic hardware. Open to teen hackers worldwide.",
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
      className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      style={{ colorScheme: "light" }}
    >
      <body>{children}</body>
    </html>
  );
}
