import { useState, useEffect } from 'react';
import styles from './MessageImage.module.css';
import { IoSaveOutline, IoSparkles } from 'react-icons/io5';
import { MdOutlineEdit, MdOutlineOpenInFull } from 'react-icons/md';


const MessageImage = ({ message }) => {
    const [date, setDate] = useState(new Date().toLocaleDateString('es-ES'));
    const [version, setVersion] = useState('1GB');
    const [url, setUrl] = useState(null);
    const [size, setSize] = useState('1080x1920');
    const [type, setType] = useState('png');
    const [fileName, setFileName] = useState('Imagen de auto');

    useEffect(() => {
        if (message?.text) {
            setUrl(safeText(message.text));
        }
    }, [message]);

    const handleSave = () => {
        // Lógica para guardar la imagen
        console.log('Guardando imagen...');
    };

    const handleImprove = () => {
        // Lógica para mejorar la imagen
        console.log('Mejorando imagen...');
    };

    const handleCopy = () => {
        // Lógica para copiar
        console.log('Copiando...');
    };

    const handleEdit = () => {
        // Lógica para editar
        console.log('Editando...');
    };

    const handleDelete = () => {
        // Lógica para eliminar
        console.log('Eliminando...');
    };

    const handleUpload = () => {
        // Lógica para subir
        console.log('Subiendo...');
    };

    return (
        <div className={styles.imageFrame}>
            {/* Barra superior */}
            <div className={styles.topBar}>
                <div className={styles.dateVersion}>
                    <span className={styles.date}>{date}</span>
                </div>
                <div className={styles.topBarRigth}>
                    <span className={styles.version}>{version}</span>
                    <button className={styles.openButton} onClick={handleSave}>
                        <MdOutlineOpenInFull className={styles.cloudIcon} fill="currentColor" />
                    </button>
                    <button className={styles.saveButton} onClick={handleSave}>
                        <IoSaveOutline className={styles.cloudIcon} fill="currentColor" />
                        Guardar
                    </button>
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
                            // Obtener dimensiones reales de la imagen
                            setSize(`${e.target.naturalWidth}x${e.target.naturalHeight}`);
                        }}
                    />
                )}

                {/* Botón Mejorar imagen superpuesto */}
                <button className={styles.improveButton} onClick={handleImprove}>
                    Mejorar imagen
                    <IoSparkles className={styles.plusIcon} fill="currentColor" />
                </button>
            </div>

            {/* Sección inferior */}
            <div className={styles.bottomSection}>
                <div className={styles.fileInfo}>
                    <div className={styles.fileInfoName}>
                        <span className={styles.fileName}>{fileName}.{type}</span>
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