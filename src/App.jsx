import React, { useEffect, useState } from "react";
import "./index.css";

const services = [
  ["Web Development", "Responsive websites for businesses and individuals."],
  ["Mobile Applications", "Custom Android and iOS application solutions."],
  ["Game Development", "Interactive games tailored to project goals."],
  ["Custom Systems", "Software designed around specific business workflows."],
  ["AI Integration", "Automation and artificial intelligence solutions."]
];

const technologies = [
  "IntelliJ IDEA", "Windows Form", "VB.NET", "Java", "Vercel",
  "Render", "Hostinger", "MCP", "Playwright", "n8n",
  "Hugging Face", "Claude Code", "Claude"
];

const projects = [
  {
    title: "Election QR Scanning and Voter Monitoring System",
    description: "A web-based QR scanning and voter monitoring system designed to support organized election monitoring, record management, and efficient data tracking.",
    image: "/election-qr-system.png",
    url: "https://election-qr-system.onrender.com/login"
  },
  {
    title: "RHU Cabangan PhilHealth Client Management System",
    description: "A client management system designed to organize PhilHealth-related records, improve data management, and support efficient workflows for the Rural Health Unit of Cabangan.",
    image: "/rhu-philhealth-system.png",
    url: "https://noelromualdo.pythonanywhere.com/login"
  }
];

export default function App() {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const timer = setInterval(
      () => setCurrent((value) => (value + 1) % services.length),
      4500
    );
    return () => clearInterval(timer);
  }, []);

  const previous = () =>
    setCurrent((value) => (value - 1 + services.length) % services.length);

  const next = () =>
    setCurrent((value) => (value + 1) % services.length);

  return (
    <>
      <header className="navbar">
        <a className="brand" href="#home">NOEL<span>DEV</span></a>
        <nav aria-label="Main navigation">
          <a href="#home">Home</a>
          <a href="#projects">Projects</a>
          <a href="#stack">Tech Stack</a>
          <a href="#contact">Contact</a>
        </nav>
      </header>

      <main>
        <section id="home" className="hero">
          <div className="hero-copy">
            <p className="eyebrow">FULL STACK AI SOFTWARE ENGINEER</p>
            <p className="intro-line">Hi, I’m</p>
            <h1 className="hero-name">NOEL<span>ROMUALDO</span></h1>
            <p className="hero-description">
              I design and build intelligent, scalable, and user-focused
              software systems that solve real-world problems.
            </p>
            <div className="hero-actions">
              <a className="primary-button" href="#contact">Send Inquiry</a>
              <a className="secondary-button" href="#projects">View Works</a>
            </div>
          </div>

          <div className="hero-portrait">
            <div className="portrait-glow" />
            <img src="/profile.jpg" alt="Noel Echon Romualdo" />
          </div>

          <aside className="hero-contact">
            <a href="mailto:noelechonromualdo@gmail.com">Email</a>
            <a href="tel:+639482648912">Phone</a>
            <a href="https://www.facebook.com/noelechonromualdo/" target="_blank" rel="noopener noreferrer">Facebook</a>
            <span>Cabangan, Zambales, Philippines</span>
          </aside>
        </section>

        <section id="services" className="section">
          <p className="eyebrow">WHAT I DO</p>
          <h2>Digital solutions made for real needs.</h2>
          <div className="service-carousel" key={current}>
            <small>0{current + 1} / 0{services.length}</small>
            <h3>{services[current][0]}</h3>
            <p>{services[current][1]}</p>
            <div className="carousel-controls">
              <button type="button" onClick={previous}>←</button>
              <button type="button" onClick={next}>→</button>
            </div>
          </div>
        </section>

        <section id="stack" className="tech-section">
          <p className="eyebrow">SKILLS & TECHNOLOGIES</p>
          <h2>Tools for building modern digital products.</h2>
          <div className="tech-marquee">
            <div className="tech-track">
              {[...technologies, ...technologies].map((tech, index) => (
                <div className="tech-item" key={`${tech}-${index}`}>✦ {tech}</div>
              ))}
            </div>
          </div>
        </section>

        <section id="projects" className="projects-section">
          <p className="eyebrow">SELECTED WORK</p>
          <h2>Systems built to solve real problems.</h2>
          <div className="project-grid">
            {projects.map((project) => (
              <article className="project-card" key={project.title}>
                <img src={project.image} alt={`${project.title} preview`} />
                <div className="project-content">
                  <small>LIVE SYSTEM</small>
                  <h3>{project.title}</h3>
                  <p>{project.description}</p>
                  <span>Technology details coming soon.</span>
                  <a className="project-link" href={project.url} target="_blank" rel="noopener noreferrer">
                    View Live System ↗
                  </a>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section id="contact" className="section contact">
          <p className="eyebrow">CONTACT</p>
          <h2>Let’s build your next digital solution.</h2>
          <div className="contact-links">
            <a href="mailto:noelechonromualdo@gmail.com">Email NoelDev</a>
            <a href="tel:+639482648912">+63 948 264 8912</a>
            <a href="https://www.facebook.com/noelechonromualdo/" target="_blank" rel="noopener noreferrer">Facebook</a>
          </div>
        </section>
      </main>

      <footer>
        <strong>NoelDev</strong>
        <p>Websites · Mobile Apps · Games · Custom Systems · AI</p>
        <small>Cabangan, Zambales, Philippines</small>
      </footer>
    </>
  );
}
