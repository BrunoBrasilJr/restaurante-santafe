import React from 'react';
import styles from './Trust.module.css';

const Trust = () => {
  return (
    <section className={styles.trust}>
      <div className="container">
        <div className={styles.wrapper}>
          <div className={styles.badgeGroup}>
            <span className={styles.label}>Referência em Itu:</span>
            <div className={styles.logos}>
              <div className={styles.logoItem}>Guia Gastronômico Local</div>
              <div className={styles.dot}></div>
              <div className={styles.logoItem}>Destaque Almoço 2025</div>
              <div className={styles.dot}></div>
              <div className={styles.logoItem}>Selo de Higiene Master</div>
              <div className={styles.dot}></div>
              <div className={styles.logoItem}>+15 Anos de Tradição</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Trust;