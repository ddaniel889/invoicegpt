import { useEffect, useState } from "react";

import styles from "./Loading.module.css";

// import IconLogo from "../../assets/FacturaLogoGreen.svg";
import facturaGPT from "../../assets/facturaGPTBlackIcon.svg";

const Loading = () => {
    const [variant, setVariant] = useState('Factura')
    const [themeStyles, setThemeStyles] = useState('')

    useEffect(() => {
        const translation = localStorage.getItem("translationId");
        setVariant(translation ? translation : 'Factura')
    
        // setThemeStyles(document.documentElement?.getAttribute("data-theme"));
        // reinitI18n();
      }, []);

    return (
        <div className={styles.loading}>
            {/* <img src={IconLogo} alt="Logo" /> */}

            <div className={styles.loadingContainer}>
                <img
                    onClick={() => navigate("/home")}
                    src={facturaGPT}
                    alt="FacturaGPT"
                    className={styles.logo}
                />
                <div className={styles.hiddenMobile}>
                {variant == 'Factura' ? variant : variant?.slice(0, -3) || 'Factura'}
                <strong>Gpt</strong>
                </div>
            </div>
        </div>
    )
}

export default Loading;