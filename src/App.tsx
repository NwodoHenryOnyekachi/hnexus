import { useState, useEffect, useRef } from "react";
import logoImg from "@/imports/hnexus_logo_cropped.png";
import softwareDevImg from "@/asset/images/Software Development.png";
import designServicesImg from "@/asset/images/Design Services.png";
import digitalServicesImg from "@/asset/images/Digital Services.png";
import trainingServicesImg from "@/asset/images/Training Services.png";
import consultingServicesImg from "@/asset/images/Consulting Services.png";

// ─── Network SVG background ───────────────────────────────────────────────────
function NetworkBg({ opacity = 0.15, className = "" }: { opacity?: number; className?: string }) {
  return (
    <svg
      className={`absolute inset-0 w-full h-full pointer-events-none ${className}`}
      xmlns="http://www.w3.org/2000/svg"
      style={{ opacity }}
    >
      <defs>
        <radialGradient id="nodeGlow" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#00D4FF" stopOpacity="0.8" />
          <stop offset="100%" stopColor="#00D4FF" stopOpacity="0" />
        </radialGradient>
      </defs>
      {/* Connection lines */}
      <line x1="10%" y1="20%" x2="30%" y2="45%" stroke="#00D4FF" strokeWidth="0.5" />
      <line x1="30%" y1="45%" x2="55%" y2="25%" stroke="#00D4FF" strokeWidth="0.5" />
      <line x1="55%" y1="25%" x2="80%" y2="50%" stroke="#00D4FF" strokeWidth="0.5" />
      <line x1="80%" y1="50%" x2="65%" y2="75%" stroke="#00D4FF" strokeWidth="0.5" />
      <line x1="30%" y1="45%" x2="65%" y2="75%" stroke="#00D4FF" strokeWidth="0.5" />
      <line x1="10%" y1="20%" x2="55%" y2="25%" stroke="#00D4FF" strokeWidth="0.3" />
      <line x1="55%" y1="25%" x2="65%" y2="75%" stroke="#00D4FF" strokeWidth="0.3" />
      <line x1="80%" y1="50%" x2="90%" y2="80%" stroke="#00D4FF" strokeWidth="0.5" />
      <line x1="15%" y1="70%" x2="30%" y2="45%" stroke="#00D4FF" strokeWidth="0.3" />
      <line x1="15%" y1="70%" x2="65%" y2="75%" stroke="#00D4FF" strokeWidth="0.3" />
      {/* Nodes */}
      {[
        [10, 20], [30, 45], [55, 25], [80, 50],
        [65, 75], [90, 80], [15, 70],
      ].map(([cx, cy], i) => (
        <g key={i}>
          <circle cx={`${cx}%`} cy={`${cy}%`} r="12" fill="#00D4FF" fillOpacity="0.05" />
          <circle cx={`${cx}%`} cy={`${cy}%`} r="4" fill="#00D4FF" fillOpacity="0.6" />
          <circle cx={`${cx}%`} cy={`${cy}%`} r="2" fill="#00D4FF" />
        </g>
      ))}
    </svg>
  );
}

// ─── Logo component ───────────────────────────────────────────────────────────
function Logo({ size = "md" }: { size?: "sm" | "md" | "lg" | "xl" }) {
  const heights: Record<string, string> = { sm: "h-8", md: "h-11", lg: "h-14", xl: "h-16" };
  return (
    <img
      src={logoImg}
      alt="HNexus logo"
      className={`${heights[size]} w-auto object-contain`}
      style={{ filter: "drop-shadow(0 0 14px rgba(0,212,255,0.25))" }}
    />
  );
}

// ─── Navbar ───────────────────────────────────────────────────────────────────
function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", handler);
    return () => window.removeEventListener("scroll", handler);
  }, []);

  const links = ["Services", "About", "Why Us", "Training", "Contact"];

  return (
    <nav
      className="fixed top-0 left-0 right-0 z-50 transition-all duration-300"
      style={{
        background: scrolled
          ? "rgba(10,26,60,0.95)"
          : "transparent",
        backdropFilter: scrolled ? "blur(12px)" : "none",
        borderBottom: scrolled ? "1px solid rgba(0,212,255,0.15)" : "none",
      }}
    >
      <div className="max-w-7xl mx-auto px-6 py-4 grid grid-cols-[auto_1fr_auto] items-center gap-4">
        <Logo size="sm" />
        {/* Desktop links — centered */}
        <div className="hidden md:flex items-center justify-center gap-8">
          {links.map((l) => (
            <a
              key={l}
              href={`#${l.toLowerCase().replace(" ", "-")}`}
              className="text-sm font-medium text-white/70 hover:text-white transition-colors duration-200"
              style={{ fontFamily: "var(--font-display)" }}
            >
              {l}
            </a>
          ))}
        </div>
        {/* Right side: CTA (desktop) + hamburger (mobile) */}
        <div className="flex items-center justify-end gap-4">
          <a
            href="#contact"
            className="hidden md:inline-flex px-5 py-2 rounded-full text-sm font-semibold transition-all duration-200 hover:scale-105"
            style={{
              background: "#00D4FF",
              color: "#0A1A3C",
              fontFamily: "var(--font-display)",
              boxShadow: "0 0 20px rgba(0,212,255,0.3)",
            }}
          >
            Get Started
          </a>
          <button
            className="md:hidden flex flex-col gap-1.5 p-2"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Toggle menu"
          >
            <span className={`block w-6 h-0.5 bg-white transition-all ${menuOpen ? "rotate-45 translate-y-2" : ""}`} />
            <span className={`block w-6 h-0.5 bg-white transition-all ${menuOpen ? "opacity-0" : ""}`} />
            <span className={`block w-6 h-0.5 bg-white transition-all ${menuOpen ? "-rotate-45 -translate-y-2" : ""}`} />
          </button>
        </div>
      </div>
      {/* Mobile menu */}
      {menuOpen && (
        <div className="md:hidden border-t border-white/10" style={{ background: "rgba(10,26,60,0.98)" }}>
          <div className="px-6 py-4 flex flex-col gap-4">
            {links.map((l) => (
              <a
                key={l}
                href={`#${l.toLowerCase().replace(" ", "-")}`}
                className="text-white/80 hover:text-white text-sm font-medium"
                onClick={() => setMenuOpen(false)}
                style={{ fontFamily: "var(--font-display)" }}
              >
                {l}
              </a>
            ))}
            <a
              href="#contact"
              className="mt-2 px-5 py-2.5 rounded-full text-sm font-semibold text-center"
              style={{ background: "#00D4FF", color: "#0A1A3C", fontFamily: "var(--font-display)" }}
              onClick={() => setMenuOpen(false)}
            >
              Get Started
            </a>
          </div>
        </div>
      )}
    </nav>
  );
}

// ─── Hero ─────────────────────────────────────────────────────────────────────
function Hero() {
  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center overflow-hidden"
      style={{ background: "linear-gradient(135deg, #0A1A3C 0%, #0F2255 60%, #0A1A3C 100%)" }}
    >
      <NetworkBg opacity={0.2} />
      {/* Glow orbs */}
      <div className="absolute top-1/4 right-1/4 w-96 h-96 rounded-full pointer-events-none"
        style={{ background: "radial-gradient(circle, rgba(0,212,255,0.08) 0%, transparent 70%)" }} />
      <div className="absolute bottom-1/3 left-1/6 w-64 h-64 rounded-full pointer-events-none"
        style={{ background: "radial-gradient(circle, rgba(0,212,255,0.05) 0%, transparent 70%)" }} />

      <div className="relative max-w-7xl mx-auto px-6 pt-32 pb-24 grid lg:grid-cols-2 gap-16 items-center">
        <div>
          <div
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-xs font-semibold mb-8 tracking-wider uppercase"
            style={{
              background: "rgba(0,212,255,0.1)",
              border: "1px solid rgba(0,212,255,0.3)",
              color: "#00D4FF",
              fontFamily: "var(--font-display)",
            }}
          >
            <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 animate-pulse" />
            Africa's Digital Future Partner
          </div>
          <h1
            className="text-4xl sm:text-5xl lg:text-6xl font-bold leading-tight mb-6 text-white"
            style={{ fontFamily: "var(--font-display)", letterSpacing: "-0.02em" }}
          >
            Connecting Africa to the{" "}
            <span style={{ color: "#00D4FF" }}>Future of Technology</span>
          </h1>
          <p className="text-lg text-white/65 leading-relaxed mb-10 max-w-lg">
            Innovative, reliable, affordable, and scalable digital solutions for businesses,
            institutions, governments, and communities across Africa and beyond.
          </p>
          <div className="flex flex-wrap gap-4">
            <a
              href="#services"
              className="px-8 py-3.5 rounded-full font-semibold text-sm transition-all duration-200 hover:scale-105 hover:shadow-lg"
              style={{
                background: "#00D4FF",
                color: "#0A1A3C",
                fontFamily: "var(--font-display)",
                boxShadow: "0 0 30px rgba(0,212,255,0.25)",
              }}
            >
              Explore Services
            </a>
            <a
              href="#contact"
              className="px-8 py-3.5 rounded-full font-semibold text-sm transition-all duration-200 hover:bg-white/10"
              style={{
                border: "1.5px solid rgba(255,255,255,0.3)",
                color: "white",
                fontFamily: "var(--font-display)",
              }}
            >
              Talk to Us
            </a>
          </div>
        </div>
        {/* Hero graphic */}
        <div className="hidden lg:flex items-center justify-center">
          <div className="relative w-96 h-96">
            <svg viewBox="0 0 400 400" className="w-full h-full">
              {/* Outer ring */}
              <circle cx="200" cy="200" r="160" fill="none" stroke="#00D4FF" strokeWidth="0.5" strokeOpacity="0.2" />
              <circle cx="200" cy="200" r="120" fill="none" stroke="#00D4FF" strokeWidth="0.5" strokeOpacity="0.15" />
              <circle cx="200" cy="200" r="80" fill="none" stroke="#00D4FF" strokeWidth="0.5" strokeOpacity="0.1" />
              {/* Spokes & nodes */}
              {[0, 60, 120, 180, 240, 300].map((angle, i) => {
                const r1 = 80, r2 = 160;
                const rad = (angle * Math.PI) / 180;
                const x1 = 200 + r1 * Math.cos(rad);
                const y1 = 200 + r1 * Math.sin(rad);
                const x2 = 200 + r2 * Math.cos(rad);
                const y2 = 200 + r2 * Math.sin(rad);
                return (
                  <g key={i}>
                    <line x1={x1} y1={y1} x2={x2} y2={y2} stroke="#00D4FF" strokeWidth="0.6" strokeOpacity="0.4" />
                    <circle cx={x2} cy={y2} r="6" fill="#00D4FF" fillOpacity="0.15" />
                    <circle cx={x2} cy={y2} r="3" fill="#00D4FF" fillOpacity="0.8" />
                  </g>
                );
              })}
              {/* Center node */}
              <circle cx="200" cy="200" r="20" fill="#00D4FF" fillOpacity="0.1" />
              <circle cx="200" cy="200" r="10" fill="#00D4FF" fillOpacity="0.4" />
              <circle cx="200" cy="200" r="5" fill="#00D4FF" />
              {/* Cross connectors */}
              {[[0, 120], [60, 180], [120, 240], [180, 300]].map(([a1, a2], i) => {
                const r = 160;
                const p1x = 200 + r * Math.cos((a1 * Math.PI) / 180);
                const p1y = 200 + r * Math.sin((a1 * Math.PI) / 180);
                const p2x = 200 + r * Math.cos((a2 * Math.PI) / 180);
                const p2y = 200 + r * Math.sin((a2 * Math.PI) / 180);
                return <line key={i} x1={p1x} y1={p1y} x2={p2x} y2={p2y} stroke="#00D4FF" strokeWidth="0.4" strokeOpacity="0.2" />;
              })}
            </svg>
          </div>
        </div>
      </div>
      {/* Bottom fade */}
      <div className="absolute bottom-0 left-0 right-0 h-24 pointer-events-none"
        style={{ background: "linear-gradient(to bottom, transparent, #0A1A3C)" }} />
    </section>
  );
}

// ─── Mission Strip ─────────────────────────────────────────────────────────────
function MissionStrip() {
  return (
    <section id="about" className="py-20 relative overflow-hidden" style={{ background: "#00D4FF" }}>
      <div className="max-w-5xl mx-auto px-6 text-center">
        <p className="text-xs font-semibold tracking-widest uppercase mb-6" style={{ color: "#0A1A3C", opacity: 0.6, fontFamily: "var(--font-display)" }}>
          Our Mission
        </p>
        <h2
          className="text-2xl sm:text-3xl lg:text-4xl font-bold leading-tight mb-5"
          style={{ color: "#0A1A3C", fontFamily: "var(--font-display)", letterSpacing: "-0.02em" }}
        >
          To develop reliable, affordable, scalable, and innovative digital solutions that solve
          real-world challenges across Africa and beyond.
        </h2>
        <p className="text-base font-medium" style={{ color: "rgba(10,26,60,0.65)", fontFamily: "var(--font-display)" }}>
          Vision: To be Africa's most trusted and impactful technology partner.
        </p>
      </div>
    </section>
  );
}

// ─── Shared visual bits: icon badges & abstract illustration panels ──────────
function IconBadge({
  children,
  size = 44,
}: {
  children: React.ReactNode;
  size?: number;
}) {
  return (
    <div
      className="flex items-center justify-center rounded-full flex-shrink-0"
      style={{
        width: size,
        height: size,
        background: "radial-gradient(circle at 35% 30%, rgba(0,212,255,0.28), rgba(0,212,255,0.05))",
        border: "1px solid rgba(0,212,255,0.35)",
        boxShadow: "0 0 16px rgba(0,212,255,0.15)",
        color: "#00D4FF",
      }}
    >
      {children}
    </div>
  );
}

function ServicePanel({ image, glyph, alt }: { image: string; glyph: React.ReactNode; alt: string }) {
  return (
    <div
      className="relative w-full h-44 rounded-xl mb-5 overflow-hidden"
      style={{ border: "1px solid rgba(0,212,255,0.15)" }}
    >
      <img
        src={image}
        alt={alt}
        className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
      />
      {/* Navy/cyan tint so photos match the site's palette */}
      <div
        className="absolute inset-0"
        style={{ background: "linear-gradient(180deg, rgba(10,26,60,0.15) 0%, rgba(10,26,60,0.75) 100%)" }}
      />
      <div
        className="absolute inset-0"
        style={{ background: "rgba(0,90,140,0.18)", mixBlendMode: "color" }}
      />
      {/* Icon badge, bottom-left */}
      <div
        className="absolute bottom-3 left-3 flex items-center justify-center rounded-xl"
        style={{
          width: 44,
          height: 44,
          background: "rgba(10,26,60,0.6)",
          border: "1px solid rgba(0,212,255,0.5)",
          boxShadow: "0 0 20px rgba(0,212,255,0.25)",
          color: "#00D4FF",
          backdropFilter: "blur(4px)",
        }}
      >
        {glyph}
      </div>
    </div>
  );
}

// ─── Services ─────────────────────────────────────────────────────────────────
const services = [
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="w-8 h-8">
        <rect x="3" y="3" width="18" height="18" rx="2" />
        <path d="M9 9l6 6M15 9l-6 6" />
      </svg>
    ),
    title: "Software Development",
    desc: "Websites, web applications, mobile apps, and enterprise-grade systems tailored to your needs.",
    image: softwareDevImg,
  },
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="w-8 h-8">
        <circle cx="12" cy="12" r="9" />
        <path d="M12 8v4l3 3" />
        <path d="M8 12H4M20 12h-4" strokeOpacity="0.5" />
      </svg>
    ),
    title: "Design Services",
    desc: "UI/UX design, graphic design, and comprehensive brand identity that resonates and converts.",
    image: designServicesImg,
  },
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="w-8 h-8">
        <path d="M3 12h18M3 6h18M3 18h12" />
        <circle cx="20" cy="18" r="2" />
      </svg>
    ),
    title: "Digital Services",
    desc: "Social media management, digital marketing campaigns, and SEO to grow your online presence.",
    image: digitalServicesImg,
  },
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="w-8 h-8">
        <path d="M12 14l4-4-4-4" />
        <path d="M8 6H5a2 2 0 00-2 2v8a2 2 0 002 2h3" />
        <path d="M16 6h3a2 2 0 012 2v8a2 2 0 01-2 2h-3" />
      </svg>
    ),
    title: "Training Services",
    desc: "Tech programs, professional internships, and workshops building Africa's digital workforce.",
    image: trainingServicesImg,
  },
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="w-8 h-8">
        <circle cx="12" cy="12" r="3" />
        <path d="M12 2v3M12 19v3M2 12h3M19 12h3" />
        <path d="M5.64 5.64l2.12 2.12M16.24 16.24l2.12 2.12M5.64 18.36l2.12-2.12M16.24 7.76l2.12-2.12" />
      </svg>
    ),
    title: "Consulting Services",
    desc: "IT consulting and digital transformation strategies to keep your organization ahead.",
    image: consultingServicesImg,
  },
];

function Services() {
  return (
    <section id="services" className="py-24" style={{ background: "#0A1A3C" }}>
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <p className="text-xs font-semibold tracking-widest uppercase mb-3" style={{ color: "#00D4FF", fontFamily: "var(--font-display)" }}>
            What We Offer
          </p>
          <h2 className="text-3xl sm:text-4xl font-bold text-white" style={{ fontFamily: "var(--font-display)", letterSpacing: "-0.02em" }}>
            End-to-End Digital Solutions
          </h2>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((s, i) => (
            <div
              key={i}
              className="group p-7 rounded-2xl transition-all duration-300 hover:-translate-y-1 cursor-default"
              style={{
                background: "rgba(15,34,85,0.6)",
                border: "1px solid rgba(0,212,255,0.12)",
              }}
              onMouseEnter={(e) => {
                (e.currentTarget as HTMLElement).style.border = "1px solid rgba(0,212,255,0.4)";
                (e.currentTarget as HTMLElement).style.boxShadow = "0 0 30px rgba(0,212,255,0.08)";
              }}
              onMouseLeave={(e) => {
                (e.currentTarget as HTMLElement).style.border = "1px solid rgba(0,212,255,0.12)";
                (e.currentTarget as HTMLElement).style.boxShadow = "none";
              }}
            >
              <ServicePanel image={s.image} glyph={s.icon} alt={s.title} />
              <h3 className="text-lg font-semibold mb-2 text-white" style={{ fontFamily: "var(--font-display)" }}>
                {s.title}
              </h3>
              <p className="text-sm leading-relaxed" style={{ color: "rgba(255,255,255,0.55)" }}>
                {s.desc}
              </p>
            </div>
          ))}
          {/* 6th card — spacer with CTA */}
          <div
            className="p-7 rounded-2xl flex flex-col items-center justify-center text-center"
            style={{
              background: "rgba(0,212,255,0.06)",
              border: "1px dashed rgba(0,212,255,0.3)",
            }}
          >
            <p className="text-sm font-semibold mb-3" style={{ color: "#00D4FF", fontFamily: "var(--font-display)" }}>
              Need something custom?
            </p>
            <p className="text-xs text-white/50 mb-5">We build bespoke solutions for unique challenges.</p>
            <a
              href="#contact"
              className="px-5 py-2 rounded-full text-xs font-semibold"
              style={{ background: "rgba(0,212,255,0.15)", color: "#00D4FF", border: "1px solid rgba(0,212,255,0.3)" }}
            >
              Let's Talk
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

// ─── Why HNexus ───────────────────────────────────────────────────────────────
const whyUs = [
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="w-5 h-5">
        <circle cx="12" cy="12" r="9" />
        <path d="M9.5 15.5c.5.8 1.4 1.3 2.5 1.3 1.7 0 3-1 3-2.3 0-1.4-1.3-1.9-3-2.3-1.7-.4-3-.9-3-2.3 0-1.3 1.3-2.3 3-2.3 1.1 0 2 .5 2.5 1.3" />
        <path d="M12 6.5v1.2M12 16.8V18" />
      </svg>
    ),
    label: "Affordable Pricing",
    desc: "Competitive rates built for African markets and budgets.",
  },
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="w-5 h-5">
        <path d="M13 2 4 14h6l-1 8 9-12h-6l1-8z" strokeLinejoin="round" />
      </svg>
    ),
    label: "Fast Delivery",
    desc: "Agile workflows ensuring timely, quality-first delivery.",
  },
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="w-5 h-5">
        <path d="M12 3l7 3v6c0 4.5-3 7.5-7 9-4-1.5-7-4.5-7-9V6l7-3z" strokeLinejoin="round" />
        <path d="M9 12l2 2 4-4" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
    label: "Strong Support",
    desc: "Dedicated post-launch support and maintenance.",
  },
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="w-5 h-5">
        <circle cx="12" cy="12" r="9" />
        <path d="M3 12h18M12 3c2.5 2.5 3.8 5.7 3.8 9s-1.3 6.5-3.8 9c-2.5-2.5-3.8-5.7-3.8-9S9.5 5.5 12 3z" />
      </svg>
    ),
    label: "Local African Context",
    desc: "Solutions designed with deep local market understanding.",
  },
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="w-5 h-5">
        <path d="M12 2c2.5 2 4 5 4 8.5 0 2-1 3.5-1 3.5h-6s-1-1.5-1-3.5C8 7 9.5 4 12 2z" strokeLinejoin="round" />
        <path d="M9.5 14.5 8 20l4-2 4 2-1.5-5.5" strokeLinejoin="round" />
        <circle cx="12" cy="9" r="1.5" />
      </svg>
    ),
    label: "Young & Innovative",
    desc: "A fresh, energetic team pushing digital boundaries.",
  },
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="w-5 h-5">
        <path d="M8 12l3 3 6-6" strokeLinecap="round" strokeLinejoin="round" />
        <circle cx="12" cy="12" r="9" />
      </svg>
    ),
    label: "Long-Term Partnership",
    desc: "We grow with you — not just a one-time vendor.",
  },
];

function WhyUs() {
  return (
    <section id="why-us" className="py-24 relative overflow-hidden" style={{ background: "#0F2255" }}>
      <NetworkBg opacity={0.08} />
      <div className="relative max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <p className="text-xs font-semibold tracking-widest uppercase mb-3" style={{ color: "#00D4FF", fontFamily: "var(--font-display)" }}>
            Why Choose Us
          </p>
          <h2 className="text-3xl sm:text-4xl font-bold text-white" style={{ fontFamily: "var(--font-display)", letterSpacing: "-0.02em" }}>
            Built Different, Built for Africa
          </h2>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {whyUs.map((w, i) => (
            <div
              key={i}
              className="flex gap-4 p-6 rounded-2xl"
              style={{ background: "rgba(10,26,60,0.6)", border: "1px solid rgba(255,255,255,0.07)" }}
            >
              <IconBadge>{w.icon}</IconBadge>
              <div>
                <h3 className="font-semibold text-sm mb-1 text-white" style={{ fontFamily: "var(--font-display)" }}>{w.label}</h3>
                <p className="text-xs leading-relaxed" style={{ color: "rgba(255,255,255,0.5)" }}>{w.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ─── Core Values ─────────────────────────────────────────────────────────────
const values = [
  {
    label: "Innovation",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="w-5 h-5">
        <path d="M12 3v2M12 19v2M4.2 4.2l1.4 1.4M18.4 18.4l1.4 1.4M3 12h2M19 12h2M4.2 19.8l1.4-1.4M18.4 5.6l1.4-1.4" />
        <circle cx="12" cy="12" r="4" />
      </svg>
    ),
  },
  {
    label: "Integrity",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="w-5 h-5">
        <path d="M12 2 3 7v5c0 5 3.8 8.7 9 10 5.2-1.3 9-5 9-10V7l-9-5z" strokeLinejoin="round" />
      </svg>
    ),
  },
  {
    label: "Excellence",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="w-5 h-5">
        <path d="M12 2l2.6 6.2 6.4.5-5 4.4 1.6 6.3L12 16.3 6.4 19.4 8 13.1l-5-4.4 6.4-.5L12 2z" strokeLinejoin="round" />
      </svg>
    ),
  },
  {
    label: "Collaboration",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="w-5 h-5">
        <circle cx="8" cy="8" r="3" />
        <circle cx="16" cy="16" r="3" />
        <path d="M10.2 10.2l3.6 3.6" />
      </svg>
    ),
  },
  {
    label: "Customer Success",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="w-5 h-5">
        <path d="M12 21s-7-4.5-9.5-9C.8 8.3 2.3 4.8 5.8 4.2c2-.3 3.6.6 4.7 2.1a5.6 5.6 0 0 1 1.5-1.7C13.1 3.6 15 3.4 16.6 4c3 1.2 3.9 4.7 2 8-2.5 4.5-9.5 9-9.5 9z" strokeLinejoin="round" />
      </svg>
    ),
  },
  {
    label: "Transparency",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="w-5 h-5">
        <path d="M2 12s3.5-6.5 10-6.5S22 12 22 12s-3.5 6.5-10 6.5S2 12 2 12z" strokeLinejoin="round" />
        <circle cx="12" cy="12" r="3" />
      </svg>
    ),
  },
  {
    label: "Accountability",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="w-5 h-5">
        <path d="M12 3l7 3v5c0 4.8-3 8.4-7 10-4-1.6-7-5.2-7-10V6l7-3z" strokeLinejoin="round" />
        <path d="M9 12l2 2 4-4.5" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
  },
  {
    label: "Continuous Learning",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="w-5 h-5">
        <path d="M2 8.5 12 4l10 4.5-10 4.5-10-4.5z" strokeLinejoin="round" />
        <path d="M6 10.8v4.2c0 1.6 2.7 3 6 3s6-1.4 6-3v-4.2" />
        <path d="M22 8.5v6" strokeLinecap="round" />
      </svg>
    ),
  },
];

function CoreValues() {
  return (
    <section className="py-24" style={{ background: "#0A1A3C" }}>
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-14">
          <p className="text-xs font-semibold tracking-widest uppercase mb-3" style={{ color: "#00D4FF", fontFamily: "var(--font-display)" }}>
            Core Values
          </p>
          <h2 className="text-3xl sm:text-4xl font-bold text-white" style={{ fontFamily: "var(--font-display)", letterSpacing: "-0.02em" }}>
            The Principles That Drive Us
          </h2>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
          {values.map((v, i) => (
            <div
              key={i}
              className="flex flex-col items-center text-center py-8 px-4 rounded-2xl transition-all duration-200 hover:-translate-y-0.5"
              style={{
                background: "rgba(15,34,85,0.5)",
                border: "1px solid rgba(0,212,255,0.1)",
              }}
            >
              <div className="mb-3">
                <IconBadge size={40}>{v.icon}</IconBadge>
              </div>
              <span className="text-xs font-semibold" style={{ fontFamily: "var(--font-display)", color: "rgba(255,255,255,0.85)" }}>
                {v.label}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ─── Target Clients ───────────────────────────────────────────────────────────
const clients = [
  "SMEs", "Large Enterprises", "Startups", "Schools & Universities",
  "Hospitals & Clinics", "NGOs", "Government Agencies",
  "Financial Institutions", "Real Estate",
];

function TargetClients() {
  return (
    <section className="py-20" style={{ background: "#0F2255" }}>
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-12">
          <p className="text-xs font-semibold tracking-widest uppercase mb-3" style={{ color: "#00D4FF", fontFamily: "var(--font-display)" }}>
            Who We Serve
          </p>
          <h2 className="text-3xl sm:text-4xl font-bold text-white" style={{ fontFamily: "var(--font-display)", letterSpacing: "-0.02em" }}>
            Solutions for Every Sector
          </h2>
        </div>
        <div className="flex flex-wrap justify-center gap-3">
          {clients.map((c, i) => (
            <span
              key={i}
              className="px-5 py-2.5 rounded-full text-sm font-medium transition-all duration-200 hover:scale-105"
              style={{
                background: "rgba(0,212,255,0.08)",
                border: "1px solid rgba(0,212,255,0.25)",
                color: "rgba(255,255,255,0.85)",
                fontFamily: "var(--font-display)",
              }}
            >
              {c}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}

// ─── Training ─────────────────────────────────────────────────────────────────
function Training() {
  return (
    <section id="training" className="py-24" style={{ background: "#0A1A3C" }}>
      <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-16 items-center">
        <div>
          <p className="text-xs font-semibold tracking-widest uppercase mb-4" style={{ color: "#00D4FF", fontFamily: "var(--font-display)" }}>
            Training & Development
          </p>
          <h2 className="text-3xl sm:text-4xl font-bold mb-6 text-white" style={{ fontFamily: "var(--font-display)", letterSpacing: "-0.02em" }}>
            Building Africa's Next Generation of Tech Leaders
          </h2>
          <p className="text-white/60 leading-relaxed mb-8 text-sm">
            Our training arm equips individuals and teams with cutting-edge digital skills through
            structured programs, hands-on internships, and intensive workshops — bridging the gap
            between education and industry readiness.
          </p>
          <div className="flex flex-col gap-3">
            {["Tech Bootcamps & Certification Programs", "Internship Placements", "Corporate Digital Skills Workshops", "Youth Empowerment Initiatives"].map((item, i) => (
              <div key={i} className="flex items-center gap-3">
                <span className="w-1.5 h-1.5 rounded-full flex-shrink-0" style={{ background: "#00D4FF" }} />
                <span className="text-sm text-white/70" style={{ fontFamily: "var(--font-display)" }}>{item}</span>
              </div>
            ))}
          </div>
        </div>
        <div className="grid grid-cols-2 gap-4">
          {[
            { stat: "0", label: "Students Trained" },
            { stat: "0+", label: "Partner Institutions" },
            { stat: "0%", label: "Job Placement Rate" },
            { stat: "0", label: "Active Programs" },
          ].map((s, i) => (
            <div
              key={i}
              className="p-6 rounded-2xl text-center"
              style={{ background: "rgba(15,34,85,0.6)", border: "1px solid rgba(0,212,255,0.12)" }}
            >
              <div className="text-3xl font-bold mb-1" style={{ color: "#00D4FF", fontFamily: "var(--font-display)" }}>{s.stat}</div>
              <div className="text-xs text-white/50" style={{ fontFamily: "var(--font-display)" }}>{s.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ─── Contact info ───────────────────────────────────────────────────────────────
const contactInfo = {
  facebook: "https://www.facebook.com/profile.php?id=61581044999195",
  email: "hnexus198@mail.com",
  twitter: "https://x.com/HNexus198",
  linkedin: "https://www.linkedin.com/in/hnexuslinkdin",
  phone: "09050453446",
};

// TODO: replace YOUR_FORM_ID with the ID Formspree gives you
// (from the endpoint https://formspree.io/f/YOUR_FORM_ID)
const FORMSPREE_ENDPOINT = "https://formspree.io/f/xeaqkvyo";

// ─── Contact & Footer ──────────────────────────────────────────────────────────
function Contact() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [status, setStatus] = useState<"idle" | "sending" | "success" | "error">("idle");

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("sending");
    try {
      const res = await fetch(FORMSPREE_ENDPOINT, {
        method: "POST",
        headers: { Accept: "application/json", "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      if (res.ok) {
        setStatus("success");
        setForm({ name: "", email: "", message: "" });
      } else {
        setStatus("error");
      }
    } catch {
      setStatus("error");
    }
  };

  return (
    <section id="contact" className="py-24 relative overflow-hidden" style={{ background: "#0F2255" }}>
      <NetworkBg opacity={0.1} />
      <div className="relative max-w-7xl mx-auto px-6">
        <div className="max-w-3xl mx-auto text-center mb-16">
          <p className="text-xs font-semibold tracking-widest uppercase mb-3" style={{ color: "#00D4FF", fontFamily: "var(--font-display)" }}>
            Get In Touch
          </p>
          <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4" style={{ fontFamily: "var(--font-display)", letterSpacing: "-0.02em" }}>
            Ready to Transform Your Digital Presence?
          </h2>
          <p className="text-sm text-white/60">
            Let's discuss how HNexus can support your goals. Reach out to us today.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-10 max-w-5xl mx-auto items-start">
          {/* Direct contact details */}
          <div className="flex flex-col gap-4">
            <a
              href={contactInfo.facebook}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-4 p-5 rounded-2xl bg-[#0A1A3C]/80 border border-[#00D4FF]/20 hover:border-[#00D4FF]/50 transition-colors group"
            >
              <div
                className="flex items-center justify-center rounded-xl flex-shrink-0"
                style={{
                  width: 44,
                  height: 44,
                  background: "rgba(0,212,255,0.1)",
                  border: "1px solid rgba(0,212,255,0.3)",
                  color: "#00D4FF",
                }}
              >
                <svg viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5">
                  <path d="M22 12.06C22 6.51 17.52 2 12 2S2 6.51 2 12.06c0 5.02 3.66 9.18 8.44 9.94v-7.03H7.9v-2.91h2.54V9.85c0-2.51 1.49-3.9 3.77-3.9 1.09 0 2.24.2 2.24.2v2.46h-1.26c-1.24 0-1.63.77-1.63 1.56v1.89h2.78l-.44 2.91h-2.34V22c4.78-.76 8.44-4.92 8.44-9.94z" />
                </svg>
              </div>
              <div>
                <p className="text-xs text-white/40 uppercase tracking-wider mb-0.5" style={{ fontFamily: "var(--font-display)" }}>Facebook</p>
                <p className="text-sm font-medium text-white group-hover:text-[#00D4FF] transition-colors">HNexus on Facebook</p>
              </div>
            </a>

            <a
              href={contactInfo.twitter}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-4 p-5 rounded-2xl bg-[#0A1A3C]/80 border border-[#00D4FF]/20 hover:border-[#00D4FF]/50 transition-colors group"
            >
              <div
                className="flex items-center justify-center rounded-xl flex-shrink-0"
                style={{
                  width: 44,
                  height: 44,
                  background: "rgba(0,212,255,0.1)",
                  border: "1px solid rgba(0,212,255,0.3)",
                  color: "#00D4FF",
                }}
              >
                <svg viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5">
                  <path d="M18.9 2H22l-7.6 8.68L23.3 22h-7.1l-5.6-7.32L4.2 22H1.1l8.1-9.27L.8 2h7.3l5.1 6.73L18.9 2zm-1.25 18h1.75L7.4 4H5.5l12.15 16z" />
                </svg>
              </div>
              <div>
                <p className="text-xs text-white/40 uppercase tracking-wider mb-0.5" style={{ fontFamily: "var(--font-display)" }}>X</p>
                <p className="text-sm font-medium text-white group-hover:text-[#00D4FF] transition-colors">@HNexus198</p>
              </div>
            </a>

            <a
              href={contactInfo.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-4 p-5 rounded-2xl bg-[#0A1A3C]/80 border border-[#00D4FF]/20 hover:border-[#00D4FF]/50 transition-colors group"
            >
              <div
                className="flex items-center justify-center rounded-xl flex-shrink-0"
                style={{
                  width: 44,
                  height: 44,
                  background: "rgba(0,212,255,0.1)",
                  border: "1px solid rgba(0,212,255,0.3)",
                  color: "#00D4FF",
                }}
              >
                <svg viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5">
                  <path d="M20.45 20.45h-3.56v-5.57c0-1.33-.02-3.04-1.85-3.04-1.86 0-2.14 1.45-2.14 2.94v5.67H9.34V9h3.41v1.56h.05c.48-.9 1.64-1.85 3.38-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28zM5.34 7.43a2.06 2.06 0 1 1 0-4.13 2.06 2.06 0 0 1 0 4.13zM7.12 20.45H3.56V9h3.56v11.45z" />
                </svg>
              </div>
              <div>
                <p className="text-xs text-white/40 uppercase tracking-wider mb-0.5" style={{ fontFamily: "var(--font-display)" }}>LinkedIn</p>
                <p className="text-sm font-medium text-white group-hover:text-[#00D4FF] transition-colors">HNexus on LinkedIn</p>
              </div>
            </a>

            <a
              href={`mailto:${contactInfo.email}`}
              className="flex items-center gap-4 p-5 rounded-2xl bg-[#0A1A3C]/80 border border-[#00D4FF]/20 hover:border-[#00D4FF]/50 transition-colors group"
            >
              <div
                className="flex items-center justify-center rounded-xl flex-shrink-0"
                style={{
                  width: 44,
                  height: 44,
                  background: "rgba(0,212,255,0.1)",
                  border: "1px solid rgba(0,212,255,0.3)",
                  color: "#00D4FF",
                }}
              >
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="w-5 h-5">
                  <rect x="3" y="5" width="18" height="14" rx="2" />
                  <path d="M3 7l9 6 9-6" />
                </svg>
              </div>
              <div>
                <p className="text-xs text-white/40 uppercase tracking-wider mb-0.5" style={{ fontFamily: "var(--font-display)" }}>Email</p>
                <p className="text-sm font-medium text-white group-hover:text-[#00D4FF] transition-colors break-all">{contactInfo.email}</p>
              </div>
            </a>

            <a
              href={`tel:${contactInfo.phone}`}
              className="flex items-center gap-4 p-5 rounded-2xl bg-[#0A1A3C]/80 border border-[#00D4FF]/20 hover:border-[#00D4FF]/50 transition-colors group"
            >
              <div
                className="flex items-center justify-center rounded-xl flex-shrink-0"
                style={{
                  width: 44,
                  height: 44,
                  background: "rgba(0,212,255,0.1)",
                  border: "1px solid rgba(0,212,255,0.3)",
                  color: "#00D4FF",
                }}
              >
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="w-5 h-5">
                  <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.127.96.362 1.903.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.907.338 1.85.573 2.81.7A2 2 0 0 1 22 16.92z" />
                </svg>
              </div>
              <div>
                <p className="text-xs text-white/40 uppercase tracking-wider mb-0.5" style={{ fontFamily: "var(--font-display)" }}>Phone</p>
                <p className="text-sm font-medium text-white group-hover:text-[#00D4FF] transition-colors">{contactInfo.phone}</p>
              </div>
            </a>
          </div>

          {/* Contact form */}
          <div className="bg-[#0A1A3C]/80 border border-[#00D4FF]/20 rounded-2xl p-8 backdrop-blur-sm">
            {status === "success" ? (
              <div className="text-center py-12">
                <div className="text-4xl mb-4">✓</div>
                <h3 className="text-xl font-semibold mb-2 text-white" style={{ fontFamily: "var(--font-display)" }}>
                  Message Sent!
                </h3>
                <p className="text-white/55 text-sm mb-6">We'll get back to you within 24 hours.</p>
                <button
                  onClick={() => setStatus("idle")}
                  className="text-xs font-semibold text-[#00D4FF] hover:underline"
                >
                  Send another message
                </button>
              </div>
            ) : (
              <form className="flex flex-col gap-5" onSubmit={handleSubmit}>
                <div>
                  <label className="block text-xs font-medium text-white/70 mb-2" style={{ fontFamily: "var(--font-display)" }}>Full Name</label>
                  <input
                    type="text"
                    name="name"
                    required
                    placeholder="John Doe"
                    value={form.name}
                    onChange={handleChange}
                    className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white placeholder-white/30 text-sm focus:outline-none focus:border-[#00D4FF] transition-colors"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-white/70 mb-2" style={{ fontFamily: "var(--font-display)" }}>Email Address</label>
                  <input
                    type="email"
                    name="email"
                    required
                    placeholder="john@example.com"
                    value={form.email}
                    onChange={handleChange}
                    className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white placeholder-white/30 text-sm focus:outline-none focus:border-[#00D4FF] transition-colors"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-white/70 mb-2" style={{ fontFamily: "var(--font-display)" }}>Message</label>
                  <textarea
                    name="message"
                    required
                    rows={4}
                    placeholder="Tell us about your project or inquiry..."
                    value={form.message}
                    onChange={handleChange}
                    className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white placeholder-white/30 text-sm focus:outline-none focus:border-[#00D4FF] transition-colors resize-none"
                  />
                </div>
                {status === "error" && (
                  <p className="text-xs text-red-400">
                    Something went wrong sending your message. Please try again or email us directly.
                  </p>
                )}
                <button
                  type="submit"
                  disabled={status === "sending"}
                  className="w-full py-3.5 rounded-xl text-sm font-semibold transition-all duration-200 hover:scale-[1.02] disabled:opacity-60 disabled:hover:scale-100"
                  style={{
                    background: "#00D4FF",
                    color: "#0A1A3C",
                    fontFamily: "var(--font-display)",
                    boxShadow: "0 0 20px rgba(0,212,255,0.3)",
                  }}
                >
                  {status === "sending" ? "Sending..." : "Send Message"}
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="py-12 border-t border-white/10" style={{ background: "#0A1A3C" }}>
      <div className="max-w-7xl mx-auto px-6 flex flex-col gap-8">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          <Logo size="sm" />
          <div className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-xs text-white/60">
            <a
              href={contactInfo.facebook}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 hover:text-[#00D4FF] transition-colors"
            >
              <svg viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4">
                <path d="M22 12.06C22 6.51 17.52 2 12 2S2 6.51 2 12.06c0 5.02 3.66 9.18 8.44 9.94v-7.03H7.9v-2.91h2.54V9.85c0-2.51 1.49-3.9 3.77-3.9 1.09 0 2.24.2 2.24.2v2.46h-1.26c-1.24 0-1.63.77-1.63 1.56v1.89h2.78l-.44 2.91h-2.34V22c4.78-.76 8.44-4.92 8.44-9.94z" />
              </svg>
              Facebook
            </a>
            <a
              href={contactInfo.twitter}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 hover:text-[#00D4FF] transition-colors"
            >
              <svg viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4">
                <path d="M18.9 2H22l-7.6 8.68L23.3 22h-7.1l-5.6-7.32L4.2 22H1.1l8.1-9.27L.8 2h7.3l5.1 6.73L18.9 2zm-1.25 18h1.75L7.4 4H5.5l12.15 16z" />
              </svg>
              X
            </a>
            <a
              href={contactInfo.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 hover:text-[#00D4FF] transition-colors"
            >
              <svg viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4">
                <path d="M20.45 20.45h-3.56v-5.57c0-1.33-.02-3.04-1.85-3.04-1.86 0-2.14 1.45-2.14 2.94v5.67H9.34V9h3.41v1.56h.05c.48-.9 1.64-1.85 3.38-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28zM5.34 7.43a2.06 2.06 0 1 1 0-4.13 2.06 2.06 0 0 1 0 4.13zM7.12 20.45H3.56V9h3.56v11.45z" />
              </svg>
              LinkedIn
            </a>
            <a href={`mailto:${contactInfo.email}`} className="flex items-center gap-2 hover:text-[#00D4FF] transition-colors">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="w-4 h-4">
                <rect x="3" y="5" width="18" height="14" rx="2" />
                <path d="M3 7l9 6 9-6" />
              </svg>
              {contactInfo.email}
            </a>
            <a href={`tel:${contactInfo.phone}`} className="flex items-center gap-2 hover:text-[#00D4FF] transition-colors">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="w-4 h-4">
                <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.127.96.362 1.903.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.907.338 1.85.573 2.81.7A2 2 0 0 1 22 16.92z" />
              </svg>
              {contactInfo.phone}
            </a>
          </div>
        </div>
        <div className="flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-white/50 pt-6 border-t border-white/10">
          <p>© {new Date().getFullYear()} HNexus Technology. All rights reserved.</p>
          <div className="flex gap-6">
            <a href="#privacy" className="hover:text-white transition-colors">Privacy Policy</a>
            <a href="#terms" className="hover:text-white transition-colors">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
}

// ─── Main Export ───────────────────────────────────────────────────────────────
export default function App() {
  return (
    <div className="min-h-screen text-white bg-[#0A1A3C] selection:bg-[#00D4FF] selection:text-[#0A1A3C]">
      <Navbar />
      <main>
        <Hero />
        <MissionStrip />
        <Services />
        <WhyUs />
        <CoreValues />
        <TargetClients />
        <Training />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}