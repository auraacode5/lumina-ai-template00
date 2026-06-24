"use client";
import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Zap, Menu, X } from "lucide-react";

const links = [
  { label: "Features", href: "#features" },
  { label: "Pricing", href: "#pricing" },
  { label: "Docs", href: "#faq" },
  { label: "Blog", href: "#" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const handleNav = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    if (href.startsWith("#") && href.length > 1) {
      e.preventDefault();
      const el = document.querySelector(href);
      if (el) el.scrollIntoView({ behavior: "smooth" });
      setOpen(false);
    }
  };

  return (
    <>
      <motion.nav
        initial={{ y: -20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        style={{
          position: "fixed", top: 0, left: 0, right: 0, zIndex: 50,
          transition: "all 0.3s",
          background: scrolled ? "rgba(5,8,16,0.92)" : "transparent",
          backdropFilter: scrolled ? "blur(16px)" : "none",
          borderBottom: scrolled ? "1px solid #1e2d47" : "1px solid transparent",
        }}
      >
        <div style={{ maxWidth: 1152, margin: "0 auto", padding: "0 24px", height: 64, display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
            <div style={{
              width: 28, height: 28, borderRadius: 8, background: "#2563eb",
              display: "flex", alignItems: "center", justifyContent: "center",
              boxShadow: "0 0 20px rgba(37,99,235,0.5)",
            }}>
              <Zap size={14} color="white" fill="white" />
            </div>
            <span style={{ fontFamily: "Syne, sans-serif", fontWeight: 700, fontSize: 18, color: "#f5f0e8", letterSpacing: "-0.02em" }}>
              Lumina
            </span>
          </div>

          <div className="hide-mobile" style={{ display: "flex", gap: 32, alignItems: "center" }}>
            {links.map((l) => (
              <a key={l.label} href={l.href} onClick={(e) => handleNav(e, l.href)}
                style={{ fontSize: 14, color: "#c8bfaf", textDecoration: "none", transition: "color 0.2s" }}
                onMouseEnter={e => (e.currentTarget.style.color = "#f5f0e8")}
                onMouseLeave={e => (e.currentTarget.style.color = "#c8bfaf")}
              >{l.label}</a>
            ))}
          </div>

          <div className="hide-mobile" style={{ display: "flex", gap: 12, alignItems: "center" }}>
            <a href="#" style={{ fontSize: 14, color: "#c8bfaf", textDecoration: "none" }}>Sign in</a>
            <a href="#pricing" onClick={(e) => handleNav(e, "#pricing")} style={{
              fontSize: 14, padding: "8px 16px", borderRadius: 8,
              background: "#2563eb", color: "#fff", fontWeight: 500, textDecoration: "none",
              boxShadow: "0 0 20px rgba(37,99,235,0.4)", transition: "background 0.2s",
            }}
              onMouseEnter={e => (e.currentTarget.style.background = "#3b82f6")}
              onMouseLeave={e => (e.currentTarget.style.background = "#2563eb")}
            >Start free</a>
          </div>

          <button className="show-mobile" onClick={() => setOpen(!open)}
            style={{ background: "none", border: "none", color: "#c8bfaf", cursor: "pointer" }}>
            {open ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </motion.nav>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            style={{
              position: "fixed", top: 64, left: 0, right: 0, zIndex: 40,
              background: "#0c1120", borderBottom: "1px solid #1e2d47",
              padding: "24px", display: "flex", flexDirection: "column", gap: 16,
            }}
          >
            {links.map((l) => (
              <a key={l.label} href={l.href} onClick={(e) => handleNav(e, l.href)}
                style={{ color: "#c8bfaf", fontSize: 14, textDecoration: "none" }}
              >{l.label}</a>
            ))}
            <a href="#pricing" onClick={(e) => handleNav(e, "#pricing")} style={{
              marginTop: 8, fontSize: 14, padding: "10px 16px", borderRadius: 8,
              background: "#2563eb", color: "#fff", textAlign: "center", textDecoration: "none", fontWeight: 500,
            }}>Start free</a>
          </motion.div>
        )}
      </AnimatePresence>

      <style>{`
        @media (max-width: 768px) { .hide-mobile { display: none !important; } }
        @media (min-width: 769px) { .show-mobile { display: none !important; } }
      `}</style>
    </>
  );
}
