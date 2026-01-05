import React from 'react'
import styles from './index.module.css'
import { ReactComponent as IconAlert } from '../assets/icon-alert.svg'
import { ReactComponent as IconCog } from '../assets/icon-cog.svg'
import { ReactComponent as IconDownload } from '../assets/icon-download.svg'
import { ReactComponent as IconMagic } from '../assets/icon-magic.svg'
import { ReactComponent as IconPlay } from '../assets/icon-play.svg'
import { ReactComponent as IconUpload } from '../assets/icon-upload.svg'
import { ReactComponent as IconView } from '../assets/icon-view.svg'
import { ReactComponent as IconYoutube } from '../assets/icon-youtube.svg'

const getYouTubeEmbedUrl = (url) => {
  if (!url) return null;
  const regExp = /^.*(youtu\.be\/|v\/|u\/\w\/|embed\/|watch\?v=|\&v=)([^#\&\?]*).*/;
  const match = url.match(regExp);
  const videoId = (match && match[2].length === 11) ? match[2] : null;

  return videoId ? `https://www.youtube.com/embed/${videoId}` : null; // ⚠️ Eliminé el espacio extra aquí
};

const Video = ({ data, news, onHide, hiddenNewsIds, formatDate, setPopupModalShow, SetShowModalNew, iconModal, handleOpenInChat }) => {
  if (hiddenNewsIds.has(data._id)) {
    return null;
  }

  const hasVideo = !!data.video && typeof data.video === 'string' && data.video.trim().length > 0;
  const embedUrl = hasVideo ? getYouTubeEmbedUrl(data.video) : null;

  const youtubeSearchUrl = !hasVideo
    ? `https://www.youtube.com/results?search_query=${encodeURIComponent(data.title)}`
    : null;

  // Extraer la imagen base64 o URL
  const backgroundImage = data.image ? `url(${data.image})` : 'none';

  return (
    <div 
      className={styles.videoContainer} 
      style={{ cursor: "pointer" }}  
      onClick={() => {
        setPopupModalShow()
        SetShowModalNew({
          category: "Videos",
          icon: iconModal,
          newsList: news
        });
      }}
    >
      <div className={styles.video}>
        {hasVideo && embedUrl ? (
          <iframe
            width="100%"
            height="200"
            src={embedUrl}
            title={data.title}
            frameBorder="0"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
            className={styles.videoIframe}
          ></iframe>
        ) : (
          /* Mostrar imagen de fondo + ícono de YouTube */
          <div
            className={styles.videoBackground}
            style={{
              backgroundImage: data.image ? `url(${data.image})` : 'none',
            }}
          >
            <div className={styles.youtubeOverlay}>
              <IconYoutube className={styles.youtubeIcon} />
            </div>
          </div>
        )}

        <div className={styles.buttons}>
          <span>00:00</span>
          <button>
            <IconView onClick={onHide} />
          </button>
          <button>
            <IconDownload />
          </button>
          <button>
            <IconUpload />
          </button>
          <button>
            <IconMagic
              onClick={(e) => {
                e.stopPropagation();
                handleOpenInChat(news);
              }}
            />
          </button>
          <button>
            <IconCog />
          </button>
        </div>
      </div>

      <div className={styles.info}>
        <b>{data.title}</b>
        <ul>
          <li>Siguiendo</li>
          <li>Seguir</li>
        </ul>
        <div className={styles.footer}>
          <span>{formatDate}</span>
          <div onClick={(e) => e.stopPropagation()}>
            {!hasVideo && (
              <a 
                href={youtubeSearchUrl}
                target="_blank"
                rel="noopener noreferrer"
                className={styles.youtubeLink}
              >
                <IconYoutube />
                youtube.com
              </a>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Video;