"use client";
// Dinesh Sharad Kolhe — Developer Portfolio
// Built with React + Tailwind + Framer Motion (via CDN)
// All sections: Navbar, Hero, About, Projects, Education, Footer
import Image from "next/image";
import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence, useInView } from "framer-motion";

// ─── ICONS (Lucide-style inline SVGs) ───────────────────────────────────────
const GithubIcon = () => (
  <svg viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5">
    <path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" />
  </svg>
);
const LinkedinIcon = () => (
  <svg viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5">
    <path d="M16 8a6 6 0 016 6v7h-4v-7a2 2 0 00-2-2 2 2 0 00-2 2v7h-4v-7a6 6 0 016-6zM2 9h4v12H2z" />
    <circle cx="4" cy="4" r="2" />
  </svg>
);
const MailIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-5 h-5">
    <rect x="2" y="4" width="20" height="16" rx="2" /><path d="m22 7-8.97 5.7a1.94 1.94 0 01-2.06 0L2 7" />
  </svg>
);
const DownloadIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-4 h-4">
    <path d="M21 15v4a2 2 0 01-2 2H5a2 2 0 01-2-2v-4" /><polyline points="7 10 12 15 17 10" /><line x1="12" y1="15" x2="12" y2="3" />
  </svg>
);
const ExternalLinkIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-4 h-4">
    <path d="M18 13v6a2 2 0 01-2 2H5a2 2 0 01-2-2V8a2 2 0 012-2h6" /><polyline points="15 3 21 3 21 9" /><line x1="10" y1="14" x2="21" y2="3" />
  </svg>
);
const MenuIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-6 h-6">
    <line x1="3" y1="12" x2="21" y2="12" /><line x1="3" y1="6" x2="21" y2="6" /><line x1="3" y1="18" x2="21" y2="18" />
  </svg>
);
const XIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-6 h-6">
    <line x1="18" y1="6" x2="6" y2="18" /><line x1="6" y1="6" x2="18" y2="18" />
  </svg>
);
const SunIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-5 h-5">
    <circle cx="12" cy="12" r="5" /><line x1="12" y1="1" x2="12" y2="3" /><line x1="12" y1="21" x2="12" y2="23" />
    <line x1="4.22" y1="4.22" x2="5.64" y2="5.64" /><line x1="18.36" y1="18.36" x2="19.78" y2="19.78" />
    <line x1="1" y1="12" x2="3" y2="12" /><line x1="21" y1="12" x2="23" y2="12" />
    <line x1="4.22" y1="19.78" x2="5.64" y2="18.36" /><line x1="18.36" y1="5.64" x2="19.78" y2="4.22" />
  </svg>
);
const MoonIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-5 h-5">
    <path d="M21 12.79A9 9 0 1111.21 3 7 7 0 0021 12.79z" />
  </svg>
);
const ChevronDownIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-5 h-5">
    <polyline points="6 9 12 15 18 9" />
  </svg>
);

// ─── ANIMATED TYPING HOOK ────────────────────────────────────────────────────
function useTyping(words, speed = 80, pause = 1800) {
  const [display, setDisplay] = useState("");
  const [wordIdx, setWordIdx] = useState(0);
  const [charIdx, setCharIdx] = useState(0);
  const [deleting, setDeleting] = useState(false);
  useEffect(() => {
    const current = words[wordIdx];
    const delay = deleting ? speed / 2 : charIdx === current.length ? pause : speed;
    const t = setTimeout(() => {
      if (!deleting && charIdx < current.length) {
        setDisplay(current.slice(0, charIdx + 1));
        setCharIdx(c => c + 1);
      } else if (!deleting && charIdx === current.length) {
        setDeleting(true);
      } else if (deleting && charIdx > 0) {
        setDisplay(current.slice(0, charIdx - 1));
        setCharIdx(c => c - 1);
      } else {
        setDeleting(false);
        setWordIdx(i => (i + 1) % words.length);
      }
    }, delay);
    return () => clearTimeout(t);
  }, [charIdx, deleting, wordIdx, words, speed, pause]);
  return display;
}

// ─── SKILL BAR ───────────────────────────────────────────────────────────────
function SkillBar({ name, pct, color }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-50px" });
  return (
    <div ref={ref} className="mb-4">
      <div className="flex justify-between mb-1">
        <span className="text-sm font-medium text-slate-300">{name}</span>
        <span className="text-sm text-slate-400">{pct}%</span>
      </div>
      <div className="h-2 rounded-full bg-white/10">
        <motion.div
          className="h-2 rounded-full"
          style={{ background: color }}
          initial={{ width: 0 }}
          animate={{ width: inView ? `${pct}%` : 0 }}
          transition={{ duration: 1.2, ease: "easeOut", delay: 0.2 }}
        />
      </div>
    </div>
  );
}

// ─── SECTION HEADER ──────────────────────────────────────────────────────────
function SectionHeader({ label, title, subtitle }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });
  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 40 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.7 }}
      className="text-center mb-16"
    >
      <span className="text-xs font-semibold tracking-[0.3em] uppercase text-cyan-400 mb-3 block">{label}</span>
      <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">{title}</h2>
      {subtitle && <p className="text-slate-400 max-w-xl mx-auto">{subtitle}</p>}
      <div className="flex items-center justify-center gap-2 mt-5">
        <div className="h-px w-12 bg-gradient-to-r from-transparent to-cyan-500" />
        <div className="w-2 h-2 rounded-full bg-cyan-400" />
        <div className="h-px w-12 bg-gradient-to-l from-transparent to-cyan-500" />
      </div>
    </motion.div>
  );
}

// ─── PROJECT CARD ─────────────────────────────────────────────────────────────
function ProjectCard({ title, desc, tech, live, github, index }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });
  const [hovered, setHovered] = useState(false);
  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 60 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.7, delay: index * 0.15 }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      className="relative group rounded-2xl border border-white/10 bg-[#080f1e]/90 backdrop-blur-md overflow-hidden"
      style={{
        boxShadow: hovered ? "0 0 40px rgba(6,182,212,0.15), 0 0 80px rgba(6,182,212,0.05)" : "none",
        transform: hovered ? "translateY(-4px)" : "translateY(0)",
        transition: "all 0.3s ease"
      }}
    >
      {/* Gradient top bar */}
      <div className="h-1 w-full bg-gradient-to-r from-cyan-500 via-blue-500 to-purple-500" />

      {/* Banner placeholder */}
      <div className="h-48 bg-gradient-to-br from-slate-900 via-[#080f1e] to-slate-900 flex items-center justify-center relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-cyan-500/10 to-purple-500/10" />
        <span className="text-5xl font-black text-white/10 select-none">{title[0]}</span>
        <motion.div
          className="absolute inset-0 bg-gradient-to-r from-cyan-500/5 to-purple-500/5"
          animate={{ opacity: hovered ? 1 : 0 }}
          transition={{ duration: 0.3 }}
        />
      </div>

      <div className="p-6">
        <h3 className="text-xl font-bold text-white mb-2">{title}</h3>
        <div className="space-y-1 mb-4">
          {desc.map((d, i) => (
            <p key={i} className="text-sm text-slate-400 leading-relaxed">• {d}</p>
          ))}
        </div>
        <div className="flex flex-wrap gap-2 mb-5">
          {tech.map(t => (
            <span key={t} className="text-xs px-2 py-1 rounded-full bg-cyan-500/10 text-cyan-300 border border-cyan-500/20">{t}</span>
          ))}
        </div>
        <div className="flex gap-3">
          {github && (
            <a href={github} target="_blank" rel="noopener noreferrer"
              className="flex items-center gap-2 text-sm px-4 py-2 rounded-lg border border-white/10 text-slate-300 hover:border-white/30 hover:text-white transition-all">
              <GithubIcon /> GitHub
            </a>
          )}
          {live && (
            <a href={live} target="_blank" rel="noopener noreferrer"
              className="flex items-center gap-2 text-sm px-4 py-2 rounded-lg bg-gradient-to-r from-cyan-500 to-blue-500 text-white hover:opacity-90 transition-all">
              <ExternalLinkIcon /> Live Demo
            </a>
          )}
        </div>
      </div>
    </motion.div>
  );
}

// ─── TIMELINE ITEM ────────────────────────────────────────────────────────────
function TimelineItem({ year, title, subtitle, items, index }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-50px" });
  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, x: -40 }}
      animate={inView ? { opacity: 1, x: 0 } : {}}
      transition={{ duration: 0.6, delay: index * 0.1 }}
      className="flex gap-4 mb-8"
    >
      <div className="flex flex-col items-center">
        <div className="w-3 h-3 rounded-full bg-cyan-400 mt-1.5 flex-shrink-0 ring-4 ring-cyan-400/20" />
        <div className="w-px flex-1 bg-gradient-to-b from-cyan-400/40 to-transparent mt-2" />
      </div>
      <div className="pb-6 flex-1">
        <span className="text-xs text-cyan-400 font-semibold tracking-wider uppercase">{year}</span>
        <h3 className="text-lg font-bold text-white mt-1">{title}</h3>
        {subtitle && <p className="text-slate-400 text-sm mt-0.5">{subtitle}</p>}
        {items && (
          <ul className="mt-2 space-y-1">
            {items.map((it, i) => <li key={i} className="text-slate-400 text-sm">• {it}</li>)}
          </ul>
        )}
      </div>
    </motion.div>
  );
}

// ─── FLOATING PARTICLE BACKGROUND ────────────────────────────────────────────
function Particles() {
  const [particles, setParticles] = useState([]);

  useEffect(() => {
    const generated = Array.from({ length: 40 }, (_, i) => ({
      id: i,
      x: Math.random() * 100,
      y: Math.random() * 100,
      size: Math.random() * 3 + 1,
      duration: Math.random() * 10 + 10,
    }));

    setParticles(generated);
  }, []);

  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      {particles.map((p) => (
        <motion.div
          key={p.id}
          className="absolute rounded-full bg-cyan-400/20"
          style={{
            left: `${p.x}%`,
            top: `${p.y}%`,
            width: `${p.size}px`,
            height: `${p.size}px`,
          }}
          animate={{
            y: [0, -30, 0],
            opacity: [0.2, 0.8, 0.2],
          }}
          transition={{
            duration: p.duration,
            repeat: Infinity,
          }}
        />
      ))}
    </div>
  );
}

// ─── MAIN APP ─────────────────────────────────────────────────────────────────
export default function Portfolio() {
  const [isDark, setIsDark] = useState(true);
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("hero");
  const [scrolled, setScrolled] = useState(false);
  const typedText = useTyping(["Full Stack Developer", "AI Developer", "Open Source Contributor", "Software Engineer / Developer"]);

  // Nav scroll spy
  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 20);
      const sections = ["hero", "about", "projects", "education"];
      for (const id of [...sections].reverse()) {
        const el = document.getElementById(id);
        if (el && window.scrollY >= el.offsetTop - 120) { setActiveSection(id); break; }
      }
    };
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const scrollTo = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
    setMenuOpen(false);
  };

  const navLinks = ["Hero", "About", "Projects", "Education"];

  const skills = [
    { name: "JavaScript / TypeScript", pct: 88, color: "linear-gradient(90deg, #f7df1e, #f0a500)" },
    { name: "React.js", pct: 90, color: "linear-gradient(90deg, #61dafb, #0891b2)" },
    { name: "Node.js / Express", pct: 85, color: "linear-gradient(90deg, #68a063, #3d7a3d)" },
    { name: "MongoDB", pct: 82, color: "linear-gradient(90deg, #4db33d, #1f6b24)" },
    { name: "Python / AI/ML", pct: 75, color: "linear-gradient(90deg, #3776ab, #7b2fff)" },
    { name: "Java", pct: 78, color: "linear-gradient(90deg, #f89820, #c0392b)" },
  ];

  const techStack = [
    "React.js", "Node.js", "Express.js", "MongoDB", "MySQL", "Python",
    "Java", "JavaScript", "Tailwind CSS", "HTML/CSS", "Git", "GitHub",
    "Postman", "Clerk", "Cloudinary", "REST APIs",
  ];

  const projects = [
    {
      title: "WorkWala – Job Portal",
      desc: [
        "Built a MERN-based job portal with recruiter dashboards and authentication.",
        "Developed REST APIs for job listings and applications.",
        "Integrated Cloudinary for resume uploads and Clerk for auth.",
      ],
      tech: ["MongoDB", "Express", "React", "Node.js", "Clerk", "Cloudinary"],
      live: "https://job-portal-new-amber-six.vercel.app/",
      github: "https://github.com/dineshkolhe",
    },
    {
      title: "AI-Powered Resume Screening",
      desc: [
        "AI-powered resume screening system built for HR departments.",
        "Implemented resume parsing and skill extraction algorithms.",
        "Achieved ~85% screening accuracy with ML model integration.",
      ],
      tech: ["React", "Node.js", "AI/ML", "MongoDB", "REST API"],
      live: null,
      github: "https://github.com/dineshkolhe",
    },
  ];

  const achievements = [
    "Contributed to 4+ open-source organizations",
    "3+ Pull Requests merged in open-source repos",
    "Solved 105+ LeetCode problems",
    "Qualified Google The Big Code 2026 — Round 1",
  ];

  const certifications = [
    { name: "Gen AI Exchange Hackathon 2025", org: "Google" },
    { name: "JP Morgan Chase Software Engineering", org: "Forage Virtual Experience" },
    { name: "TechFusion Hackathon Runner-Up", org: "TechFusion" },
  ];

  const bg = isDark
    ? "bg-[#010509]"
    : "bg-slate-100";
  const textClass = isDark ? "text-white" : "text-slate-900";

  return (
    <div className={`min-h-screen ${bg} ${textClass} font-sans transition-colors duration-300`}
      style={{ fontFamily: "'Syne', 'Space Grotesk', sans-serif" }}>

      {/* Custom cursor */}
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Syne:wght@400;600;700;800&family=Inter:wght@300;400;500;600&display=swap');
        * { scroll-behavior: smooth; }
        ::-webkit-scrollbar { width: 4px; }
        ::-webkit-scrollbar-track { background: #010509; }
        ::-webkit-scrollbar-thumb { background: #06b6d4; border-radius: 2px; }
        body { font-family: 'Inter', sans-serif; }
        h1,h2,h3,h4,h5 { font-family: 'Syne', sans-serif; }
        .glass { background: rgba(15,25,50,0.75); backdrop-filter: blur(12px); border: 1px solid rgba(255,255,255,0.12); }
        .glass-dark { background: rgba(0,0,0,0.65); backdrop-filter: blur(20px); border: 1px solid rgba(255,255,255,0.1); }
        .glow-cyan { text-shadow: 0 0 30px rgba(6,182,212,0.6); }
        .btn-primary { background: linear-gradient(135deg, #06b6d4, #3b82f6); color: white; border-radius: 12px; padding: 12px 28px; font-weight: 600; transition: all 0.3s; }
        .btn-primary:hover { transform: translateY(-2px); box-shadow: 0 10px 30px rgba(6,182,212,0.3); }
        .btn-ghost { border: 1px solid rgba(6,182,212,0.4); color: #06b6d4; border-radius: 12px; padding: 12px 28px; font-weight: 600; transition: all 0.3s; }
        .btn-ghost:hover { background: rgba(6,182,212,0.1); transform: translateY(-2px); }
        .gradient-text { background: linear-gradient(135deg, #06b6d4, #3b82f6, #8b5cf6); -webkit-background-clip: text; -webkit-text-fill-color: transparent; background-clip: text; }
        .card-hover { transition: all 0.3s ease; }
        .card-hover:hover { transform: translateY(-6px); }
      `}</style>

      {/* ── NAVBAR ────────────────────────────────────────────────────── */}
      <motion.nav
        initial={{ y: -80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6 }}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${scrolled ? "glass-dark shadow-lg shadow-black/20" : "bg-transparent"
          }`}
      >
        <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
          {/* Logo */}
          <motion.button
            onClick={() => scrollTo("hero")}
            whileHover={{ scale: 1.05 }}
            className="text-xl font-black gradient-text tracking-tight"
          >
            &lt;DK /&gt;
          </motion.button>

          {/* Desktop Links */}
          <div className="hidden md:flex items-center gap-8">
            {navLinks.map(link => (
              <button
                key={link}
                onClick={() => scrollTo(link.toLowerCase())}
                className={`text-sm font-medium transition-colors relative ${activeSection === link.toLowerCase() ? "text-cyan-400" : "text-slate-400 hover:text-white"
                  }`}
              >
                {link}
                {activeSection === link.toLowerCase() && (
                  <motion.div layoutId="nav-indicator" className="absolute -bottom-1 left-0 right-0 h-0.5 bg-cyan-400 rounded-full" />
                )}
              </button>
            ))}
          </div>

          {/* Right controls */}
          <div className="flex items-center gap-3">
            <button
              onClick={() => setIsDark(d => !d)}
              className="p-2 rounded-lg text-slate-400 hover:text-white hover:bg-white/10 transition-all"
            >
              {isDark ? <SunIcon /> : <MoonIcon />}
            </button>
            <button
              className="md:hidden p-2 rounded-lg text-slate-400 hover:text-white hover:bg-white/10 transition-all"
              onClick={() => setMenuOpen(o => !o)}
            >
              {menuOpen ? <XIcon /> : <MenuIcon />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        <AnimatePresence>
          {menuOpen && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              className="md:hidden glass-dark border-t border-white/10 overflow-hidden"
            >
              <div className="px-6 py-4 flex flex-col gap-4">
                {navLinks.map(link => (
                  <button
                    key={link}
                    onClick={() => scrollTo(link.toLowerCase())}
                    className="text-left text-slate-300 hover:text-cyan-400 transition-colors py-1"
                  >
                    {link}
                  </button>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.nav>

      {/* ── HERO ──────────────────────────────────────────────────────── */}
      <section id="hero" className="relative min-h-screen flex items-center pt-16 overflow-hidden">
        {/* Background grid */}
        <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNDAiIGhlaWdodD0iNDAiIHZpZXdCb3g9IjAgMCA0MCA0MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxwYXRoIGQ9Ik0wIDBoNDB2NDBIMHoiLz48cGF0aCBkPSJNMC41IDBWNDBNNDAgMC41SDBNMTAgMFYxME0wIDEwSDEwTTEwIDEwdjEwTTAgMjBoMTBNMTAgMjB2MTBNMCA5MGgxME0xMCAzMHYxME0yMCAwaDE0TTIwIDBWMTBNMzAgMFYxME0yMCAxMEgzME0zMCAxMHYxME0yMCAyMGgxME0zMCAyMHYxME0yMCAzMGgxME0zMCAzMHYxME00MCAwaDE0TTQwIDBWMTBNNDAgMTBWMjBNNDAgMjBWMzBNNDAgMzBWNDAiIHN0cm9rZT0icmdiYSgxMDIsIDE2MywgMjI0LCAwLjA1KSIvPjwvZz48L3N2Zz4=')] opacity-30" />
        <Particles />

        {/* Glow orbs */}
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-cyan-500/5 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-purple-500/5 rounded-full blur-3xl pointer-events-none" />

        <div className="relative z-10 max-w-7xl mx-auto px-6 py-20 w-full">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* LEFT */}
            <div>
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, delay: 0.2 }}
              >
                <span className="inline-block text-xs font-semibold tracking-[0.3em] uppercase text-cyan-400 mb-4 px-3 py-1.5 rounded-full border border-cyan-400/30 bg-cyan-400/5">
                  Available for opportunities
                </span>
              </motion.div>

              <motion.h1
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, delay: 0.35 }}
                className="text-5xl md:text-6xl lg:text-7xl font-black leading-[1.05] mb-6"
              >
                <span className="text-white">Dinesh</span>
                <br />
                <span className="text-white">Sharad</span>
                <br />
                <span className="gradient-text glow-cyan">Kolhe</span>
              </motion.h1>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.5 }}
                className="flex items-center gap-2 text-xl md:text-2xl font-semibold mb-4"
              >
                <span className="text-slate-300">{typedText}</span>
                <span className="w-0.5 h-6 bg-cyan-400 animate-pulse" />
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.65 }}
                className="space-y-2 mb-8"
              >
                <p className="text-slate-400 text-base leading-relaxed">
                  🚀 Building scalable MERN and AI-powered applications.
                </p>
                <p className="text-slate-400 text-base leading-relaxed">
                  💡 Passionate about solving real-world problems with modern technology.
                </p>
              </motion.div>

              {/* Social + Buttons */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.8 }}
                className="flex flex-wrap items-center gap-4"
              >
                <a href="https://github.com/dineshkolhe1" target="_blank" rel="noopener noreferrer"
                  className="p-2.5 rounded-xl glass text-slate-300 hover:text-cyan-400 transition-all hover:scale-110">
                  <GithubIcon />
                </a>
                <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer"
                  className="p-2.5 rounded-xl glass text-slate-300 hover:text-cyan-400 transition-all hover:scale-110">
                  <LinkedinIcon />
                </a>
                <a
                  href="https://mail.google.com/mail/?view=cm&fs=1&to=dineshkolhe667@email.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-2.5 rounded-xl glass text-slate-300 hover:text-cyan-400 transition-all hover:scale-110"
                >
                  <MailIcon />
                </a>
                <a
                  href="/Dinesh_Kolhe_Resume.pdf"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-6 py-3 rounded-xl bg-cyan-500 text-black font-semibold hover:scale-105 transition-all"
                >
                  Resume
                </a>
                <button onClick={() => scrollTo("about")} className="btn-ghost text-sm">
                  Contact Me
                </button>
              </motion.div>
            </div>

            {/* RIGHT — Profile Image */}
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, delay: 0.5 }}
              className="flex justify-center"
            >
              <div className="relative">
                {/* Outer glow rings */}
                <motion.div
                  animate={{ rotate: 360 }}
                  transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                  className="absolute -inset-4 rounded-2xl"
                  style={{
                    background: "conic-gradient(from 0deg, #06b6d4, #3b82f6, #8b5cf6, #06b6d4)",
                    padding: "2px",
                    borderRadius: "20px",
                  }}
                >
                  <div className="w-full h-full bg-[#010509] rounded-[18px]" />
                </motion.div>

                {/* Image card */}
                <motion.div
                  animate={{ y: [0, -10, 0] }}
                  transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                  className="relative w-64 h-64 md:w-80 md:h-80 rounded-2xl overflow-hidden glass border border-cyan-500/20"
                  style={{ boxShadow: "0 0 60px rgba(6,182,212,0.15), 0 0 120px rgba(59,130,246,0.08)" }}
                >
                  {/* Profile image placeholder */}
                  <div className="w-full h-full bg-gradient-to-br from-slate-900 via-[#0a1628] to-slate-900 flex flex-col items-center justify-center gap-3">
                    <div className="w-72 h-72 rounded-3xl border border-cyan-400/30 bg-gradient-to-br from-cyan-500/10 to-purple-500/10 flex items-center justify-center overflow-hidden">
                      <Image
                        src="/profile.png"
                        alt="Dinesh Kolhe"
                        width={280}
                        height={280}
                        className="object-cover rounded-3xl"
                        priority
                      />
                    </div>
                  </div>
                  {/* Shimmer overlay */}
                  <div className="absolute inset-0 bg-gradient-to-br from-cyan-500/5 to-transparent" />
                </motion.div>

                {/* Floating tags */}
                <motion.div
                  animate={{ y: [0, -5, 0] }}
                  transition={{ duration: 3, repeat: Infinity, delay: 1 }}
                  className="absolute -right-8 top-8 glass px-3 py-2 rounded-xl text-xs font-medium text-cyan-300"
                >
                  ⭐ CGPA 9.15
                </motion.div>
                <motion.div
                  animate={{ y: [0, 5, 0] }}
                  transition={{ duration: 3.5, repeat: Infinity, delay: 0.5 }}
                  className="absolute -left-8 bottom-8 glass px-3 py-2 rounded-xl text-xs font-medium text-purple-300"
                >
                  🔥 150+ LeetCode
                </motion.div>
              </div>
            </motion.div>
          </div>

          {/* Scroll indicator */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.5 }}
            className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 cursor-pointer"
            onClick={() => scrollTo("about")}
          >
            <span className="text-xs text-slate-500 tracking-widest uppercase">Scroll</span>
            <motion.div animate={{ y: [0, 8, 0] }} transition={{ duration: 1.5, repeat: Infinity }}>
              <ChevronDownIcon />
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* ── ABOUT ─────────────────────────────────────────────────────── */}
      <section id="about" className="py-24 relative">
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-slate-900/20 to-transparent pointer-events-none" />
        <div className="max-w-7xl mx-auto px-6">
          <SectionHeader label="Get to know me" title="About Me" subtitle="A passionate full-stack developer building scalable solutions" />

          <div className="grid lg:grid-cols-2 gap-12">
            {/* Left: Bio + Skills */}
            <motion.div
              initial={{ opacity: 0, x: -40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7 }}
            >
              <div className="glass rounded-2xl p-8 mb-6">
                <h3 className="text-xl font-bold text-white mb-4">Professional Summary</h3>
                <p className="text-slate-400 leading-relaxed mb-3">
                  I'm a Computer Engineering student (Graduating 2026, CGPA 9.15) with deep expertise in the MERN stack and a growing focus on AI-powered applications.
                </p>
                <p className="text-slate-400 leading-relaxed">
                  I love building scalable, production-ready web applications and have contributed to 4+ open-source organizations. My goal is to solve real-world problems through elegant, performant software.
                </p>
              </div>

              <div className="glass rounded-2xl p-8">
                <h3 className="text-xl font-bold text-white mb-6">Technical Proficiency</h3>
                {skills.map(s => <SkillBar key={s.name} {...s} />)}
              </div>
            </motion.div>

            {/* Right: Tech Stack + Details */}
            <motion.div
              initial={{ opacity: 0, x: 40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7 }}
            >
              <div className="glass rounded-2xl p-8 mb-6">
                <h3 className="text-xl font-bold text-white mb-5">Tech Stack</h3>
                <div className="flex flex-wrap gap-2">
                  {techStack.map((t, i) => (
                    <motion.span
                      key={t}
                      initial={{ opacity: 0, scale: 0.8 }}
                      whileInView={{ opacity: 1, scale: 1 }}
                      viewport={{ once: true }}
                      transition={{ delay: i * 0.04 }}
                      whileHover={{ scale: 1.1 }}
                      className="px-3 py-1.5 text-sm rounded-lg border border-white/10 bg-black/30 text-slate-300 hover:border-cyan-400/40 hover:text-cyan-300 cursor-default transition-all"
                    >
                      {t}
                    </motion.span>
                  ))}
                </div>
              </div>

              <div className="glass rounded-2xl p-8">
                <h3 className="text-xl font-bold text-white mb-5">Education</h3>
                <div className="space-y-4">
                  {[
                    { label: "B.E. Computer Engineering", sub: "CGPA: 9.15 | Expected: 2026", icon: "🎓" },
                    { label: "12th Grade", sub: "75% — Science Stream", icon: "📚" },
                    { label: "10th Grade", sub: "80% — SSC Board", icon: "🏫" },
                  ].map((e, i) => (
                    <div key={i} className="flex items-center gap-4 p-3 rounded-xl bg-black/30 border border-white/[0.08]">
                      <span className="text-2xl">{e.icon}</span>
                      <div>
                        <p className="font-semibold text-white text-sm">{e.label}</p>
                        <p className="text-slate-400 text-xs">{e.sub}</p>
                      </div>
                    </div>
                  ))}
                </div>

                <h3 className="text-xl font-bold text-white mt-6 mb-4">Soft Skills</h3>
                <div className="flex flex-wrap gap-2">
                  {["API Design", "Debugging", "Team Collaboration", "Backend Workflow"].map(s => (
                    <span key={s} className="px-3 py-1 text-xs rounded-full bg-purple-500/10 text-purple-300 border border-purple-500/20">{s}</span>
                  ))}
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ── PROJECTS ──────────────────────────────────────────────────── */}
      <section id="projects" className="py-24 relative">
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-slate-900/30 to-transparent pointer-events-none" />
        <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-cyan-500/20 to-transparent" />
        <div className="max-w-7xl mx-auto px-6">
          <SectionHeader label="My Work" title="Featured Projects" subtitle="Production-ready applications I've built" />
          <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            {projects.map((p, i) => <ProjectCard key={i} index={i} {...p} />)}
          </div>
        </div>
      </section>

      {/* ── EDUCATION / ACHIEVEMENTS / CERTIFICATIONS ─────────────────── */}
      <section id="education" className="py-24 relative">
        <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-purple-500/20 to-transparent" />
        <div className="max-w-7xl mx-auto px-6">
          <SectionHeader label="Journey" title="Education & Achievements" subtitle="My academic journey, wins, and certifications" />

          <div className="grid lg:grid-cols-3 gap-8">
            {/* Education Timeline */}
            <motion.div
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="glass rounded-2xl p-8"
            >
              <h3 className="text-lg font-bold text-white mb-6 flex items-center gap-2">
                <span className="text-cyan-400">🎓</span> Education
              </h3>
              <TimelineItem index={0} year="2022 – 2026" title="B.E. Computer Engineering" subtitle="CGPA: 9.15 | Expected Graduation: 2026" items={[]} />
              <TimelineItem index={1} year="2022" title="12th Standard" subtitle="75% — Science Stream" items={[]} />
              <TimelineItem index={2} year="2020" title="10th Standard" subtitle="80% — SSC Board" items={[]} />
            </motion.div>

            {/* Achievements */}
            <motion.div
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.15 }}
              className="glass rounded-2xl p-8"
            >
              <h3 className="text-lg font-bold text-white mb-6 flex items-center gap-2">
                <span className="text-yellow-400">🏆</span> Achievements
              </h3>
              <div className="space-y-3">
                {achievements.map((a, i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.1 }}
                    className="flex items-start gap-3 p-3 rounded-xl bg-black/30 border border-white/[0.08]"
                  >
                    <span className="text-cyan-400 mt-0.5 flex-shrink-0">✦</span>
                    <p className="text-slate-300 text-sm leading-relaxed">{a}</p>
                  </motion.div>
                ))}
              </div>
            </motion.div>

            {/* Certifications */}
            <motion.div
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="glass rounded-2xl p-8"
            >
              <h3 className="text-lg font-bold text-white mb-6 flex items-center gap-2">
                <span className="text-green-400">📜</span> Certifications
              </h3>
              <div className="space-y-4">
                {certifications.map((c, i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, scale: 0.9 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.1 }}
                    className="p-4 rounded-xl border border-gradient"
                    style={{
                      background: "linear-gradient(135deg, rgba(6,182,212,0.05), rgba(139,92,246,0.05))",
                      border: "1px solid rgba(6,182,212,0.15)"
                    }}
                  >
                    <p className="font-semibold text-white text-sm">{c.name}</p>
                    <p className="text-slate-400 text-xs mt-1">{c.org}</p>
                  </motion.div>
                ))}
              </div>

              {/* Contact form teaser */}
              <div className="mt-8 p-4 rounded-xl bg-gradient-to-br from-cyan-500/10 to-purple-500/10 border border-cyan-500/20">
                <p className="text-white font-semibold text-sm mb-2">Let's Connect!</p>
                <p className="text-slate-400 text-xs mb-3">Open to full-time roles and freelance projects.</p>
                <a href="https://mail.google.com/mail/?view=cm&fs=1&to=dineshkolhe667@email.com"
                  className="btn-primary text-xs w-full flex items-center justify-center gap-2 py-2.5">
                  <MailIcon /> Send Email
                </a>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ── FOOTER ────────────────────────────────────────────────────── */}
      <footer className="border-t border-white/10 py-10">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="text-center md:text-left">
              <p className="text-2xl font-black gradient-text">&lt;DK /&gt;</p>
              <p className="text-slate-500 text-sm mt-1">Built with Next.js & Tailwind CSS</p>
            </div>

            <div className="flex items-center gap-4">
              {[
                { icon: <GithubIcon />, href: "https://github.com/dineshkolhe" },
                { icon: <LinkedinIcon />, href: "https://linkedin.com" },
                { icon: <MailIcon />, href: "mailto:dineshkolhe@email.com" },
              ].map((s, i) => (
                <a key={i} href={s.href} target="_blank" rel="noopener noreferrer"
                  className="p-2.5 rounded-xl glass text-slate-400 hover:text-cyan-400 hover:scale-110 transition-all">
                  {s.icon}
                </a>
              ))}
            </div>

            <p className="text-slate-500 text-sm text-center md:text-right">
              © 2025 Dinesh Sharad Kolhe<br />
              <span className="text-slate-600">All rights reserved.</span>
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
