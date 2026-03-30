import React from 'react';
import { ChevronRight, Clock, MapPin } from 'lucide-react';
import styles from './Hero.module.css';

const Hero = () => {
  return (
    <section id="inicio" className={styles.hero}>
      <div className={styles.overlay}></div>
      <div className="container">
        <div className={styles.content}>
          <div className={styles.badge}>
            <span className={styles.badgeDot}></span>
            Buffet completo aberto hoje até às 15h
          </div>
          
          <h1 className={styles.title}>
            O verdadeiro sabor da comida caseira no coração de Itu.
          </h1>
          
          <p className={styles.description}>
            Reúna a família ou faça sua pausa de trabalho com um buffet variado, carnes grelhadas na hora e o acolhimento que você só encontra aqui no Santa Fé.
          </p>
          
          <div className={styles.ctaGroup}>
            <a href="#contato" className="btn-primary">
              Ver Localização
              <ChevronRight size={18} />
            </a>
            <a href="#galeria" className="btn-secondary">
              Conhecer o Buffet
            </a>
          </div>

          <div className={styles.infoBar}>
            <div className={styles.infoItem}>
              <Clock size={20} className={styles.infoIcon} />
              <span>Seg a Sáb, 11h às 15h</span>
            </div>
            <div className={styles.divider}></div>
            <div className={styles.infoItem}>
              <MapPin size={20} className={styles.infoIcon} />
              <span>Centro, Itu - SP</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;