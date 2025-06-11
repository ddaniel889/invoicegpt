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
import FacturaCustomizer from '../../../../factura-customizer/FacturaCustomizer'

const Landing = () => {
  const params = useParams();
  const [idVariant, setIdVariant] = useState();
  const { t } = useTranslation('Landing');

  useEffect(() => {
    console.log('test', params.id);
    if (params.id) {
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

      {/* QR Code Test Section */}
      <section className={styles.qrTestSection}>
        <h2>Test Our QR Code Generator</h2>
        <p>Try our powerful QR code customization features</p>
        <div>
          <FacturaCustomizer/>
        </div>
      </section>

      <Packs />
      <CookiePopup />
      <FooterLanding />
    </div>
  );
};

export default Landing;
