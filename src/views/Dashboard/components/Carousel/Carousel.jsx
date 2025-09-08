import React, { useState, useRef, useEffect } from "react";
import styles from "./Carousel.module.css";
import { FaStar } from "react-icons/fa";
import { FaArrowLeft, FaArrowRight } from "react-icons/fa";
import rightTicks from "../../assets/rightTicks.svg";
import icon1 from "../../assets/reviewIcon1.svg";
import icon2 from "../../assets/reviewIcon2.svg";
import icon3 from "../../assets/reviewIcon3.svg";
import icon4 from "../../assets/reviewIcon4.svg";
//factura icon
import logistcFacturaGpt from "../../assets/reviews5.svg";
import ReformaIconFacturagtp from "../../assets/reformaIcon.svg";
import MontlawIconFactura from "../../assets/MontlawIconFactura.svg";
import MarketiaIconFactura from "../../assets/MarketiaIconFactura.svg";
import YourPeopleFactura from "../../assets/YourPeopleFactura.svg";
//obra icon
import Ensigna from "../../assets/ensigna.svg";
import AltaPinta from "../../assets/altaPinta.svg";
import Rm from "../../assets/Rm.svg";
import AlmacenesTerrazo from "../../assets/AlmacenesTerrazo.svg";
//tienda icon
import RinconIcon from "../../assets/rinconIcon.svg";
import Tecnomaria from "../../assets/tecnomaria.svg";
import LuzEncanto from "../../assets/luzyencanto.svg";
import PixenAndPaper from "../../assets/pixelandpaper.svg";
//horeca icon
import LaMesaIcon from "../../assets/lamesa.svg";
import LaOrchillaIcon from "../../assets/laorchillaicon.svg";
import CafeCentral from "../../assets/cafeCentral.svg";
import Buenavista from "../../assets/buenavistaIcon.svg";
import ElRincon from "../../assets/elRincon.svg";
//salud icon
import SanJoseIcon from "../../assets/SanJoseIcon.svg";
import Belladonna from "../../assets/belladonna.svg";
import Ajax from "../../assets/AJAXmedic.svg";
import Vidaplus from "../../assets/vidaplus.svg";
import IntegralSalud from "../../assets/integralSalud.svg";
//Turismo icon
import ExploraTours from "../../assets/exploratours.svg";
import Rutas from "../../assets/rutas.svg";
import BrujulaViva from "../../assets/brujulaviva.svg";
import RumboAzul from "../../assets/rumboazul.svg";
import Travel from "../../assets/traveljoin.svg";
//Deporte icon
import ClubVictoria from "../../assets/clubvictoria.svg";
import EntrenaPlus from "../../assets/entrenaPlus.svg";
import Rendimax from "../../assets/rendimax.svg";
import Profit from "../../assets/profitSports.svg";
import Maria from "../../assets/mariaIcon.svg";
//recibo icon
import ComerciaLuz from "../../assets/ComerciaLuz.svg";
import Homedoctor from "../../assets/homedoctorIcon.svg";
import FerRepara from "../../assets/ferRepara.svg";
import CafeteriaEsquina from "../../assets/ferRepara.svg";
import DistriMartinez from "../../assets/distribuciones.svg";
//Agro icon
import AgroFert from "../../assets/AgroFert.svg";
import BodegaMarcoC from "../../assets/BodegasMarcoC.svg";
import CampoVerde from "../../assets/CampoVerde.svg";
import GranjaSol from "../../assets/GranjaSol.svg";
import FincaLaEsperanza from "../../assets/Laesperanza.svg";
//evento icon
import Evento1 from "../../assets/eventoicon1.svg";
import Evento2 from "../../assets/eventoicon2.svg";
import Evento3 from "../../assets/eventoicon3.svg";
import Evento4 from "../../assets/eventoicon4.svg";
import Evento5 from "../../assets/eventoicon5.svg";
//edu icon
import Edu1 from "../../assets/edu1.svg";
import Edu2 from "../../assets/edu2.svg";
import Edu3 from "../../assets/edu3.svg";
import Edu4 from "../../assets/edu4.svg";
import Edu5 from "../../assets/edu5.svg";
//hogar icon
import hogar1 from "../../assets/hogar1.svg";
import hogar2 from "../../assets/hogar2.svg";
import hogar3 from "../../assets/hogar3.svg";
import hogar4 from "../../assets/hogar4.svg";
import hogar5 from "../../assets/hogar5.svg";
//logistic icon
import logistica2 from "../../assets/logistica2.svg";
import logistica3 from "../../assets/logistica3.svg";
import logistica4 from "../../assets/logistica4.svg";
import logistica5 from "../../assets/logistica5.svg";

import immo1 from "../../assets/immo1.svg";
import immo2 from "../../assets/immo2.svg";
import immo3 from "../../assets/immo3.svg";
import immo4 from "../../assets/immo4.svg";
import immo5 from "../../assets/immo5.svg";

// Imports para legalgpt
import legal1 from "../../assets/legal1.svg";
import legal2 from "../../assets/legal2.svg";
import legal3 from "../../assets/legal3.svg";
import legal4 from "../../assets/legal4.svg";
import legal5 from "../../assets/legal5.svg";

// Imports para autogpt
import auto1 from "../../assets/auto1.svg";
import auto2 from "../../assets/auto2.svg";
import auto3 from "../../assets/auto3.svg";
import auto4 from "../../assets/auto4.svg";
import auto5 from "../../assets/auto5.svg";

// // Imports para clinicgpt
// import clinic1 from "../../assets/clinic1.svg";
// import clinic2 from "../../assets/clinic2.svg";
// import clinic3 from "../../assets/clinic3.svg";
// import clinic4 from "../../assets/clinic4.svg";
// import clinic5 from "../../assets/clinic5.svg";

// Imports para industriagpt
import industria1 from "../../assets/industria1.svg";
import industria2 from "../../assets/industria2.svg";
import industria3 from "../../assets/industria3.svg";
import industria4 from "../../assets/industria4.svg";
import industria5 from "../../assets/industria5.svg";

// Imports para finanzasgpt
import finanzas1 from "../../assets/finanzas1.svg";
import finanzas2 from "../../assets/finanzas2.svg";
import finanzas3 from "../../assets/finanzas3.svg";
import finanzas4 from "../../assets/finanzas4.svg";
import finanzas5 from "../../assets/finanzas5.svg";

// Imports para talentogpt
import talento1 from "../../assets/talento1.svg";
import talento2 from "../../assets/talento2.svg";
import talento3 from "../../assets/talento3.svg";
import talento4 from "../../assets/talento4.svg";
import talento5 from "../../assets/talento5.svg";


import { useTranslation } from "react-i18next";
const Carousel = ({primaryColor}) => {
  const [currentIndex, setCurrentIndex] = useState(1);
  const [isAnimating, setIsAnimating] = useState(false);
  const [isMobile, setIsMobile] = useState(window.innerWidth < 900);
  const cardsRef = useRef();
  const { t } = useTranslation("Landing");

  const specificId = localStorage.getItem("translationId");
 const imageVariants = {
  facturagpt: [logistcFacturaGpt, ReformaIconFacturagtp, MontlawIconFactura, MarketiaIconFactura, YourPeopleFactura],  
  obragpt: [Ensigna, ReformaIconFacturagtp, AltaPinta, Rm, AlmacenesTerrazo],     
  tiendagpt: [RinconIcon, Tecnomaria, LuzEncanto, MarketiaIconFactura, PixenAndPaper],   
  HorecaGPT: [LaMesaIcon, LaOrchillaIcon, CafeCentral, Buenavista, ElRincon],   
  saludgpt: [SanJoseIcon, Belladonna, Ajax, Vidaplus,IntegralSalud],    
  turismogpt: [ExploraTours, Rutas, BrujulaViva, RumboAzul, Travel],  
  deportegpt: [ClubVictoria, EntrenaPlus, Rendimax, Profit, Maria],  
  recibogpt: [ComerciaLuz, Homedoctor, FerRepara, CafeteriaEsquina, DistriMartinez],   
  agrogpt: [AgroFert, BodegaMarcoC, CampoVerde, GranjaSol, FincaLaEsperanza],     
  eventosgpt: [Evento1, Evento2, Evento3, Evento4, Evento5],  
  edugpt: [Edu1, Edu2, Edu3, Edu4,Edu5],      
  hogargpt: [hogar1, hogar2, hogar3, hogar4, hogar5],    
  logisticagpt: [logistcFacturaGpt, logistica2, logistica3, logistica4, logistica5],
  immogpt: [immo1, immo2, immo3, immo4,immo5],     
  legalgpt: [icon4, icon2, icon3, icon1],    

  legalgpt: [legal1, legal2, legal3, legal4,legal5],
  autogpt: [auto1, auto2, auto3, auto4,auto5],
  // clinicgpt: [clinic4, clinic1, clinic2, clinic3, clinic5],
  industriagpt: [industria1, industria2, industria3, industria4,industria5],
  finanzasgpt: [finanzas1, finanzas2, finanzas3, finanzas4,finanzas5],
  talentogpt: [talento1, talento2, talento3, talento4,talento5],
  innovagpt: [logistcFacturaGpt, ReformaIconFacturagtp, MontlawIconFactura, MarketiaIconFactura,YourPeopleFactura],  
};
const selectedImages = imageVariants[specificId] || imageVariants["facturagpt"]; 
 const reviews = [
  {
    id: 1,
    name: t("firsstCommentName"),
    stars: 5,
    text: t("logisticaHernandezReview"),
    img: selectedImages[0],
    work:t('logisticaHernandezWork')
  },
  {
    id: 2,
    name: t("secondCommentName"),
    stars: 5,
    text: t('ReformasObraNuevaJLMReview'),
    img: selectedImages[1],
    work:t('ReformasObraNuevaJLMWork')
  },
  {
    id: 3,
    name: t("thirdCommentName"),
    stars: 5,
    text: t("MontlawReview"),
    img: selectedImages[2],
    work:t('MontlawWork')
  },
  {
    id: 4,
    name: t("fourCommentName"),
    stars: 5,
    text: t("MarketiaReview"),
    img: selectedImages[3],
    work:t('MarketiaWork')
  },
  {
    id: 5,
    name: t("fiveCommentName"),
    stars: 5,
    text: t("youPeopleReview"),
    img: selectedImages[4],
    work:t('youPeopleWork')
  }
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
              <span className={styles.work}>{review?.work}</span>
            </div>
          ))}
        </div>
      </div>
      <div className={styles.controls}>
        <button className={styles.controlButton} onClick={handlePrev}>
          <FaArrowLeft />
        </button>
        <button className={styles.controlButton} style={{ '--hover-color': primaryColor || '#4DA387' }} onClick={handleNext}>
          <FaArrowRight />
        </button>
      </div>
    </div>
  );
};

export default Carousel;
