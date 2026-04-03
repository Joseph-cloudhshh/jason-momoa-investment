"use client"

import { useState, useEffect } from "react"
import { motion, AnimatePresence } from "framer-motion"
import {
  Crown, Users, Shield, TrendingUp, Bell, CheckCircle, X,
  LogOut, Eye, RefreshCw, MessageSquare, DollarSign, Lock,
  AlertCircle, ChevronDown, ChevronUp
} from "lucide-react"
import { useRouter } from "next/navigation"
import { supabase } from "@/lib/supabase"
import Image from "next/image"

const ADMIN_PIN = "6334"

interface Profile {
  id: string
  email: string
  full_name: string
  portfolio_value: number
  portfolio_change: number
  total_invested: number
  available_balance: number
  dashboard_message: string | null
  created_at: string
}

interface KycSubmission {
  id: string
  user_id: string
  full_name: string
  date_of_birth: string
  address: string
  id_type: string
  id_number: string
  id_image_url: string
  selfie_url: string
  status: string
  admin_note: string
  submitted_at: string
}

interface StockPrice {
  id: string
  company_name: string
  current_price: number
  price_change: number
}

interface PurchaseRequest {
  id: string
  user_email: string
  company_name: string
  price_per_share: number
  total_amount: number
  status: string
  created_at: string
}

export default function AdminPage() {
  const router = useRouter()
  const [pinEntered, setPinEntered] = useState("")
  const [pinVerified, setPinVerified] = useState(false)
  const [pinError, setPinError] = useState(false)
  const [activeTab, setActiveTab] = useState<"users" | "kyc" | "stocks" | "requests">("users")

  const [users, setUsers] = useState<Profile[]>([])
  const [kycs, setKycs] = useState<KycSubmission[]>([])
  const [stocks, setStocks] = useState<StockPrice[]>([])
  const [requests, setRequests] = useState<PurchaseRequest[]>([])
  const [loading, setLoading] = useState(false)

  // Edit states
  const [editingUser, setEditingUser] = useState<string | null>(null)
  const [editingStock, setEditingStock] = useState<string | null>(null)
  const [userEdits, setUserEdits] = useState<Partial<Profile & { dashboard_message: string }>>({})
  const [stockEdits, setStockEdits] = useState<{ current_price: number; price_change: number }>({ current_price: 0, price_change: 0 })
  const [kycNote, setKycNote] = useState<{ [id: string]: string }>({})
  const [expandedKyc, setExpandedKyc] = useState<string | null>(null)

  useEffect(() => {
    if (pinVerified) {
      checkAdmin()
    }
  }, [pinVerified])

  async function checkAdmin() {
    const { data: { user } } = await supabase.auth.getUser()
    if (!user) { router.push("/login"); return }
    const { data: profile } = await supabase.from("profiles").select("is_admin").eq("id", user.id).single()
    if (!profile?.is_admin) { router.push("/dashboard"); return }
    loadAll()
  }

  async function loadAll() {
    setLoading(true)
    const [{ data: u }, { data: k }, { data: s }, { data: r }] = await Promise.all([
      supabase.from("profiles").select("*").order("created_at", { ascending: false }),
      supabase.from("kyc_submissions").select("*").order("submitted_at", { ascending: false }),
      supabase.from("stock_prices").select("*").order("company_name"),
      supabase.from("purchase_requests").select("*").order("created_at", { ascending: false }),
    ])
    setUsers(u || [])
    setKycs(k || [])
    setStocks(s || [])
    setRequests(r || [])
    setLoading(false)
  }

  function handlePinSubmit() {
    if (pinEntered === ADMIN_PIN) {
      setPinVerified(true)
      setPinError(false)
    } else {
      setPinError(true)
      setPinEntered("")
    }
  }

  async function updateKyc(id: string, status: "approved" | "rejected") {
    await supabase
      .from("kyc_submissions")
      .update({ status, admin_note: kycNote[id] || "", reviewed_at: new Date().toISOString() })
      .eq("id", id)

    const kyc = kycs.find(k => k.id === id)
    await fetch("/api/notify", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        message: `✅ <b>KYC ${status.toUpperCase()}</b>\n\nUser: ${kyc?.full_name}\nStatus: ${status}\nNote: ${kycNote[id] || "None"}`,
      }),
    })
    loadAll()
  }

  async function updateUser(userId: string) {
    await supabase.from("profiles").update(userEdits).eq("id", userId)
    setEditingUser(null)
    setUserEdits({})
    loadAll()
  }

  async function updateStock(stockId: string) {
    await supabase
      .from("stock_prices")
      .update({ ...stockEdits, updated_at: new Date().toISOString() })
      .eq("id", stockId)
    setEditingStock(null)
    loadAll()
  }

  async function handleLogout() {
    await supabase.auth.signOut()
    router.push("/")
  }

  // PIN Screen
  if (!pinVerified) {
    return (
      <main className="min-h-screen bg-[#0A0A0A] flex items-center justify-center px-4">
        <div className="absolute top-1/4 left-1/4 w-[500px] h-[500px] bg-[#D4AF37]/5 rounded-full blur-[120px]" />
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          className="w-full max-w-sm relative z-10"
        >
          <div className="text-center mb-8">
            <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-[#D4AF37] to-[#8B7355] flex items-center justify-center mx-auto mb-4 shadow-[0_0_30px_rgba(212,175,55,0.3)]">
              <Lock className="w-8 h-8 text-[#0A0A0A]" />
            </div>
            <h1 className="text-2xl font-bold text-[#F5F5F5]">Admin Access</h1>
            <p className="text-[#F5F5F5]/40 text-sm mt-1">Enter your PIN to continue</p>
          </div>

          <div className="bg-[rgba(212,175,55,0.05)] border border-[rgba(245,245,245,0.08)] rounded-2xl p-8">
            {pinError && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="mb-4 px-4 py-3 rounded-xl bg-red-500/10 border border-red-500/20 text-red-400 text-sm text-center"
              >
                Incorrect PIN. Try again.
              </motion.div>
            )}

            <input
              type="password"
              maxLength={6}
              value={pinEntered}
              onChange={(e) => setPinEntered(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && handlePinSubmit()}
              placeholder="Enter PIN"
              className="w-full px-4 py-3 rounded-xl bg-[rgba(245,245,245,0.05)] border border-[rgba(245,245,245,0.1)] text-[#F5F5F5] placeholder-[#F5F5F5]/30 focus:outline-none focus:border-[#D4AF37] text-center text-xl tracking-[0.5em] transition-all mb-4"
            />

            <button
              onClick={handlePinSubmit}
              className="w-full py-3.5 rounded-xl bg-[#D4AF37] hover:bg-[#E8C547] text-[#0A0A0A] font-semibold transition-all shadow-[0_0_20px_rgba(212,175,55,0.3)]"
            >
              Unlock
            </button>
          </div>
        </motion.div>
      </main>
    )
  }

  const tabs = [
    { id: "users", label: "Users", icon: Users, count: users.length },
    { id: "kyc", label: "KYC", icon: Shield, count: kycs.filter(k => k.status === "pending").length },
    { id: "stocks", label: "Stock Prices", icon: TrendingUp, count: stocks.length },
    { id: "requests", label: "Purchases", icon: Bell, count: requests.filter(r => r.status === "pending").length },
  ] as const

  return (
    <main className="min-h-screen bg-[#0A0A0A] text-[#F5F5F5]">
      {/* Header */}
      <header className="sticky top-0 z-40 border-b border-[rgba(245,245,245,0.08)] bg-[#0A0A0A]/90 backdrop-blur-xl">
        <div className="container mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-[#D4AF37] to-[#8B7355] flex items-center justify-center">
              <Crown className="w-4 h-4 text-[#0A0A0A]" />
            </div>
            <div>
              <div className="text-sm font-bold text-[#F5F5F5]">Admin Panel</div>
              <div className="text-xs text-[#D4AF37]">Momoa Investments</div>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <button
              onClick={loadAll}
              disabled={loading}
              className="p-2 rounded-lg border border-[rgba(245,245,245,0.08)] text-[#F5F5F5]/40 hover:text-[#F5F5F5]/80 transition-colors"
            >
              <RefreshCw className={`w-4 h-4 ${loading ? "animate-spin" : ""}`} />
            </button>
            <button
              onClick={handleLogout}
              className="flex items-center gap-2 px-4 py-2 rounded-xl border border-[rgba(245,245,245,0.08)] text-[#F5F5F5]/60 hover:text-[#F5F5F5] text-sm transition-all"
            >
              <LogOut className="w-4 h-4" />
              Logout
            </button>
          </div>
        </div>
      </header>

      {/* Tabs */}
      <div className="border-b border-[rgba(245,245,245,0.08)] bg-[#0A0A0A]">
        <div className="container mx-auto px-6">
          <div className="flex gap-1 overflow-x-auto">
            {tabs.map(tab => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex items-center gap-2 px-5 py-4 text-sm font-medium border-b-2 transition-all whitespace-nowrap ${
                  activeTab === tab.id
                    ? "border-[#D4AF37] text-[#D4AF37]"
                    : "border-transparent text-[#F5F5F5]/40 hover:text-[#F5F5F5]/70"
                }`}
              >
                <tab.icon className="w-4 h-4" />
                {tab.label}
                {tab.count > 0 && (
                  <span className={`text-xs px-1.5 py-0.5 rounded-full ${
                    activeTab === tab.id ? "bg-[#D4AF37] text-[#0A0A0A]" : "bg-[rgba(245,245,245,0.1)] text-[#F5F5F5]/60"
                  }`}>
                    {tab.count}
                  </span>
                )}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="container mx-auto px-6 py-8 max-w-7xl">
        {/* USERS TAB */}
        {activeTab === "users" && (
          <div>
            <h2 className="text-xl font-bold text-[#F5F5F5] mb-6">All Users ({users.length})</h2>
            <div className="space-y-4">
              {users.map(user => (
                <div key={user.id} className="bg-[rgba(212,175,55,0.05)] border border-[rgba(245,245,245,0.08)] rounded-xl p-5">
                  <div className="flex items-start justify-between gap-4 flex-wrap">
                    <div>
                      <div className="font-semibold text-[#F5F5F5]">{user.full_name || "—"}</div>
                      <div className="text-[#F5F5F5]/40 text-sm">{user.email}</div>
                      <div className="text-[#F5F5F5]/30 text-xs mt-1">Joined: {new Date(user.created_at).toLocaleDateString()}</div>
                    </div>
                    <div className="flex items-center gap-3 flex-wrap">
                      <div className="text-right">
                        <div className="text-[#D4AF37] font-bold">${(user.portfolio_value || 0).toLocaleString()}</div>
                        <div className="text-[#F5F5F5]/40 text-xs">Portfolio Value</div>
                      </div>
                      <button
                        onClick={() => {
                          setEditingUser(user.id)
                          setUserEdits({
                            portfolio_value: user.portfolio_value,
                            portfolio_change: user.portfolio_change,
                            total_invested: user.total_invested,
                            available_balance: user.available_balance,
                            dashboard_message: user.dashboard_message || "",
                          })
                        }}
                        className="px-3 py-2 rounded-lg bg-[rgba(212,175,55,0.1)] text-[#D4AF37] text-xs font-medium hover:bg-[rgba(212,175,55,0.2)] transition-colors"
                      >
                        <Eye className="w-3.5 h-3.5 inline mr-1" />
                        Edit
                      </button>
                    </div>
                  </div>

                  {/* Edit Panel */}
                  <AnimatePresence>
                    {editingUser === user.id && (
                      <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: "auto" }}
                        exit={{ opacity: 0, height: 0 }}
                        className="mt-5 pt-5 border-t border-[rgba(245,245,245,0.08)] overflow-hidden"
                      >
                        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-4">
                          {[
                            { key: "portfolio_value", label: "Portfolio Value" },
                            { key: "portfolio_change", label: "Change %" },
                            { key: "total_invested", label: "Total Invested" },
                            { key: "available_balance", label: "Available Balance" },
                          ].map(field => (
                            <div key={field.key}>
                              <label className="block text-xs text-[#C9A66B] mb-1 uppercase tracking-wider">{field.label}</label>
                              <input
                                type="number"
                                value={(userEdits as Record<string, unknown>)[field.key] as number || 0}
                                onChange={(e) => setUserEdits(prev => ({ ...prev, [field.key]: parseFloat(e.target.value) }))}
                                className="w-full px-3 py-2 rounded-lg bg-[rgba(245,245,245,0.05)] border border-[rgba(245,245,245,0.1)] text-[#F5F5F5] text-sm focus:outline-none focus:border-[#D4AF37]"
                              />
                            </div>
                          ))}
                        </div>
                        <div className="mb-4">
                          <label className="block text-xs text-[#C9A66B] mb-1 uppercase tracking-wider">Dashboard Message</label>
                          <div className="relative">
                            <MessageSquare className="absolute left-3 top-3 w-4 h-4 text-[#D4AF37]/40" />
                            <textarea
                              rows={2}
                              value={userEdits.dashboard_message || ""}
                              onChange={(e) => setUserEdits(prev => ({ ...prev, dashboard_message: e.target.value }))}
                              placeholder="Message shown on user's dashboard..."
                              className="w-full pl-9 pr-4 py-2 rounded-lg bg-[rgba(245,245,245,0.05)] border border-[rgba(245,245,245,0.1)] text-[#F5F5F5] text-sm focus:outline-none focus:border-[#D4AF37] resize-none"
                            />
                          </div>
                        </div>
                        <div className="flex gap-2">
                          <button
                            onClick={() => updateUser(user.id)}
                            className="px-4 py-2 rounded-lg bg-[#D4AF37] text-[#0A0A0A] text-sm font-semibold hover:bg-[#E8C547] transition-colors"
                          >
                            Save Changes
                          </button>
                          <button
                            onClick={() => setEditingUser(null)}
                            className="px-4 py-2 rounded-lg border border-[rgba(245,245,245,0.1)] text-[#F5F5F5]/60 text-sm hover:bg-[rgba(245,245,245,0.05)] transition-colors"
                          >
                            Cancel
                          </button>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* KYC TAB */}
        {activeTab === "kyc" && (
          <div>
            <h2 className="text-xl font-bold text-[#F5F5F5] mb-6">KYC Submissions</h2>
            {kycs.length === 0 ? (
              <div className="text-center py-16 text-[#F5F5F5]/30">No KYC submissions yet</div>
            ) : (
              <div className="space-y-4">
                {kycs.map(kyc => (
                  <div key={kyc.id} className="bg-[rgba(212,175,55,0.05)] border border-[rgba(245,245,245,0.08)] rounded-xl overflow-hidden">
                    <div
                      className="p-5 flex items-center justify-between cursor-pointer hover:bg-[rgba(212,175,55,0.03)] transition-colors"
                      onClick={() => setExpandedKyc(expandedKyc === kyc.id ? null : kyc.id)}
                    >
                      <div>
                        <div className="font-semibold text-[#F5F5F5]">{kyc.full_name}</div>
                        <div className="text-[#F5F5F5]/40 text-xs mt-0.5">{kyc.id_type} • {kyc.id_number}</div>
                        <div className="text-[#F5F5F5]/30 text-xs">{new Date(kyc.submitted_at).toLocaleString()}</div>
                      </div>
                      <div className="flex items-center gap-3">
                        <span className={`px-3 py-1 rounded-full text-xs font-medium ${
                          kyc.status === "approved" ? "bg-green-500/20 text-green-400" :
                          kyc.status === "rejected" ? "bg-red-500/20 text-red-400" :
                          "bg-amber-500/20 text-amber-400"
                        }`}>
                          {kyc.status}
                        </span>
                        {expandedKyc === kyc.id ? <ChevronUp className="w-4 h-4 text-[#F5F5F5]/40" /> : <ChevronDown className="w-4 h-4 text-[#F5F5F5]/40" />}
                      </div>
                    </div>

                    <AnimatePresence>
                      {expandedKyc === kyc.id && (
                        <motion.div
                          initial={{ opacity: 0, height: 0 }}
                          animate={{ opacity: 1, height: "auto" }}
                          exit={{ opacity: 0, height: 0 }}
                          className="border-t border-[rgba(245,245,245,0.08)] overflow-hidden"
                        >
                          <div className="p-5 space-y-4">
                            {/* Info */}
                            <div className="grid md:grid-cols-2 gap-4 text-sm">
                              <div>
                                <span className="text-[#C9A66B] text-xs uppercase tracking-wider">Date of Birth</span>
                                <div className="text-[#F5F5F5]">{kyc.date_of_birth}</div>
                              </div>
                              <div>
                                <span className="text-[#C9A66B] text-xs uppercase tracking-wider">Address</span>
                                <div className="text-[#F5F5F5]">{kyc.address}</div>
                              </div>
                            </div>

                            {/* Images */}
                            <div className="grid md:grid-cols-2 gap-4">
                              {kyc.id_image_url && (
                                <div>
                                  <div className="text-[#C9A66B] text-xs uppercase tracking-wider mb-2">ID Document</div>
                                  <div className="relative h-48 rounded-xl overflow-hidden border border-[rgba(245,245,245,0.08)]">
                                    <Image
                                      src={kyc.id_image_url}
                                      alt="ID Document"
                                      fill
                                      className="object-cover"
                                      unoptimized
                                    />
                                  </div>
                                  <a href={kyc.id_image_url} target="_blank" className="text-xs text-[#D4AF37] hover:underline mt-1 block">
                                    Open full size ↗
                                  </a>
                                </div>
                              )}
                              {kyc.selfie_url && (
                                <div>
                                  <div className="text-[#C9A66B] text-xs uppercase tracking-wider mb-2">Selfie with ID</div>
                                  <div className="relative h-48 rounded-xl overflow-hidden border border-[rgba(245,245,245,0.08)]">
                                    <Image
                                      src={kyc.selfie_url}
                                      alt="Selfie with ID"
                                      fill
                                      className="object-cover"
                                      unoptimized
                                    />
                                  </div>
                                  <a href={kyc.selfie_url} target="_blank" className="text-xs text-[#D4AF37] hover:underline mt-1 block">
                                    Open full size ↗
                                  </a>
                                </div>
                              )}
                            </div>

                            {kyc.status === "pending" && (
                              <div>
                                <label className="block text-xs text-[#C9A66B] mb-2 uppercase tracking-wider">Admin Note (optional)</label>
                                <textarea
                                  rows={2}
                                  value={kycNote[kyc.id] || ""}
                                  onChange={(e) => setKycNote(prev => ({ ...prev, [kyc.id]: e.target.value }))}
                                  placeholder="Reason for rejection or approval note..."
                                  className="w-full px-4 py-2 rounded-xl bg-[rgba(245,245,245,0.05)] border border-[rgba(245,245,245,0.1)] text-[#F5F5F5] text-sm focus:outline-none focus:border-[#D4AF37] resize-none mb-4"
                                />
                                <div className="flex gap-3">
                                  <button
                                    onClick={() => updateKyc(kyc.id, "approved")}
                                    className="flex items-center gap-2 px-4 py-2 rounded-lg bg-green-500/20 text-green-400 text-sm font-medium hover:bg-green-500/30 transition-colors"
                                  >
                                    <CheckCircle className="w-4 h-4" />
                                    Approve
                                  </button>
                                  <button
                                    onClick={() => updateKyc(kyc.id, "rejected")}
                                    className="flex items-center gap-2 px-4 py-2 rounded-lg bg-red-500/20 text-red-400 text-sm font-medium hover:bg-red-500/30 transition-colors"
                                  >
                                    <X className="w-4 h-4" />
                                    Reject
                                  </button>
                                </div>
                              </div>
                            )}

                            {kyc.status !== "pending" && kyc.admin_note && (
                              <div className="px-4 py-3 rounded-xl bg-[rgba(245,245,245,0.03)] border border-[rgba(245,245,245,0.06)]">
                                <div className="text-xs text-[#C9A66B] uppercase tracking-wider mb-1">Admin Note</div>
                                <div className="text-[#F5F5F5]/70 text-sm">{kyc.admin_note}</div>
                              </div>
                            )}
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* STOCK PRICES TAB */}
        {activeTab === "stocks" && (
          <div>
            <h2 className="text-xl font-bold text-[#F5F5F5] mb-6">Control Stock Prices</h2>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
              {stocks.map(stock => (
                <div key={stock.id} className="bg-[rgba(212,175,55,0.05)] border border-[rgba(245,245,245,0.08)] rounded-xl p-5">
                  <div className="flex items-center justify-between mb-3">
                    <div className="font-semibold text-[#F5F5F5] text-sm">{stock.company_name}</div>
                    <button
                      onClick={() => {
                        setEditingStock(stock.id)
                        setStockEdits({ current_price: stock.current_price, price_change: stock.price_change })
                      }}
                      className="px-3 py-1 rounded-lg bg-[rgba(212,175,55,0.1)] text-[#D4AF37] text-xs hover:bg-[rgba(212,175,55,0.2)] transition-colors"
                    >
                      Edit
                    </button>
                  </div>
                  <div className="text-2xl font-bold text-[#D4AF37] mb-1">${stock.current_price.toLocaleString()}</div>
                  <div className={`text-xs ${stock.price_change >= 0 ? "text-green-400" : "text-red-400"}`}>
                    {stock.price_change >= 0 ? "+" : ""}{stock.price_change}%
                  </div>

                  <AnimatePresence>
                    {editingStock === stock.id && (
                      <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: "auto" }}
                        exit={{ opacity: 0, height: 0 }}
                        className="mt-4 pt-4 border-t border-[rgba(245,245,245,0.08)] space-y-3 overflow-hidden"
                      >
                        <div>
                          <label className="block text-xs text-[#C9A66B] mb-1 uppercase tracking-wider">Price ($)</label>
                          <input
                            type="number"
                            value={stockEdits.current_price}
                            onChange={(e) => setStockEdits(prev => ({ ...prev, current_price: parseFloat(e.target.value) }))}
                            className="w-full px-3 py-2 rounded-lg bg-[rgba(245,245,245,0.05)] border border-[rgba(245,245,245,0.1)] text-[#F5F5F5] text-sm focus:outline-none focus:border-[#D4AF37]"
                          />
                        </div>
                        <div>
                          <label className="block text-xs text-[#C9A66B] mb-1 uppercase tracking-wider">Change %</label>
                          <input
                            type="number"
                            step="0.1"
                            value={stockEdits.price_change}
                            onChange={(e) => setStockEdits(prev => ({ ...prev, price_change: parseFloat(e.target.value) }))}
                            className="w-full px-3 py-2 rounded-lg bg-[rgba(245,245,245,0.05)] border border-[rgba(245,245,245,0.1)] text-[#F5F5F5] text-sm focus:outline-none focus:border-[#D4AF37]"
                          />
                        </div>
                        <div className="flex gap-2">
                          <button
                            onClick={() => updateStock(stock.id)}
                            className="flex-1 py-2 rounded-lg bg-[#D4AF37] text-[#0A0A0A] text-xs font-semibold hover:bg-[#E8C547] transition-colors"
                          >
                            Save
                          </button>
                          <button
                            onClick={() => setEditingStock(null)}
                            className="flex-1 py-2 rounded-lg border border-[rgba(245,245,245,0.1)] text-[#F5F5F5]/60 text-xs hover:bg-[rgba(245,245,245,0.05)] transition-colors"
                          >
                            Cancel
                          </button>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* PURCHASE REQUESTS TAB */}
        {activeTab === "requests" && (
          <div>
            <h2 className="text-xl font-bold text-[#F5F5F5] mb-6">Purchase Requests</h2>
            {requests.length === 0 ? (
              <div className="text-center py-16 text-[#F5F5F5]/30">No purchase requests yet</div>
            ) : (
              <div className="space-y-3">
                {requests.map(req => (
                  <div key={req.id} className="bg-[rgba(212,175,55,0.05)] border border-[rgba(245,245,245,0.08)] rounded-xl p-5 flex items-center justify-between gap-4 flex-wrap">
                    <div>
                      <div className="font-semibold text-[#F5F5F5] text-sm">{req.user_email}</div>
                      <div className="text-[#D4AF37] text-sm">{req.company_name}</div>
                      <div className="text-[#F5F5F5]/30 text-xs mt-0.5">{new Date(req.created_at).toLocaleString()}</div>
                    </div>
                    <div className="flex items-center gap-4">
                      <div className="text-right">
                        <div className="font-bold text-[#F5F5F5]">${req.total_amount.toLocaleString()}</div>
                        <div className="text-[#F5F5F5]/40 text-xs">Total</div>
                      </div>
                      <span className={`px-3 py-1 rounded-full text-xs font-medium ${
                        req.status === "pending" ? "bg-amber-500/20 text-amber-400" :
                        req.status === "contacted" ? "bg-blue-500/20 text-blue-400" :
                        "bg-green-500/20 text-green-400"
                      }`}>
                        {req.status}
                      </span>
                      {req.status === "pending" && (
                        <button
                          onClick={async () => {
                            await supabase.from("purchase_requests").update({ status: "contacted" }).eq("id", req.id)
                            loadAll()
                          }}
                          className="px-3 py-1.5 rounded-lg bg-[rgba(212,175,55,0.1)] text-[#D4AF37] text-xs font-medium hover:bg-[rgba(212,175,55,0.2)] transition-colors"
                        >
                          Mark Contacted
                        </button>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}
      </div>
    </main>
  )
}
