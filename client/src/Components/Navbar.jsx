import React, { useEffect, useState } from 'react';
import '../Styles/Navbar.css';

const links = [
  ['Team', 'team'],
  ['About', 'about'],
  ['Expertise', 'services'],
  ['Work', 'projects'],
  ['Contact', 'contact'],
];

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 24);
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollTo = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
    setMenuOpen(false);
  };

  return (
    <header className={`site-header ${isScrolled ? 'is-scrolled' : ''}`}>
      <nav className="site-nav" aria-label="Main navigation">
        <button className="brand-lockup" onClick={() => scrollTo('home')} aria-label="Mohiddin Sharieff, home">
          <span className="brand-monogram">M<span>.</span></span>
          <span className="brand-name">MOHIDDIN<br /><small>SHARIEFF</small></span>
        </button>

        <div className={`nav-links ${menuOpen ? 'nav-open' : ''}`}>
          {links.map(([label, id]) => (
            <button key={id} onClick={() => scrollTo(id)}>{label}</button>
          ))}
          <a className="nav-availability" href="mailto:fuigitiveknight@gmail.com">
            <span /> Available for projects
          </a>
        </div>

        <button
          className={`menu-toggle ${menuOpen ? 'menu-active' : ''}`}
          onClick={() => setMenuOpen((open) => !open)}
          aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={menuOpen}
        >
          <span /><span />
        </button>
      </nav>
    </header>
  );
};

export default Navbar;
