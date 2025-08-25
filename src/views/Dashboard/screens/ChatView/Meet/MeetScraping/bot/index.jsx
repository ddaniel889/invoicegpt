import React from 'react';

const MeetScraping = ({
    message,
    messageContainerRef
}) => {
    return (<div>
        {message.text} <br />
        {message.timestamp}
    </div>);
};

export default MeetScraping;