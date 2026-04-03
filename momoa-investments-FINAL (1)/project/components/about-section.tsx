"use client"

import { motion, useInView } from "framer-motion"
import { useRef } from "react"
import { Waves, Mountain, Heart, Compass } from "lucide-react"

const values = [
  {
    icon: Waves,
    title: "Ocean Conservation",
    description: "Protecting marine ecosystems and promoting sustainable ocean practices.",
  },
  {
    icon: Mountain,
    title: "Environmental Restoration",
    description: "Investing in projects that heal and restore our natural world.",
  },
  {
    icon: Heart,
    title: "Indigenous Culture",
    description: "Honoring and supporting indigenous communities and their traditions.",
  },
  {
    icon: Compass,
    title: "Authentic Craftsmanship",
    description: "Championing artisans and sustainable production methods.",
  },
]

export function AboutSection() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })

  return (
    <section id="about" className="relative py-24 md:py-32 overflow-hidden">
      {/* Background decoration */}
      <div className="absolute top-0 right-0 w-1/2 h-full bg-gradient-to-l from-[#D4AF37]/3 to-transparent" />
      <div className="absolute bottom-0 left-0 w-1/3 h-1/2 bg-gradient-to-tr from-[#C9A66B]/3 to-transparent" />
      
      <div ref={ref} className="container mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left - Profile Card */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            {/* Main profile card */}
            <div className="relative glass-panel rounded-3xl p-8 md:p-10">
              {/* Decorative elements */}
              <div className="absolute -top-4 -left-4 w-24 h-24 bg-[#D4AF37]/10 rounded-full blur-2xl" />
              <div className="absolute -bottom-4 -right-4 w-32 h-32 bg-[#C9A66B]/10 rounded-full blur-3xl" />
              
              {/* Avatar placeholder */}
              <div className="relative mb-8">
                <div className="w-32 h-32 md:w-40 md:h-40 rounded-2xl bg-gradient-to-br from-[#D4AF37] via-[#C9A66B] to-[#8B7355] flex items-center justify-center mx-auto overflow-hidden">
                  <span className="text-5xl md:text-6xl font-bold text-[#0A0A0A]/30">JM</span>
                </div>
                <div className="absolute -bottom-2 left-1/2 -translate-x-1/2 px-4 py-1 rounded-full bg-gradient-to-r from-[#D4AF37] to-[#C9A66B] text-xs font-semibold text-[#0A0A0A]">
                  Founder & Visionary
                </div>
              </div>

              <h3 className="text-2xl md:text-3xl font-bold text-[#F5F5F5] text-center mb-4">
                Jason Momoa
              </h3>
              
              <p className="text-[#F5F5F5]/60 text-center leading-relaxed">
                Actor, environmentalist, and passionate advocate for sustainable living and indigenous cultures.
              </p>

              {/* Stats row */}
              <div className="grid grid-cols-3 gap-4 mt-8 pt-8 border-t border-[#D4AF37]/20">
                <div className="text-center">
                  <div className="text-xl font-bold text-[#D4AF37]">15+</div>
                  <div className="text-xs text-[#F5F5F5]/40 uppercase tracking-wider">Years</div>
                </div>
                <div className="text-center">
                  <div className="text-xl font-bold text-[#D4AF37]">$50M+</div>
                  <div className="text-xs text-[#F5F5F5]/40 uppercase tracking-wider">Invested</div>
                </div>
                <div className="text-center">
                  <div className="text-xl font-bold text-[#D4AF37]">38+</div>
                  <div className="text-xs text-[#F5F5F5]/40 uppercase tracking-wider">Projects</div>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Right - Content */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#D4AF37]/10 border border-[#D4AF37]/30 mb-6">
              <span className="text-xs font-medium text-[#D4AF37] uppercase tracking-wider">About</span>
            </div>
            
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-[#F5F5F5] mb-6 leading-tight">
              About <span className="gradient-text">Jason Momoa</span>
            </h2>
            
            <div className="space-y-4 text-[#F5F5F5]/60 leading-relaxed mb-8">
              <p>
                More than an actor, Jason Momoa embodies a deep reverence for nature, a commitment 
                to indigenous cultures, and an unwavering spirit of creative independence.
              </p>
              <p>
                His roots in the pristine waters of Hawaii instilled in him a powerful ethos: to 
                protect what we love and build a future rooted in authenticity and balance.
              </p>
              <p>
                <strong className="text-[#F5F5F5]">Momoa Investments</strong> is the living extension of this ethos. 
                It curates ventures focused on environmental restoration, sustainable innovation, and craftsmanship.
              </p>
              <p className="text-[#C9A66B] font-medium">
                Here, investing becomes more than financial - it becomes a contribution to a meaningful legacy.
              </p>
            </div>

            {/* Values grid */}
            <div className="grid grid-cols-2 gap-4">
              {values.map((value, index) => (
                <motion.div
                  key={value.title}
                  initial={{ opacity: 0, y: 20 }}
                  animate={isInView ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.5, delay: 0.4 + index * 0.1 }}
                  className="glass-panel rounded-xl p-4 group hover:glow-gold transition-all duration-300"
                >
                  <div className="w-10 h-10 rounded-lg bg-[#D4AF37]/10 flex items-center justify-center mb-3 group-hover:bg-[#D4AF37]/20 transition-colors">
                    <value.icon className="w-5 h-5 text-[#D4AF37]" />
                  </div>
                  <h4 className="font-semibold text-[#F5F5F5] text-sm mb-1">{value.title}</h4>
                  <p className="text-xs text-[#F5F5F5]/40 leading-relaxed">{value.description}</p>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
