import React from 'react';
import styles from './index.module.css';
import { ReactComponent as IconAlert } from '../assets/icon-alert.svg';
import { ReactComponent as IconArrow } from '../assets/icon-arrow.svg';
import { ReactComponent as IconCog } from '../assets/icon-cog.svg';
import { ReactComponent as IconMagic } from '../assets/icon-magic.svg';
import { ReactComponent as IconPeriodico } from '../assets/icon-periodico.svg';
import { ReactComponent as IconQuestion } from '../assets/icon-question.svg';
import { ReactComponent as IconView } from '../assets/icon-view.svg';


const formatTimeAgo = (dateString) => {
  if (!dateString) return "Hace un momento"
  const date = new Date(dateString);
  if (isNaN(date.getTime())) {
    return "Fecha inválida";
  }

  const now = new Date();
  const diffMs = now - date;
  const diffMins = Math.floor(diffMs / 60000);
  const diffHours = Math.floor(diffMins / 60);
  const diffDays = Math.floor(diffHours / 24);

  if (diffDays > 0) {
    return `Hace ${diffDays} día${diffDays > 1 ? 's' : ''}`;
  }
  if (diffHours > 0) {
    return `Hace ${diffHours} hora${diffHours > 1 ? 's' : ''}`;
  }
  if (diffMins > 0) {
    return `Hace ${diffMins} minuto${diffMins > 1 ? 's' : ''}`;
  }
  return "Hace un momento";
};

const OpportunityComponent = ({
  newsList = [], 
  onHide,
  hiddenNewsIds = new Set(),
  FilterSearch = [],
}) => {

  return (
    <div className={styles.opportunityContainer}>
      <div className={styles.opportunityLeft}>
        <div className={styles.opportunityLeftTitle}>
          <IconMagic />
          AI Overview
        </div>
        <p>
          Resumen generado por IA sobre las oportunidades encontradas.
        </p>
        <ul>
          {FilterSearch.map((item, index) => (
            <li key={index}>
              <div>
                <IconQuestion />
              </div>
              <span>Noticias sobre {item.message || "Pregunta relacionada"}</span>
              <button>
                <IconArrow />
              </button>
            </li>
          ))}
        </ul>
        <div className={styles.opportunityLeftFooter}>
          <span>
            Las respuestas de la IA pueden contener errores. Más información
          </span>
          <div>
            <button>
              <IconAlert />
            </button>
          </div>
        </div>
      </div>

      <div className={styles.opportunityRight}>
        {newsList.length > 0 ? (
        <ul>
          {newsList.map((newsItem) => {
            if (hiddenNewsIds.has(newsItem._id)) {
              return null;
            }
            const timeAgo = formatTimeAgo(newsItem.publishedAt);

            return (
              <li key={newsItem._id} className={styles.opportunityItem}>
                <div className={styles.opportunityInfoContainer}>
                  <div className={styles.opInfoContent}>
                    <div className={styles.opportunityInfo}>
                      <b>{newsItem.title}</b>
                      <p>{newsItem.description}</p>
                    </div>
                    <div className={styles.opportunityImage}>
                      {newsItem.image ? (
                        <img
                          src={newsItem.image}
                          alt={newsItem.title}
                          style={{ maxWidth: '80%', height: 'auto' }}
                        />
                      ) : (
                        "Sin imagen"
                      )}
                    </div>
                  </div>
                  <div className={styles.opInfoContent} style={{ justifyContent: "space-between" }}>
                    <div className={styles.opInfoContent} style={{ alignItems: "center" }}>
                      <span className={styles.linkStyle}>
                        <IconPeriodico />
                        {newsItem.source || "Fuente desconocida"}
                      </span>
                      <span>
                        {timeAgo}
                      </span>
                    </div>
                    <div>
                      <button>
                        <IconCog />
                      </button>
                      <button>
                        <IconMagic />
                      </button>
                      <button onClick={() => onHide(newsItem._id)}>
                        <IconView />
                      </button>
                    </div>
                  </div>
                </div>

                {newsItem.tags && newsItem.tags.length > 0 && (
                  <ul className={styles.tagList}>
                    {newsItem.tags.map((tag, idx) => (
                      <li key={idx}>{tag}</li>
                    ))}
                  </ul>
                )}
              </li>
            );
          })}
        </ul>
      ) : (
        <div className={styles.opportunityContainer}>
          <div className={styles.opportunityRight}>
            <p>No hay oportunidades disponibles que coincidan con tu búsqueda.</p>
          </div>
        </div>
      )}
      </div>
    </div>
  );
};

export default OpportunityComponent;