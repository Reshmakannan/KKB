import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useLanguage } from '../Context/Languagecontext';
import '../Style/Navbar.css';

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState(null);
  const location = useLocation();
  const { lang, t, toggleLanguage } = useLanguage();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { label: t.nav.home, href: '/' },
    {
      label: t.nav.about,
      href: '/about',
      dropdown: t.nav.dropdowns.about,
    },
    {
      label: t.nav.business,
      href: '/business',
      dropdown: t.nav.dropdowns.business,
    },
    {
      label: t.nav.political,
      href: '/political',
      dropdown: t.nav.dropdowns.political,
    },
    { label: t.nav.gallery, href: '/gallery' },
    // { label: t.nav.news, href: '/news' },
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
          <span className="navbar__logo-sub">{t.hero.tagline}</span>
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

          {/* LANGUAGE SWITCHER */}
          <li className="navbar__item navbar__item--lang">
            <button
              className="navbar__lang-toggle"
              onClick={toggleLanguage}
              aria-label="Toggle language"
              title={lang === 'en' ? 'Switch to Tamil' : 'Switch to English'}
            >
              <span className={`navbar__lang-option ${lang === 'en' ? 'navbar__lang-option--active' : ''}`}>
                EN
              </span>
              <span className="navbar__lang-divider">|</span>
              <span className={`navbar__lang-option ${lang === 'ta' ? 'navbar__lang-option--active' : ''}`}>
                த
              </span>
            </button>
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
          {t.nav.contact}
        </Link>

        {/* MOBILE LANGUAGE TOGGLE */}
        <button
          className="navbar__mobile-lang"
          onClick={toggleLanguage}
          aria-label="Toggle language"
        >
          <span className={lang === 'en' ? 'navbar__mobile-lang--active' : ''}>English</span>
          <span className="navbar__lang-divider"> | </span>
          <span className={lang === 'ta' ? 'navbar__mobile-lang--active' : ''}>தமிழ்</span>
        </button>
      </div>
    </nav>
  );
};

export default Navbar;