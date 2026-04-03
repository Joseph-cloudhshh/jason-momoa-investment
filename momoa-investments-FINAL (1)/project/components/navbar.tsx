"use client"

import { useState, useEffect } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { Button } from "@/components/ui/button"
import { Menu, X, Crown } from "lucide-react"
import Link from "next/link"

const navLinks = [
  { name: "About", href: "#about" },
  { name: "Opportunities", href: "#opportunities" },
  { name: "Team", href: "#team" },
  { name: "Investors", href: "#investors" },
  { name: "Support", href: "#support" },
]

export function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false)
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50)
    }
    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  return (
    <>
      <motion.header
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          isScrolled
            ? "glass-card py-3"
            : "bg-transparent py-5"
        }`}
      >
        <div className="container mx-auto px-6 flex items-center justify-between">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-3 group">
            <div className="relative">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#D4AF37] to-[#8B7355] flex items-center justify-center group-hover:glow-gold transition-all duration-300">
                <Crown className="w-5 h-5 text-[#0A0A0A]" />
              </div>
              <div className="absolute -inset-1 bg-[#D4AF37]/20 rounded-xl blur-lg opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
            </div>
            <div className="flex flex-col">
              <span className="text-lg font-semibold tracking-tight text-[#F5F5F5]">Momoa</span>
              <span className="text-[10px] uppercase tracking-[0.2em] text-[#D4AF37]">Investments</span>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-1">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                href={link.href}
                className="px-4 py-2 text-sm text-[#F5F5F5]/70 hover:text-[#D4AF37] transition-colors duration-200 rounded-lg hover:bg-[#D4AF37]/5"
              >
                {link.name}
              </Link>
            ))}
          </nav>

          {/* CTA Buttons */}
          <div className="hidden lg:flex items-center gap-3">
            <Link href="/login">
              <Button 
                variant="ghost" 
                className="text-[#C9A66B] hover:text-[#D4AF37] hover:bg-[#D4AF37]/10"
              >
                Sign In
              </Button>
            </Link>
            <Link href="/signup">
              <Button 
                className="bg-[#D4AF37] hover:bg-[#E8C547] text-[#0A0A0A] font-semibold px-6 glow-gold"
              >
                Get Started
              </Button>
            </Link>
          </div>

          {/* Mobile Menu Toggle */}
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="lg:hidden p-2 rounded-lg hover:bg-[#D4AF37]/10 transition-colors"
          >
            {isMobileMenuOpen ? (
              <X className="w-6 h-6 text-[#F5F5F5]" />
            ) : (
              <Menu className="w-6 h-6 text-[#F5F5F5]" />
            )}
          </button>
        </div>
      </motion.header>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-40 lg:hidden pt-20"
          >
            <div className="absolute inset-0 bg-[#0A0A0A]/95 backdrop-blur-xl" onClick={() => setIsMobileMenuOpen(false)} />
            <nav className="relative glass-card mx-4 mt-2 p-6 rounded-2xl">
              <div className="flex flex-col gap-2">
                {navLinks.map((link, index) => (
                  <motion.div
                    key={link.name}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.1 }}
                  >
                    <Link
                      href={link.href}
                      onClick={() => setIsMobileMenuOpen(false)}
                      className="block px-4 py-3 text-lg text-[#F5F5F5]/80 hover:text-[#D4AF37] hover:bg-[#D4AF37]/10 rounded-lg transition-colors"
                    >
                      {link.name}
                    </Link>
                  </motion.div>
                ))}
              </div>
              <div className="mt-6 pt-6 border-t border-[#D4AF37]/20 flex flex-col gap-3">
                <Link href="/login" onClick={() => setIsMobileMenuOpen(false)}>
                  <Button 
                    variant="ghost" 
                    className="w-full justify-center text-[#C9A66B] hover:text-[#D4AF37] hover:bg-[#D4AF37]/10"
                  >
                    Sign In
                  </Button>
                </Link>
                <Link href="/signup" onClick={() => setIsMobileMenuOpen(false)}>
                  <Button 
                    className="w-full bg-[#D4AF37] hover:bg-[#E8C547] text-[#0A0A0A] font-semibold"
                  >
                    Get Started
                  </Button>
                </Link>
              </div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
