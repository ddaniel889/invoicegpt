import React from 'react';
import styles from './Footer.module.css';

const Footer = () => {
    return (
        <div className={styles.footer}>
            <span>
                Footer creado por FacturaGPT
                con la colaboración de @ChatGPT
            </span>
            <p>
                Privacidad y derechos de autor
            </p>

            <ProgressUI />
            <DebugUI />
            <ConnectionUI />
            <PerformanceUI />
        </div>
    )
}

export default Footer;




const ProgressUI = () => {
    return (
        <div>
            Indica el progreso del chat
            progreso:

            De la creacion
        </div>
    )
}

const DebugUI = () => {
    return (
        <div>
            Debuga todo el codigo para crear un contexto perfecto
            del chat que se mantienee
        </div>
    )
}


const ConnectionUI = () => {
    return (
        <div>
            Indica la conexión del chat
            conectado:
            desconectado:
            error:
        </div>
    )
}

const PerformanceUI = () => {
    return (
        <div>
            Indica el rendimiento del chat
            ping:
            paquete enviado:
            paquete recibido:
            latencia del servidor:
        </div>
    )
}