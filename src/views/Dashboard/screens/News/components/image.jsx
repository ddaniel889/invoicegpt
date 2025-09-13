import React from 'react'
import styles from './image.module.css' 
import { ReactComponent as IconAlert } from '../assets/icon-alert.svg'
import { ReactComponent as IconCog } from '../assets/icon-cog.svg'
import { ReactComponent as IconDownload } from '../assets/icon-download.svg'
import { ReactComponent as IconMagic } from '../assets/icon-magic.svg'
import { ReactComponent as IconView } from '../assets/icon-view.svg'
import { ReactComponent as IconYoutube } from '../assets/icon-youtube.svg'

const Image = ({ data, onHide, hiddenNewsIds, formatDate, handleDownloadImage }) => {
  if (hiddenNewsIds.has(data._id)) {
    return null; 
  }

  const hasImage = data.image && typeof data.image === 'string' && data.image.trim() !== '';
 
  return (
    <div className={styles.imageContainer}>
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
          <IconMagic />
        </button>
        <button>
          <IconDownload onClick={()=>handleDownloadImage(data)}/>
        </button>
        <button>
          <IconAlert />
        </button>
        <button>
          <IconView onClick={onHide}/>
        </button>
      </div>
      <div className={styles.footer}>
        <span>
          {formatDate}
        </span>
        <div >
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