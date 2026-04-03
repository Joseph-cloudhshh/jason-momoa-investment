"use client"

import { Navbar } from "@/components/navbar"
import { Hero } from "@/components/hero"
import { AboutSection } from "@/components/about-section"
import { InvestmentOpportunities } from "@/components/investment-opportunities"
import { TeamSection } from "@/components/team-section"
import { InvestorsSection } from "@/components/investors-section"
import { TrustSection } from "@/components/trust-section"
import { NewsletterSection } from "@/components/newsletter-section"
import { SupportSection } from "@/components/support-section"
import { Footer } from "@/components/footer"

export default function HomePage() {
  return (
    <main className="min-h-screen bg-[#0A0A0A]">
      <Navbar />
      <Hero />
      <AboutSection />
      <InvestmentOpportunities />
      <TeamSection />
      <InvestorsSection />
      <TrustSection />
      <NewsletterSection />
      <SupportSection />
      <Footer />
    </main>
  )
}
