"use client"

import { useState, useEffect } from "react"
import { motion } from "framer-motion"
import {
  Crown, TrendingUp, DollarSign, BarChart2, Shield, LogOut,
  AlertCircle, CheckCircle, Clock, ArrowUpRight, MessageSquare,
  Droplets, Film, Compass, Building2, Flower2, Beer, X
} from "lucide-react"
import Link from "next/link"
import { useRouter } from "next/navigation"
import { supabase } from "@/lib/supabase"

const iconMap: Record<string, React.ComponentType<{ className?: string }>> = {
  "Mananalu Water": Droplets,
  "Pride of Gypsies": Film,
  "On the Roam": Compass,
  "Grey Door Ltd": Building2,
  "Rockrose & Cedar": Flower2,
  "Kona Kai Brewing Co": Beer,
}

interface Profile {
  id: string
  email: string
  full_name: string
  portfolio_value: number
  portfolio_change: number
  total_invested: number
  available_balance: number
  dashboard_message: string | null
}

interface KycSubmission {
  id: string
  status: string
  submitted_at: string
}

interface StockPrice {
  company_name: string
  current_price: number
  price_change: number
}

interface Holding {
  company_name: string
  shares: number
  current_price: number
  purchase_price: number
}

export default function DashboardPage() {
  const router = useRouter()
  const [profile, setProfile] = useState<Profile | null>(null)
  const [kyc, setKyc] = useState<KycSubmission | null>(null)
  const [stocks, setStocks] = useState<StockPrice[]>([])
  const [holdings, setHoldings] = useState<Holding[]>([])
  const [loading, setLoading] = useState(true)
  const [purchaseModal, setPurchaseModal] = useState<StockPrice | null>(null)
  const [contactModal, setContactModal] = useState(false)
  const [purchaseDone, setPurchaseDone] = useState(false)

  useEffect(() => {
    loadData()
  }, [])

  async function loadData() {
    const { data: { user } } = await supabase.auth.getUser()
    if (!user) { router.push("/login"); return }

    const { data: profileData } = await supabase
      .from("profiles")
      .select("*")
      .eq("id", user.id)
      .single()

    if (profileData?.is_admin) { router.push("/admin"); return }
    setProfile(profileData)

    const { data: kycData } = await supabase
      .from("kyc_submissions")
      .select("id, status, submitted_at")
      .eq("user_id", user.id)
      .order("submitted_at", { ascending: false })
      .limit(1)
      .single()
    setKyc(kycData)

    const { data: stockData } = await supabase
      .from("stock_prices")
      .select("*")
    setStocks(stockData || [])

    const { data: holdingData } = await supabase
      .from("stock_holdings")
      .select("*")
      .eq("user_id", user.id)
    setHoldings(holdingData || [])

    setLoading(false)
  }

  async function handlePurchaseRequest(stock: StockPrice) {
    setPurchaseModal(null)
    setPurchaseDone(true)

    const { data: { user } } = await supabase.auth.getUser()
    if (!user || !profile) return

    // Save purchase request
    await supabase.from("purchase_requests").insert({
      user_id: user.id,
      user_email: profile.email,
      company_name: stock.company_name,
      shares_requested: 1,
      price_per_share: stock.current_price,
      total_amount: stock.current_price,
    })

    // Notify via API
    await fetch("/api/notify", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        message: `💰 <b>Purchase Request</b>\n\n👤 User: ${profile.full_name} (${profile.email})\n📈 Stock: ${stock.company_name}\n💵 Price: $${stock.current_price.toLocaleString()}\n🕐 Time: ${new Date().toLocaleString()}`,
      }),
    })

    // Show contact support prompt
    setTimeout(() => {
      setPurchaseDone(false)
      setContactModal(true)
    }, 1000)
  }

  async function handleLogout() {
    await supabase.auth.signOut()
    router.push("/")
  }

  const kycStatus = kyc?.status || "none"

  if (loading) {
    return (
      <div className="min-h-screen bg-[#0A0A0A] flex items-center justify-center">
        <div className="w-8 h-8 border-2 border-[#D4AF37]/30 border-t-[#D4AF37] rounded-full animate-spin" />
      </div>
    )
  }

  return (
    <main className="min-h-screen bg-[#0A0A0A] text-[#F5F5F5]">
      {/* Contact Support Modal */}
      {contactModal && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="bg-[#1A1A1A] border border-[#D4AF37]/30 rounded-2xl p-8 max-w-md w-full text-center"
          >
            <div className="w-16 h-16 rounded-full bg-[#D4AF37]/10 flex items-center justify-center mx-auto mb-4">
              <MessageSquare className="w-8 h-8 text-[#D4AF37]" />
            </div>
            <h2 className="text-xl font-bold text-[#F5F5F5] mb-2">Contact Our Support Team</h2>
            <p className="text-[#F5F5F5]/60 text-sm mb-6">
              Your purchase request has been received. To complete your investment, please contact our support team directly. We'll guide you through the process.
            </p>
            <div className="space-y-3">
              <a
                href="mailto:support@momoainvestments.com"
                className="block w-full py-3 rounded-xl bg-[#D4AF37] text-[#0A0A0A] font-semibold text-sm hover:bg-[#E8C547] transition-colors"
              >
                📧 Email Support
              </a>
              <a
                href="https://t.me/momoasupport"
                target="_blank"
                className="block w-full py-3 rounded-xl bg-[rgba(212,175,55,0.1)] border border-[#D4AF37]/20 text-[#D4AF37] font-semibold text-sm hover:bg-[rgba(212,175,55,0.15)] transition-colors"
              >
                💬 Telegram Support
              </a>
              <button
                onClick={() => setContactModal(false)}
                className="block w-full py-3 rounded-xl text-[#F5F5F5]/40 hover:text-[#F5F5F5]/60 text-sm transition-colors"
              >
                Close
              </button>
            </div>
          </motion.div>
        </div>
      )}

      {/* Purchase Modal */}
      {purchaseModal && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="bg-[#1A1A1A] border border-[#D4AF37]/30 rounded-2xl p-8 max-w-md w-full"
          >
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-xl font-bold text-[#F5F5F5]">Invest in {purchaseModal.company_name}</h2>
              <button onClick={() => setPurchaseModal(null)} className="text-[#F5F5F5]/40 hover:text-[#F5F5F5]/80">
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="bg-[rgba(212,175,55,0.05)] rounded-xl p-4 mb-6">
              <div className="flex justify-between items-center">
                <span className="text-[#F5F5F5]/60 text-sm">Current Share Price</span>
                <span className="text-2xl font-bold text-[#D4AF37]">${purchaseModal.current_price.toLocaleString()}</span>
              </div>
              <div className={`text-xs mt-1 text-right ${purchaseModal.price_change >= 0 ? "text-green-400" : "text-red-400"}`}>
                {purchaseModal.price_change >= 0 ? "+" : ""}{purchaseModal.price_change}% today
              </div>
            </div>
            <p className="text-[#F5F5F5]/60 text-sm mb-6">
              By clicking below, our support team will be notified and will contact you to complete the transaction securely.
            </p>
            <div className="flex gap-3">
              <button
                onClick={() => handlePurchaseRequest(purchaseModal)}
                className="flex-1 py-3 rounded-xl bg-[#D4AF37] text-[#0A0A0A] font-semibold text-sm hover:bg-[#E8C547] transition-colors"
              >
                Request Purchase
              </button>
              <button
                onClick={() => setPurchaseModal(null)}
                className="flex-1 py-3 rounded-xl bg-[rgba(245,245,245,0.05)] border border-[rgba(245,245,245,0.1)] text-[#F5F5F5]/60 text-sm hover:bg-[rgba(245,245,245,0.1)] transition-colors"
              >
                Cancel
              </button>
            </div>
          </motion.div>
        </div>
      )}

      {/* Navbar */}
      <header className="sticky top-0 z-40 border-b border-[rgba(245,245,245,0.08)] bg-[#0A0A0A]/80 backdrop-blur-xl">
        <div className="container mx-auto px-6 py-4 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-[#D4AF37] to-[#8B7355] flex items-center justify-center">
              <Crown className="w-4 h-4 text-[#0A0A0A]" />
            </div>
            <div>
              <div className="text-sm font-semibold text-[#F5F5F5]">Momoa Investments</div>
            </div>
          </Link>
          <div className="flex items-center gap-4">
            <span className="text-[#F5F5F5]/40 text-sm hidden md:block">{profile?.email}</span>
            <button
              onClick={handleLogout}
              className="flex items-center gap-2 px-4 py-2 rounded-xl border border-[rgba(245,245,245,0.08)] text-[#F5F5F5]/60 hover:text-[#F5F5F5] hover:border-[rgba(245,245,245,0.2)] text-sm transition-all"
            >
              <LogOut className="w-4 h-4" />
              <span className="hidden md:block">Sign Out</span>
            </button>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-6 py-8 max-w-6xl">
        {/* Welcome + Admin Message */}
        <div className="mb-8">
          <h1 className="text-2xl md:text-3xl font-bold text-[#F5F5F5] mb-1">
            Welcome back, <span className="text-[#D4AF37]">{profile?.full_name || "Investor"}</span>
          </h1>
          <p className="text-[#F5F5F5]/40 text-sm">Your investment portfolio at a glance</p>
        </div>

        {/* Admin message banner */}
        {profile?.dashboard_message && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            className="mb-6 px-5 py-4 rounded-xl bg-[rgba(212,175,55,0.1)] border border-[#D4AF37]/30 flex items-start gap-3"
          >
            <MessageSquare className="w-5 h-5 text-[#D4AF37] flex-shrink-0 mt-0.5" />
            <p className="text-[#F5F5F5]/80 text-sm">{profile.dashboard_message}</p>
          </motion.div>
        )}

        {/* KYC Banner */}
        {kycStatus === "none" && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            className="mb-6 px-5 py-4 rounded-xl bg-amber-500/10 border border-amber-500/20 flex items-center justify-between gap-4"
          >
            <div className="flex items-center gap-3">
              <AlertCircle className="w-5 h-5 text-amber-400 flex-shrink-0" />
              <p className="text-[#F5F5F5]/80 text-sm">Complete your KYC verification to unlock full investment features.</p>
            </div>
            <Link
              href="/kyc"
              className="flex-shrink-0 px-4 py-2 rounded-lg bg-amber-500/20 border border-amber-500/30 text-amber-400 text-xs font-medium hover:bg-amber-500/30 transition-colors"
            >
              Verify Now
            </Link>
          </motion.div>
        )}

        {kycStatus === "pending" && (
          <div className="mb-6 px-5 py-4 rounded-xl bg-blue-500/10 border border-blue-500/20 flex items-center gap-3">
            <Clock className="w-5 h-5 text-blue-400" />
            <p className="text-[#F5F5F5]/80 text-sm">KYC under review — you'll be notified once it's approved.</p>
          </div>
        )}

        {kycStatus === "approved" && (
          <div className="mb-6 px-5 py-4 rounded-xl bg-green-500/10 border border-green-500/20 flex items-center gap-3">
            <CheckCircle className="w-5 h-5 text-green-400" />
            <p className="text-[#F5F5F5]/80 text-sm">KYC Verified — your account is fully verified.</p>
          </div>
        )}

        {kycStatus === "rejected" && (
          <div className="mb-6 px-5 py-4 rounded-xl bg-red-500/10 border border-red-500/20 flex items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <X className="w-5 h-5 text-red-400" />
              <p className="text-[#F5F5F5]/80 text-sm">KYC rejected. Please re-submit with valid documents.</p>
            </div>
            <Link href="/kyc" className="flex-shrink-0 px-4 py-2 rounded-lg bg-red-500/20 text-red-400 text-xs font-medium hover:bg-red-500/30 transition-colors">
              Re-submit
            </Link>
          </div>
        )}

        {/* Stats Cards */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          {[
            { label: "Portfolio Value", value: `$${(profile?.portfolio_value || 0).toLocaleString()}`, icon: BarChart2, change: profile?.portfolio_change },
            { label: "Total Invested", value: `$${(profile?.total_invested || 0).toLocaleString()}`, icon: TrendingUp },
            { label: "Available Balance", value: `$${(profile?.available_balance || 0).toLocaleString()}`, icon: DollarSign },
            { label: "KYC Status", value: kycStatus === "approved" ? "Verified" : kycStatus === "pending" ? "Pending" : "Not Started", icon: Shield, special: kycStatus },
          ].map((stat, i) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              className="bg-[rgba(212,175,55,0.05)] border border-[rgba(245,245,245,0.08)] rounded-xl p-5"
            >
              <div className="flex items-center justify-between mb-3">
                <span className="text-[#F5F5F5]/40 text-xs uppercase tracking-wider">{stat.label}</span>
                <stat.icon className="w-4 h-4 text-[#D4AF37]/60" />
              </div>
              <div className={`text-xl font-bold ${
                stat.special === "approved" ? "text-green-400" :
                stat.special === "pending" ? "text-amber-400" :
                stat.special === "rejected" ? "text-red-400" :
                "text-[#F5F5F5]"
              }`}>
                {stat.value}
              </div>
              {stat.change !== undefined && (
                <div className={`text-xs mt-1 ${stat.change >= 0 ? "text-green-400" : "text-red-400"}`}>
                  {stat.change >= 0 ? "+" : ""}{stat.change}% this month
                </div>
              )}
            </motion.div>
          ))}
        </div>

        {/* Holdings */}
        {holdings.length > 0 && (
          <div className="mb-8">
            <h2 className="text-lg font-semibold text-[#F5F5F5] mb-4">Your Holdings</h2>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
              {holdings.map((h) => {
                const gain = ((h.current_price - h.purchase_price) / h.purchase_price) * 100
                return (
                  <div key={h.company_name} className="bg-[rgba(212,175,55,0.05)] border border-[rgba(245,245,245,0.08)] rounded-xl p-4">
                    <div className="font-semibold text-[#F5F5F5] text-sm mb-1">{h.company_name}</div>
                    <div className="text-xs text-[#F5F5F5]/40 mb-3">{h.shares} shares</div>
                    <div className="flex items-center justify-between">
                      <span className="text-[#D4AF37] font-bold">${(h.current_price * h.shares).toLocaleString()}</span>
                      <span className={`text-xs ${gain >= 0 ? "text-green-400" : "text-red-400"}`}>
                        {gain >= 0 ? "+" : ""}{gain.toFixed(1)}%
                      </span>
                    </div>
                  </div>
                )
              })}
            </div>
          </div>
        )}

        {/* Market */}
        <div>
          <h2 className="text-lg font-semibold text-[#F5F5F5] mb-4">Investment Opportunities</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
            {stocks.map((stock, i) => {
              const Icon = iconMap[stock.company_name] || BarChart2
              return (
                <motion.div
                  key={stock.company_name}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.05 }}
                  className="bg-[rgba(212,175,55,0.05)] border border-[rgba(245,245,245,0.08)] rounded-xl p-5 hover:border-[#D4AF37]/30 transition-all group"
                >
                  <div className="flex items-center gap-3 mb-4">
                    <div className="w-10 h-10 rounded-xl bg-[rgba(212,175,55,0.1)] flex items-center justify-center">
                      <Icon className="w-5 h-5 text-[#D4AF37]" />
                    </div>
                    <div>
                      <div className="font-semibold text-[#F5F5F5] text-sm">{stock.company_name}</div>
                      <div className={`text-xs ${stock.price_change >= 0 ? "text-green-400" : "text-red-400"}`}>
                        {stock.price_change >= 0 ? "+" : ""}{stock.price_change}% today
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-2xl font-bold text-[#D4AF37]">${stock.current_price.toLocaleString()}</span>
                    <button
                      onClick={() => setPurchaseModal(stock)}
                      className="flex items-center gap-1 px-3 py-2 rounded-lg bg-[#D4AF37] text-[#0A0A0A] text-xs font-semibold hover:bg-[#E8C547] transition-colors"
                    >
                      Invest <ArrowUpRight className="w-3 h-3" />
                    </button>
                  </div>
                </motion.div>
              )
            })}
          </div>
        </div>
      </div>
    </main>
  )
}
