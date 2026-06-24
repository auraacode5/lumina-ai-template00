"use client";
import { useState, useRef } from "react";
import { motion, useInView } from "framer-motion";
import { Check } from "lucide-react";

const plans = [
  {
    name: "Solo",
    monthly: 19,
    yearly: 14,
    desc: "For freelancers and solo creators",
    features: ["50,000 words / month", "Voice learning (1 profile)", "20+ writing templates", "Browser extension", "Email support"],
    cta: "Start free trial",
    highlight: false,
  },
  {
    name: "Studio",
    monthly: 49,
    yearly: 38,
    desc: "For small teams that ship content daily",
    features: ["Unlimited words", "Voice learning (5 profiles)", "Brand kit sync", "Bulk generation (50/batch)", "40+ languages", "API access", "Priority support"],
    cta: "Start free trial",
    highlight: true,
    badge: "Most popular",
  },
  {
    name: "Scale",
    monthly: 129,
    yearly: 99,
    desc: "For agencies and content ops teams",
    features: ["Everything in Studio", "Unlimited profiles", "White-label exports", "Dedicated account manager", "SSO + SAML", "SOC 2 reports", "Custom model fine-tuning"],
    cta: "Talk to sales",
    highlight: false,
  },
];

export default function Pricing() {
  const [yearly, setYearly] = useState(false);
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section id="pricing" style={{ padding: "120px 24px", maxWidth: 1152, margin: "0 auto" }}>
      <motion.div
        ref={ref}
        initial={{ opacity: 0, y: 24 }}
        animate={inView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.6 }}
        style={{ textAlign: "center", marginBottom: 60 }}
      >
        <span style={{
          display: "inline-block", padding: "4px 12px", borderRadius: 999,
          background: "rgba(37,99,235,0.1)", border: "1px solid rgba(59,130,246,0.25)",
          fontSize: 11, fontWeight: 600, color: "#93c5fd", letterSpacing: "0.08em",
          textTransform: "uppercase", marginBottom: 20,
        }}>
          Pricing
        </span>
        <h2 style={{
          fontFamily: "Syne, sans-serif", fontWeight: 800,
          fontSize: "clamp(1.8rem, 4vw, 2.75rem)",
          color: "#f5f0e8", letterSpacing: "-0.03em", marginBottom: 16,
        }}>
          Simple, honest pricing
        </h2>
        <p style={{ fontSize: 16, color: "#c8bfaf", marginBottom: 32 }}>
          No per-seat pricing. No surprise overages. Cancel any time.
        </p>

        {/* Toggle */}
        <div style={{ display: "inline-flex", alignItems: "center", gap: 12 }}>
          <span style={{ fontSize: 14, color: yearly ? "#64748b" : "#f5f0e8" }}>Monthly</span>
          <button
            onClick={() => setYearly(!yearly)}
            style={{
              width: 48, height: 26, borderRadius: 999,
              background: yearly ? "#2563eb" : "#1e2d47",
              border: "none", cursor: "pointer", position: "relative",
              transition: "background 0.2s",
            }}
          >
            <motion.div
              animate={{ x: yearly ? 22 : 2 }}
              transition={{ type: "spring", stiffness: 300, damping: 25 }}
              style={{
                position: "absolute", top: 3,
                width: 20, height: 20, borderRadius: "50%",
                background: "#fff",
              }}
            />
          </button>
          <span style={{ fontSize: 14, color: yearly ? "#f5f0e8" : "#64748b" }}>
            Yearly{" "}
            <span style={{
              background: "rgba(37,99,235,0.15)", border: "1px solid rgba(59,130,246,0.3)",
              borderRadius: 4, padding: "1px 6px", fontSize: 11, color: "#93c5fd",
            }}>
              Save 25%
            </span>
          </span>
        </div>
      </motion.div>

      {/* Cards */}
      <div style={{
        display: "grid",
        gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
        gap: 20, alignItems: "start",
      }}>
        {plans.map((plan, i) => (
          <motion.div
            key={plan.name}
            initial={{ opacity: 0, y: 30 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.55, delay: i * 0.1 + 0.2 }}
            style={{
              padding: "32px 28px",
              borderRadius: 20,
              background: plan.highlight ? "linear-gradient(160deg, #0d1f3e, #0c1120)" : "rgba(17,24,39,0.5)",
              border: plan.highlight ? "1px solid #2563eb" : "1px solid #1e2d47",
              boxShadow: plan.highlight ? "0 0 40px rgba(37,99,235,0.2)" : "none",
              position: "relative",
              backdropFilter: "blur(12px)",
            }}
          >
            {plan.badge && (
              <div style={{
                position: "absolute", top: -12, left: "50%", transform: "translateX(-50%)",
                background: "#2563eb", color: "#fff",
                padding: "4px 14px", borderRadius: 999,
                fontSize: 11, fontWeight: 700, letterSpacing: "0.05em",
                boxShadow: "0 0 16px rgba(37,99,235,0.5)",
              }}>
                {plan.badge}
              </div>
            )}

            <div style={{ marginBottom: 8, fontSize: 13, color: "#64748b", fontWeight: 500 }}>{plan.desc}</div>
            <h3 style={{
              fontFamily: "Syne, sans-serif", fontWeight: 800, fontSize: 22,
              color: "#f5f0e8", marginBottom: 16, letterSpacing: "-0.02em",
            }}>
              {plan.name}
            </h3>

            <div style={{ display: "flex", alignItems: "baseline", gap: 4, marginBottom: 28 }}>
              <span style={{
                fontFamily: "Syne, sans-serif", fontWeight: 800,
                fontSize: 42, color: "#f5f0e8", letterSpacing: "-0.04em",
              }}>
                ${yearly ? plan.yearly : plan.monthly}
              </span>
              <span style={{ color: "#64748b", fontSize: 14 }}>/mo</span>
            </div>

            <a
              href="#"
              style={{
                display: "block", textAlign: "center",
                padding: "12px 20px", borderRadius: 10,
                background: plan.highlight ? "#2563eb" : "rgba(245,240,232,0.06)",
                border: plan.highlight ? "none" : "1px solid #1e2d47",
                color: "#f5f0e8", fontWeight: 600, fontSize: 14,
                textDecoration: "none", marginBottom: 28,
                boxShadow: plan.highlight ? "0 0 20px rgba(37,99,235,0.4)" : "none",
                transition: "all 0.2s",
              }}
              onMouseEnter={e => { if (plan.highlight) e.currentTarget.style.background = "#3b82f6"; else e.currentTarget.style.borderColor = "#2563eb"; }}
              onMouseLeave={e => { if (plan.highlight) e.currentTarget.style.background = "#2563eb"; else e.currentTarget.style.borderColor = "#1e2d47"; }}
            >
              {plan.cta}
            </a>

            <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
              {plan.features.map((f) => (
                <div key={f} style={{ display: "flex", alignItems: "flex-start", gap: 10 }}>
                  <div style={{
                    width: 18, height: 18, borderRadius: "50%",
                    background: "rgba(37,99,235,0.15)",
                    display: "flex", alignItems: "center", justifyContent: "center",
                    flexShrink: 0, marginTop: 1,
                  }}>
                    <Check size={10} color="#3b82f6" strokeWidth={3} />
                  </div>
                  <span style={{ fontSize: 13.5, color: "#c8bfaf", lineHeight: 1.5 }}>{f}</span>
                </div>
              ))}
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
