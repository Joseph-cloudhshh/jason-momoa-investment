"use client"

import { motion, useInView } from "framer-motion"
import { useRef, useState } from "react"
import { Button } from "@/components/ui/button"
import { Progress } from "@/components/ui/progress"
import { 
  Droplets, 
  Film, 
  Compass, 
  Building2, 
  Flower2, 
  Beer, 
  Clapperboard, 
  Waves,
  Wine,
  Dumbbell,
  ArrowUpRight,
  TrendingUp,
  Flame
} from "lucide-react"

const opportunities = [
  {
    name: "Mananalu Water",
    icon: Droplets,
    description: "Sustainable aluminum bottled water eliminating single-use plastics from our oceans.",
    sharePrice: 1375,
    availableShares: 1000000,
    sharesSold: 1500000,
    category: "Sustainability",
    trending: true,
  },
  {
    name: "Pride of Gypsies",
    icon: Film,
    description: "Jason Momoa's production company creating authentic, boundary-pushing entertainment.",
    sharePrice: 6250,
    availableShares: 20000,
    sharesSold: 280000,
    category: "Entertainment",
    trending: false,
  },
  {
    name: "On the Roam",
    icon: Compass,
    description: "Apparel and lifestyle brand celebrating adventure, craftsmanship, and authentic living.",
    sharePrice: 2750,
    availableShares: 300000,
    sharesSold: 1200000,
    category: "Lifestyle",
    trending: true,
  },
  {
    name: "Grey Door Ltd",
    icon: Building2,
    description: "New Zealand-based sustainable real estate development focusing on eco-friendly living spaces.",
    sharePrice: 7500,
    availableShares: 15,
    sharesSold: 149985,
    category: "Real Estate",
    trending: false,
  },
  {
    name: "Rockrose & Cedar",
    icon: Flower2,
    description: "Artisan botanical skincare using sustainably sourced, organic ingredients.",
    sharePrice: 2125,
    availableShares: 200000,
    sharesSold: 800000,
    category: "Beauty",
    trending: false,
  },
  {
    name: "Kona Kai Brewing Co",
    icon: Beer,
    description: "Craft brewery creating sustainable, locally-sourced Hawaiian-inspired beverages.",
    sharePrice: 3750,
    availableShares: 150000,
    sharesSold: 600000,
    category: "Beverage",
    trending: true,
  },
  {
    name: "Hala Kahiki Films",
    icon: Clapperboard,
    description: "Independent film production focused on indigenous stories and environmental documentaries.",
    sharePrice: 5500,
    availableShares: 50000,
    sharesSold: 350000,
    category: "Entertainment",
    trending: false,
  },
  {
    name: "Momoa Aquatics Inc",
    icon: Waves,
    description: "Ocean conservation initiatives and sustainable aquaculture research center.",
    sharePrice: 10000,
    availableShares: 100000,
    sharesSold: 100000,
    category: "Conservation",
    trending: true,
  },
  {
    name: "Meili Vodka",
    icon: Wine,
    description: "Premium small-batch vodka crafted with organic ingredients and sustainable practices.",
    sharePrice: 4250,
    availableShares: 85000,
    sharesSold: 415000,
    category: "Beverage",
    trending: false,
  },
  {
    name: "Mana Motive Gear",
    icon: Dumbbell,
    description: "Sustainable outdoor and fitness gear made from recycled ocean plastics.",
    sharePrice: 2375,
    availableShares: 300000,
    sharesSold: 900000,
    category: "Lifestyle",
    trending: false,
  },
]

const categories = ["All", "Sustainability", "Entertainment", "Lifestyle", "Conservation", "Beverage", "Beauty", "Real Estate"]

export function InvestmentOpportunities() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })
  const [activeCategory, setActiveCategory] = useState("All")

  const filteredOpportunities = activeCategory === "All" 
    ? opportunities 
    : opportunities.filter(opp => opp.category === activeCategory)

  const formatCurrency = (value: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(value)
  }

  const formatNumber = (value: number) => {
    if (value >= 1000000) {
      return `${(value / 1000000).toFixed(1)}M`
    }
    if (value >= 1000) {
      return `${(value / 1000).toFixed(0)}K`
    }
    return value.toString()
  }

  const calculateProgress = (sold: number, available: number) => {
    const total = sold + available
    return (sold / total) * 100
  }

  return (
    <section id="opportunities" className="relative py-24 md:py-32 overflow-hidden">
      {/* Background decoration */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-[#D4AF37]/3 to-transparent" />
      
      <div ref={ref} className="container mx-auto px-6 relative z-10">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#D4AF37]/10 border border-[#D4AF37]/30 mb-6">
            <TrendingUp className="w-3 h-3 text-[#D4AF37]" />
            <span className="text-xs font-medium text-[#D4AF37] uppercase tracking-wider">Investment Opportunities</span>
          </div>
          
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-[#F5F5F5] mb-4">
            Curated <span className="gradient-text">Ventures</span>
          </h2>
          <p className="text-[#F5F5F5]/50 max-w-2xl mx-auto">
            Explore carefully selected investment opportunities that align with our mission of sustainability, 
            creativity, and positive impact.
          </p>
        </motion.div>

        {/* Category Filter */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="flex flex-wrap justify-center gap-2 mb-12"
        >
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setActiveCategory(category)}
              className={`px-4 py-2 rounded-full text-sm font-medium transition-all duration-300 ${
                activeCategory === category
                  ? "bg-[#D4AF37] text-[#0A0A0A] glow-gold"
                  : "glass-panel text-[#F5F5F5]/60 hover:text-[#D4AF37] hover:bg-[#D4AF37]/10"
              }`}
            >
              {category}
            </button>
          ))}
        </motion.div>

        {/* Investment Cards Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredOpportunities.map((opportunity, index) => (
            <motion.div
              key={opportunity.name}
              initial={{ opacity: 0, y: 40 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.1 * index }}
              whileHover={{ y: -5, scale: 1.02 }}
              className="glass-panel rounded-2xl p-6 group hover:glow-gold transition-all duration-300 relative overflow-hidden"
            >
              {/* Trending badge */}
              {opportunity.trending && (
                <div className="absolute top-4 right-4 px-2 py-1 rounded-full bg-gradient-to-r from-[#D4AF37] to-[#C9A66B] text-[10px] font-semibold text-[#0A0A0A] flex items-center gap-1">
                  <Flame className="w-3 h-3" />
                  Trending
                </div>
              )}

              {/* Icon & Category */}
              <div className="flex items-start justify-between mb-4">
                <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-[#D4AF37] to-[#8B7355] flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                  <opportunity.icon className="w-7 h-7 text-[#0A0A0A]" />
                </div>
                <span className="text-xs text-[#D4AF37] font-medium px-2 py-1 rounded-full bg-[#D4AF37]/10">
                  {opportunity.category}
                </span>
              </div>

              {/* Company Info */}
              <h3 className="text-xl font-bold text-[#F5F5F5] mb-2">{opportunity.name}</h3>
              <p className="text-sm text-[#F5F5F5]/50 mb-6 leading-relaxed line-clamp-2">
                {opportunity.description}
              </p>

              {/* Share Price */}
              <div className="flex items-baseline justify-between mb-4">
                <span className="text-2xl font-bold text-[#D4AF37]">{formatCurrency(opportunity.sharePrice)}</span>
                <span className="text-xs text-[#F5F5F5]/40">per share</span>
              </div>

              {/* Progress */}
              <div className="mb-4">
                <div className="flex items-center justify-between text-xs mb-2">
                  <span className="text-[#F5F5F5]/40">Shares Sold</span>
                  <span className="text-[#C9A66B] font-medium">
                    {formatNumber(opportunity.sharesSold)} / {formatNumber(opportunity.sharesSold + opportunity.availableShares)}
                  </span>
                </div>
                <Progress 
                  value={calculateProgress(opportunity.sharesSold, opportunity.availableShares)} 
                  className="h-2 bg-[#1A1A1A]"
                />
              </div>

              {/* Available Shares */}
              <div className="flex items-center justify-between mb-6">
                <span className="text-xs text-[#F5F5F5]/40">Available</span>
                <span className="text-sm font-semibold text-[#F5F5F5]">
                  {formatNumber(opportunity.availableShares)} shares
                </span>
              </div>

              {/* Invest Button */}
              <Button 
                className="w-full bg-[#D4AF37] hover:bg-[#E8C547] text-[#0A0A0A] font-semibold group/btn"
                onClick={() => fetch('/api/invest', {
                  method: 'POST',
                  body: JSON.stringify({ company: opportunity.name })
                })}
              >
                Invest Now
                <ArrowUpRight className="w-4 h-4 ml-2 group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5 transition-transform" />
              </Button>
            </motion.div>
          ))}
        </div>

        {/* View All CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.8 }}
          className="text-center mt-12"
        >
          <Button 
            variant="outline" 
            size="lg"
            className="border-[#D4AF37]/40 text-[#D4AF37] hover:bg-[#D4AF37]/10 hover:border-[#D4AF37]/60"
          >
            View All Opportunities
            <ArrowUpRight className="w-4 h-4 ml-2" />
          </Button>
        </motion.div>
      </div>
    </section>
  )
}
