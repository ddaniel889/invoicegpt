import React, { useEffect, useRef, useState } from 'react'
import { useTranslation } from 'react-i18next';
import ChatView, { ChatBody } from '../../../../../screens/ChatView/ChatView';
// import { useNavigate, useParams } from 'react-router-dom';
// import { getAgents } from '../../../../../../../actions/agents';
// import { useDispatch, useSelector } from 'react-redux';
// import { fetchByChat, getChatAgents } from '../../../../../../../actions/chat';
// import CorporativeModalText from '../../../../CorporativeModalText/CorporativeModalText';
// import { v4 as uuidv4 } from "uuid";
// import { apiUrl } from '../../../../../../../apiBackend';

const ChatAutomate = ({ stateDoc, type, configuration }) => {
  const [t] = useTranslation("ChatView");

  return (
    <ChatView typeChat={'automate'} />
  )
}

export default ChatAutomate