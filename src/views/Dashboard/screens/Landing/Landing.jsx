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


const Landing = () => {
  const params = useParams();
  const [idVariant, setIdVariant] = useState('Factura');
  const { t } = useTranslation('Landing');

  useEffect(() => {
    console.log('test', params.id);
    if (params.id && params.id !== 'null' && params.id !== null) {
      localStorage.setItem('translationId', params.id);
      setIdVariant(params.id);
    }
    if (params.referralCode) {
      localStorage.setItem('referralCode', params.referralCode);
    }

    reinitI18n();
  }, [params.id, params.referralCode]); // Ejecutar solo cuando cambien estos valores

  return (
    <div className={styles.landingContainer}>
      <Navbar />
      <NavHeader />

      <Packs />
      <CookiePopup />
      <FooterLanding />
    </div>
  );
};

export default Landing;
