"use client";

import { useEffect, useRef, useState } from "react";

function FormattedMessage({ text }) {
  return text.split("\n").map((line, lineIndex) => (
    <p key={lineIndex}>
      {line.split(/(\*\*[^*]+\*\*)/g).map((part, partIndex) =>
        part.startsWith("**") && part.endsWith("**") ? <strong key={partIndex}>{part.slice(2, -2)}</strong> : part
      )}
    </p>
  ));
}

export default function Home() {
  const [language, setLanguage] = useState("english");
  const [input, setInput] = useState("");
  const [messages, setMessages] = useState([
    { role: "assistant", content: "Hello 👋 I’m Opal. What are you shopping for today?" },
  ]);
  const [loading, setLoading] = useState(false);
  const chatEndRef = useRef(null);

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, loading]);

  async function sendMessage(event) {
    event.preventDefault();
    const message = input.trim();
    if (!message || loading) return;

    const nextMessages = [...messages, { role: "user", content: message }];
    setMessages(nextMessages);
    setInput("");
    setLoading(true);

    try {
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message, language, history: nextMessages.slice(-8) }),
      });
      const data = await res.json();
      setMessages([...nextMessages, { role: "assistant", content: data.reply || "Sorry, I could not answer that." }]);
    } catch {
      setMessages([...nextMessages, { role: "assistant", content: "Network error. Please try again." }]);
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="chat-wrapper">
      <section className="hero">
        <div>
          <span className="badge">AI shopping assistant</span>
          <h1>Opal Commerce</h1>
          <p>Ask about products, delivery, returns, payments, or gift ideas in English, Pidgin, or Igbo.</p>
        </div>
        <select value={language} onChange={(e) => setLanguage(e.target.value)} aria-label="Reply language">
          <option value="english">English</option>
          <option value="pidgin">Pidgin</option>
          <option value="igbo">Igbo</option>
        </select>
      </section>

      <div className="chat-box" aria-live="polite">
        {messages.map((msg, index) => (
          <div key={index} className={msg.role === "user" ? "user-message" : "bot-message"}>
            <FormattedMessage text={msg.content} />
          </div>
        ))}
        {loading && <div className="bot-message loading">Opal is thinking…</div>}
        <div ref={chatEndRef} />
      </div>

      <form className="chat-input" onSubmit={sendMessage}>
        <input value={input} onChange={(e) => setInput(e.target.value)} placeholder="Ask for shoes, phones, delivery info..." autoComplete="off" />
        <button type="submit" disabled={loading}>{loading ? "…" : "Send"}</button>
      </form>
    </main>
  );
}
