import React from 'react';
import styles from './MessageAction.module.css';

const MessageAction = ({ message }) => {
    return (
        <div className={`${styles.isAction} ${message?.text?.length >= 4 ? styles.big : ""}`} >
            {message?.text?.map((item, index) => (
                <div
                    key={index}
                    onMouseEnter={() => {
                        const isMuted =
                            localStorage.getItem(
                                "mutedSound"
                            ) === "true";

                        if (!isMuted) {
                            window.speechSynthesis.cancel();

                            const utterance =
                                new SpeechSynthesisUtterance(
                                    item.text
                                );
                            utterance.lang = "es-ES";
                            window.speechSynthesis.speak(
                                utterance
                            );
                        }
                    }}
                    onMouseLeave={() => {

                        window.speechSynthesis.cancel();
                    }}
                >
                    <div>{item.icon}</div>
                    <span>{item.title}</span>
                    <p>{item.text}</p>
                </div>
            ))}
        </div>
    )
}

export default MessageAction;