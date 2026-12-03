import "./App.css";
import { useState } from "react";
import { motion, useScroll, useSpring } from "framer-motion";
import { TypeAnimation } from "react-type-animation";
import heroPortrait from "./assets/hero.png";

const projects = [
  { number: "01", title: "Fraud Detection System", type: "Machine Learning", description: "A classification-based approach to flag suspicious transactions and explore patterns in financial data.", stack: ["Python", "scikit-learn", "Pandas"], link: "https://github.com/abhitiwari12/fraud-detection", accent: "coral" },
  { number: "02", title: "Misinformation Detection", type: "Natural Language Processing", description: "An NLP project exploring how text classification can help identify misleading and unreliable content.", stack: ["Python", "NLP", "Machine Learning"], link: "https://github.com/abhitiwari12/misinfo-detector", accent: "blue" },
  { number: "03", title: "AI Investment Planner", type: "Applied AI", description: "A data-driven investment planning concept built around analysis, predictive modelling and recommendations.", stack: ["Python", "Data Analysis", "ML"], link: "https://github.com/abhitiwari12/investment-planner", accent: "lime" },
];

const skills = [
  { title: "AI & Machine Learning", items: "Python · TensorFlow · OpenCV · scikit-learn · RAG · LLMs" },
  { title: "Development", items: "JavaScript · React · Node.js · REST APIs · FastAPI" },
  { title: "Data & Tools", items: "Pandas · MySQL · Git · Linux · Data Visualisation" },
];

const socials = [
  { label: "GitHub", href: "https://github.com/abhitiwari12" },
  { label: "LinkedIn", href: "https://www.linkedin.com/in/abhi-tiwari-18715727b/" },
  { label: "Email", href: "mailto:tiwariabhi1211@gmail.com" },
];

function Arrow({ diagonal = false }) {
  return <span aria-hidden="true" className="arrow">{diagonal ? "↗" : "→"}</span>;
}

function SectionLabel({ index, children }) {
  return <div className="section-label"><span>{index}</span><span>{children}</span></div>;
}

export default function Portfolio() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [darkMode, setDarkMode] = useState(false);
  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 100, damping: 30 });

  const closeMenu = () => setMenuOpen(false);

  return (
    <main className={darkMode ? "site-shell theme-dark" : "site-shell"}>
      <motion.div className="scroll-progress" style={{ scaleX: progress }} />
      <header className="site-nav">
        <a className="wordmark" href="#home" onClick={closeMenu}>AT<span>®</span></a>
        <button className="menu-toggle" aria-label="Toggle navigation" aria-expanded={menuOpen} onClick={() => setMenuOpen(!menuOpen)}>{menuOpen ? "CLOSE −" : "MENU +"}</button>
        <nav className={menuOpen ? "nav-links open" : "nav-links"} aria-label="Main navigation">
          {[["About", "#about"], ["Work", "#work"], ["Ventures", "#ventures"], ["Journey", "#journey"], ["LOR", "#recommendations"], ["Contact", "#contact"]].map(([label, href]) => <a key={label} href={href} onClick={closeMenu}>{label}</a>)}
          <button className="theme-toggle" onClick={() => setDarkMode(!darkMode)} aria-label="Toggle colour theme">{darkMode ? "LIGHT MODE" : "DARK MODE"}</button><a className="nav-availability" href="mailto:tiwariabhi1211@gmail.com">LET'S TALK <Arrow diagonal /></a>
        </nav>
      </header>

      <section className="hero section-wrap" id="home">
        <div className="hero-copy">
          <motion.p className="eyebrow" initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: .1 }}>AHMEDABAD, INDIA <span className="live-dot" /> OPEN TO OPPORTUNITIES</motion.p>
          <motion.h1 initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: .7 }}>Curious mind.<br /><span className="outline-text">Builder's</span> instinct.</motion.h1>
          <div className="hero-role"><span>I BUILD</span><TypeAnimation sequence={["AI-powered products.", 1800, "useful digital tools.", 1800, "ideas into reality.", 1800]} wrapper="strong" speed={55} repeat={Infinity} /></div>
          <p className="hero-intro">I'm Abhi Tiwari — an AI & ML focused computer science student, developer and aspiring founder. I like turning complex ideas into things people can actually use.</p>
          <div className="hero-actions"><a className="button button-dark" href="#work">EXPLORE MY WORK <Arrow diagonal /></a><a className="text-link" href="#recommendations">VIEW MY LOR <Arrow diagonal /></a><a className="text-link" href="mailto:tiwariabhi1211@gmail.com">GET IN TOUCH <Arrow /></a></div>
        </div>
        <motion.div className="hero-visual" initial={{ opacity: 0, scale: .94, rotate: 2 }} animate={{ opacity: 1, scale: 1, rotate: 0 }} transition={{ duration: .8, delay: .2 }}>
          <div className="portrait-frame"><img src={heroPortrait} alt="Portrait of Abhi Tiwari" /></div>
          <div className="portrait-sticker sticker-top">AI / ML<br />& SOFTWARE</div>
          <div className="portrait-sticker sticker-bottom">BUILT WITH<br />CURIOSITY ✳</div>
          <span className="visual-index">FIG. 01 — THE BUILDER</span>
        </motion.div>
        <div className="hero-bottom"><span>SCROLL TO EXPLORE</span><span className="scroll-line" /><span>01 / 05</span></div>
        <span className="hero-star star-one">✳</span><span className="hero-star star-two">✳</span>
      </section>

      <section className="ticker" aria-label="Areas of interest"><div className="ticker-track">{Array.from({ length: 2 }).map((_, i) => <span key={i}>ARTIFICIAL INTELLIGENCE <b>✳</b> PRODUCT THINKING <b>✳</b> SOFTWARE DEVELOPMENT <b>✳</b> EXPERIMENTATION <b>✳</b> </span>)}</div></section>

      <section className="content-section about-section section-wrap" id="about">
        <SectionLabel index="01">A LITTLE ABOUT ME</SectionLabel>
        <div className="about-grid">
          <h2>Not just writing code.<br /><span className="accent-text">Building with intent.</span></h2>
          <div className="about-copy"><p className="lead">I’m pursuing a B.Tech in Computer Science with a specialisation in Artificial Intelligence & Machine Learning at Karnavati University.</p><p>My curiosity sits at the intersection of intelligent systems and real-world products — from LLMs and retrieval-augmented generation to computer vision and full-stack development. I enjoy learning by shipping, experimenting and iterating.</p><div className="quick-facts"><div><strong>25+</strong><span>INDUSTRY CERTIFICATIONS</span></div><div><strong>2027</strong><span>EXPECTED GRADUATION</span></div><div><strong>∞</strong><span>IDEAS TO EXPLORE</span></div></div></div>
        </div>
      </section>

      <section className="content-section lor-section section-wrap" id="recommendations">
        <SectionLabel index="07">RECOMMENDATIONS</SectionLabel>
        <div className="lor-layout">
          <div><h2>A few words<br />from <span className="accent-text">those who taught me.</span></h2><p className="lor-intro">A recommendation from my academic journey, recognising my curiosity, technical foundation and potential to grow.</p></div>
          <article className="lor-card">
            <div className="lor-card-top"><span>LETTER OF RECOMMENDATION</span><span>01 / 01</span></div>
            <div className="lor-monogram">KU<span>✳</span></div>
            <h3>Academic Recommendation</h3>
            <p className="lor-recommender">Ms. Vaishnavi Chauhan</p>
            <p className="lor-role">Assistant Professor · Unitedworld Institute of Technology<br />Karnavati University</p>
            <p className="lor-summary">A faculty recommendation highlighting my work across Data Visualization, LLMs, Agentic AI and projects including theScientist, Fraud Detection and Misinformation Detection.</p>
            <div className="lor-card-bottom"><span>DATED 01 DEC 2026</span><div className="lor-actions"><a href="/assets/lor/LOR_Abhi_Tiwari.pdf" target="_blank" rel="noreferrer">VIEW LETTER <Arrow diagonal /></a><a href="/assets/lor/LOR_Abhi_Tiwari.pdf" download="Abhi_Tiwari_Letter_of_Recommendation.pdf">DOWNLOAD PDF <Arrow diagonal /></a></div></div>
          </article>
        </div>
      </section>

      <section className="content-section work-section section-wrap" id="work">
        <SectionLabel index="02">SELECTED WORK</SectionLabel>
        <div className="section-heading-row"><h2>Ideas made<br /><span className="accent-text">tangible.</span></h2><p>A selection of projects exploring machine learning, language and applied AI. Each one is a chance to learn by building.</p></div>
        <div className="project-list">{projects.map((project) => <motion.article className={`project-card ${project.accent}`} key={project.number} whileHover={{ y: -5 }} transition={{ duration: .2 }}><div className="project-number">{project.number} / PROJECT</div><div className="project-main"><p className="project-type">{project.type}</p><h3>{project.title}</h3><p className="project-description">{project.description}</p><div className="tag-list">{project.stack.map(tag => <span key={tag}>{tag}</span>)}</div></div><a className="project-link" href={project.link} target="_blank" rel="noreferrer" aria-label={`View ${project.title} on GitHub`}><Arrow diagonal /></a></motion.article>)}</div>
        <a className="text-link all-work" href="https://github.com/abhitiwari12" target="_blank" rel="noreferrer">MORE EXPERIMENTS ON GITHUB <Arrow diagonal /></a>
      </section>

      <section className="content-section ventures-section section-wrap" id="ventures">
        <SectionLabel index="03">BEYOND THE SCREEN</SectionLabel>
        <div className="ventures-intro"><h2>Building things<br />that <span className="accent-text">can live</span><br />in the real world.</h2><p>Technology is only part of the story. I’m interested in the messy, exciting work of turning ideas into products, brands and businesses.</p></div>
        <div className="venture-grid">
          <article className="venture-card venture-main"><span className="venture-kicker">01 / VENTURE BUILDING</span><div className="venture-symbol">N<span>✳</span></div><h3>NEXARIS</h3><p>A venture studio exploring practical software products and digital solutions — from SaaS concepts to tools for everyday businesses.</p><span className="venture-foot">PRODUCTS · SOFTWARE · EXPERIMENTS</span></article>
          <article className="venture-card venture-secondary"><span className="venture-kicker">02 / CONSUMER BRAND</span><div className="arika-mark">A.</div><h3>ARIKA</h3><p>An everyday spice brand concept focused on accessible products and thoughtful distribution.</p><span className="venture-foot">BRAND · OPERATIONS · DISTRIBUTION</span></article>
          <article className="venture-note"><span>THE APPROACH</span><p>Start small. Understand the problem. Build, test, learn, repeat.</p><span className="note-spark">✳</span></article>
        </div>
      </section>

      <section className="content-section capabilities-section section-wrap">
        <SectionLabel index="04">TOOLS OF THE TRADE</SectionLabel><div className="capabilities-heading"><h2>Curiosity, meet<br /><span className="accent-text">capability.</span></h2><p>My current toolkit — always evolving as I take on new problems.</p></div>
        <div className="skill-list">{skills.map((skill, i) => <div className="skill-row" key={skill.title}><span className="skill-index">0{i + 1}</span><h3>{skill.title}</h3><p>{skill.items}</p><span className="skill-plus">↗</span></div>)}</div>
      </section>

      <section className="content-section journey-section section-wrap" id="journey">
        <SectionLabel index="05">THE JOURNEY SO FAR</SectionLabel><h2>Learning by<br /><span className="accent-text">doing.</span></h2>
        <div className="timeline">
          <article><span className="timeline-year">2023 — 2027</span><div><h3>B.Tech · Computer Science (AI & ML)</h3><p>Karnavati University · Ahmedabad</p><small>Exploring computer science, intelligent systems and the craft of building software.</small></div></article>
          <article><span className="timeline-year">2024</span><div><h3>Social Media Intern</h3><p>Karma Foundation · Ahmedabad</p><small>Supported digital communication and awareness campaigns across social platforms.</small></div></article>
          <article><span className="timeline-year">2025 — NOW</span><div><h3>Leadership, sport & community</h3><p>AAYAM · KUSGC · NCC</p><small>Discipline Vice Chairperson at AAYAM, Sports Committee member, university athlete and NCC cadet.</small></div></article>
          <article><span className="timeline-year">MAY — AUG 2026</span><div><h3>AI Intern</h3><p>SID Clinic · Ahmedabad</p><small>Contributed to AI-focused work in a clinic environment while developing practical engineering experience.</small></div></article>
        </div>
      </section>

      <section className="sports-band">
        <div className="sports-inner section-wrap"><div><span className="sports-label">OFF THE KEYBOARD</span><h2>Play hard.<br /><span>Think sharper.</span></h2></div><div className="sports-copy"><p>Cricket and kabaddi have shaped how I approach teamwork, pressure and leadership. I’ve represented the university in sport, captained teams and competed at inter-university and All India University level.</p><div className="sports-tags"><span>CRICKET</span><span>KABADDI</span><span>NCC C CERTIFICATE</span></div><p className="sports-aside">And yes, Virat Kohli is a constant source of inspiration.</p></div><span className="sports-mark">✳</span></div>
      </section>

      <section className="content-section education-section section-wrap"><SectionLabel index="06">FOUNDATIONS</SectionLabel><div className="education-grid"><div><h2>Where it<br /><span className="accent-text">started.</span></h2><p>Strong fundamentals, a curious mindset and a willingness to keep learning.</p></div><div className="education-items"><article><span>2023 — 2027</span><h3>B.Tech, Computer Science</h3><p>Artificial Intelligence & Machine Learning · Karnavati University</p></article><article><span>COMPLETED 2023</span><h3>Higher Secondary · Science</h3><p>Shree Swaminarayan Gurukul · Gandhinagar</p></article></div></div></section>



      <footer className="contact-section" id="contact"><div className="section-wrap"><SectionLabel index="08">HAVE A GOOD ONE IN MIND?</SectionLabel><h2>Let's make<br /><span>it happen.</span></h2><a className="contact-email" href="mailto:tiwariabhi1211@gmail.com">tiwariabhi1211@gmail.com <Arrow diagonal /></a><div className="footer-bottom"><a className="wordmark footer-logo" href="#home">AT<span>®</span></a><div className="social-links">{socials.map(s => <a key={s.label} href={s.href} target={s.label === "Email" ? undefined : "_blank"} rel="noreferrer">{s.label} <Arrow diagonal /></a>)}</div><span>© {new Date().getFullYear()} ABHI TIWARI · AHMEDABAD, INDIA</span></div></div></footer>
    </main>
  );
}
