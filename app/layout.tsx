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
  title: "AI Print on Demand - Turn AI Art into Real Products",
  description: "Create stunning AI artwork and instantly transform it into physical products. T-shirts, mugs, posters, phone cases and more. Zero inventory, maximum creativity. Start your print-on-demand business today.",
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
