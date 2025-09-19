import { useTranslation } from 'react-i18next';
import React, { useEffect, useRef, useState } from 'react'
import ChatView, { ChatBody } from '../../../../../screens/ChatView/ChatView';

const ChatAutomate = ({ stateDoc, type, configuration }) => {
  const [t] = useTranslation("ChatView");

  return (
    <ChatView typeChat={'automate'} />
  )
}

export default ChatAutomate