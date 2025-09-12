import React from 'react'
import styles from './index.module.css'
import { ReactComponent as IconAlert } from '../assets/icon-alert.svg'
import { ReactComponent as IconCog } from '../assets/icon-cog.svg'
import { ReactComponent as IconDelete } from '../assets/icon-delete.svg'
import { ReactComponent as IconDownload } from '../assets/icon-download.svg'
import { ReactComponent as IconMagic } from '../assets/icon-magic.svg'
import { ReactComponent as IconPeriodico } from '../assets/icon-periodico.svg'
import { ReactComponent as IconView } from '../assets/icon-view.svg'

const Stock = ({ data,  onHide, hiddenNewsIds}) => {
  const {
    name = "Sin nombre",
    description = "Sin descripción",
    parameters = [],
    createdAt = new Date().toISOString(),
    tableId,
    type
  } = data;

  const formattedDate = new Date(createdAt).toLocaleDateString('es-ES', {
    hour: '2-digit',
    minute: '2-digit',
    day: 'numeric',
    month: 'short'
  });

  const carParams = parameters.map(param => param.value || param.name || "Desconocido");

  const displayedParams = carParams.slice(0, 6);
if (hiddenNewsIds.has(data._id)) {
    return null; 
  }
  return (
    <div className={styles.stockContainer}>
      <div className={styles.stockHeader}>
        <button>
          <IconDelete />
        </button>
        <button>
          <IconMagic />
        </button>
        <button>
          <IconDownload />
        </button>
        <button>
          <IconView  onClick={onHide}/>
        </button>
        <button>
          <IconAlert />
        </button>
      </div>
      <div className={styles.stockInfo}>
        <b>
          {name}
        </b>
        <span>
          €{data.parameters?.find(p => p.key === 'price')?.value || 'No disponible'}
        </span>
      </div>
      <div className={styles.stockDescription}>
        <p>
          {description}
        </p>
        <ul>
          {displayedParams.map((param, index) => (
            <li key={index}>{param}</li>
          ))}
          {carParams.length > 6 && <li>+ {carParams.length - 6} más</li>}
        </ul>
        <div className={styles.stockFooter}>
          <span>
           {formattedDate}
          </span>
          <div>
            <IconPeriodico />
            {/* {tableId ? tableId.substring(0, 8) + '...' : 'Fuente desconocida'} */}
            autocasion.com
          </div>
        </div>
      </div>
    </div>
  )
}

export default Stock