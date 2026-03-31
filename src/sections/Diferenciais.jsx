import React from 'react';
import styles from './Diferenciais.module.css';

const Diferenciais = () => {
  const cards = [
    {
      title: 'Buffet Livre ou por Quilo',
      description: 'Monte seu prato do jeito que quiser, com variedade de verdade todos os dias. Nada de cardápio limitado.',
      icon: <svg width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M3 2v7c0 1.1.9 2 2 2h4a2 2 0 0 0 2-2V2"/><path d="M7 2v20"/><path d="M21 15V2v0a5 5 0 0 0-5 5v6c0 1.1.9 2 2 2h3Zm0 0v7"/></svg>
    },
    {
      title: 'Almoço Rápido de Verdade',
      description: 'Chegue, se sirva e coma sem fila e sem enrolação. Ideal pra quem tem rotina corrida.',
      icon: <svg width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z"/></svg>
    },
    {
      title: 'Perfeito para Almoçar em Grupo',
      description: 'Espaço confortável pra reunir família, amigos ou equipe sem aperto e com atendimento ágil.',
      icon: <svg width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>
    },
    {
      title: 'No Centro de Itu',
      description: 'Fácil de chegar, perto de tudo. Perfeito pra uma pausa rápida no meio do dia.',
      icon: <svg width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="3"/></svg>
    }
  ];

  return (
    <section id="diferenciais" className={styles.section}>
      <div className="container">
        <div className={styles.header}>
          <span className="section-tag">O que nos define</span>
          <h2 className="section-title">Almoço bem servido, rápido e sem complicação.</h2>
          <p className="section-subtitle">
            Aqui você encontra comida de verdade, atendimento ágil e um ambiente pensado pra quem não quer perder tempo — só chegar e comer bem.
          </p>
        </div>

        <div className={styles.grid}>
          {cards.map((card, index) => (
            <div key={index} className={styles.card}>
              <div className={styles.iconCircle}>
                {card.icon}
              </div>
              <h3 className={styles.cardTitle}>{card.title}</h3>
              <p className={styles.cardDescription}>{card.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Diferenciais;