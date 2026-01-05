import { useDispatch, useSelector } from 'react-redux';
import React, { useState, useEffect, useMemo } from 'react'
import styles from "./NavbarNews.module.css";
import { ReactComponent as IconArrowDown } from "../../screens/News/assets/icon-arrow-down.svg";
import { ReactComponent as IconArrowUp } from "../../screens/News/assets/icon-arrow-up.svg";
import ModalBlackBgTemplate from '../ModalBlackBgTemplate/ModalBlackBgTemplate';
import { getNews } from "../../../../actions/news";

const NavbarNews = () => {
    const globalNews = useSelector((state) => state.news.news);


    const hardFallback = [];

    const safeParse = (v) => { try { return JSON.parse(v) } catch { return [] } };
    const cachedNews = safeParse(localStorage.getItem('cachedNews') || '[]');

    const baseNews =
    (Array.isArray(globalNews) && globalNews.length) ? globalNews
    : (Array.isArray(cachedNews) && cachedNews.length) ? cachedNews
    : hardFallback;

    const [selectedNews, setSelectedNews] = useState([]);
    const [showPopUpNews, setShowPopUpNews] = useState(false);
    
    const setPopupModalClose = () => {
        setShowPopUpNews(false);
    };
    
    const dispatch = useDispatch();

    const newsKickRef = React.useRef(false);
  if (!newsKickRef.current) {
    newsKickRef.current = true;
    setTimeout(() => {
      dispatch(getNews({ search: '', limit: 50, skip: 0 }));
    }, 0);
  }
         useEffect(() => {
           if (!Array.isArray(globalNews) || globalNews.length === 0) {
             dispatch(getNews({ search: '', limit: 50, skip: 0 }));
           }
         }, [dispatch, globalNews?.length]);


    useEffect(() => {
        if (Array.isArray(globalNews) && globalNews.length) {
            localStorage.setItem('cachedNews', JSON.stringify(globalNews.slice(0, 60)));
        }
        }, [globalNews?.length]);
    
    const carouselItems = useMemo(() => {
        const src = Array.isArray(baseNews) ? baseNews : [];
        if (!src.length) return [];
        let duplicated = [...src];
        while (duplicated.length < src.length * 3) {
            duplicated = duplicated.concat(src);
        }
        return duplicated;
        }, [baseNews]);
        


    return (
        <div>
            <div className={styles.popUpNewsCarousel}
            style={{ minHeight: 48}}>
               <div className={styles.popUpNewsCarouselContent}>
                    {carouselItems.length > 0 && (
                        
                        carouselItems.map((item, index) => (
                            <div
                                key={`${index}-${item._id || index}`}
                                className={styles.popUpNewsCarouselItem}
                                onClick={() => {
                                    setSelectedNews(item);
                                    setShowPopUpNews(true);
                                }}
                                data-tooltip={item.title}
                            >
                                <img
                                    src={
                                        item.image && (item.image.startsWith("http") || item.image.startsWith("data:image"))
                                        ? item.image
                                        : "https://cdn-icons-png.flaticon.com/512/21/21601.png"
                                    }
                                    alt={item.title}
                                    onError={(e) => {
                                        e.target.onerror = null;
                                        e.target.src = "https://cdn-icons-png.flaticon.com/512/21/21601.png";
                                    }}
                                />
                                <div className={styles.popUpNewsCarouselItemContent}>
                                    <b>
                                        {item.title?.slice(0, 32)}
                                        {item.title?.length > 32 ? "..." : ""}
                                    </b>
                                    <p>
                                        {item.description?.slice(0, 32)}
                                        {item.description?.length > 32 ? "..." : ""}
                                    </p>
                                </div>
                                {item.variation?.includes("-") ? (
                                    <IconArrowDown />
                                ) : item.variation?.includes("+") ? (
                                    <IconArrowUp />
                                ) : null}
                            </div>
                        ))
                    )}
                </div>
            </div>
            <div>
                {showPopUpNews &&(
                    <div style={{zIndex:"2"}}>
                        <ModalBlackBgTemplate
                        close={setPopupModalClose}
                        customStyle={{
                            maxHeight: "fit-content",
                            minHeight: "fit-content",
                            width: "600px",
                        }}
                        >
                        {selectedNews && (
                            <div className={styles.containerModalNews}>
                            <h2 style={{display:"flex", gap:"5px", alignItems:"center"}}>
                                {selectedNews.icon} 
                                {selectedNews.category}
                            </h2>
            
                            <h3>{selectedNews.title}</h3>
                            <label>{selectedNews.description}</label>
                            <p><a className={styles.containerLinkNew} href={selectedNews.url} target="_blank" >{selectedNews.source}</a></p>
                            <img src={selectedNews.image}/>
                            </div>
                        )}
            
                        </ModalBlackBgTemplate>
                    </div>
                    )}
            </div>
        </div>
    )
}

export default NavbarNews;