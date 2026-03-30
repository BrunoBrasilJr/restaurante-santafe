import React from 'react';
import { ChevronRight, Utensils } from 'lucide-react';
import styles from './CtaFinal.module.css';

const CtaFinal = () => {
  return (
    <section className={styles.cta}>
      <div className={styles.container}>
        <div className={styles.content}>
          <div className={styles.iconWrapper}>
            <Utensils size={40} strokeWidth={1} />
          </div>
          <h2 className={styles.title}>O melhor almoço de Itu está esperando por você.</h2>
          <p className={styles.subtitle}>
            Buffet livre com churrasco, guarnições caseiras e sobremesas deliciosas. 
            Ambiente climatizado e atendimento ágil no coração da cidade.
          </p>
          <div className={styles.actions}>
            <a href="https://wa.me/5511987654321" target="_blank" rel="noreferrer" className={styles.btnPrimary}>
              Ver buffet de hoje
              <ChevronRight size={18} className={styles.icon} />
            </a>
            <a href="#contato" className={styles.btnSecondary}>Como chegar</a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CtaFinal;