import React from 'react';
import { Link } from 'react-router-dom';
import { Linkedin, Instagram } from 'lucide-react';

function Footer() {
  return (
    <footer className="footer">
      <div className="footer-content">
        <div>
          <h2 className="footer-brand">
  <img
    src="/images/greensphere-logo.png"
    alt="GreenSphere Logo"
  />
  <span>GREENSPHERE</span>
</h2>
          <p>
            Eco-Sustainability Club of IGDTUW.
            Growing awareness, inspiring action and creating a greener future.
          </p>
        </div>

        <div>
          <h3>Explore</h3>
          <Link to="/about">About Us</Link>
          <Link to="/events">Events</Link>
          <Link to="/gallery">Gallery</Link>
          <Link to="/team">Our Team</Link>
        </div>

        <div>
          <h3>Get Involved</h3>
          <Link to="/get-involved">Join GreenSphere</Link>
          <Link to="/initiatives">Our Initiatives</Link>
        </div>
      </div>

      <div className="footer-bottom">
        <p>© {new Date().getFullYear()} GreenSphere | IGDTUW</p>
        <p>Greener Minds. Brighter Futures.</p>
      </div>
      <div className="footer-socials">
  <h3>Connect With Us</h3>

  <div className="footer-social-links">
    <a
      href="https://www.linkedin.com/company/greenspheree/posts/?viewAsMember=true"
      target="_blank"
      rel="noopener noreferrer"
      aria-label="GreenSphere LinkedIn"
    >
      <Linkedin size={22} />
    </a>

    <a
      href="https://www.instagram.com/greensphere.igdtuw?avpt=cDdyeWg4ZHN1eHly"
      target="_blank"
      rel="noopener noreferrer"
      aria-label="GreenSphere Instagram"
    >
      <Instagram size={22} />
    </a>
  </div>
</div>
    </footer>
  
  );
}



export default Footer;
