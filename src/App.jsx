import React, { useState, useEffect } from 'react';
import {
  Code2,
  Sparkles,
  Layers,
  Cpu,
  ExternalLink,
  ArrowUpRight,
  CheckCircle2,
  X,
  Terminal,
  Zap,
  ShieldCheck,
  Flame,
  ChevronUp,
  Send,
  Menu,
  Sliders,
  Database,
} from 'lucide-react';
import { FaGithub, FaLinkedin, FaYoutube } from 'react-icons/fa';

// --- MOCK DATA ---

const SKILLS_DATA = [
  {
    id: 1,
    name: 'React 19 & Next.js',
    category: 'Frontend',
    level: 98,
    tagline: 'Component architecture built for zero-latency experiences.',
    icon: Code2,
  },
  {
    id: 2,
    name: 'JavaScript (ES6+)',
    category: 'Frontend',
    level: 96,
    tagline: 'Asynchronous mastery, clean closures, and bulletproof logic.',
    icon: Terminal,
  },
  {
    id: 3,
    name: 'Tailwind CSS & Motion',
    category: 'UI/UX & Styling',
    level: 99,
    tagline: 'Pixel-obsessed dark aesthetics & razor-sharp responsive systems.',
    icon: Sparkles,
  },
  {
    id: 4,
    name: 'Design Systems & UI/UX',
    category: 'UI/UX & Styling',
    level: 94,
    tagline: 'High-contrast typography, glassmorphism, and conversion-led flows.',
    icon: Layers,
  },
  {
    id: 5,
    name: 'Supabase & PostgreSQL',
    category: 'Tools & Backend',
    level: 90,
    tagline: 'Real-time auth, edge functions, and scalable relational schemas.',
    icon: Database,
  },
  {
    id: 6,
    name: 'Vite & Git Workflows',
    category: 'Tools & Backend',
    level: 95,
    tagline: 'Sub-second builds, CI/CD pipelines, and surgical version control.',
    icon: Cpu,
  },
];

const PROJECTS_DATA = [
  {
    id: 'aurum-noir',
    title: 'AURUM NOIR // HOROLOGY',
    category: 'E-Commerce',
    year: '2026',
    subtitle: 'Bespoke Luxury Timepiece Flagship Storefront',
    summary:
      'An ultra-dark, editorial e-commerce flagship crafted for a Swiss independent watchmaker. Engineered with instant filtering, 3D-inspired micro-interactions, and a frictionless private-client checkout.',
    metrics: '+184% Conversion Lift • 99 Lighthouse Score',
    stack: ['React', 'Tailwind CSS', 'Supabase', 'Stripe API'],
    features: [
      'Real-time inventory & limited-edition serial reservation system',
      'Custom metallic gold shader-inspired CSS hover reveals',
      'Sub-100ms instant filter transitions without page reloads',
      'Encrypted private client concierge inquiry flow',
    ],
    accentGradient: 'from-amber-500/20 via-yellow-600/10 to-transparent',
    liveUrl: '#aurum-preview',
    repoUrl: '#github-aurum',
  },
  {
    id: 'obsidian-roast',
    title: 'KINETIC BREW // LABS',
    category: 'UI/UX',
    year: '2026',
    subtitle: 'Avant-Garde Specialty Coffee & Roastery Experience',
    summary:
      'A high-attitude digital flagship for an artisanal micro-roaster. Features an interactive flavor-profile matrix, subscription configurator, and bold editorial storytelling.',
    metrics: '3.4x Avg. Session Time • Award Nominee',
    stack: ['React', 'JavaScript ES6+', 'Tailwind CSS', 'Vite'],
    features: [
      'Interactive roast-intensity & tasting-note radar selector',
      'Dynamic recurring bean subscription builder with live pricing',
      'Editorial brutalist-luxury typography & smooth scroll choreography',
      'Mobile-first gesture-friendly menu drawer',
    ],
    accentGradient: 'from-yellow-500/20 via-amber-700/10 to-transparent',
    liveUrl: '#kinetic-preview',
    repoUrl: '#github-kinetic',
  },
  {
    id: 'nexus-command',
    title: 'VORTEX OS // COMMAND',
    category: 'Web Apps',
    year: '2025',
    subtitle: 'Full-Stack FinTech & Operations Super-App Dashboard',
    summary:
      'A mission-critical command center built for high-frequency digital teams. Combines real-time telemetry, role-based access control, and keyboard-first navigation.',
    metrics: '50k+ Daily Events • <45ms Query Latency',
    stack: ['React', 'Supabase', 'Tailwind CSS', 'Recharts'],
    features: [
      'Live WebSocket data streams with optimistic UI updates',
      'Command-palette (Cmd+K) workflow for power users',
      'Modular glassmorphic widget architecture with persistent layouts',
      'Granular row-level security powered by Supabase Auth',
    ],
    accentGradient: 'from-amber-400/20 via-stone-800/30 to-transparent',
    liveUrl: '#vortex-preview',
    repoUrl: '#github-vortex',
  },
  {
    id: 'monolith-studio',
    title: 'MONOLITH // ARCHITECTS',
    category: 'UI/UX',
    year: '2025',
    subtitle: 'Interactive Spatial Design & Brutalist Studio Portfolio',
    summary:
      'A gallery-grade digital monograph showcasing concrete and gold architectural landmarks. Designed with asymmetric grids, custom cursor states, and zero visual clutter.',
    metrics: '0.4s First Contentful Paint • 100% Accessibility',
    stack: ['React', 'Vite', 'Tailwind CSS', 'Git'],
    features: [
      'Asymmetric Swiss-grid layout with fluid viewport scaling',
      'Interactive blueprint & material specification inspector',
      'Zero-CLS (Cumulative Layout Shift) image & frame architecture',
      'Custom keyboard & swipe gallery navigation',
    ],
    accentGradient: 'from-yellow-600/20 via-neutral-900/40 to-transparent',
    liveUrl: '#monolith-preview',
    repoUrl: '#github-monolith',
  },
];

const MANIFESTO_PILLARS = [
  {
    number: '01',
    title: 'ZERO TEMPLATE MEDIOCRITY',
    description:
      'Cookie-cutter websites are invisible. Every line of JSX and every pixel is architected from scratch to command authority and make competitors look outdated.',
    icon: Flame,
  },
  {
    number: '02',
    title: 'SURGICAL CODE ARCHITECTURE',
    description:
      'Pretty interfaces mean nothing if the codebase rots. I write modular, scalable, strictly structured React built for speed, maintainability, and effortless scale.',
    icon: ShieldCheck,
  },
  {
    number: '03',
    title: 'RELENTLESS EXECUTION SPEED',
    description:
      'No bloated agency timelines or endless status meetings. Rapid prototyping, transparent milestones, and production-ready shipping at startup velocity.',
    icon: Zap,
  },
  {
    number: '04',
    title: 'OBSESSED WITH MICRO-DETAILS',
    description:
      'From 1px metallic borders to cubic-bezier hover physics and crisp typographic hierarchy—the difference between good and unforgettable lives in the details.',
    icon: Sliders,
  },
];

const PROJECT_TYPES = [
  'Full-Stack Web App',
  'Luxury Brand / Portfolio',
  'High-Converting E-Commerce',
  'UI/UX Overhaul',
];

const BUDGET_RANGES = ['$1k – $3k', '$3k – $7k', '$7k – $15k', '$15k+'];

export default function App() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [availabilityStatus, setAvailabilityStatus] = useState(
    'AVAILABLE FOR Q1/Q2 SELECT PROJECTS'
  );

  const [activeSkillCategory, setActiveSkillCategory] = useState('All');
  const [activeProjectCategory, setActiveProjectCategory] = useState('All');
  const [selectedProject, setSelectedProject] = useState(null);

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    projectType: 'Full-Stack Web App',
    budget: '$3k – $7k',
    message: '',
  });
  const [formErrors, setFormErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitSuccess, setSubmitSuccess] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 24);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape' && selectedProject) {
        setSelectedProject(null);
      }
    };
    if (selectedProject) {
      document.body.style.overflow = 'hidden';
      window.addEventListener('keydown', handleKeyDown);
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [selectedProject]);

  const scrollToSection = (id) => {
    setMobileMenuOpen(false);
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const filteredSkills =
    activeSkillCategory === 'All'
      ? SKILLS_DATA
      : SKILLS_DATA.filter((s) => s.category === activeSkillCategory);

  const filteredProjects =
    activeProjectCategory === 'All'
      ? PROJECTS_DATA
      : PROJECTS_DATA.filter((p) => p.category === activeProjectCategory);

  const cycleStatus = () => {
    setAvailabilityStatus((prev) =>
      prev === 'AVAILABLE FOR Q1/Q2 SELECT PROJECTS'
        ? '2 PRIORITY SLOTS REMAINING — BOOK NOW'
        : 'AVAILABLE FOR Q1/Q2 SELECT PROJECTS'
    );
  };

  const validateForm = () => {
    const errors = {};
    if (!formData.name.trim() || formData.name.trim().length < 2) {
      errors.name = 'Enter your name or brand alias.';
    }
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!formData.email.trim() || !emailRegex.test(formData.email)) {
      errors.email = 'Enter a valid email address so I can reply.';
    }
    if (!formData.message.trim() || formData.message.trim().length < 15) {
      errors.message =
        'Give me at least a brief 15-character rundown of your vision.';
    }
    return errors;
  };

  const handleFormSubmit = (e) => {
    e.preventDefault();
    const errors = validateForm();
    setFormErrors(errors);

    if (Object.keys(errors).length === 0) {
      setIsSubmitting(true);
      setTimeout(() => {
        setIsSubmitting(false);
        setSubmitSuccess(true);
        setFormData({
          name: '',
          email: '',
          projectType: 'Full-Stack Web App',
          budget: '$3k – $7k',
          message: '',
        });
        setTimeout(() => setSubmitSuccess(false), 6000);
      }, 650);
    }
  };

  return (
    <div className="min-h-screen bg-[#070709] text-white selection:bg-[#D4AF37] selection:text-black font-sans antialiased overflow-x-hidden">
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Cinzel:wght@600;700;800&family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap');
        
        .font-display {
          font-family: 'Cinzel', Georgia, serif;
        }
        .font-sans {
          font-family: 'Plus Jakarta Sans', -apple-system, BlinkMacSystemFont, sans-serif;
        }
        .gold-text-gradient {
          background: linear-gradient(135deg, #FFF3B0 0%, #F5C518 45%, #B8860B 100%);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
        }
        .gold-border-glow {
          box-shadow: 0 0 25px -5px rgba(212, 175, 55, 0.18);
        }
        .grid-bg {
          background-size: 48px 48px;
          background-image: 
            linear-gradient(to right, rgba(212, 175, 55, 0.04) 1px, transparent 1px),
            linear-gradient(to bottom, rgba(212, 175, 55, 0.04) 1px, transparent 1px);
        }
      `}</style>

      {/* Ambient Top Radial Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
      >
        <div className="absolute -top-40 left-1/2 -translate-x-1/2 h-[520px] w-[920px] rounded-full bg-[#D4AF37]/[0.07] blur-[140px]" />
        <div className="absolute bottom-0 right-0 h-[400px] w-[400px] rounded-full bg-[#F5C518]/[0.04] blur-[130px]" />
      </div>

      {/* 1. STICKY GLASSMORPHIC NAVBAR */}
      <header
        className={`fixed top-0 inset-x-0 z-40 transition-all duration-300 ${
          scrolled
            ? 'bg-[#070709]/85 backdrop-blur-xl border-b border-[#D4AF37]/20 py-3.5 shadow-2xl shadow-black/80'
            : 'bg-transparent py-6'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
          <button
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            className="group flex items-center gap-3 text-left focus:outline-none"
          >
            <div className="relative flex h-10 w-10 items-center justify-center rounded-lg border border-[#D4AF37]/50 bg-[#0D0D11] transition-transform duration-300 group-hover:scale-105 group-hover:border-[#F5C518]">
              <div className="h-4 w-4 rotate-45 border-2 border-[#F5C518] bg-[#D4AF37]/20 transition-transform duration-500 group-hover:rotate-90" />
            </div>
            <div>
              <span className="block font-display text-lg font-bold tracking-[0.18em] text-white">
                AURELIUS<span className="text-[#F5C518]">.</span>
              </span>
              <span className="block text-[10px] font-semibold tracking-[0.28em] text-zinc-400 uppercase">
                Digital Atelier
              </span>
            </div>
          </button>

          <nav className="hidden md:flex items-center gap-8">
            {[
              { label: 'About', id: 'manifesto' },
              { label: 'Arsenal', id: 'arsenal' },
              { label: 'Projects', id: 'projects' },
              { label: 'Contact', id: 'contact' },
            ].map((item) => (
              <button
                key={item.id}
                onClick={() => scrollToSection(item.id)}
                className="relative text-xs font-bold uppercase tracking-[0.2em] text-zinc-300 hover:text-[#F5C518] transition-colors py-1 after:content-[''] after:absolute after:bottom-0 after:left-0 after:h-[1.5px] after:w-0 after:bg-[#F5C518] hover:after:w-full after:transition-all after:duration-300"
              >
                {item.label}
              </button>
            ))}
          </nav>

          <div className="hidden md:flex items-center gap-4">
            <button
              onClick={() => scrollToSection('contact')}
              className="group relative inline-flex items-center gap-2 rounded-lg bg-gradient-to-r from-[#D4AF37] to-[#F5C518] px-5 py-2.5 text-xs font-extrabold uppercase tracking-[0.16em] text-black shadow-lg shadow-[#D4AF37]/20 transition-all duration-300 hover:brightness-110 hover:-translate-y-0.5 active:translate-y-0"
            >
              <span>Hire / Collab</span>
              <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </button>
          </div>

          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label="Toggle Menu"
            className="md:hidden p-2.5 rounded-lg border border-[#D4AF37]/30 bg-white/[0.03] text-[#F5C518] hover:bg-[#D4AF37]/10"
          >
            {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>

        {mobileMenuOpen && (
          <div className="md:hidden border-b border-[#D4AF37]/20 bg-[#09090C]/95 backdrop-blur-2xl px-6 py-6 space-y-4">
            {[
              { label: 'About // Manifesto', id: 'manifesto' },
              { label: 'Tech Arsenal', id: 'arsenal' },
              { label: 'Selected Projects', id: 'projects' },
              { label: 'Start Inquiry', id: 'contact' },
            ].map((item) => (
              <button
                key={item.id}
                onClick={() => scrollToSection(item.id)}
                className="block w-full text-left py-2.5 text-sm font-bold uppercase tracking-[0.2em] text-zinc-200 hover:text-[#F5C518] border-b border-white/5"
              >
                {item.label}
              </button>
            ))}
            <button
              onClick={() => scrollToSection('contact')}
              className="w-full mt-2 flex items-center justify-center gap-2 rounded-lg bg-gradient-to-r from-[#D4AF37] to-[#F5C518] py-3.5 text-xs font-extrabold uppercase tracking-[0.18em] text-black"
            >
              <span>Hire / Collab</span>
              <ArrowUpRight className="h-4 w-4" />
            </button>
          </div>
        )}
      </header>

      <main className="relative z-10">
        {/* 2. HERO SECTION */}
        <section className="relative min-h-screen flex items-center pt-28 pb-20 grid-bg border-b border-white/[0.06]">
          <div className="hidden lg:block absolute top-32 right-12 w-24 h-24 border-t-2 border-r-2 border-[#D4AF37]/30 pointer-events-none" />
          <div className="hidden lg:block absolute bottom-16 left-12 w-24 h-24 border-b-2 border-l-2 border-[#D4AF37]/30 pointer-events-none" />

          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
            <div className="max-w-4xl">
              <button
                onClick={cycleStatus}
                title="Click to toggle live studio status"
                className="group inline-flex items-center gap-3 rounded-full border border-[#D4AF37]/40 bg-[#111115]/90 backdrop-blur-md px-4 py-2 mb-8 transition-all hover:border-[#F5C518] hover:bg-[#D4AF37]/10"
              >
                <span className="relative flex h-2.5 w-2.5">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#F5C518] opacity-75" />
                  <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-[#F5C518]" />
                </span>
                <span className="text-[11px] font-bold tracking-[0.2em] text-[#F5C518] uppercase">
                  {availabilityStatus}
                </span>
                <span className="text-[10px] text-zinc-500 group-hover:text-zinc-300 transition-colors">
                  [LIVE]
                </span>
              </button>

              <h1 className="font-display text-4xl sm:text-6xl lg:text-7xl font-extrabold tracking-tight leading-[1.06] text-white">
                CODE WITH{' '}
                <span className="gold-text-gradient">ATTITUDE.</span>
                <br />
                BUILD WITH{' '}
                <span className="relative inline-block">
                  PRECISION.
                  <span className="absolute -bottom-2 left-0 h-1 w-full bg-gradient-to-r from-[#D4AF37] via-[#F5C518] to-transparent" />
                </span>
              </h1>

              <p className="mt-8 text-base sm:text-xl text-zinc-300/90 max-w-2xl leading-relaxed font-normal">
                I engineer high-voltage React web applications, flagship digital storefronts, and unapologetically bold interfaces for founders and brands that refuse to blend in.
              </p>

              <div className="mt-10 flex flex-col sm:flex-row items-stretch sm:items-center gap-4">
                <button
                  onClick={() => scrollToSection('projects')}
                  className="group inline-flex items-center justify-center gap-3 rounded-xl bg-gradient-to-r from-[#D4AF37] via-[#F5C518] to-[#D4AF37] bg-[length:200%_auto] hover:bg-right px-8 py-4 text-xs sm:text-sm font-extrabold uppercase tracking-[0.18em] text-black shadow-xl shadow-[#D4AF37]/20 transition-all duration-500 hover:-translate-y-0.5"
                >
                  <span>Explore Work</span>
                  <ArrowUpRight className="h-5 w-5 transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1" />
                </button>

                <button
                  onClick={() => scrollToSection('contact')}
                  className="inline-flex items-center justify-center gap-3 rounded-xl border border-[#D4AF37]/40 bg-white/[0.03] backdrop-blur-md px-8 py-4 text-xs sm:text-sm font-bold uppercase tracking-[0.18em] text-white transition-all duration-300 hover:border-[#F5C518] hover:bg-[#D4AF37]/10 hover:text-[#F5C518]"
                >
                  <span>Let's Talk</span>
                </button>
              </div>

              <div className="mt-16 pt-8 border-t border-white/10 grid grid-cols-2 sm:grid-cols-3 gap-6 max-w-2xl">
                <div>
                  <p className="font-display text-2xl sm:text-3xl font-bold text-[#F5C518]">
                    40+
                  </p>
                  <p className="text-xs uppercase tracking-[0.18em] text-zinc-400 mt-1">
                    Shipped Products
                  </p>
                </div>
                <div>
                  <p className="font-display text-2xl sm:text-3xl font-bold text-white">
                    99.4%
                  </p>
                  <p className="text-xs uppercase tracking-[0.18em] text-zinc-400 mt-1">
                    Performance Score
                  </p>
                </div>
                <div className="col-span-2 sm:col-span-1">
                  <p className="font-display text-2xl sm:text-3xl font-bold text-[#F5C518]">
                    ZERO
                  </p>
                  <p className="text-xs uppercase tracking-[0.18em] text-zinc-400 mt-1">
                    Boring Templates
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 3. INTERACTIVE TECH ARSENAL */}
        <section id="arsenal" className="py-24 sm:py-32 border-b border-white/[0.06]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-14">
              <div>
                <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.25em] text-[#F5C518] mb-3">
                  <span className="h-[1px] w-8 bg-[#F5C518]" />
                  <span>01 // Weapons of Choice</span>
                </div>
                <h2 className="font-display text-3xl sm:text-5xl font-bold tracking-tight text-white">
                  THE TECH <span className="gold-text-gradient">ARSENAL</span>
                </h2>
              </div>

              <div className="flex flex-wrap gap-2">
                {['All', 'Frontend', 'UI/UX & Styling', 'Tools & Backend'].map(
                  (cat) => {
                    const active = activeSkillCategory === cat;
                    return (
                      <button
                        key={cat}
                        onClick={() => setActiveSkillCategory(cat)}
                        className={`px-4 py-2.5 rounded-lg text-xs font-bold uppercase tracking-[0.15em] transition-all duration-300 ${
                          active
                            ? 'bg-gradient-to-r from-[#D4AF37] to-[#F5C518] text-black shadow-lg shadow-[#D4AF37]/20'
                            : 'border border-white/10 bg-white/[0.02] text-zinc-400 hover:border-[#D4AF37]/40 hover:text-white'
                        }`}
                      >
                        {cat}
                      </button>
                    );
                  }
                )}
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredSkills.map((skill) => {
                const IconComponent = skill.icon;
                return (
                  <div
                    key={skill.id}
                    className="group relative rounded-2xl border border-[#D4AF37]/20 bg-gradient-to-b from-white/[0.04] to-transparent p-7 backdrop-blur-md transition-all duration-300 hover:-translate-y-1 hover:border-[#F5C518]/70 gold-border-glow"
                  >
                    <div className="absolute top-0 right-0 h-12 w-12 overflow-hidden rounded-tr-2xl pointer-events-none">
                      <div className="absolute top-0 right-0 h-[1px] w-8 bg-[#F5C518]/60" />
                      <div className="absolute top-0 right-0 w-[1px] h-8 bg-[#F5C518]/60" />
                    </div>

                    <div className="flex items-start justify-between mb-6">
                      <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-[#D4AF37]/30 bg-[#0D0D12] text-[#F5C518] transition-transform duration-300 group-hover:scale-110 group-hover:bg-[#D4AF37]/15">
                        <IconComponent className="h-6 w-6" />
                      </div>
                      <span className="rounded-md border border-white/10 bg-white/[0.03] px-2.5 py-1 text-[10px] font-bold uppercase tracking-[0.18em] text-zinc-400">
                        {skill.category}
                      </span>
                    </div>

                    <h3 className="text-xl font-extrabold text-white group-hover:text-[#F5C518] transition-colors">
                      {skill.name}
                    </h3>
                    <p className="mt-2 text-sm text-zinc-400 leading-relaxed">
                      {skill.tagline}
                    </p>

                    <div className="mt-6 pt-5 border-t border-white/[0.07]">
                      <div className="flex items-center justify-between text-xs font-bold tracking-wider mb-2">
                        <span className="uppercase text-zinc-500">
                          Mastery Index
                        </span>
                        <span className="text-[#F5C518]">{skill.level}%</span>
                      </div>
                      <div className="h-1.5 w-full rounded-full bg-white/10 overflow-hidden">
                        <div
                          className="h-full rounded-full bg-gradient-to-r from-[#B8860B] via-[#D4AF37] to-[#F5C518] transition-all duration-700"
                          style={{ width: `${skill.level}%` }}
                        />
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* 4. FEATURED PROJECTS SHOWCASE */}
        <section
          id="projects"
          className="py-24 sm:py-32 border-b border-white/[0.06] bg-[#08080B]"
        >
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-14">
              <div>
                <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.25em] text-[#F5C518] mb-3">
                  <span className="h-[1px] w-8 bg-[#F5C518]" />
                  <span>02 // Selected Proof</span>
                </div>
                <h2 className="font-display text-3xl sm:text-5xl font-bold tracking-tight text-white">
                  SIGNATURE <span className="gold-text-gradient">DEPLOYMENTS</span>
                </h2>
              </div>

              <div className="flex flex-wrap gap-2">
                {['All', 'Web Apps', 'E-Commerce', 'UI/UX'].map((cat) => {
                  const active = activeProjectCategory === cat;
                  return (
                    <button
                      key={cat}
                      onClick={() => setActiveProjectCategory(cat)}
                      className={`px-4 py-2.5 rounded-lg text-xs font-bold uppercase tracking-[0.15em] transition-all duration-300 ${
                        active
                          ? 'bg-gradient-to-r from-[#D4AF37] to-[#F5C518] text-black shadow-lg shadow-[#D4AF37]/20'
                          : 'border border-white/10 bg-white/[0.02] text-zinc-400 hover:border-[#D4AF37]/40 hover:text-white'
                      }`}
                    >
                      {cat}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              {filteredProjects.map((project, idx) => (
                <article
                  key={project.id}
                  onClick={() => setSelectedProject(project)}
                  className="group cursor-pointer relative rounded-2xl border border-[#D4AF37]/25 bg-[#0C0C10] overflow-hidden transition-all duration-500 hover:-translate-y-1.5 hover:border-[#F5C518] hover:shadow-2xl hover:shadow-[#D4AF37]/15 flex flex-col justify-between"
                >
                  <div
                    className={`relative h-56 sm:h-64 w-full bg-gradient-to-br ${project.accentGradient} border-b border-white/10 p-6 sm:p-8 flex flex-col justify-between overflow-hidden`}
                  >
                    <div className="absolute -right-10 -bottom-10 h-52 w-52 rounded-full border border-[#D4AF37]/20 group-hover:scale-110 transition-transform duration-700" />
                    <div className="absolute -right-4 -bottom-4 h-36 w-36 rotate-45 border border-[#F5C518]/25 group-hover:rotate-90 transition-transform duration-700" />

                    <div className="relative z-10 flex items-center justify-between">
                      <span className="inline-flex items-center gap-2 rounded-md border border-[#D4AF37]/40 bg-black/60 backdrop-blur-md px-3 py-1 text-[11px] font-bold uppercase tracking-[0.18em] text-[#F5C518]">
                        {project.category}
                      </span>
                      <span className="font-display text-sm font-bold text-zinc-400">
                        0{idx + 1} // {project.year}
                      </span>
                    </div>

                    <div className="relative z-10">
                      <p className="text-xs font-bold uppercase tracking-[0.2em] text-zinc-300/80 mb-1">
                        {project.metrics}
                      </p>
                      <h3 className="font-display text-2xl sm:text-3xl font-extrabold text-white tracking-wide group-hover:text-[#F5C518] transition-colors">
                        {project.title}
                      </h3>
                    </div>
                  </div>

                  <div className="p-6 sm:p-8 flex-1 flex flex-col justify-between">
                    <div>
                      <p className="text-sm font-bold text-zinc-200 mb-2">
                        {project.subtitle}
                      </p>
                      <p className="text-sm text-zinc-400 leading-relaxed">
                        {project.summary}
                      </p>
                    </div>

                    <div className="mt-8 pt-6 border-t border-white/[0.08] flex flex-wrap items-center justify-between gap-4">
                      <div className="flex flex-wrap gap-2">
                        {project.stack.map((tech) => (
                          <span
                            key={tech}
                            className="rounded-md bg-white/[0.04] border border-white/10 px-2.5 py-1 text-[11px] font-semibold text-zinc-300"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>

                      <span className="inline-flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-[0.16em] text-[#F5C518] group-hover:translate-x-1 transition-transform">
                        <span>Inspect</span>
                        <ExternalLink className="h-3.5 w-3.5" />
                      </span>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* 5. MANIFESTO / PHILOSOPHY SECTION */}
        <section
          id="manifesto"
          className="py-24 sm:py-32 border-b border-white/[0.06]"
        >
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-3xl mb-16">
              <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.25em] text-[#F5C518] mb-3">
                <span className="h-[1px] w-8 bg-[#F5C518]" />
                <span>03 // The Standard</span>
              </div>
              <h2 className="font-display text-3xl sm:text-5xl font-bold tracking-tight text-white">
                NO COMPROMISES.{' '}
                <span className="gold-text-gradient">PURE EXECUTION.</span>
              </h2>
              <p className="mt-4 text-base sm:text-lg text-zinc-400 leading-relaxed">
                Most websites whisper. Mine command the room. Here is the code
                doctrine behind every build that leaves this studio.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {MANIFESTO_PILLARS.map((pillar) => {
                const PillarIcon = pillar.icon;
                return (
                  <div
                    key={pillar.number}
                    className="group rounded-2xl border border-white/10 bg-white/[0.02] p-8 transition-all duration-300 hover:border-[#D4AF37]/60 hover:bg-white/[0.04]"
                  >
                    <div className="flex items-center justify-between mb-6">
                      <span className="font-display text-3xl font-extrabold text-[#D4AF37]/50 group-hover:text-[#F5C518] transition-colors">
                        {pillar.number}
                      </span>
                      <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-[#D4AF37]/30 bg-[#0D0D12] text-[#F5C518]">
                        <PillarIcon className="h-5 w-5" />
                      </div>
                    </div>
                    <h3 className="font-display text-lg font-bold tracking-wide text-white mb-3">
                      {pillar.title}
                    </h3>
                    <p className="text-sm text-zinc-400 leading-relaxed">
                      {pillar.description}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* 6. INTERACTIVE CONTACT / PROJECT INQUIRY FORM */}
        <section id="contact" className="py-24 sm:py-32 bg-[#08080B]">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12">
              <div className="inline-flex items-center justify-center gap-2 text-xs font-bold uppercase tracking-[0.25em] text-[#F5C518] mb-3">
                <span className="h-[1px] w-6 bg-[#F5C518]" />
                <span>04 // Direct Line</span>
                <span className="h-[1px] w-6 bg-[#F5C518]" />
              </div>
              <h2 className="font-display text-3xl sm:text-5xl font-bold tracking-tight text-white">
                INITIATE <span className="gold-text-gradient">PROJECT</span>
              </h2>
              <p className="mt-4 text-sm sm:text-base text-zinc-400 max-w-xl mx-auto">
                Serious builds only. Tell me what you're launching, your
                target timeline, and how we'll make it unforgettable.
              </p>
            </div>

            <div className="rounded-3xl border border-[#D4AF37]/30 bg-[#0C0C11] p-6 sm:p-10 shadow-2xl shadow-black/70">
              {submitSuccess && (
                <div className="mb-8 flex items-start gap-3 rounded-xl border border-emerald-500/40 bg-emerald-500/10 p-4 text-emerald-300">
                  <CheckCircle2 className="h-5 w-5 shrink-0 mt-0.5 text-emerald-400" />
                  <div className="text-sm">
                    <p className="font-bold text-emerald-200">
                      Transmission Received.
                    </p>
                    <p className="text-emerald-300/80 mt-0.5">
                      Your brief is logged. Expect a direct response within 24
                      hours.
                    </p>
                  </div>
                </div>
              )}

              <form onSubmit={handleFormSubmit} noValidate className="space-y-6">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-[0.18em] text-zinc-300 mb-2">
                      Your Name / Brand *
                    </label>
                    <input
                      type="text"
                      value={formData.name}
                      onChange={(e) =>
                        setFormData({ ...formData, name: e.target.value })
                      }
                      placeholder="e.g. Arisha / Aurelius Studio"
                      className="w-full rounded-xl border border-white/15 bg-[#070709] px-4 py-3.5 text-sm text-white placeholder-zinc-600 focus:border-[#F5C518] focus:outline-none transition-colors"
                    />
                    {formErrors.name && (
                      <p className="mt-1.5 text-xs text-rose-400">
                        {formErrors.name}
                      </p>
                    )}
                  </div>

                  <div>
                    <label className="block text-xs font-bold uppercase tracking-[0.18em] text-zinc-300 mb-2">
                      Email Address *
                    </label>
                    <input
                      type="email"
                      value={formData.email}
                      onChange={(e) =>
                        setFormData({ ...formData, email: e.target.value })
                      }
                      placeholder="you@domain.com"
                      className="w-full rounded-xl border border-white/15 bg-[#070709] px-4 py-3.5 text-sm text-white placeholder-zinc-600 focus:border-[#F5C518] focus:outline-none transition-colors"
                    />
                    {formErrors.email && (
                      <p className="mt-1.5 text-xs text-rose-400">
                        {formErrors.email}
                      </p>
                    )}
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase tracking-[0.18em] text-zinc-300 mb-3">
                    Project Scope
                  </label>
                  <div className="flex flex-wrap gap-2.5">
                    {PROJECT_TYPES.map((type) => {
                      const active = formData.projectType === type;
                      return (
                        <button
                          type="button"
                          key={type}
                          onClick={() =>
                            setFormData({ ...formData, projectType: type })
                          }
                          className={`px-4 py-2.5 rounded-xl text-xs font-bold transition-all ${
                            active
                              ? 'bg-[#F5C518] text-black'
                              : 'border border-white/10 bg-white/[0.03] text-zinc-300 hover:border-[#D4AF37]/50'
                          }`}
                        >
                          {type}
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase tracking-[0.18em] text-zinc-300 mb-3">
                    Estimated Budget
                  </label>
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
                    {BUDGET_RANGES.map((range) => {
                      const active = formData.budget === range;
                      return (
                        <button
                          type="button"
                          key={range}
                          onClick={() =>
                            setFormData({ ...formData, budget: range })
                          }
                          className={`px-3 py-2.5 rounded-xl text-xs font-bold transition-all ${
                            active
                              ? 'bg-gradient-to-r from-[#D4AF37] to-[#F5C518] text-black'
                              : 'border border-white/10 bg-white/[0.03] text-zinc-300 hover:border-[#D4AF37]/50'
                          }`}
                        >
                          {range}
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase tracking-[0.18em] text-zinc-300 mb-2">
                    Project Brief *
                  </label>
                  <textarea
                    rows={4}
                    value={formData.message}
                    onChange={(e) =>
                      setFormData({ ...formData, message: e.target.value })
                    }
                    placeholder="Goals, features, deadline, or references..."
                    className="w-full rounded-xl border border-white/15 bg-[#070709] px-4 py-3.5 text-sm text-white placeholder-zinc-600 focus:border-[#F5C518] focus:outline-none transition-colors resize-none"
                  />
                  {formErrors.message && (
                    <p className="mt-1.5 text-xs text-rose-400">
                      {formErrors.message}
                    </p>
                  )}
                </div>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full inline-flex items-center justify-center gap-3 rounded-xl bg-gradient-to-r from-[#D4AF37] via-[#F5C518] to-[#D4AF37] py-4 text-xs sm:text-sm font-extrabold uppercase tracking-[0.2em] text-black shadow-xl shadow-[#D4AF37]/20 transition-all hover:brightness-110 disabled:opacity-60"
                >
                  <span>
                    {isSubmitting ? 'Transmitting...' : 'Send Project Brief'}
                  </span>
                  <Send className="h-4 w-4" />
                </button>
              </form>
            </div>
          </div>
        </section>
      </main>

      {/* 7. MINIMALIST DARK FOOTER */}
      <footer className="border-t border-white/10 bg-[#060608] py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-3">
            <span className="font-display text-base font-bold tracking-[0.18em] text-white">
              AURELIUS<span className="text-[#F5C518]">.</span>
            </span>
            <span className="text-xs text-zinc-500">
              © {new Date().getFullYear()} All rights reserved.
            </span>
          </div>

          <div className="flex items-center gap-4">
            <a
              href="#github"
              aria-label="GitHub"
              className="p-2.5 rounded-lg border border-white/10 text-zinc-400 hover:border-[#F5C518] hover:text-[#F5C518] transition-colors"
            >
              <FaGithub className="h-4 w-4" />
            </a>
            <a
              href="#linkedin"
              aria-label="LinkedIn"
              className="p-2.5 rounded-lg border border-white/10 text-zinc-400 hover:border-[#F5C518] hover:text-[#F5C518] transition-colors"
            >
              <FaLinkedin className="h-4 w-4" />
            </a>
            <a
              href="#youtube"
              aria-label="YouTube"
              className="p-2.5 rounded-lg border border-white/10 text-zinc-400 hover:border-[#F5C518] hover:text-[#F5C518] transition-colors"
            >
              <FaYoutube className="h-4 w-4" />
            </a>
            <button
              onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
              aria-label="Back to top"
              className="p-2.5 rounded-lg border border-[#D4AF37]/30 bg-[#D4AF37]/10 text-[#F5C518] hover:bg-[#D4AF37]/20 transition-colors"
            >
              <ChevronUp className="h-4 w-4" />
            </button>
          </div>
        </div>
      </footer>

      {/* 8. PROJECT CASE STUDY MODAL */}
      {selectedProject && (
        <div
          onClick={() => setSelectedProject(null)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-md p-4"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-2xl rounded-3xl border border-[#D4AF37]/40 bg-[#0D0D12] p-6 sm:p-8 shadow-2xl max-h-[90vh] overflow-y-auto"
          >
            <div className="flex items-start justify-between gap-4 mb-6">
              <div>
                <span className="inline-block rounded-md border border-[#D4AF37]/40 bg-[#D4AF37]/10 px-3 py-1 text-[11px] font-bold uppercase tracking-[0.18em] text-[#F5C518] mb-2">
                  {selectedProject.category} • {selectedProject.year}
                </span>
                <h3 className="font-display text-2xl sm:text-3xl font-extrabold text-white">
                  {selectedProject.title}
                </h3>
                <p className="text-sm text-zinc-400 mt-1">
                  {selectedProject.subtitle}
                </p>
              </div>

              <button
                onClick={() => setSelectedProject(null)}
                aria-label="Close modal"
                className="p-2 rounded-lg border border-white/10 text-zinc-400 hover:text-white hover:border-white/30"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#F5C518] mb-3">
              {selectedProject.metrics}
            </p>
            <p className="text-sm text-zinc-300 leading-relaxed mb-6">
              {selectedProject.summary}
            </p>

            <h4 className="text-xs font-bold uppercase tracking-[0.2em] text-zinc-400 mb-3">
              Key Architectural Highlights
            </h4>
            <ul className="space-y-2.5 mb-6">
              {selectedProject.features.map((feat, i) => (
                <li
                  key={i}
                  className="flex items-start gap-2.5 text-sm text-zinc-300"
                >
                  <CheckCircle2 className="h-4 w-4 text-[#F5C518] shrink-0 mt-0.5" />
                  <span>{feat}</span>
                </li>
              ))}
            </ul>

            <div className="flex flex-wrap gap-2 mb-8">
              {selectedProject.stack.map((tech) => (
                <span
                  key={tech}
                  className="rounded-lg border border-white/10 bg-white/[0.04] px-3 py-1.5 text-xs font-semibold text-zinc-200"
                >
                  {tech}
                </span>
              ))}
            </div>

            <div className="flex flex-wrap items-center justify-end gap-3 pt-4 border-t border-white/10">
              <button
                onClick={() => setSelectedProject(null)}
                className="px-5 py-2.5 rounded-xl border border-white/15 text-xs font-bold uppercase tracking-[0.15em] text-zinc-300 hover:text-white"
              >
                Close
              </button>
              <a
                href={selectedProject.liveUrl}
                onClick={(e) => {
                  e.preventDefault();
                  setSelectedProject(null);
                  scrollToSection('contact');
                }}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-gradient-to-r from-[#D4AF37] to-[#F5C518] text-xs font-extrabold uppercase tracking-[0.15em] text-black"
              >
                <span>Build Something Like This</span>
                <ArrowUpRight className="h-4 w-4" />
              </a>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}