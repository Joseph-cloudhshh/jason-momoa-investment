"use client"

import { motion, useInView } from "framer-motion"
import { useRef } from "react"
import { Button } from "@/components/ui/button"
import { Headphones, Mail, Clock, MessageCircle, Phone, ArrowRight } from "lucide-react"

const supportFeatures = [
  {
    icon: Clock,
    title: "24/7 Support",
    description: "Round-the-clock assistance for all your investment needs.",
  },
  {
    icon: MessageCircle,
    title: "Live Chat",
    description: "Instant responses from our dedicated support team.",
  },
  {
    icon: Phone,
    title: "Priority Line",
    description: "Direct access for premium investors.",
  },
]

export function SupportSection() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })

  return (
    <section id="support" className="relative py-24 md:py-32 overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#0B1F2A] to-[#0B1F2A]/98" />
      
      <div ref={ref} className="container mx-auto px-6 relative z-10">
        <div className="grid lg:grid-cols-2 gap-16 items-center max-w-6xl mx-auto">
          {/* Left Content */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8 }}
          >
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#1E6F5C]/10 border border-[#1E6F5C]/30 mb-6">
              <Headphones className="w-3 h-3 text-[#1E6F5C]" />
              <span className="text-xs font-medium text-[#1E6F5C] uppercase tracking-wider">Support</span>
            </div>
            
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-[#F8FAFC] mb-4">
              Contact & <span className="gradient-text">Support</span>
            </h2>
            
            <p className="text-[#F8FAFC]/60 mb-8 text-lg leading-relaxed">
              Have questions about your investments or need assistance? 
              Our dedicated team is here to help you every step of the way.
            </p>

            {/* Support Features */}
            <div className="space-y-4 mb-8">
              {supportFeatures.map((feature, index) => (
                <motion.div
                  key={feature.title}
                  initial={{ opacity: 0, x: -20 }}
                  animate={isInView ? { opacity: 1, x: 0 } : {}}
                  transition={{ duration: 0.5, delay: 0.2 + index * 0.1 }}
                  className="flex items-start gap-4"
                >
                  <div className="w-10 h-10 rounded-lg bg-[#1E6F5C]/20 flex items-center justify-center shrink-0">
                    <feature.icon className="w-5 h-5 text-[#1E6F5C]" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-[#F8FAFC] mb-1">{feature.title}</h4>
                    <p className="text-sm text-[#F8FAFC]/50">{feature.description}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Right - Contact Card */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <div className="glass-panel rounded-3xl p-8 md:p-10 relative overflow-hidden">
              {/* Decorative */}
              <div className="absolute -top-10 -right-10 w-40 h-40 bg-[#1E6F5C]/10 rounded-full blur-2xl" />
              
              <div className="relative z-10">
                {/* Icon */}
                <div className="w-14 h-14 rounded-2xl bg-[#1E6F5C]/20 flex items-center justify-center mb-6">
                  <Mail className="w-7 h-7 text-[#1E6F5C]" />
                </div>

                <h3 className="text-2xl font-bold text-[#F8FAFC] mb-2">Get in Touch</h3>
                <p className="text-[#F8FAFC]/60 mb-6">
                  Reach out to our support team for any inquiries.
                </p>

                {/* Contact Info */}
                <div className="space-y-4 mb-8">
                  <div className="glass-panel rounded-xl p-4 flex items-center gap-4">
                    <div className="w-10 h-10 rounded-lg bg-[#1E6F5C]/30 flex items-center justify-center">
                      <Mail className="w-5 h-5 text-[#1E6F5C]" />
                    </div>
                    <div>
                      <div className="text-xs text-[#F8FAFC]/50 uppercase tracking-wider mb-1">Email</div>
                      <a href="mailto:JasonMomoa-Investment@usa.com" className="text-[#EDE6DA] hover:text-[#1E6F5C] transition-colors font-medium">
                        JasonMomoa-Investment@usa.com
                      </a>
                    </div>
                  </div>

                  <div className="glass-panel rounded-xl p-4 flex items-center gap-4">
                    <div className="w-10 h-10 rounded-lg bg-[#1E6F5C]/30 flex items-center justify-center">
                      <Clock className="w-5 h-5 text-[#1E6F5C]" />
                    </div>
                    <div>
                      <div className="text-xs text-[#F8FAFC]/50 uppercase tracking-wider mb-1">Availability</div>
                      <span className="text-[#F8FAFC] font-medium">24/7 Support Available</span>
                    </div>
                  </div>
                </div>

                {/* CTA Button */}
                <Button 
                  className="w-full h-12 bg-[#1E6F5C] hover:bg-[#1E6F5C]/90 text-[#F8FAFC] glow-green group"
                  onClick={() => fetch('/api/support')}
                >
                  Get Help
                  <ArrowRight className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </Button>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
