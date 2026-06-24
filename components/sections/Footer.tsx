"use client";
import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { Zap, X, GitBranch, Link } from "lucide-react";

const footerLinks = {
  Product: ["Features", "Pricing", "Changelog", "Roadmap"],
  Resources: ["Documentation", "API Reference", "Blog", "Status"],
  Company: ["About", "Careers", "Press kit", "Privacy"],
};

export default function Footer() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <>
      {/* Final CTA */}
      <section style={{ padding: "80px 24px" }}>
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          style={{
            maxWidth: 900, margin: "0 auto",
            borderRadius: 24,
            background: "linear-gradient(135deg, #0d1f3e 0%, #111827 50%, #0d1f3e 100%)",
            border: "1px solid #2563eb44",
            padding: "72px 40px",
            textAlign: "center",
            position: "relative", overflow: "hidden",
            boxShadow: "0 0 80px rgba(37,99,235,0.15)",
          }}
        >
          {/* BG blur */}
          <div style={{
            position: "absolute", top: "50%", left: "50%",
            transform: "translate(-50%, -50%)",
            width: 400, height: 400,
            background: "radial-gradient(circle, rgba(37,99,235,0.2) 0%, transparent 70%)",
            pointerEvents: "none",
          }} />

          <div style={{ position: "relative", zIndex: 1 }}>
            <h2 style={{
              fontFamily: "Syne, sans-serif", fontWeight: 800,
              fontSize: "clamp(1.8rem, 4vw, 3rem)",
              letterSpacing: "-0.03em", marginBottom: 16,
              background: "linear-gradient(135deg, #f5f0e8 30%, #93c5fd 100%)",
              WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent",
              backgroundClip: "text",
            }}>
              Your first draft is waiting
            </h2>
            <p style={{ fontSize: 16, color: "#c8bfaf", marginBottom: 36, maxWidth: 420, margin: "0 auto 36px" }}>
              14 days free. No credit card. No setup friction. Just start writing.
            </p>
            <a
              href="#"
              style={{
                display: "inline-block",
                padding: "15px 36px", borderRadius: 12,
                background: "#2563eb", color: "#fff",
                fontWeight: 700, fontSize: 16, textDecoration: "none",
                boxShadow: "0 0 40px rgba(37,99,235,0.5)",
                letterSpacing: "-0.01em",
                transition: "all 0.2s",
              }}
              onMouseEnter={e => { e.currentTarget.style.background = "#3b82f6"; e.currentTarget.style.transform = "translateY(-2px)"; }}
              onMouseLeave={e => { e.currentTarget.style.background = "#2563eb"; e.currentTarget.style.transform = "translateY(0)"; }}
            >
              Get started — it&apos;s free
            </a>
          </div>
        </motion.div>
      </section>

      {/* Footer */}
      <footer style={{
        borderTop: "1px solid #1e2d47",
        padding: "60px 24px 40px",
      }}>
        <div style={{ maxWidth: 1152, margin: "0 auto" }}>
          <div style={{
            display: "grid",
            gridTemplateColumns: "1fr repeat(3, auto)",
            gap: 48,
            marginBottom: 48,
          }}
            className="footer-grid"
          >
            {/* Brand */}
            <div>
              <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 16 }}>
                <div style={{
                  width: 28, height: 28, borderRadius: 8, background: "#2563eb",
                  display: "flex", alignItems: "center", justifyContent: "center",
                  boxShadow: "0 0 16px rgba(37,99,235,0.4)",
                }}>
                  <Zap size={14} color="white" fill="white" />
                </div>
                <span style={{ fontFamily: "Syne, sans-serif", fontWeight: 700, fontSize: 16, color: "#f5f0e8" }}>
                  Lumina
                </span>
              </div>
              <p style={{ fontSize: 13, color: "#64748b", lineHeight: 1.7, maxWidth: 220 }}>
                AI writing platform for professionals who ship content daily.
              </p>
              <div style={{ display: "flex", gap: 12, marginTop: 20 }}>
                {[X, GitBranch, Link].map((Icon, i) => (
                  <a key={i} href="#" style={{
                    width: 34, height: 34, borderRadius: 8,
                    background: "rgba(245,240,232,0.05)",
                    border: "1px solid #1e2d47",
                    display: "flex", alignItems: "center", justifyContent: "center",
                    transition: "border-color 0.2s",
                  }}
                    onMouseEnter={e => e.currentTarget.style.borderColor = "#2563eb"}
                    onMouseLeave={e => e.currentTarget.style.borderColor = "#1e2d47"}
                  >
                    <Icon size={14} color="#64748b" />
                  </a>
                ))}
              </div>
            </div>

            {/* Link columns */}
            {Object.entries(footerLinks).map(([title, items]) => (
              <div key={title}>
                <div style={{
                  fontSize: 11, fontWeight: 700, color: "#f5f0e8",
                  letterSpacing: "0.08em", textTransform: "uppercase", marginBottom: 16,
                }}>
                  {title}
                </div>
                <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
                  {items.map((item) => (
                    <a key={item} href="#" style={{
                      fontSize: 13, color: "#64748b", textDecoration: "none",
                      transition: "color 0.2s",
                    }}
                      onMouseEnter={e => e.currentTarget.style.color = "#c8bfaf"}
                      onMouseLeave={e => e.currentTarget.style.color = "#64748b"}
                    >
                      {item}
                    </a>
                  ))}
                </div>
              </div>
            ))}
          </div>

          <div style={{
            borderTop: "1px solid #1e2d47", paddingTop: 24,
            display: "flex", justifyContent: "space-between", alignItems: "center",
            flexWrap: "wrap", gap: 12,
          }}>
            <span style={{ fontSize: 12, color: "#64748b" }}>© 2025 Lumina AI, Inc. All rights reserved.</span>
            <div style={{ display: "flex", gap: 20 }}>
              {["Terms", "Privacy", "Cookies"].map((l) => (
                <a key={l} href="#" style={{ fontSize: 12, color: "#64748b", textDecoration: "none" }}>{l}</a>
              ))}
            </div>
          </div>
        </div>
      </footer>

      <style>{`
        @media (max-width: 768px) {
          .footer-grid {
            grid-template-columns: 1fr 1fr !important;
          }
        }
      `}</style>
    </>
  );
}
