import React, { useState, useEffect } from 'react';
import styles from './Header.module.css';

const Header = () => {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header className={`${styles.header} ${isScrolled ? styles.scrolled : ''}`}>
      <div className="container">
        <div className={styles.wrapper}>
          <a href="#inicio" className={styles.logo}>
            SANTA <span>FÉ</span>
          </a>
          
          <nav className={styles.nav}>
            <a href="#inicio" className={styles.link}>Início</a>
            <a href="#sobre" className={styles.link}>O Restaurante</a>
            <a href="#galeria" className={styles.link}>O Buffet</a>
            <a href="#contato" className={styles.link}>Localização</a>
          </nav>

          <button className={styles.mobileMenu} aria-label="Menu">
            <span className={styles.hamburger}></span>
          </button>
        </div>
      </div>
    </header>
  );
};

export default Header;