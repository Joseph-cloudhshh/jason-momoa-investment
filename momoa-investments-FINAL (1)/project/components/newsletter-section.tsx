"use client"

import { motion, useInView } from "framer-motion"
import { useRef, useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Mail, ArrowRight, Sparkles, CheckCircle2 } from "lucide-react"

export function NewsletterSection() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })
  const [email, setEmail] = useState("")
  const [isSubmitted, setIsSubmitted] = useState(false)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    // Placeholder API call for backend integration
    await fetch('/api/newsletter', {
      method: 'POST',
      body: JSON.stringify({ email }),
    })
    setIsSubmitted(true)
    setEmail("")
  }

  return (
    <section className="relative py-24 md:py-32 overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-br from-[#1E6F5C]/10 via-[#0B1F2A] to-[#0B1F2A]" />
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-[#1E6F5C]/5 rounded-full blur-3xl" />
      <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-[#1E6F5C]/5 rounded-full blur-3xl" />
      
      <div ref={ref} className="container mx-auto px-6 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="max-w-3xl mx-auto"
        >
          <div className="glass-panel rounded-3xl p-8 md:p-12 text-center relative overflow-hidden">
            {/* Decorative elements */}
            <div className="absolute -top-12 -right-12 w-40 h-40 bg-[#1E6F5C]/10 rounded-full blur-2xl" />
            <div className="absolute -bottom-12 -left-12 w-40 h-40 bg-[#1E6F5C]/10 rounded-full blur-2xl" />
            
            <div className="relative z-10">
              {/* Icon */}
              <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-[#1E6F5C]/20 mb-6">
                <Mail className="w-8 h-8 text-[#1E6F5C]" />
              </div>

              {/* Header */}
              <h2 className="text-3xl md:text-4xl font-bold text-[#F8FAFC] mb-4">
                Stay <span className="gradient-text">Updated</span>
              </h2>
              <p className="text-[#F8FAFC]/60 mb-8 max-w-lg mx-auto">
                Get the latest investment opportunities and sustainability news delivered 
                to your inbox. Be the first to know about new ventures.
              </p>

              {/* Form */}
              {!isSubmitted ? (
                <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto">
                  <div className="flex-1 relative">
                    <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-[#F8FAFC]/30" />
                    <Input
                      type="email"
                      placeholder="Enter your email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      required
                      className="pl-12 h-12 bg-[#0B1F2A]/50 border-[#F8FAFC]/10 text-[#F8FAFC] placeholder:text-[#F8FAFC]/40 focus:border-[#1E6F5C] focus:ring-[#1E6F5C]"
                    />
                  </div>
                  <Button 
                    type="submit"
                    className="h-12 px-8 bg-[#1E6F5C] hover:bg-[#1E6F5C]/90 text-[#F8FAFC] glow-green group"
                  >
                    Subscribe
                    <ArrowRight className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform" />
                  </Button>
                </form>
              ) : (
                <motion.div
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="flex items-center justify-center gap-3 text-[#1E6F5C]"
                >
                  <CheckCircle2 className="w-6 h-6" />
                  <span className="text-lg font-medium">Thank you for subscribing!</span>
                </motion.div>
              )}

              {/* Trust indicators */}
              <div className="flex items-center justify-center gap-6 mt-8 pt-8 border-t border-[#F8FAFC]/10">
                <div className="flex items-center gap-2 text-xs text-[#F8FAFC]/40">
                  <Sparkles className="w-4 h-4 text-[#1E6F5C]" />
                  <span>No spam, ever</span>
                </div>
                <div className="flex items-center gap-2 text-xs text-[#F8FAFC]/40">
                  <Sparkles className="w-4 h-4 text-[#1E6F5C]" />
                  <span>Unsubscribe anytime</span>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
