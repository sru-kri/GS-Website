
import React, { useState } from 'react';
import { NavLink } from 'react-router-dom';
import { Menu, X, Leaf } from 'lucide-react';
import { Link } from 'react-router-dom';

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'About Us', path: '/about' },
    { name: 'Events', path: '/events' },
    { name: 'Initiatives', path: '/initiatives' },
    { name: 'Gallery', path: '/gallery' },
    { name: 'Our Team', path: '/team' },
  ];

  return (
    <header className="gs-navbar">
      <NavLink to="/" className="gs-brand">
        <img
          src="/images/greensphere-logo.png"
          alt="GreenSphere Logo"
          className="gs-brand-logo"
        />
        <span className="gs-brand-text">
          <strong>GreenSphere</strong>
        </span>
      </NavLink>

      <nav className={`gs-nav-links ${menuOpen ? 'gs-nav-open' : ''}`}>
        {navLinks.map((link) => (
          <NavLink
            key={link.path}
            to={link.path}
            end={link.path === '/'}
            className={({ isActive }) =>
              isActive ? 'gs-nav-link active' : 'gs-nav-link'
            }
            onClick={() => setMenuOpen(false)}
          >
            {link.name}
          </NavLink>
        ))}

        <NavLink
          to="/get-involved"
          className="gs-join-button"
          onClick={() => setMenuOpen(false)}
        >
          Join Us
        </NavLink>
      </nav>

      <button
        className="gs-menu-button"
        onClick={() => setMenuOpen(!menuOpen)}
        aria-label="Toggle navigation"
      >
        {menuOpen ? <X size={25} /> : <Menu size={25} />}
      </button>
    </header>
  );
}

export default Navbar;
