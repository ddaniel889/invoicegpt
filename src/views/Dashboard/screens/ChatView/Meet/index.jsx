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

const Meet = ({ type }) => {
  return (
    <>
      {type === 'api' && <ApiPage />}
      {type === 'scraping' && <ScrapingContainer />}
      {type === 'app' && <FileExplorer />}
      {type === 'online' && <HighlightedText />}
      {type === 'viewer' && <ViewerContainer />}

      {type === 'action' && <MessageAction />}
      {type === 'automate' && <MessageAutomate />}
      {type === 'automate1' && <MessageAutomate1 />}
      {type === 'doc' && <MessageDoc />}
      {type === 'bluetooth' && <MessageBluetooth />}
      {type === 'watch' && <MessageWatch />}
      {type === 'location' && <MessageLocation />}
      {type === 'graph' && <MessageGraph />}
      {type === 'table' && <MessageTable />}
      {type === 'image' && <MessageImage />}    
      {type === 'audio' && <MessageAudio />}
    </>
  )
};

export default Meet;