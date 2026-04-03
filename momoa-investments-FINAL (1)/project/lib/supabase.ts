import { createClient } from '@supabase/supabase-js'

const supabaseUrl = 'https://zidlircfvkfqoxqdjfml.supabase.co'
const supabaseAnonKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InppZGxpcmNmdmtmcW94cWRqZm1sIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzUxNDgxMTQsImV4cCI6MjA5MDcyNDExNH0.pvZE0fzBaEF_uOlHe3E7xtTpVn2qSlJDPtZCSSvyrL4'

export const supabase = createClient(supabaseUrl, supabaseAnonKey)

export type Profile = {
  id: string
  email: string
  full_name: string | null
  phone: string | null
  created_at: string
  portfolio_value: number
  portfolio_change: number
  total_invested: number
  available_balance: number
  dashboard_message: string | null
  is_admin: boolean
}

export type KYCSubmission = {
  id: string
  user_id: string
  full_name: string
  date_of_birth: string
  address: string
  id_type: string
  id_number: string
  id_image_url: string | null
  selfie_url: string | null
  status: 'pending' | 'approved' | 'rejected'
  admin_note: string | null
  submitted_at: string
  reviewed_at: string | null
}

export type StockPrice = {
  id: string
  company_name: string
  current_price: number
  price_change: number
  updated_at: string
}

export type PurchaseRequest = {
  id: string
  user_id: string
  user_email: string
  company_name: string
  shares_requested: number
  price_per_share: number
  total_amount: number
  status: 'pending' | 'approved' | 'rejected' | 'contacted'
  created_at: string
}

export type StockHolding = {
  id: string
  user_id: string
  company_name: string
  shares: number
  purchase_price: number
  current_price: number
  created_at: string
  updated_at: string
}

// Telegram notification helper
export async function sendTelegramNotification(message: string) {
  const botToken = '8254167768:AAEhFAsBZVPhPY3ZOvsHH4rnh8gPVMiuy5w'
  const chatId = '8395890588'
  try {
    await fetch(`https://api.telegram.org/bot${botToken}/sendMessage`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        chat_id: chatId,
        text: message,
        parse_mode: 'HTML',
      }),
    })
  } catch (e) {
    console.error('Telegram notification failed:', e)
  }
}
