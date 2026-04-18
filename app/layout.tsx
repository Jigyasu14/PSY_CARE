import 'bootstrap/dist/css/bootstrap.min.css';
import './globals.css';
import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import Chatbot from "./components/Chatbot";

export const metadata: Metadata = {
  title: "PsyCare — Your Mental Wellness Companion",
  description: "PsyCare helps you reflect, recharge, and build healthier habits for your mind.",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <head>
        <link
          href="https://fonts.googleapis.com/css2?family=Lora:ital,wght@0,400;0,500;1,400&family=DM+Sans:wght@300;400;500&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>

        {/* ── SINGLE UNIFIED NAVBAR ── */}
        <nav className="psycare-nav">
          <Link href="/" className="nav-logo">
            Psy<span>Care</span>
          </Link>

          <ul className="nav-links">
            <li><Link href="/">Home</Link></li>
            <li><Link href="/checkin">Check-in</Link></li>
            <li><Link href="/exercises">Exercises</Link></li>
            <li><Link href="/resources">Resources</Link></li>
            <li><Link href="/about">About</Link></li>
            <li>
              <Link href="/checkin" className="nav-cta">
                Start Check-in
              </Link>
            </li>
          </ul>
        </nav>

        {/* ── PAGE CONTENT ── */}
        <main>{children}</main>

        {/* ── GLOBAL CHATBOT ── */}
        <Chatbot />

        {/* ── IMPROVED FOOTER ── */}
        <footer className="psycare-footer">

          {/* Crisis banner */}
          <div className="footer-crisis">
            🌿 If you are in crisis or need immediate support, please reach out to a mental health professional or call a crisis helpline.
          </div>

          <div className="footer-grid">

            {/* Brand column */}
            <div>
              <div className="footer-brand">Psy<span>Care</span></div>
              <p className="footer-tagline">
                A calm, supportive space for your mental wellness journey. You are not alone — we are here.
              </p>
            </div>

            {/* Pages */}
            <div className="footer-col">
              <h4>Pages</h4>
              <Link href="/">Home</Link>
              <Link href="/checkin">Daily Check-in</Link>
              <Link href="/exercises">Exercises</Link>
              <Link href="/resources">Resources</Link>
              <Link href="/about">About</Link>
            </div>

            {/* Exercises */}
            <div className="footer-col">
              <h4>Exercises</h4>
              <Link href="/exercises/breathing">Breathing</Link>
              <Link href="/exercises/grounding">Grounding</Link>
              <Link href="/exercises/journaling">Journaling</Link>
            </div>

            {/* Support */}
            <div className="footer-col">
              <h4>Support</h4>
              <Link href="/privacy">Privacy Policy</Link>
              <Link href="/disclaimer">Disclaimer</Link>
              <Link href="/contact">Contact</Link>
            </div>
          </div>

          <hr className="footer-divider" />

          <div className="footer-bottom">
            <span>© 2025 PsyCare. Built with care by <strong style={{ color: 'var(--clay-light)' }}>Jigyasu</strong>.</span>
            <span style={{ display: 'flex', gap: '20px' }}>
              <Link href="/privacy">Privacy</Link>
              <Link href="/disclaimer">Disclaimer</Link>
              <Link href="/contact">Contact</Link>
            </span>
          </div>
        </footer>

      </body>
    </html>
  );
}