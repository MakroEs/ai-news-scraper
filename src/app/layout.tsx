import type { Metadata } from "next";
import { Inter, Outfit } from "next/font/google";
import Header from "@/components/Header";
import Providers from "@/components/Providers";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: 'swap',
});

const outfit = Outfit({
  variable: "--font-outfit",
  subsets: ["latin"],
  display: 'swap',
});

export const metadata: Metadata = {
  title: "Gündem | Yapay Zekâ & Teknoloji Haberleri",
  description: "YZ ekosisteminden en son haberler, analizler ve teknoloji dünyasındaki son dakika gelişmeleri.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="tr">
      <body
        className={`${inter.variable} ${outfit.variable} antialiased bg-background text-foreground`}
      >
        <Providers>
          <Header />
          <div className="pt-16 md:pt-20">
            {children}
          </div>
        </Providers>
      </body>
    </html>
  );
}
