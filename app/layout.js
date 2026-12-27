import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { ShopProvider } from "@/context/ShopContext";
import { ServicesProvider } from "@/context/ServicesContext";
import AppShell from "@/components/AppShell";
import { BRAND } from "@/lib/brand";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata = {
  title: `${BRAND} | Beauty & Wellness Booking`,
  description: "Beauty and wellness service catalog and booking flow",
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      data-scroll-behavior="smooth"
      className={`${geistSans.variable} ${geistMono.variable}`}
    >
      <body>
        <ShopProvider>
          <ServicesProvider>
            <AppShell>{children}</AppShell>
          </ServicesProvider>
        </ShopProvider>
      </body>
    </html>
  );
}