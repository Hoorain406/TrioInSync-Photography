import type { Metadata } from "next";
import Container from "@/components/Container";
import SectionHeading from "@/components/SectionHeading";
import PortfolioExplorer from "@/components/PortfolioExplorer";
import { photos } from "@/data/photos";

export const metadata: Metadata = { title: "Portfolio", description: "Browse the complete TrioInSync photography portfolio by category, search, and sort." };

export default function PortfolioPage() {
  return <section className="page-section section-cream"><Container><div className="page-intro"><SectionHeading eyebrow="THE PORTFOLIO" title="A collection of moments." description="Every frame holds a feeling. Explore portraits, celebrations, places, and everything in between." /><span className="intro-note">SELECTED WORK<br />2023 — 2026</span></div><PortfolioExplorer photos={photos} /></Container></section>;
}