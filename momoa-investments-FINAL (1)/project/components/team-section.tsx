"use client"

import { motion, useInView } from "framer-motion"
import { useRef, useState } from "react"
import { ChevronLeft, ChevronRight, Linkedin, Twitter, Star, Users } from "lucide-react"
import { Button } from "@/components/ui/button"

const teamMembers = [
  {
    name: "Jason Momoa",
    role: "Founder & CEO",
    description: "Visionary leader driving sustainable investments and authentic partnerships across global markets.",
    initials: "JM",
    gradient: "from-[#D4AF37] to-[#8B7355]",
    featured: true,
  },
  {
    name: "Blaine Halvorson",
    role: "Investment Buddy & PA",
    description: "Strategic advisor ensuring seamless operations and investor relations with unwavering dedication.",
    initials: "BH",
    gradient: "from-[#C9A66B] to-[#8B7355]",
    featured: false,
  },
  {
    name: "Adria Arjona",
    role: "Vice PA & Caretaker",
    description: "Compassionate leader overseeing community initiatives and stakeholder wellbeing.",
    initials: "AA",
    gradient: "from-[#E8C547] to-[#D4AF37]",
    featured: false,
  },
  {
    name: "Brandt Joel",
    role: "Personal Agent",
    description: "Expert negotiator managing high-value partnerships and exclusive investment opportunities.",
    initials: "BJ",
    gradient: "from-[#8B7355] to-[#5C4D3C]",
    featured: false,
  },
  {
    name: "Coni Momoa",
    role: "No.1 Supporter",
    description: "Heart of the team, inspiring everyone with unwavering belief in our mission and values.",
    initials: "CM",
    gradient: "from-[#D4AF37] to-[#C9A66B]",
    featured: false,
  },
]

export function TeamSection() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })
  const [currentIndex, setCurrentIndex] = useState(0)

  const nextSlide = () => {
    setCurrentIndex((prev) => (prev + 1) % teamMembers.length)
  }

  const prevSlide = () => {
    setCurrentIndex((prev) => (prev - 1 + teamMembers.length) % teamMembers.length)
  }

  const getVisibleMembers = () => {
    const members = []
    for (let i = 0; i < 3; i++) {
      const index = (currentIndex + i) % teamMembers.length
      members.push({ ...teamMembers[index], position: i })
    }
    return members
  }

  return (
    <section id="team" className="relative py-24 md:py-32 overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#0A0A0A] via-[#0A0A0A]/95 to-[#0A0A0A]" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-[#D4AF37]/3 rounded-full blur-3xl" />
      
      <div ref={ref} className="container mx-auto px-6 relative z-10">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#D4AF37]/10 border border-[#D4AF37]/30 mb-6">
            <Users className="w-3 h-3 text-[#D4AF37]" />
            <span className="text-xs font-medium text-[#D4AF37] uppercase tracking-wider">Leadership</span>
          </div>
          
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-[#F5F5F5] mb-4">
            Meet the <span className="gradient-text">Team</span>
          </h2>
          <p className="text-[#F5F5F5]/50 max-w-2xl mx-auto">
            A dedicated team of visionaries, strategists, and passionate advocates united by 
            a common purpose: building a sustainable future.
          </p>
        </motion.div>

        {/* Carousel */}
        <div className="relative max-w-5xl mx-auto">
          {/* Navigation Buttons */}
          <div className="absolute top-1/2 -translate-y-1/2 left-0 -ml-4 md:-ml-12 z-20">
            <Button
              variant="outline"
              size="icon"
              onClick={prevSlide}
              className="w-10 h-10 md:w-12 md:h-12 rounded-full border-[#D4AF37]/30 bg-[#0A0A0A]/80 hover:bg-[#D4AF37]/20 hover:border-[#D4AF37]"
            >
              <ChevronLeft className="w-5 h-5 text-[#F5F5F5]" />
            </Button>
          </div>
          <div className="absolute top-1/2 -translate-y-1/2 right-0 -mr-4 md:-mr-12 z-20">
            <Button
              variant="outline"
              size="icon"
              onClick={nextSlide}
              className="w-10 h-10 md:w-12 md:h-12 rounded-full border-[#D4AF37]/30 bg-[#0A0A0A]/80 hover:bg-[#D4AF37]/20 hover:border-[#D4AF37]"
            >
              <ChevronRight className="w-5 h-5 text-[#F5F5F5]" />
            </Button>
          </div>

          {/* Cards Container */}
          <div className="grid md:grid-cols-3 gap-6 px-4 md:px-0">
            {getVisibleMembers().map((member, idx) => (
              <motion.div
                key={`${member.name}-${idx}`}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={isInView ? { opacity: 1, scale: 1 } : {}}
                transition={{ duration: 0.6, delay: idx * 0.1 }}
                className={`glass-panel rounded-2xl p-6 md:p-8 text-center group hover:glow-gold transition-all duration-300 ${
                  idx === 1 ? "md:scale-105 md:z-10" : "md:opacity-80"
                }`}
              >
                {/* Avatar */}
                <div className="relative inline-block mb-6">
                  <div className={`w-24 h-24 md:w-28 md:h-28 rounded-2xl bg-gradient-to-br ${member.gradient} flex items-center justify-center mx-auto group-hover:scale-105 transition-transform duration-300`}>
                    <span className="text-3xl md:text-4xl font-bold text-[#0A0A0A]/40">{member.initials}</span>
                  </div>
                  {member.featured && (
                    <div className="absolute -top-2 -right-2 w-8 h-8 rounded-full bg-gradient-to-r from-[#D4AF37] to-[#E8C547] flex items-center justify-center">
                      <Star className="w-4 h-4 text-[#0A0A0A] fill-[#0A0A0A]" />
                    </div>
                  )}
                </div>

                {/* Info */}
                <h3 className="text-xl font-bold text-[#F5F5F5] mb-1">{member.name}</h3>
                <p className="text-sm text-[#D4AF37] font-medium mb-4">{member.role}</p>
                <p className="text-sm text-[#F5F5F5]/50 leading-relaxed mb-6">{member.description}</p>

                {/* Social Links */}
                <div className="flex items-center justify-center gap-3">
                  <button className="w-9 h-9 rounded-lg bg-[#D4AF37]/10 flex items-center justify-center hover:bg-[#D4AF37]/20 transition-colors">
                    <Twitter className="w-4 h-4 text-[#C9A66B]" />
                  </button>
                  <button className="w-9 h-9 rounded-lg bg-[#D4AF37]/10 flex items-center justify-center hover:bg-[#D4AF37]/20 transition-colors">
                    <Linkedin className="w-4 h-4 text-[#C9A66B]" />
                  </button>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Dots Indicator */}
          <div className="flex items-center justify-center gap-2 mt-8">
            {teamMembers.map((_, idx) => (
              <button
                key={idx}
                onClick={() => setCurrentIndex(idx)}
                className={`w-2 h-2 rounded-full transition-all duration-300 ${
                  idx === currentIndex
                    ? "w-6 bg-[#D4AF37]"
                    : "bg-[#F5F5F5]/20 hover:bg-[#D4AF37]/40"
                }`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
