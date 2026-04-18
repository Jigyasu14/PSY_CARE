"use client";

import { useState, useEffect, useRef } from "react";
import Link from "next/link";

const PHASES = ["Breathe in...", "Hold...", "Breathe out...", "Hold..."];
const INNER  = ["inhale", "hold", "exhale", "hold"];
const TOTAL_CYCLES = 4;

export default function Breathing() {
  const [running, setRunning] = useState(false);
  const [phase, setPhase]     = useState(0);
  const [count, setCount]     = useState(4);
  const [cycle, setCycle]     = useState(0);
  const [done, setDone]       = useState(false);
  const timerRef              = useRef<ReturnType<typeof setInterval> | null>(null);

  const progress = running
    ? Math.round(((cycle * 16 + phase * 4 + (4 - count)) / (TOTAL_CYCLES * 16)) * 100)
    : 0;

  const start = () => {
    setRunning(true); setPhase(0); setCount(4); setCycle(0); setDone(false);
  };

  const stop = () => {
    setRunning(false);
    if (timerRef.current) clearInterval(timerRef.current);
  };

  useEffect(() => {
    if (!running) return;
    timerRef.current = setInterval(() => {
      setCount((c) => {
        if (c > 1) return c - 1;
        setPhase((p) => {
          const next = (p + 1) % 4;
          if (next === 0) {
            setCycle((cy) => {
              const nextCy = cy + 1;
              if (nextCy >= TOTAL_CYCLES) {
                setRunning(false);
                setDone(true);
                clearInterval(timerRef.current!);
              }
              return nextCy;
            });
          }
          return next;
        });
        return 4;
      });
    }, 1000);
    return () => { if (timerRef.current) clearInterval(timerRef.current); };
  }, [running]);

  return (
    <>
      <div className="page-sub-header">
        <Link href="/exercises" className="btn-back">← Back to exercises</Link>
        <span className="page-sub-title">Breathing exercise</span>
      </div>

      <div style={{ maxWidth: "520px", margin: "0 auto", padding: "50px 40px", textAlign: "center", background: "var(--cream)", minHeight: "calc(100vh - 130px)" }}>
        <p style={{ fontSize: "14px", color: "var(--text-muted)", lineHeight: 1.75 }}>
          Follow the circle. Breathe with it. Let your body lead the way.
        </p>

        {!done ? (
          <>
            <h2
              style={{
                fontFamily: "'Lora', serif", fontSize: "28px", color: "var(--bark)",
                margin: "24px 0 0", minHeight: "40px",
              }}
            >
              {running ? PHASES[phase] : "Ready when you are"}
            </h2>

            {/* Animated ring */}
            <div className="breath-ring">
              <div className="breath-inner">
                {running ? INNER[phase] : "🌿"}
              </div>
            </div>

            {/* Count */}
            <div style={{ fontFamily: "'Lora', serif", fontSize: "48px", fontWeight: 300, color: "var(--clay)", marginBottom: "20px", minHeight: "60px" }}>
              {running ? count : ""}
            </div>

            {/* Progress bar */}
            <div style={{ height: "6px", background: "var(--stone-light)", borderRadius: "3px", overflow: "hidden", marginBottom: "10px" }}>
              <div style={{
                height: "100%", width: `${progress}%`,
                background: "var(--moss)", borderRadius: "3px", transition: "width 1s linear",
              }} />
            </div>

            <p style={{ fontSize: "12px", color: "var(--stone)", marginBottom: "32px" }}>
              Box breathing · 4 counts per phase · {TOTAL_CYCLES} cycles
            </p>

            <div style={{ display: "flex", gap: "12px", justifyContent: "center" }}>
              <Link href="/exercises" className="btn-back">Exit</Link>
              {!running ? (
                <button className="btn-moss" onClick={start}>Start</button>
              ) : (
                <button className="btn-clay-outline" onClick={stop}>Pause</button>
              )}
            </div>
          </>
        ) : (
          <div style={{ marginTop: "48px" }}>
            <div style={{ fontSize: "52px", marginBottom: "18px" }}>🌿</div>
            <h2 style={{ fontFamily: "'Lora', serif", fontSize: "26px", color: "var(--bark)", marginBottom: "12px" }}>
              Well done.
            </h2>
            <p style={{ color: "var(--text-muted)", marginBottom: "32px", lineHeight: 1.7 }}>
              You completed {TOTAL_CYCLES} full cycles of box breathing. Your nervous system thanks you.
            </p>
            <div style={{ display: "flex", gap: "12px", justifyContent: "center" }}>
              <button className="btn-clay-outline" onClick={start}>Go again</button>
              <Link href="/exercises" className="btn-moss">Back to exercises</Link>
            </div>
          </div>
        )}
      </div>
    </>
  );
}