"use client"

import { motion } from "framer-motion"
import Link from "next/link"
import { Waves, Twitter, Instagram, Linkedin, Youtube, Facebook, ArrowUpRight } from "lucide-react"

const footerSections = [
  {
    title: "Quick Links",
    links: [
      { name: "About Jason", href: "#about" },
      { name: "Investment Opportunities", href: "#opportunities" },
      { name: "Your Portfolio", href: "/portfolio" },
      { name: "Donate & Support", href: "/donate" },
      { name: "FAQ", href: "/faq" },
    ],
  },
  {
    title: "Investor Relations",
    links: [
      { name: "Investor Dashboard", href: "/dashboard" },
      { name: "Performance Reports", href: "/reports" },
      { name: "Tax Documents", href: "/tax" },
      { name: "Annual Meetings", href: "/meetings" },
      { name: "Press Releases", href: "/press" },
    ],
  },
  {
    title: "Security",
    links: [
      { name: "Privacy Policy", href: "/privacy" },
      { name: "Terms of Service", href: "/terms" },
      { name: "SEC Disclosures", href: "/disclosures" },
      { name: "Cookie Policy", href: "/cookies" },
      { name: "Data Protection", href: "/data-protection" },
    ],
  },
  {
    title: "Contact",
    links: [
      { name: "Support Center", href: "#support" },
      { name: "Media Inquiries", href: "/media" },
      { name: "Partnerships", href: "/partnerships" },
      { name: "Careers", href: "/careers" },
      { name: "Office Locations", href: "/locations" },
    ],
  },
]

const socialLinks = [
  { icon: Twitter, href: "https://twitter.com", label: "Twitter" },
  { icon: Instagram, href: "https://instagram.com", label: "Instagram" },
  { icon: Linkedin, href: "https://linkedin.com", label: "LinkedIn" },
  { icon: Youtube, href: "https://youtube.com", label: "YouTube" },
  { icon: Facebook, href: "https://facebook.com", label: "Facebook" },
]

export function Footer() {
  return (
    <footer className="relative bg-[#0B1F2A] border-t border-[#F8FAFC]/10">
      {/* Main Footer */}
      <div className="container mx-auto px-6 py-16">
        <div className="grid lg:grid-cols-6 gap-12">
          {/* Brand Column */}
          <div className="lg:col-span-2">
            <Link href="/" className="flex items-center gap-3 mb-6 group">
              <div className="w-12 h-12 rounded-xl bg-[#1E6F5C] flex items-center justify-center group-hover:glow-green transition-all duration-300">
                <Waves className="w-6 h-6 text-[#F8FAFC]" />
              </div>
              <div className="flex flex-col">
                <span className="text-xl font-bold text-[#F8FAFC]">Momoa</span>
                <span className="text-xs uppercase tracking-[0.2em] text-[#1E6F5C]">Investments</span>
              </div>
            </Link>
            
            <p className="text-[#F8FAFC]/60 text-sm leading-relaxed mb-6 max-w-xs">
              Building a sustainable future through purposeful investments in nature, 
              craft, and community. Join us in making a meaningful impact.
            </p>

            {/* Social Links */}
            <div className="flex items-center gap-3">
              {socialLinks.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 rounded-lg bg-[#1E6F5C]/10 flex items-center justify-center hover:bg-[#1E6F5C]/20 hover:scale-105 transition-all duration-300"
                  aria-label={social.label}
                >
                  <social.icon className="w-4 h-4 text-[#F8FAFC]/70" />
                </a>
              ))}
            </div>
          </div>

          {/* Link Columns */}
          {footerSections.map((section) => (
            <div key={section.title}>
              <h4 className="font-semibold text-[#F8FAFC] mb-4 text-sm uppercase tracking-wider">
                {section.title}
              </h4>
              <ul className="space-y-3">
                {section.links.map((link) => (
                  <li key={link.name}>
                    <Link
                      href={link.href}
                      className="text-sm text-[#F8FAFC]/50 hover:text-[#1E6F5C] transition-colors duration-200 flex items-center gap-1 group"
                    >
                      {link.name}
                      <ArrowUpRight className="w-3 h-3 opacity-0 -translate-y-0.5 group-hover:opacity-100 group-hover:translate-y-0 transition-all" />
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-[#F8FAFC]/10">
        <div className="container mx-auto px-6 py-6">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <div className="text-sm text-[#F8FAFC]/40">
              &copy; 2026 Momoa Investments. All rights reserved.
            </div>
            
            <div className="flex items-center gap-2 text-sm text-[#F8FAFC]/40">
              <span className="w-1.5 h-1.5 rounded-full bg-[#1E6F5C]" />
              <span>Nature</span>
              <span className="w-1.5 h-1.5 rounded-full bg-[#EDE6DA]" />
              <span>Craft</span>
              <span className="w-1.5 h-1.5 rounded-full bg-[#1E6F5C]" />
              <span>Community</span>
            </div>

            <div className="flex items-center gap-4 text-xs text-[#F8FAFC]/30">
              <Link href="/privacy" className="hover:text-[#F8FAFC]/60 transition-colors">Privacy</Link>
              <Link href="/terms" className="hover:text-[#F8FAFC]/60 transition-colors">Terms</Link>
              <Link href="/cookies" className="hover:text-[#F8FAFC]/60 transition-colors">Cookies</Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}
