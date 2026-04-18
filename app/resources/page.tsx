"use client";

import { useEffect } from "react";

const resources = [
  {
    icon: "🧘",
    title: "Mindfulness Basics",
    desc: "Learn how to stay present, reduce rumination, and cultivate awareness in everyday life.",
    tag: "Article",
    href: "#",
  },
  {
    icon: "💆",
    title: "Stress Management Tips",
    desc: "Practical, evidence-based ways to reduce stress and build resilience over time.",
    tag: "Guide",
    href: "#",
  },
  {
    icon: "📞",
    title: "Support Hotlines",
    desc: "Reach out when you need immediate support. You are never alone.",
    tag: "Crisis support",
    href: "#",
  },
  {
    icon: "😴",
    title: "Sleep & Mental Health",
    desc: "How sleep quality directly affects mood, anxiety, and emotional regulation.",
    tag: "Article",
    href: "#",
  },
  {
    icon: "🏃",
    title: "Exercise & Mood",
    desc: "The science behind how physical movement lifts your mental wellbeing.",
    tag: "Science",
    href: "#",
  },
  {
    icon: "🌿",
    title: "Nature & Calm",
    desc: "Why spending time in nature reduces cortisol and boosts your mood.",
    tag: "Research",
    href: "#",
  },
];

export default function Resources() {
  useEffect(() => {
    const obs = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && e.target.classList.add("shown")),
      { threshold: 0.12 }
    );
    document.querySelectorAll(".reveal").forEach((el) => obs.observe(el));
    return () => obs.disconnect();
  }, []);

  return (
    <>
      {/* Header */}
      <div style={{ background: "var(--cream2)", padding: "56px 60px", borderBottom: "1px solid var(--stone-light)" }}>
        <div className="section-label">Resources</div>
        <h1 style={{ fontFamily: "'Lora', serif", fontSize: "36px", color: "var(--bark)", marginBottom: "12px", fontWeight: 500 }}>
          Your resource library
        </h1>
        <p style={{ fontSize: "15px", color: "var(--text-muted)", lineHeight: 1.7, maxWidth: "480px" }}>
          Curated articles, guides, and trusted links to support your mental wellness journey.
        </p>
      </div>

      {/* Grid */}
      <div style={{ padding: "50px 60px", background: "var(--cream)" }}>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(2,1fr)", gap: "18px" }}>
          {resources.map((r, i) => (
            <a
              key={i}
              href={r.href}
              className="resource-item reveal"
              style={{ textDecoration: "none", display: "block" }}
            >
              <div style={{ display: "flex", gap: "16px", alignItems: "flex-start" }}>
                <span style={{ fontSize: "26px", flexShrink: 0 }}>{r.icon}</span>
                <div>
                  <div style={{ display: "flex", gap: "10px", alignItems: "center", marginBottom: "6px" }}>
                    <span style={{ fontSize: "15px", fontWeight: 500, color: "var(--clay-dark)" }}>{r.title}</span>
                    <span
                      style={{
                        fontSize: "11px", background: "var(--clay-light)", color: "var(--clay-dark)",
                        padding: "2px 9px", borderRadius: "20px", fontWeight: 500,
                      }}
                    >
                      {r.tag}
                    </span>
                  </div>
                  <p style={{ fontSize: "13.5px", color: "var(--text-muted)", margin: 0, lineHeight: 1.65 }}>
                    {r.desc}
                  </p>
                </div>
              </div>
            </a>
          ))}
        </div>

        {/* Disclaimer */}
        <div style={{
          marginTop: "48px", background: "var(--moss-light)", borderRadius: "16px",
          padding: "22px 26px", border: "1px solid var(--moss-light)",
          fontSize: "13.5px", color: "var(--moss-dark)", lineHeight: 1.7,
        }}>
          <strong style={{ display: "block", marginBottom: "6px" }}>A gentle reminder</strong>
          PsyCare is a wellness support tool, not a substitute for professional mental health care.
          If you are experiencing a mental health crisis, please contact a licensed professional or a crisis helpline.
        </div>
      </div>
    </>
  );
}