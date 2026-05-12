import type { Metadata } from "next";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  title: "Minematelferti | Global Metals, Mining & Fertilizers Analysis",
  description: "Minematelferti is the leading independent source of analysis, prices, and consulting for the global metals, mining, and fertilizer industries.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Outfit:wght@300;400;500;600;700&display=swap" rel="stylesheet" />
      </head>
      <body className="antialiased selection:bg-primary/30">
        <Header />
        <main className="min-h-screen pt-[104px]">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}
