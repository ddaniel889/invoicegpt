import React from 'react'
import styles from './image.module.css' 
import { ReactComponent as IconAlert } from '../assets/icon-alert.svg'
import { ReactComponent as IconCog } from '../assets/icon-cog.svg'
import { ReactComponent as IconDownload } from '../assets/icon-download.svg'
import { ReactComponent as IconMagic } from '../assets/icon-magic.svg'
import { ReactComponent as IconView } from '../assets/icon-view.svg'
import { ReactComponent as IconYoutube } from '../assets/icon-youtube.svg'

const Image = ({ data, news, onHide, hiddenNewsIds, formatDate, handleDownloadImage, setPopupModalShow, SetShowModalNew, iconModal, handleOpenInChat }) => {
  if (hiddenNewsIds.has(data._id)) {
    return null; 
  }

  const hasImage = data.image && typeof data.image === 'string' && data.image.trim() !== '';
 
  return (
    <div className={styles.imageContainer} style={{cursor:"pointer"}}
    onClick={() => {
        setPopupModalShow()
        SetShowModalNew({
          category: "Imágenes",
          icon: iconModal,
          newsList: news
        });
      }}
    >
      <div className={styles.image}>
        {hasImage ? (
          <img src={data.image} alt="" />
        ) : (
          <div className={styles.placeholder}>
            <IconMagic/> 
            <span>Sin imagen</span>
          </div>
        )}
      </div>
      <div className={styles.buttons}>
        <button>
          <IconCog />
        </button>
        <button>
          <IconMagic 
           onClick={(e)=>{
            e.stopPropagation();
            handleOpenInChat(news)
          }}
          />
        </button>
        <button>
          <IconDownload onClick={(e)=>{
            e.stopPropagation()
            handleDownloadImage(data)}}/>
        </button>
        <button>
          <IconAlert />
        </button>
        <button>
          <IconView onClick={(e)=>{
            e.stopPropagation()
            onHide()
            }}/>
        </button>
      </div>
      <div className={styles.footer}>
        <span>
          {formatDate}
        </span>
        <div onClick={(e)=>e.stopPropagation}>
          <a target='_blank' className={styles.LinkStyle} href={data.url}>
            <IconYoutube />
            {data.source}
          </a>
        </div>
      </div>
    </div>
  )
}

export default Image