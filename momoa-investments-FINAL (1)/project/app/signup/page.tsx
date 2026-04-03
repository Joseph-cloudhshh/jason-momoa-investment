"use client"

import { useState } from "react"
import { motion } from "framer-motion"
import { Crown, Eye, EyeOff, ArrowRight, UserPlus } from "lucide-react"
import Link from "next/link"
import { useRouter } from "next/navigation"
import { supabase } from "@/lib/supabase"

export default function SignupPage() {
  const router = useRouter()
  const [form, setForm] = useState({
    fullName: "",
    email: "",
    phone: "",
    password: "",
    confirmPassword: "",
  })
  const [showPassword, setShowPassword] = useState(false)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState("")
  const [success, setSuccess] = useState(false)

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }))
  }

  const handleSignup = async (e: React.FormEvent) => {
    e.preventDefault()
    setError("")

    if (form.password !== form.confirmPassword) {
      setError("Passwords do not match.")
      return
    }
    if (form.password.length < 8) {
      setError("Password must be at least 8 characters.")
      return
    }

    setLoading(true)

    const { data, error: authError } = await supabase.auth.signUp({
      email: form.email,
      password: form.password,
      options: {
        data: { full_name: form.fullName },
      },
    })

    if (authError) {
      setError(authError.message)
      setLoading(false)
      return
    }

    // Update profile with phone
    if (data.user) {
      await supabase
        .from("profiles")
        .update({ phone: form.phone, full_name: form.fullName })
        .eq("id", data.user.id)

      // Send Telegram notification
      try {
        await fetch("/api/notify", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            message: `🆕 <b>New User Registered</b>\n\n👤 Name: ${form.fullName}\n📧 Email: ${form.email}\n📱 Phone: ${form.phone || "N/A"}\n🕐 Time: ${new Date().toLocaleString()}`,
          }),
        })
      } catch {}
    }

    setSuccess(true)
    setLoading(false)
    setTimeout(() => router.push("/dashboard"), 2000)
  }

  return (
    <main className="min-h-screen bg-[#0A0A0A] flex items-center justify-center px-4 py-12 relative overflow-hidden">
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
          <Link href="/" className="inline-flex flex-col items-center gap-3">
            <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-[#D4AF37] to-[#8B7355] flex items-center justify-center shadow-[0_0_30px_rgba(212,175,55,0.3)]">
              <Crown className="w-8 h-8 text-[#0A0A0A]" />
            </div>
            <div>
              <div className="text-2xl font-bold text-[#F5F5F5]">Momoa</div>
              <div className="text-xs uppercase tracking-[0.3em] text-[#D4AF37]">Investments</div>
            </div>
          </Link>
        </div>

        <div className="bg-[rgba(212,175,55,0.05)] border border-[rgba(245,245,245,0.08)] rounded-2xl p-8 backdrop-blur-sm">
          <h1 className="text-2xl font-bold text-[#F5F5F5] mb-1">Join the movement</h1>
          <p className="text-[#F5F5F5]/50 text-sm mb-8">Create your investor account today</p>

          {success && (
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              className="mb-6 px-4 py-3 rounded-xl bg-green-500/10 border border-green-500/20 text-green-400 text-sm text-center"
            >
              ✓ Account created! Redirecting to your dashboard...
            </motion.div>
          )}

          {error && (
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              className="mb-6 px-4 py-3 rounded-xl bg-red-500/10 border border-red-500/20 text-red-400 text-sm"
            >
              {error}
            </motion.div>
          )}

          <form onSubmit={handleSignup} className="space-y-4">
            <div>
              <label className="block text-xs uppercase tracking-wider text-[#C9A66B] mb-2 font-medium">Full Name</label>
              <input
                type="text"
                name="fullName"
                value={form.fullName}
                onChange={handleChange}
                required
                placeholder="Jason Momoa"
                className="w-full px-4 py-3 rounded-xl bg-[rgba(245,245,245,0.05)] border border-[rgba(245,245,245,0.1)] text-[#F5F5F5] placeholder-[#F5F5F5]/30 focus:outline-none focus:border-[#D4AF37] transition-all duration-200 text-sm"
              />
            </div>

            <div>
              <label className="block text-xs uppercase tracking-wider text-[#C9A66B] mb-2 font-medium">Email Address</label>
              <input
                type="email"
                name="email"
                value={form.email}
                onChange={handleChange}
                required
                placeholder="you@example.com"
                className="w-full px-4 py-3 rounded-xl bg-[rgba(245,245,245,0.05)] border border-[rgba(245,245,245,0.1)] text-[#F5F5F5] placeholder-[#F5F5F5]/30 focus:outline-none focus:border-[#D4AF37] transition-all duration-200 text-sm"
              />
            </div>

            <div>
              <label className="block text-xs uppercase tracking-wider text-[#C9A66B] mb-2 font-medium">Phone (optional)</label>
              <input
                type="tel"
                name="phone"
                value={form.phone}
                onChange={handleChange}
                placeholder="+1 234 567 8900"
                className="w-full px-4 py-3 rounded-xl bg-[rgba(245,245,245,0.05)] border border-[rgba(245,245,245,0.1)] text-[#F5F5F5] placeholder-[#F5F5F5]/30 focus:outline-none focus:border-[#D4AF37] transition-all duration-200 text-sm"
              />
            </div>

            <div>
              <label className="block text-xs uppercase tracking-wider text-[#C9A66B] mb-2 font-medium">Password</label>
              <div className="relative">
                <input
                  type={showPassword ? "text" : "password"}
                  name="password"
                  value={form.password}
                  onChange={handleChange}
                  required
                  placeholder="Min. 8 characters"
                  className="w-full px-4 py-3 pr-12 rounded-xl bg-[rgba(245,245,245,0.05)] border border-[rgba(245,245,245,0.1)] text-[#F5F5F5] placeholder-[#F5F5F5]/30 focus:outline-none focus:border-[#D4AF37] transition-all duration-200 text-sm"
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

            <div>
              <label className="block text-xs uppercase tracking-wider text-[#C9A66B] mb-2 font-medium">Confirm Password</label>
              <input
                type="password"
                name="confirmPassword"
                value={form.confirmPassword}
                onChange={handleChange}
                required
                placeholder="••••••••"
                className="w-full px-4 py-3 rounded-xl bg-[rgba(245,245,245,0.05)] border border-[rgba(245,245,245,0.1)] text-[#F5F5F5] placeholder-[#F5F5F5]/30 focus:outline-none focus:border-[#D4AF37] transition-all duration-200 text-sm"
              />
            </div>

            <button
              type="submit"
              disabled={loading || success}
              className="w-full py-3.5 rounded-xl bg-[#D4AF37] hover:bg-[#E8C547] text-[#0A0A0A] font-semibold text-sm transition-all duration-200 shadow-[0_0_20px_rgba(212,175,55,0.3)] hover:shadow-[0_0_30px_rgba(212,175,55,0.5)] disabled:opacity-60 disabled:cursor-not-allowed flex items-center justify-center gap-2 mt-2"
            >
              {loading ? (
                <div className="w-5 h-5 border-2 border-[#0A0A0A]/30 border-t-[#0A0A0A] rounded-full animate-spin" />
              ) : (
                <>
                  <UserPlus className="w-4 h-4" />
                  Create Account
                </>
              )}
            </button>
          </form>

          <div className="mt-6 pt-6 border-t border-[rgba(245,245,245,0.08)] text-center">
            <p className="text-[#F5F5F5]/50 text-sm">
              Already an investor?{" "}
              <Link href="/login" className="text-[#D4AF37] hover:text-[#E8C547] font-medium transition-colors">
                Sign in <ArrowRight className="w-3 h-3 inline" />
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
