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

  function submit(event) {
    event.preventDefault();
    setSent(true);
  }

  return (
    <>
      <header className="nav">
        <a className="logo" href="#home">NOEL<span>.</span></a>
        <nav aria-label="Main navigation">
          {["About", "Skills", "Projects", "Contact"].map(item => (
            <a href={`#${item.toLowerCase()}`} key={item}>{item}</a>
          ))}
        </nav>
      </header>

      <main>
        <section id="home" className="hero">
          <div>
            <p className="eyebrow">FULL STACK AI SOFTWARE ENGINEER</p>
            <h1>Noel Echon<br /><i>Romualdo.</i></h1>
            <p className="lead">I design and build intelligent, scalable, and user-focused software systems that solve real-world problems.</p>
            <a className="button" href="#projects">Explore My Work</a>
            <a className
