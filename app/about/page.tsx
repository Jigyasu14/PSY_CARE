"use client";

import { useEffect } from "react";
import Link from "next/link";

export default function About() {
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && e.target.classList.add("shown")),
      { threshold: 0.12 }
    );
    document.querySelectorAll(".reveal").forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <>
      {/* Hero */}
      <div className="about-hero">
        <div className="about-title">About PsyCare</div>
        <p style={{ fontSize: "15px", color: "var(--stone-light)", lineHeight: 1.75, maxWidth: "520px" }}>
          A mental wellness platform built with empathy at its core — combining modern AI
          with human-centered design to support you through every emotional season.
        </p>
      </div>

      {/* Body */}
      <div style={{ padding: "56px 60px", display: "grid", gridTemplateColumns: "1fr 1fr", gap: "48px", background: "var(--white)" }}>
        <div className="reveal">
          <div className="section-label">Our mission</div>
          <div className="section-heading" style={{ marginBottom: "16px" }}>
            Making wellness accessible
          </div>
          <p style={{ fontSize: "14px", color: "var(--text-muted)", lineHeight: 1.85, marginBottom: "16px" }}>
            PsyCare was built to make mental wellness support accessible, stigma-free, and
            genuinely helpful. By combining ML emotion detection with guided exercises, we
            create a space where you can show up exactly as you are — no judgment, no pressure.
          </p>
          <p style={{ fontSize: "14px", color: "var(--text-muted)", lineHeight: 1.85, marginBottom: "28px" }}>
            The platform uses a hybrid AI system — a trained transformer model paired with
            contextual logic — to understand what you're going through and guide you toward
            meaningful relief through breathing, grounding, and journaling.
          </p>

          <div style={{ marginBottom: "10px", fontSize: "13px", fontWeight: 500, color: "var(--bark)" }}>
            Built with
          </div>
          <div>
            {["Next.js", "FastAPI", "Hugging Face", "DistilRoBERTa", "Python", "TypeScript", "Bootstrap"].map((t) => (
              <span key={t} className="tech-pill">{t}</span>
            ))}
          </div>
        </div>

        <div className="reveal">
          <div className="section-label">The developer</div>
          <div className="section-heading" style={{ marginBottom: "16px" }}>Jigyasu</div>
          <p style={{ fontSize: "14px", color: "var(--text-muted)", lineHeight: 1.85, marginBottom: "20px" }}>
            A Computer Science student focused on AI and Machine Learning. PsyCare demonstrates
            the practical application of machine learning in real-world mental wellness — proving
            that technology can be built with genuine human care at its center.
          </p>

          {/* Timeline */}
          <div>
            {[
              { title: "Emotion model integrated", desc: "j-hartmann/emotion-english-distilroberta-base via FastAPI" },
              { title: "Hybrid intelligence system", desc: "Keyword overrides + rule-based logic layered on ML output" },
              { title: "Frontend in Next.js", desc: "App Router structure with global chatbot via layout.tsx" },
              { title: "Bot-to-page navigation", desc: "Suggestion buttons use router.push() to guide users to exercises" },
            ].map((item, i) => (
              <div
                key={i}
                style={{
                  display: "flex", gap: "16px", paddingBottom: "18px",
                  position: "relative",
                }}
              >
                {i < 3 && (
                  <div style={{
                    position: "absolute", left: "13px", top: "28px",
                    bottom: 0, width: "1px", background: "var(--stone-light)",
                  }} />
                )}
                <div style={{
                  width: "28px", height: "28px", borderRadius: "50%",
                  background: "var(--clay-light)", border: "2px solid var(--clay)",
                  flexShrink: 0, marginTop: "2px",
                }} />
                <div>
                  <div style={{ fontSize: "14px", fontWeight: 500, color: "var(--bark)", marginBottom: "3px" }}>
                    {item.title}
                  </div>
                  <div style={{ fontSize: "13px", color: "var(--text-muted)", lineHeight: 1.55 }}>
                    {item.desc}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Key features strip */}
      <div style={{ padding: "56px 60px", background: "var(--cream2)" }}>
        <div className="section-label reveal">Key features</div>
        <div className="section-heading reveal">What PsyCare does</div>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(2,1fr)", gap: "16px" }}>
          {[
            { icon: "📝", text: "Journaling for self-reflection" },
            { icon: "🧘", text: "Guided exercises — breathing, grounding, journaling" },
            { icon: "🤖", text: "AI-powered chatbot for emotional support" },
            { icon: "📊", text: "Mood tracking (coming soon)" },
          ].map((f, i) => (
            <div
              key={i}
              className="reveal"
              style={{
                background: "var(--white)", borderRadius: "14px", padding: "18px 20px",
                border: "1px solid var(--stone-light)", display: "flex", gap: "14px",
                alignItems: "center", fontSize: "14px", color: "var(--text-muted)",
              }}
            >
              <span style={{ fontSize: "22px" }}>{f.icon}</span>
              {f.text}
            </div>
          ))}
        </div>
      </div>
    </>
  );
}