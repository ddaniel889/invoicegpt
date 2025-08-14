import styles from './MessageImage.module.css';
import { ReactComponent as ClothingIcon } from "./assets/clothing.svg";
import { ReactComponent as PersonIcon } from "./assets/person.svg";
import improvementOptions from './improvementOptions.js';

const ImprovePanel = ({ context, onClose, isAnalyzing }) => {
    
    if (!context || !Array.isArray(context)) return (
      <div className={styles.analyzingWrapper}>
        <div className={styles.analyzingText}>Analizando</div>
        <div className={styles.analyzingDots}>
          <span className={styles.dot1}>.</span>
          <span className={styles.dot2}>.</span>
          <span className={styles.dot3}>.</span>
        </div>
      </div>
    );
  
    const relevantSections = Object.entries(improvementOptions).filter(([key]) => context.includes(key));
  
    return (
      <div className={styles.improvePanelContainer}>
        <div className={styles.header}>
          <h3>Mejorar Imagen</h3>
          <button onClick={onClose} className={styles.closeButton}>×</button>
        </div>
  
        {isAnalyzing && (
          <div className={styles.loadingState}>
            <p>Analizando imagen con IA...</p>
          </div>
        )}
  
        <div className={styles.gridContainer}>
          {relevantSections.length > 0 ? (
            relevantSections.map(([key, section]) => (
              <div key={key} className={styles.section}>
  
                <div className={styles.buttonGroup}>
                  <button className={styles.secondaryImageButton}><PersonIcon />{section.label}</button>
                  {section.options.map(option => (
                    <button key={option.id} className={styles.actionButton}>
                      <ClothingIcon />{option.label}
                    </button>
                  ))}
                </div>
              </div>
            ))
          ) : (
            <div>No se detectaron categorías de mejora para esta imagen.</div>
          )}
        </div>
      </div>
    );
  };

  export default ImprovePanel;