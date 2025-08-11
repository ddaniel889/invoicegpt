import { useState, useEffect } from 'react';
import styles from './MessageImage.module.css';
import { IoSaveOutline, IoSparkles } from 'react-icons/io5';
import { MdOutlineEdit, MdOutlineOpenInFull } from 'react-icons/md';


const MessageImage = ({ message }) => {
    // const [date, setDate] = useState(new Date().toLocaleDateString('es-ES'));
    const [version, setVersion] = useState('');
    const [fileSize, setFileSize] = useState('');
    const [url, setUrl] = useState(null);
    const [size, setSize] = useState('');
    const [type, setType] = useState('png');
    const [fileName, setFileName] = useState('');

    useEffect(() => {
        if (message?.text) {
            setUrl(safeText(message.text));
        }
    }, [message]);

    const handleSave = () => {
        // Lógica para guardar la imagen
    };

    const handleImprove = () => {
        // Lógica para mejorar la imagen
    };

    return (
        <div className={styles.imageWrapper}>
            <div className={styles.imageFrame}>
                {/* Barra superior */}
                <div className={styles.topBar}>
                    <div className={styles.dateVersion}>
                        <span className={styles.date}>{getTimeAgo(message.timestamp)}</span>
                    </div>

                    <div className={styles.topBarRight}>
                        <span className={styles.version}>{version}</span>

                        <a target='_blank' href={url}>
                            <button className={styles.openButton}>
                                <MdOutlineOpenInFull className={styles.openIcon} />
                            </button>
                        </a>

                        <a target='_blank' download href={url}>
                            <button className={styles.saveButton} onClick={handleSave}>
                                <IoSaveOutline className={styles.saveIcon} />
                                Guardar
                            </button>
                        </a>
                    </div>

                </div>

                {/* Contenedor de imagen */}
                <div className={styles.imageContainer}>
                    {url && (
                        <img
                            src={url}
                            alt="Generated image"
                            className={styles.mainImage}
                            onLoad={(e) => {
                                setSize(`${e.target.naturalWidth}x${e.target.naturalHeight}`);
                            }}
                        />
                    )}


                    <button className={styles.improveButton} onClick={handleImprove}>
                        <span>Mejorar imagen</span>
                        <IoSparkles className={styles.sparklesIcon} />
                    </button>
                </div>

                {/* Sección inferior */}
                <div className={styles.bottomSection}>
                    <div className={styles.fileInfo}>
                        <div className={styles.fileInfoName}>
                            <span className={styles.fileName}>{fileName.length === 0 ? "Imagen generada" : fileName}.{type}</span>
                            <MdOutlineEdit />
                        </div>

                        <span className={styles.fileSize}>{size}</span>
                    </div>

                    <div className={styles.nameInput}>
                        <input
                            type="text"
                            placeholder="Añade un nombre.png"
                            value={fileName}
                            onChange={(e) => setFileName(e.target.value)}
                            className={styles.nameInputField}
                        />
                    </div>
                </div>
            </div>
        </div>

    );
};

export default MessageImage;

const safeText = (text) => {
    if (typeof text === 'string') {
        return text;
    }
    if (text === null || text === undefined) {
        return '';
    }
    if (typeof text === 'object') {
        return JSON.stringify(text);
    }
    return String(text);
};

const getTimeAgo = (dateString) => {

    const date = new Date(dateString);
    const seconds = Math.floor((new Date().getTime() - date.getTime()) / 1000);
    const intervals = [
        { label: "año", seconds: 31536000 },
        { label: "mes", seconds: 2592000 },
        { label: "día", seconds: 86400 },
        { label: "hora", seconds: 3600 },
        { label: "minuto", seconds: 60 },
        { label: "segundo", seconds: 1 },
    ];

    for (const i of intervals) {
        const count = Math.floor(seconds / i.seconds);
        if (count > 0) {
            return `Hace ${count} ${i.label}${count !== 1 ? "s" : ""}`;
        }
    }
    return "Justo ahora";
}