import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { SessionProvider } from "./components/SessionProvider";
import MainNavigation from "@/components/navigation/MainNavigation";
import Breadcrumbs from "@/components/navigation/Breadcrumbs";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "DreamBeesArt - AI-Powered Mood Board Creator",
  description: "Curate stunning mood boards with AI-generated designs to inspire your product mockups. Colors, textures, patterns, and concepts — fuel your creativity with endless visual inspiration.",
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
        <SessionProvider>
          <MainNavigation />
          <Breadcrumbs />
          {children}
        </SessionProvider>
      </body>
    </html>
  );
}
