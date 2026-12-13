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
  ["Windows Forms", "https://cdn.simpleicons.org/windows/fff"],
  [".NET / VB.NET", "https://cdn.simpleicons.org/dotnet/fff"],
  ["Java", "https://cdn.simpleicons.org/openjdk/fff"],
  ["Vercel", "https://cdn.simpleicons.org/vercel/fff"],
  ["Render", "https://cdn.simpleicons.org/render/fff"],
  ["Hostinger", "https://cdn.simpleicons.org/hostinger/fff"],
  ["Playwright", "https://cdn.simpleicons.org/playwright/fff"],
  ["n8n", "https://cdn.simpleicons.org/n8n/fff"],
  ["Hugging Face", "https://cdn.simpleicons.org/huggingface/fff"],
  ["Claude", "https://cdn.simpleicons.org/claude/fff"]
];

const projects = [
  {
    title: "Election QR Scanning and Voter Monitoring System",
    image: "/election-qr-system.png",
    url: "https://election-qr-system.onrender.com/login"
  },
  {
    title: "RHU Cabangan PhilHealth Client Management System",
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

  const move = (amount) =>
    setCurrent(
      (value) => (value + amount + services.length) % services.length
    );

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
        <section id="stack" className="tech-section tech-top">
          <div className="tech-heading">
            <p className="eyebrow">SKILLS & TECHNOLOGIES</p>
            <span>Tools for modern digital products</span>
          </div>

          <div className="tech-marquee">
            <div className="tech-track">
              {[...technologies, ...technologies].map(([name, icon], index) => (
                <div className="tech-item" key={`${name}-${index}`}>
                  <img src={icon} alt="" />
                  <span>{name}</span>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section id="home" className="hero">
          <div className="hero-copy">
            <p className="eyebrow">FULL STACK AI SOFTWARE ENGINEER</p>
            <p className="intro-line">Hi, I’m</p>
            <h1 className="hero-name">NOEL<span>ROMUALDO</span></h1>
            <p className="hero-description">
              I design and build intelligent, scalable, and user-focused
              software systems that solve real-world problems.
            </p>
            <a className="primary-button" href="#contact">Send Inquiry</a>
            <a className="secondary-button" href="#projects">View Works</a>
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

        <section className="section">
          <p className="eyebrow">WHAT I DO</p>
          <h2>Digital solutions made for real needs.</h2>

          <div className="service-carousel" key={current}>
            <small>0{current + 1} / 0{services.length}</small>
            <h3>{services[current][0]}</h3>
            <p>{services[current][1]}</p>
            <div className="carousel-controls">
              <button type="button" onClick={() => move(-1)}>←</button>
              <button type="button" onClick={() => move(1)}>→</button>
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
                  <p>Professional system designed for organized records and efficient workflows.</p>
                  <span>Technology details coming soon.</span>
                  <a className="project-link" href={project.url} target="_blank" rel="noopener noreferrer">
                    View Live System ↗
                  </a>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section id="contact" className="contact-section">
          <div className="contact-panel">
            <p className="eyebrow">CONTACT</p>
            <h2>Let’s build something useful.</h2>

            <div className="contact-list">
              <a href="mailto:noelechonromualdo@gmail.com">
                <span>Email</span>
                <small>noelechonromualdo@gmail.com</small>
              </a>

              <a href="tel:+639482648912">
                <span>Phone</span>
                <small>+63 948 264 8912</small>
              </a>

              <a href="https://www.facebook.com/noelechonromualdo/" target="_blank" rel="noopener noreferrer">
                <span>Facebook</span>
                <small>facebook.com/noelechonromualdo</small>
              </a>

              <div className="contact-location">
                <span>Location</span>
                <small>Cabangan,<br />Zambales,<br />Philippines</small>
              </div>
            </div>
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
