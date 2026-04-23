import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import CursorGlow from "@/components/ui/CursorGlow";
import NoiseOverlay from "@/components/ui/NoiseOverlay";
import Navbar from "@/components/ui/Navbar";
import Footer from "@/components/ui/Footer";
import GlobalDustAnimation from "@/components/ui/GlobalDustAnimation";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Elicius Energy | Deep Tech Innovation",
  description:
    "Any Industry.. Any Process.. We make it happen.. with Custom Industrial IoT, AI-driven systems, and advanced electrochemical innovation.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark scroll-smooth">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased min-h-screen text-foreground`}
      >
        {/* Global background animation — behind everything */}
        <GlobalDustAnimation />
        <NoiseOverlay />
        <CursorGlow />
        <Navbar />
        <div className="relative z-10 pt-16">{children}</div>
        <Footer />
      </body>
    </html>
  );
}
