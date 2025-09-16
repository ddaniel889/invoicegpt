import React from 'react';
import ApiPage from './ApiPage/ApiPage';
import FileExplorer from './FileExplorer/FileExplorer';
import HighlightedText from './HighlightedText/HighlightedText';
import MessageAction from './MessageAction/MessageAction';
import MessageAudio from './MessageAudio/MessageAudio';
import MessageWorkflow from './MessageWorkflow/MessageWorkflow';
import MessageAutomate1 from './MessageAutomate1/MessageAutomate1';
import MessageBluetooth from './MessageBluetooth/MessageBluetooth';
import MessageClock from './MessageClock/MessageClock';
import MessageComingSoon from './MessageComingSoon/MessageComingSoon';
import MessageDeliver from './MessageDeliver/MessageDeliver';
import MessageDoc from './MessageDoc/MessageDoc';
import MessageExitAgent from './MessageExitAgent/MessageExitAgent';
import MessageGraph from './MessageGraph/MessageGraph';
import MessageGym from './MessageGym/MessageGym';
import MessageHelper from './MessageHelper/MessageHelper';
import MessageImage from './MessageImage/MessageImage';
import MessageLocation from './MessageLocation/MessageLocation';
import MessageScript from './MessageScript/MessageScript';
import MessageTable from './MessageTable/MessageTable';
import MessageTimer from './MessageTimer/MessageTimer';
import MessageToken from './MessageToken/MessageToken';
import MessageWatch from './MessageWatch/MessageWatch';
import ViewerContainer from './ViewerContainer/ViewerContainer';
import MeetScraping from './MeetScraping/bot';

const Meet = ({ 
  type, 
  message, 
  setMessages, 
  messageContainerRef, 
  conf,
  insertMessage,
}) => {
  return (
    <>

      {type === 'helper' && <MessageHelper
        message={message}
        setMessages={setMessages}
        conf={conf}
      />}
      {type === 'coming-soon' && <MessageComingSoon
        message={message}
      />}
      {type === 'script' && <MessageScript
        message={message}
        messageContainerRef={messageContainerRef}
      />}
      {type === 'scraping' && <MeetScraping
        message={message}
        messageContainerRef={messageContainerRef}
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
        text={message.text?.text}
        annotations={message.text?.annotations}
      />}
      {type === 'viewer' && <ViewerContainer
        message={message}
      />}
      {type === 'action' && <MessageAction
        message={message}
      />}
      {type === 'workflow' && <MessageWorkflow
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
        insertMessage={insertMessage}
        conf={conf}
      />}
      {type === 'table' && <MessageTable
        message={message}
      />}
      {type === 'image' && <MessageImage
        message={message}
        insertMessage={insertMessage}
      />}
      {type === 'audio' && <MessageAudio
        message={message}
      />}
      {type === 'token' && <MessageToken
        message={message}
        setMessages={setMessages}
        insertMessage={insertMessage}
        conf={conf}
      />}
      {type === 'deliver' && <MessageDeliver
        message={message}
      />}
      {type === 'gym' && <MessageGym
        message={message}
      />}
      {type === 'timer' && <MessageTimer
        message={message}
      />}
     
      {type === 'clock' && <MessageClock
        message={message}
      />}
      {type === 'exit-agent' && <MessageExitAgent
        message={message}
      />}
    </>
  )
};

export default Meet;