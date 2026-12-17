import type { Metadata } from "next";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  icons: {"icon":"/minematelferti.png"},

  title: "minematelferti",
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
        <div data-domain-logo="true" style={{padding:"8px clamp(12px, 4vw, 56px)",borderBottom:"1px solid #d9dde3",background:"#fbfcfd",color:"#161d25"}}><a href="/" aria-label="minematelferti.com home" style={{display:"inline-flex",alignItems:"center",gap:8,color:"inherit",fontWeight:700,textDecoration:"none"}}><img src="/minematelferti.png" alt="" width="32" height="32" style={{objectFit:"contain"}} />minematelferti.com</a></div>
        
        <Header />
        <main className="min-h-screen pt-[104px]">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}
