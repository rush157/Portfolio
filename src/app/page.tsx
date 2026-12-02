"use client";

import { useCallback, useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import Image from "next/image";
import { ArrowDown, ArrowDownRight, ArrowLeft, ArrowUpRight, Asterisk, Github, Linkedin, Menu, Plus, X } from "lucide-react";

type PortfolioProject = { number: string; name: string; subtitle: string; category: string; year: string; tone: string; repo: string; description: string; details: string[]; stack: string[]; mark: string; symbol: string };

const projects: PortfolioProject[] = [
  {
    number: "01", name: "Talki", subtitle: "A learning buddy that speaks your language.", category: "AI · LANGUAGE LEARNING", year: "PERSONAL PROJECT", tone: "talki", repo: "https://github.com/rush157/TALKI",
    description: "A multilingual learning companion that makes practising a new language feel like talking to a friend. Learners can switch between easy conversation, playful roleplay and structured lessons, with helpful tools close at hand.",
    details: ["AI-powered conversational learning", "Casual chat and roleplay scenarios", "Lessons, quizzes and translation", "Pronunciation help and a word of the day"],
    stack: ["Python", "Streamlit", "Gemini API", "Translation libraries"], mark: "hola!", symbol: "✳"
  },
  {
    number: "02", name: "OUN", subtitle: "Health resources, within reach.", category: "WEB · ACCESSIBILITY", year: "PERSONAL PROJECT", tone: "oun", repo: "https://github.com/rush157/OUN--Healthcare",
    description: "A multilingual health resource finder for discovering nearby hospitals, clinics, pharmacies, blood banks and health camps, with location-based distance insights.",
    details: ["Search across multiple kinds of health resources", "Nearby discovery and distance calculation", "A multilingual, responsive interface"],
    stack: ["Next.js", "React", "TypeScript"], mark: "care,\nwithout borders", symbol: "◎"
  },
  {
    number: "03", name: "FitPilot", subtitle: "Fitness and wellness, with a little more direction.", category: "WELLNESS · TRACKING", year: "PERSONAL PROJECT", tone: "fitpilot", repo: "https://github.com/rush157/FitPilot-main",
    description: "A fitness and wellness application concept for exploring more personal, approachable health guidance.",
    details: ["An AI-supported fitness and wellness experience", "A calm interface for everyday movement", "A product direction centred on personal guidance"],
    stack: ["React", "TypeScript", "Gemini API"], mark: "move\nyour way", symbol: "◒"
  },
];

const roles = [
  { title: "Vice President", place: "Rotaract SPEC · RID-3150", text: "Leadership, club coordination, event organisation and community activity.", side: "LEADERSHIP / COMMUNITY" },
  { title: "President", place: "ALBEDO Radio Club", text: "Guiding creative initiatives, communications, content and team activities.", side: "CREATIVE / COMMUNICATION" },
  { title: "Core Member", place: "Student Council", text: "Supporting student activities, event coordination and campus engagement.", side: "CAMPUS / COLLABORATION" },
];

const experiences: Array<{ title: string; place: string; period?: string; logo: string; description?: string; skills?: string[] }> = [
  { title: "AI Developer Intern", place: "Viswam AI", period: "MAY 2025 — NOVEMBER 2025", logo: "/viswam-ai.png", description: "Collaborated with an open-source team to deploy AI models and contribute to a chatbot interface built with Streamlit and Hugging Face.", skills: ["Streamlit", "Hugging Face", "Visual Studio"] },
  { title: "Content Writer Intern", place: "Kshitiksha Foundation", logo: "/kshitiksha-foundation.png" },
];

const certifications = [
  { name: "Oracle Cloud Infrastructure Foundations", source: "Oracle Network Academy" },
  { name: "Python Essentials 1 & 2", source: "Cisco Networking Academy" },
  { name: "Mastering Python", source: "Infosys Springboard" },
];

const toolkit = {
  "Code": ["Python", "Java", "C", "SQL", "JavaScript", "TypeScript"],
  "Web": ["HTML", "CSS", "React", "Next.js", "Streamlit"],
  "AI / ML": ["Machine Learning", "Deep Learning", "NLP", "AI applications"],
  "Tools": ["Git", "GitHub", "VS Code", "Gemini API"],
};

function Intro({ done }: { done: () => void }) {
  const reduce = useReducedMotion();
  useEffect(() => { const timer = window.setTimeout(done, reduce ? 120 : 5800); return () => window.clearTimeout(timer); }, [done, reduce]);
  return <motion.div className="intro" initial={{ opacity: 1 }} exit={{ opacity: 0 }} transition={reduce ? { duration: .15 } : { duration: 1.7, ease: [.76, 0, .24, 1] }}>
    <div className="intro-top"><span>INDEPENDENT THINKER<br/>IN PROGRESS</span><button onClick={done}>SKIP INTRO <ArrowUpRight size={13}/></button></div>
    <div className="intro-stage">
      <motion.div className="intro-name" initial={{ scale: 1, opacity: 1 }} animate={{ scale: 1, opacity: 1, y: reduce ? 0 : [0, -3, 0] }} exit={reduce ? { opacity: 0 } : { scale: 4.2, opacity: 0, filter: "blur(12px)" }} transition={{ y: reduce ? { duration: .01 } : { duration: 7.2, repeat: Infinity, ease: "easeInOut" }, scale: { duration: 1.55, ease: [.62, .02, .34, 1] }, opacity: { duration: 1.5, ease: "easeIn" }, filter: { duration: 1.5 } }}>
        <motion.span initial={reduce ? false : { y: "110%" }} animate={{ y: 0 }} transition={{ duration: reduce ? .01 : .95, ease: [.22, 1, .36, 1], delay: reduce ? 0 : .15 }}>RUSHITHA</motion.span>
        <motion.span initial={reduce ? false : { y: "110%" }} animate={{ y: 0 }} transition={{ duration: reduce ? .01 : .95, ease: [.22, 1, .36, 1], delay: reduce ? 0 : .3 }}>KONCHADA<span className="coral">.</span></motion.span>
      </motion.div>
      <motion.div className="intro-portrait" initial={reduce ? false : { opacity: 0, scale: .96, y: 8 }} animate={{ opacity: 1, scale: 1, y: reduce ? 0 : [0, -2, 0] }} exit={reduce ? { opacity: 0 } : { opacity: 0, scale: .88, filter: "blur(5px)" }} transition={{ opacity: { duration: .8, delay: reduce ? 0 : .35 }, scale: { duration: 1.1, ease: [.22, 1, .36, 1] }, y: reduce ? { duration: .01 } : { duration: 7.2, repeat: Infinity, ease: "easeInOut" }, filter: { duration: 1.45 } }}>
        <Image src="/intro-headshot.jpeg" alt="Rushitha Konchada" fill priority sizes="(max-width: 650px) 118px, 260px" />
      </motion.div>
    </div>
    <div className="intro-foot"><span>BUILDING IDEAS<br/>INTO EXPERIENCES.</span><span>PORTFOLIO · 2026</span></div>
  </motion.div>;
}

function Nav({ active }: { active: string }) {
  const [open, setOpen] = useState(false);
  const items = [["About", "about"], ["Education", "education"], ["Work", "work"], ["Experience", "experience"], ["Beyond the code", "beyond"], ["Highlights", "highlights"], ["Contact", "contact"]];
  return <header className="nav"><a className="wordmark" href="#top" aria-label="Rushitha Konchada, home">RK<span>®</span></a>
    <nav className={open ? "nav-links open" : "nav-links"}>{items.map(([label, id], i) => <a className={active === id ? "active" : ""} key={id} href={`#${id}`} onClick={() => setOpen(false)}><span>0{i + 1}</span>{label}</a>)}</nav>
    <a className="nav-hello" href="#contact">LET’S TALK <ArrowUpRight size={14}/></a>
    <button className="menu-toggle" aria-label={open ? "Close menu" : "Open menu"} onClick={() => setOpen(!open)}>{open ? <X/> : <Menu/>}</button>
  </header>;
}

function SectionTag({ n, children }: { n: string; children: React.ReactNode }) { return <div className="section-tag"><span>{n}</span><span className="tag-line"/><span>{children}</span></div>; }

export default function Home() {
  const [intro, setIntro] = useState(true);
  const [selected, setSelected] = useState<number | null>(null);
  const [skill, setSkill] = useState<keyof typeof toolkit>("Code");
  const [active, setActive] = useState("top");
  const reduce = useReducedMotion();
  const finishIntro = useCallback(() => setIntro(false), []);

  useEffect(() => {
    const sections = ["top", "about", "work", "education", "experience", "beyond", "toolkit", "highlights", "contact"].map(id => document.getElementById(id)).filter(Boolean) as HTMLElement[];
    const obs = new IntersectionObserver(entries => entries.forEach(e => { if (e.isIntersecting) setActive(e.target.id); }), { rootMargin: "-35% 0px -55% 0px" });
    sections.forEach(el => obs.observe(el));
    const reveal = new IntersectionObserver(entries => entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add("revealed"); reveal.unobserve(e.target); } }), { threshold: .12 });
    document.querySelectorAll(".reveal").forEach(el => reveal.observe(el));
    return () => { obs.disconnect(); reveal.disconnect(); };
  }, []);

  useEffect(() => {
    if (reduce) return;
    const about = document.querySelector<HTMLElement>(".about");
    if (!about) return;
    let frame = 0;
    const update = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const rect = about.getBoundingClientRect();
        const progress = Math.max(0, Math.min(1, (window.innerHeight - rect.top) / (window.innerHeight + rect.height)));
        about.style.setProperty("--about-rotation", `${(progress - .5) * 22}deg`);
        about.style.setProperty("--about-visual-opacity", `${.12 + Math.sin(progress * Math.PI) * .48}`);
      });
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => { cancelAnimationFrame(frame); window.removeEventListener("scroll", update); window.removeEventListener("resize", update); };
  }, [reduce]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") setSelected(null); };
    window.addEventListener("keydown", onKey);
    document.body.style.overflow = selected !== null || intro ? "hidden" : "";
    return () => { window.removeEventListener("keydown", onKey); document.body.style.overflow = ""; };
  }, [selected, intro]);

  return <>
    <AnimatePresence>{intro && <Intro done={finishIntro}/>}</AnimatePresence>
    <Nav active={active}/>
    <main id="top">
      <section className="hero" aria-label="Introduction">
        <div className="hero-top"><span>CS UNDERGRAD · AI & MACHINE LEARNING</span><span className="availability"><i/> SEEKING SOFTWARE / AI ROLES</span></div>
        <div className="hero-heading"><div className="hero-kicker"><Asterisk size={22}/><span>CURIOUS BY NATURE.<br/>BUILDER BY INSTINCT.</span></div><h1>Ideas into<br/><em>experiences</em><b>.</b></h1><div className="orbit" aria-hidden="true"><div className="orbit-ring"><span>✳</span></div><div className="orbit-core">RK</div><span className="orbit-caption">MADE WITH<br/>CURIOSITY</span></div></div>
        <div className="hero-bottom"><p>I’m Rushitha — a computer science student exploring the space between <strong>software, AI, and creative problem-solving.</strong> I like turning curious questions into thoughtful things people can use.</p><div className="hero-actions"><a className="button button-dark" href="#work">EXPLORE MY WORK <ArrowDownRight size={17}/></a><a className="button button-text" href="#contact">LET’S CONNECT <ArrowUpRight size={17}/></a></div><div className="hero-social"><span>FIND ME ELSEWHERE</span><a href="https://www.linkedin.com/in/rushitha-konchada-87a7532a7/" target="_blank" rel="noreferrer" aria-label="Rushitha on LinkedIn"><Linkedin size={19}/></a><a href="https://github.com/rush157" target="_blank" rel="noreferrer" aria-label="Rushitha on GitHub"><Github size={19}/></a></div></div>
        <a href="#about" className="scroll-cue"><span>SCROLL TO EXPLORE</span><ArrowDown size={15}/></a>
        <span className="hero-index">01 — 08</span>
      </section>

      <section className="about section-pad" id="about">
        <SectionTag n="01">A LITTLE ABOUT ME</SectionTag>
        <div className="about-main"><div className="about-head reveal"><div className="about-visual" aria-hidden="true"><span/><i/><b/></div><h2>Part logic.<br/>Part <em>what if?</em></h2><span className="about-sticker">CURRENTLY COLLECTING NEW QUESTIONS <Asterisk size={16}/></span></div>
          <div className="about-copy reveal"><p className="lead">I’m a CS undergraduate specialising in AI & Machine Learning — drawn to technology that makes everyday life a little more interesting, useful, or human.</p><p>I enjoy building applications, exploring new tools, writing, organising events and bringing people together around an idea. I learn by making: starting with a question, following the rabbit hole, and seeing what takes shape.</p><div className="about-facts"><div><span>01 / STUDYING</span><strong>B.Tech · CSE<br/>AI & Machine Learning</strong></div><div><span>02 / COLLEGE</span><strong>St. Peter’s Engineering<br/>College</strong></div></div></div></div>
        <div className="about-note reveal"><span>AN OPEN TAB IN MY BRAIN</span><div>“Could this be more intuitive?” <span>↗</span></div><small>Usually followed by 14 new tabs.</small></div>
      </section>

      <section className="education section-pad" id="education"><SectionTag n="02">EDUCATION</SectionTag><div className="education-card reveal"><span className="education-years">2023 <i>—</i> 2027</span><div><h2>B.Tech <em>in CSE.</em></h2><p>Computer Science and Engineering, specialising in Artificial Intelligence and Machine Learning.</p><span>ST. PETER’S ENGINEERING COLLEGE</span></div><span className="education-mark">AI<br/><b>×</b><br/>ML</span></div></section>

      <section className="work section-pad" id="work">
        <SectionTag n="03">SELECTED WORK</SectionTag>
        <div className="work-title reveal"><h2>Things I’ve<br/><em>put into the world.</em></h2><span>THREE STARTING POINTS<br/>FOR WHAT’S NEXT <ArrowDownRight size={20}/></span></div>
        <div className="projects">{projects.map((p, i) => <article key={p.name} className={`project reveal project-${p.tone}`}>
          <button className={`project-art ${p.tone}`} onClick={() => setSelected(i)} aria-label={`Open ${p.name} project details`}><div className="art-meta"><span>{p.category}</span><span>({p.number})</span></div><div className="art-composition"><span className="art-mark">{p.mark.split("\n").map((line, j) => <span key={j}>{line}</span>)}</span><span className="art-symbol">{p.symbol}</span>{p.tone === "talki" && <span className="art-orbit orbit-a">hola</span>}{p.tone === "talki" && <span className="art-orbit orbit-b">你好</span>}{p.tone === "oun" && <span className="oun-sun">+</span>}{p.tone === "fitpilot" && <span className="fit-orb"/>}</div><span className="art-open">OPEN PROJECT <ArrowUpRight size={16}/></span></button>
          <div className="project-info"><div><span className="project-number">{p.number} / {p.year}</span><h3>{p.name}</h3><p>{p.subtitle}</p></div><button className="round-arrow" onClick={() => setSelected(i)} aria-label={`View ${p.name}`}><ArrowUpRight size={19}/></button></div>
          <div className="project-stack">{p.stack.map(s => <span key={s}>{s}</span>)}</div>
        </article>)}</div>
      </section>

      <section className="experience section-pad" id="experience">
        <SectionTag n="04">EXPERIENCE</SectionTag>
        <div className="experience-intro reveal"><h2>Learning<br/>by <em>doing.</em></h2><p>Two internships across AI development and content writing.</p></div>
        <div className="experience-list">{experiences.map((job, i) => <article className="experience-card reveal" key={job.place}><div className="experience-logo"><Image src={job.logo} alt={`${job.place} logo`} width={112} height={112}/></div><div className="experience-details"><span className="role-side">INTERNSHIP · 0{i + 1}</span><h3>{job.title}</h3><strong>{job.place}</strong>{job.description && <p>{job.description}</p>}{job.skills && <div className="experience-skills">{job.skills.map(s => <span key={s}>{s}</span>)}</div>}</div>{job.period && <span className="experience-period">{job.period}</span>}</article>)}</div>
      </section>

      <section className="leadership section-pad" id="beyond">
        <SectionTag n="05">BEYOND THE CODE</SectionTag>
        <div className="leadership-title reveal"><h2>Good things<br/>happen <em>together.</em></h2><p>Some of my favourite work happens off-screen: helping a team find its rhythm, making space for an idea, and bringing an event to life.</p></div>
        <div className="roles">{roles.map((r, i) => <article key={r.title} className="role reveal"><span className="role-index">0{i + 1}</span><div><span className="role-side">{r.side}</span><h3>{r.title}</h3><span className="role-place">{r.place}</span></div><p>{r.text}</p><ArrowUpRight className="role-arrow" size={20}/></article>)}</div>
        <div className="creative-strip reveal"><span className="creative-star">✳</span><div><span>ALSO IN THE MIX</span><p>Membership direction · Content writing · Event planning · Team coordination</p></div><span className="creative-end">AND A FEW OPEN TABS…</span></div>
      </section>

      <section className="toolkit section-pad" id="toolkit">
        <SectionTag n="06">MY TOOLKIT</SectionTag>
        <div className="toolkit-layout"><div className="toolkit-head reveal"><h2>Tools for<br/><em>the curious.</em></h2><p>A growing set of tools I reach for while learning, experimenting and making things.</p></div><div className="toolkit-board reveal"><div className="tool-tabs" role="tablist" aria-label="Skill categories">{Object.keys(toolkit).map(k => <button role="tab" aria-selected={skill === k} className={skill === k ? "selected" : ""} key={k} onClick={() => setSkill(k as keyof typeof toolkit)}>{k}<ArrowUpRight size={13}/></button>)}</div><div className="skill-cloud" key={skill}>{toolkit[skill].map((item, i) => <motion.span initial={reduce ? false : { opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * .045 }} key={item}>{item}</motion.span>)}</div><div className="tool-foot"><span>IN CONSTANT DEVELOPMENT</span><span>SELECT A CATEGORY ↗</span></div></div></div>
      </section>

      <section className="highlights section-pad" id="highlights"><SectionTag n="07">MILESTONES & CERTIFICATIONS</SectionTag><div className="highlight-title reveal"><h2>Twenty-four hours.<br/><em>One big learning curve.</em></h2><p>A student hackathon at St. Peter’s Engineering College — a day spent thinking, building, and learning alongside other students.</p></div><article className="hackathon-feature reveal"><div className="hackathon-photo"><Image src="/hackathon-team.jpeg" alt="Rushitha and teammates working together at the St. Peter’s Engineering College hackathon" width={1280} height={853} sizes="(max-width: 800px) 100vw, 58vw"/><span>ON THE FLOOR · MID-BUILD</span></div><div className="hackathon-caption"><span>01 / HACKATHON</span><strong>24-hour student hackathon</strong><p>St. Peter’s Engineering College</p><div className="hackathon-stamp"><b>24</b><span>HOURS<br/>OF MAKING</span></div></div></article><div className="certification-heading"><span>02 / CERTIFICATIONS</span><span>COMPLETED</span></div><div className="certification-list">{certifications.map((cert, i) => <article className="certification reveal" key={cert.name}><span className="cert-number">0{i + 1}</span><div><h3>{cert.name}</h3><p>{cert.source}</p></div><ArrowUpRight size={18}/></article>)}</div></section>

      <section className="creative section-pad"><div className="creative-top"><span>FIELD NOTES · VOL. 01</span><span>A LIFE OUTSIDE THE IDE</span></div><div className="creative-grid"><div className="creative-word reveal"><span className="creative-number">[ A FEW OF MY FAVOURITE THINGS ]</span><h2>More than<br/>one <em>channel.</em></h2><p>Writing words. Finding a story. Making a room feel alive. Following an idea just to see where it goes.</p></div><div className="collage reveal"><div className="collage-card collage-one"><span>ON AIR</span><b>◉</b><small>ALBEDO RADIO CLUB</small></div><div className="collage-card collage-two"><span>FIELD NOTE 008</span><div>MAKE<br/>ROOM FOR<br/>WONDER<span>✳</span></div><small>THOUGHTS IN PROGRESS</small></div><div className="collage-card collage-three"><span>ALWAYS CURIOUS</span><div>✦</div><small>LET THE STORY UNFOLD</small></div><span className="collage-asterisk">✳</span></div></div><div className="creative-bottom"><span>CONTENT · RADIO · EVENTS · STORIES · NEW IDEAS</span><span>COLLECT MOMENTS, TOO. <ArrowUpRight size={13}/></span></div></section>

      <section className="resume section-pad"><div className="resume-left"><span>THE PRACTICAL PART</span><h2>Want the<br/><em>one-pager?</em></h2><p>A concise overview of my education, experience, projects and skills.</p><div className="resume-actions"><a href="/resume.pdf" target="_blank" rel="noreferrer" className="button button-dark">VIEW RESUME <ArrowUpRight size={16}/></a><a href="/resume.pdf" download="Rushitha_Konchada_Resume.pdf" className="button button-text">DOWNLOAD PDF <ArrowDown size={15}/></a></div></div><div className="resume-paper"><div className="paper-top"><span>RK / CV</span><span>2023—2027</span></div><div className="paper-monogram">RK</div><div className="paper-lines"><i/><i/><i/></div><span className="paper-caption">EDUCATION · EXPERIENCE · PROJECTS</span><div className="paper-stamp">OPEN<br/>PDF ↗</div></div></section>

      <section className="contact section-pad" id="contact"><SectionTag n="08">YOUR TURN</SectionTag><div className="contact-main"><div className="contact-heading reveal"><span>HAVE SOMETHING INTERESTING IN MIND?</span><h2>Let’s make<br/><em>it happen.</em><b>↗</b></h2></div><div className="contact-actions reveal"><p>For opportunities, collaborations, and conversations that start with “what if?”</p><a className="email-button" href="mailto:rushithakonchada1575@gmail.com">RUSHITHAKONCHADA1575@GMAIL.COM <ArrowUpRight size={16}/></a><div className="contact-social"><a href="https://www.linkedin.com/in/rushitha-konchada-87a7532a7/" target="_blank" rel="noreferrer"><Linkedin size={16}/> LINKEDIN <ArrowUpRight size={13}/></a><a href="https://github.com/rush157" target="_blank" rel="noreferrer"><Github size={16}/> GITHUB <ArrowUpRight size={13}/></a></div><a href="/resume.pdf" className="contact-resume">RESUME PDF <ArrowDown size={14}/></a></div></div><div className="contact-scribble">GOOD IDEAS<br/>START SOMEWHERE <Asterisk size={24}/></div></section>
    </main>
    <footer className="footer"><a className="wordmark" href="#top">RK<span>®</span></a><span>MADE WITH CURIOSITY · © 2026 RUSHITHA KONCHADA</span><a href="#top">BACK TO TOP <ArrowUpRight size={13}/></a></footer>
    <AnimatePresence>{selected !== null && <motion.div className="modal-backdrop" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setSelected(null)}><motion.section className={`project-modal ${projects[selected].tone}`} initial={{ y: 40, opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ y: 25, opacity: 0 }} onClick={e => e.stopPropagation()} role="dialog" aria-modal="true" aria-label={`${projects[selected].name} project details`}><button className="modal-close" onClick={() => setSelected(null)} aria-label="Close project details"><X/></button><div className={`modal-art ${projects[selected].tone}`}><span>{projects[selected].category}</span><strong>{projects[selected].mark.split("\n").map((line, j) => <span key={j}>{line}</span>)}</strong><i>{projects[selected].symbol}</i></div><div className="modal-content"><span className="project-number">PROJECT {projects[selected].number} · {projects[selected].year}</span><h2>{projects[selected].name}</h2><p>{projects[selected].description}</p><h3>WHAT IT EXPLORES</h3><ul>{projects[selected].details.map(d => <li key={d}><Plus size={13}/>{d}</li>)}</ul><h3>BUILT WITH</h3><div className="modal-stack">{projects[selected].stack.map(t => <span key={t}>{t}</span>)}</div><div className="project-links"><a href={projects[selected].repo} target="_blank" rel="noreferrer"><Github size={16}/> VIEW REPOSITORY <ArrowUpRight size={13}/></a></div><button className="modal-back" onClick={() => setSelected(null)}><ArrowLeft size={16}/> BACK TO ALL WORK</button></div></motion.section></motion.div>}</AnimatePresence>
  </>;
}
