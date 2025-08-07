import React from 'react';

const MessageGraph = () => {
    return (
        <div
            dangerouslySetInnerHTML={{
                __html: message.text,
            }}
        />
    )
}

export default MessageGraph;    