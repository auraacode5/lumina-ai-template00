"use client";
import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { Brain, Repeat2, Globe, Layers, Mic, ShieldCheck } from "lucide-react";

const features = [
  {
    icon: Brain,
    title: "Voice learning",
    desc: "Feed Lumina 5 samples of your writing. It maps your tone, cadence, and vocabulary — then mirrors it on every output.",
    accent: "#3b82f6",
  },
  {
    icon: Repeat2,
    title: "Bulk generation",
    desc: "Turn one brief into 50 variations in one click. Blog posts, ad copy, email sequences — all consistent, none cookie-cutter.",
    accent: "#6366f1",
  },
  {
    icon: Globe,
    title: "40+ languages",
    desc: "Write once, publish everywhere. Native-quality translation with cultural nuance baked in, not bolted on.",
    accent: "#2563eb",
  },
  {
    icon: Layers,
    title: "Brand kit sync",
    desc: "Connect your style guide, tone of voice doc, or Notion page. Lumina auto-enforces brand rules on every draft.",
    accent: "#3b82f6",
  },
  {
    icon: Mic,
    title: "Voice-to-draft",
    desc: "Speak your idea, get a structured first draft. Lumina handles transcription, structure, and polish in one pass.",
    accent: "#6366f1",
  },
  {
    icon: ShieldCheck,
    title: "Privacy-first",
    desc: "Your content never trains our models. Zero data retention on outputs. SOC 2 Type II certified.",
    accent: "#2563eb",
  },
];

function FeatureCard({ feature, index }: { feature: typeof features[0]; index: number }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });
  const Icon = feature.icon;

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 30 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.55, delay: index * 0.08, ease: "easeOut" }}
      style={{
        padding: "28px 24px",
        borderRadius: 16,
        background: "rgba(17,24,39,0.6)",
        border: "1px solid #1e2d47",
        backdropFilter: "blur(12px)",
        cursor: "default",
        transition: "border-color 0.25s, transform 0.25s",
      }}
      whileHover={{ y: -4, transition: { duration: 0.2 } }}
      onMouseEnter={e => { (e.currentTarget as HTMLDivElement).style.borderColor = feature.accent + "66"; }}
      onMouseLeave={e => { (e.currentTarget as HTMLDivElement).style.borderColor = "#1e2d47"; }}
    >
      <div style={{
        width: 40, height: 40, borderRadius: 10,
        background: `${feature.accent}18`,
        border: `1px solid ${feature.accent}33`,
        display: "flex", alignItems: "center", justifyContent: "center",
        marginBottom: 20,
      }}>
        <Icon size={18} color={feature.accent} />
      </div>
      <h3 style={{
        fontFamily: "Syne, sans-serif", fontWeight: 700, fontSize: 16,
        color: "#f5f0e8", marginBottom: 10, letterSpacing: "-0.01em",
      }}>
        {feature.title}
      </h3>
      <p style={{ fontSize: 14, color: "#c8bfaf", lineHeight: 1.7 }}>
        {feature.desc}
      </p>
    </motion.div>
  );
}

export default function Features() {
  const headRef = useRef(null);
  const headInView = useInView(headRef, { once: true, margin: "-80px" });

  return (
    <section id="features" style={{ padding: "120px 24px", maxWidth: 1152, margin: "0 auto" }}>
      {/* Header */}
      <motion.div
        ref={headRef}
        initial={{ opacity: 0, y: 24 }}
        animate={headInView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.6 }}
        style={{ textAlign: "center", marginBottom: 72 }}
      >
        <span style={{
          display: "inline-block", padding: "4px 12px", borderRadius: 999,
          background: "rgba(37,99,235,0.1)", border: "1px solid rgba(59,130,246,0.25)",
          fontSize: 11, fontWeight: 600, color: "#93c5fd", letterSpacing: "0.08em",
          textTransform: "uppercase", marginBottom: 20,
        }}>
          What Lumina does
        </span>
        <h2 style={{
          fontFamily: "Syne, sans-serif", fontWeight: 800,
          fontSize: "clamp(1.8rem, 4vw, 2.75rem)",
          color: "#f5f0e8", letterSpacing: "-0.03em", lineHeight: 1.15,
          marginBottom: 16,
        }}>
          Every tool a writer needs,<br />nothing they don&apos;t
        </h2>
        <p style={{ fontSize: 16, color: "#c8bfaf", maxWidth: 480, margin: "0 auto", lineHeight: 1.7 }}>
          Built for professionals who ship content daily — not for hobbyists who write once a month.
        </p>
      </motion.div>

      {/* Grid */}
      <div style={{
        display: "grid",
        gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
        gap: 20,
      }}>
        {features.map((f, i) => (
          <FeatureCard key={f.title} feature={f} index={i} />
        ))}
      </div>
    </section>
  );
}
