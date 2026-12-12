import { useState } from "react";
import "./index.css";

const skills = [
  "Full Stack Development", "Artificial Intelligence",
  "Web Application Development", "Backend Development",
  "Database Design", "API Integration", "Automation",
  "System Architecture", "UI/UX Development", "Software Testing"
];

const projects = [
  {
    title: "Election QR Scanning and Voter Monitoring System",
    description: "A web-based QR scanning and voter monitoring system designed to support organized election monitoring, record management, and efficient data tracking.",
    image: "/profile-cafe.jpg",
    url: "https://election-qr-system.onrender.com/login"
  },
  {
    title: "RHU Cabangan PhilHealth Client Management System",
    description: "A client management system designed to organize PhilHealth-related records, improve data management, and support efficient workflows for the Rural Health Unit of Cabangan.",
    image: "/profile-mirror.jpg",
    url: "https://noelromualdo.pythonanywhere.com/login"
  }
];

const steps = [
  "Understand the problem", "Plan the solution", "Design the system",
  "Build and integrate", "Test and improve", "Deliver a reliable product"
];

export default function App() {
  const [sent, setSent] = useState(false);

  function handleSubmit(event) {
    event.preventDefault();
    setSent(true);
    event.currentTarget.reset();
  }

  return (
    <>
      <header className="nav">
        <a className="logo" href="#home">NOEL<span>.</span></a>
        <nav aria-label="Main navigation">
          <a href="#about">About</a>
          <a href="#skills">Skills</a>
          <a href="#projects">Projects</a>
          <a href="#contact">Contact</a>
        </nav>
      </header>

      <main>
        <section id="home" className="hero">
          <div>
            <p className="eyebrow">FULL STACK AI SOFTWARE ENGINEER</p>
            <h1>Noel Echon<br /><i>Romualdo.</i></h1>
            <p className="lead">
              I design and build intelligent, scalable, and user-focused
              software systems that solve real-world problems.
            </p>
            <a className="button" href="#projects">Explore My Work</a>
            <a className="button dark" href="#contact">Contact Me</a>
          </div>
          <div className="visual">
            <div className="orb" />
            <img src="/profile-cafe.jpg" alt="Noel Echon Romualdo" />
          </div>
        </section>

        <section id="about" className="section about">
          <div>
            <p className="eyebrow">ABOUT</p>
            <h2>Building useful technology with clarity and purpose.</h2>
            <p>
              Noel Echon Romualdo is a Full Stack AI Software Engineer who
              builds modern web applications, intelligent systems, automation
              tools, backend services, and data-driven software solutions.
            </p>
          </div>
          <img src="/profile-mirror.jpg" alt="Noel Echon Romualdo taking a mirror selfie" />
        </section>

        <section id="skills" className="section">
          <p className="eyebrow">CAPABILITIES</p>
          <h2>Skills that turn ideas into reliable products.</h2>
          <div className="grid">
            {skills.map((skill) => <article className="card" key={skill}>{skill}</article>)}
          </div>
        </section>

        <section id="projects" className="section">
          <p className="eyebrow">SELECTED WORK</p>
          <h2>Projects designed to solve real problems.</h2>
          <div className="projects">
            {projects.map((project) => (
              <article className="project" key={project.title}>
                <img src={project.image} alt="" />
                <h3>{project.title}</h3>
                <p>{project.description}</p>
                <small>Technology details coming soon.</small>
                <br />
                <a
                  className="button dark"
                  href={project.url}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  View Live System ↗
                </a>
              </article>
            ))}
          </div>
        </section>

        <section className="section process">
          <p className="eyebrow">HOW I WORK</p>
          <h2>From problem to dependable product.</h2>
          {steps.map((step, index) => (
            <p className="step" key={step}>
              <b>0{index + 1}</b>{step}
            </p>
          ))}
        </section>

        <section id="contact" className="section">
          <p className="eyebrow">CONTACT</p>
          <h2>Let’s build something useful.</h2>
          <form onSubmit={handleSubmit}>
            <input name="name" placeholder="Name" required />
            <input name="email" type="email" placeholder="Email" required />
            <textarea name="message" placeholder="Message" rows="6" required />
            <button className="button dark" type="submit">Send Message</button>
          </form>
          {sent && <p className="notice">Thank you. Your message is ready to be connected to an email service.</p>}
        </section>
      </main>

      <footer>
        <strong>Noel Echon Romualdo</strong>
        <p>Full Stack AI Software Engineer</p>
        <span>GitHub · LinkedIn · Email</span>
      </footer>
    </>
  );
}
