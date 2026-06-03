import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import '../Style/Navbar.css';

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState(null);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { label: 'Home', href: '/' },
    {
      label: 'About',
      href: '/about',
      dropdown: ['Journey', 'Career Growth', 'Leadership', 'Achievements'],
    },
    {
      label: 'Business',
      href: '/business',
      dropdown: ['Brand Story', 'Our Products', 'Gallery', 'Distribution'],
    },
    {
      label: 'Political',
      href: '/political',
      dropdown: ['Vision & Mission', 'Public Service', 'Projects', 'Social Work'],
    },
    { label: 'Gallery', href: '/gallery' },
    { label: 'News', href: '/news' },
  ];

  const isActive = (href) => {
    if (href === '/') return location.pathname === '/';
    return location.pathname.startsWith(href);
  };

  return (
    <nav className={`navbar ${scrolled ? 'navbar--scrolled' : ''}`}>
      <div className="navbar__inner">

        {/* LEFT LINKS */}
        <ul className="navbar__links navbar__links--left">
          {navLinks.slice(0, 3).map((link) => (
            <li
              key={link.label}
              className="navbar__item"
              onMouseEnter={() => link.dropdown && setActiveDropdown(link.label)}
              onMouseLeave={() => setActiveDropdown(null)}
            >
              <Link
                to={link.href}
                className={`navbar__link ${isActive(link.href) ? 'navbar__link--active' : ''}`}
              >
                {link.label}
                {link.dropdown && (
                  <span className="navbar__chevron">
                    <svg width="10" height="6" viewBox="0 0 10 6" fill="none">
                      <path d="M1 1L5 5L9 1" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
                    </svg>
                  </span>
                )}
              </Link>

              {link.dropdown && activeDropdown === link.label && (
                <div className="navbar__dropdown">
                  {link.dropdown.map((item) => (
                    <Link key={item} to={link.href} className="navbar__dropdown-item">
                      {item}
                    </Link>
                  ))}
                </div>
              )}
            </li>
          ))}
        </ul>

        {/* LOGO */}
        <Link to="/" className="navbar__logo">
          <span className="navbar__logo-text">KKB</span>
          <span className="navbar__logo-sub">Tradition & Legacy</span>
        </Link>

        {/* RIGHT LINKS */}
        <ul className="navbar__links navbar__links--right">
          {navLinks.slice(3).map((link) => (
            <li
              key={link.label}
              className="navbar__item"
              onMouseEnter={() => link.dropdown && setActiveDropdown(link.label)}
              onMouseLeave={() => setActiveDropdown(null)}
            >
              <Link
                to={link.href}
                className={`navbar__link ${isActive(link.href) ? 'navbar__link--active' : ''}`}
              >
                {link.label}
                {link.dropdown && (
                  <span className="navbar__chevron">
                    <svg width="10" height="6" viewBox="0 0 10 6" fill="none">
                      <path d="M1 1L5 5L9 1" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
                    </svg>
                  </span>
                )}
              </Link>

              {link.dropdown && activeDropdown === link.label && (
                <div className="navbar__dropdown">
                  {link.dropdown.map((item) => (
                    <Link key={item} to={link.href} className="navbar__dropdown-item">
                      {item}
                    </Link>
                  ))}
                </div>
              )}
            </li>
          ))}

          <li>
            <Link to="/contact" className="navbar__cta">Contact</Link>
          </li>
        </ul>

        {/* MOBILE HAMBURGER */}
        <button
          className={`navbar__hamburger ${menuOpen ? 'navbar__hamburger--open' : ''}`}
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle menu"
        >
          <span /><span /><span />
        </button>
      </div>

      {/* MOBILE MENU */}
      <div className={`navbar__mobile ${menuOpen ? 'navbar__mobile--open' : ''}`}>
        {navLinks.map((link) => (
          <Link
            key={link.label}
            to={link.href}
            className={`navbar__mobile-link ${isActive(link.href) ? 'navbar__mobile-link--active' : ''}`}
            onClick={() => setMenuOpen(false)}
          >
            {link.label}
          </Link>
        ))}
        <Link to="/contact" className="navbar__mobile-cta" onClick={() => setMenuOpen(false)}>
          Contact
        </Link>
      </div>
    </nav>
  );
};

export default Navbar;