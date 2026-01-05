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
import { ReactComponent as Star } from "../../../assets/starPlus.svg";
import { ReactComponent as IconContact } from "../../../../Dashboard/components/PanelTemplate/HomeExplorer/assets/icon-contact.svg";
import { ReactComponent as IconDocument } from "../../../../Dashboard/components/PanelTemplate/HomeExplorer/assets/icon-document.svg";
import { ReactComponent as IconTables } from "../../../../Dashboard/components/PanelTemplate/HomeExplorer/assets/icon-tables.svg";
import { ReactComponent as IconAsset } from "../../../../Dashboard/components/PanelTemplate/HomeExplorer/assets/icon-asset.svg";
import { ReactComponent as IconFolder } from "../../../../Dashboard/assets/folderClosed.svg";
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
import { setShowModal } from '../../../../../slices/userSlices'
import { getResumeAccount } from '../../../../../actions/user'
const typeIcons = {
    docs: <IconDocument />,
    assets: <IconAsset />,
    contacts: <IconContact />,
    blank: <IconTables />,
    folder: <IconFolder />,
  };
  
const DynamicHeader = ({ type, data, totalRatings, averageRating}) => {
  const [t] = useTranslation("ChatView");
  const renderHeaderContent = () => {
    switch (type) {
      case 'agents':
        return (
          <AgentHeader data={data} totalRatings={totalRatings} averageRating={averageRating}/>
        );
      case 'document':
        return (
       <Document data={data}/>
        );
      case 'workspaces':
        return (
            <WorkspaceHeader data={data} totalRatings={totalRatings} averageRating={averageRating}/>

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
      case 'agents':
        return (
         <AgentInfo data={data}/>
        );
      case 'document':
        return (
       <DocumentInfo/>
        );
      case 'workspaces':
        return (
          <WorkspaceInfo typeIcons={typeIcons} data={data}/>
        );
      default:
        return (
         <AppInfo/>
        );
    }
  };

  return renderInfoContent();
};

const RatingSection = ({ 
  type,
  starCounts, 
  agentId, 
  onUpdateTotalRatings, 
  totalRatings,
  localStarCounts,
  setLocalStarCounts,
  userVote,
  setUserVote,
  isGlobal
}) => {
  const [t] = useTranslation("ChatView");
  const dispatch = useDispatch();
const { user } = useSelector((state) => state.user);

  const f = async () =>{
    const response = await dispatch(getResumeAccount({ userId: user?.id }));
    console.log(response,'response')
  }
f();
  const localTotal = Object.values(localStarCounts).reduce((sum, count) => sum + count, 0);
  const getPercentage = (key) => localTotal === 0 ? 0 : (localStarCounts[key] / localTotal) * 100;

  const stars = [
    { value: "5", icon: IconStar5 },
    { value: "4", icon: IconStar4 },
    { value: "3", icon: IconStar3 },
    { value: "2", icon: IconStar2 },
    { value: "1", icon: IconStar1 }
  ];

  const handleStarClick = async (value) => {
    try {
      const res = await dispatch(fetchRatingStar({type,agentId, isGlobal, stars: parseInt(value, 10) }));
      if (res.payload?.success) {
        setLocalStarCounts(prev => {
          const updated = { ...prev };
          if (userVote && updated[userVote] > 0) {
            updated[userVote] -= 1;
          }
          updated[value] = (updated[value] || 0) + 1;
          return updated;
        });

        setUserVote(value);

        let newTotal = totalRatings;
        if (!userVote) {
          newTotal = totalRatings + 1;
        }
        onUpdateTotalRatings(newTotal);
      }
    } catch (error) {
      setLocalStarCounts(prev => {
        const reverted = { ...prev };
        reverted[value] = Math.max(0, (reverted[value] || 0) - 1);
        if (userVote) {
          reverted[userVote] = (reverted[userVote] || 0) + 1;
        }
        return reverted;
      });
      setUserVote(null);
    }
  };

  return (
    <div className={styles.ratingSection}>
      <h4>Ratings</h4>
      <div className={styles.ratingContent}>
        {stars.map(({ value, icon: IconComponent }) => (
          <div
          style={{cursor:"pointer"}}
            key={value}
            className={`${styles.ratingItem} ${userVote === value ? styles.selected : ''}`}
            onClick={() => handleStarClick(value)}
          >
            <div className={styles.starIcon}>
              <IconComponent />
            </div>
            <div className={styles.ratingBar}>
              <div className={styles.ratingBarBg}>
                <div
                  className={styles.ratingBarFill}
                  style={{ width: `${getPercentage(value)}%` }}
                />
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
  const [buyAgent, setBuyAgent] = useState(false)
  const dispatch = useDispatch();

    const [t] = useTranslation("ChatView");
    const { paramModal } = useSelector(
          (state) => state.user,
          shallowEqual
        );
        console.log(paramModal,'paramModal')
  const [localTotalRatings, setLocalTotalRatings] = useState(
    paramModal.selectedOptionCommunity?.ratingCount || 0
  );
    const [localStarCounts, setLocalStarCounts] = useState(() => {
    const base = { "1": 0, "2": 0, "3": 0, "4": 0, "5": 0 };
    return { ...base, ...(paramModal.selectedOptionCommunity?.starRatings || {}) };
  });

  const [userVote, setUserVote] = useState(null);

  const [averageRating, setAverageRating] = useState(paramModal.selectedOptionCommunity?.averageRating || 0);

  useEffect(() => {
    const totalSum = Object.entries(localStarCounts).reduce((sum, [stars, count]) => {
      return sum + (parseInt(stars) * (count || 0));
    }, 0);
    const totalCount = Object.values(localStarCounts).reduce((sum, count) => sum + (count || 0), 0);
    const avg = totalCount === 0 ? 0 : Number((totalSum / totalCount).toFixed(2));
    setAverageRating(avg);
  }, [localStarCounts]);
  
  const handleUpdateTotalRatings = (newTotal) => {
    setLocalTotalRatings(newTotal);
  };
  const [showPayMethod,setShowPayMethod] = useState(false)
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
   <Button type="white" headerStyle={{borderRadius:"999px"}}><span onClick={()=>{setShowPayMethod(true); dispatch(setShowModal('plus'))}} className={styles.price}>{false ? t('cancelSubs') : `${t('buy')} ${paramModal?.type} ${paramModal.data?.price || t('price')}`}</span></Button>  
    </HeaderCard>
    
    <div className={styles.contentContainer}>
      <DynamicHeader type={paramModal?.type} data={paramModal?.selectedOptionCommunity} totalRatings={localTotalRatings} averageRating={averageRating}/>
      <DynamicInfo type={paramModal?.type} data={paramModal.selectedOptionCommunity} />
      <RatingSection
      type={paramModal?.type}
       agentId={paramModal.selectedOptionCommunity?._id}  
       isGlobal={paramModal.selectedOptionCommunity?.isGlobal}  
        starCounts={paramModal.selectedOptionCommunity?.starRatings} 
        totalRatings={localTotalRatings}
        onUpdateTotalRatings={handleUpdateTotalRatings}
        localStarCounts={localStarCounts}
        setLocalStarCounts={setLocalStarCounts}
        userVote={userVote}
        setUserVote={setUserVote}
       />
      <RecommendationsSection />
    </div>
    </ModalBlackBgTemplate>
  )
}

export default InfoExploreCommunity