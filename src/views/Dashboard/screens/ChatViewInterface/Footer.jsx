import React, { useState } from 'react';
import styles from './Footer.module.css';

const Footer = () => {
    return (
        <footer className={styles.footer}>
            <div className={styles.container}>
                <div className={styles.top}>
                    <div className={styles.brand}>
                        <div className={styles.logo}>FacturaGPT</div>
                        <div className={styles.tagline}>Automatiza tu facturación con IA</div>
                    </div>
                    <ul className={styles.quickLinks}>
                        <li><a href="/admin/help/privacity">Privacidad</a></li>
                        <li><a href="/admin/help/terms">Términos</a></li>
                        <li><a href="/admin/help/support">Soporte</a></li>
                        <li><a href="/admin/help/company">Empresa</a></li>
                    </ul>
                </div>

                <div className={styles.meta}>
                    <span className={styles.madeWith}>Hecho con ❤️ y @FacturaGPT</span>
                    <span className={styles.copyright}>© {new Date().getFullYear()} FacturaGPT. Todos los derechos reservados.</span>
                </div>
            </div>
        </footer>
    )
}

export default Footer;



