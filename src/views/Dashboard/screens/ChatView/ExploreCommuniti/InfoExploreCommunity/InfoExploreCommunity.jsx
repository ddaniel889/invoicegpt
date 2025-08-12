import React from 'react'
import HeaderCard from '../../../../components/HeaderCard/HeaderCard'
import ModalBlackBgTemplate from '../../../../components/ModalBlackBgTemplate/ModalBlackBgTemplate'
import styles from './InfoExploreCommunity.module.css'
import { useSelector } from 'react-redux'
import { shallowEqual } from 'react-redux'
import { useTranslation } from 'react-i18next'
import Button from '../../../../components/Button/Button'
import AgentHeader from './Headers/AgentHeader'
import AgentInfo from './Info/AgentInfo'
import { ReactComponent as IconStar5 } from '../../../../assets/GreenStar5Icon.svg'
import { ReactComponent as IconStar4 } from '../../../../assets/GreenStar4Icon.svg'
import { ReactComponent as IconStar3 } from '../../../../assets/GreenStar3Icon.svg'
import { ReactComponent as IconStar2 } from '../../../../assets/GreenStar2Icon.svg'
import { ReactComponent as IconStar1 } from '../../../../assets/GreenStar1Icon.svg'
import Document from './Headers/Document'
import DocumentInfo from './Info/DocumentInfo'
import WorkspaceInfo from './Info/WorkspaceInfo'
import WorkspaceHeader from './Headers/WorkspaceHeader'
import AppHeader from './Headers/AppHeader'
import AppInfo from './Info/AppInfo'

// Componentes para las secciones dinámicas
const DynamicHeader = ({ type, data }) => {
  const [t] = useTranslation("ChatView");
  
  // Renderizado condicional del header según el tipo
  const renderHeaderContent = () => {
    switch (type) {
      case 'agent':
        return (
          <AgentHeader/>
        );
      case 'document':
        return (
       <Document data={data}/>
        );
      case 'workspace':
        return (
            <WorkspaceHeader/>

        );
      default:
        return (
       <AppHeader/>
        );
    }
  };

  return (
    <div className={styles.dynamicHeader}>
      {renderHeaderContent()}
    </div>
  );
};

const DynamicInfo = ({ type, data }) => {
  const [t] = useTranslation("ChatView");
  
  // Renderizado condicional de la información según el tipo
  const renderInfoContent = () => {
    switch (type) {
      case 'agent':
        return (
         <AgentInfo/>
        );
      case 'document':
        return (
       <DocumentInfo/>
        );
      case 'workspace':
        return (
          <WorkspaceInfo/>
        );
      default:
        return (
         <AppInfo/>
        );
    }
  };

  return renderInfoContent();
};

// Componentes para las secciones estáticas
const RatingSection = ({  starCounts }) => {
  const [t] = useTranslation("ChatView");
  
  // Calcular el total de reviews
  const totalReviews = Object.values(starCounts || {}).reduce((sum, count) => sum + count, 0);
  
  // Función para calcular el porcentaje de cada estrella
  const getStarPercentage = (starCount) => {
    if (totalReviews === 0) return 0;
    return (starCount / totalReviews) * 100;
  };

  // Array de estrellas con sus íconos y valores
  const stars = [
    { value: 5, icon: IconStar5 },
    { value: 4, icon: IconStar4 },
    { value: 3, icon: IconStar3 },
    { value: 2, icon: IconStar2 },
    { value: 1, icon: IconStar1 }
  ];
  
  return (
    <div className={styles.ratingSection}>
      <h4>Ratings</h4>
      <div className={styles.ratingContent}>
        {stars.map(({ value, icon: IconComponent }) => (
          <div key={value} className={styles.ratingItem}>
            <div className={styles.starIcon}>
              <IconComponent />
            </div>
            <div className={styles.ratingBar}>
              <div className={styles.ratingBarBg}>
                <div 
                  className={styles.ratingBarFill} 
                  style={{ width: `${getStarPercentage(starCounts?.[value] || 0)}%` }}
                ></div>
              </div>
            </div>
          
          </div>
        ))}
      </div>
      
    
    </div>
  );
};

const RecommendationsSection = () => {
  const [t] = useTranslation("ChatView");
  
  return (
    <div className={styles.recommendationsSection}>
      <h4>Recomendaciones</h4>
      <div className={styles.recommendationsContent}>
        <div className={styles.recommendationItem}>
          <span className={styles.recommendationIcon}>💡</span>
          <span>Únete a nuestra comunidad para obtener soporte</span>
        </div>
        <div className={styles.recommendationItem}>
          <span className={styles.recommendationIcon}>🚀</span>
          <span>Accede a contenido exclusivo y actualizaciones</span>
        </div>
        <div className={styles.recommendationItem}>
          <span className={styles.recommendationIcon}>🤝</span>
          <span>Conecta con otros usuarios y expertos</span>
        </div>
      </div>
    </div>
  );
};

const InfoExploreCommunity = ({close}) => {
    const [t] = useTranslation("ChatView");
    const { paramModal } = useSelector(
          (state) => state.user,
          shallowEqual
        );
  return (
    <ModalBlackBgTemplate
    close={close}
    father={paramModal.type}
    customStyle={{
      minHeight: "10vh",
      width: "50vw",
      maxHeight: "80vh",
      maxWidth: "80vw",
    }}
  >
    <HeaderCard
      title={paramModal.type }
      setState={close}
      titleStyle={{ fontSize: " clamp(9px, 1.5vw, 18px)" }}
    >
   <Button type="white">{t('cancel')}</Button>  
   <Button >{t('save')}</Button>  
   <Button type="white" headerStyle={{borderRadius:"999px"}}>{t('buy')} {paramModal?.type} <span className={styles.price}>{paramModal.data?.price || t('price')}</span></Button>  
    </HeaderCard>
    
    {/* Contenido principal con las 4 secciones */}
    <div className={styles.contentContainer}>
      {/* Sección 1: Header dinámico */}
      <DynamicHeader type={paramModal?.type} data={paramModal?.data} />
      
      {/* Sección 2: Información dinámica */}
      <DynamicInfo type={paramModal?.type} data={paramModal?.data} />
      
      {/* {
  rating: 4.2,
  starCounts: {
    5: 15,  // 15 reviews de 5 estrellas
    4: 8,   // 8 reviews de 4 estrellas
    3: 3,   // 3 reviews de 3 estrellas
    2: 1,   // 1 review de 2 estrellas
    1: 0    // 0 reviews de 1 estrella
  }
} */}
      <RatingSection  starCounts={paramModal?.data?.starCounts || {
        5: 80,
        4: 28,
        3: 63,
        2: 9,
        1: 14
      }} />
      
      {/* Sección 4: Recomendaciones (siempre igual) */}
      <RecommendationsSection />
    </div>
    </ModalBlackBgTemplate>
  )
}

export default InfoExploreCommunity