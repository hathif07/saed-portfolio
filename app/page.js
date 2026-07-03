"use client";

import { useEffect, useRef, useState } from "react";
import {
  motion,
  useScroll,
  useTransform,
  useInView,
  AnimatePresence,
} from "framer-motion";
import {
  ArrowUpRight,
  Github,
  Linkedin,
  Mail,
  Phone,
  ArrowRight,
  MapPin,
  Send,
  Check,
  Menu,
  X,
  Sparkles,
  Code2,
  Layers,
  GraduationCap,
  Trophy,
  Heart,
  Briefcase,
} from "lucide-react";

/* --------------------------------- DATA --------------------------------- */

const NAV = [
  { label: "About", href: "#about" },
  { label: "Work", href: "#projects" },
  { label: "Skills", href: "#skills" },
  { label: "Journey", href: "#journey" },
  { label: "Contact", href: "#contact" },
];

const SKILLS = [
  { group: "Programming", items: ["Python", "Java", "C", "C++"] },
  { group: "Web", items: ["HTML5", "CSS3", "JavaScript", "PHP"] },
  { group: "Database", items: ["MySQL", "CRUD", "Schema Design"] },
  { group: "Tools", items: ["Git", "GitHub", "VS Code"] },
  {
    group: "Soft Skills",
    items: ["Leadership", "Teamwork", "Communication", "Problem Solving"],
  },
];

const PROJECTS = [
  {
    idx: "01",
    year: "2025",
    title: "Full-Stack E-Commerce Website",
    description:
      "A responsive end-to-end e-commerce platform with secure authentication, product management, cart operations and complete CRUD flows. Clean UI, structured code, and seamless front-to-back integration.",
    stack: ["HTML", "CSS", "JavaScript", "Python", "MySQL"],
    features: [
      "Authentication",
      "Product CRUD",
      "Shopping Cart",
      "Admin Panel",
    ],
    github: "https://github.com/saed-hathif-m",
    demo: "#",
  },
  {
    idx: "02",
    year: "2024",
    title: "Python + MySQL Academic System",
    description:
      "Led a school academic project built on Python and MySQL around a unique problem-solving idea. Managed task allocation, database design and delivery ensuring timely completion.",
    stack: ["Python", "MySQL", "Team Lead"],
    features: ["Team Leadership", "Database Design", "Problem Solving"],
    github: "https://github.com/saed-hathif-m",
    demo: "#",
  },
];

const TIMELINE = [
  {
    type: "education",
    year: "2025 — 2030",
    title: "M.Sc. Software Systems (Integrated)",
    org: "Coimbatore Institute of Technology",
    detail: "CGPA · 8.57",
  },
  {
    type: "work",
    year: "2025",
    title: "Full-Stack Intern",
    org: "Navodita Infotech",
    detail: "Front-end & back-end integration, MySQL, deployment.",
  },
  {
    type: "achievement",
    year: "2026",
    title: "Jaipur Cybrathon",
    org: "National Hackathon",
    detail: "Participated as a full-stack developer.",
  },
  {
    type: "education",
    year: "2023 — 2025",
    title: "Higher Secondary Certificate — 87%",
    org: "Pushpalata Vidya Mandir",
    detail: "Computer Science stream.",
  },
];

const INTERESTS = [
  "UI / UX Design",
  "Entrepreneurship",
  "Startups",
  "Tech Communities",
  "Full-Stack Development",
  "Event Management",
  "Creative Media",
  "Technical Writing",
];

/* ------------------------------ PRIMITIVES ------------------------------ */

const Reveal = ({ children, delay = 0, y = 16, className = "" }) => {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-40px" });
  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.45, delay, ease: [0.22, 1, 0.36, 1] }}
      className={className}
    >
      {children}
    </motion.div>
  );
};

const TextReveal = ({ text, className = "", delay = 0 }) => {
  const words = text.split(" ");
  return (
    <span className={className}>
      {words.map((w, i) => (
        <span
          key={i}
          className="inline-block overflow-hidden align-bottom mr-[0.25em]"
        >
          <motion.span
            className="inline-block"
            initial={{ y: "110%" }}
            animate={{ y: "0%" }}
            transition={{
              duration: 0.5,
              delay: delay + i * 0.03,
              ease: [0.22, 1, 0.36, 1],
            }}
          >
            {w}
          </motion.span>
        </span>
      ))}
    </span>
  );
};

const MagneticButton = ({
  children,
  className = "",
  href,
  onClick,
  variant = "primary",
}) => {
  const ref = useRef(null);
  const [pos, setPos] = useState({ x: 0, y: 0 });

  const handleMove = (e) => {
    const rect = ref.current.getBoundingClientRect();
    const x = e.clientX - rect.left - rect.width / 2;
    const y = e.clientY - rect.top - rect.height / 2;
    setPos({ x: x * 0.25, y: y * 0.25 });
  };

  const styles =
    variant === "primary"
      ? "bg-white text-black hover:bg-white/90"
      : "bg-transparent text-white border border-white/30 hover:border-white";

  const Comp = href ? "a" : "button";

  return (
    <motion.div
      ref={ref}
      onMouseMove={handleMove}
      onMouseLeave={() => setPos({ x: 0, y: 0 })}
      animate={{ x: pos.x, y: pos.y }}
      transition={{ type: "spring", stiffness: 200, damping: 15, mass: 0.5 }}
      className="inline-block"
    >
      <Comp
        href={href}
        onClick={onClick}
        className={`group relative inline-flex items-center gap-2 rounded-full px-6 py-3 text-sm font-medium tracking-tight transition-colors duration-300 ${styles} ${className}`}
      >
        {children}
      </Comp>
    </motion.div>
  );
};

const SectionLabel = ({ number, title }) => (
  <div className="flex items-center gap-3 text-xs uppercase tracking-[0.2em] text-white/50 mb-10 md:mb-16">
    <span className="font-mono">{number}</span>
    <span className="h-px w-8 bg-white/20" />
    <span>{title}</span>
  </div>
);

/* --------------------------------- NAV --------------------------------- */

const Nav = () => {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 20);
    on();
    window.addEventListener("scroll", on);
    return () => window.removeEventListener("scroll", on);
  }, []);

  return (
    <>
      <motion.header
        initial={{ y: -60, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
        className={`fixed top-0 inset-x-0 z-50 transition-all duration-500 ${
          scrolled
            ? "bg-black/70 backdrop-blur-xl border-b border-white/5"
            : "bg-transparent"
        }`}
      >
        <div className="container flex items-center justify-between h-16 md:h-20">
          <a
            href="#top"
            className="flex items-center gap-2 text-sm font-medium tracking-tight"
          >
            <span className="h-2 w-2 rounded-full bg-white inline-block" />
            <span>Saed Hathif M</span>
          </a>

          <nav className="hidden md:flex items-center gap-8">
            {NAV.map((n) => (
              <a
                key={n.href}
                href={n.href}
                className="text-sm text-white/60 hover:text-white transition-colors duration-300"
              >
                {n.label}
              </a>
            ))}
          </nav>

          <a
            href="#contact"
            className="hidden md:inline-flex items-center gap-2 rounded-full border border-white/20 hover:border-white px-4 py-2 text-sm transition-colors duration-300"
          >
            Let&apos;s talk <ArrowUpRight className="h-3.5 w-3.5" />
          </a>

          <button
            onClick={() => setOpen(true)}
            aria-label="Menu"
            className="md:hidden inline-flex items-center justify-center h-10 w-10 border border-white/20 rounded-full"
          >
            <Menu className="h-4 w-4" />
          </button>
        </div>
      </motion.header>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[60] bg-black md:hidden"
          >
            <div className="container flex items-center justify-between h-16">
              <span className="text-sm font-medium">Menu</span>
              <button
                onClick={() => setOpen(false)}
                aria-label="Close"
                className="inline-flex items-center justify-center h-10 w-10 border border-white/20 rounded-full"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
            <nav className="container mt-16 flex flex-col gap-6">
              {NAV.map((n, i) => (
                <motion.a
                  key={n.href}
                  href={n.href}
                  onClick={() => setOpen(false)}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.06 }}
                  className="text-4xl font-medium tracking-tightest"
                >
                  {n.label}
                </motion.a>
              ))}
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

/* --------------------------------- HERO --------------------------------- */

const Hero = () => {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });
  const y = useTransform(scrollYProgress, [0, 1], [0, 200]);
  const opacity = useTransform(scrollYProgress, [0, 1], [1, 0]);

  return (
    <section
      id="top"
      ref={ref}
      className="relative min-h-[100svh] flex items-end pb-16 md:pb-24 pt-32 md:pt-40 overflow-hidden"
    >
      <div className="absolute inset-0 grid-lines opacity-70 pointer-events-none" />
      <motion.div style={{ y, opacity }} className="container relative">
        <div className="flex items-center gap-3 text-xs uppercase tracking-[0.2em] text-white/50 mb-8">
          <span className="inline-flex h-2 w-2 rounded-full bg-white animate-pulse" />
          <span>Available for opportunities · 2026</span>
        </div>

        <h1 className="font-medium leading-[0.95] tracking-tightest text-balance">
          <span className="block text-[13vw] md:text-[9.5vw] lg:text-[8.5vw]">
            <TextReveal text="Saed Hathif M." />
          </span>
          <span className="block text-[10vw] md:text-[7vw] lg:text-[6vw] text-white/40">
            <TextReveal text="Full-Stack Developer." delay={0.18} />
          </span>
          <span className="block text-[10vw] md:text-[7vw] lg:text-[6vw] text-white/40">
            <TextReveal text="UI/UX Enthusiast." delay={0.32} />
          </span>
        </h1>

        <div className="mt-14 md:mt-20 grid md:grid-cols-12 gap-8 items-end">
          <Reveal delay={0.45} className="md:col-span-6 max-w-xl">
            <p className="text-white/60 text-lg leading-relaxed text-pretty">
              Building digital experiences with simplicity. Currently pursuing
              M.Sc. Software Systems at Coimbatore Institute of Technology,
              exploring the intersection of code, design and entrepreneurship.
            </p>
          </Reveal>

          <Reveal
            delay={0.55}
            className="md:col-span-6 md:justify-self-end flex flex-wrap gap-3"
          >
            <MagneticButton href="#projects">
              View Projects{" "}
              <ArrowRight className="h-4 w-4 group-hover:translate-x-0.5 transition-transform" />
            </MagneticButton>
            <MagneticButton href="#contact" variant="ghost">
              Contact Me{" "}
              <ArrowUpRight className="h-4 w-4 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 transition-transform" />
            </MagneticButton>
          </Reveal>
        </div>
      </motion.div>

      <div className="pointer-events-none absolute bottom-6 inset-x-0 flex justify-between items-end container text-[10px] uppercase tracking-[0.25em] text-white/40">
        <span>Coimbatore · India</span>
        <span>Scroll ↓</span>
      </div>
    </section>
  );
};

/* --------------------------------- ABOUT -------------------------------- */

const About = () => (
  <section
    id="about"
    className="relative border-t border-white/5 py-28 md:py-40"
  >
    <div className="container">
      <SectionLabel number="01" title="About" />
      <div className="grid md:grid-cols-12 gap-10 md:gap-16">
        <Reveal className="md:col-span-4">
          <div className="relative aspect-[3/4] w-full max-w-[320px] border border-white/10 overflow-hidden bg-ink-800">
            <div className="absolute inset-0">
              <img
                src="/profile.jpg"
                alt="Saed Hathif"
                className="w-full h-full object-cover object-top"
              />
            </div>
            <div className="absolute bottom-0 inset-x-0 p-4 flex items-center justify-between text-[10px] uppercase tracking-[0.2em] text-white/50 border-t border-white/5">
              <span>Portrait</span>
              <span>2026</span>
            </div>
          </div>
        </Reveal>

        <div className="md:col-span-8 space-y-10">
          <Reveal>
            <h2 className="text-3xl md:text-5xl font-medium leading-[1.05] tracking-tightest text-balance">
              I design and build interfaces that feel{" "}
              <span className="text-white/40">
                quiet, precise and considered
              </span>{" "}
              — turning ideas into working software.
            </h2>
          </Reveal>

          <div className="grid sm:grid-cols-2 gap-8">
            {[
              {
                icon: Code2,
                title: "Full-Stack Craft",
                body: "Comfortable across the stack — from clean semantic HTML to Python APIs and MySQL data layers.",
              },
              {
                icon: Layers,
                title: "UI/UX Sensibility",
                body: "Guided by hierarchy, whitespace and restraint. Design as a tool for clarity, not decoration.",
              },
              {
                icon: Sparkles,
                title: "Entrepreneurial",
                body: "Fascinated by startups, product thinking and building things that actually ship.",
              },
              {
                icon: Briefcase,
                title: "Always Learning",
                body: "Continuously exploring new frameworks, patterns and communities to grow as a maker.",
              },
            ].map((it, i) => (
              <Reveal key={i} delay={i * 0.06}>
                <div className="border-t border-white/10 pt-5">
                  <it.icon className="h-4 w-4 text-white/60 mb-3" />
                  <h3 className="text-base font-medium mb-1.5">{it.title}</h3>
                  <p className="text-sm text-white/50 leading-relaxed">
                    {it.body}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </div>
  </section>
);

/* --------------------------------- SKILLS ------------------------------- */

const Skills = () => (
  <section
    id="skills"
    className="relative border-t border-white/5 py-28 md:py-40"
  >
    <div className="container">
      <SectionLabel number="02" title="Capabilities" />
      <Reveal>
        <h2 className="text-4xl md:text-6xl font-medium leading-[1.02] tracking-tightest mb-16 md:mb-24 max-w-4xl text-balance">
          A toolkit built for <span className="text-white/40">shipping</span>.
        </h2>
      </Reveal>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-x-12 gap-y-12">
        {SKILLS.map((cat, i) => (
          <Reveal key={cat.group} delay={i * 0.05}>
            <div>
              <div className="flex items-baseline justify-between mb-5 border-b border-white/10 pb-3">
                <h3 className="text-sm uppercase tracking-[0.15em] text-white/50">
                  {cat.group}
                </h3>
                <span className="text-xs font-mono text-white/30">
                  0{i + 1}
                </span>
              </div>
              <div className="flex flex-wrap gap-2">
                {cat.items.map((s) => (
                  <span
                    key={s}
                    className="inline-flex items-center rounded-full border border-white/15 px-3.5 py-1.5 text-sm text-white/80 hover:border-white hover:text-white transition-colors duration-300"
                  >
                    {s}
                  </span>
                ))}
              </div>
            </div>
          </Reveal>
        ))}
      </div>
    </div>
  </section>
);

/* -------------------------------- PROJECTS ------------------------------ */

const ProjectCard = ({ p, i }) => {
  return (
    <Reveal delay={i * 0.08}>
      <a
        href={p.demo}
        className="group relative block border-t border-white/10 py-8 md:py-12"
      >
        <div className="grid md:grid-cols-12 gap-8 items-start">
          <div className="md:col-span-1 text-xs font-mono text-white/40 pt-2">
            {p.idx}
          </div>

          <div className="md:col-span-4">
            <div className="relative aspect-[4/3] border border-white/10 overflow-hidden bg-ink-900">
              <div className="absolute inset-0 grid-lines opacity-60" />
              <div className="absolute inset-0 flex items-center justify-center">
                <span className="text-6xl md:text-7xl font-medium tracking-tightest text-white/15 group-hover:text-white/30 transition-colors duration-500">
                  {p.idx}
                </span>
              </div>
              <div className="absolute top-3 left-3 right-3 flex items-center justify-between text-[10px] uppercase tracking-[0.2em] text-white/40">
                <span>{p.year}</span>
                <span>Case Study</span>
              </div>
            </div>
          </div>

          <div className="md:col-span-7">
            <div className="flex items-start justify-between gap-6">
              <h3 className="text-2xl md:text-4xl font-medium tracking-tightest leading-[1.05] text-balance">
                {p.title}
              </h3>
              <ArrowUpRight className="h-6 w-6 md:h-8 md:w-8 text-white/40 group-hover:text-white group-hover:-translate-y-1 group-hover:translate-x-1 transition-all duration-300 shrink-0" />
            </div>
            <p className="mt-4 text-white/60 leading-relaxed max-w-xl text-pretty">
              {p.description}
            </p>

            <div className="mt-6 flex flex-wrap gap-2">
              {p.stack.map((s) => (
                <span
                  key={s}
                  className="text-xs uppercase tracking-[0.12em] text-white/50 border border-white/10 px-2.5 py-1 rounded-full"
                >
                  {s}
                </span>
              ))}
            </div>

            <div className="mt-6 flex flex-wrap gap-3">
              <a
                href={p.github}
                target="_blank"
                rel="noreferrer"
                onClick={(e) => e.stopPropagation()}
                className="inline-flex items-center gap-2 text-sm border border-white/20 hover:border-white rounded-full px-4 py-2 transition-colors"
              >
                <Github className="h-3.5 w-3.5" /> GitHub
              </a>
              <a
                href={p.demo}
                onClick={(e) => e.stopPropagation()}
                className="inline-flex items-center gap-2 text-sm bg-white text-black rounded-full px-4 py-2 hover:bg-white/90 transition-colors"
              >
                Live Demo <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            </div>
          </div>
        </div>
      </a>
    </Reveal>
  );
};

const Projects = () => (
  <section
    id="projects"
    className="relative border-t border-white/5 py-28 md:py-40"
  >
    <div className="container">
      <SectionLabel number="03" title="Selected Work" />
      <Reveal>
        <div className="flex items-end justify-between mb-8 md:mb-14">
          <h2 className="text-4xl md:text-6xl font-medium leading-[1.02] tracking-tightest max-w-3xl text-balance">
            Projects — built from an idea to a working thing.
          </h2>
          <span className="hidden md:inline text-xs font-mono text-white/40">
            02 · Projects
          </span>
        </div>
      </Reveal>

      <div className="border-b border-white/10">
        {PROJECTS.map((p, i) => (
          <ProjectCard key={p.idx} p={p} i={i} />
        ))}
      </div>
    </div>
  </section>
);

/* -------------------------------- JOURNEY ------------------------------- */

const iconFor = (t) => {
  if (t === "education") return GraduationCap;
  if (t === "work") return Briefcase;
  if (t === "achievement") return Trophy;
  return Sparkles;
};

const Journey = () => (
  <section
    id="journey"
    className="relative border-t border-white/5 py-28 md:py-40"
  >
    <div className="container">
      <SectionLabel number="04" title="Journey" />
      <Reveal>
        <h2 className="text-4xl md:text-6xl font-medium leading-[1.02] tracking-tightest mb-16 md:mb-24 max-w-3xl text-balance">
          Education, work & moments that shaped the path.
        </h2>
      </Reveal>

      <div className="relative pl-6 md:pl-8">
        <div className="absolute left-0 top-2 bottom-2 w-px bg-white/10" />
        <div className="space-y-14">
          {TIMELINE.map((t, i) => {
            const Icon = iconFor(t.type);
            return (
              <Reveal key={i} delay={i * 0.06}>
                <div className="relative">
                  <span className="absolute -left-[27px] md:-left-[35px] top-1 h-3 w-3 rounded-full bg-black border border-white" />
                  <div className="grid md:grid-cols-12 gap-4">
                    <div className="md:col-span-3 text-xs uppercase tracking-[0.2em] text-white/40 pt-1">
                      {t.year}
                    </div>
                    <div className="md:col-span-9">
                      <div className="flex items-center gap-2 text-white/60 text-xs uppercase tracking-[0.15em] mb-2">
                        <Icon className="h-3.5 w-3.5" /> {t.type}
                      </div>
                      <h3 className="text-2xl md:text-3xl font-medium tracking-tightest leading-tight text-balance">
                        {t.title}
                      </h3>
                      <p className="mt-1 text-white/60">{t.org}</p>
                      <p className="mt-2 text-sm text-white/40">{t.detail}</p>
                    </div>
                  </div>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </div>
  </section>
);

/* ------------------------------- INTERESTS ------------------------------ */

const Interests = () => (
  <section className="relative border-t border-white/5 py-24 md:py-32">
    <div className="container">
      <SectionLabel number="05" title="Interests" />
      <Reveal>
        <h2 className="text-3xl md:text-5xl font-medium tracking-tightest mb-10 md:mb-14 max-w-3xl text-balance">
          Beyond the code editor.
        </h2>
      </Reveal>
      <div className="flex flex-wrap gap-3">
        {INTERESTS.map((i, idx) => (
          <Reveal key={i} delay={idx * 0.04}>
            <span className="inline-flex items-center gap-2 border border-white/15 hover:border-white rounded-full px-5 py-2.5 text-sm text-white/80 hover:text-white transition-colors">
              <Heart className="h-3 w-3" /> {i}
            </span>
          </Reveal>
        ))}
      </div>
    </div>
  </section>
);

/* -------------------------------- MARQUEE ------------------------------- */

const Marquee = () => {
  const words = ["Design", "Develop", "Ship", "Iterate", "Learn", "Repeat"];
  return (
    <section className="border-y border-white/5 py-10 md:py-14 overflow-hidden">
      <div className="flex animate-marquee whitespace-nowrap">
        {[...Array(4)].map((_, k) => (
          <div
            key={k}
            className="flex items-center gap-10 md:gap-16 pr-10 md:pr-16"
          >
            {words.map((w, i) => (
              <span
                key={i}
                className="text-5xl md:text-7xl font-medium tracking-tightest flex items-center gap-10 md:gap-16 text-white/80"
              >
                {w}
                <span className="inline-block h-2 w-2 rounded-full bg-white/30" />
              </span>
            ))}
          </div>
        ))}
      </div>
    </section>
  );
};

/* -------------------------------- CONTACT ------------------------------- */

const Contact = () => {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [state, setState] = useState("idle"); // idle | loading | done | error
  const [err, setErr] = useState("");

  const submit = async (e) => {
    e.preventDefault();
    setState("loading");
    setErr("");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      if (!res.ok) {
        const data = await res.json().catch(() => ({}));
        throw new Error(data.error || "Something went wrong");
      }
      setState("done");
      setForm({ name: "", email: "", message: "" });
      setTimeout(() => setState("idle"), 4000);
    } catch (e) {
      setErr(e.message);
      setState("error");
    }
  };

  return (
    <section
      id="contact"
      className="relative border-t border-white/5 py-28 md:py-40"
    >
      <div className="container">
        <SectionLabel number="06" title="Contact" />
        <Reveal>
          <h2 className="text-5xl md:text-8xl font-medium leading-[0.98] tracking-tightest mb-12 md:mb-20 max-w-5xl text-balance">
            Have an idea, a role, or just want to say hi? Let&apos;s{" "}
            <span className="text-white/40">talk</span>.
          </h2>
        </Reveal>

        <div className="grid md:grid-cols-12 gap-12 md:gap-16">
          <Reveal className="md:col-span-5 space-y-10">
            <div>
              <p className="text-xs uppercase tracking-[0.2em] text-white/40 mb-3">
                Reach directly
              </p>
              <div className="space-y-3">
                <a
                  href="mailto:saedhathif07@gmail.com"
                  className="flex items-center gap-3 group"
                >
                  <Mail className="h-4 w-4 text-white/50 group-hover:text-white" />
                  <span className="text-lg md:text-xl group-hover:underline underline-offset-4">
                    saedhathif07@gmail.com
                  </span>
                </a>
                <a
                  href="tel:+919962364965"
                  className="flex items-center gap-3 group"
                >
                  <Phone className="h-4 w-4 text-white/50 group-hover:text-white" />
                  <span className="text-lg md:text-xl group-hover:underline underline-offset-4">
                    +91 99623 64965
                  </span>
                </a>
                <a
                  href="https://github.com/saed-hathif-m"
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center gap-3 group"
                >
                  <Github className="h-4 w-4 text-white/50 group-hover:text-white" />
                  <span className="text-lg md:text-xl group-hover:underline underline-offset-4">
                    github.com/saed-hathif-m
                  </span>
                </a>
                <a
                  href="https://linkedin.com/in/saed-hathif-m"
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center gap-3 group"
                >
                  <Linkedin className="h-4 w-4 text-white/50 group-hover:text-white" />
                  <span className="text-lg md:text-xl group-hover:underline underline-offset-4">
                    linkedin.com/in/saed-hathif-m
                  </span>
                </a>
              </div>
            </div>

            <div>
              <p className="text-xs uppercase tracking-[0.2em] text-white/40 mb-3">
                Location
              </p>
              <div className="flex items-center gap-2 text-white/70">
                <MapPin className="h-4 w-4" /> Coimbatore, India
              </div>
            </div>
          </Reveal>

          <Reveal delay={0.1} className="md:col-span-7">
            <form onSubmit={submit} className="space-y-6">
              <div className="grid sm:grid-cols-2 gap-6">
                <div>
                  <label className="block text-xs uppercase tracking-[0.2em] text-white/40 mb-2">
                    Name
                  </label>
                  <input
                    type="text"
                    required
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    placeholder="Your name"
                    className="w-full bg-transparent border-b border-white/15 focus:border-white outline-none py-3 text-lg placeholder:text-white/25 transition-colors"
                  />
                </div>
                <div>
                  <label className="block text-xs uppercase tracking-[0.2em] text-white/40 mb-2">
                    Email
                  </label>
                  <input
                    type="email"
                    required
                    value={form.email}
                    onChange={(e) =>
                      setForm({ ...form, email: e.target.value })
                    }
                    placeholder="you@domain.com"
                    className="w-full bg-transparent border-b border-white/15 focus:border-white outline-none py-3 text-lg placeholder:text-white/25 transition-colors"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs uppercase tracking-[0.2em] text-white/40 mb-2">
                  Message
                </label>
                <textarea
                  required
                  rows={5}
                  value={form.message}
                  onChange={(e) =>
                    setForm({ ...form, message: e.target.value })
                  }
                  placeholder="Tell me about your idea, role, or project…"
                  className="w-full bg-transparent border-b border-white/15 focus:border-white outline-none py-3 text-lg placeholder:text-white/25 transition-colors resize-none"
                />
              </div>

              <div className="flex items-center justify-between pt-4">
                <p className="text-xs text-white/40">
                  {state === "error" && (
                    <span className="text-white">! {err}</span>
                  )}
                  {state === "done" && (
                    <span className="text-white inline-flex items-center gap-1">
                      <Check className="h-3 w-3" /> Message received — thank
                      you.
                    </span>
                  )}
                  {state === "idle" && "Usually replies within 24 hours."}
                  {state === "loading" && "Sending…"}
                </p>
                <MagneticButton onClick={submit}>
                  {state === "loading"
                    ? "Sending…"
                    : state === "done"
                      ? "Sent"
                      : "Send Message"}
                  <Send className="h-4 w-4" />
                </MagneticButton>
              </div>
            </form>
          </Reveal>
        </div>
      </div>
    </section>
  );
};

/* --------------------------------- FOOTER ------------------------------- */

const Footer = () => (
  <footer className="border-t border-white/5 py-12 md:py-16">
    <div className="container flex flex-col items-center gap-4 text-center">
      <div className="flex items-center gap-2 text-sm">
        <span className="h-2 w-2 rounded-full bg-white inline-block" />
        <span className="font-medium tracking-tight">Saed Hathif M</span>
      </div>
      <p className="text-sm text-white/50">
        Designed & Developed by Saed Hathif M
      </p>
      <p className="text-xs text-white/30 font-mono">
        © 2026 — All rights reserved
      </p>
    </div>
  </footer>
);

/* ---------------------------------- APP --------------------------------- */

const App = () => {
  return (
    <main className="noise relative">
      <Nav />
      <Hero />
      <About />
      <Skills />
      <Projects />
      <Journey />
      <Interests />
      <Marquee />
      <Contact />
      <Footer />
    </main>
  );
};

export default App;
