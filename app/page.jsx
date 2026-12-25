"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowUpRight,
  BarChart3,
  BriefcaseBusiness,
  Check,
  Download,
  ExternalLink,
  Mail,
  Moon,
  Sun,
  X
} from "lucide-react";

const projects = [
  {
    id: "campus",
    title: "Smart Campus Management System",
    category: "Full Stack",
    categories: ["Full Stack"],
    focus: "Campus workflows",
    description:
      "A role-based platform designed to bring campus workflows for students, faculty, administrators and parents into one place.",
    stack: "React, Java, Spring Boot",
    modules: "Attendance, exams, fees, timetables",
    github: "https://github.com/pankajkumarsah6000/Smart-Campus-Management-System",
    overview:
      "An academic full-stack project built around campus information and workflow management.",
    process: [
      "Organized role-based access for students, faculty, administrators and parents.",
      "Connected key campus workflows such as attendance, exams, fees and timetables.",
      "Built an interface for clear navigation across campus information."
    ]
  },
  {
    id: "zomato",
    title: "Zomato AI Data Engineering",
    category: "Python",
    categories: ["Python"],
    focus: "End-to-end data pipeline",
    description:
      "An end-to-end Zomato-style batch data pipeline covering Amazon S3, Snowflake, dbt, Apache Airflow, OpenAI and Streamlit.",
    stack: "Python, S3, Snowflake, dbt, Airflow",
    modules: "Bronze, Silver, Gold, RAG, text-to-SQL",
    github: "https://github.com/pankajkumarsah6000/zomato-ai-data-engineering-end-to-end-project-main",
    overview:
      "A data engineering project that moves Zomato-style data through a medallion warehouse architecture and exposes AI-powered analytics.",
    process: [
      "Loaded source CSV data into Amazon S3 and used Snowflake storage integration to load RAW tables.",
      "Built dbt staging views and business-ready marts across the Silver and Gold layers.",
      "Orchestrated loading and transformation with Apache Airflow and added AI review, RAG and text-to-SQL workflows."
    ]
  },
  {
    id: "exam",
    title: "Online Exam System",
    category: "Full Stack",
    categories: ["Full Stack"],
    focus: "Online assessments",
    description:
      "A PHP-based online examination system for student and admin workflows, quizzes and result management.",
    stack: "PHP, MySQL, HTML, CSS, JavaScript",
    modules: "Signup, quiz, admin, results",
    github: "https://github.com/pankajkumarsah6000/Online-Exam-System",
    overview:
      "A web application for setting up online quizzes and managing student, admin and result workflows.",
    process: [
      "Built student and admin login workflows with PHP and MySQL.",
      "Connected quiz setup and student examination flows.",
      "Included result and feedback management screens."
    ]
  }
];

const skills = [
  { name: "SQL", label: "Database", detail: "Queries & MySQL", mark: "SQL" },
  { name: "Python", label: "Programming", detail: "Pandas & NumPy", mark: "Py" },
  { name: "Excel", label: "Spreadsheet", detail: "Advanced Excel", mark: "XL" },
  { name: "Power BI", label: "Visualization", detail: "Dashboards", mark: "BI" },
  { name: "Statistics", label: "Data analysis", detail: "EDA & analysis", mark: "Σ" },
  { name: "Tableau", label: "Visualization", detail: "Visual reporting", mark: "Tb" }
];

const reveal = {
  hidden: { opacity: 0, y: 18 },
  visible: { opacity: 1, y: 0 }
};

export default function Home() {
  const [theme, setTheme] = useState("dark");
  const [filter, setFilter] = useState("All");
  const [menuOpen, setMenuOpen] = useState(false);
  const [selectedProject, setSelectedProject] = useState(null);

  useEffect(() => {
    const saved = window.localStorage.getItem("portfolio-theme");
    const initial =
      saved ||
      (window.matchMedia("(prefers-color-scheme: light)").matches ? "light" : "dark");
    setTheme(initial);
    document.documentElement.dataset.theme = initial;
  }, []);

  function toggleTheme() {
    const next = theme === "dark" ? "light" : "dark";
    setTheme(next);
    document.documentElement.dataset.theme = next;
    window.localStorage.setItem("portfolio-theme", next);
  }

  const visibleProjects =
    filter === "All"
      ? projects
      : projects.filter((project) =>
          project.categories ? project.categories.includes(filter) : project.category === filter
        );

  return (
    <>
      <header className="site-header">
        <nav className="container nav-shell" aria-label="Primary navigation">
          <a className="brand" href="#home" aria-label="Pankaj Kumar Sah, home">
            <span className="brand-mark">PKS</span>
            <span>Pankaj Kumar <strong>Sah</strong></span>
          </a>

          <button
            className="menu-toggle"
            type="button"
            aria-label={menuOpen ? "Close navigation" : "Open navigation"}
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((open) => !open)}
          >
            <span /><span />
          </button>

          <div className={`primary-nav ${menuOpen ? "is-open" : ""}`} id="primary-nav">
            <a href="#about" onClick={() => setMenuOpen(false)}>About</a>
            <a href="#skills" onClick={() => setMenuOpen(false)}>Skills</a>
            <a href="#projects" onClick={() => setMenuOpen(false)}>Projects</a>
            <a href="#education" onClick={() => setMenuOpen(false)}>Education</a>
            <a className="nav-contact" href="#contact" onClick={() => setMenuOpen(false)}>
              Contact <ArrowUpRight size={13} />
            </a>
          </div>

          <button
            className="theme-toggle"
            type="button"
            onClick={toggleTheme}
            aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} mode`}
          >
            {theme === "dark" ? <Sun size={16} /> : <Moon size={16} />}
          </button>
        </nav>
      </header>

      <main>
        <section className="hero-section" id="home">
          <div className="hero-orb orb-one" aria-hidden="true" />
          <div className="hero-orb orb-two" aria-hidden="true" />
          <div className="container hero-grid">
            <motion.div
              className="hero-copy"
              initial="hidden"
              animate="visible"
              variants={reveal}
              transition={{ duration: 0.65 }}
            >
              <p className="eyebrow">
                <span className="status-dot" /> Available for opportunities
                <span className="eyebrow-divider">/</span> Fresher
              </p>
              <h1>Pankaj Kumar <span>Sah.</span></h1>
              <p className="hero-role">Aspiring Data Analyst</p>
              <p className="hero-intro">
                MCA student focused on SQL, Python, Excel and Power BI.
                Building practical skills in data cleaning, analysis and clear
                visualization for business decisions.
              </p>
              <div className="hero-actions">
                <a className="button button-primary" href="#projects">
                  View projects <ArrowUpRight size={15} />
                </a>
                <a
                  className="button button-secondary"
                  href="/Pankaj-Kumar-Sah-Resume.pdf"
                  download="Pankaj-Kumar-Sah-Resume.pdf"
                >
                  <Download size={15} /> Download resume
                </a>
              </div>
              <div className="hero-socials" aria-label="Professional profiles">
                <a href="https://github.com/pankajkumarsah6000" target="_blank" rel="noreferrer">
                  <ExternalLink size={14} /> GitHub
                </a>
                <a href="https://www.linkedin.com/in/pankaj-kumar-sah-0325a2284/" target="_blank" rel="noreferrer">
                  <BriefcaseBusiness size={14} /> LinkedIn
                </a>
                <a href="mailto:pankajkumarsah6000@gmail.com">
                  <Mail size={14} /> Email
                </a>
              </div>
            </motion.div>

            <motion.div
              className="hero-visual"
              initial={{ opacity: 0, x: 24 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.75, delay: 0.12 }}
              aria-label="Illustrative analytics dashboard preview"
            >
              <div className="visual-glow" aria-hidden="true" />
              <div className="dashboard-window">
                <div className="dashboard-topbar">
                  <div className="window-dots" aria-hidden="true"><i /><i /><i /></div>
                  <span>ANALYTICS WORKSPACE</span>
                  <span>•••</span>
                </div>
                <div className="dashboard-body">
                  <div className="dash-heading">
                    <div>
                      <span className="dash-overline">DATA JOURNEY</span>
                      <h2>From data to direction</h2>
                    </div>
                    <BarChart3 size={18} />
                  </div>
                  <div className="chart-card">
                    <div className="chart-heading">
                      <span>Analysis workflow</span>
                      <span className="chart-key"><i /> Process</span>
                    </div>
                    <div className="bar-chart" aria-hidden="true">
                      {[40, 58, 48, 72, 64, 88, 76, 94].map((height, index) => (
                        <motion.span
                          key={index}
                          initial={{ height: 0 }}
                          animate={{ height: `${height}%` }}
                          transition={{ duration: 0.55, delay: 0.25 + index * 0.05 }}
                        />
                      ))}
                    </div>
                    <div className="chart-labels"><span>Collect</span><span>Explore</span><span>Communicate</span></div>
                  </div>
                  <div className="workflow-steps">
                    <div><strong>01</strong><span><b>Clean</b><small>Prepare data</small></span></div>
                    <div><strong>02</strong><span><b>Analyze</b><small>Find patterns</small></span></div>
                    <div><strong>03</strong><span><b>Explain</b><small>Share insight</small></span></div>
                  </div>
                  <p className="illustration-note">Concept preview · not project data</p>
                </div>
              </div>
            </motion.div>
          </div>
        </section>

        <motion.section
          className="content-section about-section"
          id="about"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          variants={reveal}
          transition={{ duration: 0.55 }}
        >
          <div className="container about-grid">
            <div className="section-heading">
              <p className="section-kicker">01 / About me</p>
              <h2>Curiosity meets <span>structured thinking.</span></h2>
            </div>
            <div className="about-copy">
              <p className="about-lead">
                I am currently pursuing an <strong>MCA (Core)</strong> at K.R. Mangalam
                University, Gurugram (2025–2027).
              </p>
              <p>
                I hold a <strong>Bachelor of Computer Applications (BCA)</strong> degree from
                ISM Patna. I am developing practical skills in data cleaning, exploratory
                data analysis (EDA), SQL, Excel, Python, and dashboard development.
              </p>
              <p>
                I am seeking internship and entry-level full-time opportunities where I can
                learn from experienced professionals and contribute through clear,
                data-driven analysis.
              </p>
              <a className="text-link" href="#education">
                Explore education <ArrowUpRight size={14} />
              </a>
            </div>
          </div>
        </motion.section>

        <motion.section
          className="content-section skills-section"
          id="skills"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.12 }}
          variants={reveal}
          transition={{ duration: 0.55 }}
        >
          <div className="container">
            <div className="section-heading section-heading-centered">
              <p className="section-kicker">02 / Toolkit</p>
              <h2>Technical <span>skills</span></h2>
              <p className="section-description">Tools and methods I use while learning and building.</p>
            </div>
            <div className="skills-grid">
              {skills.map((skill, index) => (
                <motion.article
                  className="skill-card"
                  key={skill.name}
                  whileHover={{ y: -5 }}
                  transition={{ duration: 0.18 }}
                >
                  <span className="skill-icon">{skill.mark}</span>
                  <p className="skill-label">{skill.label}</p>
                  <h3>{skill.name}</h3>
                  <p className="skill-detail">{skill.detail}</p>
                  <span className="skill-index">{String(index + 1).padStart(2, "0")}</span>
                </motion.article>
              ))}
            </div>
          </div>
        </motion.section>

        <section className="content-section projects-section" id="projects">
          <div className="container">
            <div className="section-heading projects-heading">
              <div>
                <p className="section-kicker">03 / Selected work</p>
                <h2>Projects & <span>practice</span></h2>
              </div>
              <p className="section-description">
                Real work and an honest view of projects currently available.
              </p>
            </div>

            <div className="project-filters" aria-label="Filter projects">
              {["All", "Full Stack", "SQL", "Excel", "Python", "Power BI"].map((item) => (
                <button
                  type="button"
                  key={item}
                  className={filter === item ? "active" : ""}
                  aria-pressed={filter === item}
                  onClick={() => setFilter(item)}
                >
                  {item}
                </button>
              ))}
            </div>

            {visibleProjects.length ? (
              <motion.div className="project-grid" layout>
                {visibleProjects.map((project, index) => (
                  <motion.article
                    className="project-card"
                    key={project.id}
                    layout
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                  >
                    <div className="project-topline">
                      <span className="project-index">
                        {String(projects.indexOf(project) + 1).padStart(2, "0")}
                      </span>
                      <span className="project-label">{project.category}</span>
                    </div>
                    <div className="project-art" aria-label={`${project.title} project preview`}>
                      <div className="art-window">
                        <div className="art-bar"><i /><i /><i /><span>campus / overview</span></div>
                        <div className="art-content">
                          <div className="art-sidebar" />
                          <div className="art-main">
                            <div className="mini-kpis"><i /><i /><i /></div>
                            <div className="mini-chart"><span /><span /><span /><span /><span /></div>
                            <div className="mini-table"><i /><i /><i /></div>
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className="project-details">
                      <h3>{project.title}</h3>
                      <p>{project.description}</p>
                      <div className="project-facts">
                        <div><span>Focus</span><strong>{project.focus}</strong></div>
                        <div><span>Stack</span><strong>{project.stack}</strong></div>
                        <div><span>Includes</span><strong>{project.modules}</strong></div>
                      </div>
                      <div className="project-actions">
                        <a className="project-link" href={project.github} target="_blank" rel="noreferrer">
                          View on GitHub <ArrowUpRight size={14} />
                        </a>
                        <button type="button" className="case-link" onClick={() => setSelectedProject(project)}>
                          View case study
                        </button>
                      </div>
                    </div>
                  </motion.article>
                ))}
              </motion.div>
            ) : (
              <div className="empty-projects">
                <BriefcaseBusiness size={22} />
                <h3>No {filter} projects listed yet</h3>
                <p>Analytics projects will appear here when they are ready to share.</p>
              </div>
            )}
          </div>
        </section>

        <motion.section
          className="content-section education-section"
          id="education"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.15 }}
          variants={reveal}
          transition={{ duration: 0.55 }}
        >
          <div className="container education-layout">
            <div className="section-heading">
              <p className="section-kicker">04 / Academic background</p>
              <h2>Education</h2>
              <p className="section-description">Building a strong foundation in computing and analytics.</p>
            </div>
            <div className="education-list">
              <article className="education-card education-current">
                <span className="education-marker" aria-hidden="true" />
                <div className="education-content">
                  <div className="education-meta"><span className="education-status"><i /> Currently pursuing</span><span>2025–2027</span></div>
                  <h3>MCA Core</h3>
                  <p>K.R. Mangalam University</p>
                  <span className="education-location">Gurugram</span>
                </div>
                <span className="education-order">01</span>
              </article>
              <article className="education-card">
                <span className="education-marker" aria-hidden="true" />
                <div className="education-content">
                  <div className="education-meta"><span>Bachelor&apos;s degree</span></div>
                  <h3>Bachelor of Computer Applications</h3>
                  <p>ISM Patna</p>
                  <span className="education-location">CGPA 7.64</span>
                </div>
                <span className="education-order">02</span>
              </article>
            </div>
          </div>
        </motion.section>

        <section className="certification-section" id="certifications">
          <div className="container certification-layout">
            <div className="section-heading">
              <p className="section-kicker">05 / Continued learning</p>
              <h2>Certification</h2>
            </div>
            <article className="certification-card">
              <span className="certificate-icon"><Check size={16} /></span>
              <div>
                <p className="skill-label">Infosys</p>
                <h3>Python Programming</h3>
                <p>Certificate listed in the resume.</p>
              </div>
              <ArrowUpRight className="certificate-arrow" size={15} />
            </article>
          </div>
        </section>

        <section className="content-section contact-section" id="contact">
          <div className="container contact-grid">
            <div className="contact-copy">
              <p className="section-kicker">06 / Get in touch</p>
              <h2>Let&apos;s talk about <span>data and ideas.</span></h2>
              <p className="section-description">
                Open to internship and full-time opportunities in data analytics,
                based in Gurugram, Haryana, India.
              </p>
              <div className="contact-links">
                <a href="mailto:pankajkumarsah6000@gmail.com">
                  <span>Email</span><strong>pankajkumarsah6000@gmail.com</strong><ArrowUpRight size={13} />
                </a>
                <a href="https://www.linkedin.com/in/pankaj-kumar-sah-0325a2284/" target="_blank" rel="noreferrer">
                  <span>LinkedIn</span><strong>Connect with me</strong><ArrowUpRight size={13} />
                </a>
                <a href="https://github.com/pankajkumarsah6000" target="_blank" rel="noreferrer">
                  <span>GitHub</span><strong>View repositories</strong><ArrowUpRight size={13} />
                </a>
              </div>
            </div>

            <form
              className="contact-form"
              action="https://script.google.com/macros/s/AKfycbzdoeL02wtgwp4QXfbgRdGxGFYC5FmqsbCIjKSS7vHl13oTSUwtvTwFhfVmTaHyFMIf/exec"
              method="POST"
            >
              <div className="form-heading">
                <span>01</span>
                <div><h3>Send a message</h3><p>Fields marked with * are required.</p></div>
              </div>
              <label htmlFor="contact-name">Your name *</label>
              <input id="contact-name" name="Name" type="text" required autoComplete="name" placeholder="Name" />
              <label htmlFor="contact-email">Email address *</label>
              <input id="contact-email" name="Email" type="email" required autoComplete="email" placeholder="you@example.com" />
              <label htmlFor="contact-message">Message *</label>
              <textarea id="contact-message" name="Message" required rows={4} placeholder="What would you like to discuss?" />
              <button className="button button-primary submit-button" type="submit">
                Send message <ArrowUpRight size={14} />
              </button>
            </form>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <div className="container footer-content">
          <a className="footer-brand" href="#home">Pankaj Kumar Sah <span>· Data Analyst</span></a>
          <p>Turning data into a clearer point of view.</p>
          <a href="#home">Back to top ↑</a>
        </div>
      </footer>

      <AnimatePresence>
        {selectedProject && (
          <motion.div
            className="modal-backdrop"
            role="presentation"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onMouseDown={(event) => {
              if (event.target === event.currentTarget) setSelectedProject(null);
            }}
          >
            <motion.article
              className="case-modal"
              role="dialog"
              aria-modal="true"
              aria-labelledby="case-title"
              initial={{ opacity: 0, y: 20, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 12, scale: 0.98 }}
            >
              <button className="modal-close" type="button" aria-label="Close case study" onClick={() => setSelectedProject(null)}>
                <X size={18} />
              </button>
              <p className="section-kicker">Project case study</p>
              <h2 id="case-title">{selectedProject.title}</h2>
              <p>{selectedProject.overview}</p>
              <h3>Project approach</h3>
              <ul>
                {selectedProject.process.map((item) => <li key={item}><Check size={14} /> {item}</li>)}
              </ul>
              <a className="button button-primary" href={selectedProject.github} target="_blank" rel="noreferrer">
                View repository <ExternalLink size={15} />
              </a>
            </motion.article>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
