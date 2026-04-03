"use client"

import { motion, useInView } from "framer-motion"
import { useRef } from "react"
import { Trophy, Crown, Medal, Award, TrendingUp, Sparkles, Gem } from "lucide-react"

const topInvestors = [
  {
    name: "Carol Powell",
    totalImpact: 300000000,
    rank: 1,
    badge: "Diamond",
    icon: Gem,
    projects: 24,
    since: "2019",
  },
  {
    name: "Matt Jute",
    totalImpact: 122000000,
    rank: 2,
    badge: "Platinum",
    icon: Crown,
    projects: 18,
    since: "2020",
  },
  {
    name: "Mr Beast",
    totalImpact: 40000000,
    rank: 3,
    badge: "Gold",
    icon: Trophy,
    projects: 12,
    since: "2021",
  },
  {
    name: "Akashi Muntoo",
    totalImpact: 8200000,
    rank: 4,
    badge: "Silver",
    icon: Medal,
    projects: 8,
    since: "2022",
  },
  {
    name: "Mulds Jake",
    totalImpact: 6500000,
    rank: 5,
    badge: "Silver",
    icon: Medal,
    projects: 6,
    since: "2023",
  },
  {
    name: "Julianna J Muldowney",
    totalImpact: 4500000,
    rank: 6,
    badge: "Bronze",
    icon: Award,
    projects: 5,
    since: "2023",
  },
]

const formatCurrency = (value: number) => {
  if (value >= 1000000000) {
    return `$${(value / 1000000000).toFixed(1)}B`
  }
  if (value >= 1000000) {
    return `$${(value / 1000000).toFixed(0)}M`
  }
  return `$${(value / 1000).toFixed(0)}K`
}

const getRankColor = (rank: number) => {
  switch (rank) {
    case 1:
      return "from-[#D4AF37]/20 to-[#E8C547]/20 border-[#D4AF37]/40"
    case 2:
      return "from-slate-300/15 to-slate-500/15 border-slate-400/30"
    case 3:
      return "from-[#C9A66B]/20 to-[#8B7355]/20 border-[#C9A66B]/30"
    default:
      return "from-[#D4AF37]/5 to-[#D4AF37]/10 border-[#D4AF37]/20"
  }
}

const getBadgeColor = (badge: string) => {
  switch (badge) {
    case "Diamond":
      return "bg-gradient-to-r from-cyan-400 to-blue-500 text-[#0A0A0A]"
    case "Platinum":
      return "bg-gradient-to-r from-slate-300 to-slate-500 text-[#0A0A0A]"
    case "Gold":
      return "bg-gradient-to-r from-[#D4AF37] to-[#E8C547] text-[#0A0A0A]"
    case "Silver":
      return "bg-gradient-to-r from-slate-300 to-slate-400 text-[#0A0A0A]"
    case "Bronze":
      return "bg-gradient-to-r from-[#C9A66B] to-[#8B7355] text-[#0A0A0A]"
    default:
      return "bg-[#D4AF37] text-[#0A0A0A]"
  }
}

export function InvestorsSection() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })

  return (
    <section id="investors" className="relative py-24 md:py-32 overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#0A0A0A] via-[#0A0A0A]/98 to-[#0A0A0A]" />
      
      <div ref={ref} className="container mx-auto px-6 relative z-10">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#D4AF37]/10 border border-[#D4AF37]/30 mb-6">
            <Trophy className="w-3 h-3 text-[#D4AF37]" />
            <span className="text-xs font-medium text-[#D4AF37] uppercase tracking-wider">Leaderboard</span>
          </div>
          
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-[#F5F5F5] mb-4">
            Top <span className="gradient-text">Investors</span>
          </h2>
          <p className="text-[#F5F5F5]/50 max-w-2xl mx-auto">
            Celebrating our most impactful investors who are leading the charge in 
            sustainable and purpose-driven investments.
          </p>
        </motion.div>

        {/* Investor Cards */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
          {topInvestors.map((investor, index) => (
            <motion.div
              key={investor.name}
              initial={{ opacity: 0, y: 40 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              whileHover={{ y: -5, scale: 1.02 }}
              className={`relative glass-panel rounded-2xl p-6 group hover:glow-gold transition-all duration-300 bg-gradient-to-br ${getRankColor(investor.rank)}`}
            >
              {/* Rank Badge */}
              <div className="absolute -top-3 -right-3 w-10 h-10 rounded-full bg-[#0A0A0A] border-2 border-[#D4AF37] flex items-center justify-center">
                <span className="text-lg font-bold text-[#D4AF37]">#{investor.rank}</span>
              </div>

              {/* Avatar & Info */}
              <div className="flex items-start gap-4 mb-6">
                <div className="w-16 h-16 rounded-xl bg-gradient-to-br from-[#D4AF37] to-[#8B7355] flex items-center justify-center shrink-0 group-hover:scale-105 transition-transform">
                  <span className="text-xl font-bold text-[#0A0A0A]/40">
                    {investor.name.split(' ').map(n => n[0]).join('')}
                  </span>
                </div>
                <div className="flex-1 min-w-0">
                  <h3 className="text-lg font-bold text-[#F5F5F5] truncate">{investor.name}</h3>
                  <span className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-semibold ${getBadgeColor(investor.badge)}`}>
                    <investor.icon className="w-3 h-3" />
                    {investor.badge}
                  </span>
                </div>
              </div>

              {/* Total Impact */}
              <div className="mb-6">
                <div className="flex items-baseline gap-2">
                  <span className="text-3xl font-bold text-[#D4AF37]">{formatCurrency(investor.totalImpact)}</span>
                </div>
                <span className="text-xs text-[#F5F5F5]/40 flex items-center gap-1 mt-1">
                  <TrendingUp className="w-3 h-3 text-[#C9A66B]" />
                  Total Impact
                </span>
              </div>

              {/* Stats Row */}
              <div className="grid grid-cols-2 gap-4 pt-4 border-t border-[#D4AF37]/20">
                <div>
                  <div className="text-lg font-semibold text-[#F5F5F5]">{investor.projects}</div>
                  <div className="text-xs text-[#F5F5F5]/40">Projects</div>
                </div>
                <div>
                  <div className="text-lg font-semibold text-[#F5F5F5]">{investor.since}</div>
                  <div className="text-xs text-[#F5F5F5]/40">Member Since</div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Join CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.8 }}
          className="text-center mt-12"
        >
          <p className="text-[#F5F5F5]/40 text-sm mb-4">
            Ready to make an impact? Join our community of purposeful investors.
          </p>
        </motion.div>
      </div>
    </section>
  )
}
