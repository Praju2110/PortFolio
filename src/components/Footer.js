// src/components/Footer.js (Updated)
import React from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faGithub, faLinkedin, faTwitter, faInstagram } from '@fortawesome/free-brands-svg-icons';

function Footer() {
  return (
    <footer>
      <div className="container">
        <div className="social-links">
          <a href="https://github.com/Praju2110" target="_blank" rel="noopener noreferrer" data-cursor-tooltip="GitHub">
            <FontAwesomeIcon icon={faGithub} />
          </a>
          <a href="https://www.linkedin.com/in/prajwal-b-833940382/" target="_blank" rel="noopener noreferrer" data-cursor-tooltip="LinkedIn">
            <FontAwesomeIcon icon={faLinkedin} />
          </a>
          
          <a href="https://www.instagram.com/_mr_praju__?igsh=NnlldDRseDdqY24x&utm_source=qr" target="_blank" rel="noopener noreferrer" data-cursor-tooltip="Instagram">
            <FontAwesomeIcon icon={faInstagram} />
          </a>
        </div>
        <p>By Prajwal B | © 2025 All Rights are Reserved</p>
      </div>
    </footer>
  );
}

export default Footer;