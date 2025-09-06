import React, { useEffect, useState } from 'react';
import styles from './Landing.module.css';
import Navbar from '../../components/Navbar/Navbar';
import NavHeader from '../../components/NavHeader/NavHeader';
import CookiePopup from '../../components/CookiePopup/CookiePopup';
import Packs from '../Packs/Packs';
import FooterLanding from '../../components/FooterLanding/FooterLanding';
import { useParams } from 'react-router-dom';
import { reinitI18n } from '../../../../i18';
import { useTranslation } from 'react-i18next';
import { ReactComponent as LegalGptIcon } from "../../assets/LegalGPT.svg";
import { ReactComponent as IndustriaGptIcon } from "../../assets/IndustriaGPT.svg";
import { ReactComponent as AutoGptIcon } from "../../assets/AutoGPT.svg";
import { ReactComponent as EduGptIcon } from "../../assets/EduGPT.svg";
import { ReactComponent as ObraGptIcon } from "../../assets/ObraGPT.svg";
import { ReactComponent as AgroGptIcon } from "../../assets/AgroGPT.svg";
import { ReactComponent as TiendaGptIcon } from "../../assets/TiendaGPT.svg";
import { ReactComponent as SaludGptIcon } from "../../assets/SaludGPT.svg";
import { ReactComponent as DeporteGptIcon } from "../../assets/DeporteGPT.svg";
import { ReactComponent as TalentoGptIcon } from "../../assets/TalentoGPT.svg";
import { ReactComponent as ImmoGptIcon } from "../../assets/immogptIcon.svg";
import { ReactComponent as LogisticaGptIcon } from "../../assets/LogisticaGPT.svg";
import { ReactComponent as StartupGptIcon } from "../../assets/innovagpticon.svg";
import { ReactComponent as HorecaGptIcon } from "../../assets/HorecaGPT.svg";
import { ReactComponent as EventosGptIcon } from "../../assets/EventosGPT.svg";
import { ReactComponent as TurismoGptIcon } from "../../assets/TurismoGPT.svg";
import { ReactComponent as ReciboGptIcon } from "../../assets/ReciboGPT.svg";
import { ReactComponent as HogarGptIcon } from "../../assets/HogarGPT.svg";
import { ReactComponent as FinanzasGptIcon } from "../../assets/FinanzasGPT.svg";
import { ReactComponent as ConfigurationIcon } from "../../assets/ConfigurationSolutionsIcon.svg";

const Landing = () => {
  const params = useParams();
  const [idVariant, setIdVariant] = useState('Factura');
  const [logo, setIconLogo] = useState();
  const { t } = useTranslation('Landing');
  const customColors= {
    obragpt: "#FFC107",
    autogpt: "#757575",
    tiendagpt: "#F7941D",
    horecagpt: "#D62828",
    saludgpt: "#FF7DBD",
    turismogpt: "#00B8A9",
    deportegpt: "#54CD00",
    recibogpt: "#008C0C",
    agrogpt: "#16A34A",
    eventosgpt: "#7F3FBF",
    edugpt: "#7C3AED",
    hogargpt: "#0891B2",
    logisticagpt: "#00AEEF",
    immogpt: "#0056AD",
    legalgpt: "#1E3A5F",
    talentogpt: "#004865",
    finanzasgpt: "#1D5C2E",
    industriagpt: "#4B4B4B",
    innovagpt: "#4B4B4B",
  }

  const customVariants = [
    "autogpt",
    "industriagpt",
    "finanzasgpt",
    "talentogpt",
    "legalgpt",
    "immogpt",
    "logisticagpt",
    "obragpt",
    "tiendagpt",
    "horecagpt",
    "turismogpt",
    "deportegpt",
    "recibogpt",
    "agrogpt",
    "eventosgpt",
    "edugpt",
    "hogargpt",
    "saludgpt",
    "innovagpt",
  ]  

    const solutionsIcons = {
      "obragpt": <ObraGptIcon />,
      "tiendagpt": <TiendaGptIcon />,
      "horecagpt": <HorecaGptIcon />,
      "saludgpt": <SaludGptIcon />,
      "turismogpt": <TurismoGptIcon />,
      "deportegpt": <DeporteGptIcon />,
      "recibogpt": <ReciboGptIcon />,
      "agrogpt": <AgroGptIcon />,
      "eventosgpt": <EventosGptIcon />,
      "edugpt": <EduGptIcon />,
      "hogargpt": <HogarGptIcon />,
      "logisticagpt": <LogisticaGptIcon />,
      "immogpt": <ImmoGptIcon />,
      "legalgpt": <LegalGptIcon />,
      "talentogpt": <TalentoGptIcon />,
      "finanzasgpt": <FinanzasGptIcon />,
      "autogpt": <AutoGptIcon />,
      "industriagpt": <IndustriaGptIcon />,
      "innovagpt": <StartupGptIcon />,
      "Configuración": <ConfigurationIcon /> 
    }

  useEffect(() => {
    const capitalizedId = params.id
    ? params.id.charAt(0) + params.id.slice(1).toLowerCase()
    : null;

  if (params.id && params.id !== 'null' && params.id !== null) {
    if (capitalizedId && customVariants.includes(capitalizedId)) {
      localStorage.setItem('translationId', capitalizedId);
      localStorage.setItem('primaryColor', customColors[capitalizedId]);
      setIconLogo(solutionsIcons[capitalizedId]);
      setIdVariant(capitalizedId);
    } else {
      localStorage.setItem('translationId', 'Factura');
      localStorage.removeItem('primaryColor');
      setIdVariant('Factura');
    }
  }
    console.log('capitalizedId', capitalizedId)
    if(capitalizedId){
      setIconLogo(solutionsIcons[capitalizedId])
    }

    if (params.referralCode) {
      localStorage.setItem('referralCode', params.referralCode);
    }

    const translationId = localStorage.getItem("translationId");
    document.title = `${translationId?.replace(translationId?.slice(translationId?.length - 3, translationId?.length),'GPT')?.toUpperCase() || t("facturaGPT")}`;
    reinitI18n();
    if (params.id =='configuration') {
      resetPrimaryColor()
    }
  }, [params.id, params.referralCode]); 
    
  const [primaryColor, setPrimaryColor] = useState(() => {
      return localStorage.getItem("primaryColor");
    });
    
    useEffect(() => {
      const primaryColorLocal = localStorage.getItem("primaryColor");
     
        if(primaryColorLocal){
          setPrimaryColor(primaryColorLocal);
        }
      
    }, [ localStorage.getItem("primaryColor")]);

     const resetPrimaryColor = () => {
      setPrimaryColor(undefined);
      localStorage.removeItem("primaryColor");
    };
  return (
    <div className={styles.landingContainer}>
      <Navbar />
      <NavHeader primaryColor={primaryColor} logo={logo}/>

      <Packs primaryColor={primaryColor}/>
      <CookiePopup />
      <FooterLanding />
    </div>
  );
};

export default Landing;
