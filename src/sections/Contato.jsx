import React from 'react';
import styles from './Contato.module.css';

const Contato = () => {
  const unidades = [
    {
      id: 1,
      tag: "Unidade I",
      nome: "Jardim do Estádio",
      subtitulo: "Ambiente amplo e tranquilo",
      endereco: "R. Cristóvão Diniz, 599 - Jardim do Estadio, Itu - SP",
      googleMaps: "https://maps.google.com/?q=R.+Cristóvão+Diniz,+599+-+Jardim+do+Estadio,+Itu+-+SP",
      whatsapp: "https://wa.me/5511911259249",
      horario: "Seg a Sáb: 11h às 15h"
    },
    {
      id: 2,
      tag: "Unidade II",
      nome: "Centro Histórico",
      subtitulo: "Próximo aos principais bancos",
      endereco: "Av. Adolfo Augusto Pinto, 78, Itu - SP",
      googleMaps: "https://maps.google.com/?q=Av.+Adolfo+Augusto+Pinto,+78,+Itu+-+SP",
      whatsapp: "https://wa.me/5511992457541",
      horario: "Todos os dias: 11h às 15h"
    }
  ];

  return (
    <section id="contato" className={styles.section}>
      <div className="container">
        <div className={styles.header}>
          <span className="section-tag">Onde Almoçar</span>
          <h2 className="section-title">Escolha a unidade mais próxima</h2>
          <p className="section-subtitle">Duas localizações estratégicas em Itu com o mesmo padrão de qualidade e sabor que você já conhece.</p>
        </div>

        <div className={styles.grid}>
          {unidades.map((unidade) => (
            <div key={unidade.id} className={styles.unitCard}>
              <div className={styles.cardHeader}>
                <div className={styles.badge}>{unidade.tag}</div>
                <h3 className={styles.unitName}>{unidade.nome}</h3>
                <p className={styles.unitSub}>{unidade.subtitulo}</p>
              </div>
              
              <div className={styles.details}>
                <a href={unidade.googleMaps} target="_blank" rel="noopener noreferrer" className={styles.addressBox}>
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="3"/></svg>
                  <div className={styles.addressText}>
                    <p>{unidade.endereco}</p>
                    <span className={styles.mapHint}>Ver rota no mapa →</span>
                  </div>
                </a>

                <div className={styles.scheduleBox}>
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>
                  <span>{unidade.horario}</span>
                </div>
              </div>

              <div className={styles.actions}>
                <a href={unidade.whatsapp} target="_blank" rel="noopener noreferrer" className={styles.whatsappBtn}>
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L0 24l6.335-1.662c1.72.937 3.659 1.435 5.631 1.436h.008c6.548 0 11.88-5.338 11.883-11.896a11.826 11.826 0 00-3.453-8.422z"/></svg>
                  Ver buffet no WhatsApp
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Contato;