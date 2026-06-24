"use client";
import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { Star } from "lucide-react";

const stats = [
  { value: "12K+", label: "Active writers" },
  { value: "4.9★", label: "Average rating" },
  { value: "3.2M", label: "Docs generated" },
  { value: "98%", label: "Retention rate" },
];

const testimonials = [
  {
    quote: "Lumina cut our content production time in half. The voice-learning feature is genuinely uncanny — it sounds exactly like our team wrote it.",
    name: "Sarah Chen",
    role: "Head of Content, Notion",
    avatar: "SC",
  },
  {
    quote: "I was skeptical about another AI writing tool. Then I tried the brand kit sync. Our style guide is actually enforced now — editors finally stopped correcting AI drafts.",
    name: "Marcus Webb",
    role: "Founder, Webb Creative",
    avatar: "MW",
  },
  {
    quote: "We ship 200 localised landing pages a month across 12 markets. Before Lumina, that took 6 writers. Now it takes 2.",
    name: "Priya Nair",
    role: "VP Marketing, Razorpay",
    avatar: "PN",
  },
];

export default function SocialProof() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section style={{
      padding: "100px 24px",
      background: "linear-gradient(180deg, transparent, rgba(37,99,235,0.04) 50%, transparent)",
    }}>
      <div style={{ maxWidth: 1152, margin: "0 auto" }}>

        {/* Stats bar */}
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(160px, 1fr))",
            gap: 1,
            background: "#1e2d47",
            borderRadius: 16,
            overflow: "hidden",
            marginBottom: 80,
            border: "1px solid #1e2d47",
          }}
        >
          {stats.map((s, i) => (
            <div key={s.label} style={{
              padding: "32px 24px", textAlign: "center",
              background: "#0c1120",
            }}>
              <div style={{
                fontFamily: "Syne, sans-serif", fontWeight: 800,
                fontSize: "clamp(1.6rem, 3vw, 2.25rem)",
                background: "linear-gradient(135deg, #f5f0e8, #93c5fd)",
                WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent",
                backgroundClip: "text",
                letterSpacing: "-0.03em", marginBottom: 6,
              }}>
                {s.value}
              </div>
              <div style={{ fontSize: 13, color: "#64748b", fontWeight: 500 }}>{s.label}</div>
            </div>
          ))}
        </motion.div>

        {/* Testimonials */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.2 }}
          style={{ textAlign: "center", marginBottom: 48 }}
        >
          <h2 style={{
            fontFamily: "Syne, sans-serif", fontWeight: 800,
            fontSize: "clamp(1.6rem, 3.5vw, 2.4rem)",
            color: "#f5f0e8", letterSpacing: "-0.03em",
          }}>
            Writers don&apos;t go back
          </h2>
        </motion.div>

        <div style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
          gap: 20,
        }}>
          {testimonials.map((t, i) => (
            <motion.div
              key={t.name}
              initial={{ opacity: 0, y: 24 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.15 * i + 0.3 }}
              style={{
                padding: "28px 24px",
                borderRadius: 16,
                background: "rgba(17,24,39,0.6)",
                border: "1px solid #1e2d47",
                backdropFilter: "blur(12px)",
              }}
            >
              {/* Stars */}
              <div style={{ display: "flex", gap: 3, marginBottom: 16 }}>
                {[...Array(5)].map((_, j) => (
                  <Star key={j} size={13} color="#2563eb" fill="#2563eb" />
                ))}
              </div>
              <p style={{
                fontSize: 14, color: "#c8bfaf", lineHeight: 1.75,
                marginBottom: 24, fontStyle: "italic",
              }}>
                &ldquo;{t.quote}&rdquo;
              </p>
              <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                <div style={{
                  width: 36, height: 36, borderRadius: "50%",
                  background: "linear-gradient(135deg, #2563eb, #6366f1)",
                  display: "flex", alignItems: "center", justifyContent: "center",
                  fontSize: 12, fontWeight: 700, color: "#fff",
                  flexShrink: 0,
                }}>
                  {t.avatar}
                </div>
                <div>
                  <div style={{ fontSize: 14, fontWeight: 600, color: "#f5f0e8" }}>{t.name}</div>
                  <div style={{ fontSize: 12, color: "#64748b" }}>{t.role}</div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
