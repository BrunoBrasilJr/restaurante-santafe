import React from 'react';
import styles from './Galeria.module.css';

const Galeria = () => {
  const images = [
    { url: 'https://images.unsplash.com/photo-1544025162-d76694265947?q=80&w=800&auto=format&fit=crop', title: 'Carnes na Brasa' },
    { url: 'https://images.unsplash.com/photo-1543353071-873f17a7a088?q=80&w=800&auto=format&fit=crop', title: 'Buffet Completo' },
    { url: 'https://images.unsplash.com/photo-1543352634-a1c51d9f1fa7?q=80&w=800&auto=format&fit=crop', title: 'Saladas Frescas' },
    { url: 'https://images.unsplash.com/photo-1594041680534-e8c8cdebd679?q=80&w=800&auto=format&fit=crop', title: 'Cortes Especiais' },
    { url: 'https://images.unsplash.com/photo-1504674900247-0877df9cc836?q=80&w=800&auto=format&fit=crop', title: 'Pratos Caseiros' },
    { url: 'https://images.unsplash.com/photo-1600271886742-f049cd451bba?q=80&w=800&auto=format&fit=crop', title: 'Sucos Naturais' }
  ];

  return (
    <section id="galeria" className={styles.section}>
      <div className="container">
        <div className={styles.header}>
          <span className="section-tag">O que servimos</span>
          <h2 className="section-title">Uma amostra do nosso buffet hoje</h2>
          <p className="section-subtitle">Preparamos tudo com ingredientes frescos e o carinho da culinária tradicional de Itu.</p>
        </div>
        
        <div className={styles.grid}>
          {images.map((img, index) => (
            <div key={index} className={styles.item}>
              <div className={styles.imageWrapper}>
                <img 
                  src={img.url} 
                  alt={img.title} 
                  className={styles.image}
                  loading="lazy"
                  onError={(e) => {
                    e.target.onerror = null;
                    e.target.src = 'https://images.unsplash.com/photo-1555939594-58d7cb561ad1?q=80&w=800&auto=format&fit=crop';
                  }}
                />
                <div className={styles.overlay}>
                  <span className={styles.imgTitle}>{img.title}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Galeria;