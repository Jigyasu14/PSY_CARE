"use client";

import Link from "next/link";
import Image from "next/image";
import { useEffect } from "react";

export default function Home() {

  // Scroll reveal
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => e.isIntersecting && e.target.classList.add("shown")),
      { threshold: 0.12 }
    );
    document.querySelectorAll(".reveal").forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <>
      {/* ── HERO ── */}
      <section className="hero-section">
        <div style={{ position: "relative", zIndex: 1 }}>
          <div className="hero-badge">Your mental wellness companion</div>
          <h1 className="hero-title">
            You are not alone.<br /><em>We are here.</em>
          </h1>
          <p className="hero-subtitle">
            PsyCare listens to how you feel, detects your emotions through AI, and gently
            guides you toward calm — with breathing, journaling, and grounding exercises.
          </p>
          <div style={{ display: "flex", gap: "14px", flexWrap: "wrap" }}>
            <Link href="/checkin" className="btn-moss">Start your check-in</Link>
            <Link href="/exercises" className="btn-clay-outline">Browse exercises</Link>
          </div>
        </div>

        {/* Mood preview card */}
        <div
          style={{
            background: "var(--white)",
            borderRadius: "20px",
            padding: "26px",
            width: "230px",
            border: "1px solid var(--stone-light)",
            flexShrink: 0,
            position: "relative",
            zIndex: 1,
          }}
        >
          <div style={{ fontSize: "12px", color: "var(--text-muted)", marginBottom: "14px", fontWeight: 500 }}>
            This week's mood
          </div>
          <div style={{ display: "flex", gap: "8px", marginBottom: "14px" }}>
            {["😌", "😟", "😢", "😮‍💨", "😊"].map((e, i) => (
              <div
                key={i}
                style={{
                  width: "30px", height: "30px", borderRadius: "50%",
                  background: i % 2 === 0 ? "var(--moss-light)" : "var(--clay-light)",
                  display: "flex", alignItems: "center", justifyContent: "center",
                  fontSize: "14px",
                }}
              >
                {e}
              </div>
            ))}
          </div>
          <div style={{ fontSize: "11px", color: "var(--text-muted)", marginBottom: "8px" }}>
            Overall wellness
          </div>
          <div style={{ height: "6px", background: "var(--stone-light)", borderRadius: "3px", overflow: "hidden" }}>
            <div
              style={{
                height: "100%", width: "68%", background: "var(--clay)",
                borderRadius: "3px", transition: "width 1.5s ease",
              }}
            />
          </div>
          <div style={{ fontSize: "11px", color: "var(--text-muted)", marginTop: "6px", marginBottom: "16px" }}>
            68% — Doing okay
          </div>
          <div style={{ borderTop: "1px solid var(--stone-light)", paddingTop: "14px" }}>
            <div style={{ fontSize: "12px", color: "var(--moss-dark)", fontWeight: 500 }}>Today's suggestion</div>
            <div style={{ fontSize: "13px", color: "var(--text-muted)", marginTop: "4px" }}>
              Try a 5-min breathing session
            </div>
          </div>
        </div>
      </section>

      {/* ── FEATURES ── */}
      <section style={{ padding: "70px 60px", background: "var(--white)" }}>
        <div className="reveal">
          <div className="section-label">What we offer</div>
          <div className="section-heading">Tools for your inner world</div>
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: "22px" }}>
          {[
            { icon: "🌬️", color: "moss", title: "Breathing exercises", desc: "Guided box breathing and 4-7-8 patterns to calm your nervous system in minutes." },
            { icon: "📓", color: "clay", title: "Guided journaling", desc: "Emotion-aware prompts that meet you where you are and help you process feelings." },
            { icon: "🌿", color: "stone", title: "Grounding techniques", desc: "The 5-4-3-2-1 sensory method to anchor yourself back to the present moment." },
            { icon: "🤖", color: "clay", title: "AI emotion detection", desc: "Our ML model reads your words and detects joy, sadness, stress, fear and more." },
            { icon: "💬", color: "moss", title: "Empathetic chatbot", desc: "Talk to PsyCare anytime — it listens with care and suggests the right next step." },
            { icon: "📊", color: "stone", title: "Mood tracking", desc: "Log your daily emotions and discover your wellness patterns over time." },
          ].map((f, i) => (
            <div key={i} className={`feature-card reveal`} style={{ animationDelay: `${i * 0.1}s` }}>
              <div className={`feat-icon ${f.color}`}>{f.icon}</div>
              <div style={{ fontSize: "14px", fontWeight: 500, color: "var(--bark)", marginBottom: "7px" }}>
                {f.title}
              </div>
              <div style={{ fontSize: "13.5px", color: "var(--text-muted)", lineHeight: 1.65 }}>
                {f.desc}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ── QUOTE ── */}
      <section
        style={{
          padding: "70px 60px",
          background: "var(--bark)",
          textAlign: "center",
        }}
        className="reveal"
      >
        <div
          style={{
            fontFamily: "'Lora', serif",
            fontSize: "26px",
            color: "var(--cream)",
            fontStyle: "italic",
            maxWidth: "620px",
            margin: "0 auto 28px",
            lineHeight: 1.6,
            fontWeight: 400,
          }}
        >
          "Every step you take towards wellness matters. You are worthy of care."
        </div>
        <Link href="/checkin" className="btn-moss">
          Begin your journey
        </Link>
      </section>
    </>
  );
}