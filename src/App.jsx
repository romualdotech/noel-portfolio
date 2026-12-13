import { useState } from "react";
import "./index.css";

const services = [
  ["Web Development", "Responsive and user-friendly websites for businesses and individuals."],
  ["Mobile Applications", "Custom mobile solutions for Android and iOS platforms."],
  ["Game Development", "Interactive and engaging games tailored to project goals."],
  ["Custom Systems", "Software systems designed around specific business workflows."],
  ["AI Integration", "Automation and artificial intelligence solutions for modern products."]
];

const techStack = [
  "Frontend Development",
  "Backend Development",
  "Mobile App Development",
  "Game Development",
  "Database Systems",
  "Artificial Intelligence",
  "Custom Software",
  "API Integration"
];

export default function App() {
  const [current, setCurrent] = useState(0);

  const previous = () =>
    setCurrent((current - 1 + services.length) % services.length);

  const next = () =>
    setCurrent((current + 1) % services.length);

  return (
    <>
      <header className="navbar">
        <a className="brand" href="#home">
          NOEL<span>DEV</span>
        </a>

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
              systems, and AI-powered digital solutions for businesses and
              individuals.
            </p>

            <a className="primary-button" href="#contact">
              Start a Project
            </a>
            <a className="secondary-button" href="#services">
              Explore Services
            </a>
          </div>

          <div className="hero-card">
            <span>NOEL</span>
            <strong>DEV</strong>
            <p>Software development for useful digital experiences.</p>
          </div>
        </section>

        <section id="services" className="section">
          <p className="eyebrow">WHAT I DO</p>
          <h2>Digital solutions made for real needs.</h2>

          <div className="service-carousel">
            <div className="service-number">
              {String(current + 1).padStart(2, "0")} /{" "}
              {String(services.length).padStart(2, "0")}
            </div>

            <h3>{services[current][0]}</h3>
            <p>{services[current][1]}</p>

            <div className="carousel-controls">
              <button type="button" onClick={previous} aria-label="Previous service">
                ←
              </button>
              <button type="button" onClick={next} aria-label="Next service">
                →
              </button>
            </div>
          </div>
        </section>

        <section id="stack" className="section stack-section">
          <p className="eyebrow">CAPABILITIES</p>
          <h2>Flexible expertise for modern projects.</h2>

          <div className="stack-track">
            {techStack.map((item) => (
              <div className="stack-item" key={item}>
                <span>✦</span>
                {item}
              </div>
            ))}
          </div>
        </section>

        <section id="about" className="section about">
          <p className="eyebrow">ABOUT NOELDEV</p>
          <h2>Reliable digital services from Cabangan, Zambales.</h2>
          <p>
            NoelDev develops websites, mobile applications, games, custom
            systems, and artificial intelligence solutions tailored to the
            needs of businesses and individuals.
          </p>
        </section>

        <section id="contact" className="section contact">
          <p className="eyebrow">CONTACT</p>
          <h2>Let’s build your next digital solution.</h2>

          <div className="contact-links">
            <a href="mailto:noelechonromualdo@gmail.com">
              Email NoelDev
            </a>
            <a href="tel:+639482648912">
              +63 948 264 8912
            </a>
            <a
              href="https://www.facebook.com/noelechonromualdo/"
              target="_blank"
              rel="noopener noreferrer"
            >
              Facebook
            </a>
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
