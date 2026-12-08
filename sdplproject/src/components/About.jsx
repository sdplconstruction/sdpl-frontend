import { useState, useEffect, useRef } from "react";
import aboutImage from "../assets/about.png";
import "../styles/about.css";
import { Link } from "react-router-dom";

export default function About() {
  // Counter States
  const [years, setYears] = useState(0);
  const [completed, setCompleted] = useState(0);
  const [ongoing, setOngoing] = useState(0);

  // Start animation only when visible
  const [startCounter, setStartCounter] = useState(false);

  // Reference to About section
  const aboutRef = useRef(null);

  // Detect when About section enters viewport
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setStartCounter(true);
          observer.disconnect(); // Run only once
        }
      },
      {
        threshold: 0.2,
      }
    );

    if (aboutRef.current) {
      observer.observe(aboutRef.current);
    }

    return () => observer.disconnect();
  }, []);

  // Counter Animation
  useEffect(() => {
    if (!startCounter) return;

    const targetYears = 3;
    const targetCompleted = 4;
    const targetOngoing = 5;

    const duration = 1200;
    const interval = 30;
    const totalSteps = duration / interval;

    const yearsStep = targetYears / totalSteps;
    const completedStep = targetCompleted / totalSteps;
    const ongoingStep = targetOngoing / totalSteps;

    let y = 0;
    let c = 0;
    let o = 0;

    const timer = setInterval(() => {
      y += yearsStep;
      c += completedStep;
      o += ongoingStep;

      const currentY = y >= targetYears ? targetYears : Math.ceil(y);
      const currentC = c >= targetCompleted ? targetCompleted : Math.ceil(c);
      const currentO = o >= targetOngoing ? targetOngoing : Math.ceil(o);

      setYears(currentY);
      setCompleted(currentC);
      setOngoing(currentO);

      if (
        currentY === targetYears &&
        currentC === targetCompleted &&
        currentO === targetOngoing
      ) {
        clearInterval(timer);
      }
    }, interval);

    return () => clearInterval(timer);
  }, [startCounter]);

  return (
    <section className="about" ref={aboutRef}>
      <div className="about-image">
        <img src={aboutImage} alt="SDPL Construction Builders" />
      </div>

      <div className="about-content">
        <div className="about-tag-container">
          <span className="about-tag">ABOUT SDPL CONSTRUCTION</span>
        </div>

        <h2>
          Building Trust. Delivering Quality.
          <br />
          Creating the Future.
        </h2>

        <p className="about-text">
          SDPL Construction, a unit of{" "}
          <span className="about-highlight-red">Subharambha Developers Pvt. Ltd.</span>, brings{" "}
          <span className="about-highlight">3 years of industry experience</span> in residential and multi-storey construction, backed by in-house engineers, architects, and our own construction machinery.
        </p>

        <div className="about-stats">
          <div className="stat-card">
            <h3>{years}+</h3>
            <span>Years Experience</span>
          </div>

          <div className="stat-card">
            <h3>{completed}</h3>
            <span>Projects Completed</span>
          </div>

          <div className="stat-card span-full-mobile">
            <h3>{ongoing}</h3>
            <span>Ongoing Projects</span>
          </div>
        </div>

        <Link to="/about" className="about-btn">
          <span>Know More</span>
          <svg
            className="btn-arrow"
            width="16"
            height="16"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <line x1="5" y1="12" x2="19" y2="12"></line>
            <polyline points="12 5 19 12 12 19"></polyline>
          </svg>
        </Link>
      </div>
    </section>
  );
}