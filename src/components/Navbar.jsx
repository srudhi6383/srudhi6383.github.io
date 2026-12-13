import React, { useState, useEffect } from 'react';
import { RESUME_URL, downloadResume } from "../utils/resume";

const Navbar = () => {
  const [isSticky, setIsSticky] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setIsSticky(true);
      } else {
        setIsSticky(false);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  const handleLinkClick = () => {
    setIsMenuOpen(false);
  };

  const handleResumeClick = (e) => {
    e.preventDefault();
    window.open("https://drive.google.com/file/d/19DXPBOm2ad8MBW82AiIWoLHTmETVnler/view?usp=drive_link", "_blank");

    const link = document.createElement('a');
    link.href = '/images/SRUDHI_P_G_Resume.pdf';
    link.download = 'SRUDHI_P_G_Resume.pdf';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <nav className={`navbar ${isSticky ? 'sticky' : ''}`} id="nav-menu">
      <div className="max-width">
        <div className="logo">
          <a href="#home" className="brand-logo">
            <img src="/images/logo.png" alt="Srudhi Logo" />
            <span>Srudhi<span className="brand-dot">.</span></span>
          </a>
        </div>
        <ul className={`menu ${isMenuOpen ? 'active' : ''}`}>
          <li>
            <a href="#home" className="nav-link home" onClick={handleLinkClick}>
              Home
            </a>
          </li>
          <li>
            <a href="#about" className="nav-link about" onClick={handleLinkClick}>
              About
            </a>
          </li>
          <li>
            <a href="#experience" className="nav-link experience" onClick={handleLinkClick}>
              Experience
            </a>
          </li>
          <li>
            <a href="#skills" className="nav-link skills" onClick={handleLinkClick}>
              Skills
            </a>
          </li>
          <li>
            <a href="#projects" className="nav-link projects" onClick={handleLinkClick}>
              Projects
            </a>
          </li>
          <li>
            <a href="#contact" className="nav-link contact" onClick={handleLinkClick}>
              Contact
            </a>
          </li>
          <li>
            <a
              href={RESUME_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="nav-link resume"
              id="resume-button-1"
              onClick={() => {
                downloadResume();
                setIsMenuOpen(false);
              }}
            >
              <span id="cv-btn">Download Resume</span>
            </a>
          </li>
        </ul>
        <div className="menu-btn" onClick={toggleMenu}>
          <i className={`fas ${isMenuOpen ? 'fa-times' : 'fa-bars'}`}></i>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
