
import React, { useEffect, useRef } from 'react';
import { RESUME_URL, downloadResume } from "../utils/resume";

const About = () => {


  return (
    <section className="about section" id="about">
      <div className="max-width">
        <h2 className="title">About Me</h2>

        <div className="about-content">

          {/* Profile Image */}
          <div className="home-img">
            <img
              src="/images/profile.png"
              alt="Srudhi P G - Software Developer"
              loading="lazy"
            />
          </div>

          <div className="column right">

            {/* Professional Introduction */}
            <div className="text" id="user-detail-name">
              <div className="about-name">
                I'm Srudhi
              </div>

              <div className="about-role">
                Frontend Developer & Full-Stack Developer
              </div>
            </div>

            {/* Professional Summary */}
            <div id="user-detail-intro">
              <p>
                I'm a Software Developer with 1.5 years of professional experience
                building scalable and user-friendly web applications. Previously, I worked as
                an Associate Software Developer at Clodura.AI, contributing to an AI-powered B2B SaaS platform.
              </p>

              <p>
                I specialize in frontend development using React.js, Next.js,
                Angular, JavaScript, Redux Toolkit, and RTK Query, with
                hands-on experience in REST API integration, performance
                optimization, and reusable component development.
              </p>

              <p>
                I also build full-stack applications using Node.js,
                Express.js, and MongoDB. I'm currently open to Frontend, React,
                and Full-Stack Developer opportunities where I can contribute to meaningful
                products and continue growing as a software engineer.
              </p>

            </div>

            {/* Resume and Social Links */}
            <div className="btns">

              <a
                href={RESUME_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="nav-link resume"
                id="resume-button-2"
                onClick={downloadResume}
              >
                Download Resume
              </a>

              <a
                href="https://github.com/srudhi6383"
                id="about-github"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Visit my GitHub profile"
                title="GitHub"
              >
                <span
                  className="iconify logo"
                  data-icon="skill-icons:github-dark"
                  data-inline="false"
                  data-width="40px"
                  data-height="40px"
                ></span>
              </a>

              <a
                href="https://www.linkedin.com/in/srudhi-pg"
                id="about-linkedin"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Visit my LinkedIn profile"
                title="LinkedIn"
              >
                <span
                  className="iconify logo"
                  data-icon="bi:linkedin"
                  data-inline="false"
                  data-width="40px"
                  data-height="40px"
                ></span>
              </a>

            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
