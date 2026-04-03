"use client"

import { useState } from "react"
import { motion } from "framer-motion"
import { Crown, Eye, EyeOff, ArrowRight, LogIn } from "lucide-react"
import Link from "next/link"
import { useRouter } from "next/navigation"
import { supabase } from "@/lib/supabase"

export default function LoginPage() {
  const router = useRouter()
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [showPassword, setShowPassword] = useState(false)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState("")

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    setError("")

    const { data, error: authError } = await supabase.auth.signInWithPassword({
      email,
      password,
    })

    if (authError) {
      setError(authError.message)
      setLoading(false)
      return
    }

    // Check if admin
    const { data: profile } = await supabase
      .from("profiles")
      .select("is_admin")
      .eq("id", data.user.id)
      .single()

    if (profile?.is_admin) {
      router.push("/admin")
    } else {
      router.push("/dashboard")
    }
  }

  return (
    <main className="min-h-screen bg-[#0A0A0A] flex items-center justify-center px-4 relative overflow-hidden">
      {/* Background glows */}
      <div className="absolute top-1/4 left-1/4 w-[500px] h-[500px] bg-[#D4AF37]/5 rounded-full blur-[120px]" />
      <div className="absolute bottom-1/4 right-1/4 w-[300px] h-[300px] bg-[#C9A66B]/5 rounded-full blur-[100px]" />

      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="w-full max-w-md relative z-10"
      >
        {/* Logo */}
        <div className="text-center mb-10">
          <Link href="/" className="inline-flex flex-col items-center gap-3 group">
            <div className="relative">
              <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-[#D4AF37] to-[#8B7355] flex items-center justify-center shadow-[0_0_30px_rgba(212,175,55,0.3)]">
                <Crown className="w-8 h-8 text-[#0A0A0A]" />
              </div>
            </div>
            <div>
              <div className="text-2xl font-bold text-[#F5F5F5]">Momoa</div>
              <div className="text-xs uppercase tracking-[0.3em] text-[#D4AF37]">Investments</div>
            </div>
          </Link>
        </div>

        {/* Card */}
        <div className="bg-[rgba(212,175,55,0.05)] border border-[rgba(245,245,245,0.08)] rounded-2xl p-8 backdrop-blur-sm">
          <h1 className="text-2xl font-bold text-[#F5F5F5] mb-1">Welcome back</h1>
          <p className="text-[#F5F5F5]/50 text-sm mb-8">Sign in to your investor account</p>

          {error && (
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              className="mb-6 px-4 py-3 rounded-xl bg-red-500/10 border border-red-500/20 text-red-400 text-sm"
            >
              {error}
            </motion.div>
          )}

          <form onSubmit={handleLogin} className="space-y-5">
            <div>
              <label className="block text-xs uppercase tracking-wider text-[#C9A66B] mb-2 font-medium">
                Email Address
              </label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                placeholder="you@example.com"
                className="w-full px-4 py-3 rounded-xl bg-[rgba(245,245,245,0.05)] border border-[rgba(245,245,245,0.1)] text-[#F5F5F5] placeholder-[#F5F5F5]/30 focus:outline-none focus:border-[#D4AF37] focus:bg-[rgba(212,175,55,0.05)] transition-all duration-200 text-sm"
              />
            </div>

            <div>
              <label className="block text-xs uppercase tracking-wider text-[#C9A66B] mb-2 font-medium">
                Password
              </label>
              <div className="relative">
                <input
                  type={showPassword ? "text" : "password"}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                  placeholder="••••••••"
                  className="w-full px-4 py-3 pr-12 rounded-xl bg-[rgba(245,245,245,0.05)] border border-[rgba(245,245,245,0.1)] text-[#F5F5F5] placeholder-[#F5F5F5]/30 focus:outline-none focus:border-[#D4AF37] focus:bg-[rgba(212,175,55,0.05)] transition-all duration-200 text-sm"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-[#F5F5F5]/40 hover:text-[#D4AF37] transition-colors"
                >
                  {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full py-3.5 rounded-xl bg-[#D4AF37] hover:bg-[#E8C547] text-[#0A0A0A] font-semibold text-sm transition-all duration-200 shadow-[0_0_20px_rgba(212,175,55,0.3)] hover:shadow-[0_0_30px_rgba(212,175,55,0.5)] disabled:opacity-60 disabled:cursor-not-allowed flex items-center justify-center gap-2"
            >
              {loading ? (
                <div className="w-5 h-5 border-2 border-[#0A0A0A]/30 border-t-[#0A0A0A] rounded-full animate-spin" />
              ) : (
                <>
                  <LogIn className="w-4 h-4" />
                  Sign In
                </>
              )}
            </button>
          </form>

          <div className="mt-6 pt-6 border-t border-[rgba(245,245,245,0.08)] text-center">
            <p className="text-[#F5F5F5]/50 text-sm">
              New investor?{" "}
              <Link href="/signup" className="text-[#D4AF37] hover:text-[#E8C547] font-medium transition-colors">
                Create account <ArrowRight className="w-3 h-3 inline" />
              </Link>
            </p>
          </div>
        </div>

        <div className="text-center mt-6">
          <Link href="/" className="text-[#F5F5F5]/30 hover:text-[#F5F5F5]/60 text-xs transition-colors">
            ← Back to homepage
          </Link>
        </div>
      </motion.div>
    </main>
  )
}
