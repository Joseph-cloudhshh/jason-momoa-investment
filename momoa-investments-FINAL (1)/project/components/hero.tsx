"use client"

import { motion } from "framer-motion"
import { Button } from "@/components/ui/button"
import { ArrowRight, TrendingUp, Users, Leaf, PercentCircle, Sparkles } from "lucide-react"

const stats = [
  {
    icon: TrendingUp,
    value: "$50,000,000+",
    label: "Total Capital Raised",
    delay: 0.2,
  },
  {
    icon: Users,
    value: "14,200+",
    label: "Active Investors",
    delay: 0.4,
  },
  {
    icon: Leaf,
    value: "38+",
    label: "Sustainability Projects",
    delay: 0.6,
  },
  {
    icon: PercentCircle,
    value: "9-14%",
    label: "Average Return",
    delay: 0.8,
  },
]

export function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Steel Gradient Background */}
      <div className="absolute inset-0 z-0">
        <div className="absolute inset-0 bg-gradient-to-br from-[#0A0A0A] via-[#1A1A1A] to-[#0A0A0A]" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0A0A0A] via-transparent to-[#0A0A0A]/50" />
        {/* Subtle gold accent glow */}
        <div className="absolute top-1/4 left-1/4 w-[600px] h-[600px] bg-[#D4AF37]/5 rounded-full blur-[120px]" />
        <div className="absolute bottom-1/4 right-1/4 w-[400px] h-[400px] bg-[#C9A66B]/5 rounded-full blur-[100px]" />
      </div>

      {/* Animated particles/dots */}
      <div className="absolute inset-0 z-[1] overflow-hidden">
        {[...Array(25)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-1 h-1 bg-[#D4AF37]/30 rounded-full"
            animate={{
              y: [0, -30, 0],
              opacity: [0.1, 0.6, 0.1],
              scale: [1, 1.5, 1],
            }}
            transition={{
              duration: 4 + Math.random() * 3,
              repeat: Infinity,
              delay: Math.random() * 3,
            }}
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
            }}
          />
        ))}
      </div>

      {/* Content */}
      <div className="relative z-10 container mx-auto px-6 pt-32 pb-20">
        <div className="max-w-5xl mx-auto text-center">
          {/* Badge */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass-panel mb-8"
          >
            <Sparkles className="w-4 h-4 text-[#D4AF37]" />
            <span className="text-sm text-[#C9A66B]">Sustainable Impact Investing</span>
          </motion.div>

          {/* Headline */}
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-4xl md:text-5xl lg:text-7xl font-bold tracking-tight mb-6 text-balance"
          >
            <span className="text-[#F5F5F5]">Guardians of Tomorrow:</span>
            <br />
            <span className="gradient-text">Invest in Nature, Craft,</span>
            <br />
            <span className="gradient-text">and Community</span>
          </motion.h1>

          {/* Subtext */}
          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="text-lg md:text-xl text-[#F5F5F5]/60 max-w-3xl mx-auto mb-10 leading-relaxed text-pretty"
          >
            Join a movement empowering sustainable innovation, preserving our planet, 
            and uplifting authentic craftsmanship. Your investments forge a legacy of positive impact.
          </motion.p>

          {/* CTA Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-16"
          >
            <Button 
              size="lg" 
              className="bg-[#D4AF37] hover:bg-[#E8C547] text-[#0A0A0A] font-semibold px-8 py-6 text-lg glow-gold group"
              onClick={() => fetch('/api/invest')}
            >
              Explore Opportunities
              <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </Button>
            <Button 
              size="lg" 
              variant="outline"
              className="border-[#C9A66B]/40 text-[#C9A66B] hover:bg-[#C9A66B]/10 hover:border-[#C9A66B]/60 px-8 py-6 text-lg"
            >
              About Jason Momoa
            </Button>
          </motion.div>

          {/* Stats Cards */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
            {stats.map((stat) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 40, scale: 0.95 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                transition={{ duration: 0.6, delay: stat.delay }}
                whileHover={{ y: -5, scale: 1.02 }}
                className="glass-panel rounded-2xl p-5 md:p-6 group cursor-pointer hover:glow-gold transition-all duration-300"
              >
                <div className="flex items-center justify-center w-10 h-10 rounded-xl bg-[#D4AF37]/10 mb-4 mx-auto group-hover:bg-[#D4AF37]/20 transition-colors">
                  <stat.icon className="w-5 h-5 text-[#D4AF37]" />
                </div>
                <div className="text-2xl md:text-3xl font-bold text-[#F5F5F5] mb-1">{stat.value}</div>
                <div className="text-xs md:text-sm text-[#F5F5F5]/50 uppercase tracking-wider">{stat.label}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>

      {/* Bottom gradient fade */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-[#0A0A0A] to-transparent z-10" />
    </section>
  )
}
