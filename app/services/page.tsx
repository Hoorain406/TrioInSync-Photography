import type { Metadata } from "next";
import { Suspense } from "react";
import Container from "@/components/Container";
import SectionHeading from "@/components/SectionHeading";
import ServiceCard, { type Service } from "@/components/ServiceCard";
import BookingForm from "@/components/BookingForm";
import ServicesBooking from "@/components/ServicesBooking";

export const metadata: Metadata = { title: "Services", description: "Explore photography services and request a session with TrioInSync Photography." };

const services: Service[] = [
  { number: "01", title: "Portrait & personal branding", description: "A relaxed session that lets your personality lead, whether for yourself, your work, or a new chapter.", includes: ["Planning call", "Up to 90 minutes", "Curated edited gallery"], price: "From PKR 18,000" },
  { number: "02", title: "Wedding stories", description: "A thoughtful, documentary approach to the people, details, and feelings that make your day yours.", includes: ["Timeline consultation", "Coverage options", "Private online gallery"], price: "From PKR 85,000" },
  { number: "03", title: "Fashion & editorial", description: "Intentional imagery for designers, creatives, and brands with a point of view.", includes: ["Creative direction", "Moodboard planning", "Usage discussed per brief"], price: "Custom quote" },
  { number: "04", title: "Travel & lifestyle", description: "A visual story of a place, a journey, or the everyday details that deserve a closer look.", includes: ["Location planning", "Half-day options", "Edited digital collection"], price: "From PKR 35,000" },
  { number: "05", title: "Events & gatherings", description: "Warm, unobtrusive documentation of the people and atmosphere in the room.", includes: ["Event planning notes", "Flexible coverage", "Edited highlights"], price: "From PKR 25,000" }
];

export default function ServicesPage() {
  return <section className="page-section section-cream"><Container><div className="page-intro"><SectionHeading eyebrow="WHAT WE DO" title="Stories, thoughtfully told." description="Every project begins with a conversation. Here are a few ways we can make something meaningful together." /><span className="intro-note">THE STUDIO<br />SERVICES</span></div>
    <div className="services-grid">{services.map(service => <ServiceCard key={service.number} service={service} />)}</div>
    <section className="booking-section" id="booking"><div className="booking-intro"><p className="eyebrow">YOUR STORY STARTS HERE</p><h2>Let’s make a plan.</h2><p>Share a few details and we’ll imagine the possibilities together. This demo form shows a local confirmation only.</p></div><Suspense fallback={<div className="form-card">Loading booking form…</div>}><ServicesBooking /></Suspense></section>
  </Container></section>;
}