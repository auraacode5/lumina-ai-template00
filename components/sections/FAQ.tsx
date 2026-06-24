"use client";
import { useState, useRef } from "react";
import { motion, AnimatePresence, useInView } from "framer-motion";
import { Plus, Minus } from "lucide-react";

const faqs = [
  {
    q: "Is there a free trial?",
    a: "Yes — all plans start with a 14-day free trial, no credit card required. You get full access to every feature in your chosen plan.",
  },
  {
    q: "Can I cancel at any time?",
    a: "Absolutely. Cancel any time from your account settings. If you cancel a yearly plan mid-cycle, we'll prorate and refund the unused months.",
  },
  {
    q: "Does Lumina train on my content?",
    a: "No. Your content is never used to train our models, shared with third parties, or retained after your session ends. We're SOC 2 Type II certified.",
  },
  {
    q: "How does voice learning work?",
    a: "You paste 3–5 writing samples (blog posts, emails, tweets — anything in your natural voice). Lumina extracts your tone, vocabulary patterns, and sentence rhythm, then applies them to every output you generate.",
  },
  {
    q: "What models power Lumina?",
    a: "Lumina routes between GPT-4o and Claude 3.5 Sonnet depending on the task type — long-form drafts, short-form copy, and factual research each perform differently across models. You can also pin a specific model in Settings.",
  },
  {
    q: "Do you have an API?",
    a: "Yes, API access is included on Studio and Scale plans. Full documentation is available at docs.lumina.ai, including webhooks, streaming, and batch endpoints.",
  },
];

function Item({ faq, index }: { faq: typeof faqs[0]; index: number }) {
  const [open, setOpen] = useState(false);

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: index * 0.06 }}
      style={{
        borderRadius: 12,
        background: "rgba(17,24,39,0.5)",
        border: `1px solid ${open ? "#2563eb55" : "#1e2d47"}`,
        overflow: "hidden",
        transition: "border-color 0.2s",
      }}
    >
      <button
        onClick={() => setOpen(!open)}
        style={{
          width: "100%", display: "flex", alignItems: "center",
          justifyContent: "space-between", gap: 16,
          padding: "20px 24px", background: "none", border: "none",
          cursor: "pointer", textAlign: "left",
        }}
      >
        <span style={{
          fontFamily: "Syne, sans-serif", fontWeight: 600, fontSize: 15,
          color: "#f5f0e8", letterSpacing: "-0.01em",
        }}>
          {faq.q}
        </span>
        <div style={{
          width: 28, height: 28, borderRadius: "50%",
          background: open ? "#2563eb" : "rgba(245,240,232,0.06)",
          border: "1px solid",
          borderColor: open ? "#2563eb" : "#1e2d47",
          display: "flex", alignItems: "center", justifyContent: "center",
          flexShrink: 0, transition: "all 0.2s",
        }}>
          {open ? <Minus size={12} color="#fff" /> : <Plus size={12} color="#c8bfaf" />}
        </div>
      </button>

      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.28, ease: "easeInOut" }}
            style={{ overflow: "hidden" }}
          >
            <p style={{
              padding: "0 24px 20px",
              fontSize: 14, color: "#c8bfaf", lineHeight: 1.75,
            }}>
              {faq.a}
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}

export default function FAQ() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section id="faq" style={{ padding: "100px 24px", maxWidth: 720, margin: "0 auto" }}>
      <motion.div
        ref={ref}
        initial={{ opacity: 0, y: 20 }}
        animate={inView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.6 }}
        style={{ textAlign: "center", marginBottom: 56 }}
      >
        <h2 style={{
          fontFamily: "Syne, sans-serif", fontWeight: 800,
          fontSize: "clamp(1.8rem, 4vw, 2.5rem)",
          color: "#f5f0e8", letterSpacing: "-0.03em", marginBottom: 12,
        }}>
          Common questions
        </h2>
        <p style={{ fontSize: 15, color: "#c8bfaf" }}>
          Anything missing?{" "}
          <a href="#" style={{ color: "#93c5fd", textDecoration: "none" }}>
            Email us
          </a>
        </p>
      </motion.div>

      <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
        {inView && faqs.map((f, i) => <Item key={f.q} faq={f} index={i} />)}
      </div>
    </section>
  );
}
