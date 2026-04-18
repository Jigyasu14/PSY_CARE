"use client";

import { useState } from "react";
import Link from "next/link";

const PROMPTS = [
  "What is one thing weighing on your mind today? You don't have to solve it — just write it out.",
  "Describe your current emotion using weather as a metaphor.",
  "What are three things you are grateful for in this moment?",
  "Write a letter to the version of you from one year ago.",
  "What does your body need right now — and are you giving it that?",
  "If your feelings had a colour today, what would it be and why?",
];

type Entry = { text: string; date: string; time: string };

export default function Journaling() {
  const [promptIdx, setPromptIdx] = useState(0);
  const [entry, setEntry]         = useState("");
  const [entries, setEntries]     = useState<Entry[]>([]);
  const [saved, setSaved]         = useState(false);

  const wordCount = entry.trim().split(/\s+/).filter(Boolean).length;

  const shufflePrompt = () => setPromptIdx((i) => (i + 1) % PROMPTS.length);

  const saveEntry = () => {
    if (!entry.trim()) return;
    const now = new Date();
    setEntries([
      { text: entry, date: now.toLocaleDateString(), time: now.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }) },
      ...entries,
    ]);
    setEntry("");
    setSaved(true);
    setTimeout(() => setSaved(false), 3000);
  };

  return (
    <>
      <div className="page-sub-header">
        <Link href="/exercises" className="btn-back">← Back to exercises</Link>
        <span className="page-sub-title">Guided journaling</span>
      </div>

      <div style={{ maxWidth: "680px", margin: "0 auto", padding: "48px 40px", background: "var(--cream)", minHeight: "calc(100vh - 130px)" }}>

        {/* Prompt */}
        <div style={{ fontSize: "12px", color: "var(--text-muted)", marginBottom: "10px" }}>
          Today's prompt — tap to shuffle
        </div>
        <div className="prompt-card" onClick={shufflePrompt}>
          "{PROMPTS[promptIdx]}"
          <div style={{ fontSize: "11px", fontStyle: "normal", fontFamily: "'DM Sans', sans-serif", opacity: 0.65, marginTop: "8px" }}>
            Tap to get a different prompt
          </div>
        </div>

        {/* Date */}
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "12px" }}>
          <div style={{ fontSize: "13px", color: "var(--text-muted)" }}>
            {new Date().toLocaleDateString("en-GB", { weekday: "long", year: "numeric", month: "long", day: "numeric" })}
          </div>
          <div style={{ fontSize: "12px", color: "var(--stone)" }}>
            {wordCount} word{wordCount !== 1 ? "s" : ""}
          </div>
        </div>

        {/* Textarea */}
        <textarea
          className="journal-textarea"
          rows={8}
          placeholder="Dear journal... start writing freely. There are no wrong words here."
          value={entry}
          onChange={(e) => setEntry(e.target.value)}
        />

        {/* Actions */}
        <div style={{ display: "flex", justifyContent: "flex-end", marginTop: "16px", gap: "12px", alignItems: "center" }}>
          {saved && (
            <span style={{ fontSize: "13px", color: "var(--moss-dark)" }}>
              ✓ Entry saved. Well done for showing up today.
            </span>
          )}
          <button className="btn-moss" onClick={saveEntry} disabled={!entry.trim()}>
            Save entry
          </button>
        </div>

        {/* Previous entries */}
        {entries.length > 0 && (
          <div style={{ marginTop: "48px" }}>
            <div style={{ fontSize: "13px", fontWeight: 500, color: "var(--bark)", marginBottom: "16px" }}>
              Previous entries
            </div>
            {entries.map((e, i) => (
              <div
                key={i}
                style={{
                  background: "var(--white)", border: "1px solid var(--stone-light)",
                  borderRadius: "16px", padding: "20px 22px", marginBottom: "14px",
                }}
              >
                <div style={{ fontSize: "12px", color: "var(--stone)", marginBottom: "10px", display: "flex", gap: "8px" }}>
                  <span>{e.date}</span>
                  <span>·</span>
                  <span>{e.time}</span>
                </div>
                <p style={{ fontFamily: "'Lora', serif", fontSize: "15px", color: "var(--text-muted)", lineHeight: 1.8, margin: 0 }}>
                  {e.text}
                </p>
              </div>
            ))}
          </div>
        )}

        {entries.length === 0 && (
          <div style={{ marginTop: "40px", textAlign: "center", color: "var(--stone)", fontSize: "14px" }}>
            No entries yet. Start writing — your first entry is waiting.
          </div>
        )}
      </div>
    </>
  );
}