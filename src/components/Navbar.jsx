

import React, { useState, useEffect } from 'react';
import styles from "../styles/Navbar.module.css";
import { Link } from 'react-router-dom';

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  
  const navItems = [
    { path: "/", name: "Home" },
    { path: "/portfolio", name: "Portfolio" },
    { path: "/about", name: "About" },
    { path: "/joinus", name: "Join Us" },
    { path: "/news", name: "News" }
  ];

  useEffect(() => {
    const handleScroll = () => {
      const isScrolled = window.scrollY > 10;
      if (isScrolled !== scrolled) {
        setScrolled(isScrolled);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, [scrolled]);

  return (
    <div className={`${styles.NavbarPage} ${scrolled ? styles.scrolled : ''}`}>
      <nav className={styles.nav}>
        <div className={styles.navContainer}>
          <Link to="/" className={styles.navbarLogo}>
            <h2 className={styles.logo}>Dr.Codewell</h2>
            <span className={styles.logoSubtitle}>Premium Solutions</span>
          </Link>

          <div 
            className={`${styles.hamburger} ${mobileMenuOpen ? styles.open : ''}`}
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            <span></span>
            <span></span>
            <span></span>
          </div>

          <ul className={`${styles.navlinks} ${mobileMenuOpen ? styles.open : ''}`}>
            {navItems.map((item) => (
              <li key={item.path} className={styles.navItem}>
                <Link 
                  to={item.path} 
                  className={styles.navlink}
                  onClick={() => setMobileMenuOpen(false)}
                >
                  <span className={styles.linkText}>{item.name}</span>
                  <span className={styles.linkHover}></span>
                </Link>
              </li>
            ))}
            <li className={styles.ctaItem}>
              <Link to="/contact" className={styles.ctaButton}>
                Contact Us
              </Link>
            </li>
          </ul>
        </div>
      </nav>
    </div>
  );
};

export default Navbar;

