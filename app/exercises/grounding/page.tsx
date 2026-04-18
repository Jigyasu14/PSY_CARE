"use client";

import { useState } from "react";
import Link from "next/link";

const steps = [
  { num: "5", sense: "SEE", prompt: "Look around and name 5 things you can see in your environment right now.", count: 5 },
  { num: "4", sense: "TOUCH", prompt: "Notice 4 textures — the desk, your clothing, the chair beneath you, the air on your skin.", count: 4 },
  { num: "3", sense: "HEAR", prompt: "Listen carefully. What 3 sounds exist in this moment around you?", count: 3 },
  { num: "2", sense: "SMELL", prompt: "Take a slow breath. Notice 2 scents present in your environment.", count: 2 },
  { num: "1", sense: "TASTE", prompt: "Notice any taste currently present in your mouth.", count: 1 },
];

export default function Grounding() {
  const [done, setDone] = useState<number[]>([]);
  const [responses, setResponses] = useState<Record<string, string[]>>({});
  const [currentStep, setCurrentStep] = useState(0);
  const allDone = done.length === steps.length;

  const handleChange = (stepIdx: number, itemIdx: number, val: string) => {
    setResponses((prev) => {
      const updated = { ...prev };
      if (!updated[stepIdx]) updated[stepIdx] = [];
      updated[stepIdx][itemIdx] = val;
      return updated;
    });
  };

  const markDone = (i: number) => {
    if (!done.includes(i)) setDone([...done, i]);
    if (i < steps.length - 1) setCurrentStep(i + 1);
  };

  const step = steps[currentStep];

  return (
    <>
      <div className="page-sub-header">
        <Link href="/exercises" className="btn-back">← Back to exercises</Link>
        <span className="page-sub-title">5-4-3-2-1 grounding</span>
      </div>

      <div style={{ maxWidth: "580px", margin: "0 auto", padding: "50px 40px", background: "var(--cream)", minHeight: "calc(100vh - 130px)" }}>

        {/* Progress dots */}
        <div style={{ display: "flex", gap: "8px", marginBottom: "32px" }}>
          {steps.map((s, i) => (
            <div
              key={i}
              style={{
                width: "32px", height: "32px", borderRadius: "50%",
                background: done.includes(i) ? "var(--moss)" : i === currentStep ? "var(--clay-light)" : "var(--stone-light)",
                display: "flex", alignItems: "center", justifyContent: "center",
                fontSize: "13px", fontWeight: 500,
                color: done.includes(i) ? "var(--white)" : "var(--text-muted)",
                transition: "all 0.3s", cursor: "pointer",
              }}
              onClick={() => setCurrentStep(i)}
            >
              {done.includes(i) ? "✓" : s.num}
            </div>
          ))}
        </div>

        {!allDone ? (
          <>
            <div style={{ marginBottom: "24px" }}>
              <div style={{ fontSize: "12px", color: "var(--clay)", fontWeight: 500, letterSpacing: "0.5px", marginBottom: "6px" }}>
                Step {currentStep + 1} of 5
              </div>
              <h2 style={{ fontFamily: "'Lora', serif", fontSize: "26px", color: "var(--bark)", marginBottom: "10px" }}>
                {step.num} things you can <em style={{ color: "var(--clay)", fontStyle: "italic" }}>{step.sense}</em>
              </h2>
              <p style={{ fontSize: "14px", color: "var(--text-muted)", lineHeight: 1.7, marginBottom: "24px" }}>
                {step.prompt}
              </p>
            </div>

            {/* Input fields */}
            <div style={{ display: "flex", flexDirection: "column", gap: "10px", marginBottom: "28px" }}>
              {Array.from({ length: step.count }).map((_, i) => (
                <input
                  key={i}
                  type="text"
                  placeholder={`Item ${i + 1}`}
                  value={responses[currentStep]?.[i] || ""}
                  onChange={(e) => handleChange(currentStep, i, e.target.value)}
                  style={{
                    border: "1.5px solid var(--stone-light)", borderRadius: "12px",
                    padding: "12px 16px", fontSize: "14px", fontFamily: "'DM Sans', sans-serif",
                    outline: "none", background: "var(--white)", color: "var(--text)",
                    transition: "border-color 0.2s",
                  }}
                  onFocus={(e) => (e.target.style.borderColor = "var(--clay)")}
                  onBlur={(e) => (e.target.style.borderColor = "var(--stone-light)")}
                />
              ))}
            </div>

            <div style={{ display: "flex", gap: "12px" }}>
              {currentStep > 0 && (
                <button className="btn-back" onClick={() => setCurrentStep(currentStep - 1)}>← Back</button>
              )}
              <button className="btn-moss" onClick={() => markDone(currentStep)}>
                {currentStep < steps.length - 1 ? "Next →" : "Finish ✓"}
              </button>
            </div>
          </>
        ) : (
          <div style={{ textAlign: "center", paddingTop: "20px" }}>
            <div style={{ fontSize: "52px", marginBottom: "18px" }}>🌿</div>
            <h2 style={{ fontFamily: "'Lora', serif", fontSize: "26px", color: "var(--bark)", marginBottom: "12px" }}>
              You are here.
            </h2>
            <p style={{ color: "var(--text-muted)", lineHeight: 1.75, maxWidth: "360px", margin: "0 auto 32px" }}>
              You did it. Take one slow, deep breath. You are grounded, present, and safe in this moment.
            </p>
            <div style={{ display: "flex", gap: "12px", justifyContent: "center" }}>
              <button
                className="btn-clay-outline"
                onClick={() => { setDone([]); setCurrentStep(0); setResponses({}); }}
              >
                Start again
              </button>
              <Link href="/exercises" className="btn-moss">Back to exercises</Link>
            </div>
          </div>
        )}
      </div>
    </>
  );
}