import { useDispatch, useSelector } from 'react-redux';
import React, { useState, useEffect } from 'react'
import styles from "./NavbarNews.module.css";
import { ReactComponent as IconArrowDown } from "../../screens/News/assets/icon-arrow-down.svg";
import { ReactComponent as IconArrowUp } from "../../screens/News/assets/icon-arrow-up.svg";
import { setTheme } from "../../../../slices/themeSlices";
import { syncNews } from "../../../../actions/news";
import ModalBlackBgTemplate from '../ModalBlackBgTemplate/ModalBlackBgTemplate';

const NavbarNews = () => {
    const globalNews = useSelector((state) => state.news.news);
    const [news, setNews] = useState([]);

    useEffect(() => {
        setNews(globalNews)
    }, [globalNews]);
    const [selectedNews, setSelectedNews] = useState([]);
    const [showPopUpNews, setShowPopUpNews] = useState(false);
  const setPopupModalClose = () => {
    setShowPopUpNews(false);
  };
    return (
        <div>
            <div className={styles.popUpNewsCarousel}>
               <div className={styles.popUpNewsCarouselContent}>
                    {Array.isArray(news) && news.length > 0 ? (
                        news.map((item, index) => (
                            <div
                                key={index}
                                className={styles.popUpNewsCarouselItem}
                                onClick={() => {
                                    setSelectedNews(item);
                                    setShowPopUpNews(true);
                                }}
                                data-tooltip={item.title}
                            >
                                <img
                                    src={
                                        item.image && item.image.startsWith("http")
                                            ? item.image
                                            : "https://cdn-icons-png.flaticon.com/512/21/21601.png"
                                    }
                                    alt={item.title}
                                    onError={(e) => {
                                        e.target.onerror = null;
                                        e.target.src =
                                            "https://cdn-icons-png.flaticon.com/512/21/21601.png";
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
                    ) : (
                        <div>No hay noticias disponibles</div>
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




