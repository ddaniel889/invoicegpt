import React, { useState } from 'react';
import styles from './MessageAudio.module.css';
import { safeText } from '../utils';

import { ReactComponent as IconWaves } from './assets/icon-waves.svg';


const MessageAudio = ({ message }) => {
    const [isOpen, setIsOpen] = useState(false);

    const handleTranscribe = () => {
        setIsOpen(!isOpen);
    }

    return (
        <div className={styles.isAudio}>
            <div className={styles.iconWaves}>
                <IconWaves />
            </div>
            <audio
                src={safeText(message.text?.audio)}
                controls
                controlsList="nodownload"
                autoPlay
            />
            <div className={styles.controls}>
                <p>
                    {message.text?.timestamp}
                </p>
                <button onClick={handleTranscribe}>
                    Transcribir
                </button>
            </div>
            <div 
            className={styles.text}
            style={{
                display: isOpen ? 'block' : 'none'
            }}
            >
                <p>
                    {message.text?.text}
                </p>
            </div>
        </div>
    )
}

export default MessageAudio;