
import type { Metadata } from "next";
import { Outfit, DM_Sans } from "next/font/google";
import { Providers } from "@/components/Providers";
import Navbar from "@/components/Navbar";
import "./globals.css"; 



const outfit = Outfit({
  subsets: ["latin"],
  variable: "--font-outfit",
  display: "swap",
});

const dmSans = DM_Sans({
  subsets: ["latin"],
  variable: "--font-dm-sans",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Shop — E-commerce",
  description: "Curated products, no backend.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  // `children` will be the page component for the current route
  return (
    <html lang="en" className={`${outfit.variable} ${dmSans.variable}`}>
      <body>
       
        <Providers>
          <div className="min-h-screen flex flex-col">
            
            <Navbar />
          
            <main className="flex-1">{children}</main>
          </div>
        </Providers>
      </body>
    </html>
  );
}
