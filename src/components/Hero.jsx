import React, { useEffect, useRef } from "react";
import Typed from "typed.js";
import { RESUME_URL, downloadResume } from "../utils/resume";

const Hero = () => {
  const el = useRef(null);

  useEffect(() => {
    const typed = new Typed(el.current, {
      strings: [
        "Frontend Developer",
        "Full-Stack Developer",
        "Software Developer"
      ],
      typeSpeed: 70,
      backSpeed: 40,
      backDelay: 1800,
      loop: true,
      smartBackspace: true
    });

    return () => typed.destroy();
  }, []);

  return (
    <section className="home1" id="home">
      <div className="max-width hero-container">

        <div className="hero-main">

          {/* Hero Content */}
          <div className="home-content">

            <div className="text-1">
              Hello, I'm
            </div>

            <h1 className="text-2">
              Srudhi P G
            </h1>

            <div className="text-3">
              <span ref={el} className="typing"></span>
            </div>

            <p className="hero-description">
              Software Developer with <strong>1.5 years</strong> of
              professional experience building scalable,
              responsive, and user-friendly web applications.
            </p>

            {/* Action Buttons */}
            <div className="hero-actions">

              <a href="#contact" className="hero-primary-btn">
                <span
                  className="iconify"
                  data-icon="ph:paper-plane-tilt-fill"
                ></span>
                Contact Me
              </a>

              <a
                href={RESUME_URL}
                target="_blank"
                rel="noopener noreferrer"
                onClick={downloadResume}
                className="hero-secondary-btn"
              >
                <span
                  className="iconify"
                  data-icon="lucide:download"
                ></span>
                Download Resume
              </a>

            </div>
          </div>

          {/* Hero Illustration */}
          <div className="hero-visual">
            <img
              src="/images/hero-developer.png"
              alt="Software developer working on a laptop"
              className="hero-developer-img"
              fetchPriority="high"
            />
          </div>

        </div>

        {/* Professional Highlights */}
        <div className="hero-stats">

          <div className="hero-stat">
            <h3>1.5 Years</h3>
            <p>Professional Experience</p>
          </div>

          <div className="hero-stat">
            <h3>4+</h3>
            <p>Core Product Modules</p>
          </div>

          <div className="hero-stat">
            <h3>6</h3>
            <p>Portfolio Projects</p>
          </div>

        </div>

      </div>
    </section>
  );
};

export default Hero;