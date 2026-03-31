import React from 'react';
import { MapPin, Phone, Mail } from 'lucide-react';
import styles from './Footer.module.css';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className={styles.footer}>
      <div className="container">
        <div className={styles.top}>
          <div className={styles.logoArea}>
            <div className={styles.logo}>
              SANTA <span>FÉ</span>
            </div>
            <p className={styles.tagline}>
              Tradição e sabor caseiro servidos com excelência no coração de Itu.
            </p>
            <div className={styles.socialIcons}>
              <a href="#" className={styles.socialLink} aria-label="Instagram">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect width="20" height="20" x="2" y="2" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" x2="17.51" y1="6.5" y2="6.5"/></svg>
              </a>
              <a href="#" className={styles.socialLink} aria-label="Facebook">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/></svg>
              </a>
            </div>
          </div>

          <div className={styles.column}>
            <h4 className={styles.columnTitle}>Navegação</h4>
            <nav className={styles.links}>
              <a href="#inicio">Início</a>
              <a href="#sobre">O Restaurante</a>
              <a href="#galeria">Cardápio</a>
              <a href="#contato">Unidades</a>
            </nav>
          </div>

          <div className={styles.column}>
            <h4 className={styles.columnTitle}>Atendimento</h4>
            <div className={styles.contactList}>
              <a href="tel:1140227890" className={styles.phonePrimary}>
                (11) 4022-7890
              </a>
              <div className={styles.infoSecondary}>
                <div className={styles.infoItem}>
                  <MapPin size={14} className={styles.miniIcon} /> 
                  <span>Centro, Itu - SP</span>
                </div>
                <a href="mailto:contato@santafeitu.com.br" className={styles.infoItem}>
                  <Mail size={14} className={styles.miniIcon} /> 
                  <span>contato@santafeitu.com.br</span>
                </a>
              </div>
            </div>
          </div>
        </div>

        <div className={styles.bottom}>
          <p className={styles.copyright}>&copy; {currentYear} Restaurante Santa Fé</p>
          <div className={styles.legal}>
            <a href="#">Privacidade</a>
            <span className={styles.separator}>/</span>
            <a href="#">Termos</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;