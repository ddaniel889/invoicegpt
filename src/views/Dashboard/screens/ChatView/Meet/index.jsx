import React from 'react';

import ApiPage from './ApiPage/ApiPage';
import ScrapingContainer from './ScrapingContainer/ScrapingContainer';
import FileExplorer from './FileExplorer/FileExplorer';
import HighlightedText from './HighlightedText/HighlightedText';
import ViewerContainer from './ViewerContainer/ViewerContainer';

import MessageBluetooth from './MessageBluetooth/MessageBluetooth';
import MessageWatch from './MessageWatch/MessageWatch';
import MessageLocation from './MessageLocation/MessageLocation';
import MessageGraph from './MessageGraph/MessageGraph';
import MessageDoc from './MessageDoc/MessageDoc';
import MessageAutomate from './MessageAutomate/MessageAutomate';
import MessageAutomate1 from './MessageAutomate1/MessageAutomate1';
import MessageAction from './MessageAction/MessageAction';
import MessageTable from './MessageTable/MessageTable';
import MessageImage from './MessageImage/MessageImage';
import MessageAudio from './MessageAudio/MessageAudio';

const Meet = ({ type, message, messageContainerRef }) => {
  return (
    <>
      {type === 'api' && <ApiPage
        web={message.text}
        timestamp={message.timestamp}
        messageContainerRef={''}
      />}
      {type === 'scraping' && <ScrapingContainer
        message={message}
        messageContainerRef={''}
      />}
      {type === 'app' && <FileExplorer
        appData={message.text}
        onFileUpdate={() => { }}
        appId={''}
        onFolderSelect={() => { }}
        onAppSelect={() => { }}
        messageTimestamp={message.timestamp}
      />}
      {type === 'online' && <HighlightedText
        text={message.text}
        annotations={message.annotations}
      />}
      {type === 'viewer' && <ViewerContainer
        message={message}
      />}

      {type === 'action' && <MessageAction
        message={message}
      />}
      {type === 'automate' && <MessageAutomate
        message={message}
      />}
      {type === 'automate1' && <MessageAutomate1
        message={message}
      />}
      {type === 'doc' && <MessageDoc
        message={message}
      />}
      {type === 'bluetooth' && <MessageBluetooth
        message={message}
      />}
      {type === 'watch' && <MessageWatch
        message={message}
      />}
      {type === 'location' && <MessageLocation
        message={message}
      />}
      {type === 'graph' && <MessageGraph
        message={message}
      />}
      {type === 'table' && <MessageTable
        message={message}
      />}
      {type === 'image' && <MessageImage
        message={message}
      />}
      {type === 'audio' && <MessageAudio
        message={message}
      />}
    </>
  )
};

export default Meet;