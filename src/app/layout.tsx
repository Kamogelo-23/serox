import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Header from "@/components/common/Header";
import Footer from "@/components/common/Footer";

const geistSans = Geist({
  variable: "--font-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Serox Tradings - Electrical & Solar Solutions",
  description:
    "Professional electrical, solar, and power system services. Industrial expertise. Safety-certified. Available 24/7.",
  keywords:
    "electrical services, solar solutions, power systems, transformers, renewable energy",
  authors: [{ name: "Serox Tradings" }],
  openGraph: {
    title: "Serox Tradings - Electrical & Solar Solutions",
    description: "Professional electrical and solar services with industrial expertise",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className={`${geistSans.variable} ${geistMono.variable} bg-dark text-text-light font-sans`}>
        <Header />
        <main className="min-h-screen">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
