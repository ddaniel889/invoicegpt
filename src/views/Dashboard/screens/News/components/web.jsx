import React from 'react'
import styles from './index.module.css'
import { ReactComponent as IconCog } from '../assets/icon-cog.svg'
import { ReactComponent as IconEmail } from '../assets/icon-email.svg'
import { ReactComponent as IconLocation } from '../assets/icon-location.svg'
import { ReactComponent as IconMagic } from '../assets/icon-magic.svg'
import { ReactComponent as IconPeriodico } from '../assets/icon-periodico.svg'
import { ReactComponent as IconPhone } from '../assets/icon-phone.svg'
import { ReactComponent as IconView } from '../assets/icon-view.svg'
import { ReactComponent as IconWeb } from '../assets/icon-web.svg'

const Web = ({
  data, 
  onHide, 
  hiddenNewsIds, 
  formatDate, 
  handleOpenInChat,
  news, 
  setPopupModalShow,
  SetShowModalNew,
  iconModal
}) => {

  if (hiddenNewsIds.has(data._id)) {
    return null; 
  }
  
  return (
    <div className={styles.webContainer} style={{cursor:"pointer"}}
     onClick={() => {
        setPopupModalShow()
        SetShowModalNew({
          category: "Página Web",
          icon: iconModal,
          newsList: news
        });
      }}
    >
      <div className={styles.header}>
        <label>
          <IconPeriodico />
          {data.source}
        </label>
        <span>
         {formatDate}
        </span>
        <div className={styles.headerButtons}>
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
            <IconView onClick={(e)=>{
              e.stopPropagation();
              onHide()
            }
              }/>
          </button>
        </div>
      </div>
      <b>
        {data.title}
      </b>
      <p>
        {data.description}    
      </p>
      <div className={styles.footer}>
        <button>
          <IconWeb />
        </button>
        <button>
          <IconLocation />
        </button>
        <button>
          <IconEmail />
        </button>
        <button>
          <IconPhone />
        </button>
      </div>
    </div>
  )
}

export default Web