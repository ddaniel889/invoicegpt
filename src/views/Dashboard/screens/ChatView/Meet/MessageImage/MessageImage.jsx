import React from 'react';
import styles from './MessageImage.module.css';

const MessageImage = ({ message }) => {
    return (
        <div className={styles.isImage}>
            <img src={safeText(message.text)} alt="image" />
        </div>
    )
}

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