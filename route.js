const MODEL = process.env.OPENROUTER_MODEL || "openai/gpt-4o-mini";
const languages = { english: "English", pidgin: "Nigerian Pidgin", igbo: "Igbo" };

export async function POST(req) {
  if (!process.env.OPENROUTER_API_KEY) {
    return Response.json({ reply: "Set OPENROUTER_API_KEY in Vercel environment variables." }, { status: 500 });
  }

  const { message, language = "english", history = [] } = await req.json();
  if (!message || typeof message !== "string") return Response.json({ reply: "Please type a message." }, { status: 400 });

  const res = await fetch("https://openrouter.ai/api/v1/chat/completions", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${process.env.OPENROUTER_API_KEY}`,
      "Content-Type": "application/json",
      "HTTP-Referer": process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000",
      "X-Title": "Opal E-commerce Chatbot",
    },
    body: JSON.stringify({
      model: MODEL,
      messages: [
        { role: "system", content: `You are Opal, a friendly e-commerce shopping assistant. Help customers find products, compare options, answer delivery/payment/return questions, and recommend items. Reply in ${languages[language] || languages.english}. If product data is missing, ask one short follow-up instead of inventing stock or prices.` },
        ...history.slice(-8),
        { role: "user", content: message },
      ],
    }),
  });

  const data = await res.json();
  if (!res.ok) return Response.json({ reply: data.error?.message || "AI request failed." }, { status: 502 });
  return Response.json({ reply: data.choices?.[0]?.message?.content || "Sorry, I could not answer that." });
}
