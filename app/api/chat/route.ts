import { NextResponse } from "next/server"

type ClientMessage = {
  role: "user" | "assistant"
  content: string
}

type GeminiPart = { text: string }

type GeminiContent = {
  role: "user" | "model"
  parts: GeminiPart[]
}

export async function POST(req: Request) {
  try {
    const apiKey = process.env.GEMINI_API_KEY ?? process.env.gemini_api_key

    if (!apiKey) {
      return NextResponse.json(
        {
          error: "Missing Gemini API key. Set GEMINI_API_KEY (recommended) or gemini_api_key in your env file.",
        },
        { status: 500 },
      )
    }

    const body = (await req.json()) as { messages?: ClientMessage[] }

    if (!body?.messages?.length) {
      return NextResponse.json({ error: "No messages provided" }, { status: 400 })
    }

    const contents: GeminiContent[] = body.messages
      .filter((m) => typeof m?.content === "string" && m.content.trim().length > 0)
      .map((m) => ({
        role: m.role === "assistant" ? "model" : "user",
        parts: [{ text: m.content }],
      }))

    // Basic “persona” nudge (kept small to avoid overpowering the chat).
    contents.unshift({
      role: "user",
      parts: [
        {
          text: "You are Smart Food Assistant. Help users discover restaurants, cuisines, offers, and delivery options. Be concise and friendly.",
        },
      ],
    })

    const geminiRes = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash:generateContent?key=${apiKey}`,
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          contents,
          generationConfig: {
            temperature: 0.7,
          },
        }),
      },
    )

    if (!geminiRes.ok) {
      const details = await geminiRes.text().catch(() => "")
      return NextResponse.json(
        {
          error: "Gemini request failed",
          details,
        },
        { status: geminiRes.status },
      )
    }

    const data = (await geminiRes.json()) as any

    const replyText =
      data?.candidates?.[0]?.content?.parts?.map((p: any) => p?.text).filter(Boolean).join("")?.trim() ??
      ""

    return NextResponse.json({ reply: replyText || "Sorry—no response was generated." })
  } catch (err) {
    return NextResponse.json(
      {
        error: "Unexpected server error",
      },
      { status: 500 },
    )
  }
}
