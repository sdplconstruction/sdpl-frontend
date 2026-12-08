import { useRef, useState } from "react";
import aboutBanner from "../assets/about-banner.png";
import {
  FaLightbulb,
  FaAward,
  FaShieldAlt,
  FaHardHat,
  FaHandshake,
  FaCheckCircle,
  FaComments,
  FaDraftingCompass,
  FaClipboardCheck,
  FaSearch,
  FaKey,
  FaBuilding,
  FaTools,
  FaCogs,
  FaChevronLeft,
  FaChevronRight,
} from "react-icons/fa";
import director1Img from "../assets/team/ManagingDirector1.jpeg";
import director2Img from "../assets/team/ManagingDirector2.jpeg";
// import financedirectorImg from "../assets/team/FinanceDirector.jpeg";
// import procurementdirectorImg from "../assets/team/ProcurementDirector.jpeg";
// import salesheadImg from "../assets/team/SalesHead.jpeg";
// import projectarchitectImg from "../assets/team/ProjectArchitect.jpeg";
// import civilengineerImg from "../assets/team/CivilEngineer.jpeg";

import { useNavigate } from "react-router-dom";
import Footer from "../components/Footer";
import "../styles/aboutpage.css";

function MobileCarousel({ items, renderItem, ariaLabel }) {
  const trackRef = useRef(null);
  const [activeIndex, setActiveIndex] = useState(0);

  const handleScroll = () => {
    const el = trackRef.current;
    if (!el) return;
    const cardWidth = el.firstElementChild?.clientWidth || 280;
    const gap = 14;
    const index = Math.round(el.scrollLeft / (cardWidth + gap));
    setActiveIndex(Math.max(0, Math.min(items.length - 1, index)));
  };

  const scrollByStep = (direction) => {
    const el = trackRef.current;
    if (!el) return;
    const cardWidth = el.firstElementChild?.clientWidth || 280;
    const gap = 14;
    el.scrollBy({
      left: direction * (cardWidth + gap),
      behavior: "smooth",
    });
  };

  const scrollToIndex = (idx) => {
    const el = trackRef.current;
    if (!el) return;
    const cardWidth = el.firstElementChild?.clientWidth || 280;
    const gap = 14;
    el.scrollTo({
      left: idx * (cardWidth + gap),
      behavior: "smooth",
    });
    setActiveIndex(idx);
  };

  return (
    <div className="sdpl-mobile-carousel-wrap" aria-label={ariaLabel}>
      <div
        ref={trackRef}
        className="sdpl-carousel-track"
        onScroll={handleScroll}
      >
        {items.map((item, idx) => (
          <div key={idx} className="sdpl-carousel-slide">
            {renderItem(item, idx)}
          </div>
        ))}
      </div>

      <div className="sdpl-carousel-controls">
        <button
          type="button"
          className="sdpl-carousel-btn"
          onClick={() => scrollByStep(-1)}
          aria-label="Previous slide"
        >
          <FaChevronLeft />
        </button>

        <div className="sdpl-carousel-dots">
          {items.map((_, idx) => (
            <button
              key={idx}
              type="button"
              className={`sdpl-carousel-dot ${activeIndex === idx ? "active" : ""}`}
              onClick={() => scrollToIndex(idx)}
              aria-label={`Go to item ${idx + 1}`}
            />
          ))}
        </div>

        <button
          type="button"
          className="sdpl-carousel-btn"
          onClick={() => scrollByStep(1)}
          aria-label="Next slide"
        >
          <FaChevronRight />
        </button>
      </div>
    </div>
  );
}

export default function AboutPage() {
  const navigate = useNavigate();

  const teamMembers = [
    { name: "Mr. Babaji Charan Mallick", designation: "Managing Director", image: director1Img },
    { name: "Mrs. Rajashree Swain", designation: "Managing Director", image: director2Img },
    // { name: "Mr. Sushant Mallick", designation: "CFO", image: financedirectorImg },
    // { name: "Mr. Muktikant Swain", designation: "COO", image: procurementdirectorImg },
    // { name: "Mr. Jayant Kumar Rout", designation: "Sales Head", image: salesheadImg },
    { name: "Ar. Prabin Panda", designation: "Chief Architect", image: null },
    // { name: "Er. Debasish Mohakud", designation: "Civil Engineer", image: civilengineerImg },
    { name: "Mrs. Sasmita Nayak", designation: "Legal Advisor", image: null },
    { name: "Er. P Barik", designation: "Sr. Civil Engg.", image: null },
  ];

  const pipelineMetrics = [
    { value: "4", label: "Completed & Handed Over" },
    { value: "5", label: "Currently Ongoing" },
    { value: "3", label: "Upcoming in Pipeline" },
    { value: "12", label: "Total Project Pipeline" },
  ];

  const portfolioCategories = [
    {
      badge: "02 Projects",
      status: "Completed & Active",
      title: "S+2 Residential Buildings",
      desc: "Multi-floor residential structures executed with structural precision, sound footing design, and quality finishes.",
    },
    {
      badge: "03 Projects",
      status: "Residential & Commercial",
      title: "G+3 Building Projects",
      desc: "Multi-storey buildings engineered for durability, efficient space planning, and dependable site supervision.",
    },
    {
      badge: "02 Projects",
      status: "Upcoming Pipeline",
      title: "Upcoming S+4 Developments",
      desc: "Next-phase multi-storey developments currently advancing through planning, design, and pre-execution stages.",
    },
    {
      badge: "Custom Scope",
      status: "Tailored Builds",
      title: "Small-Scale Residential Projects",
      desc: "Independent residential and civil construction works delivered with the same technical standards and care.",
    },
  ];

  const machineryList = [
    "4 Concrete Mixture Machines",
    "1 Own Pulling Machine",
    "Concrete Vibrator Machines",
    "Concrete Cutting Machines",
    "Bar Cutting & Bar Bending Machines",
    "Welding Machines & Water Pumps",
    "Construction Scaffolding & Supporting Materials",
    "Shuttering & Formwork Equipment",
    "Ladders, Safety Equipment & Essential Site Tools",
  ];

  const strengthsList = [
    {
      title: "Parent Company Backing",
      icon: <FaShieldAlt />,
      desc: "Strong organizational and technical support from Subharambha Developers Pvt. Ltd.",
    },
    {
      title: "In-House Engineering & Design",
      icon: <FaLightbulb />,
      desc: "Dedicated in-house civil engineer, architect, and technical supervision team.",
    },
    {
      title: "Own Machinery & Equipment",
      icon: <FaAward />,
      desc: "In-house fleet of concrete mixers, pulling machine, bar cutters, vibrators, and formwork.",
    },
    {
      title: "Multi-Storey Track Record",
      icon: <FaHardHat />,
      desc: "Proven delivery in S+2 and G+3 buildings with upcoming S+4 residential developments.",
    },
    {
      title: "End-to-End Approvals",
      icon: <FaHandshake />,
      desc: "Complete liaison, documentation, and statutory building plan approval coordination.",
    },
    {
      title: "Quality, Safety & Timely Delivery",
      icon: <FaCheckCircle />,
      desc: "Ability to manage multiple projects simultaneously with strict safety and handover timelines.",
    },
  ];

  const workflowSteps = [
    {
      no: "01",
      title: "Consultation & Layout",
      icon: <FaComments />,
      text: "Initial project assessment, architectural planning, and functional building layout design.",
    },
    {
      no: "02",
      title: "Plan & Structural Design",
      icon: <FaDraftingCompass />,
      text: "Detailed building plan preparation with structural and civil engineering coordination.",
    },
    {
      no: "03",
      title: "Statutory Approvals",
      icon: <FaClipboardCheck />,
      text: "Building plan submission, government department liaison, and statutory permissions.",
    },
    {
      no: "04",
      title: "Site Execution",
      icon: <FaHardHat />,
      text: "Construction backed by our own machinery, skilled workforce, and site supervisors.",
    },
    {
      no: "05",
      title: "Technical Supervision",
      icon: <FaSearch />,
      text: "Continuous quality checks and adherence to approved plans and technical standards.",
    },
    {
      no: "06",
      title: "Final Handover",
      icon: <FaKey />,
      text: "Timely project completion and quality-assured handover that creates lasting value.",
    },
  ];

  const filteredLeadership = teamMembers.filter(
    (member) => member.designation !== "Managing Director"
  );

  return (
    <div className="about-page-wrapper">
      {/* HERO SECTION */}
      <section className="about-banner">
        <img src={aboutBanner} alt="SDPL Construction Banner" className="about-banner-image" />
        <div className="about-banner-overlay" />
        <div className="about-banner-content animate-fade-up">
          <p className="about-banner-tag">About Us — A Unit of Subharambha Developers Pvt. Ltd.</p>
          <h1>
            Building Trust. Delivering Quality. <br />
            Creating the Future.
          </h1>
          <p>
            SDPL Construction is an emerging construction division committed to delivering quality residential and multi-storey infrastructure solutions with professionalism, reliability, and timely execution.
          </p>
        </div>
      </section>

      {/* COMPANY INTRO & VISION */}
      <section className="intro-section">
        <div className="intro-left animate-fade-left">
          <p className="section-tag">WHO WE ARE</p>
          <h2>Building Strong Foundations for a Better Tomorrow.</h2>
          <p className="desc-paragraph">
            SDPL Construction, a construction division of <strong>Subharambha Developers Pvt. Ltd.</strong>, brings 3 years of focused industry experience—having successfully completed and handed over <strong>4 projects</strong>, managing <strong>5 ongoing projects</strong>, and preparing <strong>3 upcoming projects</strong> across a 12-project pipeline.
          </p>
          <p className="desc-paragraph">
            Our portfolio spans residential and multi-storey construction, including <strong>S+2</strong> and <strong>G+3</strong> structures alongside upcoming <strong>S+4</strong> developments. Backed by our parent company, in-house civil engineers and architects, and our own construction machinery, we deliver workmanship defined by structural excellence and complete client satisfaction.
          </p>
        </div>

        {/* FOUNDERS' VISION & MISSION */}
        <div className="vision-card animate-fade-right">
          <h3>Founders' Vision</h3>
          <div className="founders-flex">
            <div className="founder-block">
              <div className="founder-img-wrapper">
                <img src={director1Img} alt="Mr. Babaji Charan Mallick" />
              </div>
              <h4>Mr. Babaji Charan Mallick</h4>
              <span className="founder-role">Managing Director</span>
            </div>

            <div className="founder-block">
              <div className="founder-img-wrapper">
                <img src={director2Img} alt="Mrs. Rajashree Swain" />
              </div>
              <h4>Mrs. Rajashree Swain</h4>
              <span className="founder-role">Managing Director</span>
            </div>
          </div>
          <div className="vision-quote">
            <p>
              "To become a trusted and recognized name in the construction and real estate development industry by delivering quality infrastructure, adopting modern construction practices, and establishing long-term relationships with our clients through <strong>Subharambha Developers Pvt. Ltd.</strong>"
            </p>
          </div>
        </div>
      </section>

      {/* PROJECT PORTFOLIO & EXPERIENCE */}
      <section className="sdpl-experience-section">
        <div className="sdpl-experience-container">
          <div className="section-header animate-fade-up">
            <p className="section-tag-center">EXPERIENCE &amp; PROJECT PORTFOLIO</p>
            <h2>Our Building Experience</h2>
            <p className="section-subtitle-dark">
              Backed by 3 years of construction experience under Subharambha Developers Pvt. Ltd., we manage multi-site execution from planning and statutory approvals to final handover.
            </p>
          </div>

          {/* 4-Metric Pipeline Strip (2x2 on mobile) */}
          <div className="sdpl-pipeline-strip animate-fade-up">
            {pipelineMetrics.map((metric, idx) => (
              <div key={idx} className="sdpl-pipeline-item">
                <span className="sdpl-pipeline-value">{metric.value}</span>
                <span className="sdpl-pipeline-label">{metric.label}</span>
              </div>
            ))}
          </div>

          {/* Balanced 2x2 Category Grid (stays 2-col on mobile) */}
          <div className="sdpl-portfolio-grid">
            {portfolioCategories.map((item, index) => (
              <div
                key={index}
                className="sdpl-portfolio-card animate-fade-up"
                style={{ animationDelay: `${index * 0.08}s` }}
              >
                <div className="sdpl-portfolio-top">
                  <div className="sdpl-portfolio-icon">
                    <FaBuilding />
                  </div>
                  <div className="sdpl-portfolio-meta">
                    <span className="sdpl-portfolio-badge">{item.badge}</span>
                    <span className="sdpl-portfolio-status">{item.status}</span>
                  </div>
                </div>

                <h3 className="sdpl-portfolio-title">{item.title}</h3>
                <p className="sdpl-portfolio-desc">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* LEADERSHIP & IN-HOUSE TECHNICAL TEAM */}
      <section className="team-section">
        <div className="section-container">
          <div className="section-header animate-fade-up">
            <p className="section-tag-center">IN-HOUSE TECHNICAL &amp; LEADERSHIP TEAM</p>
            <h2>Meet Our Expertise Behind SDPL</h2>
            <p className="section-subtitle-dark">
              Supported by our in-house Civil Engineer, Architect, Site Supervisors, Technical Staff, and skilled construction workforce for seamless planning and site execution.
            </p>
          </div>

          <div className="team-grid">
            {filteredLeadership.map((member, index) => (
              <div
                key={index}
                className="team-card animate-fade-up"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className="team-img-circle">
                  {member.image ? (
                    <img src={member.image} alt={member.name} />
                  ) : (
                    <span className="placeholder-avatar">👤</span>
                  )}
                </div>
                <h4>{member.name}</h4>
                <span className="team-role">{member.designation}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* MACHINERY & EQUIPMENT (Grid on desktop, Swipe Carousel on mobile) */}
      <section className="values-section">
        <div className="section-header animate-fade-up">
          <p className="section-tag-center">OWN INFRASTRUCTURE &amp; FLEET</p>
          <h2>Machinery &amp; Equipment</h2>
          <p className="section-subtitle-dark">
            SDPL Construction maintains its own machinery and essential site resources to ensure better operational control, quality standards, and timely completion across multiple sites.
          </p>
        </div>

        <div className="values-grid sdpl-desktop-only">
          {machineryList.map((machine, index) => (
            <div
              key={index}
              className="value-card animate-scale"
              style={{ animationDelay: `${index * 0.06}s` }}
            >
              <div className="value-icon-box">
                {index % 2 === 0 ? <FaCogs /> : <FaTools />}
              </div>
              <div>
                <h4>{machine}</h4>
                <p>Company-owned equipment supporting daily site operations and quality execution.</p>
              </div>
            </div>
          ))}
        </div>

        <MobileCarousel
          ariaLabel="Machinery and equipment carousel"
          items={machineryList}
          renderItem={(machine, index) => (
            <div className="value-card sdpl-carousel-card">
              <div className="value-icon-box">
                {index % 2 === 0 ? <FaCogs /> : <FaTools />}
              </div>
              <div>
                <h4>{machine}</h4>
                <p>Company-owned equipment supporting daily site operations and quality execution.</p>
              </div>
            </div>
          )}
        />
      </section>

      {/* CORE STRENGTHS & MISSION (2-col on mobile) */}
      <section className="values-section">
        <div className="section-header animate-fade-up">
          <p className="section-tag-center">OUR MISSION &amp; CORE STRENGTHS</p>
          <h2>Why Choose SDPL Construction</h2>
          <p className="section-subtitle-dark">
            Our mission is to provide reliable, cost-effective, and quality construction solutions through professional expertise, skilled manpower, modern machinery, and efficient execution.
          </p>
        </div>
        <div className="values-grid">
          {strengthsList.map((item, index) => (
            <div
              key={index}
              className="value-card animate-scale"
              style={{ animationDelay: `${index * 0.08}s` }}
            >
              <div className="value-icon-box">{item.icon}</div>
              <div>
                <h4>{item.title}</h4>
                <p>{item.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* PLANNING, DESIGN & WORKFLOW (Grid on desktop, Swipe Carousel on mobile) */}
      <section className="workflow-section">
        <div className="section-container">
          <div className="section-header animate-fade-up">
            <p className="section-tag-center">PLANNING, DESIGN &amp; EXECUTION</p>
            <h2>How We Build Your Project</h2>
          </div>

          <div className="workflow-grid sdpl-desktop-only">
            {workflowSteps.map((step, index) => (
              <div
                key={index}
                className="workflow-card animate-fade-up"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className="workflow-card-header">
                  <div className="workflow-number">{step.no}</div>
                  <div className="workflow-line" />
                </div>
                <div className="workflow-icon-circle">{step.icon}</div>
                <h3>{step.title}</h3>
                <div className="workflow-divider" />
                <p>{step.text}</p>
              </div>
            ))}
          </div>

          <MobileCarousel
            ariaLabel="Construction workflow carousel"
            items={workflowSteps}
            renderItem={(step) => (
              <div className="workflow-card sdpl-carousel-card">
                <div className="workflow-card-header">
                  <div className="workflow-number">{step.no}</div>
                  <div className="workflow-line" />
                </div>
                <div className="workflow-icon-circle">{step.icon}</div>
                <h3>{step.title}</h3>
                <div className="workflow-divider" />
                <p>{step.text}</p>
              </div>
            )}
          />
        </div>
      </section>

      {/* FLOATING RED STATS & CTA BOX CONTAINER */}
      <section className="about-cta-stats-section">
        <div className="about-cta-stats-banner">
          <div className="stats-grid">
            {[
              { number: "3+", title: "Years Experience" },
              { number: "4", title: "Projects Completed" },
              { number: "5", title: "Ongoing Projects" },
              { number: "12", title: "Total Project Pipeline" },
            ].map((item, index) => (
              <div key={index} className="stat-box animate-scale">
                <h2>{item.number}</h2>
                <p>{item.title}</p>
              </div>
            ))}
          </div>

          <div className="cta-content animate-fade-up">
            <h2>Ready to Build Strong Foundations Together?</h2>
            <p>
              From initial planning, architectural design, and statutory approvals to final construction and handover, SDPL Construction delivers excellence at every stage.
            </p>
            <button className="cta-btn-white" onClick={() => navigate("/contact-us")}>
              Contact Us Today
            </button>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}