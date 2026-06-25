import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { CartProvider } from "@/context/CartContext";
import ProgressBar from "@/components/ProgressBar";
import FloatingContact from "@/components/FloatingContact"; // 1. Import komponen baru di sini
import { Suspense } from "react";

const geistSans = Geist({ variable: "--font-geist-sans", subsets: ["latin"] });
const geistMono = Geist_Mono({ variable: "--font-geist-mono", subsets: ["latin"] });

export const metadata: Metadata = { title: "MD STORE", description: "E-Commerce" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col">
        <CartProvider>
          <Suspense fallback={null}>
            <ProgressBar />
          </Suspense>
          
          {children}

          {/* 2. Taruh di sini agar melayang di seluruh page website */}
          <FloatingContact />
        </CartProvider>
      </body>
    </html>
  );
}