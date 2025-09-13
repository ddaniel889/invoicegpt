// New.jsx - Versión optimizada (solo notifica, no renderiza modal)
import React from 'react';
import { useDispatch } from "react-redux";
import styles from './new.module.css';
import { ReactComponent as IconCog } from '../assets/icon-cog.svg';
import { ReactComponent as IconMagic } from '../assets/icon-magic.svg';
import { ReactComponent as IconPeriodico } from '../assets/icon-periodico.svg';
import { ReactComponent as IconView } from '../assets/icon-view.svg';
import { setSelectedAgent } from '../../../../../slices/chatSlices';
import { v4 as uuidv4 } from "uuid";
import { setGlobalSearch } from '../../../../../slices/userSlices';

const New = ({ 
  news = {}, 
  loading = false, 
  onHide, 
  hiddenNewsIds, 
  selectedAgent,
  onSelectAgent,
  handleOpenInChat,
  setPopupModalShow,
  SetShowModalNew,
  iconModal,
  formatDate
}) => {

  if (loading) {
    return (
      <div className={styles.newContainer}>
        <div className={styles.loadingMessage}>
          Cargando noticias...
        </div>
      </div>
    );
  }

  if (!news || (!news.title && !news._id)) {
    return (
      <div className={styles.newContainer}>
        <div className={styles.placeholderItem}>
          <p>Datos no disponibles</p>
        </div>
      </div>
    );
  }

  if (hiddenNewsIds.has(news._id || news.title)) {
    return null;
  }
  return (
    <div className={styles.newContainer} style={{cursor:"pointer"}}
      onClick={() => {
        setPopupModalShow()
        SetShowModalNew({
          category: "Noticias",
          icon: iconModal,
          newsList: news
        });
      }}
    >
      <div key={news._id || news.title} className={styles.newsItem} style={{ display: "flex", gap: "5px", alignItems: "center", marginBottom: "10px" }}>
        <div className={styles.image} style={{ height: "100%", flexDirection: "column" }}>
          {news.image ? (
            <img
              src={news.image}
              style={{
                objectFit: "cover",
                borderRadius: "4px"
              }}
            />
          ) : (
            <div style={{
              backgroundColor: "#eee",
              width: "100%",
              height: "100%",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              color: "#999",
              borderRadius: "4px"
            }}>
              Sin imagen
            </div>
          )}
          <div className={styles.imageButtons}>
            <button>Seguir</button>
            <button>Siguiendo</button>
          </div>
        </div>
        <div className={styles.info} style={{ width: "100%" }}>
          <p>{news.title || "Título no disponible"}</p>
          <label>
            <IconPeriodico />
            {news.source || "elperiodico.es"}
          </label>
          <div className={styles.infoFooter}>
            <span>
              {formatDate || "Hace 1 hora"}
            </span>
            <div className={styles.infoButtons}>
              <button>
                <IconCog />
              </button>
              <button onClick={(e)=>{
                e.stopPropagation();
                handleOpenInChat(news)
              }}>
                <IconMagic />
              </button>
              <button onClick={onHide}>
                <IconView />
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};


export default New;