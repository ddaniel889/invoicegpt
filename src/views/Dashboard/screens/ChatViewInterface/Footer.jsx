import React from 'react';
import styles from './Footer.module.css';

const Footer = () => {
    const [view, setView] = useState({
        progress: true,
        debug: false,
        connection: false,
        performance: false,
    })


    const handleView = (view) => {
        setView({
            progress: false,
            debug: false,
            connection: false,
            performance: false,
            [view]: true
        })
    }


    return (
        <div className={styles.footer}>
            <span>
                Footer creado por FacturaGPT
                con la colaboración de @ChatGPT
            </span>
            <p>
                Privacidad y derechos de autor
            </p>
            <div>
                <button onClick={() => handleView('progress')}>
                    Progress
                </button>
                <button onClick={() => handleView('debug')}>
                    Debug
                </button>
                <button onClick={() => handleView('connection')}></button>
            </div>

            {view.progress && (
            <ProgressUI />
            )}
            {view.debug && (
                <DebugUI />
            )}
            {view.connection && (
                <ConnectionUI />
            )}
            {view.performance && (
                <PerformanceUI />
            )}
        </div>
    )
}

export default Footer;




const ProgressUI = () => {
    return (
        <div className={styles.progressUI}>
            <p>
                Indica el progreso del chat
            </p>
            <label>
                progreso:
            </label>
            <ul className={styles.progressList}>
                <li>
                    1
                </li>
                <li>
                    2
                </li>
                <li>
                    3
                </li>
                <li>
                    4
                </li>
                <li>
                    5
                </li>
            </ul>
            <div className={styles.progressVotes}>
                <span>
                    3/5
                </span>
                <div>
                    sobre
                    <b>
                        6
                    </b>
                    votos
                </div>
            </div>
        </div>
    )
}

const DebugUI = () => {
    return (
        <div className={styles.debugUI}>
            <p>
                Debuga todo el codigo para crear un contexto perfecto
                del chat que se mantienee
            </p>
            <ul>
                <li>
                    <label>
                        13 de novuembre
                    </label>
                    <div>
                        <p>
                            Este debugging es espeical como el del chat
                        </p>
                        <ul>
                            <li>
                                hace graff
                                lee archivos
                            </li>
                        </ul>
                        {['make graph', 'read files'].map(item => (
                            <small>
                                {item} - mentiene codigo
                            </small>
                        ))}
                    </div>
                </li>
            </ul>
        </div>
    )
}


const ConnectionUI = () => {
    return (
        <div className={styles.connectionUI}>
            <span>
                Indica la conexión del chat
            </span>
            <div className={styles.connectionList}>
                <b>
                    conectado:
                </b>
                <b>
                    desconectado:
                </b>
            </div>
            <div>
                error:
            </div>
        </div>
    )
}

const PerformanceUI = () => {
    return (
        <div className={styles.performanceUI}>
            <span>
                Indica el rendimiento del chat
            </span>
            <ul className={styles.performanceList}>
                <li>
                    <label>
                        ping:
                    </label>
                    <span>
                        100ms
                    </span>
                </li>
                <li>
                    <label>
                        paquete enviado:
                    </label>
                    <span>
                        100ms
                    </span>
                </li>
                <li>
                    <label>
                        paquete recibido:
                    </label>
                    <span>
                        123s
                    </span>
                </li>
                <li>
                    <label>
                        latencia del servidor:
                    </label>
                    <span>
                        123s
                    </span>
                </li>
            </ul>
        </div>
    )
}