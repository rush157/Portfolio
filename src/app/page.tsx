"use client";

import { useCallback, useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowDown, ArrowDownRight, ArrowLeft, ArrowRight, ArrowUpRight, Asterisk, Check, Github, Linkedin, Menu, MoveUpRight, Plus, Sparkles, X } from "lucide-react";

const projects = [
  {
    number: "01", name: "Talki", subtitle: "A learning buddy that speaks your language.", category: "AI · LANGUAGE LEARNING", year: "PERSONAL PROJECT", tone: "talki",
    description: "A multilingual learning companion that makes practising a new language feel like talking to a friend. Learners can switch between easy conversation, playful roleplay and structured lessons, with helpful tools close at hand.",
    details: ["AI-powered conversational learning", "Casual chat and roleplay scenarios", "Lessons, quizzes and translation", "Pronunciation help and a word of the day"],
    stack: ["Python", "Streamlit", "Gemini API", "Translation libraries"], mark: "hola!", symbol: "✳"
  },
  {
    number: "02", name: "OUN", subtitle: "Health resources, within reach.", category: "WEB · ACCESSIBILITY", year: "PERSONAL PROJECT", tone: "oun",
    description: "A multilingual resource finder designed to make health information easier to discover and access. OUN explores how a clear, welcoming web experience can help people get closer to the resources they need.",
    details: ["A focused resource discovery experience", "Multilingual-first product direction", "Responsive, modern web interface"],
    stack: ["Next.js", "React", "TypeScript"], mark: "care,\nwithout borders", symbol: "◎"
  },
  {
    number: "03", name: "FitPilot", subtitle: "A little more direction for feeling good.", category: "AI · WELLNESS CONCEPT", year: "CONCEPT", tone: "fitpilot",
    description: "An AI fitness and wellness assistant concept exploring how personalised guidance can make everyday movement and healthy habits feel more approachable. A friendly starting point for a more thoughtful fitness companion.",
    details: ["Personalised fitness guidance concept", "Wellness support with a human tone", "Exploration of AI-assisted experiences"],
    stack: ["AI concept", "Product thinking", "Wellness"], mark: "move\nyour way", symbol: "◒"
  },
];

const roles = [
  { title: "Vice President", place: "Rotaract SPEC · RID-3150", text: "Leadership, club coordination, event organisation and community activity.", side: "LEADERSHIP / COMMUNITY" },
  { title: "President", place: "ALBEDO Radio Club", text: "Guiding creative initiatives, communications, content and team activities.", side: "CREATIVE / COMMUNICATION" },
  { title: "Core Member", place: "Student Council", text: "Supporting student activities, event coordination and campus engagement.", side: "CAMPUS / COLLABORATION" },
];

const toolkit = {
  "Code": ["Python", "Java", "C", "SQL", "JavaScript", "TypeScript"],
  "Web": ["HTML", "CSS", "React", "Next.js", "Streamlit"],
  "AI / ML": ["Machine Learning", "Deep Learning", "NLP", "AI applications"],
  "Tools": ["Git", "GitHub", "VS Code", "Gemini API"],
};

function Intro({ done }: { done: () => void }) {
  const reduce = useReducedMotion();
  const [skip, setSkip] = useState(false);
  useEffect(() => { const timer = window.setTimeout(done, reduce ? 120 : 1800); return () => window.clearTimeout(timer); }, [done, reduce]);
  return <AnimatePresence>{!skip && <motion.div className="intro" initial={{ y: 0 }} exit={{ y: "-100%" }} transition={{ duration: .8, ease: [.76, 0, .24, 1] }}>
    <div className="intro-top"><span>INDEPENDENT THINKER<br/>IN PROGRESS</span><button onClick={() => { setSkip(true); done(); }}>SKIP INTRO <ArrowUpRight size={13}/></button></div>
    <div className="intro-name"><motion.span initial={{ y: "110%" }} animate={{ y: 0 }} transition={{ duration: .7, delay: .15 }}>RUSHITHA</motion.span><motion.span initial={{ y: "110%" }} animate={{ y: 0 }} transition={{ duration: .7, delay: .3 }}>KONCHADA<span className="coral">.</span></motion.span></div>
    <div className="intro-foot"><span>BUILDING IDEAS<br/>INTO EXPERIENCES.</span><span>PORTFOLIO · 2026</span></div>
  </motion.div>}</AnimatePresence>;
}

function Nav({ active }: { active: string }) {
  const [open, setOpen] = useState(false);
  const items = [["About", "about"], ["Work", "work"], ["Experience", "experience"], ["Beyond the code", "beyond"], ["Contact", "contact"]];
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
  const [copied, setCopied] = useState(false);
  const reduce = useReducedMotion();
  const finishIntro = useCallback(() => setIntro(false), []);

  useEffect(() => {
    const sections = ["top", "about", "work", "experience", "beyond", "contact"].map(id => document.getElementById(id)).filter(Boolean) as HTMLElement[];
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

  const copyEmail = async () => {
    try { await navigator.clipboard.writeText("your.email@example.com"); setCopied(true); window.setTimeout(() => setCopied(false), 1600); } catch { window.location.href = "mailto:your.email@example.com"; }
  };

  return <>
    {intro && <Intro done={finishIntro}/>}
    <Nav active={active}/>
    <main id="top">
      <section className="hero" aria-label="Introduction">
        <div className="hero-top"><span>CS UNDERGRAD · AI & MACHINE LEARNING</span><span className="availability"><i/> OPEN TO INTERESTING OPPORTUNITIES</span></div>
        <div className="hero-heading"><div className="hero-kicker"><Asterisk size={22}/><span>CURIOUS BY NATURE.<br/>BUILDER BY INSTINCT.</span></div><h1>Ideas into<br/><em>experiences</em><b>.</b></h1><div className="orbit" aria-hidden="true"><div className="orbit-ring"><span>✳</span></div><div className="orbit-core">RK</div><span className="orbit-caption">MADE WITH<br/>CURIOSITY</span></div></div>
        <div className="hero-bottom"><p>I’m Rushitha — a computer science student exploring the space between <strong>software, AI, and creative problem-solving.</strong> I like turning curious questions into thoughtful things people can use.</p><div className="hero-actions"><a className="button button-dark" href="#work">EXPLORE MY WORK <ArrowDownRight size={17}/></a><a className="button button-text" href="#contact">LET’S CONNECT <ArrowUpRight size={17}/></a></div><div className="hero-social"><span>FIND ME ELSEWHERE</span><a href="#contact" aria-label="Add your LinkedIn profile link"><Linkedin size={16}/></a><a href="#contact" aria-label="Add your GitHub profile link"><Github size={16}/></a></div></div>
        <a href="#about" className="scroll-cue"><span>SCROLL TO EXPLORE</span><ArrowDown size={15}/></a>
        <span className="hero-index">01 — 07</span>
      </section>

      <section className="about section-pad" id="about">
        <SectionTag n="01">A LITTLE ABOUT ME</SectionTag>
        <div className="about-main"><div className="about-head reveal"><div className="about-visual" aria-hidden="true"><span/><i/><b/></div><h2>Part logic.<br/>Part <em>what if?</em></h2><span className="about-sticker">CURRENTLY COLLECTING NEW QUESTIONS <Asterisk size={16}/></span></div>
          <div className="about-copy reveal"><p className="lead">I’m a CS undergraduate specialising in AI & Machine Learning — drawn to technology that makes everyday life a little more interesting, useful, or human.</p><p>I enjoy building applications, exploring new tools, writing, organising events and bringing people together around an idea. I learn by making: starting with a question, following the rabbit hole, and seeing what takes shape.</p><div className="about-facts"><div><span>01 / STUDYING</span><strong>Computer Science<br/>AI & Machine Learning</strong></div><div><span>02 / INTO</span><strong>AI · Product · Creative code<br/>Good conversations</strong></div></div></div></div>
        <div className="about-note reveal"><span>AN OPEN TAB IN MY BRAIN</span><div>“Could this be more intuitive?” <span>↗</span></div><small>Usually followed by 14 new tabs.</small></div>
      </section>

      <section className="work section-pad" id="work">
        <SectionTag n="02">SELECTED WORK</SectionTag>
        <div className="work-title reveal"><h2>Things I’ve<br/><em>put into the world.</em></h2><span>THREE STARTING POINTS<br/>FOR WHAT’S NEXT <ArrowDownRight size={20}/></span></div>
        <div className="projects">{projects.map((p, i) => <article key={p.name} className={`project reveal project-${p.tone}`}>
          <button className={`project-art ${p.tone}`} onClick={() => setSelected(i)} aria-label={`Open ${p.name} project details`}><div className="art-meta"><span>{p.category}</span><span>({p.number})</span></div><div className="art-composition"><span className="art-mark">{p.mark.split("\n").map((line, j) => <span key={j}>{line}</span>)}</span><span className="art-symbol">{p.symbol}</span>{p.tone === "talki" && <span className="art-orbit orbit-a">hola</span>}{p.tone === "talki" && <span className="art-orbit orbit-b">你好</span>}{p.tone === "oun" && <span className="oun-sun">+</span>}{p.tone === "fitpilot" && <span className="fit-orb"/>}</div><span className="art-open">OPEN PROJECT <ArrowUpRight size={16}/></span></button>
          <div className="project-info"><div><span className="project-number">{p.number} / {p.year}</span><h3>{p.name}</h3><p>{p.subtitle}</p></div><button className="round-arrow" onClick={() => setSelected(i)} aria-label={`View ${p.name}`}><ArrowUpRight size={19}/></button></div>
          <div className="project-stack">{p.stack.map(s => <span key={s}>{s}</span>)}</div>
        </article>)}</div>
      </section>

      <section className="experience section-pad" id="experience">
        <SectionTag n="03">WORK IN PROGRESS</SectionTag>
        <div className="experience-layout"><div className="experience-heading reveal"><h2>Learning<br/>by <em>doing.</em></h2><p>Professional roles and internships will find their place here as I keep building. For now, the most meaningful work is happening in projects, campus life and the communities I’m part of.</p><span className="placeholder-chip"><i/> EXPERIENCE DETAILS · EDITABLE PLACEHOLDER</span></div>
          <div className="experience-empty reveal"><span className="empty-mark">↘</span><span>THE NEXT CHAPTER<br/>IS BEING WRITTEN</span><div className="empty-line"/><small>Internships · Collaborations · What’s next</small></div>
        </div>
      </section>

      <section className="leadership section-pad" id="beyond">
        <SectionTag n="04">BEYOND THE CODE</SectionTag>
        <div className="leadership-title reveal"><h2>Good things<br/>happen <em>together.</em></h2><p>Some of my favourite work happens off-screen: helping a team find its rhythm, making space for an idea, and bringing an event to life.</p></div>
        <div className="roles">{roles.map((r, i) => <article key={r.title} className="role reveal"><span className="role-index">0{i + 1}</span><div><span className="role-side">{r.side}</span><h3>{r.title}</h3><span className="role-place">{r.place}</span></div><p>{r.text}</p><ArrowUpRight className="role-arrow" size={20}/></article>)}</div>
        <div className="creative-strip reveal"><span className="creative-star">✳</span><div><span>ALSO IN THE MIX</span><p>Membership direction · Content writing · Event planning · Team coordination</p></div><span className="creative-end">AND A FEW OPEN TABS…</span></div>
      </section>

      <section className="toolkit section-pad" id="toolkit">
        <SectionTag n="05">MY TOOLKIT</SectionTag>
        <div className="toolkit-layout"><div className="toolkit-head reveal"><h2>Tools for<br/><em>the curious.</em></h2><p>A growing set of tools I reach for while learning, experimenting and making things.</p></div><div className="toolkit-board reveal"><div className="tool-tabs" role="tablist" aria-label="Skill categories">{Object.keys(toolkit).map(k => <button role="tab" aria-selected={skill === k} className={skill === k ? "selected" : ""} key={k} onClick={() => setSkill(k as keyof typeof toolkit)}>{k}<ArrowUpRight size={13}/></button>)}</div><div className="skill-cloud" key={skill}>{toolkit[skill].map((item, i) => <motion.span initial={reduce ? false : { opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * .045 }} key={item}>{item}</motion.span>)}</div><div className="tool-foot"><span>IN CONSTANT DEVELOPMENT</span><span>SELECT A CATEGORY ↗</span></div></div></div>
      </section>

      <section className="journey section-pad"><SectionTag n="06">THE THROUGH LINE</SectionTag><div className="journey-layout"><h2 className="reveal">Still becoming.<br/><em>Always making.</em></h2><div className="journey-copy reveal"><span>NO STRAIGHT LINES. JUST GOOD QUESTIONS.</span><p>Learning computer science gave me the building blocks. AI gave me new questions. Projects and people keep showing me where to look next.</p><div className="journey-path"><span>LEARN</span><i>→</i><span>MAKE</span><i>→</i><span>SHARE</span><i>→</i><span>REPEAT</span></div></div></div><div className="journey-bottom"><span>ACADEMIC MILESTONES & DATES</span><span>DETAILS TO BE ADDED <ArrowUpRight size={13}/></span></div></section>

      <section className="creative section-pad"><div className="creative-top"><span>FIELD NOTES · VOL. 01</span><span>A LIFE OUTSIDE THE IDE</span></div><div className="creative-grid"><div className="creative-word reveal"><span className="creative-number">[ A FEW OF MY FAVOURITE THINGS ]</span><h2>More than<br/>one <em>channel.</em></h2><p>Writing words. Finding a story. Making a room feel alive. Following an idea just to see where it goes.</p></div><div className="collage reveal"><div className="collage-card collage-one"><span>ON AIR</span><b>◉</b><small>ALBEDO RADIO CLUB</small></div><div className="collage-card collage-two"><span>FIELD NOTE 008</span><div>MAKE<br/>ROOM FOR<br/>WONDER<span>✳</span></div><small>THOUGHTS IN PROGRESS</small></div><div className="collage-card collage-three"><span>ALWAYS CURIOUS</span><div>✦</div><small>LET THE STORY UNFOLD</small></div><span className="collage-asterisk">✳</span></div></div><div className="creative-bottom"><span>CONTENT · RADIO · EVENTS · STORIES · NEW IDEAS</span><span>COLLECT MOMENTS, TOO. <ArrowUpRight size={13}/></span></div></section>

      <section className="resume section-pad"><div className="resume-left"><span>THE PRACTICAL PART</span><h2>Want the<br/><em>one-pager?</em></h2><p>My resume PDF will live here soon. Add your file as <code>public/resume.pdf</code> to activate the view and download buttons. For now, the best overview is right here on this page.</p><div className="resume-actions"><a href="/resume.pdf" className="button button-dark" aria-label="View resume PDF (add resume.pdf to public folder)">VIEW RESUME <ArrowUpRight size={16}/></a><a href="/resume.pdf" download className="button button-text">DOWNLOAD PDF <ArrowDown size={15}/></a></div></div><div className="resume-paper"><div className="paper-top"><span>RK / CV</span><span>01—26</span></div><div className="paper-monogram">RK</div><div className="paper-lines"><i/><i/><i/></div><span className="paper-caption">A SHORT STORY SO FAR</span><div className="paper-stamp">COMING<br/>SOON</div></div></section>

      <section className="contact section-pad" id="contact"><SectionTag n="07">YOUR TURN</SectionTag><div className="contact-main"><div className="contact-heading reveal"><span>HAVE SOMETHING INTERESTING IN MIND?</span><h2>Let’s make<br/><em>it happen.</em><b>↗</b></h2></div><div className="contact-actions reveal"><p>Open to opportunities, collaborations, and conversations that start with “what if?”</p><button className="email-button" onClick={copyEmail}>{copied ? <><Check size={17}/> EMAIL COPIED</> : <>YOUR.EMAIL@EXAMPLE.COM <ArrowUpRight size={16}/></>}</button><span className="replace-note">REPLACE WITH YOUR EMAIL</span><div className="contact-social"><a href="#contact" aria-label="Add your LinkedIn profile URL"><Linkedin size={16}/> LINKEDIN · ADD URL <ArrowUpRight size={13}/></a><a href="#contact" aria-label="Add your GitHub profile URL"><Github size={16}/> GITHUB · ADD URL <ArrowUpRight size={13}/></a></div></div></div><div className="contact-scribble">GOOD IDEAS<br/>START SOMEWHERE <Asterisk size={24}/></div></section>
    </main>
    <footer className="footer"><a className="wordmark" href="#top">RK<span>®</span></a><span>MADE WITH CURIOSITY · © 2026 RUSHITHA KONCHADA</span><a href="#top">BACK TO TOP <ArrowUpRight size={13}/></a></footer>
    <AnimatePresence>{selected !== null && <motion.div className="modal-backdrop" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setSelected(null)}><motion.section className={`project-modal ${projects[selected].tone}`} initial={{ y: 40, opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ y: 25, opacity: 0 }} onClick={e => e.stopPropagation()} role="dialog" aria-modal="true" aria-label={`${projects[selected].name} project details`}><button className="modal-close" onClick={() => setSelected(null)} aria-label="Close project details"><X/></button><div className={`modal-art ${projects[selected].tone}`}><span>{projects[selected].category}</span><strong>{projects[selected].mark.split("\n").map((line, j) => <span key={j}>{line}</span>)}</strong><i>{projects[selected].symbol}</i></div><div className="modal-content"><span className="project-number">PROJECT {projects[selected].number} · {projects[selected].year}</span><h2>{projects[selected].name}</h2><p>{projects[selected].description}</p><h3>WHAT IT EXPLORES</h3><ul>{projects[selected].details.map(d => <li key={d}><Plus size={13}/>{d}</li>)}</ul><h3>BUILT WITH</h3><div className="modal-stack">{projects[selected].stack.map(t => <span key={t}>{t}</span>)}</div><p className="modal-note">Project links and screenshots can be added as they become available.</p><button className="modal-back" onClick={() => setSelected(null)}><ArrowLeft size={16}/> BACK TO ALL WORK</button></div></motion.section></motion.div>}</AnimatePresence>
  </>;
}
