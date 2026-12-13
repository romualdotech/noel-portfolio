import { useEffect, useState } from "react";
import "./index.css";

const services = [
  ["Web Development", "Responsive websites for businesses and individuals."],
  ["Mobile Applications", "Custom Android and iOS application solutions."],
  ["Game Development", "Interactive games tailored to your project goals."],
  ["Custom Systems", "Software designed around your business workflow."],
  ["AI Integration", "Automation and artificial intelligence solutions."]
];

const technologies = [
  "IntelliJ IDEA", "Windows Form", "VB.NET", "Java", "Vercel",
  "Render", "Hostinger", "MCP", "Playwright", "n8n",
  "Hugging Face", "Claude Code", "Claude"
];

export default function App() {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrent((value) => (value + 1) % services.length);
    }, 4500);

    return () => clearInterval(timer);
  }, []);

  const previous = () => {
    setCurrent((value) => (value - 1 + services.length) % services.length);
  };

  const next = () => {
    setCurrent((value) => (value + 1) % services.length);
  };

  return (
    <>
      <header className="navbar">
        <a className="brand" href="#home">NOEL<span>DEV</span></a>

        <nav aria-label="Main navigation">
          <a href="#services">Services</a>
          <a href="#stack">Tech Stack</a>
          <a href="#about">About</a>
          <a href="#contact">Contact</a>
        </nav>
      </header>

      <main>
        <section id="home" className="hero">
          <div className="hero-content">
            <p className="eyebrow">DIGITAL PRODUCTS · CUSTOM SOFTWARE · AI</p>
            <h1>Technology built around your vision.</h1>
            <p className="hero-text">
              NoelDev creates websites, mobile applications, games, custom
              systems, and AI-powered digital solutions.
            </p>
            <a className="primary-button" href="#contact">Start a Project</a>
            <a className="secondary-button" href="#services">Explore Services</a>
          </div>

          <div className="hero-card">
            <img src="/profile.jpg" alt="NoelDev" className="profile-photo" />
            <span>NOEL</span>
            <strong>DEV</strong>
            <p>Software development for useful digital experiences.</p>
          </div>
        </section>

        <section id="services" className="section">
          <p className="eyebrow">WHAT I DO</p>
          <h2>Digital solutions made for real needs.</h2>

          <div className="service-carousel" key={current}>
            <small>
              {String(current + 1).padStart(2, "0")} /{" "}
              {String(services.length).padStart(2, "0")}
            </small>
            <h3>{services[current][0]}</h3>
            <p>{services[current][1]}</p>

            <div className="carousel-controls">
              <button onClick={previous} aria-label="Previous service">←</button>
              <button onClick={next} aria-label="Next service">→</button>
            </div>
          </div>
        </section>

        <section id="stack" className="tech-section">
          <p className="eyebrow">SKILLS & TECHNOLOGIES</p>
          <h2>Tools for building modern digital products.</h2>

          <div className="tech-marquee">
            <div className="tech-track">
              {[...technologies, ...technologies].map((technology, index) => (
                <div className="tech-item" key={`${technology}-${index}`}>
                  <span>✦</span>{technology}
                </div>
              ))}
            </div>
          </div>
        </section>

        <section id="about" className="section about">
          <p className="eyebrow">ABOUT NOELDEV</p>
          <h2>Reliable digital services from Cabangan, Zambales.</h2>
          <p>
            NoelDev develops websites, mobile applications, games, custom
            systems, and artificial intelligence solutions for businesses and
            individuals.
          </p>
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
