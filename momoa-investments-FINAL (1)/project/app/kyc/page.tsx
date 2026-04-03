"use client"

import { useState, useRef } from "react"
import { motion } from "framer-motion"
import { Crown, Upload, CheckCircle, Shield, ArrowLeft } from "lucide-react"
import Link from "next/link"
import { useRouter } from "next/navigation"
import { supabase } from "@/lib/supabase"

export default function KycPage() {
  const router = useRouter()
  const idRef = useRef<HTMLInputElement>(null)
  const selfieRef = useRef<HTMLInputElement>(null)
  const [form, setForm] = useState({
    fullName: "",
    dateOfBirth: "",
    address: "",
    idType: "passport",
    idNumber: "",
  })
  const [idFile, setIdFile] = useState<File | null>(null)
  const [selfieFile, setSelfieFile] = useState<File | null>(null)
  const [loading, setLoading] = useState(false)
  const [success, setSuccess] = useState(false)
  const [error, setError] = useState("")

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }))
  }

  async function uploadFile(file: File, path: string) {
    const { data, error } = await supabase.storage
      .from("kyc-documents")
      .upload(path, file, { upsert: true })
    if (error) throw error
    const { data: urlData } = supabase.storage.from("kyc-documents").getPublicUrl(path)
    return urlData.publicUrl
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    setError("")

    if (!idFile || !selfieFile) {
      setError("Please upload both your ID and selfie.")
      return
    }

    setLoading(true)

    const { data: { user } } = await supabase.auth.getUser()
    if (!user) { router.push("/login"); return }

    try {
      const idUrl = await uploadFile(idFile, `${user.id}/id-${Date.now()}.${idFile.name.split(".").pop()}`)
      const selfieUrl = await uploadFile(selfieFile, `${user.id}/selfie-${Date.now()}.${selfieFile.name.split(".").pop()}`)

      await supabase.from("kyc_submissions").insert({
        user_id: user.id,
        full_name: form.fullName,
        date_of_birth: form.dateOfBirth,
        address: form.address,
        id_type: form.idType,
        id_number: form.idNumber,
        id_image_url: idUrl,
        selfie_url: selfieUrl,
      })

      // Notify admin
      await fetch("/api/notify", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          message: `🪪 <b>New KYC Submission</b>\n\n👤 Name: ${form.fullName}\n🆔 ID Type: ${form.idType}\n🆔 ID Number: ${form.idNumber}\n📧 User: ${user.email}\n📍 Address: ${form.address}\n🕐 Time: ${new Date().toLocaleString()}\n\n👉 Review at your admin panel`,
        }),
      })

      setSuccess(true)
      setTimeout(() => router.push("/dashboard"), 2500)
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : "Upload failed. Please try again.")
    }

    setLoading(false)
  }

  if (success) {
    return (
      <div className="min-h-screen bg-[#0A0A0A] flex items-center justify-center">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="text-center"
        >
          <div className="w-20 h-20 rounded-full bg-green-500/10 flex items-center justify-center mx-auto mb-4">
            <CheckCircle className="w-10 h-10 text-green-400" />
          </div>
          <h2 className="text-2xl font-bold text-[#F5F5F5] mb-2">KYC Submitted!</h2>
          <p className="text-[#F5F5F5]/50">Our team will review your documents shortly.</p>
        </motion.div>
      </div>
    )
  }

  return (
    <main className="min-h-screen bg-[#0A0A0A] text-[#F5F5F5] relative overflow-hidden">
      <div className="absolute top-1/4 left-1/4 w-[500px] h-[500px] bg-[#D4AF37]/5 rounded-full blur-[120px]" />

      {/* Header */}
      <header className="sticky top-0 z-40 border-b border-[rgba(245,245,245,0.08)] bg-[#0A0A0A]/80 backdrop-blur-xl">
        <div className="container mx-auto px-6 py-4 flex items-center gap-4">
          <Link href="/dashboard" className="text-[#F5F5F5]/40 hover:text-[#F5F5F5]/80 transition-colors">
            <ArrowLeft className="w-5 h-5" />
          </Link>
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-[#D4AF37] to-[#8B7355] flex items-center justify-center">
              <Crown className="w-4 h-4 text-[#0A0A0A]" />
            </div>
            <span className="font-semibold">Identity Verification</span>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-6 py-10 max-w-2xl relative z-10">
        <div className="text-center mb-8">
          <div className="w-16 h-16 rounded-2xl bg-[rgba(212,175,55,0.1)] flex items-center justify-center mx-auto mb-4">
            <Shield className="w-8 h-8 text-[#D4AF37]" />
          </div>
          <h1 className="text-2xl font-bold text-[#F5F5F5] mb-2">KYC Verification</h1>
          <p className="text-[#F5F5F5]/50 text-sm">We need to verify your identity to comply with regulations and protect your account.</p>
        </div>

        {error && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="mb-6 px-4 py-3 rounded-xl bg-red-500/10 border border-red-500/20 text-red-400 text-sm"
          >
            {error}
          </motion.div>
        )}

        <form onSubmit={handleSubmit} className="space-y-5">
          <div className="bg-[rgba(212,175,55,0.05)] border border-[rgba(245,245,245,0.08)] rounded-2xl p-6">
            <h3 className="text-sm font-semibold text-[#D4AF37] uppercase tracking-wider mb-5">Personal Information</h3>

            <div className="space-y-4">
              <div>
                <label className="block text-xs uppercase tracking-wider text-[#C9A66B] mb-2">Full Legal Name</label>
                <input
                  type="text"
                  name="fullName"
                  value={form.fullName}
                  onChange={handleChange}
                  required
                  placeholder="As it appears on your ID"
                  className="w-full px-4 py-3 rounded-xl bg-[rgba(245,245,245,0.05)] border border-[rgba(245,245,245,0.1)] text-[#F5F5F5] placeholder-[#F5F5F5]/30 focus:outline-none focus:border-[#D4AF37] text-sm transition-all"
                />
              </div>

              <div>
                <label className="block text-xs uppercase tracking-wider text-[#C9A66B] mb-2">Date of Birth</label>
                <input
                  type="date"
                  name="dateOfBirth"
                  value={form.dateOfBirth}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 rounded-xl bg-[rgba(245,245,245,0.05)] border border-[rgba(245,245,245,0.1)] text-[#F5F5F5] focus:outline-none focus:border-[#D4AF37] text-sm transition-all"
                />
              </div>

              <div>
                <label className="block text-xs uppercase tracking-wider text-[#C9A66B] mb-2">Residential Address</label>
                <textarea
                  name="address"
                  value={form.address}
                  onChange={handleChange}
                  required
                  rows={2}
                  placeholder="Full address including city and country"
                  className="w-full px-4 py-3 rounded-xl bg-[rgba(245,245,245,0.05)] border border-[rgba(245,245,245,0.1)] text-[#F5F5F5] placeholder-[#F5F5F5]/30 focus:outline-none focus:border-[#D4AF37] text-sm transition-all resize-none"
                />
              </div>
            </div>
          </div>

          <div className="bg-[rgba(212,175,55,0.05)] border border-[rgba(245,245,245,0.08)] rounded-2xl p-6">
            <h3 className="text-sm font-semibold text-[#D4AF37] uppercase tracking-wider mb-5">Document Details</h3>

            <div className="space-y-4">
              <div>
                <label className="block text-xs uppercase tracking-wider text-[#C9A66B] mb-2">ID Type</label>
                <select
                  name="idType"
                  value={form.idType}
                  onChange={handleChange}
                  className="w-full px-4 py-3 rounded-xl bg-[rgba(245,245,245,0.05)] border border-[rgba(245,245,245,0.1)] text-[#F5F5F5] focus:outline-none focus:border-[#D4AF37] text-sm transition-all"
                >
                  <option value="passport" className="bg-[#1A1A1A]">Passport</option>
                  <option value="national_id" className="bg-[#1A1A1A]">National ID Card</option>
                  <option value="drivers_license" className="bg-[#1A1A1A]">Driver&apos;s License</option>
                </select>
              </div>

              <div>
                <label className="block text-xs uppercase tracking-wider text-[#C9A66B] mb-2">ID Number</label>
                <input
                  type="text"
                  name="idNumber"
                  value={form.idNumber}
                  onChange={handleChange}
                  required
                  placeholder="Document number"
                  className="w-full px-4 py-3 rounded-xl bg-[rgba(245,245,245,0.05)] border border-[rgba(245,245,245,0.1)] text-[#F5F5F5] placeholder-[#F5F5F5]/30 focus:outline-none focus:border-[#D4AF37] text-sm transition-all"
                />
              </div>
            </div>
          </div>

          <div className="bg-[rgba(212,175,55,0.05)] border border-[rgba(245,245,245,0.08)] rounded-2xl p-6">
            <h3 className="text-sm font-semibold text-[#D4AF37] uppercase tracking-wider mb-5">Document Upload</h3>

            <div className="space-y-4">
              {/* ID Upload */}
              <div>
                <label className="block text-xs uppercase tracking-wider text-[#C9A66B] mb-2">ID Document Photo</label>
                <input ref={idRef} type="file" accept="image/*" onChange={(e) => setIdFile(e.target.files?.[0] || null)} className="hidden" />
                <button
                  type="button"
                  onClick={() => idRef.current?.click()}
                  className={`w-full py-6 rounded-xl border-2 border-dashed flex flex-col items-center gap-2 transition-all ${
                    idFile
                      ? "border-[#D4AF37] bg-[rgba(212,175,55,0.05)]"
                      : "border-[rgba(245,245,245,0.15)] hover:border-[#D4AF37]/50"
                  }`}
                >
                  <Upload className={`w-6 h-6 ${idFile ? "text-[#D4AF37]" : "text-[#F5F5F5]/40"}`} />
                  {idFile ? (
                    <span className="text-[#D4AF37] text-sm font-medium">{idFile.name}</span>
                  ) : (
                    <>
                      <span className="text-[#F5F5F5]/60 text-sm">Click to upload ID photo</span>
                      <span className="text-[#F5F5F5]/30 text-xs">JPG, PNG up to 10MB</span>
                    </>
                  )}
                </button>
              </div>

              {/* Selfie Upload */}
              <div>
                <label className="block text-xs uppercase tracking-wider text-[#C9A66B] mb-2">Selfie Holding ID</label>
                <p className="text-[#F5F5F5]/40 text-xs mb-2">Take a photo of yourself holding your ID document next to your face</p>
                <input ref={selfieRef} type="file" accept="image/*" onChange={(e) => setSelfieFile(e.target.files?.[0] || null)} className="hidden" />
                <button
                  type="button"
                  onClick={() => selfieRef.current?.click()}
                  className={`w-full py-6 rounded-xl border-2 border-dashed flex flex-col items-center gap-2 transition-all ${
                    selfieFile
                      ? "border-[#D4AF37] bg-[rgba(212,175,55,0.05)]"
                      : "border-[rgba(245,245,245,0.15)] hover:border-[#D4AF37]/50"
                  }`}
                >
                  <Upload className={`w-6 h-6 ${selfieFile ? "text-[#D4AF37]" : "text-[#F5F5F5]/40"}`} />
                  {selfieFile ? (
                    <span className="text-[#D4AF37] text-sm font-medium">{selfieFile.name}</span>
                  ) : (
                    <>
                      <span className="text-[#F5F5F5]/60 text-sm">Click to upload selfie with ID</span>
                      <span className="text-[#F5F5F5]/30 text-xs">JPG, PNG up to 10MB</span>
                    </>
                  )}
                </button>
              </div>
            </div>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full py-4 rounded-xl bg-[#D4AF37] hover:bg-[#E8C547] text-[#0A0A0A] font-semibold transition-all shadow-[0_0_20px_rgba(212,175,55,0.3)] hover:shadow-[0_0_30px_rgba(212,175,55,0.5)] disabled:opacity-60 flex items-center justify-center gap-2"
          >
            {loading ? (
              <div className="w-5 h-5 border-2 border-[#0A0A0A]/30 border-t-[#0A0A0A] rounded-full animate-spin" />
            ) : (
              <>
                <Shield className="w-5 h-5" />
                Submit for Verification
              </>
            )}
          </button>
        </form>
      </div>
    </main>
  )
}
