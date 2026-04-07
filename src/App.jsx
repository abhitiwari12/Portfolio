import { useState, useEffect } from "react";
import { motion, useScroll, useSpring } from "framer-motion";
import { TypeAnimation } from "react-type-animation";

// Icons (inline SVG)
const LinkedinIcon = () => (
  <svg width="20" height="20" fill="currentColor" viewBox="0 0 24 24"><path d="M19 0h-14c-2.8 0-5 2.2-5 5v14c0 2.8 2.2 5 5 5h14c2.8 0 5-2.2 5-5v-14c0-2.8-2.2-5-5-5zm-11 19h-3v-10h3v10zm-1.5-11.3c-1 0-1.8-.8-1.8-1.7s.8-1.7 1.8-1.7 1.8.8 1.8 1.7-.8 1.7-1.8 1.7zm13.5 11.3h-3v-5.4c0-1.3-.5-2.2-1.7-2.2-.9 0-1.4.6-1.6 1.1-.1.2-.1.5-.1.8v5.7h-3s.1-9.3 0-10h3v1.4c.4-.7 1.2-1.6 2.9-1.6 2.1 0 3.7 1.4 3.7 4.4v5.8z"/></svg>
);

const GithubIcon = () => (
  <svg width="20" height="20" fill="currentColor" viewBox="0 0 24 24"><path d="M12 .5c-6.6 0-12 5.4-12 12 0 5.3 3.4 9.8 8.2 11.4.6.1.8-.3.8-.6v-2.2c-3.3.7-4-1.4-4-1.4-.6-1.4-1.3-1.7-1.3-1.7-1.1-.7.1-.7.1-.7 1.2.1 1.8 1.2 1.8 1.2 1 .1.7 1.8 2.7 1.2.1-.7.4-1.2.7-1.5-2.7-.3-5.6-1.3-5.6-5.9 0-1.3.5-2.3 1.2-3.1-.1-.3-.5-1.6.1-3.2 0 0 1-.3 3.2 1.2.9-.3 1.9-.5 2.9-.5s2 .2 2.9.5c2.2-1.5 3.2-1.2 3.2-1.2.6 1.6.2 2.9.1 3.2.7.8 1.2 1.8 1.2 3.1 0 4.6-2.9 5.6-5.6 5.9.4.3.8 1 .8 2v3c0 .3.2.7.8.6 4.8-1.6 8.2-6.1 8.2-11.4 0-6.6-5.4-12-12-12z"/></svg>
);

const MailIcon = () => (
  <svg width="20" height="20" fill="currentColor" viewBox="0 0 24 24"><path d="M12 13.5l-12-9v18h24v-18l-12 9zm12-10.5h-24l12 9 12-9z"/></svg>
);

const projects = [
  {
    title: "Fraud Detection System",
    desc: "Machine learning-based fraud detection using classification algorithms to identify suspicious transactions.",
    github: "https://github.com/abhitiwari12/fraud-detection",
    demo: "#"
  },
  {
    title: "Misinformation Detection System",
    desc: "NLP-based system to detect fake news and misinformation using text classification techniques.",
    github: "https://github.com/abhitiwari12/misinfo-detector",
    demo: "#"
  },
  {
    title: "AI Investment Planner",
    desc: "Intelligent investment recommendation system using data analysis and predictive modeling.",
    github: "https://github.com/abhitiwari12/investment-planner",
    demo: "#"
  }
];

const sectionVariant = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6 } }
};

export default function Portfolio() {
  const [dark, setDark] = useState(true);
  const [cursor, setCursor] = useState({ x: 0, y: 0 });

  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 100, damping: 30 });

  useEffect(() => {
    const move = (e) => setCursor({ x: e.clientX, y: e.clientY });
    window.addEventListener("mousemove", move);
    return () => window.removeEventListener("mousemove", move);
  }, []);

  return (
    <div className={dark ? "bg-black text-white overflow-x-hidden" : "bg-white text-black"}>

      {/* Scroll Progress */}
      <motion.div style={{ scaleX }} className="fixed top-0 left-0 right-0 h-1 bg-gradient-to-r from-purple-500 to-blue-500 origin-left z-50" />

      {/* Cursor */}
      <motion.div className="fixed w-6 h-6 rounded-full bg-purple-500/30 pointer-events-none z-50" animate={{ x: cursor.x - 12, y: cursor.y - 12 }} />

      {/* Navbar */}
      <nav className="flex justify-between items-center px-8 py-4 backdrop-blur-xl bg-white/5 border-b border-white/10 sticky top-0 z-40">
        <h1 className="font-semibold tracking-wide">ABHI TIWARI</h1>
        <div className="flex gap-6 text-sm">
          <a href="#about">About</a>
          <a href="#projects">Projects</a>
        </div>
        <button onClick={() => setDark(!dark)} className="text-xs">Theme</button>
      </nav>

      {/* Hero */}
      <section className="h-screen flex flex-col justify-center items-center text-center">
        <motion.h1 initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="text-6xl font-bold bg-gradient-to-r from-purple-400 to-blue-400 bg-clip-text text-transparent">
          ABHI TIWARI
        </motion.h1>

        <TypeAnimation sequence={["AI Engineer", 2000, "ML Developer", 2000, "Full Stack Developer", 2000]} repeat={Infinity} />

        <div className="flex gap-4 mt-6">
          <a href="https://www.linkedin.com/in/abhi-tiwari-18715727b/"><LinkedinIcon /></a>
          <a href="https://github.com/abhitiwari12" target="_blank" rel="noopener noreferrer" className="hover:scale-110 transition">
          <GithubIcon />
        </a>
          <a href="mailto:tiwariabhi1211@gmail.com"><MailIcon /></a>
        </div>
      </section>

      {/* Introduction */}
      <motion.section variants={sectionVariant} initial="hidden" whileInView="visible" className="p-12 text-center max-w-3xl mx-auto" id="about">
        <h2 className="text-3xl font-semibold mb-4">Introduction</h2>

        <p className="opacity-80 leading-relaxed text-lg">
          I’m <span className="font-semibold text-white">ABHI TIWARI</span>, a B.Tech Computer Science student specializing in 
          <span className="text-purple-400 font-medium"> Artificial Intelligence & Machine Learning</span>. 
          I focus on building <span className="text-blue-400 font-medium">intelligent systems</span>, solving real-world problems, and creating scalable digital products.
        </p>

        <p className="opacity-60 mt-4">
          My interests lie in <span className="font-medium">LLMs, RAG systems, Computer Vision</span>, and full-stack development — combining AI with modern web technologies to build impactful solutions.
        </p>

        {/* Highlights */}
        <div className="flex justify-center gap-4 flex-wrap mt-6">
          {["AI/ML Focused", "25+ Certifications", "Full Stack Developer"].map((item, i) => (
            <motion.span key={i} whileHover={{ scale: 1.1 }} className="px-4 py-2 text-sm bg-white/5 border border-white/10 rounded-full">
              {item}
            </motion.span>
          ))}
        </div>
      </motion.section>

      {/* Skills */}
      <motion.section variants={sectionVariant} initial="hidden" whileInView="visible" className="p-12 max-w-5xl mx-auto">
        <h2 className="text-3xl font-semibold mb-6 text-center">Skills</h2>
        <div className="grid md:grid-cols-3 gap-6">
          {["Python, JavaScript, C++", "React, Node.js, Git", "ML, TensorFlow, OpenCV"].map((s, i) => (
            <motion.div key={i} whileHover={{ scale: 1.05 }} className="p-4 bg-white/5 backdrop-blur rounded-xl border border-white/10">{s}</motion.div>
          ))}
        </div>
      </motion.section>

      {/* Languages */}
      <motion.section variants={sectionVariant} initial="hidden" whileInView="visible" className="p-12 max-w-4xl mx-auto">
        <h2 className="text-3xl font-semibold mb-6 text-center">Languages</h2>
        <div className="flex flex-wrap justify-center gap-4">
          {["Gujarati", "Hindi", "English"].map((lang, i) => (
            <motion.span key={i} whileHover={{ scale: 1.1 }} className="px-4 py-2 bg-white/5 backdrop-blur rounded-full border border-white/10">
              {lang}
            </motion.span>
          ))}
        </div>
      </motion.section>

      {/* Education */}
      <motion.section variants={sectionVariant} initial="hidden" whileInView="visible" className="p-12 max-w-4xl mx-auto">
        <h2 className="text-3xl font-semibold mb-6 text-center">Education</h2>

        <div className="space-y-6">
          <motion.div whileHover={{ scale: 1.02 }} className="p-6 bg-white/5 backdrop-blur rounded-xl border border-white/10">
            <h3 className="font-semibold text-lg">B.Tech in Computer Science (AI & ML)</h3>
            <p className="opacity-70">Karnavati University</p>
            <p className="text-sm opacity-60">2023 - 2027 (Expected)</p>
          </motion.div>

          <motion.div whileHover={{ scale: 1.02 }} className="p-6 bg-white/5 backdrop-blur rounded-xl border border-white/10">
            <h3 className="font-semibold text-lg">Higher Secondary Education</h3>
            <p className="opacity-70">Shree Swaminarayan Gurukul, Gandhinagar (Science Stream)</p>
            <p className="text-sm opacity-60">Completed 2023</p>
          </motion.div>
        </div>
      </motion.section>

      {/* Leadership & Activities */}
      <motion.section variants={sectionVariant} initial="hidden" whileInView="visible" className="p-12 max-w-4xl mx-auto">
        <h2 className="text-3xl font-semibold mb-6 text-center">Leadership & Activities</h2>

        <div className="space-y-6">
          <motion.div whileHover={{ scale: 1.02 }} className="p-6 bg-white/5 backdrop-blur rounded-xl border border-white/10">
            <h3 className="font-semibold text-lg">Discipline Vice Chairperson</h3>
            <p className="opacity-70">AAYAM - UIT Student Committee</p>
            <p className="text-sm opacity-60">2025 - Present</p>
            <p className="text-sm mt-2">
              <a href="https://aayam.online/team" target="_blank" rel="noopener noreferrer" className="text-purple-400 hover:underline">
                View Team: aayam.online/team
              </a>
            </p>
            
            <ul className="list-disc ml-5 mt-3 text-sm opacity-70 space-y-1">
              <li>Managed discipline and coordination during college events and activities.</li>
              <li>Collaborated with team members to ensure smooth execution of student initiatives.</li>
              <li>Developed leadership, communication, and team management skills.</li>
            </ul>
          </motion.div>

          <motion.div whileHover={{ scale: 1.02 }} className="p-6 bg-white/5 backdrop-blur rounded-xl border border-white/10">
            <h3 className="font-semibold text-lg">Sports Committee Member</h3>
            <p className="opacity-70">KUSGC - Karnavati University</p>
            <p className="text-sm opacity-60">2024 - Present</p>
            <ul className="list-disc ml-5 mt-3 text-sm opacity-70 space-y-1">
              <li>Assisted in organizing and managing university sports events.</li>
              <li>Contributed to coordination and execution of activities.</li>
            </ul>
          </motion.div>

          <motion.div whileHover={{ scale: 1.02 }} className="p-6 bg-white/5 backdrop-blur rounded-xl border border-white/10">
            <h3 className="font-semibold text-lg">NCC Cadet</h3>
            <p className="opacity-70">National Cadet Corps</p>
            <p className="text-sm opacity-60">2023 - Present</p>
            <ul className="list-disc ml-5 mt-3 text-sm opacity-70 space-y-1">
              <li>Developed discipline, leadership, and teamwork through structured training.</li>
            </ul>
          </motion.div>

          <motion.div whileHover={{ scale: 1.02 }} className="p-6 bg-white/5 backdrop-blur rounded-xl border border-white/10">
            <h3 className="font-semibold text-lg">University Athlete</h3>
            <p className="opacity-70">Karnavati University Main Team</p>
            <p className="text-sm opacity-60">2023 - Present</p>
            <ul className="list-disc ml-5 mt-3 text-sm opacity-70 space-y-1">
              <li>Represented university in Cricket and Kabaddi at competitive levels.</li>
              <li>Demonstrated teamwork, discipline, and strategic thinking.</li>
            </ul>
          </motion.div>
        </div>
      </motion.section>

      {/* Experience */}
      <motion.section variants={sectionVariant} initial="hidden" whileInView="visible" className="p-12 max-w-4xl mx-auto">
        <h2 className="text-3xl font-semibold mb-6 text-center">Experience</h2>

        <div className="space-y-6">
          {/* Karma Foundation */}
          <motion.div whileHover={{ scale: 1.02 }} className="p-6 bg-white/5 backdrop-blur rounded-xl border border-white/10">
            <h3 className="font-semibold text-lg">Social Media Intern</h3>
            <p className="opacity-70">Karma Foundation · Ahmedabad, Gujarat</p>
            <p className="text-sm opacity-60">June 2024 – July 2024</p>
            <ul className="list-disc ml-5 mt-3 text-sm opacity-70 space-y-1">
              <li>Created and scheduled impactful social media content (posts, infographics, videos) across LinkedIn, Instagram, and Facebook.</li>
              <li>Engaged with the community by responding to queries and fostering conversations around social impact themes.</li>
              <li>Supported planning and execution of awareness campaigns on education, water conservation, cleanliness, and science promotion.</li>
              <li>Analyzed engagement metrics to improve content strategy and platform growth.</li>
            </ul>
          </motion.div>

          {/* AI/ML Experience */}
          <motion.div whileHover={{ scale: 1.02 }} className="p-6 bg-white/5 backdrop-blur rounded-xl border border-white/10">
            <h3 className="font-semibold text-lg">AI/ML Project Developer</h3>
            <p className="opacity-70">Self-Driven / Academic Projects</p>
            <p className="text-sm opacity-60">2025 - Present</p>
            <ul className="list-disc ml-5 mt-3 text-sm opacity-70 space-y-1">
              <li>Built AI-based applications including chatbot, recommendation systems, and computer vision models.</li>
              <li>Worked with LLMs and RAG pipelines for intelligent data retrieval and response generation.</li>
              <li>Applied machine learning techniques for solving real-world problems.</li>
            </ul>
          </motion.div>

          {/* Full Stack */}
          <motion.div whileHover={{ scale: 1.02 }} className="p-6 bg-white/5 backdrop-blur rounded-xl border border-white/10">
            <h3 className="font-semibold text-lg">Full Stack Developer (Learning Phase)</h3>
            <p className="opacity-70">Personal & Practice Projects</p>
            <p className="text-sm opacity-60">2024 - Present</p>
            <ul className="list-disc ml-5 mt-3 text-sm opacity-70 space-y-1">
              <li>Developed responsive web applications using React, Node.js, and modern UI frameworks.</li>
              <li>Implemented REST APIs and handled frontend-backend integration.</li>
              <li>Focused on building scalable and user-friendly digital products.</li>
            </ul>
          </motion.div>
        </div>
      </motion.section>

      {/* Certifications */}
      <motion.section variants={sectionVariant} initial="hidden" whileInView="visible" className="p-12 max-w-4xl mx-auto">
        <h2 className="text-3xl font-semibold mb-6 text-center">Certifications</h2>
        <div className="grid md:grid-cols-2 gap-4">
          {[
            "RAG Fine-Tuning (Apr 2026)",
            "Advanced RAG Applications (Apr 2026)",
            "LLM Foundations (Feb 2026)",
            "Generative AI (Feb 2026)",
            "Introduction to LLMs (Jan 2026)",
            "Advanced LLMs with RAG (Oct 2025)",
            "Computer Vision (Aug 2025)",
            "Python for Data Science (Dec 2025)",
            "Full-Stack JS (Jan 2026)",
            "MySQL Essential Training (Oct 2025)",
            "Git Essential Training (Oct 2025)",
            "Linux & Unix (Dec 2025)",
            "Cybersecurity Foundations (Dec 2025)",
            "Digital Forensics (Aug 2025)",
            "AI for Cybersecurity (Oct 2025)",
            "R for Data Science (Aug 2025)",
            "Data Visualization (Aug 2025)",
            "Operations Management (Mar 2026)",
            "Quality Management (Mar 2026)",
            "Supply Chain Management (Mar 2026)",
            "Communication Skills (Mar 2026)",
            "Ethics in Engineering (NPTEL 2024)",
            "Constitution Law & Public Administration (NPTEL 2025)",
            "Digital Marketing Fundamentals (2023)",
            "AI + Python + Chatbot Foundation (Edunet 2025)"
          ].map((c, i) => (
            <motion.div key={i} whileHover={{ scale: 1.05 }} className="p-4 bg-white/5 backdrop-blur rounded-xl border border-white/10">
              {c}
            </motion.div>
          ))}
        </div>
      </motion.section>

      {/* Projects */}
      <motion.section id="projects" variants={sectionVariant} initial="hidden" whileInView="visible" className="p-12 max-w-6xl mx-auto">
        <h2 className="text-3xl font-semibold mb-8 text-center">Projects</h2>
        <div className="grid md:grid-cols-3 gap-6">
          {projects.map((p, i) => (
            <motion.div key={i} whileHover={{ scale: 1.07 }} className="p-6 bg-white/5 backdrop-blur rounded-xl border border-white/10">
              <h3 className="font-semibold mb-2">{p.title}</h3>
              <p className="opacity-70 mb-3">{p.desc}</p>
              <div className="flex gap-3 text-sm">
                <a href={p.github}>GitHub</a>
                
              </div>
            </motion.div>
          ))}
        </div>
      </motion.section>

      <footer className="text-center p-6 opacity-60">© 2026 ABHI TIWARI</footer>
    </div>
  );
}
