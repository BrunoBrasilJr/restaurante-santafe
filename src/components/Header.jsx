import React, { useState, useEffect } from 'react';
import { Menu, X, Utensils } from 'lucide-react';
import styles from './Header.module.css';

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const toggleMenu = () => setIsMenuOpen(!isMenuOpen);

  return (
    <header className={`${styles.header} ${isScrolled ? styles.scrolled : ''} ${isMenuOpen ? styles.menuOpen : ''}`}>
      <div className={`container ${styles.container}`}>
        <div className={styles.logo}>
          <Utensils size={24} className={styles.logoIcon} />
          <span>SANTA FÉ</span>
        </div>

        <nav className={`${styles.nav} ${isMenuOpen ? styles.navActive : ''}`}>
          <a href="#inicio" onClick={() => setIsMenuOpen(false)}>Início</a>
          <a href="#sobre" onClick={() => setIsMenuOpen(false)}>O Restaurante</a>
          <a href="#galeria" onClick={() => setIsMenuOpen(false)}>Cardápio</a>
          <a href="#unidades" onClick={() => setIsMenuOpen(false)}>Unidades</a>
          <a href="#contato" className={styles.navCta} onClick={() => setIsMenuOpen(false)}>Falar Conosco</a>
        </nav>

        <button className={styles.mobileToggle} onClick={toggleMenu} aria-label="Menu">
          {isMenuOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>
    </header>
  );
};

export default Header;