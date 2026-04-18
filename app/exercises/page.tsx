/* ============================================================
   app/exercises/page.tsx  — Exercise hub
   ============================================================ */

"use client";

import Link from "next/link";
import { useEffect } from "react";

export default function Exercises() {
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
      {/* Hero */}
      <div
        style={{
          background: "var(--moss-light)", padding: "56px 60px", textAlign: "center",
        }}
      >
        <div className="section-label">Exercises</div>
        <h1
          style={{
            fontFamily: "'Lora', serif", fontSize: "36px", color: "var(--moss-dark)",
            marginBottom: "12px", fontWeight: 500,
          }}
        >
          Choose your practice
        </h1>
        <p style={{ fontSize: "15px", color: "var(--moss-dark)", opacity: 0.8, maxWidth: "460px", margin: "0 auto" }}>
          Each exercise is designed to meet you where you are. Pick one that feels right today.
        </p>
      </div>

      {/* Cards */}
      <div style={{ padding: "50px 60px", background: "var(--cream)" }}>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: "28px" }}>
          <Link href="/exercises/breathing" className="ex-card reveal">
            <div className="ex-card-top br">🌬️</div>
            <div className="ex-card-body">
              <div className="ex-card-title">Breathing</div>
              <div className="ex-card-desc">
                Box breathing and rhythmic patterns that activate your parasympathetic nervous system and bring instant calm.
              </div>
              <span className="ex-tag">5–10 min</span>
            </div>
          </Link>

          <Link href="/exercises/grounding" className="ex-card reveal">
            <div className="ex-card-top gr">🌿</div>
            <div className="ex-card-body">
              <div className="ex-card-title">Grounding</div>
              <div className="ex-card-desc">
                The 5-4-3-2-1 sensory method — a proven technique to pull your mind back to the present moment.
              </div>
              <span className="ex-tag">3–5 min</span>
            </div>
          </Link>

          <Link href="/exercises/journaling" className="ex-card reveal">
            <div className="ex-card-top jo">📓</div>
            <div className="ex-card-body">
              <div className="ex-card-title">Journaling</div>
              <div className="ex-card-desc">
                Emotion-aware prompts that help you put words to what you're carrying inside — and release it.
              </div>
              <span className="ex-tag">Open-ended</span>
            </div>
          </Link>
        </div>
      </div>
    </>
  );
}


/* ============================================================
   app/exercises/breathing/page.tsx
   Save this as a SEPARATE file: app/exercises/breathing/page.tsx
   ============================================================ */

// "use client";
// import { useState, useEffect, useRef } from "react";
// import Link from "next/link";
//
// const PHASES = ["Breathe in...", "Hold...", "Breathe out...", "Hold..."];
// const INNER  = ["inhale", "hold", "exhale", "hold"];
// const TOTAL_CYCLES = 4;
//
// export default function Breathing() {
//   const [running, setRunning]   = useState(false);
//   const [phase, setPhase]       = useState(0);
//   const [count, setCount]       = useState(4);
//   const [cycle, setCycle]       = useState(0);
//   const [done, setDone]         = useState(false);
//   const timerRef                = useRef<ReturnType<typeof setInterval> | null>(null);
//
//   const progress = Math.round(((cycle * 16 + phase * 4 + (4 - count)) / (TOTAL_CYCLES * 16)) * 100);
//
//   const start = () => {
//     setRunning(true); setPhase(0); setCount(4); setCycle(0); setDone(false);
//   };
//   const stop = () => {
//     setRunning(false);
//     if (timerRef.current) clearInterval(timerRef.current);
//   };
//
//   useEffect(() => {
//     if (!running) return;
//     timerRef.current = setInterval(() => {
//       setCount((c) => {
//         if (c > 1) return c - 1;
//         setPhase((p) => {
//           const nextPhase = (p + 1) % 4;
//           if (nextPhase === 0) {
//             setCycle((cy) => {
//               const nextCy = cy + 1;
//               if (nextCy >= TOTAL_CYCLES) { setRunning(false); setDone(true); clearInterval(timerRef.current!); }
//               return nextCy;
//             });
//           }
//           return nextPhase;
//         });
//         return 4;
//       });
//     }, 1000);
//     return () => { if (timerRef.current) clearInterval(timerRef.current); };
//   }, [running]);
//
//   return (
//     <>
//       <div className="page-sub-header">
//         <Link href="/exercises" className="btn-back">← Back</Link>
//         <span className="page-sub-title">Breathing exercise</span>
//       </div>
//       <div style={{ maxWidth: "520px", margin: "0 auto", padding: "50px 40px", textAlign: "center" }}>
//         <p style={{ fontSize: "14px", color: "var(--text-muted)", lineHeight: 1.7 }}>
//           Follow the circle. Breathe with it. Let your body lead.
//         </p>
//         {!done ? (
//           <>
//             <h2 style={{ fontFamily: "'Lora',serif", fontSize: "26px", color: "var(--bark)", margin: "20px 0 0" }}>
//               {running ? PHASES[phase] : "Ready when you are"}
//             </h2>
//             <div className="breath-ring">
//               <div className="breath-inner">{running ? INNER[phase] : "🌿"}</div>
//             </div>
//             <div style={{ fontFamily: "'Lora',serif", fontSize: "44px", fontWeight: 300, color: "var(--clay)", marginBottom: "16px" }}>
//               {running ? count : ""}
//             </div>
//             <div style={{ height: "6px", background: "var(--stone-light)", borderRadius: "3px", overflow: "hidden", marginBottom: "8px" }}>
//               <div style={{ height: "100%", width: `${progress}%`, background: "var(--moss)", borderRadius: "3px", transition: "width 1s linear" }} />
//             </div>
//             <p style={{ fontSize: "12px", color: "var(--stone)", marginBottom: "28px" }}>
//               Box breathing · 4 counts per phase · {TOTAL_CYCLES} cycles
//             </p>
//             <div style={{ display: "flex", gap: "12px", justifyContent: "center" }}>
//               <Link href="/exercises" className="btn-back">Exit</Link>
//               {!running ? (
//                 <button className="btn-moss" onClick={start}>Start</button>
//               ) : (
//                 <button className="btn-clay-outline" onClick={stop}>Pause</button>
//               )}
//             </div>
//           </>
//         ) : (
//           <div style={{ marginTop: "40px" }}>
//             <div style={{ fontSize: "48px", marginBottom: "16px" }}>🌿</div>
//             <h2 style={{ fontFamily: "'Lora',serif", fontSize: "24px", color: "var(--bark)", marginBottom: "10px" }}>
//               Well done.
//             </h2>
//             <p style={{ color: "var(--text-muted)", marginBottom: "28px" }}>
//               You completed {TOTAL_CYCLES} cycles of box breathing.
//             </p>
//             <div style={{ display: "flex", gap: "12px", justifyContent: "center" }}>
//               <button className="btn-clay-outline" onClick={start}>Go again</button>
//               <Link href="/exercises" className="btn-moss">Back to exercises</Link>
//             </div>
//           </div>
//         )}
//       </div>
//     </>
//   );
// }