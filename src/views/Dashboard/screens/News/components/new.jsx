import React from 'react';
import styles from './index.module.css';

import { ReactComponent as IconCog } from '../assets/icon-cog.svg';
import { ReactComponent as IconMagic } from '../assets/icon-magic.svg';
import { ReactComponent as IconView } from '../assets/icon-view.svg';
import { ReactComponent as IconPeriodico } from '../assets/icon-periodico.svg';

// ✅ Skeleton para cada noticia
const NewsSkeleton = () => (
  <div className={styles.newsItem} style={{ display: "flex", gap: "5px", alignItems: "center", marginBottom: "10px" }}>
    <div className={styles.image} style={{ height: "100%" }}>
      <div className={styles.imageButtons}>
        <button style={{ opacity: 0.5, cursor: 'wait' }}>Seguir</button>
        <button style={{ opacity: 0.5, cursor: 'wait' }}>Siguiendo</button>
      </div>
    </div>
    <div className={styles.info} style={{ width: "100%" }}>
      <div style={{
        height: '16px',
        backgroundColor: '#e0e0e0',
        borderRadius: '4px',
        marginBottom: '8px',
        animation: 'pulse 1.5s infinite'
      }}></div>
      <div style={{
        height: '14px',
        width: '40%',
        backgroundColor: '#e0e0e0',
        borderRadius: '4px',
        animation: 'pulse 1.5s infinite'
      }}></div>
      <div className={styles.infoFooter}>
        <span style={{
          height: '12px',
          width: '30%',
          display: 'inline-block',
          backgroundColor: '#e0e0e0',
          borderRadius: '4px',
          animation: 'pulse 1.5s infinite'
        }}></span>
        <div className={styles.infoButtons} style={{ display: 'flex', gap: '4px' }}>
          {[1, 2, 3].map(i => (
            <button key={i} style={{
              width: '24px',
              height: '24px',
              backgroundColor: '#e0e0e0',
              borderRadius: '50%',
              border: 'none',
              animation: 'pulse 1.5s infinite'
            }}></button>
          ))}
        </div>
      </div>
    </div>
  </div>
);


const New = ({ news = [], loading = false }) => {

  if (!Array.isArray(news)) {
    return null;
  }

  if (loading) {
    return (
      <div className={styles.newContainer}>
        {[1, 2, 3].map(i => <NewsSkeleton key={i} />)}
      </div>
    );
  }

  if (news.length === 0) {
    return (
      <div className={styles.newContainer} style={{ textAlign: 'center', padding: '40px', color: '#666' }}>
        <p>📰 No hay noticias cargadas</p>
      </div>
    );
  }

  return (
    <div className={styles.newContainer}>
      {news.map((item) => (
        <div key={item._id || item.title} className={styles.newsItem} style={{ display: "flex", gap: "5px", alignItems: "center", marginBottom: "10px" }}>
          <div className={styles.image} style={{ height: "100%" }}>
            {/* Aquí podrías agregar <img src={item.image} /> si lo tienes */}
            <div className={styles.imageButtons}>
              <button>Seguir</button>
              <button>Siguiendo</button>
            </div>
          </div>
          <div className={styles.info} style={{ width: "100%" }}>
            <p>{item.title || "Título no disponible"}</p>
            <label>
              <IconPeriodico />
              {item.source || "elperiodico.es"}
            </label>
            <div className={styles.infoFooter}>
              <span>
                {formatTimeAgo(item.publishedAt) || "Hace 1 hora"}
              </span>
              <div className={styles.infoButtons}>
                <button>
                  <IconCog />
                </button>
                <button>
                  <IconMagic />
                </button>
                <button>
                  <IconView />
                </button>
              </div>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
};

const formatTimeAgo = (dateString) => {
  if (!dateString) return "Hace un momento";
  const date = new Date(dateString);
  const now = new Date();
  const diffMs = now - date;
  const diffMins = Math.floor(diffMs / 60000);
  const diffHours = Math.floor(diffMins / 60);
  const diffDays = Math.floor(diffHours / 24);

  if (diffDays > 0) return `Hace ${diffDays} día${diffDays > 1 ? 's' : ''}`;
  if (diffHours > 0) return `Hace ${diffHours} hora${diffHours > 1 ? 's' : ''}`;
  if (diffMins > 0) return `Hace ${diffMins} minuto${diffMins > 1 ? 's' : ''}`;
  return "Hace un momento";
};

export default New;