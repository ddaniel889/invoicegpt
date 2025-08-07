import React from 'react';

const MessageImage = () => {
    return (
        <div className={styles.isImage}>
            <img src={safeText(message.text)} alt="image" />
        </div>
    )
}

export default MessageImage;