import { NextRequest, NextResponse } from "next/server"

export async function POST(req: NextRequest) {
  try {
    const { message } = await req.json()

    const botToken = "8254167768:AAEhFAsBZVPhPY3ZOvsHH4rnh8gPVMiuy5w"
    const chatId = "8395890588"

    const res = await fetch(`https://api.telegram.org/bot${botToken}/sendMessage`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        chat_id: chatId,
        text: message,
        parse_mode: "HTML",
      }),
    })

    if (!res.ok) {
      const data = await res.json()
      console.error("Telegram error:", data)
      return NextResponse.json({ error: "Telegram failed" }, { status: 500 })
    }

    return NextResponse.json({ ok: true })
  } catch (err) {
    console.error("Notify error:", err)
    return NextResponse.json({ error: "Server error" }, { status: 500 })
  }
}
