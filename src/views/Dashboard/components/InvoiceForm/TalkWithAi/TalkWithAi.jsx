import React, { useEffect, useRef, useState } from "react";
import ChatView, { ChatBody } from "../../../screens/ChatView/ChatView";
import CorporativeModalText from "../../CorporativeModalText/CorporativeModalText";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate, useParams } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { fetchByChat, getAgentById, getChatAgents } from "../../../../../actions/chat";
import { apiUrl } from "../../../../../apiBackend.js";
import { getAgents } from "../../../../../actions/agents.js";
import { v4 as uuidv4 } from "uuid";


const TalkWithAi = ({ stateDoc }) => {
  const [t] = useTranslation("ChatView");


  return (
    <div>
      <ChatView typeChat={'docConfiguration'} />
    </div>
  );
};

export default TalkWithAi;
