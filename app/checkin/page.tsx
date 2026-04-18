"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";

const moods = [
  { emoji: "😊", label: "Happy" },
  { emoji: "😌", label: "Calm" },
  { emoji: "😟", label: "Anxious" },
  { emoji: "😢", label: "Sad" },
  { emoji: "😤", label: "Angry" },
  { emoji: "😐", label: "Neutral" },
];

const suggestions: Record<string, { page: string; icon: string; label: string; desc: string }[]> = {
  Happy: [
    { page: "journaling", icon: "📓", label: "Journal it out", desc: "Capture this feeling" },
    { page: "breathing", icon: "🌬️", label: "Breathing exercise", desc: "Stay centred" },
  ],
  Calm: [
    { page: "journaling", icon: "📓", label: "Journal it out", desc: "Reflect on today" },
    { page: "grounding", icon: "🌿", label: "Grounding exercise", desc: "Stay present" },
  ],
  Anxious: [
    { page: "breathing", icon: "🌬️", label: "Breathing exercise", desc: "Calm your body" },
    { page: "grounding", icon: "🌿", label: "Grounding exercise", desc: "Anchor to now" },
  ],
  Sad: [
    { page: "journaling", icon: "📓", label: "Journal it out", desc: "Process your thoughts" },
    { page: "breathing", icon: "🌬️", label: "Breathing exercise", desc: "Find some calm" },
  ],
  Angry: [
    { page: "breathing", icon: "🌬️", label: "Breathing exercise", desc: "Release tension" },
    { page: "grounding", icon: "🌿", label: "Grounding exercise", desc: "Return to calm" },
  ],
  Neutral: [
    { page: "grounding", icon: "🌿", label: "Grounding exercise", desc: "Anchor to now" },
    { page: "journaling", icon: "📓", label: "Journal it out", desc: "Reflect on today" },
  ],
};

const resultMessages: Record<string, { emotion: string; msg: string }> = {
  Happy: { emotion: "Joy & positivity", msg: "That warmth you feel is real. Let's capture it in your journal — it'll help on harder days." },
  Calm: { emotion: "Calm & presence", msg: "You're in a good space. A short reflection or grounding session can deepen that peace." },
  Anxious: { emotion: "Anxiety & tension", msg: "Anxiety can make everything feel bigger. A breathing exercise can ground you right now." },
  Sad: { emotion: "Sadness & heaviness", msg: "It's okay to feel sad. Writing about it can help you process and gently release what's heavy." },
  Angry: { emotion: "Anger & frustration", msg: "Your feelings are valid. Box breathing is excellent for releasing built-up tension safely." },
  Neutral: { emotion: "A neutral moment", msg: "Sometimes we just exist — and that's okay. A gentle exercise can help you check in with yourself." },
};

export default function CheckIn() {
  const [step, setStep] = useState(1);
  const [selectedMood, setSelectedMood] = useState<string | null>(null);
  const [text, setText] = useState("");
  const router = useRouter();

  const result = resultMessages[selectedMood ?? "Neutral"];
  const sugCards = suggestions[selectedMood ?? "Neutral"];

  return (
    <div style={{ background: "var(--cream)", minHeight: "calc(100vh - 68px)", padding: "60px 40px" }}>
      <div style={{ maxWidth: "580px", margin: "0 auto" }}>

        {/* Step indicator */}
        <div style={{ display: "flex", gap: "6px", marginBottom: "36px" }}>
          {[1, 2, 3].map((s) => (
            <div
              key={s}
              style={{
                height: "4px", flex: 1, borderRadius: "2px",
                background: s <= step ? "var(--moss)" : "var(--stone-light)",
                transition: "background 0.3s",
              }}
            />
          ))}
        </div>

        {/* STEP 1 */}
        {step === 1 && (
          <div>
            <div style={{ fontSize: "12px", color: "var(--clay)", fontWeight: 500, letterSpacing: "0.5px", marginBottom: "8px" }}>
              Step 1 of 3
            </div>
            <h1 style={{ fontFamily: "'Lora', serif", fontSize: "28px", color: "var(--bark)", marginBottom: "8px" }}>
              How are you feeling right now?
            </h1>
            <p style={{ fontSize: "14px", color: "var(--text-muted)", lineHeight: 1.7, marginBottom: "32px" }}>
              No judgment here. Pick whatever feels closest to your current state.
            </p>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: "12px", marginBottom: "32px" }}>
              {moods.map((m) => (
                <div
                  key={m.label}
                  className={`mood-option ${selectedMood === m.label ? "selected" : ""}`}
                  onClick={() => setSelectedMood(m.label)}
                >
                  <span className="mood-emoji">{m.emoji}</span>
                  {m.label}
                </div>
              ))}
            </div>
            <button
              className="btn-moss"
              onClick={() => selectedMood && setStep(2)}
              style={{ opacity: selectedMood ? 1 : 0.5 }}
            >
              Continue →
            </button>
          </div>
        )}

        {/* STEP 2 */}
        {step === 2 && (
          <div>
            <div style={{ fontSize: "12px", color: "var(--clay)", fontWeight: 500, letterSpacing: "0.5px", marginBottom: "8px" }}>
              Step 2 of 3
            </div>
            <h1 style={{ fontFamily: "'Lora', serif", fontSize: "28px", color: "var(--bark)", marginBottom: "8px" }}>
              Tell us a little more
            </h1>
            <p style={{ fontSize: "14px", color: "var(--text-muted)", lineHeight: 1.7, marginBottom: "24px" }}>
              Write freely — our AI will understand what you're going through. (Optional)
            </p>
            <textarea
              value={text}
              onChange={(e) => setText(e.target.value)}
              placeholder="e.g. I've been feeling overwhelmed at work lately and can't seem to switch off..."
              style={{
                width: "100%", minHeight: "130px", border: "1.5px solid var(--stone-light)",
                borderRadius: "14px", padding: "16px", fontSize: "14px",
                fontFamily: "'DM Sans', sans-serif", resize: "none", outline: "none",
                background: "var(--white)", color: "var(--text)", lineHeight: 1.65,
                transition: "border-color 0.2s", marginBottom: "24px",
              }}
              onFocus={(e) => (e.target.style.borderColor = "var(--clay)")}
              onBlur={(e) => (e.target.style.borderColor = "var(--stone-light)")}
            />
            <div style={{ display: "flex", gap: "12px" }}>
              <button className="btn-back" onClick={() => setStep(1)}>← Back</button>
              <button className="btn-moss" onClick={() => setStep(3)}>Analyse my mood →</button>
            </div>
          </div>
        )}

        {/* STEP 3 — Results */}
        {step === 3 && (
          <div>
            <div style={{ fontSize: "12px", color: "var(--clay)", fontWeight: 500, letterSpacing: "0.5px", marginBottom: "8px" }}>
              Step 3 of 3
            </div>
            <h1 style={{ fontFamily: "'Lora', serif", fontSize: "28px", color: "var(--bark)", marginBottom: "24px" }}>
              Here's what we found
            </h1>

            {/* Result box */}
            <div style={{
              background: "var(--cream2)", borderRadius: "20px", padding: "28px",
              border: "1px solid var(--clay-light)", marginBottom: "24px",
            }}>
              <div style={{ fontSize: "12px", color: "var(--text-muted)", marginBottom: "6px" }}>Detected emotion</div>
              <div style={{ fontFamily: "'Lora', serif", fontSize: "24px", color: "var(--clay-dark)", marginBottom: "10px" }}>
                {result.emotion}
              </div>
              <div style={{ fontSize: "14px", color: "var(--text-muted)", lineHeight: 1.7 }}>{result.msg}</div>
            </div>

            {/* Suggestions */}
            <div style={{ fontSize: "13px", fontWeight: 500, color: "var(--bark)", marginBottom: "14px" }}>
              Suggested for you
            </div>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "12px", marginBottom: "24px" }}>
              {sugCards.map((s) => (
                <div
                  key={s.page}
                  className="sug"
                  onClick={() => router.push(`/exercises/${s.page}`)}
                  style={{
                    background: "var(--white)", border: "1px solid var(--stone-light)",
                    borderRadius: "14px", padding: "18px", cursor: "pointer",
                    transition: "all 0.2s", display: "flex", gap: "14px", alignItems: "center",
                  }}
                  onMouseEnter={(e) => {
                    (e.currentTarget as HTMLElement).style.borderColor = "var(--moss)";
                    (e.currentTarget as HTMLElement).style.background = "var(--moss-light)";
                  }}
                  onMouseLeave={(e) => {
                    (e.currentTarget as HTMLElement).style.borderColor = "var(--stone-light)";
                    (e.currentTarget as HTMLElement).style.background = "var(--white)";
                  }}
                >
                  <span style={{ fontSize: "22px" }}>{s.icon}</span>
                  <div>
                    <div style={{ fontSize: "13px", fontWeight: 500, color: "var(--bark)" }}>{s.label}</div>
                    <div style={{ fontSize: "12px", color: "var(--text-muted)", marginTop: "2px" }}>{s.desc}</div>
                  </div>
                </div>
              ))}
            </div>

            <button className="btn-back" onClick={() => { setStep(1); setSelectedMood(null); setText(""); }}>
              ↺ Start over
            </button>
          </div>
        )}
      </div>
    </div>
  );
}