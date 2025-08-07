import React from 'react';
// import styles from './MessageGraph.module.css';

const MessageGraph = ({ message }) => {
    return (
        <div
            dangerouslySetInnerHTML={{
                __html: message.text,
            }}
        />
    )
}

export default MessageGraph;    