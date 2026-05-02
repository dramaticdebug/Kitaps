import type { Metadata } from "next";
import "./globals.css";
import StarBackground from "@/components/StarBackground";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  title: "Korkak Şair & Müzeyyen | Kitap Platformu",
  description: "Korkak Şair ve Müzeyyen'in edebi dünyasına adım atın. Kitaplar, öneriler ve daha fazlası.",
  keywords: ["kitap", "şiir", "edebiyat", "Korkak Şair", "Müzeyyen"],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="tr">
      <body className="antialiased">
        <StarBackground />
        <div className="page-gradient" />
        <Navbar />
        <main className="relative z-10 min-h-screen">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}
