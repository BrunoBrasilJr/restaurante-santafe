import React, { useState, useEffect } from 'react';
import { ChevronRight, Clock, MapPin } from 'lucide-react';
import styles from './Hero.module.css';

const Hero = () => {
  const [status, setStatus] = useState({ open: false, message: "" });
  const WHATSAPP_LINK = "https://wa.me/5511911259249?text=Ol%C3%A1!%20Queria%20ver%20o%20buffet%20de%20hoje%20%F0%9F%98%8A";

  useEffect(() => {
    const checkStatus = () => {
      const now = new Date();
      const day = now.getDay();
      const hour = now.getHours();
      const minutes = now.getMinutes();
      const currentTime = hour + minutes / 60;

      let isOpen = false;
      let nextEvent = "";

      if (day === 0) {
        if (currentTime >= 11.5 && currentTime < 16) {
          isOpen = true;
          nextEvent = "até 16h";
        } else {
          isOpen = false;
          nextEvent = "abre às 11h30";
        }
      } else {
        if (currentTime >= 11 && currentTime < 15) {
          isOpen = true;
          nextEvent = "até 15h";
        } else {
          isOpen = false;
          nextEvent = "abre às 11h";
        }
      }

      setStatus({
        open: isOpen,
        message: isOpen ? `Aberto agora • ${nextEvent}` : `Fechado agora • ${nextEvent}`
      });
    };

    checkStatus();
    const interval = setInterval(checkStatus, 60000);
    return () => clearInterval(interval);
  }, []);

  return (
    <section id="inicio" className={styles.hero}>
      <div className={styles.overlay}></div>
      <div className={`container ${styles.container}`}>
        <div className={styles.content}>
          <div className={`${styles.badge} ${status.open ? styles.badgeOpen : styles.badgeClosed}`}>
            <span className={styles.badgeDot}></span>
            {status.message}
          </div>
          
          <h1 className={styles.title}>
            Almoço de verdade, bem servido e sem enrolação.
          </h1>
          
          <p className={styles.description}>
            Buffet completo com comida caseira, carnes na brasa e aquele sabor que você já conhece. <strong>Clique e veja o que saiu hoje direto no WhatsApp.</strong>
          </p>
          
          <div className={styles.ctaGroup}>
            <a href={WHATSAPP_LINK} target="_blank" rel="noopener noreferrer" className="btn-primary">
              Ver buffet de hoje no WhatsApp
              <ChevronRight size={18} />
            </a>
            <a href="#contato" className={styles.linkPremium}>
              Como chegar
            </a>
          </div>

          <div className={styles.infoBar}>
            <div className={styles.infoItem}>
              <Clock size={22} className={styles.infoIcon} />
              <span>Seg a Sáb, 11h às 15h</span>
            </div>
            <div className={styles.divider}></div>
            <div className={styles.infoItem}>
              <MapPin size={22} className={styles.infoIcon} />
              <span>Centro, Itu - SP</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;