import { useState, useEffect, useRef } from "react";
import { ArrowUpRight, Github, Linkedin, Mail, ExternalLink, Menu, X } from "lucide-react";
import portraitImg from "./components/portrait.jpg";
import seriesShelf from "./components/seriesShelfpage.png"

const NAV_LINKS = ["Work", "About", "Skills", "Contact"];

const PROJECTS = [
  {
    id: "01",
    title: "SeriesShelf",
    category: "Full-Stack",
    year: "2026",
    description:
      "A platform to manage and track movies/series with implemented user authentication (login/signup system). Database designed using MySQL for storing user data. frontend using HTML, CSS, JS and backend using PHP.",
    tags: ["HTML", "CSS", "javascript", "PHP", "SQL"],
    image: "photo-1611974789855-9c2a0a7236a3",
    link: "https://shelfseries.infinityfreeapp.com",
  },
  // {
  //   id: "02",
  //   title: "Archi CMS",
  //   category: "Design System · Engineering",
  //   year: "2024",
  //   description:
  //     "Headless CMS with visual schema builder and live preview. Adopted by 12 agencies within 6 months of launch.",
  //   tags: ["TypeScript", "GraphQL", "Next.js", "Radix UI"],
  //   image: "photo-1555066931-4365d14bab8c",
  //   link: "#",
  // },
];

const SKILLS = [
  { category: "Languages", items: ["C/C++", "Java", "Javascript", "Python"] },
  { category: "Frontend", items: ["HTML", "CSS", "React", "Next.js", "Tailwind CSS"] },
  { category: "Backend", items: ["Node.js", "PHP"] },
];

function useScrolled() {
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", handler, { passive: true });
    return () => window.removeEventListener("scroll", handler);
  }, []);
  return scrolled;
}

function Nav({ menuOpen, setMenuOpen }: { menuOpen: boolean; setMenuOpen: (v: boolean) => void }) {
  const scrolled = useScrolled();

  const scrollTo = (id: string) => {
    const el = document.getElementById(id.toLowerCase());
    if (el) el.scrollIntoView({ behavior: "smooth" });
    setMenuOpen(false);
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled ? "bg-[#0a0a0a]/90 backdrop-blur-md border-b border-border" : ""
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 md:px-10 h-16 flex items-center justify-between">
        <span></span>

        {/* Desktop nav */}
        <nav className="hidden md:flex items-center gap-8">
          {NAV_LINKS.map((link) => (
            <button
              key={link}
              onClick={() => scrollTo(link)}
              className="font-['Geist_Mono'] text-xs tracking-widest uppercase text-muted-foreground hover:text-foreground transition-colors duration-200"
            >
              {link}
            </button>
          ))}
        </nav>

        {/* Mobile menu toggle */}
        <button
          className="md:hidden text-foreground"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle menu"
        >
          {menuOpen ? <X size={20} /> : <Menu size={20} />}
        </button>
      </div>

      {/* Mobile menu */}
      {menuOpen && (
        <div className="md:hidden bg-[#0a0a0a] border-t border-border px-6 pb-6 pt-4 flex flex-col gap-4">
          {NAV_LINKS.map((link) => (
            <button
              key={link}
              onClick={() => scrollTo(link)}
              className="font-['Geist_Mono'] text-xs tracking-widest uppercase text-muted-foreground hover:text-primary text-left transition-colors"
            >
              {link}
            </button>
          ))}
        </div>
      )}
    </header>
  );
}

function Hero() {
  return (
    <section className="min-h-screen flex flex-col justify-end pb-20 px-6 md:px-10 pt-32 max-w-7xl mx-auto">
      <div className="flex flex-col gap-0">
        <div className="flex items-start justify-between mb-2">
          <span className="font-['Geist_Mono'] text-xs text-primary tracking-widest uppercase">
            FULL-STACK DEVELOPER & COMPUTER SCIENCE STUDENT
          </span>
          <span className="font-['Geist_Mono'] text-xs text-muted-foreground tracking-wide hidden md:block">
            Based in Delhi, IN
          </span>
        </div>

        <h1 className="font-['Playfair_Display'] font-black text-[clamp(3.5rem,10vw,9rem)] leading-[0.9] tracking-tight text-foreground">
          Ankit
          <br />
          <span className="italic text-primary">Kumar</span>
        </h1>

        <div className="mt-8 grid md:grid-cols-2 gap-8 items-end">
          <p className="font-['DM_Sans'] font-light text-lg leading-relaxed text-muted-foreground max-w-md">
            I build robust, database-driven web applications and love solving complex algorithmic challenges. Currently diving deep into computer science fundamentals, full-stack architectures, and efficient software design.
          </p>

          <div className="flex items-center gap-6 md:justify-end">
            <a
              href="#work"
              onClick={(e) => { e.preventDefault(); document.getElementById("work")?.scrollIntoView({ behavior: "smooth" }); }}
              className="font-['Geist_Mono'] text-sm tracking-wider uppercase flex items-center gap-2 text-foreground border border-border px-5 py-3 hover:border-primary hover:text-primary transition-colors duration-200 group"
            >
              View Work
              <ArrowUpRight size={14} className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
            </a>
            <div className="flex gap-4">
              <a href="https://github.com/ankit27522-hash" target="_blank" rel="noreferrer" className="text-muted-foreground hover:text-primary transition-colors">
                <Github size={18} />
              </a>
              <a href="https://linkedin.com/in/ankit-kumar-b84889347/" target="_blank" rel="noreferrer" className="text-muted-foreground hover:text-primary transition-colors">
                <Linkedin size={18} />
              </a>
              <a href="#contact" className="text-muted-foreground hover:text-primary transition-colors"
                onClick={(e) => {
                e.preventDefault();
                document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
              }}>
                <Mail size={18} />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function Work() {
  const [active, setActive] = useState<string | null>(null);

  return (
    <section id="work" className="py-24 px-6 md:px-10 max-w-7xl mx-auto">
      <div className="flex items-baseline justify-between mb-12 border-t border-border pt-10">
        <h2 className="font-['Playfair_Display'] font-black text-5xl md:text-6xl text-foreground">
          My<br /><span className="italic">Projects</span>
        </h2>
      </div>

      <div className="grid md:grid-cols-2">
        {PROJECTS.map((project) => (
          <article
            key={project.id}
            className={`bg-background group cursor-pointer transition-colors duration-300 border-b border-border md:border-b-0 pb-6 md:pb-0 ${active === project.id ? "bg-card" : "hover:bg-card"}`}
            onMouseEnter={() => setActive(project.id)}
            onMouseLeave={() => setActive(null)}
          >
            {/* Image */}
            <div className="overflow-hidden bg-muted h-56 relative">
              <img
                src={seriesShelf}
                alt={project.title}
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105 opacity-70 group-hover:opacity-90"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a0a]/60 to-transparent" />
              <span className="absolute top-4 right-4 font-['Geist_Mono'] text-xs text-foreground/60 bg-[#0a0a0a]/60 px-2 py-1">
                {project.year}
              </span>
            </div>

            {/* Content */}
            <div className="p-6 md:p-8">
              <div className="flex items-start justify-between mb-3">
                <span className="font-['Geist_Mono'] text-xs text-primary tracking-widest uppercase">
                  {project.id}
                </span>
                <span className="font-['Geist_Mono'] text-xs text-muted-foreground">
                  {project.category}
                </span>
              </div>

              <h3 className="font-['Playfair_Display'] font-bold text-2xl text-foreground mb-3 group-hover:text-primary transition-colors duration-200">
                {project.title}
              </h3>

              <p className="font-['DM_Sans'] text-sm text-muted-foreground leading-relaxed mb-4">
                {project.description}
              </p>

              <div className="flex items-center justify-between">
                <div className="flex flex-wrap gap-2">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className="font-['Geist_Mono'] text-xs text-muted-foreground border border-border px-2 py-0.5"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
                <a
                  href={project.link}
                  className="text-muted-foreground group-hover:text-primary transition-colors ml-4 shrink-0"
                  aria-label={`Open ${project.title}`}
                >
                  <ExternalLink size={16} />
                </a>
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

function About() {
  return (
    <section id="about" className="py-24 px-6 md:px-10 max-w-7xl mx-auto border-t border-border">
      <div className="grid md:grid-cols-[1fr_1.5fr] gap-16 items-start">
        {/* Left */}
        <div className="md:sticky md:top-24">
          <span className="font-['Geist_Mono'] text-xs text-primary tracking-widest uppercase block mb-4">About</span>
          <div className="relative overflow-hidden bg-muted aspect-[4/5]">
            <img
                src={portraitImg}               
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105 opacity-70 group-hover:opacity-90"
              />
          </div>
        </div>

        {/* Right */}
        <div className="flex flex-col gap-8">
          <h2 className="font-['Playfair_Display'] font-black text-4xl md:text-5xl leading-tight text-foreground">
            A dreamer with a builder's mindset
          </h2>

          <div className="font-['DM_Sans'] font-light text-base leading-loose text-muted-foreground space-y-5">
            <p>
              I am a computer science student focused on building clean, efficient, and data-driven
               applications. Whether architecting full-stack web solutions or diving into backend
                structures, I enjoy bridging the gap between smooth user experiences and solid
                 underlying code.
            </p>
            <p>
              Currently focusing on <span className="text-foreground font-medium">Academic</span>,{" "} while expanding my practical 
               <span className="text-foreground font-medium"> development</span>,{" "} toolkit. Most recently, I engineered <span className="text-foreground font-medium">SeriesShelf</span>,{" "}, a custom management
                platform for web series and movies, focusing heavily on 
                 structured database management.
            </p>
            <p>
              When I'm not developing web apps, I spend my time exploring data structures and
               algorithms in C++ for competitive programming, building standalone desktop utilities
                using Java, or analyzing statistical models and signal processing in MATLAB.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

function Skills() {
  const [hovered, setHovered] = useState<string | null>(null);

  return (
    <section id="skills" className="py-24 px-6 md:px-10 max-w-7xl mx-auto border-t border-border">
      <div className="flex items-baseline justify-between mb-12">
        <h2 className="font-['Playfair_Display'] font-black text-5xl md:text-6xl text-foreground">
          Skills &<br /><span className="italic">Tools</span>
        </h2>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4">
        {SKILLS.map((group) => (
          <div key={group.category} className="bg-background p-6 md:p-8 border-b border-border md:border-b-0"> 
            <div className="font-['Geist_Mono'] text-xs text-primary tracking-widest uppercase mb-6">
              {group.category}
            </div>
            <ul className="space-y-3">
              {group.items.map((item) => (
                <li
                  key={item}
                  onMouseEnter={() => setHovered(item)}
                  onMouseLeave={() => setHovered(null)}
                  className={`font-['DM_Sans'] text-sm transition-colors duration-150 cursor-default ${
                    hovered === item ? "text-primary" : "text-foreground"
                  }`}
                >
                  <span className="font-['Geist_Mono'] text-muted-foreground mr-2 text-xs">→</span>
                  {item}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}

function Contact() {
  const [copied, setCopied] = useState(false);
  const email = "ankit27522@gmail.com";

  const copy = () => {
    navigator.clipboard.writeText(email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <section id="contact" className="py-24 px-6 md:px-10 max-w-7xl mx-auto border-t border-border">
      <div className="max-w-3xl">
        <span className="font-['Geist_Mono'] text-xs text-primary tracking-widest uppercase block mb-4">
          Get in Touch
        </span>
        <h2 className="font-['Playfair_Display'] font-black text-5xl md:text-7xl leading-[0.9] text-foreground mb-10">
          Let's make<br /><span className="italic">something</span><br />together.
        </h2>
        <p className="font-['DM_Sans'] font-light text-muted-foreground text-lg leading-relaxed mb-10 max-w-xl">
          Looking for upcoming software engineering internships and full-stack developer opportunities.
          Always open to collaborating on full-stack web applications, open-source projects, or discussing complex algorithmic challenges.
        </p>

        <div className="flex flex-col sm:flex-row gap-4">
          <button
            onClick={copy}
            className="font-['Geist_Mono'] text-sm tracking-wider flex items-center gap-3 bg-primary text-primary-foreground px-6 py-4 hover:bg-foreground transition-colors duration-200"
          >
            <Mail size={16} />
            {copied ? "Copied!" : email}
          </button>

          <a
            href="https://linkedin.com/in/ankit-kumar-b84889347/"
            target="_blank"
            rel="noreferrer"
            className="font-['Geist_Mono'] text-sm tracking-wider flex items-center gap-3 border border-border text-foreground px-6 py-4 hover:border-primary hover:text-primary transition-colors duration-200 group"
          >
            <Linkedin size={16} />
            LinkedIn
            <ArrowUpRight size={14} className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
          </a>
        </div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="border-t border-border px-6 md:px-10 py-8 max-w-7xl mx-auto">
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <span className="font-['Geist_Mono'] text-xs text-muted-foreground">
          Built with Love by Ankit
        </span>
        <div className="flex gap-5">
          {[
            { icon: Github, href: "https://github.com/ankit27522-hash", label: "GitHub" },
            { icon: Linkedin, href: "https://linkedin.com/in/ankit-kumar-b84889347/", label: "LinkedIn" },
            { icon: Mail, href: "https://mail.google.com/mail/u/0/#inbox?compose=GTvVlcSGMSwrHpWhtVHwrmjPXXXQXpmNVzRfMsjDlbQVnxdcldpXvLTkwDKDchHhDSFhjxdHPxwQV", label: "Email" },
          ].map(({ icon: Icon, href, label }) => (
            <a
              key={label}
              href={href}
              target={href.startsWith("mailto") ? undefined : "_blank"}
              rel="noreferrer"
              aria-label={label}
              className="text-muted-foreground hover:text-primary transition-colors"
            >
              <Icon size={15} />
            </a>
          ))}
        </div>
      </div>
    </footer>
  );
}

export default function App() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <div className="bg-background text-foreground min-h-screen font-['DM_Sans']">
      <Nav menuOpen={menuOpen} setMenuOpen={setMenuOpen} />
      <main>
        <Hero />
        <Work />
        <About />
        <Skills />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
