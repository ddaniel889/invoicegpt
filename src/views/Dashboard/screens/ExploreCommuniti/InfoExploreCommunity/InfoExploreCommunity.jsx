import { shallowEqual, useDispatch } from 'react-redux'
import { useSelector } from 'react-redux'
import { useTranslation } from 'react-i18next'
import React, { useState, useEffect, useRef } from 'react'
import styles from './InfoExploreCommunity.module.css'
import { ReactComponent as IconStar1 } from '../../../assets/GreenStar1Icon.svg'
import { ReactComponent as IconStar2 } from '../../../assets/GreenStar2Icon.svg'
import { ReactComponent as IconStar3 } from '../../../assets/GreenStar3Icon.svg'
import { ReactComponent as IconStar4 } from '../../../assets/GreenStar4Icon.svg'
import { ReactComponent as IconStar5 } from '../../../assets/GreenStar5Icon.svg'
import AgentHeader from './Headers/AgentHeader'
import AgentInfo from './Info/AgentInfo'
import AppHeader from './Headers/AppHeader'
import AppInfo from './Info/AppInfo'
import Button from '../../../components/Button/Button'
import Document from './Headers/Document'
import DocumentInfo from './Info/DocumentInfo'
import HeaderCard from '../../../components/HeaderCard/HeaderCard'
import ModalBlackBgTemplate from '../../../components/ModalBlackBgTemplate/ModalBlackBgTemplate'
import WorkspaceHeader from './Headers/WorkspaceHeader'
import WorkspaceInfo from './Info/WorkspaceInfo'
import { fetchRatingStar } from '../../../../../actions/agents'

const DynamicHeader = ({ type, data }) => {
  const [t] = useTranslation("ChatView");
  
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
  
  const renderInfoContent = () => {
    switch (type) {
      case 'agent':
        return (
         <AgentInfo data={data}/>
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

const RatingSection = ({  starCounts, agentId }) => {
  const [t] = useTranslation("ChatView");
  const dispatch = useDispatch();
  
  const totalReviews = Object.values(starCounts || {}).reduce((sum, count) => sum + count, 0);
  
  const getStarPercentage = (starCount) => {
    if (totalReviews === 0) return 0;
    return (starCount / totalReviews) * 100;
  };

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
          <div key={value} className={styles.ratingItem}
            onClick={ async ()=>
            {
              await dispatch(fetchRatingStar({agentId:agentId}))
            }
            }
          >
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
  const [isPaused, setIsPaused] = useState(false);
  const [isDragging, setIsDragging] = useState(false);
  const [dragStartX, setDragStartX] = useState(0);
  const [dragOffset, setDragOffset] = useState(0);
  const [animationPosition, setAnimationPosition] = useState(0);
  const [hasMoved, setHasMoved] = useState(false);
  const carouselRef = useRef(null);
  const animationRef = useRef(null);
  
  const recommendations = [
    { id: 1, title: "Doc", pages: "15 páginas", author: "puzzle.today", saved: "+50K" },
    { id: 2, title: "Template", pages: "8 páginas", author: "puzzle.today", saved: "+30K" },
    { id: 3, title: "Guide", pages: "22 páginas", author: "puzzle.today", saved: "+25K" },
    { id: 4, title: "Manual", pages: "12 páginas", author: "puzzle.today", saved: "+40K" },
    { id: 5, title: "Tutorial", pages: "18 páginas", author: "puzzle.today", saved: "+35K" },
    { id: 6, title: "Handbook", pages: "10 páginas", author: "puzzle.today", saved: "+20K" },
  ];
  
  const duplicatedRecommendations = [
    ...recommendations,
    ...recommendations,
    ...recommendations,
    ...recommendations,
    ...recommendations,
    ...recommendations,
    ...recommendations,
    ...recommendations,
  ];

  const itemWidth = 200; 
  const gap = 10; 
  const originalWidth = recommendations.length * (itemWidth + gap) - gap;
  
  const handleItemClick = (item) => {
    if (!hasMoved) {
      alert(`Has seleccionado: ${item.title}\nPáginas: ${item.pages}\nAutor: ${item.author}\nGuardado por: ${item.saved}`);
    }
  };
  
  const isDragAtLimit = (newPosition) => {
    return newPosition >= 0 || Math.abs(newPosition) >= originalWidth;
  };
  
  const applyTransform = (position, withTransition = true) => {
    if (carouselRef.current) {
      if (withTransition) {
        carouselRef.current.style.transition = 'transform 0.1s ease-out';
      } else {
        carouselRef.current.style.transition = 'none';
      }
      carouselRef.current.style.transform = `translateX(${position}px)`;
    }
  };
  
  const handleMouseDown = (e) => {
    setIsDragging(true);
    setIsPaused(true);
    setDragStartX(e.clientX);
    setDragOffset(0);
    setHasMoved(false); 
    
    if (carouselRef.current) {
      carouselRef.current.style.transition = 'none';
    }
  };

  const handleMouseMove = (e) => {
    if (!isDragging) return;
    
    const deltaX = e.clientX - dragStartX;
    
    if (Math.abs(deltaX) > 5) { 
      setHasMoved(true);
    }
    
    const newPosition = animationPosition + deltaX;
    
    if (isDragAtLimit(newPosition)) {
      if (newPosition >= 0) {
        if (deltaX < 0) {
          setDragOffset(deltaX);
          applyTransform(newPosition, false);
        }
      } else if (Math.abs(newPosition) >= originalWidth) {
        if (deltaX > 0) {
          setDragOffset(deltaX);
          applyTransform(newPosition, false);
        }
      }
    } else {
      setDragOffset(deltaX);
      applyTransform(newPosition, false);
    }
  };

  const handleMouseUp = () => {
    if (!isDragging) return;
    
    setIsDragging(false);
    setIsPaused(false);
    
    const finalPosition = animationPosition + dragOffset;
    setAnimationPosition(finalPosition);
    
    applyTransform(finalPosition, true);
    
    setDragOffset(0);
  };

  const handleTouchStart = (e) => {
    const touch = e.touches[0];
    setIsDragging(true);
    setIsPaused(true);
    setDragStartX(touch.clientX);
    setDragOffset(0);
    setHasMoved(false); 
    
    if (carouselRef.current) {
      carouselRef.current.style.transition = 'none';
    }
  };

  const handleTouchMove = (e) => {
    if (!isDragging) return;
    e.preventDefault();
    
    const touch = e.touches[0];
    const deltaX = touch.clientX - dragStartX;
    
    if (Math.abs(deltaX) > 5) { 
      setHasMoved(true);
    }
    
    const newPosition = animationPosition + deltaX;
    
    if (isDragAtLimit(newPosition)) {
      if (newPosition >= 0) {
        if (deltaX < 0) {
          setDragOffset(deltaX);
          applyTransform(newPosition, false);
        }
      } else if (Math.abs(newPosition) >= originalWidth) {
        if (deltaX > 0) {
          setDragOffset(deltaX);
          applyTransform(newPosition, false);
        }
      }
    } else {
      setDragOffset(deltaX);
      applyTransform(newPosition, false);
    }
  };

  const handleTouchEnd = () => {
    handleMouseUp();
  };

  useEffect(() => {
    if (!isDragging && !isPaused) {
      const animate = () => {
        if (carouselRef.current && !isDragging) {
          const currentPosition = animationPosition;
          const newPosition = currentPosition - 0.5; 
          
          if (Math.abs(newPosition) >= originalWidth) {
            setAnimationPosition(0);
            applyTransform(0, false); 
          } else {
            setAnimationPosition(newPosition);
            applyTransform(newPosition, false); 
          }
        }
        animationRef.current = requestAnimationFrame(animate);
      };
      
      animationRef.current = requestAnimationFrame(animate);
    }
    
    return () => {
      if (animationRef.current) {
        cancelAnimationFrame(animationRef.current);
      }
    };
  }, [isDragging, isPaused, animationPosition, originalWidth]);
  
  return (
    <div className={styles.recommendationsSection}>
      <h4>More by puzzle.today</h4>
      <div className={styles.carouselContainer}>
        <div 
          className={styles.recommendationsContent}
          ref={carouselRef}
          onMouseDown={handleMouseDown}
          onMouseMove={handleMouseMove}
          onMouseUp={handleMouseUp}
          onMouseLeave={handleMouseUp}
          onTouchStart={handleTouchStart}
          onTouchMove={handleTouchMove}
          onTouchEnd={handleTouchEnd}
          style={{
            cursor: isDragging ? 'grabbing' : 'grab',
            userSelect: 'none',
            willChange: 'transform', 
          }}
        >
          {duplicatedRecommendations.map((item, index) => (
            <div 
              key={`${item.id}-${index}`} 
              className={styles.recommendationItem}
              onClick={() => handleItemClick(item)}
              style={{ cursor: 'pointer' }}
            >
              <div className={styles.imageDefault}></div>
              <div className={styles.info}>
                <p className={styles.title}>{item.title}</p>
                <p className={styles.pages}>{item.pages}</p>
                <div className={styles.authorInfo}>
                  <span className={styles.author}>Por {item.author}</span>
                  <span 
                    style={{
                      display: 'inline-flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      fontSize: '18px',
                      color: '#8F8F8F',
                      userSelect: 'none'
                    }}
                  >•</span>
                  <span>Guardado por {item.saved}</span>
                </div>
              </div>
            </div>
          ))}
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
    
    <div className={styles.contentContainer}>
      <DynamicHeader type={paramModal?.type} data={paramModal?.data} />
      <DynamicInfo type={paramModal?.type} data={paramModal.selectedOptionCommunity} />
      <RatingSection agentId={paramModal.selectedOptionCommunity._id}  starCounts={paramModal.selectedOptionCommunity?.data?.starCounts || {
        5: 80,
        4: 28,
        3: 63,
        2: 9,
        1: 14
      }} />
      <RecommendationsSection />
    </div>
    </ModalBlackBgTemplate>
  )
}

export default InfoExploreCommunity