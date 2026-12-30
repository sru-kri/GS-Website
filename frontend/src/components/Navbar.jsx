import React from 'react';
import { NavLink } from 'react-router-dom';
import { Leaf } from 'lucide-react';

function Navbar() {
  const links = [
    { name: 'Home', path: '/' },
    { name: 'About Us', path: '/about' },
    { name: 'Events', path: '/events' },
    { name: 'Initiatives', path: '/initiatives' },
    { name: 'Gallery', path: '/gallery' },
    { name: 'Our Team', path: '/team' },
  ];

  return (
    <header className="navbar">
      <NavLink to="/" className="brand">
        <Leaf size={27} />
        <span>GREENSPHERE</span>
      </NavLink>

      <nav className="nav-links">
        {links.map((link) => (
          <NavLink
            key={link.path}
            to={link.path}
            className={({ isActive }) =>
              isActive ? 'nav-link active' : 'nav-link'
            }
          >
            {link.name}
          </NavLink>
        ))}
      </nav>

      <NavLink to="/get-involved" className="join-button">
        Get Involved
      </NavLink>
    </header>
  );
}

export default Navbar;
