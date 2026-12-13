
import React from 'react';

const experiences = [
  {
    role: "Associate Software Developer",
    company: "Clodura.AI",
    duration: "Feb 2025 – Jul 2026",
    logo: "/images/clodura_systems_logo.jpeg",
    description:
      "Worked on an AI-powered B2B sales intelligence and lead generation platform, developing scalable, responsive, and user-friendly web applications.",
    highlights: [
      { value: "1.5 Years", label: "Professional Experience" },
      { value: "4+", label: "Core Product Modules" }
    ],
    details: [
      "Developed and enhanced core product modules, including Pricing & Payment UI, Templates UI, Inbox UI, and Search Filters.",
      "Built responsive, reusable, and scalable UI components using React.js, Next.js, Angular, JavaScript, HTML, and CSS.",
      "Managed application state and optimized data fetching using Redux Toolkit and RTK Query.",
      "Integrated REST APIs to enable dynamic data rendering and seamless frontend-backend communication.",
      "Improved application performance by optimizing API calls and reducing redundant data fetching.",
      "Identified, debugged, and resolved functional, UI, and cross-browser compatibility issues.",
      "Contributed to frontend architecture, component reusability, and code maintainability.",
      "Collaborated with cross-functional teams to develop and deliver production-ready features."
    ],
    technologies: [
      "React.js",
      "Next.js",
      "Angular",
      "JavaScript",
      "Redux Toolkit",
      "RTK Query",
      "HTML5",
      "CSS3",
      "REST APIs",
      "Git"
    ]
  }
];

const Experience = () => {
  return (
    <section className="experience" id="experience">
      <div className="max-width">
        <h2 className="title">Experience</h2>

        <div className="timeline-container">
          <div className="timeline-line"></div>

          {experiences.map((exp) => (
            <div key={exp.company} className="timeline-item">

              <div className="timeline-badge">
                <span className="badge-pulse"></span>
              </div>

              <div className="timeline-card">

                {/* Company Information */}
                <div className="card-header">
                  <img
                    src={exp.logo}
                    alt={`${exp.company} Logo`}
                    className="exp-company-logo"
                  />

                  <div className="company-info">
                    <h3>{exp.role}</h3>
                    <h4>{exp.company}</h4>
                    <p className="exp-duration">
                      {exp.duration}
                    </p>
                  </div>
                </div>

                {/* Professional Summary */}
                <p className="exp-description">
                  {exp.description}
                </p>

                {/* Experience Highlights */}
                <div className="exp-highlights">
                  {exp.highlights.map((highlight) => (
                    <div
                      key={highlight.label}
                      className="exp-highlight-item"
                    >
                      <h3>{highlight.value}</h3>
                      <p>{highlight.label}</p>
                    </div>
                  ))}
                </div>

                {/* Responsibilities */}
                <h4 className="exp-subtitle">
                  Key Responsibilities & Achievements
                </h4>

                <ul className="details-list">
                  {exp.details.map((detail) => (
                    <li key={detail}>{detail}</li>
                  ))}
                </ul>

                {/* Technology Stack */}
                <div className="exp-tech-section">
                  <h4 className="exp-subtitle">
                    Technologies Used
                  </h4>

                  <div className="exp-tech-stack">
                    {exp.technologies.map((tech) => (
                      <span key={tech} className="exp-tech-tag">
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Experience;
