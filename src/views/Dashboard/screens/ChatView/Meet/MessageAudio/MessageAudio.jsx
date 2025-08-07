import React from 'react';

const MessageAudio = () => {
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