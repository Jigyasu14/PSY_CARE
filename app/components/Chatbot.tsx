"use client";

import { useState, useRef, useEffect } from "react";
import { useRouter } from "next/navigation";

type Message = {
  role: "user" | "bot";
  text: string;
  suggestion?: string | null;
  emotion?: string | null;
};

export default function Chatbot() {
  const [messages, setMessages] = useState<Message[]>([
    {
      role: "bot",
      text: "Hey, I'm glad you're here. How are you feeling today? You can share anything — there's no wrong answer.",
    },
  ]);
  const [input, setInput] = useState("");
  const [open, setOpen] = useState(false);
  const [loading, setLoading] = useState(false);
  const chatEndRef = useRef<HTMLDivElement | null>(null);
  const router = useRouter();

  const emotionLabels: Record<string, string> = {
    sadness: "Sadness detected",
    fear: "Anxiety detected",
    anger: "Anger detected",
    joy: "Joy detected",
    disgust: "Frustration detected",
    neutral: "Feeling noticed",
    surprise: "Surprise detected",
  };

  const suggestionLabels: Record<string, string> = {
    breathing: "🌬️ Try breathing exercise",
    grounding: "🌿 Try grounding exercise",
    journaling: "📓 Open journal",
  };

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, loading]);

  const sendMessage = async () => {
    if (!input.trim()) return;
    const userMessage: Message = { role: "user", text: input };
    setMessages((prev) => [...prev, userMessage]);
    setInput("");
    setLoading(true);

    try {
      const res = await fetch("http://127.0.0.1:8000/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ text: userMessage.text }),
      });
      const data = await res.json();

      // Pick top emotion label if returned
      let emotionLabel: string | null = null;
      if (Array.isArray(data.emotions) && data.emotions.length > 0) {
        const top = data.emotions.reduce((a: any, b: any) =>
          b.score > a.score ? b : a
        );
        emotionLabel = emotionLabels[top.label] ?? null;
      }

      setMessages((prev) => [
        ...prev,
        {
          role: "bot",
          text: data.reply,
          suggestion: data.suggestion,
          emotion: emotionLabel,
        },
      ]);
    } catch {
      setMessages((prev) => [
        ...prev,
        {
          role: "bot",
          text: "Couldn't reach the server right now. Please make sure the backend is running.",
        },
      ]);
    }
    setLoading(false);
  };

  return (
    <>
      {/* ── FLOATING BUTTON ── */}
      <button
        className="chatbot-fab"
        onClick={() => setOpen(!open)}
        aria-label="Open PsyCare chatbot"
      >
        {open ? "✕" : "💬"}
      </button>

      {/* ── CHAT WINDOW ── */}
      {open && (
        <div className="chatbot-window">

          {/* Header */}
          <div className="chatbot-header">
            <div className="chatbot-header-avatar">🌿</div>
            <div>
              <div className="chatbot-header-name">PsyCare Assistant</div>
              <div className="chatbot-header-status">
                <div className="online-dot" />
                Here for you
              </div>
            </div>
          </div>

          {/* Messages */}
          <div className="chatbot-messages">
            {messages.map((msg, i) => (
              <div key={i} className={`chat-msg ${msg.role}`}>
                <div className="chat-msg-avatar">
                  {msg.role === "bot" ? "🌿" : "You"}
                </div>
                <div>
                  <div className="chat-bubble">{msg.text}</div>

                  {/* Emotion tag */}
                  {msg.emotion && (
                    <div>
                      <span className="emotion-tag">{msg.emotion}</span>
                    </div>
                  )}

                  {/* Suggestion button → navigates to exercise page */}
                  {msg.suggestion && (
                    <div>
                      <button
                        className="sug-btn-chat"
                        onClick={() => router.push(`/exercises/${msg.suggestion}`)}
                      >
                        {suggestionLabels[msg.suggestion!] ?? `Try ${msg.suggestion}`} →
                      </button>
                    </div>
                  )}
                </div>
              </div>
            ))}

            {/* Typing indicator */}
            {loading && (
              <div className="typing-indicator">
                <span /><span /><span />
              </div>
            )}
            <div ref={chatEndRef} />
          </div>

          {/* Input */}
          <div className="chatbot-input-row">
            <textarea
              className="chatbot-input"
              value={input}
              rows={1}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter" && !e.shiftKey) {
                  e.preventDefault();
                  sendMessage();
                }
              }}
              placeholder="How are you feeling right now?"
            />
            <button className="chatbot-send" onClick={sendMessage}>
              ➤
            </button>
          </div>
        </div>
      )}
    </>
  );
}