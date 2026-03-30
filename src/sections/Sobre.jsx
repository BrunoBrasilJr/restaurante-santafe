import React from 'react';
import styles from './Sobre.module.css';

const Sobre = () => {
  return (
    <section id="sobre" className={styles.section}>
      <div className="container">
        <div className={styles.grid}>
          <div className={styles.imageLayout}>
            <div className={styles.mainImgContainer}>
              <img 
                src="https://images.unsplash.com/photo-1543353071-873f17a7a088?auto=format&fit=crop&q=80&w=1000" 
                alt="Buffet Santa Fé Itu" 
                className={styles.mainImg}
              />
            </div>
            <div className={styles.sideImgContainer}>
              <img 
                src="https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&q=80&w=600" 
                alt="Pratos frescos" 
                className={styles.sideImg}
              />
              <div className={styles.experienceBox}>
                <span className={styles.expNumber}>15</span>
                <span className={styles.expText}>Anos de história em Itu</span>
              </div>
            </div>
          </div>

          <div className={styles.content}>
            <span className="section-tag">Nossa Essência</span>
            <h2 className="section-title">Onde a tradição de Itu se encontra à mesa</h2>
            <p className={styles.highlight}>
              Mais do que um buffet, somos o ponto de encontro de quem não abre mão de comer bem todos os dias.
            </p>
            <div className={styles.storyText}>
              <p>
                Desde 2011, o Restaurante Santa Fé se dedica a resgatar o prazer do almoço caseiro. Selecionamos nossos ingredientes com produtores locais para garantir que cada prato tenha o frescor que você merece.
              </p>
              <p>
                Localizado no centro histórico de Itu, oferecemos um ambiente familiar e acolhedor, projetado tanto para uma refeição rápida de trabalho quanto para um almoço relaxado em família aos finais de semana.
              </p>
            </div>
            <div className={styles.founderSection}>
              <div className={styles.founderInfo}>
                <strong>Família Santa Fé</strong>
                <span>Anfitriões</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Sobre;