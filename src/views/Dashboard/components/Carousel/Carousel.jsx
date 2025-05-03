import React, { useState, useRef, useEffect } from "react";
import styles from "./Carousel.module.css";
import { FaStar } from "react-icons/fa";
import { FaArrowLeft, FaArrowRight } from "react-icons/fa";
// import { reviews } from "./reviews";
import rightTicks from "../../assets/rightTicks.svg";
import icon1 from "../../assets/reviewIcon1.svg";
import icon2 from "../../assets/reviewIcon2.svg";
import icon3 from "../../assets/reviewIcon3.svg";
import icon4 from "../../assets/reviewIcon4.svg";
import { useTranslation } from "react-i18next";
// import icon4 from "../../assets/reviewIcon1.svg";
const Carousel = () => {
  const [currentIndex, setCurrentIndex] = useState(1);
  const [isAnimating, setIsAnimating] = useState(false);
  const [isMobile, setIsMobile] = useState(window.innerWidth < 900);
  const cardsRef = useRef();
  const { t } = useTranslation("Landing");

  const specificId = localStorage.getItem("translationId");
  const imageVariants = {
    facturagpt: [icon1, icon2, icon3, icon4],
    edugpt: [icon3, icon4, icon1, icon2],
    autogpt: [icon2, icon3, icon4, icon1],
    clinicgpt: [icon1, icon2, icon3, icon4],
    
  };
  
const selectedImages = imageVariants[specificId] || imageVariants["facturagpt"]; 
 const reviews = [
  {
    id: 1,
    name: t("reviewDeclare"),
    stars: 5,
    text: t("reviewText1"),
    img: selectedImages[0],
  },
  {
    id: 2,
    name: t("reviewWinPaying"),
    stars: 5,
    text: t("reviewText2"),
    img: selectedImages[1],
  },
  {
    id: 3,
    name: t("reviewDbasenet"),
    stars: 5,
    text: t("reviewText3"),
    img: selectedImages[2],
  },
  {
    id: 4,
    name: t("reviewTurnKey"),
    stars: 5,
    text: t("reviewText4"),
    img: selectedImages[3],
  },
  {
    id: 5,
    name: t("reviewDeclare"),
    stars: 5,
    text: t("reviewText1"),
    img: selectedImages[0],
  },
  {
    id: 6,
    name: t("reviewWinPaying"),
    stars: 5,
    text: t("reviewText2"),
    img: selectedImages[1],
  },
  {
    id: 7,
    name: t("reviewDbasenet"),
    stars: 5,
    text: t("reviewText3"),
    img: selectedImages[2],
  },
  {
    id: 8,
    name: t("reviewTurnKey"),
    stars: 5,
    text: t("reviewText4"),
    img: selectedImages[3],
  },
];

  const updateIsMobile = () => {
    setIsMobile(window.innerWidth < 900);
  };

  useEffect(() => {
    window.addEventListener("resize", updateIsMobile);
    return () => window.removeEventListener("resize", updateIsMobile);
  }, []);

  const handlePrev = () => {
    if (isAnimating) return;
    setIsAnimating(true);
    setCurrentIndex((prevIndex) =>
      prevIndex === 0 ? reviews.length - 1 : prevIndex - 1
    );
  };

  const handleNext = () => {
    if (isAnimating) return;
    setIsAnimating(true);
    setCurrentIndex((prevIndex) =>
      prevIndex === reviews.length - 1 ? 0 : prevIndex + 1
    );
  };

  useEffect(() => {
    const transitionEnd = setTimeout(() => {
      setIsAnimating(false);
    }, 500);

    return () => clearTimeout(transitionEnd);
  }, [currentIndex]);

  const translateX = isMobile
    ? -currentIndex * 85
    : -(currentIndex - 1) * (100 / 3);

  return (
    <div className={styles.reviewContainer} initial="hidden" animate="visible">
      <div className={styles.carousel}>
        <div
          className={styles.cardsContainer}
          ref={cardsRef}
          style={{
            transform: `translateX(${translateX}%)`,
            transition: isAnimating ? "transform 0.5s ease-in-out" : "none",
          }}
        >
          {reviews.map((review, index) => (
            <div
              key={index}
              className={`${styles.card} ${
                index === currentIndex ? styles.activeCard : ""
              }`}
            >
              <p className={styles.text}>{review.text}</p>
              <div className={styles.cardContent}>
                <div className={styles.clientName}>
                  <img src={review.img} alt="" />
                  <div>
                    <h3 className={styles.clientName}>{review.name}</h3>
                    <div className={styles.stars}>
                      {Array(review.stars)
                        .fill(0)
                        .map((_, i) => (
                          <FaStar key={i} />
                        ))}
                    </div>
                  </div>
                </div>
                <img src={rightTicks} alt="rightTicks" />
              </div>
            </div>
          ))}
        </div>
      </div>
      <div className={styles.controls}>
        <button className={styles.controlButton} onClick={handlePrev}>
          <FaArrowLeft />
        </button>
        <button className={styles.controlButton} onClick={handleNext}>
          <FaArrowRight />
        </button>
      </div>
    </div>
  );
};

export default Carousel;
