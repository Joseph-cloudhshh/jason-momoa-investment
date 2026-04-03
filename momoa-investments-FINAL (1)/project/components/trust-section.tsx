"use client"

import { motion, useInView } from "framer-motion"
import { useRef } from "react"
import { Star, Shield, CheckCircle2, Lock, Award, BadgeCheck } from "lucide-react"

export function TrustSection() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })

  return (
    <section className="relative py-24 md:py-32 overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#0A0A0A] to-[#0A0A0A]/95" />
      <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxnIGZpbGw9IiNENEFGMzciIGZpbGwtb3BhY2l0eT0iMC4wMiI+PGNpcmNsZSBjeD0iMzAiIGN5PSIzMCIgcj0iMiIvPjwvZz48L2c+PC9zdmc+')] opacity-50" />
      
      <div ref={ref} className="container mx-auto px-6 relative z-10">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#D4AF37]/10 border border-[#D4AF37]/30 mb-6">
            <Shield className="w-3 h-3 text-[#D4AF37]" />
            <span className="text-xs font-medium text-[#D4AF37] uppercase tracking-wider">Trusted Platform</span>
          </div>
          
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-[#F5F5F5] mb-4">
            Built on <span className="gradient-text">Trust</span>
          </h2>
          <p className="text-[#F5F5F5]/50 max-w-2xl mx-auto">
            Your investments are protected by industry-leading security standards and regulatory compliance.
          </p>
        </motion.div>

        {/* Trust Cards */}
        <div className="grid md:grid-cols-3 gap-6 max-w-5xl mx-auto">
          {/* Trustpilot Card */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="glass-panel rounded-2xl p-8 text-center group hover:glow-gold transition-all duration-300"
          >
            <div className="w-16 h-16 rounded-2xl bg-[#00B67A]/20 flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform">
              <Star className="w-8 h-8 text-[#00B67A] fill-[#00B67A]" />
            </div>
            
            <div className="flex items-center justify-center gap-1 mb-2">
              {[...Array(5)].map((_, i) => (
                <Star 
                  key={i} 
                  className={`w-5 h-5 ${i < 4 ? "text-[#D4AF37] fill-[#D4AF37]" : "text-[#D4AF37] fill-[#D4AF37]/70"}`} 
                />
              ))}
            </div>
            
            <div className="text-4xl font-bold text-[#F5F5F5] mb-2">4.7 / 5</div>
            <div className="text-sm text-[#F5F5F5]/40 mb-4">Trustpilot Rating</div>
            
            <div className="pt-4 border-t border-[#D4AF37]/20">
              <div className="text-lg font-semibold text-[#D4AF37]">11,200+</div>
              <div className="text-xs text-[#F5F5F5]/40">Verified Reviews</div>
            </div>
          </motion.div>

          {/* SEC Badge Card */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="glass-panel rounded-2xl p-8 text-center group hover:glow-gold transition-all duration-300"
          >
            <div className="w-16 h-16 rounded-2xl bg-[#D4AF37]/20 flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform">
              <BadgeCheck className="w-8 h-8 text-[#D4AF37]" />
            </div>
            
            <div className="text-xl font-bold text-[#F5F5F5] mb-2">SEC Registered</div>
            <div className="text-sm text-[#D4AF37] font-medium mb-4">Investment Adviser (RIA)</div>
            
            <p className="text-xs text-[#F5F5F5]/30 leading-relaxed">
              Registration does not imply a certain level of skill or training.
            </p>
            
            <div className="pt-4 mt-4 border-t border-[#D4AF37]/20">
              <div className="flex items-center justify-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-[#D4AF37]" />
                <span className="text-xs text-[#F5F5F5]/50">Fully Compliant</span>
              </div>
            </div>
          </motion.div>

          {/* Security Card */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="glass-panel rounded-2xl p-8 text-center group hover:glow-gold transition-all duration-300"
          >
            <div className="w-16 h-16 rounded-2xl bg-[#D4AF37]/20 flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform">
              <Lock className="w-8 h-8 text-[#D4AF37]" />
            </div>
            
            <div className="text-xl font-bold text-[#F5F5F5] mb-2">Bank-Level Security</div>
            <div className="text-sm text-[#D4AF37] font-medium mb-4">256-bit Encryption</div>
            
            <div className="space-y-2">
              <div className="flex items-center justify-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-[#D4AF37]" />
                <span className="text-xs text-[#F5F5F5]/50">SOC 2 Certified</span>
              </div>
              <div className="flex items-center justify-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-[#D4AF37]" />
                <span className="text-xs text-[#F5F5F5]/50">GDPR Compliant</span>
              </div>
            </div>
            
            <div className="pt-4 mt-4 border-t border-[#D4AF37]/20">
              <div className="flex items-center justify-center gap-2">
                <Award className="w-4 h-4 text-[#D4AF37]" />
                <span className="text-xs text-[#F5F5F5]/50">Industry Certified</span>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
