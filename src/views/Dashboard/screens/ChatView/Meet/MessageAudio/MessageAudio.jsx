import React from 'react';
import styles from './MessageAudio.module.css';

const MessageAudio = ({ message }) => {
    return (
        <div className={styles.isAudio}>
            <audio
                src={safeText(message.text)}
                controls
                controlsList="nodownload"
                autoPlay
            />
        </div>
    )
}

export default MessageAudio;