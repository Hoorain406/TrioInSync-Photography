import type { Metadata } from "next";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { FavoritesProvider } from "@/components/FavoritesProvider";

export const metadata: Metadata = {
  title: { default: "TrioInSync Photography — Stories in Every Frame", template: "%s | TrioInSync Photography" },
  description: "A warm, editorial photography portfolio for portraits, weddings, fashion, travel, nature, and meaningful gatherings."
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body><FavoritesProvider><Navbar /><main>{children}</main><Footer /></FavoritesProvider></body></html>;
}