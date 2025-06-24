import styles from "./ChatView.module.css";
import { useRef, useEffect, forwardRef, useImperativeHandle, useCallback } from "react";
import { format, isToday, isYesterday } from "date-fns";
import { enUS, es, fr, pt, de, it, ja, zhCN } from "date-fns/locale";
import { shallowEqual, useDispatch, useSelector } from "react-redux";
import ContactsPopup from "../../components/ContactsPopup/ContactsPopup";
import MiniProfileModal from "./MiniProfileModal/MiniProfileModal.jsx";
import apiBackend from "@src/apiBackend.js";
import { v4 as uuidv4 } from "uuid";
import emptyImage from "../../assets/ImageEmpty.svg";
import { ReactComponent as BlackClip } from "../../assets/paperClipBlack.svg";
import { ReactComponent as BlackMicrophone } from "../../assets/paperMicrophone.svg";
import { ReactComponent as AddPlus } from "../../assets/Plus Icon Black.svg";
import { ReactComponent as InternetIconChat } from "../../assets/InternetIconChat.svg";
import { useParams, useNavigate, useLocation } from "react-router-dom";
import { ReactComponent as Arrow } from "../../assets/BlackDiagonalArrow.svg";
import { ReactComponent as ArrowLeft } from "../../assets/ArrowLeftWhite.svg";
import { ReactComponent as GrayDiagonalArrow } from "../../assets/GrayDiagonalArrow.svg";
import { ReactComponent as ImageIcon } from "../../assets/imageIcon.svg";
import { ReactComponent as FileIcon } from "../../assets/fileIcon.svg";
import { ReactComponent as SoundOnIcon } from "../../assets/SoundOnIcon.svg";
import { ReactComponent as SoundOffIcon } from "../../assets/SoundOffIcon.svg";
import { ReactComponent as Pinned } from "../../assets/PinnedIcon.svg";
import { ReactComponent as NotPinned } from "../../assets/NotPinned.svg";
import { ReactComponent as ExploreCommunitiIcon } from "../../assets/exploreCommunitiIcon.svg";
import { ReactComponent as IconClose } from "../../assets/closeGray.svg";

import ExploreCommuniti from "./ExploreCommuniti/ExploreCommuniti.jsx"
import horizontalDots from "../../assets/S3/horizontalDots.svg";
import * as XLSX from "xlsx";
import ImageEmpty from "../../assets/ImageEmpty.svg";
import React, { useState } from "react";
import { ReactComponent as ArrowUp } from "../../assets/arrowUp.svg";
import { ReactComponent as PauseIcon } from "../../assets/PauseIcon.svg";
import { ReactComponent as IconFacturaGPT } from "../../assets/FacturaLogoIconGreen.svg";
import facturaGPTWhite from "../../assets/FacturaGPTW.svg";
import facturaGPTBlack from "../../assets/facturaGPTBlackIcon.svg";
import analizeBill from "../../assets/analizeBill.svg";
import askDocument from "../../assets/askDocument.svg";
import askClient from "../../assets/askClient.svg";
import askAssets from "../../assets/askAssets.svg";
import askHelp from "../../assets/askHelp.svg";
import agentNewIcon from "../../assets/agentNewIcon.svg";
import orangeAgentIcon from "../../assets/orangeAgentIcon.svg";
import SearchIconWithIcon from "../../components/SearchIconWithIcon/SearchIconWithIcon.jsx";
import l from "../../assets/lIcon.svg";
import ModalConnectionGoogle from "../../components/Automate/Components/GmailFormCreateAutomate/ModalAddConnectionGmail.jsx";
import {
  fetchByMenu,
  fetchByChat,
  deleteChat,
  validateTokenGPT,
} from "@src/actions/chat";

import { setShowAutomation, } from "@src/slices/userSlices";
import { clearCurrentChat } from "@src/slices/chatSlices";
import useFocusShortcut from "../../../../utils/useFocusShortcut.js";
import ChatTags from "./ChatTags/ChatTags.jsx";
import mermaid from "mermaid";
import { formatAgoDate } from "../../../../utils/agoDateUtil.js";
import AutomateDataComponent from "../../components/Automate/utils/automatesJson.js";

import { ReactComponent as IconVerify } from "./assets/icon-tag.svg";

import { ReactComponent as IconAgent } from "./assets/icon-agent.svg";
import { ReactComponent as IconAttach } from "./assets/icon-attach.svg";
import { ReactComponent as IconAutomate } from "./assets/icon-automate.svg";
import { ReactComponent as IconChat } from "./assets/icon-chat.svg";
import { ReactComponent as IconClock } from "./assets/icon-clock.svg";
import { ReactComponent as IconDelete } from "./assets/icon-delete.svg";
import { ReactComponent as IconEdit } from "./assets/icon-edit.svg";
import { ReactComponent as IconEmail } from "./assets/icon-email.svg";
import { ReactComponent as IconField } from "./assets/icon-field.svg";
import { ReactComponent as IconLocation } from "./assets/icon-location.svg";
import { ReactComponent as IconPhone } from "./assets/icon-phone.svg";
import { ReactComponent as IconPlus } from "./assets/icon-plus.svg";
import { ReactComponent as IconSearch } from "./assets/icon-search.svg";
import { ReactComponent as IconStar } from "./assets/icon-star.svg";
import { ReactComponent as IconTag } from "./assets/icon-tag.svg";
import { ReactComponent as IconView } from "./assets/icon-view.svg";
import { ReactComponent as IconWorld } from "./assets/icon-world.svg";
import { ReactComponent as IconLock } from "./assets/icon-lock.svg";
import { ReactComponent as IconShare } from "./assets/icon-share.svg";
import { ReactComponent as IconCopy } from "./assets/icon-copy.svg";
import { ReactComponent as IconPrint } from "./assets/icon-print.svg";
import { ReactComponent as IconSend } from "./assets/icon-send.svg";
import { ReactComponent as IconDownload } from "./assets/icon-download.svg";


import DynamicTable from "../../components/DynamicTable/DynamicTable.jsx";
// Inicializar mermaid
mermaid.initialize({
  startOnLoad: true,
  theme: "default",
  securityLevel: "loose",
});
import FloatingMenu from "../../components/FloatingMenu/FloatingMenu.jsx";
import NewAgentComponent from "../../components/NewAgentComponent/NewAgentComponent.jsx";
import { duplicateAgent, getAgents } from "../../../../actions/agents.js";
import { getAutomatesByIds, importData } from "../../../../actions/automate.js";


import {
  deleteAgent,
  getAgentById,
  getImagesAgents,
  getPublicAgents,
  restartLastMessage,
  searchInWebAction,
} from "../../../../actions/chat.js";

import { apiUrl } from "../../../../apiBackend.js";
import Button from "../../components/Button/Button.jsx";
import { useTranslation } from "react-i18next";
import NewBIll from "../../components/NewBIll/NewBIll.jsx";
import SelectAgentModal from "./SelectAgentModal/SelectAgentModal.jsx";
import BtnOPtionsMessage from "./BtnOptionsMessage/BtnOPtionsMessage.jsx";
import DeleteChatAgents from "../../components/DeleteChatAgents/DeleteChatAgents.jsx";
import {
  setFatherNewAgent,
  setSelectedAgentSlice,
} from "../../../../slices/agentSlices.js";
import { languageFlags } from "../../../../utils/flags.js";
import i18n from "../../../../i18.js";
import Scroller from "./ChatTags/Scroller.jsx";
import { setContact, setFatherIdNewContact, setFatherNewContact } from "../../../../slices/contactsSlices.js";
import { setAsset, setFatherNewAsset, setIdFatherNewAsset } from "../../../../slices/assetsSlices.js";
import AudioWaves from "../../components/AudioWaves/AudioWaves.jsx";


import DonutTimer from "./DonutTimer/DonutTimer.jsx";
// import { ReactComponent as IconOpenAI } from "../../assets/icon-openai.svg";
// import { ReactComponent as IconAutomate } from "../../assets/icon-automate.svg";
// import { ReactComponent as IconVerify } from "../../assets/icon-verify.svg";
// import { ReactComponent as IconStar } from "../../assets/icon-star.svg";
// import { ReactComponent as IconAttach } from "../../assets/icon-attach.svg";


const ChatMenu = ({
  chatId,
  agentId,
  leftWidth,
  setShowNewAgent,
  selectedAgent,
  setSelectedAgent,
  setIdSelectedAgent,
  setMessages,
  setChatAgentId,
  setShowDeleteChatsAgents,
  setSTypeDeleteChatsAgents,
  selectedChatAgentToDelete,
  setSelectedChatAgentToDelete,
  setChats,
  chats,
  handleSendMessage,
  setNewChat,
  user
}) => {
  const [t] = useTranslation("ChatView");
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const { chatList, searchTerm: searchTermState } = useSelector(
    (state) => state.chat
  );
  const [showExplore, setShowExplore] = useState(false)




  useEffect(() => {
    dispatch(fetchByMenu({ query: searchTermState }));
  }, [searchTermState, dispatch]);

  useEffect(() => {
    if (chatList.length > 0) {
      setChats(chatList);
    }
  }, [chatList]);
  const sortChat =
    chats.length === 0
      ? []
      : Object.values(
        chats.reduce((acc, chat) => {
          if (chat.typeChat === "agentConfiguration") return acc;

          const olderGroup = chat.older || 0;
          if (!acc[olderGroup]) acc[olderGroup] = [];
          acc[olderGroup].push(chat);
          return acc;
        }, {})
      );

  const searchInputRef = useRef(null);
  const [searchTerm, setSearchTerm] = useState("");
  useEffect(() => {
    dispatch(clearCurrentChat());
  }, []);

  const addMessage = () => {
    dispatch(clearCurrentChat());
    // navigate(`/admin/chat/${agentId}/${uuidv4()}`);
    navigate(`/admin/agent`, { state: { backgroundLocation: location } });
  };

  const handleDeleteMessage = async (chatId) => {
    console.log('eliminando: chatId',chatId)
    // setSelectedChatAgentToDelete(chatId?.chat);

    // setShowDeleteChatsAgents(true);
    // setSTypeDeleteChatsAgents("chats");
    // dispatch(deleteChat({ chatId }));
    await dispatch(deleteChat({ chatId:chatId.id }));
    setSelectedOption(false);
  };
  const [selectedChat, setSelectedChat] = useState(null);
  const [tempChatNames, setTempChatNames] = useState({});
  const inputRefs = useRef({});
  const handleChangeName = async (chatId) => {
    setSelectedOption(false);
    setSelectedChat(chatId);

    const selectedChat = chats.find((chat) => chat.id === chatId);
    if (selectedChat) {
      setTempChatNames((prev) => ({ ...prev, [chatId]: selectedChat.name }));
    }
  };
  useEffect(() => {
    if (selectedChat && inputRefs.current[selectedChat]) {
      inputRefs.current[selectedChat].focus();
    }
  }, [selectedChat]);

  // Llama a la función y pasa la referencia
  useFocusShortcut(searchInputRef, "/");

  const [windowWidth, setWindowWidth] = useState(window.innerWidth);

  // Actualizar el ancho de la ventana cuando se cambie el tamaño de la pantalla
  useEffect(() => {
    const handleResize = () => {
      setWindowWidth(window.innerWidth);
    };

    window.addEventListener("resize", handleResize);

    // Limpiar el evento cuando el componente se desmonta
    return () => {
      window.removeEventListener("resize", handleResize);
    };
  }, []);

  const isMobile = windowWidth <= 768;

  const [swiped, setSwiped] = useState(false);

  // useSwipe(setSwiped);

  const [selectedOption, setSelectedOption] = useState(false);

  useEffect(() => {
    // Manejador para cerrar el menú cuando se hace clic fuera
    const handleClickOutside = (event) => {
      if (selectedOption && !event.target.closest(`.${styles.menuOptions}`)) {
        setSelectedOption(null);
      }
    };

    // Agregar el event listener
    document.addEventListener("mousedown", handleClickOutside);

    // Limpiar el event listener
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [selectedOption]);

  const {
    agents,
    loading: loadingAgent,
    error,
    selectedAgentSlice,
  } = useSelector((state) => state.agents);

  const userToken = localStorage.getItem("user");
  const userJson = JSON.parse(userToken);
  const token = userJson.accessToken;
  const [privateAgentsFiltered, setPrivateAgentsFiltered] = useState([]);
  const [publicAgentsFiltered, setPublicAgentsFiltered] = useState([]);
  const [filteredAgents, setFilteredAgents] = useState([]);
  const location = useLocation()
  const [optionsSelectedAgent, setOptionsSelectedAgent] = useState(false);

  useEffect(() => {
    setSelectedAgent(selectedAgentSlice);
    dispatch(setSelectedAgentSlice(""));
  }, [selectedAgentSlice]);



  useEffect(() => {
    if (token) {
      dispatch(getAgents({ token }));
    }
  }, [dispatch, token]);





  // Agentes privados
  useEffect(() => {
    const filtered =
      searchTerm.trim() === ""
        ? agents.agents
        : agents.agents.filter((agent) =>
          agent.name.toLowerCase().includes(searchTerm.toLowerCase())
        );

    const agentIds = filtered?.map((agent) => agent._id);

    if (agentIds?.length > 0) {
      const fetchImages = async () => {
        try {
          const response = await dispatch(getImagesAgents({ agentIds }));
          const images = response.payload.images;

          const updatedAgents = filtered.map((agent) => {
            const image = images.find((img) => img._id === agent._id)?.image;
            return {
              ...agent,
              image,
            };
          });

          setPrivateAgentsFiltered(updatedAgents);
        } catch (error) {
          console.error("Error al obtener las imágenes de los agentes:", error);
        }
      };

      fetchImages();
    } else {
      setPrivateAgentsFiltered(filtered);
    }
  }, [searchTerm, agents, dispatch]);

  // Agentes públicos
  useEffect(() => {
    const searchPublicAgent = async () => {
      if (searchTerm) {

        const response = await dispatch(getPublicAgents({ searchTerm: searchTerm || 'test' }));

        if (response.payload.success && response.payload.agents.length > 0) {
          setPublicAgentsFiltered(response.payload.agents);
        } else {
          setPublicAgentsFiltered([]);
        }
      }
    };

    searchPublicAgent();
  }, [searchTerm]);

  // Combinar ambos
  useEffect(() => {
    setFilteredAgents([
      ...(privateAgentsFiltered || []),
      ...(publicAgentsFiltered || [])
    ]);
  }, [privateAgentsFiltered, publicAgentsFiltered]);

  const handleTogglePinned = async (agentId, currentPinned = false) => {
    if (!token) {
      console.error("Token no disponible, evitando la petición");
      return;
    }

    try {

      const res = await apiBackend.put(
        `/chat/pin-agents/${agentId}`,
        { pinned: !currentPinned }, // 🔹 Axios usa `data` en vez de `body`
        {
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
        }
      );
      dispatch(getAgents({ token }));
    } catch (error) {
      console.error("Error en la petición PUT:", error.response?.data || error);
    }
  };
  const handleTogglePinnedChat = async (chatId, currentPinned = false) => {
    if (!token) {
      console.error("Token no disponible, evitando la petición");
      return;
    }

    try {

      const res = await apiBackend.put(
        `/chat/${chatId}/pin`,
        { pinned: !currentPinned }, // 🔹 Axios usa `data` en vez de `body`
        {
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
        }
      );
      dispatch(fetchByMenu({ query: searchTermState }));
      setSelectedOption(null);
    } catch (error) {
      console.error("Error en la petición PUT:", error.response?.data || error);
    }
  };
  const handleChageNameChat = async (chatId, name) => {
    if (!token) {
      console.error("Token no disponible, evitando la petición");
      return;
    }

    try {

      const res = await apiBackend.put(
        `/chat/${chatId}/update-name`,
        { name }, // 🔹 Axios usa `data` en vez de `body`
        {
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
        }
      );
      dispatch(fetchByMenu({ query: searchTermState }));
    } catch (error) {
      console.error("Error en la petición PUT:", error.response?.data || error);
    }
  };

  const hasMatchingChats = Object.values(sortChat)
    .flat()
    .filter((chat) => chat?.agent === selectedAgent?._id)
    .some((chat) =>
      (chat.name || "").toLowerCase().includes(searchTerm.toLowerCase())
    );

  const [image, setImage] = useState(null);
  useEffect(() => {
    const fetchAgentImage = async () => {
      if (!agentId) return;
      try {
        const responseImage = await dispatch(
          getImagesAgents({ agentIds: agentId })
        );
        const agentImage = responseImage.payload?.images?.[0]?.image;
        if (agentImage) {
          setImage(agentImage); // ✅ actualiza estado local
        } else {
          setImage(null);
        }
      } catch (error) {
        console.error("Error fetching agent image:", error);
        setImage(null);
      }
    };
    fetchAgentImage();
  }, [agentId, dispatch]);

  const agent = selectedAgent || selectedOption?.agent;
  return (
    <div
      className={styles.chatMenu}
      style={{
        maxWidth: `${leftWidth}px`,
        width: isMobile && "0px",
        minWidth: isMobile && "0px",
      }}
    >
      <div
        className={`${styles.asideBar} ${isMobile ? styles.mobileMenu : ""} ${swiped ? "" : styles.offAsideBar}`}
      >
        <SearchIconWithIcon
          ref={searchInputRef}
          searchTerm={searchTerm}
          setSearchTerm={setSearchTerm}
          iconRight={agentNewIcon}
          classNameIconRight={styles.searchContainerL}
          onClickIconRight={() => addMessage()}
          selectedAgent={selectedAgent}
          handleSendMessage={handleSendMessage}
          setNewChat={setNewChat}
        >
          <div
            style={{ marginLeft: "5px" }}
            className={styles.searchIconsWrappers}
          >
            <img src={l} alt="kIcon" />
          </div>
        </SearchIconWithIcon>

        <div className={styles.chatsContainer}>
          {selectedAgent && (
            <>
              <div className={styles.goToAgents}>
                <Button
                  action={() => {
                    navigate("/admin/chat");
                    setSelectedAgent(null);
                    setMessages([]);
                    localStorage.removeItem("selectedAgentId");
                    localStorage.removeItem("selectedChatId");
                    dispatch(clearCurrentChat());
                  }}
                  headerStyle={{ padding: "4px 5px" }}
                >
                  <ArrowLeft />
                </Button>
                <div className={styles.selectedAgentContainer}>
                  <img src={image || ImageEmpty} alt="" />
                  {selectedAgent.name}
                  <div className={styles.pinnedIcon}>
                    {selectedAgent.pinned ? <Pinned className={styles.pinnedIconSvg} /> : <NotPinned />}
                  </div>
                  <div className={styles.chatMenuSettings}>
                    <button
                      className={styles.moreButton}
                      onClick={(e) => {
                        e.stopPropagation();
                        setOptionsSelectedAgent(true);
                        setSelectedOption({
                          selectedAgent,
                          x: e.clientX,
                          y: e.clientY,
                        });
                      }}
                    >
                      <div className={styles.dotsWrapperHover}>
                        <img
                          src={horizontalDots}
                          alt="horizontalDots"
                          className={`${styles.verticalDots} }`}
                        />
                        <div className={styles.shadowContainer} ></div>
                      </div>
                      {/* <HorizontalDots className={styles.icon} /> */}
                    </button>
                  </div>
                </div>
              </div>
              {searchTerm !== "" && !hasMatchingChats ? (
                <div className={styles.noFilesContainer}>
                  <h3>{t("noChatsMatchThisSearch")}</h3>
                </div>
              ) : Object.keys(sortChat).length === 0 || !hasMatchingChats ? (
                <div className={styles.noChats}>
                  <p>{t("currentlyHaveNoChats")}</p>
                  <p>{t("sendMessageStartChat")}</p>
                </div>
              ) : (
                Object.entries(sortChat).map(([group, chatArray]) => {
                  let groupTitle = t("ancient");

                  // Definir el título de los grupos por fecha
                  if (group == 0) groupTitle = t("today");
                  else if (group == 1) groupTitle = t("today");
                  else if (group > 1 && group < 7) groupTitle = t("thisWeek");
                  else if (group >= 7 && group < 14) groupTitle = t("lastWeek");
                  else if (group >= 14 && group < 30)
                    groupTitle = t("thisMonth");
                  else if (group >= 30 && group < 60)
                    groupTitle = t("lastMonth");
                  else if (group >= 60) groupTitle = t("severalMonthAgo");

                  const filteredChats = chatArray.filter(
                    (chat) =>
                      chat.agent === selectedAgent._id &&
                      (chat.name || "")
                        .toLowerCase()
                        .includes(searchTerm.toLowerCase())
                  );

                  if (filteredChats.length === 0) return null;

                  return (
                    <div key={group}>
                      {/* <h3>{groupTitle}</h3> */}
                      <div className={styles.groupTitle}    >
                        <strong>{groupTitle}</strong>
                      </div>
                      <ul>
                        {filteredChats

                          .sort((a, b) => b.pinned - a.pinned) // Ordenar por 'pinned'
                          // searchTerm.toLowerCase()
                          .map((chat) => (
                            <li
                              key={chat.id}
                              className={`${chatId === chat.id ? styles.active : ""}`}
                              onClick={() => {
                                localStorage.setItem("selectedChatId", chat.id);
                                navigate(
                                  `/admin/chat/${agentId || selectedAgent._id}/${chat.id}`
                                );
                              }}
                            >
                              {selectedChat != chat?.id ? (
                                <>
                                  <span>
                                    {tempChatNames[chat.id] ||
                                      chat.name ||
                                      t("newChat")}
                                  </span>
                                  <div className={styles.pinnedIcon}>
                                    {chat.pinned ? <Pinned className={styles.pinnedIconSvg} /> : <NotPinned />}
                                  </div>
                                </>
                              ) : (
                                <input
                                  ref={(el) => (inputRefs.current[chat.id] = el)}
                                  type="text"
                                  value={tempChatNames[chat.id] || ""}
                                  className={
                                    selectedChat == chat?.id &&
                                    styles.selectedChat
                                  }
                                  onBlur={(e) => {
                                    setSelectedChat(null);
                                    handleChageNameChat(
                                      chat.id,
                                      tempChatNames[chat.id]
                                    );
                                  }}
                                  onChange={(e) =>
                                    setTempChatNames((prev) => ({
                                      ...prev,
                                      [chat.id]: e.target.value,
                                    }))
                                  }
                                  onKeyDown={(e) => {
                                    if (e.key === "Enter") {
                                      setSelectedChat(null);
                                      handleChageNameChat(
                                        chat.id,
                                        tempChatNames[chat.id]
                                      );
                                    }
                                  }}
                                />
                              )}
                              <div className={styles.chatMenuSettings}>
                                <button
                                  className={styles.moreButton}
                                  onClick={(e) => {
                                    setOptionsSelectedAgent(false);
                                    setSelectedOption({
                                      chat,
                                      x: e.clientX,
                                      y: e.clientY,
                                    });
                                  }}
                                >
                                  {/* <div className={styles.dotsWrapperHover}> */}

                                  <div className={styles.dotsWrapperHoverHorizontal}>
                                    <img src={horizontalDots} alt="horizontalDots" />
                                    <div className={styles.shadowContainerHorizontal} ></div>
                                  </div>

                                  {/* <div className={styles.shadowContainer} ></div>
                        </div> */}
                                  {" "}
                                  {/* <HorizontalDots className={styles.icon} /> */}
                                </button>
                              </div>
                            </li>
                          ))}
                      </ul>
                    </div>
                  );
                })
              )}
            </>
          )}

          {!selectedAgent && (
            <div className={styles.agentsContainer}>
              {filteredAgents?.length > 0 ? (
                <ul>
                  {/* Primero: Agentes privados */}
                  {[...filteredAgents]
                    .filter((agent) => agent.type !== "public")
                    .sort((a, b) => b.pinned - a.pinned)
                    .map((agent) => (
                      <li
                        key={agent._id}
                        onClick={() => {
                          setSelectedAgent(agent);
                          setImage(agent.image);
                          localStorage.setItem("selectedAgentId", agent._id);
                          localStorage.removeItem("selectedChatId");
                          navigate(`/admin/chat/${agent._id}`);
                        }}
                      >
                        <div className={styles.agentInfo}>
                          <img src={agent?.image || ImageEmpty} alt="" />
                          <p className={styles.agentNameQuantityConversations}>
                            {agent?.name || t("newAgent")}
                            <span>
                              {t("have")}{" "}
                              {
                                sortChat[0]?.filter((chat) => chat.agent == agent?._id)
                                  .length || 0
                              }{" "}
                              {t("conversations")}
                            </span>
                          </p>
                        </div>
                        <div className={styles.pinnedIcon}>
                          {agent?.pinned ? <Pinned className={styles.pinnedIconSvg} /> : <NotPinned />}
                        </div>
                        <div className={styles.chatMenuSettings}>
                          <button
                            className={styles.moreButton}
                            onClick={(e) => {
                              e.stopPropagation();
                              setSelectedOption({
                                agent,
                                x: e.clientX,
                                y: e.clientY,
                              });
                            }}
                          >
                            <div className={styles.dotsWrapperHoverHorizontal}>
                              <img src={horizontalDots} alt="options" />
                              <div className={styles.shadowContainerHorizontal} ></div>
                            </div>
                          </button>
                        </div>
                      </li>
                    ))}

                  {/* Texto separador */}
                  {[...filteredAgents].some((agent) => agent.type === "public") && (
                    <li className={`${styles.publicAgentsLabel} ${styles.liSinHover}`}>
                      <strong>{t("publicAgents")}</strong>
                    </li>
                  )}

                  {/* Luego: Agentes públicos */}
                  {[...filteredAgents]
                    .filter((agent) => agent.type === "public")
                    .sort((a, b) => b.pinned - a.pinned)
                    .map((agent) => (
                      <li
                        key={agent._id}
                        onClick={() => {
                          setSelectedAgent(agent);
                          setImage(agent.image);
                          localStorage.setItem("selectedAgentId", agent._id);
                          localStorage.removeItem("selectedChatId");
                          navigate(`/admin/chat/${agent._id}`);
                        }}
                      >
                        <div className={styles.agentInfo}>
                          <img src={agent?.image || ImageEmpty} alt="" />
                          <p className={styles.agentNameQuantityConversations}>
                            {agent?.name || t("newAgent")}
                            <span>
                              {t("have")}{" "}
                              {
                                sortChat[0]?.filter((chat) => chat.agent === agent?._id)
                                  .length || 0
                              }{" "}
                              {t("conversations")}
                            </span>
                          </p>
                        </div>
                        <div className={styles.pinnedIcon}>
                          {agent?.pinned ? <Pinned className={styles.pinnedIconSvg} /> : <NotPinned />}
                        </div>
                        <div className={styles.chatMenuSettings}>
                          <button
                            className={styles.moreButton}
                            onClick={(e) => {
                              e.stopPropagation();
                              setSelectedOption({
                                agent,
                                x: e.clientX,
                                y: e.clientY,
                              });
                            }}
                          >
                            <div className={styles.dotsWrapperHoverHorizontal}>
                              <img src={horizontalDots} alt="options" />
                              <div className={styles.shadowContainerHorizontal} ></div>
                            </div>
                          </button>
                        </div>
                      </li>
                    ))}
                </ul>
              ) : (
                <div className={styles.noFilesContainer}>
                  <h3>{t("noAgentsfound")}</h3>
                </div>
              )}

            </div>
          )}
        </div>
        {selectedOption && (
          <ul
            className={styles.menuOptions}
            style={{
              top: selectedOption.y,
              left: selectedOption.x,
            }}
          >
            {!selectedAgent || optionsSelectedAgent ? (
              <>
                {user?.id?.split("_").pop() === agent?.createdBy && agent?.type !== "public" && (

                  <li
                    onClick={() => {
                      if (selectedAgent) {
                        setIdSelectedAgent(selectedAgent._id);
                        setChatAgentId(selectedAgent._id);
                        navigate(`/admin/agent/${selectedAgent._id}`);
                        dispatch(setFatherNewAgent("agent"));
                      } else {
                        setIdSelectedAgent(selectedOption.agent._id);
                        setChatAgentId(selectedOption.agent._id);
                        navigate(`/admin/agent/${selectedOption.agent._id}`);
                        dispatch(setFatherNewAgent("chat"));
                      }
                      // setShowNewAgent(true);
                      setSelectedOption(null);
                    }}
                  >
                    {t("editAgent")}
                  </li>
                )}
                <li
                  onClick={async () => {
                    if (selectedAgent) {
                      if (user?.id?.split("_").pop() !== agent?.createdBy) {
                        const res = await dispatch(duplicateAgent({ agent: agent }))
                        if (res) dispatch(getAgents({ token }));
                      } else {

                        handleTogglePinned(
                          selectedAgent._id,
                          selectedAgent.pinned
                        );
                        setSelectedAgent((prev) => ({
                          ...prev,
                          pinned: !prev.pinned,
                        }));
                      }
                    } else {
                      if (user?.id?.split("_").pop() !== agent?.createdBy) {
                        const res = await dispatch(duplicateAgent({ agent: agent }))
                        if (res) dispatch(getAgents({ token }));
                      } else {

                        handleTogglePinned(
                          selectedOption.agent._id,
                          selectedOption.agent?.pinned
                        );
                      }
                    }
                    // if (user?.id?.split("_").pop() !== selectedOption?.agent?.createdBy) {
                    //   const res = await dispatch(duplicateAgent({ agent: selectedOption?.agent }))
                    //   if (res) dispatch(getAgents({ token }));
                    // }
                    // setSelectedAgent(null);
                    setSelectedOption(null);
                  }}
                >
                  {/* {selectedAgent
                    ? selectedAgent.pinned
                      ? `${t("unpin")} `
                      : `${t("pin")} `
                    : selectedOption.agent?.pinned */}
                  {agent.pinned ? `${t("unpin")} `
                    : `${t("pin")} `}
                  {t("agent")}
                </li>
                {user?.id?.split("_").pop() === agent?.createdBy && agent?.type !== "public" && (
                  <li
                    onClick={async () => {
                      setSelectedChatAgentToDelete(
                        selectedAgent ? selectedAgent : selectedOption?.agent
                      );

                      setShowDeleteChatsAgents(true);
                      setSTypeDeleteChatsAgents("agents");
                      // if (selectedOption || selectedAgent) {
                      //   try {
                      //     await dispatch(
                      //       deleteAgent({
                      //         agentId:
                      //           selectedOption?.agent?._id || selectedAgent._id,
                      //       })
                      //     ).unwrap();
                      //   } catch (error) {
                      //     console.error("Error eliminando el agente:", error);
                      //     return; // Detener la ejecución si hay un error
                      //   }
                      // }
                      setSelectedAgent(null);
                      setSelectedOption(null);
                      dispatch(getAgents({})); // Ahora se ejecuta solo si la eliminación fue exitosa
                    }}
                  >
                    {t("deleteAgent")}
                  </li>
                )}
              </>
            ) : (
              <>
                <li onClick={() => handleDeleteMessage(selectedOption.chat)}>
                  {t("deleteChat")}
                </li>
                <li
                  onClick={() =>
                    handleTogglePinnedChat(
                      selectedOption.chat.id,
                      selectedOption.chat.pinned
                    )
                  }
                >
                  {selectedOption.chat.pinned ? t("unpin") : t("pin")}{" "}
                  {t("chat")}
                </li>
                <li onClick={() => handleChangeName(selectedOption.chat?.id)}>
                  {t("changeName")}
                </li>
                {/* <li onClick={() => handleFixChat(selectedOption.chat?.id)}>
                  Fijar chat
                </li> */}
              </>
            )}
          </ul>
        )}
        <div className={styles.communitiContainer}>
          <button onClick={(e) => {
            e.stopPropagation()
            setShowExplore(true)
          }} className={styles.communiti}>
            <ExploreCommunitiIcon /> {t("exploreCommunity")}
          </button>
        </div>
      </div>
      {showExplore && (
        <ExploreCommuniti setShowExplore={setShowExplore} />
      )}
    </div>
  );
};

export const ChatBody = ({
  handleSendMessage,
  showReply,
  setShowReply,
  isLoadBot,
  handleChat,
  messages,
  setMessages,
  inputValue,
  setInputValue,
  userData,
  showNewAgent,
  setShowNewAgent,
  isAgentPopup,
  setUserData,
  setIdSelectedAgent,
  setSelectedAgent,
  selectedAgent,
  chatId,
  setChatAgentId,
  isAgentModal,
  tokenInput,
  tokenOutput,
  timeToFinishResponse,
  proptText,
  autoClear,
  setAutoClear,
  filePayload,
  setFilePayload,
  newChat,
  setNewChat,
  setContainsArroba,
  containsArroba,
  handleSelectItem,
  windowWidth,
  currentChat,
  setSearchInWeb,
  searchInWeb,
  setTokenInput,
  setTokenOutput,
  setTimeToFinishResponse,
  showInfoMessage,
  setShowInfoMessage,
  agentId,
  user,
  finishedResponseBot,
  setIsPaused,
  setItemsSelected,
  itemsSelected
}) => {
  useEffect(() => {
    if (!inputValue && proptText) {
      setInputValue(proptText);
    }
  }, [proptText]);
  const [t] = useTranslation("ChatView");
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const location = useLocation()
  const [isFocused, setIsFocused] = useState(false);
  const messageContainerRef = useRef(null);
  const textareaRef = useRef(null);
  const [imageError, setImageError] = useState(false);
  const [scrollTop, setScrollTop] = useState(0);
  const [showMiniProfileModal, setShowMiniProfileModal] = useState()
  const recorderRef = useRef();
  // const [itemsSelected, setItemsSelected] = useState([])

  const {
    agents,
    loading: loadingAgent,
    error,
    selectedAgentSlice,
  } = useSelector((state) => state.agents);

  // const dynamicTableRef = useRef(null);
  const parseText = (text) => {
    const regex = /(@\w+)/g;
    const parts = text.split(regex);
    return parts.map((part, index) => {
      if (part.startsWith('@')) {
        return (
          <span onMouseEnter={() => { if (part != "@not" && !containsArroba) setShowMiniProfileModal(((index + 1) / 2) - 1) }}
            onMouseLeave={() => setShowMiniProfileModal(false)} key={index} className={styles.mentionWrapper}>

            <span
              key={index}
              className={styles.arrobaText}
              onClick={() => {
                if (part != "@not" && !containsArroba) {
                  if ("name" in itemsSelected[((index + 1) / 2) - 1]) {
                    dispatch(setAsset(itemsSelected[((index + 1) / 2) - 1]));
                    dispatch(setFatherNewAsset(chatId ? 'chatId' : agentId ? 'agentId' : 'chat'))
                    dispatch(setIdFatherNewAsset(chatId ? { agentId, chatId } : agentId))
                    navigate(`/admin/assets/${itemsSelected[((index + 1) / 2) - 1]._id}`, { state: { backgroundLocation: location } });
                  } else if ("contactName" in itemsSelected[((index + 1) / 2) - 1]) {
                    dispatch(setContact(itemsSelected[((index + 1) / 2) - 1]));
                    dispatch(setFatherNewContact(chatId ? 'chatId' : agentId ? 'agentId' : 'chat'));
                    dispatch(setFatherIdNewContact(chatId ? { agentId, chatId } : agentId))
                    navigate(`/admin/contacts/${itemsSelected[((index + 1) / 2) - 1]._id}`, { state: { backgroundLocation: location } });
                  }
                }
              }}
            >
              {part}
            </span>
            {showMiniProfileModal === ((index + 1) / 2) - 1 &&
              <MiniProfileModal item={itemsSelected[((index + 1) / 2) - 1]} showMiniProfileModal={showMiniProfileModal} index={((index + 1) / 2) - 1} name={itemsSelected[((index + 1) / 2) - 1]?.name ? itemsSelected[((index + 1) / 2) - 1].name : itemsSelected[((index + 1) / 2) - 1]?.contactName ? itemsSelected[((index + 1) / 2) - 1].contactName : ""}
                email={itemsSelected[((index + 1) / 2) - 1]?.companyEmail ? itemsSelected[((index + 1) / 2) - 1].companyEmail : itemsSelected[((index + 1) / 2) - 1]?.description ? itemsSelected[((index + 1) / 2) - 1].description : ""}
                imageUrl={itemsSelected[((index + 1) / 2) - 1]?.image ? itemsSelected[((index + 1) / 2) - 1].image : emptyImage} />}
          </span>
        );
      }
      return part;
    });
  };


  const handleClickFocus = () => {
    textareaRef.current?.focus();
  };

  useEffect(() => {
    const textarea = textareaRef.current;
    if (!textarea) return;

    const handleScroll = () => {
      setScrollTop(textarea.scrollTop);
    };

    textarea.addEventListener('scroll', handleScroll);
    return () => textarea.removeEventListener('scroll', handleScroll);
  }, []);



  const [selectedAutomate, setSelectedAutomate] = useState(null)
  const [automations, setAutomations] = useState([])

  useEffect(() => {
    const fn = async () => {
      const response = await dispatch(getAutomatesByIds({ ids: selectedAgent?.automations }))

      if (response.payload.success) {
        setAutomations(response.payload.automations)
      }
    }


    if (selectedAgent?._id && selectedAgent?.automations?.length > 0) {
      fn()
    }
  }, [selectedAgent?._id]);




  // Efecto para hacer scroll cuando cambian los mensajes
  const contactsRef = useRef(null);

  const handleBlur = (event) => {
    setTimeout(() => {
      if (
        contactsRef.current &&
        !contactsRef.current.contains(event.relatedTarget)
      ) {
        setIsFocused(false);
      }
    }, 100);
  };

  const actions = [
    {
      id: 0,
      img: orangeAgentIcon,
      text: t("createAnAgent"),
      action: () => {
        // const new_id = uuidv4();
        // setChatAgentId(new_id);
        setIdSelectedAgent(null);
        // setShowNewAgent && setShowNewAgent(true);
        navigate(`/admin/agent`, { state: { backgroundLocation: location } });
      },
    },
    {
      id: 1,
      img: analizeBill,
      text: t("analyzeYourBilling"),
    },
    {
      id: 2,
      img: analizeBill,
      text: t("createAnInvoice"),
    },
    {
      id: 3,
      img: askDocument,
      text: t("askAboutYourDocuments"),
      message: t("documentMessages"),
    },
    {
      id: 4,
      img: askAssets,
      text: t("askAbourYourAssets"),
      message: t("assetMessages"),
    },
    {
      id: 5,
      img: askClient,
      text: t("askAbourYourClients"),
      message: t("contactMessages"),
    },
    {
      id: 6,
      img: askHelp,
      text: t("askForHelp"),
    },
  ];

  const [isModalAutomate, setIsModalAutomate] = useState(false);
  const [isOpen, setIsOpen] = useState(false);

  const [showCreateFolder, setShowCreateFolder] = useState(false);
  const [showLocationModal, setShowLocationModal] = useState(false);

  const [showNewTagModal, setShowNewTagModal] = useState(false);
  const [showNewContact, setShowNewContact] = useState(false);
  const [showNewProduct, setShowNewProduct] = useState(false);
  const [showNewBill, setShowNewBill] = useState(false);
  const [showUploadFile, setShowUplaodFile] = useState(false);
  const buttonRefs = useRef({});



  const automateData = AutomateDataComponent()





  const openModalAutomate = () => {
    setIsModalAutomate(true);
    setIsOpen(false);
  };
  const closeModalAutomate = () => {
    setTypeContentAutomate("");
    setIsModalAutomate(false);
  };

  const fileInputRef = useRef(null);
  const [fileInfo, setFileInfo] = useState(null);

  const buildChatGptPayload = (info) => {
    return {
      name: info.name,
      type: info.type,
      extension: info.extension,
      content:
        info.content ||
        info.base64 ||
        info.message ||
        "Sin contenido procesado",
    };
  };

  // archivos permitidos en esta funcion: .xlsx .txt, .csv, .json .jpg, .jpeg, .png, .gif, .bmp, .svg, .webp .pdf
  const handleFileChange = async (e) => {
    const file = e.target.files[0];
    if (!file) return;

    const fileType = file.type;
    const fileExtension = file.name.split(".").pop().toLowerCase();

    let fileInfo = {
      name: file.name,
      size: (file.size / 1024).toFixed(2) + " KB",
      type: fileType,
      extension: fileExtension,
    };




    try {
      if (fileExtension === "xlsx") {
        fileInfo.content = await handleExcelFile(file);
      } else if (fileType.startsWith("text/") || fileExtension === "json") {
        fileInfo.content = await readFileAsText(file);
      } else if (fileType.startsWith("image/") || fileExtension === "pdf") {
        fileInfo.base64 = await readFileAsDataURL(file);
      } else {
        fileInfo.message = "Tipo de archivo no manejado específicamente";
      }

      setFileInfo(fileInfo);
      setFilePayload(buildChatGptPayload(fileInfo));
    } catch (error) {
      console.error("Error procesando archivo:", error);
    }
  };

  // ✅ Leer archivo como texto
  const readFileAsText = (file) => {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onload = () => resolve(reader.result);
      reader.onerror = reject;
      reader.readAsText(file);
    });
  };

  // ✅ Leer archivo como base64 (DataURL)
  const readFileAsDataURL = (file) => {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onload = () => {
        const base64 = reader.result;
        resolve(base64);
      };
      reader.onerror = (error) => {
        console.error('Error reading file:', error);
        reject(error);
      };
      reader.readAsDataURL(file);
    });
  };

  // ✅ Procesar archivo Excel (.xlsx)
  const handleExcelFile = async (file) => {
    const arrayBuffer = await file.arrayBuffer();
    const data = new Uint8Array(arrayBuffer);
    const workbook = XLSX.read(data, { type: "array" });
    const sheetName = workbook.SheetNames[0];
    const sheet = workbook.Sheets[sheetName];
    return XLSX.utils.sheet_to_json(sheet);
  };

  const handleButtonClick = () => {
    // Ejecuta el click en el input invisible
    fileInputRef.current.click();
  };

  const [isListening, setIsListening] = useState(false);
  const [transcript, setTranscript] = useState("");
  const recognitionRef = useRef(null);

  const handleButtonMicrophone = async () => {
    try {
      // Verificar soporte del navegador
      if (
        !("webkitSpeechRecognition" in window) &&
        !("SpeechRecognition" in window)
      ) {
        alert("Tu navegador no soporta reconocimiento de voz.");
        return;
      }

      // Crear la instancia solo una vez
      if (!recognitionRef.current) {
        const SpeechRecognition =
          window.SpeechRecognition || window.webkitSpeechRecognition;
        const recognition = new SpeechRecognition();

        recognition.lang = "es-ES";
        recognition.continuous = true;
        recognition.interimResults = true;

        recognition.onstart = () => {
          setIsListening(true);
        };

        recognition.onresult = (event) => {
          const current = event.resultIndex;
          const transcription = event.results[current][0].transcript;
          setTranscript(transcription);

          if (event.results[current].isFinal) {
            setIsListening(false);
            handleChat({
              text: transcription,
              agent: selectedAgent?.name,
              agentId: selectedAgent?._id,
            });
          }
        };

        recognition.onerror = (event) => {
          console.error("Error en reconocimiento:", event.error);
          setIsListening(false);
        };

        recognition.onend = () => {
          setIsListening(false);
        };

        recognitionRef.current = recognition;
      }

      const recognition = recognitionRef.current;

      if (!isListening) {
        recognition.start();
      } else {
        recognition.stop();
      }
    } catch (error) {
      console.error("Error al iniciar el reconocimiento de voz:", error);
      alert("Error al iniciar el reconocimiento de voz");
    }
  };


  // const [hasToken, setHasToken] = useState(false);
  // const [isTokenValid, setIsTokenValid] = useState(null);

  // const [isTokenLoading, setLoading] = useState(false);
  const [isTokenValid, setIsTokenValid] = useState("loading");

  useEffect(() => {
    const fn = async () => {
      const response = await dispatch(validateTokenGPT());
      if (response.payload.success) {
        setIsTokenValid("auth");
      } else {
        setIsTokenValid("not-auth");
      }
    };

    fn();
  }, []);

  // const [muted, setMuted] = useState(true)
  const [muted, setMuted] = useState(() => {
    const stored = localStorage.getItem("mutedSound");
    return stored === null ? true : stored === "true";
  });

  const [lastMessageText, setLastMessageText] = useState('')
  const [lastMessageTime, setLastMessageTime] = useState(0)

  useEffect(() => {
    if (messages.length > 0) {
      const lastMessage = messages[messages.length - 1]
      if (lastMessage.type === 'bot' && lastMessage.text !== lastMessageText) {
        setLastMessageText(lastMessage.text)
        setLastMessageTime(Date.now())
      }
    }
  }, [messages])

  useEffect(() => {
    let timeoutId
    if (lastMessageText && !muted) {
      timeoutId = setTimeout(() => {
        const currentTime = Date.now()
        if (currentTime - lastMessageTime >= 3000) {
          const utterance = new SpeechSynthesisUtterance(lastMessageText)
          utterance.lang = 'es-ES'
          window.speechSynthesis.speak(utterance)
        }
      }, 3000)
    }
    return () => {
      if (timeoutId) {
        clearTimeout(timeoutId)
      }
    }
  }, [lastMessageText, lastMessageTime, muted])



  // const handleToggleSound = () => {
  //   const current = localStorage.getItem("mutedSound");

  //   // Convertir el valor actual a booleano (puede ser null, "true" o "false")
  //   const isMuted = current === "true";
  //   ('isMuted', isMuted)
  //   const newValue = !isMuted;
  //   setMuted(newValue)
  //   // Invertir el valor

  //   // Guardarlo como string
  //   localStorage.setItem("mutedSound", newValue.toString());
  // };

  const handleToggleSound = () => {
    setMuted(prevMuted => {
      const newMuted = !prevMuted;
      localStorage.setItem("mutedSound", newMuted.toString());
      return newMuted;
    });
  };


  // const verifyToken = (token) => {
  //   if (!token) {
  //     setHasToken(false);
  //     return;
  //   }

  //   setLoading(true);
  //   setHasToken(true);

  //   // Simula un tiempo de verificación antes de que `isTokenValid` cambie desde props
  //   setTimeout(() => {
  //     setLoading(false);
  //   }, 1500);
  // };

  // JSX para mostrar mensajes según el estado
  const renderMessage = () => {
    if (isTokenValid == "loading") {
      return <p className={styles.loading}>{t("verifyingToken")}</p>;
    }

    if (isTokenValid == "not-auth") {
      return (
        <p className={styles.errorAlert}>
          {t("enterA")}{" "}
          <a
            href="https://platform.openai.com/settings/organization/api-keys"
            target="_blank"
          >
            {t("token")}
          </a>{" "}
          {t("validForUsingFactura")}
        </p>
      );
    }

    if (isTokenValid == "auth") {
      return (
        <p className={styles.errorAlert}>{t("facturaGPTCanMakeMistakes")}</p>
      );
    }
  };

  const renderApi = (type) => {
    switch (type) {
      case "google":
        return <ModalConnectionGoogle />;
    }

    return <div>{t("continueTheGameHere")}</div>;
  };

  const recommendedQuestions = [
    t("recommendedQuestions1"),
    t("recommendedQuestions2"),
    t("recommendedQuestions3"),
    t("recommendedQuestions4"),
    t("recommendedQuestions5"),
    t("recommendedQuestions6"),
    t("recommendedQuestions7"),
    t("recommendedQuestions8"),
    t("recommendedQuestions9"),
    t("recommendedQuestions10"),
    t("recommendedQuestions11"),
    t("recommendedQuestions12"),
    t("recommendedQuestions13"),
    t("recommendedQuestions14"),
    t("recommendedQuestions15"),
  ];

  const imageExtensions = ["png", "jpg", "jpeg", "gif", "bmp", "svg", "webp"];



  useEffect(() => {
    if (newChat) {
      setNewChat(false)

    } else {
      //   // Agrupar los mensajes siempre que cambie el estado de `messages`
      //   const grouped = messages?.reduce((acc, message) => {
      //     let date = new Date(message.timestamp);
      //     if (isNaN(date.getTime())) {
      //       date = new Date(); // Establecer la fecha a "Hoy" si es inválida
      //     }
      //     const dayKey = date.toDateString(); // Agrupa por día (e.g., "Fri Apr 11 2025")

      //     if (!acc[dayKey]) {
      //       acc[dayKey] = [];
      //     }
      //     acc[dayKey].push(message);
      //     return acc;
      //   }, {});
      //   if (messageContainerRef.current) {
      //     messageContainerRef.current.scrollTop =
      //       messageContainerRef.current.scrollHeight;
      //   }

      //   setGroupedMessages(grouped); // Actualizar el estado de los mensajes agrupados
    }
  }, [messages]); // Solo se ejecuta cuando cambian los mensajes


  // useEffect(() => {

  //   if (messageContainerRef.current) {
  //     messageContainerRef.current.scrollTop =
  //       messageContainerRef.current.scrollHeight;
  //   }
  // }, [groupedMessages]);

  const restartLastMessageFn = async () => {
    setAutoClear((prev) => !prev)
    const res = await dispatch(restartLastMessage({ chatId }));
    // if (res.meta.requestStatus == 'fulfilled') {
    //   setMessages(prev => prev.slice(0, -1));
    //   handleChat({
    //     text: res?.payload?.lastMessage?.text,
    //     agent: selectedAgent?.name,
    //     agentId: selectedAgent?._id,
    //     file: filePayload,
    //   });
    // }
  };

  const searchInWebFn = async () => {
    setSearchInWeb((prev) => !prev)

    const res = await dispatch(searchInWebAction({ chatId }));
  }


  const [isDropping, setIsDropping] = useState(false);
  const [isDragging, setIsDragging] = useState(false);
  const dragTimeoutRef = useRef(null);
  const dragCounterRef = useRef(0);

  const handleDragEnter = (e) => {
    e.preventDefault();
    e.stopPropagation();
    if (dragTimeoutRef.current) {
      clearTimeout(dragTimeoutRef.current);
    }
    setIsDragging(true);
  };

  const dragContainerRef = useRef(null);
  const attachmentAreaRef = useRef(null);

  const handleDragLeave = (e) => {
    if (dragContainerRef.current && !dragContainerRef.current.contains(e.relatedTarget)) {
      setIsDragging(false);
    }
  };

  const handleDragOver = (e) => {
    e.preventDefault();
    e.stopPropagation();
    if (!isDragging) {
      setIsDragging(true);
    }
  };

  const handleDrop = async (e, auto) => {
    e.preventDefault();
    e.stopPropagation();
    if (dragTimeoutRef.current) {
      clearTimeout(dragTimeoutRef.current);
    }
    dragCounterRef.current = 0;

    // messageDragAttachment.current.classList.add(styles.hidden)

    // Check if the drop occurred in the automate area
    const isAutomateArea = e.target.closest(`.${styles.messageDragAgent}`);
    const isAttachmentArea = attachmentAreaRef.current?.contains(e.target);

    try {
      const files = e.dataTransfer.files;
      if (files && files.length > 0) {
        if (isAutomateArea) {
          const file = files[0];
          const fileType = file.type;
          const fileExtension = file.name.split(".").pop().toLowerCase();
          const fileInfo = {
            name: file.name,
            size: (file.size / 1024).toFixed(2) + " KB",
            type: fileType,
            extension: fileExtension,
          };

          // Procesar el archivo según su tipo
          if (fileExtension === "xlsx") {
            fileInfo.content = await handleExcelFile(file);
          } else if (fileType.startsWith("text/") || fileExtension === "json") {
            fileInfo.content = await readFileAsText(file);
          } else if (fileExtension === "pdf") {
            try {
              const base64 = await readFileAsDataURL(file);
              // Extraer solo la parte base64 del data URL
              const base64Content = base64.split(',')[1];
              fileInfo.content = base64Content;
            } catch (error) {
              console.error('Error procesando PDF:', error);
              fileInfo.error = 'Error procesando el archivo PDF';
            }
          } else if (fileType.startsWith("image/")) {
            const base64 = await readFileAsDataURL(file);
            const base64Content = base64.split(',')[1];
            fileInfo.content = base64Content;
          }

          setFilePayload(fileInfo);
          setIsDropping({ success: true, ...auto });


        } else if (isAttachmentArea) {
          // Handle normal file upload for attachment area
          const event = {
            target: { files },
            preventDefault: () => { },
            stopPropagation: () => { }
          };
          await handleFileChange(event);
          setIsDropping(false);
          setIsDragging(false);
        }
      }
    } catch (error) {
      console.error('Error handling file drop:', error);
    }
  };

  useEffect(() => {
    return () => {
      if (dragTimeoutRef.current) {
        clearTimeout(dragTimeoutRef.current);
      }
    };
  }, []);


  const dynamicTableRef = useRef(null)

  const [loadingStates, setLoadingStates] = useState([]);

  useEffect(() => {
    if (!isDropping.success) return;

    setLoadingStates([false, false, false, false, false, false]);

    fnSendMessage(isDropping);

  }, [isDropping, filePayload]);


  const [processingTime, setProcessingTime] = useState(0)
  const [showImportAttachment, setShowImportAttachment] = useState(false)
  const [endTime, setEndTime] = useState(30)


  const fnSendMessage = async (auto) => {
    setProcessingTime(0)

    const fileExtension = filePayload?.extension || '';
    const fileName = filePayload?.name || '';
    const fileSize = filePayload?.size || '';

    let updatedEvents = [...events]

    updatedEvents[0].data = {
      size: fileSize,
      name: fileName,
      extension: fileExtension,
      time: 0
    }

    updatedEvents[1].data = {
      id: auto.id,
      name: auto.inputValue,
      type: auto.type,
      // timestamp: auto.createdAt
      timestamp: new Date().toISOString(),
      time: 0
    }


    const index = automations.findIndex(item => item._id === auto._id)
    if (index !== -1) {
      setSelectedAutomate(auto._id)
      setAutomations(prev => {
        const newAutomations = [...prev];
        newAutomations[index].automate = updatedEvents;
        return newAutomations;
      })
    }


    const user = localStorage.getItem("user");
    const userJson = JSON.parse(user);
    const token = userJson.accessToken;

    const frontendTime = new Date().getTime();


    setLoadingStates(prev => {
      const newStates = [...prev];
      newStates[0] = 'pending';
      return newStates;
    });

    const res = await fetch(`${apiUrl}/api/chat/${selectedAgent._id}/${chatId}/messages`, {
      method: "POST",
      body: JSON.stringify({
        text: 'event',
        // agent: selectedAgent.name,
        isAutomate: true,
        automate: updatedEvents,
        file: filePayload
      }),
      headers: {
        "Content-Type": "application/octet-stream",
        Authorization: `Bearer ${token}`,
      },

    }).then((response) => {
      if (response.ok) {
        const reader = response.body.getReader();
        const decoder = new TextDecoder();
        let accumulatedChunks = "";
        let accumulatedText = "";
        let loadStates = [false, false, false, false]

        const processStream = async () => {
          while (true) {
            const { done, value } = await reader.read();
            if (done) {
              // Process text-to-speech when stream is complete
              if (accumulatedText && typeof accumulatedText === 'string' && !isGraph && !isApi && !isAction && !isTable && !isAutomate && !isAsset && !isImage && !isAudio && !isOnline) {
                const utterance = new SpeechSynthesisUtterance(accumulatedText);
                utterance.lang = 'es-ES';
                window.speechSynthesis.speak(utterance);
              }
              break;
            }

            const chunk = decoder.decode(value, { stream: true });
            accumulatedChunks += chunk;

            let lines = accumulatedChunks.split("\n");
            accumulatedChunks = lines.pop();


            for (const line of lines) {
              if (line.trim()) {
                try {
                  const chunk = JSON.parse(line);
                  const { text, type, threadId } = chunk.data;
                  setTokenInput(chunk?.data?.input.token)

                  setTokenOutput(chunk?.data?.output.token)
                  setShowInfoMessage(true)

                  const backendTime = chunk?.finishedAt;
                  const diff = frontendTime - backendTime;
                  setTimeToFinishResponse(backendTime)

                  if (type === "automate") {
                    if (text?.type === 'data-error') {
                      setIsDropping(false)
                      setIsDragging(false)
                      reader.cancel();
                      setLoadingStates(prev => Array(6).fill(undefined));

                      return false
                    }

                    if (text?.type === 'loaded' && loadStates[0] === false) {
                      loadStates[0] = true

                      setLoadingStates(prev => {
                        const newStates = [...prev];
                        newStates[0] = 'active';
                        newStates[1] = 'pending';
                        return newStates;
                      });

                      setTimeout(() => {
                        setLoadingStates(prev => {
                          const newStates = [...prev];
                          newStates[1] = 'active';
                          newStates[2] = 'pending';
                          return newStates;
                        });
                      }, 2000);
                    } else if (text.type === 'data-processed' && loadStates[1] === false) {
                      loadStates[1] = true

                      updatedEvents = text?.data

                      const index = automations.findIndex(item => item._id === auto._id)
                      setAutomations(prev => {
                        const newAutomations = [...prev];
                        newAutomations[index].automate = updatedEvents;
                        return newAutomations;
                      })


                      setLoadingStates(prev => {
                        const newStates = [...prev];
                        newStates[2] = 'active';
                        newStates[3] = 'pending';
                        return newStates;
                      });



                    } else if (text.type === 'data-finished' && loadStates[2] === false) {
                      loadStates[2] = true
                      setLoadingStates(prev => {
                        const newStates = [...prev];
                        newStates[3] = 'active';
                        newStates[4] = 'pending';
                        return newStates;
                      });


                      setTimeout(() => {
                        setLoadingStates(prev => {
                          const newStates = [...prev];
                          newStates[4] = 'active';
                          return newStates;
                        });
                      }, 2000);



                      const time = Math.abs(frontendTime - new Date().getTime()) / 1000
                      setProcessingTime(time)

                      setEndTime(time)
                      setShowImportAttachment(true)


                      const index = automations.findIndex(item => item._id === auto._id)

                      if(index !== -1){
                        let message = {
                          type: 'bot',
                          isAutomate: true,
                          text: automations[index]?.automate,
                          timestamp: new Date().toISOString()
                        }
  
                        if (autoClear) {
                          setMessages([message])
                        } else {
                          setMessages(prev => {
                            return [...prev, message];;
                          })
                        }
                      }


                      // setTimeout(() => {
                      //   setLoadingStates(prev => {
                      //     return Array(prev.length).fill(undefined);
                      //   });

                      //   setIsDropping(false)
                      //   setIsDragging(false)

                      //   setMessages(prev => {
                      //     const newMessages = [...prev, {
                      //       type: 'bot',
                      //       // text: 'Hola',
                      //       isAutomate: true,
                      //       text: text?.data,
                      //       timestamp: new Date().toISOString()

                      //     }];

                      //     return newMessages;
                      //   })
                      // }, 4000);
                    }
                  }

                } catch (error) {
                  console.error("Failed to parse JSON:", error);
                }
              }
            }
          }
        };

        processStream()
          .then(() => { })
          .catch(console.error);
      }
    });

  }



  const [events, setEvents] = useState([{
    default: 'Escaneando el archivo..',
    title: 'Se esta procesando el archivo',
    description: '{size} - {name}',
    type: 'upload',
    data: {
      size: null,
      name: null,
      extension: null,
      time: 0
    }
  }, {
    default: 'Cargando automatización..',
    title: 'Leyendo la automatización de {name}',
    description: '{timestamp} fue creada',
    type: 'automate',
    data: {
      id: null,
      name: null,
      type: null,
      timestamp: null,
      time: 0
    }
  }, {
    default: 'Se extraeran los datos del documento',
    title: 'Extrayendo información de {type}',
    description: '{parameters} parámetros detectados',
    type: 'extract',
    data: {
      parameters: null,
      type: null,
      time: 0
    }
  }, {
    default: 'Se importaran la información recibida',
    title: 'Se han detectado estos datos',
    description: '{contacts} contactos - {actives} activos - {documents} documento',
    type: 'import',
    data: {
      contacts: null,
      actives: null,
      documents: null,
      repeatData: null,
      time: 0
    }
  }, {
    default: 'Esperando a completar la automatización',
    title: 'Generando reporte',
    description: '{percent}% de la información fue procesada',
    type: 'report',
    data: {
      percent: null,
      time: 0
    }
  }])



  const renderTextAutomate = (event, type = 'description') => {
    const { description, title, data } = event;

    let text = type === 'description' ? description : title;

    if (!text) return '';


    if (type == 'time') {
      return (data.time / 1000).toFixed(1) + 's'
    }

    // Use regex to find all matches of {something} pattern
    const matches = text.match(/\{([^}]+)\}/g) || [];
    const parameters = matches.map(match => match.slice(1, -1));

    if (parameters.length === 0) {
      return text;
    }

    let result = text;
    let isShow = false

    // Replace each parameter with its value from data
    for (const param of parameters) {
      if (param === 'timestamp' && data[param]) {
        isShow = true
        result = result.replace(new RegExp(`\\{${param}\\}`, 'g'), formatAgoDate({ dateString: data[param], t }))
      } else if (typeof data !== 'object' && data !== null) {
        isShow = true
        result = result.replace(new RegExp(`\\{${param}\\}`, 'g'), data);
      } else if (data && typeof data === 'object' && data[param] !== undefined && data[param] !== null) {
        isShow = true
        // If data is an object, use the value from the matching property
        result = result.replace(new RegExp(`\\{${param}\\}`, 'g'), data[param]);
      }
    }


    if (!isShow) {
      if (type == 'title') {
        return event.default || 'not found'
      }

      return ""
    }

    return result;
  }
  const [shouldRenderActions, setShouldRenderActions] = useState(false);

  useEffect(() => {
    const selectedChatId = localStorage.getItem('selectedChatId');
    const noMessages = messages?.length === 0;
    const shouldShow = !isAgentPopup && !selectedChatId;

    if (shouldShow) {
      if (windowWidth >= 768) {
        setShouldRenderActions(!inputValue && noMessages);
      } else {
        setShouldRenderActions(true);
      }
    } else {
      setShouldRenderActions(false);
    }
  }, [isAgentPopup, windowWidth, inputValue, messages]);



  const [showVoiceRecorder, setShowVoiceRecorder] = useState(false);
  const [voiceMessage, setVoiceMessage] = useState(null); // { audioBlob, samples }

  // Al enviar mensaje de voz
  const handleSendVoice = ({ audioBlob, samples }) => {
    setVoiceMessage({ audioBlob, samples });
    setShowVoiceRecorder(false);

    // Convertir Blob a base64 correctamente
    const reader = new FileReader();
    reader.onload = () => {
      // Obtener solo la parte base64 del data URL (remover "data:audio/webm;base64,")
      const base64String = reader.result.split(',')[1];

      if (!base64String) {
        console.error('Failed to convert audio to base64');
        return;
      }

      handleSendMessage({
        text: "",
        record: {
          audioBlob: base64String,
          samples
        },
        agentName: selectedAgent?.name,
        agentId: selectedAgent?._id,
      })
    };

    reader.onerror = (error) => {
      console.error('Error converting audio to base64:', error);
    };
    // Leer el Blob como data URL (que incluye base64)
    reader.readAsDataURL(audioBlob);
  };


  let lastDateLabel = null;

  const currentLang = i18n.language;
  const locales = {
    English: enUS,
    Español: es,
    Français: fr,
    Português: pt,
    Deutsch: de,
    Italiano: it,
    日本語: ja,
    中文: zhCN,
  };

  // Agrupar mensajes por día (fecha "yyyy-MM-dd")
  const groupedMessages = messages.reduce((acc, message) => {
    let dateKey;
    try {
      const dateObj = new Date(message.timestamp);
      if (isNaN(dateObj.getTime())) throw new Error("Invalid date");
      dateKey = dateObj.toISOString().slice(0, 10); // "YYYY-MM-DD"
    } catch {
      dateKey = new Date().toISOString().slice(0, 10); // hoy si error
    }

    if (!acc[dateKey]) acc[dateKey] = [];
    acc[dateKey].push(message);
    return acc;
  }, {});
  const locale = locales[currentLang] || locales['English'];





  const checkReplyMessage = (message) => {
    const replyMessage = messages.find(msg => msg.timestamp === message.replyId.timestamp)

    if (replyMessage) {
      const element = document.querySelector(`[data-timestamp="${replyMessage.timestamp}"]`);
      if (element) {
        element.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }
    } else {
    }
  }


  const [voiceChat, setVoiceChat] = useState(false);       // grabación activa o no
  const [finalTranscript, setFinalTranscript] = useState(""); // texto grabado
  const [countdownNumber, setCountdownNumber] = useState(null); // número para mostrar cuenta regresiva
  const [shouldSendTranscript, setShouldSendTranscript] = useState(false);
  const finalTranscriptRef = useRef("");
  const countdownNumberRef = useRef(5);
  const recognitionRefAudio = useRef(null);
  const countdownRef = useRef(null);

  // Inicializar reconocimiento de voz
  useEffect(() => {
    if (!("webkitSpeechRecognition" in window) && !("SpeechRecognition" in window)) {
      alert("Tu navegador no soporta reconocimiento de voz");
      return;
    }

    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    const recognition = new SpeechRecognition();
    recognition.lang = "es-ES";
    recognition.interimResults = true; // para mostrar resultados parciales
    recognition.continuous = true;     // continuar escuchando hasta parar manualmente

    recognition.onresult = (event) => {
      let interimTranscript = "";
      let final = "";
      for (let i = event.resultIndex; i < event.results.length; ++i) {
        if (event.results[i].isFinal) {
          final += event.results[i][0].transcript;
        } else {
          interimTranscript += event.results[i][0].transcript;
        }
      }
      if (final) {
        setFinalTranscript((prev) => {
          const updated = prev + final;
          finalTranscriptRef.current = updated; // ← sincronizamos el ref
          return updated;
        });

      }

      // Si quieres mostrar también el texto interim, puedes guardarlo en otro estado
    };

    recognition.onerror = (event) => {
      console.error("Speech recognition error", event.error);
    };

    recognition.onend = () => {
      sendTranscriptIfReady(); // ← solo se llama cuando el reconocimiento terminó
    };

    recognitionRefAudio.current = recognition;

    if (selectedAgent?._id) {
      sendTranscriptIfReady()
    }

    return () => {
      recognition.stop();

    };

  }, [selectedAgent]);

  const sendTranscriptIfReady = () => {
    const transcript = finalTranscriptRef.current.trim();
    if (!transcript) {
      return
    }

    if (selectedAgent?._id) {
      setInputValue("");

      setIsPaused(false);
      setTokenInput(transcript?.length)
      // verifyToken(e.target.value);
      handleChat({
        text: transcript,
        agent: selectedAgent?.name,
        agentId: selectedAgent?._id,
        file: filePayload,
      });
      setFilePayload(null);
      setFileInfo(null);

    }
  };


  // useEffect para navegar o pedir seleccionar agente cuando finalTranscript cambia
  // useEffect(() => {
  //   if (!finalTranscript || !shouldSendTranscript) return;


  //   if (selectedAgent?._id) {
  //     navigate(`/admin/chat/${selectedAgent._id}`, {
  //       state: {
  //         rowId: finalTranscript,
  //         selectedAgentState: selectedAgent,
  //       },
  //     });
  //     setFinalTranscript(""); // opcional
  //   } else {
  //     setShowSelectAgent(true);
  //   }
  // }, [finalTranscript, shouldSendTranscript, selectedAgent, navigate, setShowSelectAgent]);

  // Función para empezar cuenta regresiva
  const startCountdown = () => {
    if (countdownRef.current) return; // ya hay una cuenta en curso
    setCountdownNumber(5);

    countdownRef.current = setInterval(() => {
      setCountdownNumber((prev) => {
        if (prev === 1) {
          clearInterval(countdownRef.current);
          countdownRef.current = null;
          setCountdownNumber(null);
          stopRecordingAndSend(); // ya hace todo internamente
          return null;
        }


        return prev - 1;
      });
    }, 1000);

  };



  const stopRecordingAndSend = () => {
    if (voiceChat) {
      recognitionRefAudio.current?.stop();
      setVoiceChat(false);
      // sendTranscriptIfReady();
    }
  };



  const cancelCountdown = () => {
    if (countdownRef.current) {
      clearInterval(countdownRef.current);
      countdownRef.current = null;
    }
    setCountdownNumber(null);
  };
  const handleClick = (e) => {
    e.preventDefault();

    cancelCountdown(); // cancelar cuenta regresiva si hay

    if (!voiceChat) {
      // Empezar grabación
      setFinalTranscript(""); // reset transcript al iniciar
      setVoiceChat(true);
      recognitionRefAudio.current?.start();
    } else {
      // Detener grabación y enviar resultado
      stopRecordingAndSend();
    }
  };

  const [hasStoppedRecording, setHasStoppedRecording] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isRecording, setIsRecording] = useState(false);

  useEffect(() => {
    const interval = setInterval(() => {
      if (!recorderRef.current) return;
      setHasStoppedRecording(!recorderRef.current.isRecording());
      setIsPlaying(recorderRef.current.isPlaying());
      setIsRecording(recorderRef.current.isRecording());
    }, 200); // cada 200ms o el intervalo que te parezca bien

    return () => clearInterval(interval);
  }, []);

  const scrollContainerRef = useRef(null);

  const combinedRef = (el) => {
    messageContainerRef.current = el;
    scrollContainerRef.current = el;
  };


  const [activeDateLabel, setActiveDateLabel] = useState(null);
  const observerRefs = useRef({});
  const dateLabelRefs = useRef({});

  useEffect(() => {
    const container = scrollContainerRef.current;
    if (!container) return;

    const handleScroll = () => {
      const entries = Object.entries(dateLabelRefs.current);
      let currentLabel = activeDateLabel;

      for (let i = 0; i < entries.length; i++) {
        const [label, el] = entries[i];
        if (!el) continue;

        const rect = el.getBoundingClientRect();
        const containerTop = container.getBoundingClientRect().top;

        if (rect.top - containerTop <= 0) {
          currentLabel = label; // El más cercano que ya pasó el sticky
        }
      }

      if (currentLabel !== activeDateLabel) {
        setActiveDateLabel(currentLabel);
      }
    };

    container.addEventListener("scroll", handleScroll);
    handleScroll(); // inicial

    return () => container.removeEventListener("scroll", handleScroll);
  }, [messages]);



  const handleKeyDown = (e) => {
    if (e.key === 'y') {
      setIsDropping(false);
      setShowImportAttachment(false);
    }
  }

  const handleImportData = async () => {
    try {

      const automate = automations.find(item => item._id === selectedAutomate)

      const response = await dispatch(importData({
        data: automate.automate[3].data?.processedData,
      }))


      setIsDragging(false);
      setIsDropping(false);
      setShowImportAttachment(false);
    } catch (error) {
      console.log('error', error)
    }
  }

  useEffect(() => {
    const handleKeyDown = async (e) => {
      if (e.key === 'n') {
        setIsDragging(false);
        setIsDropping(false);
        setShowImportAttachment(false);
      } else if (e.key === 'y') {

        handleImportData()
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [isDropping]);


  return (
    <>
      <div
        ref={dragContainerRef}
        className={`${styles.messageDrag} ${!isDragging && styles.hidden}`}
        // className={`${styles.messageDrag} ${isDragging && styles.hidden}`}
        onDragEnter={handleDragEnter}
        onDragLeave={handleDragLeave}
        onDragOver={handleDragOver}
      >
        <div className={styles.messageDragContainer}>
          {automations.length > 0 && (
            <div className={`${styles.messageDragAgent} ${automations.length <= 4 ? styles.big : ""} ${loadingStates.some((state) => state === "pending") && loadingStates.every((state) => state !== "active") ? styles.loadingMessage : loadingStates.length > 0 && loadingStates.every((state) => state === "active") ? styles.loadedAgent : ""}`} >
              {automations.map((auto, index) => (
                <div
                  key={index}
                  className={styles.messageDragAgentItem}
                  data-automate-type={auto.type}
                  data-automate-name={auto.name}
                  onDrop={(e) => handleDrop(e, auto)}

                >
                  <button
                    className={styles.messageDragAgentItemClose}
                    onClick={() => {
                      setLoadingStates([]);
                      setIsDropping(false);
                      setIsDragging(false);
                    }}
                  >
                    Cancelar
                  </button>
                  <div
                    className={styles.messageDragAgentItemHeader}
                    onClick={() => {
                      dispatch(setShowAutomation(true));
                      navigate(
                        `/admin/chat/${selectedAgent._id}/${chatId}?automation=${auto._id}`,
                        "_blank"
                      );
                    }}
                  >
                    <div className={styles.messageDragAgentItemHeaderIcon}>
                      {/* <IconOpenAI /> */}
                      <img
                        src={
                          automateData?.find((item) => item.type === auto.type)
                            ?.image
                        }
                        alt="icon"
                      />
                    </div>
                    <div className={styles.messageDragAgentItemHeaderContent}>
                      <b>{auto.inputValue}</b>
                      <p>
                        {auto.type}&nbsp;-&nbsp;
                        {
                          automateData?.find((item) => item.type === auto.type)
                            ?.description
                        }
                      </p>
                    </div>
                    <div className={styles.messageDragAgentItemHeaderTags}>
                      <div>
                        <b>
                          {/* {auto?.createdAt} */}
                          {auto?.createdAt &&
                            formatAgoDate({ dateString: auto.createdAt, t })}
                        </b>
                        <IconVerify />
                      </div>
                      <div>
                        <IconStar />
                        <div
                          className={styles.messageDragAgentItemHeaderTagsLabel}
                        >
                          <span>{events?.length || "-"}</span>
                          <IconAutomate />
                        </div>
                      </div>
                    </div>
                  </div>
                  <ul
                    className={`${styles.messageDragAgentItemList} ${isDropping ? styles.showList : ""} ${showImportAttachment ? styles.isLoading : ""}`}
                  >
                    {auto.automate?.map((event, index) => (
                      <li
                        key={index}
                        className={`${styles[loadingStates[index]]}`}
                        style={{ "--index": index }}
                      >
                        <label className={styles.loadingBar}></label>
                        <div
                          className={styles.messageDragAgentItemListContainer}
                        >
                          <div
                            className={styles.messageDragAgentItemListNumber}
                          >
                            {index + 1}
                          </div>
                          <div
                            className={styles.messageDragAgentItemListContent}
                          >
                            {/* <p>{event.title}</p> */}
                            <p>{renderTextAutomate(event, 'title')}</p>
                            <span>
                              {renderTextAutomate(event)}
                              {/* {event.description} */}
                            </span>
                          </div>
                          {event.data?.time > 0 && (
                            <div className={styles.messageDragAgentItemListTags}>
                              {renderTextAutomate(event, 'time')}
                            </div>
                          )}
                        </div>
                      </li>
                    ))}
                  </ul>

                  {/* <div className={styles.messageDragAgentItemAlert}>
                    Proceso <b>{auto.inputValue || "auto1"}</b> terminado en{" "}
                    <b>{processingTime || "2.5"} segundos</b>
                  </div> */}

                  {isDropping && (
                    <DonutTimer
                      endTime={endTime}
                      // onComplete={handleTimerComplete}
                      color="#16c098"
                    />
                  )}

                  {isDropping && showImportAttachment && (
                    <div className={styles.messageDragAgentItemAlert}>
                      <b>¡Se ha detectado datos ya subidos!</b>
                      <div className={styles.messageDragAgentItemAlertTags}>
                        {auto.automate[3].data?.repeatData?.contacts.length > 0 && (
                          <div className={styles.messageDragAgentItemAlertTag}>
                            {auto.automate[3].data?.repeatData?.contacts.map((contact, index) => (
                              <div
                                key={index}
                                onClick={() => {
                                  navigate(`/admin/contacts/${contact?._id}`)
                                }}
                              >
                                <span>{contact?.contactName || '--'}</span>
                              </div>
                            ))}
                          </div>
                        )}
                        {auto.automate[3].data?.repeatData?.actives.length > 0 && (
                          <div className={styles.messageDragAgentItemAlertTag}>
                            {auto.automate[3].data?.repeatData?.actives.map((active, index) => (
                              <div
                                key={index}
                                onClick={() => {
                                  navigate(`/admin/contacts/${active?._id}`)
                                }}
                              >
                                <span>{active?.name || '--'}</span>
                              </div>
                            ))}
                          </div>
                        )}
                        {auto.automate[3].data?.repeatData?.docs.length > 0 && (
                          <div className={styles.messageDragAgentItemAlertTag}>
                            {auto.automate[3].data?.repeatData?.docs.map((doc, index) => (
                              <div
                                key={index}
                                onClick={() => {
                                  navigate(`/admin/assets/${doc?._id}`)
                                }}
                              >
                                <span>{doc?._id || '--'}</span>
                              </div>
                            ))}
                          </div>
                        )}

                      </div>
                      <p>
                        Estás seguro que quieres importar estos datos
                      </p>
                      <div className={styles.messageDragAgentItemAlertButtons}>
                        <button onClick={() => {
                          setIsDragging(false);
                          setIsDropping(false);
                          setShowImportAttachment(false);
                        }}
                        >
                          Cancelar (N)
                        </button>
                        <button onClick={handleImportData}
                          className={styles.importButton}
                        >
                          Importar (Y)
                        </button>
                      </div>
                    </div>
                  )}
                </div>
              ))}
            </div>
          )}
          <div
            ref={attachmentAreaRef}
            className={styles.messageDragAttachment}
            style={{
              display: isDropping ? 'none' : 'flex'
            }}
          >
            <IconAttach />
            <p>Adjuntar el archivo</p>
          </div>
        </div>
      </div>
      <div
        className={`${styles.chatContainerPage} ${isAgentModal && styles.chatContainerAgent} ${isDragging && styles.hidden}`}
        // className={`${styles.chatContainerPage} ${isAgentModal && styles.chatContainerAgent} ${!isDragging && styles.hidden}`}

        onDragEnter={handleDragEnter}
        // onDragLeave={handleDragLeave}
        onDragOver={handleDragOver}
      // onDrop={handleDrop}
      >
        <div
          className={`${styles.chatContainer} ${isAgentModal && styles.chatContainerAgent}`}
        >
          <div
            // style={{ display: 'none' }}
            className={`${styles.messageContainer} `}
            // ref={messageContainerRef}
            ref={combinedRef}
          >
            {activeDateLabel && (
              <div className={styles.stickyDateSeparator}>
                <span>{activeDateLabel}</span>
              </div>
            )}

            {/* {!selectedAgent  ? ( */}
            {!agentId ? (
              <div className={`${styles.initialMessage}`}>
                {isAgentPopup ? (
                  <div>{t("testYourGpt")}</div>
                ) : inputValue.length >= 1 ? (
                  <h2>{t("howCanHelpYou")}</h2>
                ) : (
                  <>
                    <div className={styles.facturaGPTLogo}>
                      {/* <img src={facturaGPT} alt="Icon" /> */}
                      <IconFacturaGPT />
                    </div>
                    <h2 className={styles.singleLine}>
                      {t("getAnswersAndIncreaseYourProductivity")}
                    </h2>
                    <h2 className={styles.lineBreak}>{t("getAnswers")}</h2>
                    <h2
                      className={styles.lineBreak}
                      style={{ marginTop: "0px" }}
                    >
                      {t("increaseYourProductivity")}
                    </h2>
                    <div className={styles.messageSettings}>
                      <p>{t("beforeSpeakingWithFactura")}</p>
                      <span>{t("allNecessaryDataIsPresent")}</span>
                    </div>
                  </>
                )}
              </div>
            ) : !chatId ? (
              <div className={`${styles.initialMessage}`}>no hay mensajes</div>
            ) : (
              Object.entries(messages).map((messagesForDay) => {
                // Aquí tienes acceso a lastDateLabel que está fuera
                let dateObj;
                try {
                  dateObj = new Date(messagesForDay[1].timestamp);
                  if (isNaN(dateObj.getTime())) throw new Error("Invalid date");
                } catch (error) {
                  dateObj = new Date(); // si error, toma hoy
                }

                const messageDate = format(dateObj, "yyyy-MM-dd");

                let showLabel = false;
                if (messageDate !== lastDateLabel) {
                  showLabel = true;
                  lastDateLabel = messageDate; // Actualiza para la próxima iteración
                }

                let label = format(dateObj, "MMMM dd, yyyy");
                if (isToday(dateObj)) label = t("today");
                else if (isYesterday(dateObj)) label = t("yesterday");

                return (
                  <div className={styles.dateSeparatorContainer}>
                    {showLabel && (
                      <>
                        {/* Ancla invisible para IntersectionObserver */}
                        <div
                          className={styles.dateSeparatorAnchor}
                          ref={(el) => (observerRefs.current[label] = el)}
                          data-label={label}
                        >
                          <div className={styles.invisibleDateSeparator}>{label}</div>
                        </div>

                        {/* Label visible al inicio de un nuevo día */}
                        <div
                          className={styles.staticDateLabel}
                          ref={(el) => {
                            if (el) dateLabelRefs.current[label] = el;
                          }}
                        >
                          {label}
                        </div>
                      </>
                    )}

                    {messagesForDay.map((message, index) => (
                      <>
                        {/* Aquí va tu lógica actual de renderizado */}

                        {message.type == "me" ? (
                          <div className={styles.messageUserContainer}>
                            <div
                              className={`${styles.message} ${styles.userMessage}`}
                            >
                              <div>
                                <p className={styles.userMessageContainer}>
                                  {message.replyId && (
                                    <div
                                      className={styles.replyContainer}
                                      onClick={() =>
                                        checkReplyMessage(message)
                                      }
                                    >
                                      <div>
                                        <b>
                                          Bot &nbsp;
                                          {selectedAgent?.name}
                                        </b>
                                        <p>
                                          {message?.replyId?.text ||
                                            "Message not found"}
                                        </p>
                                      </div>
                                    </div>
                                  )}
                                  {message.isRecord && (
                                    <VoiceMessageBubble
                                      audioBlob={message.isRecord.audioBlob}
                                      samples={message.isRecord.samples}
                                    />
                                  )}
                                  {message?.fileName && (
                                    <div
                                      className={styles.fileContainerMessage}
                                    >
                                      <p>{message?.fileName}</p>
                                      <div
                                        className={styles.iconFileContainer}
                                      >
                                        {/* {message.fileType} */}
                                        {imageExtensions.includes(
                                          message?.fileName
                                            ?.split(".")
                                            .pop()
                                            .toLowerCase()
                                        ) ? (
                                          <ImageIcon />
                                        ) : (
                                          <FileIcon />
                                        )}
                                      </div>
                                    </div>
                                  )}

                                  <span className={styles.messageText}>
                                    {message.text}
                                  </span>
                                  <span className={styles.date}>
                                    {(() => {
                                      try {
                                        const date = new Date(
                                          message.timestamp
                                        );
                                        if (isNaN(date))
                                          throw new Error("Invalid date");
                                        return date.toLocaleTimeString(
                                          "en-US",
                                          {
                                            hour: "2-digit",
                                            minute: "2-digit",
                                            hour12: true,
                                          }
                                        );
                                      } catch {
                                        const now = new Date();
                                        return now.toLocaleTimeString(
                                          "en-US",
                                          {
                                            hour: "2-digit",
                                            minute: "2-digit",
                                            hour12: true,
                                          }
                                        );
                                      }
                                    })()}
                                  </span>
                                </p>
                              </div>
                              <div className={styles.avatar}>
                                {user?.profileImage && !imageError ? (
                                  <img
                                    className={styles.profileImage}
                                    src={user.profileImage}
                                    onError={() => setImageError(true)}
                                  />
                                ) : (
                                  <div className={styles.initials}>
                                    {user?.nombre
                                      ?.split(" ")
                                      .map((word) => word[0] || "U")
                                      .slice(0, 2)}
                                  </div>
                                )}
                              </div>
                            </div>
                            <div className={styles.optionsBtnMessage}>
                              <BtnOPtionsMessage
                                isBotMessage={false}
                                message={message}
                                chatId={chatId}
                              // setShowReply={setShowReply}
                              />
                            </div>
                          </div>
                        ) : message.type == "bot" ? (
                          <div
                            data-timestamp={message.timestamp}
                            className={`${styles.message} ${styles.botMessage}`}
                          >
                            <div className={styles.message}>
                              <img
                                src={facturaGPTBlack}
                                className={styles.avatarBot}
                              />
                              {message.isGraph ? (
                                <div
                                  dangerouslySetInnerHTML={{
                                    __html: message.text,
                                  }}
                                />
                              ) : message.isApi ? (
                                <div className={styles.isApi}>
                                  <div className={styles.message}>
                                    <p>
                                      {t("followTheSteps")} {message.text}.
                                    </p>
                                  </div>
                                  {renderApi(message.text)}
                                </div>
                              ) : message.isAutomate ? (
                                <div
                                  className={styles.messageAutomateItem}
                                  onClick={() => {
                                    dispatch(setShowAutomation(true));
                                    navigate(
                                      `/admin/chat/${selectedAgent._id}/${chatId}?automation=${message?.text?.find((item) => item.type === "automate")?.data?.id}`,
                                      "_blank"
                                    );
                                  }}
                                >
                                  <div className={styles.messageAutomateItemHeader} >
                                    <div className={styles.messageAutomateItemHeaderIcon} >
                                      {/* <IconOpenAI /> */}
                                      <img src={automateData?.find((item) => item.type === message?.text?.find((item) => item.type === "automate")?.data?.type)?.image} alt="icon" />
                                    </div>
                                    <div className={styles.messageAutomateItemHeaderContent} >
                                      <b>
                                        {message?.text?.find((item) => item.type === "automate")?.data?.name || "-"}
                                      </b>
                                      <p>
                                        {/* {message?.automate?.find(item => item.type === 'automate')?.data?.type}&nbsp;-&nbsp; */}
                                        {automateData?.find((item) => item.type === message?.text?.find((item) => item.type === "automate")?.data?.type)?.description}
                                      </p>
                                    </div>
                                    <div className={styles.messageAutomateItemHeaderTags} >
                                      <div>
                                        <b>
                                          {/* FacturaGPT */}
                                          {message?.timestamp && formatAgoDate({ dateString: message?.timestamp, t, })}
                                        </b>
                                        {/* <IconVerify /> */}
                                        <IconStar />
                                      </div>
                                      <div>
                                        <div className={styles.messageAutomateItemHeaderTagsLabel} >
                                          <span>
                                            {message?.text?.length || "-"}
                                          </span>
                                          <IconAutomate />
                                        </div>
                                      </div>
                                    </div>
                                  </div>
                                  <ul
                                    className={`${styles.messageAutomateItemList} `}
                                  >
                                    {message?.text?.map(
                                      (event, index) => (
                                        <li
                                          key={index}
                                          className={`${styles[loadingStates[index]]}`}
                                          style={{ "--index": index }}
                                        >
                                          <label className={styles.loadingBar} ></label>
                                          <div className={styles.messageAutomateItemListContainer} >
                                            <div className={styles.messageAutomateItemListNumber} >
                                              {index + 1}
                                            </div>
                                            <div className={styles.messageAutomateItemListContent} >
                                              <p>{renderTextAutomate(event, 'title')}</p>
                                              <span>
                                                {renderTextAutomate(event)}
                                                {/* {event.description} */}
                                              </span>
                                            </div>
                                            {event.data?.time > 0 && (
                                              <div className={styles.messageAutomateItemListTags} >
                                                {renderTextAutomate(event, 'time')}
                                              </div>
                                            )}
                                          </div>
                                        </li>
                                      )
                                    )}
                                  </ul>
                                </div>
                              ) : message.isAction ? (
                                <div className={`${styles.isAction} ${message.text.length >= 4 ? styles.big : ""}`} >
                                  {message.text.map((item, index) => (
                                    <div
                                      key={index}
                                      onMouseEnter={() => {
                                        const isMuted =
                                          localStorage.getItem(
                                            "mutedSound"
                                          ) === "true";

                                        if (!isMuted) {
                                          // Detener cualquier síntesis de voz en curso
                                          window.speechSynthesis.cancel();

                                          // Crear y reproducir el nuevo texto
                                          const utterance =
                                            new SpeechSynthesisUtterance(
                                              item.text
                                            );
                                          utterance.lang = "es-ES"; // Configurar el idioma a español
                                          window.speechSynthesis.speak(
                                            utterance
                                          );
                                        }
                                      }}
                                      onMouseLeave={() => {
                                        // Detener la síntesis de voz cuando el mouse sale
                                        window.speechSynthesis.cancel();
                                      }}
                                    >
                                      <div>{item.icon}</div>
                                      <span>{item.title}</span>
                                      <p>{item.text}</p>
                                    </div>
                                  ))}
                                </div>
                              ) : message.isTable ? (
                                <DynamicTable
                                  columns={[
                                    {
                                      label: "Nombre",
                                      key: "name",
                                    },
                                    {
                                      label: "Email",
                                      key: "email",
                                    },
                                    {
                                      label: "Phone",
                                      key: "phone",
                                    },
                                  ]}
                                  ref={dynamicTableRef}
                                  data={[
                                    {
                                      name: "John Doe",
                                      email: "john.doe@example.com",
                                      phone: "123-456-7890",
                                    },
                                    {
                                      name: "John Doe",
                                      email: "john.doe@example.com",
                                      phone: "123-456-7890",
                                    },
                                    {
                                      name: "John Doe",
                                      email: "john.doe@example.com",
                                      phone: "123-456-7890",
                                    },
                                    {
                                      name: "John Doe",
                                      email: "john.doe@example.com",
                                      phone: "123-456-7890",
                                    },
                                  ]}
                                  // data={tableData}
                                  renderRow={(item) => {
                                    return (
                                      <tr>
                                        <td style={{ position: "static", }} >
                                          <div className={styles.inputWrapperHover} >
                                            <input
                                              type="checkbox"
                                              name="accountSelected"
                                              // onChange={() => toggleAccountSelection()}
                                              onClick={(e) => {
                                                e.stopPropagation(); // Detener la propagación del clic al tr
                                                // selectAccount(index, row);
                                              }}
                                            // checked={accountSelected.includes(row._id) ? true : false}
                                            />
                                            <div className={styles.inputContainer} ></div>
                                          </div>
                                        </td>
                                        <td>{item.name}</td>
                                        <td>{item.email}</td>
                                        <td>{item.phone}</td>
                                      </tr>
                                    );
                                  }}
                                  selectedIds={[]}
                                  onSelectAll={() => { }}
                                  onSelect={() => { }}
                                />
                              ) : message.isImage ? (
                                <div className={styles.isImage}>
                                  <img src={message.text} alt="image" />
                                </div>
                              ) : message.isAudio ? (
                                <div className={styles.isAudio}>
                                  <audio
                                    src={message.text}
                                    controls
                                    controlsList="nodownload"
                                    autoPlay
                                  />
                                </div>
                              ) : message.isOnline ? (
                                <HighlightedText
                                  text={message.text?.text}
                                  annotations={message.text?.annotations}
                                />
                              ) : message.isViewer ? (
                                <ViewerContainer message={message} />
                              ) : (
                                <p
                                  dangerouslySetInnerHTML={{
                                    __html: message.text,
                                  }}
                                />
                              )}
                            </div>
                            <div className={styles.optionsBtnMessage}>
                              <BtnOPtionsMessage
                                isBotMessage={true}
                                message={message}
                                chatId={chatId}
                                setShowReply={setShowReply}
                              />
                            </div>
                          </div>
                        ) : null}
                      </>
                    ))}
                  </div>
                );
              }
              )
            )}
            {messages && messages?.at(-1)?.type === "me" && (
              <div className={`${styles.message} ${styles.botMessage}`}>
                <div className={styles.message}>
                  <img src={facturaGPTBlack} className={styles.avatarBot} />
                  <div className={styles.isApi}>
                    <div
                      style={{ marginBottom: "0px" }}
                      className={styles.message}
                    >
                      <p>
                        <div className={styles.dotsContainer}>
                          <span className={styles.dot}>.</span>
                          <span className={styles.dot}>.</span>
                          <span className={styles.dot}>.</span>
                        </div>
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {false && (
              <div className={`${styles.message} ${styles.botMessage}`}>
                <img src={facturaGPTWhite} className={styles.avatar} />
                <p>{t("loading")}</p>
              </div>
            )}
            {/* <ContactsPopup
              ref={contactsRef}
              // handleContactClick={handleContactClick}
              // handleAssetClick={handleAssetClick}
              type={'asset'}
              inputValue={inputValue}
            /> */}
          </div>

          {selectedAgent?.instructions?.length > 0 &&
            messages?.length === 0 && (
              <div className={styles.buttonContainer}>
                {selectedAgent.instructions.map((instruction, index) => (
                  <button
                    key={index}
                    onClick={() =>
                      handleChat({
                        text: instruction,
                        agent: selectedAgent?.name,
                      })
                    }
                  >
                    {instruction}
                  </button>
                ))}
              </div>
            )}

          {isAgentPopup
            ? userData?.instructions &&
            messages?.length === 0 && (
              <div className={styles.buttonContainer}>
                {userData?.instructions.map((instruction, index) => (
                  <button key={index}>{instruction}</button>
                ))}
              </div>
            )
            : null}

          <div
            className={`${styles.chatTextContainer} ${messages?.length >= 1 && styles.chatTextContainerEnd}`}
          >
            {/* <div className={`${styles.loading} ${isLoadBot ? styles.active : ""}`}></div> */}
            {/* <div className={`${styles.loading} ${true ? styles.active : ""}`}></div> */}
            <div className={styles.infoChunck}>
              <div>
                {showInfoMessage && (
                  <>
                    {!isNaN(timeToFinishResponse) && (
                      <span>{(timeToFinishResponse / 1000).toFixed(3)} s</span>
                    )}
                    <span>
                      {" "}
                      <Arrow className={styles.upArrow} />
                      {tokenInput}{" "}
                    </span>
                    <span>
                      {" "}
                      <Arrow className={styles.downArrow} />
                      {tokenOutput}{" "}
                    </span>
                  </>
                )}
                {/* {timeToFinishResponse > 0 && (
                  <span>
                    {timeToFinishResponse < 1000
                      ? `${timeToFinishResponse.toFixed(2)} ms`
                      : `${(timeToFinishResponse / 1000).toFixed(2)} s`}
                  </span>
                )}
                {tokenInput > 0 && (
                  <span> <Arrow className={styles.upArrow} />{tokenInput} </span>
                )}
                {tokenOutput > 0 && (
                  <span> <Arrow className={styles.downArrow} />{tokenOutput} </span>
                )} */}
                {/* {true > 0 && (

                <span>
                  {500 < 1000
                    ? `${500} ms`
                    : `${(500 / 1000).toFixed(2)} s`}
                </span>
              )}
              {true > 0 && (
                <span> <Arrow className={styles.upArrow} />{tokenInput} </span>
              )}
              {true > 0 && (
                <span> <Arrow className={styles.downArrow} />{tokenOutput} </span>
              )} */}
              </div>
            </div>
            <div>
              {showVoiceRecorder && (
                <VoiceRecorderWave
                  onSend={handleSendVoice}
                  onCancel={() => setShowVoiceRecorder(false)}
                  ref={recorderRef}

                />
              )}
              <div
                className={`${styles.chat} ${isLoadBot && styles.chatContainerBorderAnimation}`}
                onDragOver={(e) => e.preventDefault()} // Necesario para permitir el drop
                onDrop={(e) => {
                  e.preventDefault();
                  const files = e.dataTransfer.files;
                  if (files && files.length > 0) {
                    const file = files[0];
                    const isPDF =
                      file.type === "application/pdf" ||
                      file.name.toLowerCase().endsWith(".pdf");

                    if (!isPDF) {
                      alert("Solo se permiten archivos PDF.");
                      return;
                    }

                    handleFileChange({ target: { files } }); // Simula el input
                  }
                }}
              >
                {containsArroba && (
                  <ContactsPopup
                    ref={contactsRef}
                    handleSelectItem={handleSelectItem}
                    type={"chat"}
                    inputValue={inputValue.split("@").pop()}
                    customStyle={{
                      top: "initial",
                      bottom: "100%",
                      width: "55%",
                      padding: "4px",
                      maxWidth: "270px",
                      background: "#fafafa",
                      boxShadow: "0 2px 10px #0000001a",
                      gap: "0px",
                    }}
                    handleClickFocus={handleClickFocus}
                  />
                )}
                {inputValue && (
                  <div
                    style={{
                      transform: `translateY(-${scrollTop - 2}px)`,
                    }}
                    className={`${styles.highlight}`}
                    aria-hidden="true"
                  >
                    {parseText(inputValue)}
                  </div>
                )}

                {showReply?.text && (
                  <div className={styles.replyContainer}>
                    <div>
                      <b>
                        Bot &nbsp;
                        {selectedAgent?.name}
                      </b>
                      <p>{showReply?.text || "Message not found"}</p>
                    </div>
                    <button onClick={() => setShowReply(false)}>
                      <IconClose />
                    </button>
                  </div>
                )}

                <textarea
                  ref={textareaRef}
                  spellCheck="false"
                  type="text"
                  placeholder={
                    selectedAgent
                      ? t("talkWith") + " " + selectedAgent?.name
                      : t("talkToFacturaGPT")
                  }
                  value={inputValue}
                  onFocus={() => setIsFocused(true)}
                  onBlur={(e) => {
                    setIsFocused(false);
                    handleBlur(e);
                  }}
                  onChange={(e) => {
                    setInputValue(e.target.value);
                    setShowInfoMessage(false);
                    // setTokenInput(0)
                    // setTokenOutput(0)
                    // setTimeToFinishResponse(0)
                  }}
                  onKeyDown={(e) => {
                    // Bloquear atajos de teclado comunes
                    if (e.ctrlKey || e.altKey) {
                      e.preventDefault();
                      return;
                    }

                    if (e.key === "Enter" && !e.shiftKey) {
                      // if (!isLoadBot) {
                      setInputValue("");

                      setIsPaused(false);
                      setTokenInput(inputValue?.length);
                      // verifyToken(e.target.value);
                      e.preventDefault(); // Prevents newline
                      handleChat({
                        text: inputValue,
                        agent: selectedAgent?.name,
                        agentId: selectedAgent?._id,
                        file: filePayload,
                      });
                      setFilePayload(null);
                      setFileInfo(null);

                      // handleFileChange({ target: { files } }); // Simula el input

                      // }
                    }
                  }}
                />

                {/* {inputValue && <div style={{
                  transform: `translateY(-${scrollTop - 2}px)`,
                }} className={`${styles.highlight}`} aria-hidden="true">{parseText(inputValue)}</div>} */}
                {/* <textarea
                  ref={textareaRef}
                  spellCheck="false"
                  type="text"
                  placeholder={
                    selectedAgent
                      ? t("talkWith") + " " + selectedAgent?.name
                      : t("talkToFacturaGPT")
                  }
                  value={inputValue}
                  onFocus={() => setIsFocused(true)}
                  onBlur={(e) => {
                    setIsFocused(false)
                    handleBlur(e)
                  }}
                  onChange={(e) => setInputValue(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" && !e.shiftKey) {
                      setInputValue("");
                      // verifyToken(e.target.value);
                      e.preventDefault(); // Prevents newline
                      handleChat({
                        text: inputValue,
                        agent: selectedAgent?.name,
                        agentId: selectedAgent?._id,
                        file: filePayload,
                      });
                      setFilePayload(null);
                      setFileInfo(null);
                    }
                  }}
                /> */}
                {fileInfo && (
                  <div className={styles.fileContainer}>
                    <div
                      className={styles.deleteFileButton}
                      onClick={() => {
                        setFilePayload(null);
                        setFileInfo(null);
                      }}
                    >
                      X
                    </div>
                    <div className={styles.iconFileContainer}>
                      {imageExtensions.includes(
                        fileInfo.name.split(".").pop().toLowerCase()
                      ) ? (
                        <ImageIcon />
                      ) : (
                        <FileIcon />
                      )}
                    </div>
                    <div>
                      <p>{fileInfo.name}</p>
                      <span>{fileInfo.name.split(".").pop()}</span>
                    </div>
                  </div>
                )}
                {/* <div className={styles.optionsChat}>
                  <div>
                    <p>{fileInfo?.name}</p>
                    <span>{fileInfo?.name?.split(".").pop()}</span>
                  </div>
                </div> */}
                <div className={styles.optionsChat}>
                  <div>
                    <button
                      data-tooltip={t("moreOptionsHere")}
                      onClick={() => setIsOpen((prev) => !prev)}
                    >
                      <AddPlus
                        style={{
                          height: "14px",
                          width: "14px",
                        }}
                      />
                    </button>
                    {inputValue && !isAgentPopup && (
                      <>
                        <button
                          data-tooltip={t("searchTheWeb")}
                          onClick={searchInWebFn}
                        >
                          <InternetIconChat
                            className={searchInWeb && styles.activeIcon}
                          />
                        </button>

                        {isOpen && (
                          <FloatingMenu
                            isOpen={isOpen}
                            setIsOpen={setIsOpen}
                            openModalAutomate={openModalAutomate}
                            closeModalAutomate={closeModalAutomate}
                            showCreateFolder={showCreateFolder}
                            setShowCreateFolder={setShowCreateFolder}
                            showNewTagModal={showNewTagModal}
                            setShowNewTagModal={setShowNewTagModal}
                            showNewContact={showNewContact}
                            setShowNewContact={setShowNewContact}
                            showNewProduct={showNewProduct}
                            setShowNewProduct={setShowNewProduct}
                            setShowNewBill={setShowNewBill}
                            setShowUplaodFile={setShowUplaodFile}
                            setShowLocationModal={setShowLocationModal}
                            // setExistCreateFolder={setExistCreateFolder}
                            customPosition={{
                              top: "initial",
                              bottom: "80px",
                              left: "450px",
                              height: "fit-content",
                              width: "fit-content",
                              flexDirection: "column-reverse",
                            }}
                          />
                        )}

                        {/* <button
                        data-tooltip={t("helpCenter")}
                        onClick={() => navigate("/help")}
                      >
                        <HelpIconChat /> {t("help")}
                      </button> */}
                      </>
                    )}
                    <input
                      ref={fileInputRef}
                      type="file"
                      accept=".pdf, .jpg, .jpeg, .xlsx,.png, .jpg, j.peg, .gif, .bmp, .svg, .webp"
                      style={{ display: "none" }} // Lo hace invisible
                      onChange={handleFileChange}
                    />

                    <button
                      data-tooltip={t("attachFile")}
                      onClick={handleButtonClick}
                    >
                      <BlackClip />
                    </button>
                    <button
                      data-tooltip={
                        !isListening ? t("speakByVoice") : t("stopVoice")
                      }
                      // onClick={handleButtonMicrophone}
                      onClick={handleClick}
                      onMouseLeave={() => {
                        if (voiceChat) startCountdown();
                      }}
                      onMouseEnter={cancelCountdown}
                    // style={{ opacity: !isListening ? 1 : 0.6 }}
                    >
                      <AudioWaves
                        isRecording={voiceChat}
                        setIsRecording={setVoiceChat}
                      />
                      {countdownNumber && (
                        <span className={styles.notificationTotal}>
                          {countdownNumber}
                        </span>
                      )}
                      {/* <BlackMicrophone className={isListening && styles.activeIcon} /> */}
                    </button>
                    <button
                      data-tooltip={muted ? t("muteSound") : t("unMuteSound")}
                      onClick={handleToggleSound}
                    // style={{ opacity: !isListening ? 1 : 0.6 }}
                    >
                      {!muted ? <SoundOnIcon /> : <SoundOffIcon />}
                    </button>

                    {/* Botón para mostrar el grabador de voz */}
                    <button
                      onClick={() => {

                        setShowVoiceRecorder((v) => !v)
                      }}
                      data-tooltip={t('voiceWave')}
                    >
                      <BlackMicrophone />
                    </button>
                    {/* <button onClick={() => recorderRef.current?.startRecording()}>🎤 Grabar</button> */}


                    {showVoiceRecorder && (
                      <>
                        {!hasStoppedRecording && (
                          <button onClick={() => {
                            recorderRef.current?.stopRecording()
                          }} data-tooltip={t('stop')}>⏹️</button>
                        )}

                        {hasStoppedRecording && (
                          isPlaying ? (
                            <button onClick={() => {
                              recorderRef.current?.handlePause()
                            }} data-tooltip={t('pause')}>⏸️ </button>
                          ) : (
                            <button onClick={() => {
                              recorderRef.current?.handlePlay()
                            }} data-tooltip={t('play')}>▶️ </button>
                          )
                        )}

                        <button onClick={() => {
                          recorderRef.current?.handleCancel()
                        }} data-tooltip={t('delete')}>🗑️ </button>

                        {hasStoppedRecording && (
                          <button
                            onClick={async () => {
                              const recorder = recorderRef.current;
                              if (!recorder) return;

                              if (isRecording) {
                                recorder.stopRecording();
                              }

                              await recorder.sendRecording();
                            }} data-tooltip={t('send')}
                          >
                            📤
                          </button>
                        )}
                      </>
                    )}



                    {/* 

                    {showVoiceRecorder && (
  <button onClick={() => recorderRef.current?.stopRecording()}>
    ⏹️ Detener
  </button>
)}

{showVoiceRecorder ? (
  showVoiceRecorder ? (
    <button onClick={() => recorderRef.current?.handlePause()}>
      ⏸️ Pausar
    </button>
  ) : (
    <button onClick={() => recorderRef.current?.handlePlay()}>
      ▶️ Reproducir
    </button>
  )
) : null}
{showVoiceRecorder && (
  <button onClick={() => recorderRef.current?.handleCancel()}>
  🗑️ Borrar
</button>
)}

{showVoiceRecorder && (
  <button
    onClick={async () => {
      const recorder = recorderRef.current;
      if (!recorder) return;

      if (isRecording) {
        recorder.stopRecording();
      }

      await recorder.sendRecording();
    }}
  >
    📤 Enviar
  </button>
)} */}


                  </div>
                  <div>
                    {/* {messages?.length >= 1 && ( */}
                    <div
                      onClick={restartLastMessageFn}
                      className={styles.restartButton}
                      style={{
                        color: autoClear && "black",
                      }}
                    >
                      Auto-clear
                    </div>
                    {/* )} */}
                    {(showReply?.text ||
                      inputValue.length >= 1 ||
                      (isLoadBot && !finishedResponseBot)) && (
                        <button
                          data-tooltip={
                            !isLoadBot ? t("sendMessage") : t("pauseChat")
                          }
                          className={`${styles.sendMessageBtn}`}
                          onClick={() => {
                            if (!isLoadBot) {
                              handleChat({
                                text: inputValue,
                                agent: selectedAgent?.name,
                                agentId: selectedAgent?._id,
                                file: filePayload,
                              });
                              setFilePayload(null);
                              setFileInfo(null);
                            } else {
                              setIsPaused((prev) => !prev);
                            }
                          }}
                        >
                          {!isLoadBot ? (
                            <ArrowUp className={styles.ArrowUp} />
                          ) : (
                            <PauseIcon className={styles.PauseIcon} />
                          )}
                        </button>
                      )}
                  </div>
                </div>
                {messages?.length === 0 &&
                  inputValue &&
                  isFocused &&
                  !isAgentPopup && (
                    <div className={styles.recommendesQuestionsContainer}>
                      <div className={styles.recomendQuestions}>
                        {recommendedQuestions.map((text, index) => {
                          // Normalizar y eliminar acentos, pero mantener los espacios
                          const normalizedText = text
                            .normalize("NFD")
                            .replace(/[\u0300-\u036f]/g, "")
                            .toLowerCase();

                          const normalizedInputValue = inputValue
                            .normalize("NFD")
                            .replace(/[\u0300-\u036f]/g, "")
                            .toLowerCase();

                          // Verificar si el inputValue está contenido en el texto (hacia adelante)
                          const forwardMatchIndex =
                            normalizedText.indexOf(normalizedInputValue);

                          // Verificar si el inputValue está contenido en el texto (hacia atrás)
                          const backwardMatchIndex =
                            normalizedText.lastIndexOf(normalizedInputValue);

                          // Si no hay coincidencia, no mostrar nada
                          if (
                            forwardMatchIndex === -1 &&
                            backwardMatchIndex === -1
                          ) {
                            return null; // No renderizar nada si no hay coincidencia
                          }

                          const matchIndex =
                            forwardMatchIndex !== -1
                              ? forwardMatchIndex
                              : backwardMatchIndex;
                          const matchLength = inputValue.length;

                          return (
                            <div
                              key={index}
                              onMouseDown={() =>
                                handleChat({
                                  text: text,
                                  agent: selectedAgent?.name,
                                })
                              }
                            >
                              <p className={`${styles.textBlack}`}>
                                <span className={`${styles.textBlack}`}>
                                  {text.slice(0, matchIndex)}
                                </span>

                                <span className={`${styles.textBlack}`}>
                                  {text.slice(
                                    matchIndex,
                                    matchIndex + matchLength
                                  )}
                                </span>

                                {text.slice(matchIndex + matchLength)}
                              </p>
                              <Arrow />
                            </div>
                          );
                        })}
                      </div>
                    </div>
                  )}
              </div>
            </div>
            {!isAgentPopup && renderMessage()}
          </div>

          {shouldRenderActions &&
            (windowWidth >= 768 ? (
              <div className={styles.buttonContainer}>
                {actions.map((action, index) => (
                  <button
                    key={index}
                    onClick={() =>
                      handleChat({
                        text: action.text,
                        agent: selectedAgent?.name,
                        id: action?.id,
                      })
                    }
                  >
                    <img src={action.img} alt="Icon" />
                    {action.text}
                    <GrayDiagonalArrow />
                  </button>
                ))}
              </div>
            ) : (
              <Scroller
                direction="left"
                speed="slow"
                handleChat={handleChat}
                isArray={true}
                content={actions}
                selectedAgent={selectedAgent}
              />
            ))}

          {!inputValue &&
            messages?.length === 0 &&
            !isAgentPopup &&
            shouldRenderActions && <ChatTags handleChat={handleChat} />}
          {!isAgentPopup && (
            <div className={styles.footerChat}>
              <div className={styles.languageContainer}>
                {languageFlags.map((item) => (
                  <span
                    key={item.code || item.value} // Usa "code" para idiomas y "value" para países
                    className={styles.dropdownItem}
                    onClick={() => {
                      i18n.changeLanguage(item.label);
                      // if(editing) {
                      //   type === "country"?
                      //   handleSelect( item.value):
                      //   handleSelect( item.text )
                      // }
                    }}
                  >
                    {/* {item.value} */}
                    {item.label}
                  </span>
                ))}
              </div>
              <div className={styles.linksContainerFooterChat}>
                <a href="/terms">{t("cookies")}</a>
                <a href="/terms">{t("privacy")}</a>
                <a href="/home">{t("home")}</a>
                <a href="/contact">{t("more")}</a>
              </div>
            </div>
          )}
        </div>
      </div>
    </>
  );
};

const ChatView = ({ }) => {
  const [t] = useTranslation("ChatView");
  const { agentId, chatId } = useParams();
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const [menuOpenChat, setMenuOpenChat] = useState(false);
  const [showDeleteChatsAgents, setShowDeleteChatsAgents] = useState(false);
  const [typeDeleteChatsAgents, setSTypeDeleteChatsAgents] = useState(null);
  const [messages, setMessages] = useState([]);
  const [inputValue, setInputValue] = useState(``);
  const [selectedAgent, setSelectedAgent] = useState(null);
  const [selectedLanguage, setlanguage] = useState(null);
  const [selectedChatAgentToDelete, setSelectedChatAgentToDelete] =
    useState(null);
  const { currentChat, loading } = useSelector((state) => state.chat);
  const [chatAgentId, setChatAgentId] = useState(null);
  const [chats, setChats] = useState([]);
  const { user, totalNotification, showAutomation } = useSelector((state) => state.user, shallowEqual);
  const location = useLocation();
  const [newChat, setNewChat] = useState()
  const [containsArroba, setContainsArroba] = useState(null)
  const [arrobaCount, setArrobaCount] = useState(0)
  const [selectItemCount, setSelectItemCount] = useState(0)
  const [showMiniProfileModal, setShowMiniProfileModal] = useState()
  const [itemsSelected, setItemsSelected] = useState([])
  const { rowId, selectedAgentState } = location.state || {}; // Obtener la variable que pasaste

  const [isLoadBot, setIsLoadBot] = useState(false);
  const [showCorporativeModal, setShowCorporativeModal] = useState(false);
  const [corporativeTitle, setCorporativeTitle] = useState("");
  const [corporativeMessage, setCorporativeMessage] = useState("");
  const [autoClear, setAutoClear] = useState(false)
  const [searchInWeb, setSearchInWeb] = useState(false)
  const [groupedMessages, setGroupedMessages] = useState([])
  const [filePayload, setFilePayload] = useState(null);
  const [tokenInput, setTokenInput] = useState(0)
  const [tokenOutput, setTokenOutput] = useState(0)
  const [timeToFinishResponse, setTimeToFinishResponse] = useState(0)
  const [finishedResponseBot, setFinishedResponseBot] = useState(false)
  const [showInfoMessage, setShowInfoMessage] = useState(false)

  const [showNewContact, setShowNewContact] = useState(false);

  const [initialChatTriggered, setInitialChatTriggered] = useState(false);

  const [windowWidth, setWindowWidth] = useState(window.innerWidth);


  const [leftWidth, setLeftWidth] = useState(200); // Establecer el ancho inicial al 50%
  const isResizing = useRef(false); // Para detectar cuando el usuario está arrastrando
  const startX = useRef(0); // Almacenar la posición inicial del ratón

  const [showNewAgent, setShowNewAgent] = useState(
    location.state?.showAgent || false
  );
  const [swiped, setSwiped] = useState(false);
  const [idSelectedAgent, setIdSelectedAgent] = useState(null);
  const [userData, setUserData] = useState({
    Capabilities: [],
    pinned: false,
    tone: 3,
    answer: 3,
  });
  const [selectedFileS3, setSelectedFileS3] = useState(null);
  const [fileNameS3, setFileNameS3] = useState(null);

  const isMobile = windowWidth <= 768; // Usar el ancho de la ventana actualizado

  const handleSelectItem = (item) => {
    const prev = inputValue.split("@").slice(0, -1).join("@")
    setInputValue(`${prev}@${item.name ? item.name : item.contactName ? item.contactName : "not found"}`)
    setSelectItemCount(selectItemCount + 1)
    setItemsSelected([...itemsSelected, item])
  }

  const [isPaused, setIsPaused] = useState(false);


  const isPausedRef = useRef(false);

  useEffect(() => {
    isPausedRef.current = isPaused;
  }, [isPaused]);


  const waitWhilePaused = async () => {
    while (isPausedRef.current) {
      await new Promise(resolve => setTimeout(resolve, 200));
    }
  };


  const [showReply, setShowReply] = useState({});



  const handleSendMessage = async ({
    text = false,
    agentInfo,
    agentName,
    agentId,
    record,
    file,
    newChat
  }) => {
    if (agentName == "" || agentName == undefined) {
      setShowCorporativeModal(true);
      setCorporativeTitle(t("itIsNecessarySelectAgent"));
      setCorporativeMessage(t("selectAgentToEnableMessage"));

      return;
    }
    try {
      setShowReply({})
      setIsLoadBot(true);
      setFinishedResponseBot(false)

      const lastMessage = messages[messages.length - 1]

      if (autoClear && !lastMessage?.threadId) {
        setMessages([])
      }
      if (text || showReply?.timestamp || record) {
        setMessages((prevMessages) => {
          const newMessages = [
            ...prevMessages,
            {
              text: text || "",
              type: "me",
              agent: agentName,
              fileName: file?.name,
              fileType: file?.type,
              ...(showReply.timestamp && { replyId: showReply }),
              ...(record && { isRecord: record }),
            },
          ];

          // Recalcular los mensajes agrupados aquí
          const groupedMessages = newMessages.reduce((acc, message) => {
            let date = new Date(message.timestamp);
            if (isNaN(date.getTime())) {
              date = new Date(); // Establecer la fecha a "Hoy" si es inválida
            }
            const dayKey = date.toDateString(); // Agrupa por día (e.g., "Fri Apr 11 2025")

            if (!acc[dayKey]) {
              acc[dayKey] = [];
            }
            acc[dayKey].push(message);
            return acc;
          }, {});


          return newMessages; // Devolver los nuevos mensajes
        });

        setInputValue("");
      }




      // const chatId = user._id.split('_').pop()
      const userStorage = localStorage.getItem("user");

      const userJson = JSON.parse(userStorage);
      const token = userJson.accessToken;
      const new_id = uuidv4();
      let selectedChat;
      if (!chatId) selectedChat = new_id;
      else selectedChat = chatId;

      navigate(`/admin/chat/${agentId}/${selectedChat}`);

      let threadId = null

      if (newChat) {
        setMessages("");
      } else {
        const lastMessage = messages[messages.length - 1]
        threadId = lastMessage?.threadId || null
      }

      const startTime = Date.now();
      let timeAlreadySet = false;

      await fetch(`${apiUrl}/api/chat/${selectedAgent._id}/${selectedChat}/messages`, {
        method: "POST",
        body: JSON.stringify({
          text: text,
          file: file,
          ...(record && { record: record }),
          ...(showReply.timestamp && { replyId: showReply }),
          ...(threadId && { threadId: threadId }),
        }),
        headers: {
          "Content-Type": "application/octet-stream",
          Authorization: `Bearer ${token}`,
        },
      }).then((response) => {



        if (response.ok) {
          const reader = response.body.getReader();
          const decoder = new TextDecoder();
          let accumulatedChunks = "";
          let accumulatedText = "";

          // const insertMessageBot = {
          //   text,
          //   isGraph: false,
          //   isApi: false,
          // };


          // Remove text-to-speech from stream processing
          // if (text && typeof text === 'string') {
          //   addToSpeechQueue(text);
          // }

          // addToSpeechQueue(text)
          // addToSpeechQueue(text)

          const insertMessage = ({
            text,
            threadId,
            replyId,
            docId,
            isRecord,
            isGraph,
            isApi,
            isAction,
            isTable,
            isAutomate,
            isAsset,
            isImage,
            isAudio,
            isOnline,
            isViewer,
          }) => {
            setMessages((prevMessages) => {
              const newMessages = [...prevMessages];

              if (isAction || isTable || isAutomate || isAsset || isImage || isAudio || isOnline || isGraph || isApi || isViewer) {
                // accumulatedText = JSON.parse(text);
                accumulatedText = text;
              } else {
                accumulatedText += text;
              }

              if (
                newMessages.length > 0 &&
                newMessages[newMessages.length - 1].type === "bot"
              ) {
                newMessages[newMessages.length - 1].text = accumulatedText;
                isRecord && (newMessages[newMessages.length - 1].isRecord = isRecord);
                isGraph && (newMessages[newMessages.length - 1].isGraph = isGraph);
                isApi && (newMessages[newMessages.length - 1].isApi = isApi);
                isAction && (newMessages[newMessages.length - 1].isAction = isAction);
                isTable && (newMessages[newMessages.length - 1].isTable = isTable);
                isAutomate && (newMessages[newMessages.length - 1].isAutomate = isAutomate);
                isAsset && (newMessages[newMessages.length - 1].isAsset = isAsset);
                isImage && (newMessages[newMessages.length - 1].isImage = isImage);
                isAudio && (newMessages[newMessages.length - 1].isAudio = isAudio);
                isOnline && (newMessages[newMessages.length - 1].isOnline = isOnline);
                isViewer && (newMessages[newMessages.length - 1].isViewer = isViewer);
                threadId && (newMessages[newMessages.length - 1].threadId = threadId);
                replyId && (newMessages[newMessages.length - 1].replyId = replyId);
                docId && (newMessages[newMessages.length - 1].docId = docId);
              } else {
                newMessages.push({
                  // text: content,
                  text: accumulatedText,
                  type: "bot",
                  ...(isRecord && { isAudio: isRecord }),
                  ...(isGraph && { isGraph: isGraph }),
                  ...(isApi && { isApi: isApi }),
                  ...(isAction && { isAction: isAction }),
                  ...(isTable && { isTable: isTable }),
                  ...(isAutomate && { isAutomate: isAutomate }),
                  ...(isAsset && { isAsset: isAsset }),
                  ...(isImage && { isImage: isImage }),
                  ...(isAudio && { isAudio: isAudio }),
                  ...(isOnline && { isOnline: isOnline }),
                  ...(isViewer && { isViewer: isViewer }),
                  ...(threadId && { threadId: threadId }),
                  ...(replyId && { replyId: replyId }),
                  ...(docId && { docId: docId })
                });
              }
              return newMessages;
            });
          }


          const processStream = async () => {

            while (true) {
              await waitWhilePaused();

              const { done, value } = await reader.read();
              if (done) {
                setFinishedResponseBot(true)
                setIsLoadBot(false);
                break;
              }

              const chunk = decoder.decode(value, { stream: true });

              accumulatedChunks += chunk;

              let lines = accumulatedChunks.split("\n");
              accumulatedChunks = lines.pop();

              for (const line of lines) {
                if (line.trim()) {
                  try {
                    const chunk = JSON.parse(line);
                    // const text = chunk.data.text;
                    const { text, type, threadId } = chunk.data;
                    // setTokenInput(chunk?.data?.input.token)
                    // setTokenOutput(chunk?.data?.output.token)
                    setTokenOutput((prev) => Number(prev || 0) + Number(chunk?.data?.output.token));


                    setShowInfoMessage(true)

                    // ✅ Calcula tiempo desde que se mandó hasta que empieza a responder
                    const firstBackendResponseTime = Date.now();
                    const timeDiffMs = firstBackendResponseTime - startTime;

                    // 🔁 Solo establecer la primera vez
                    setTimeToFinishResponse(timeDiffMs);
                    // if (!timeAlreadySet) {
                    //   setTimeToFinishResponse(timeDiffMs);
                    //   timeAlreadySet = true;
                    // }



                    // Verificar si es un
                    if (type === "graph") {
                      let mermaidCode = '';

                      // Define corporate colors using Mermaid's supported colors
                      const corporateColors = {
                        primary: 'green',      // Main brand color
                        secondary: 'teal',     // Secondary brand color
                        accent: 'darkgreen',   // Accent color
                        light: 'lightgreen',   // Light variant
                        dark: 'darkgreen',     // Dark variant
                        neutral: 'grey'        // Neutral color
                      };

                      switch (text.style) {
                        case 'pie':
                          mermaidCode = `pie
                                  title "${text.data.title || "Distribución"}"
                                  ${text.data.slices
                              .map(slice => `"${slice.label}" : ${slice.value}`)
                              .join("\n")}`;
                          break;

                        case 'bar':
                          mermaidCode = `xychart-beta
                                  title "${text.data.title || "Valores"}"
                                  x-axis [${text.data.bars.map(bar => `"${bar.label}"`).join(", ")}]
                                  y-axis "Valores" 0 --> ${Math.max(...text.data.bars.map(bar => bar.value))}
                                  bar [${text.data.bars.map(bar => bar.value).join(", ")}]`;
                          break;

                        case 'flow':
                          mermaidCode = `flowchart TD
                                  ${text.data.nodes
                              .map(node => `${node.id}["${node.label}"]`)
                              .join("\n")}
                                  ${text.data.edges
                              .map(edge => `${edge.from} --> ${edge.to}`)
                              .join("\n")}`;
                          break;

                        case 'sequence':
                          mermaidCode = `sequenceDiagram
                                  participant A as "${text.data.participants[0]}"
                                  participant B as "${text.data.participants[1]}"
                                  ${text.data.messages
                              .map(msg => `${msg.from}->>+${msg.to}: ${msg.text}`)
                              .join("\n")}`;
                          break;

                        default:
                          mermaidCode = `pie
                                  title "Sin datos"
                                  "Sin datos" : 100`;
                      }

                      // Crear un ID único para el div del gráfico
                      const graphId = `mermaid-${Date.now()}`;

                      try {
                        // Renderizar el gráfico
                        const { svg } = await mermaid.render(
                          graphId,
                          mermaidCode
                        );

                        insertMessage({
                          text: `<div class="${styles.mermaidGraph}">${svg}</div>`,
                          isGraph: true,
                        });
                      } catch (mermaidError) {
                        console.error(
                          "Error renderizando gráfico:",
                          mermaidError
                        );
                        insertMessage({
                          text: `Error en el gráfico`,
                        });
                      }
                    } else if (type == "table") {
                      // accumulatedText = ""
                      insertMessage({ text, isTable: true });
                    } else if (type === "automate") {
                      insertMessage({ text, isAutomate: true });
                    } else if (type === "api") {
                      insertMessage({ text, isApi: true });
                    } else if (type == "voice") {
                      // accumulatedText = ""
                      insertMessage({ text, isVoice: true });
                      const texto = new SpeechSynthesisUtterance(text);
                      texto.lang = "es-ES";
                      window.speechSynthesis.speak(texto);
                    } else if (type == "action") {
                      // accumulatedText = ""
                      insertMessage({ text, isAction: true });
                    } else if (type == "pause") {
                      // accumulatedText = ""
                      setMessages((prevMessages) => {
                        const newMessages = [...prevMessages];
                        newMessages.push({ text: "parar el mensaje", type: "pause" });
                        return newMessages;
                      });
                      // insertMessageBot({ text, isPause: true });
                    } else if (type == "image") {
                      insertMessage({ text, isImage: true });
                    } else if (type == "audio") {
                      insertMessage({ text, isAudio: true });
                    } else if (type == "online") {
                      // accumulatedText = ""
                      insertMessage({ text, isOnline: true });
                    } else if (type == "asset") {
                      insertMessage({ text, isAsset: true });
                    } else if (type == "viewer") {
                      insertMessage({ text, isViewer: true });
                    } else {

                      // Mensaje normal de texto
                      insertMessage({ text });
                    }
                  } catch (error) {
                    console.error("Failed to parse JSON:", error);
                  }
                }
              }
            }
          };



          processStream()
            .then(() => { })
            .catch(console.error);
        }

      })
    } catch (error) {
      console.error("Error sending message:", error);
      setIsLoadBot(false);
    }
  };


  const handleChat = (action) => {
    setIsLoadBot(true);
    if (action.id == 0) {
      // setShowNewAgent(true);
      navigate(`/admin/agent`, { state: { backgroundLocation: location } });
      setUserData({
        Capabilities: [
          {
            webSearch: false,
            dallEImageGeneration: false,
            facturaGPTCodeInterpretor: false,
          },
        ],
        pinned: false,
        tone: 3,
        answer: 3,
      });
      const new_id = uuidv4();
      setChatAgentId(new_id);
      setIdSelectedAgent(null);
      // navigate(`/admin/panel`);
    } else if (action.id == 1) {
      navigate(`/admin/home`);
    } else if (action.id == 3 || action.id == 4 || action.id == 5) {
      // setShowNewContact(true);
      handleSendMessage({
        text: action.message,
        agentName: selectedAgent?.name
      });
    } else if (action.id == 5) {
      // navigate(`/contact`);
    } else if (action.id == 6) {
      navigate(`/contact`);
    } else if (action.id !== 0) {
      handleSendMessage({
        text: action.text,
        agentName: selectedAgent?.name,
        agentId: selectedAgent?._id,
        file: action.file
      });
    }
  };

  // Lógica de redimensionamiento
  const handleMouseDown = (e) => {
    isResizing.current = true;
    startX.current = e.clientX;
    // Cambiar el cursor a 'ew-resize' durante el redimensionamiento
    document.body.style.cursor = "ew-resize";
    // Deshabilitar la selección de texto mientras se está redimensionando
    document.body.style.userSelect = "none";
    document.addEventListener("mousemove", handleMouseMove);
    document.addEventListener("mouseup", handleMouseUp);
  };

  const handleMouseMove = (e) => {
    if (!isResizing.current) return;

    const offset = e.clientX - startX.current; // Calculamos el desplazamiento
    const newWidth = leftWidth + (offset / window.innerWidth) * 2000; // Ajustamos el ancho en porcentaje

    if (newWidth > 200 && newWidth < 700) {
      setLeftWidth(newWidth); // Actualizamos el ancho solo si está dentro de los límites
    }
  };

  const handleMouseUp = () => {
    isResizing.current = false;
    // Restaurar el cursor y la selección de texto
    document.body.style.cursor = "auto";
    document.body.style.userSelect = "auto";
    document.removeEventListener("mousemove", handleMouseMove);
    document.removeEventListener("mouseup", handleMouseUp);
  };

  const toggleMenu = () => {
    setMenuOpenChat(!menuOpenChat);
  };



  useEffect(() => {
    if (inputValue.includes("@")) {
      const countArroba = (text) => text.split('@').length - 1;
      const currentCount = countArroba(inputValue)
      if (currentCount < arrobaCount) {
        setSelectItemCount(selectItemCount - 1)
        setArrobaCount(arrobaCount)
        let newItemsSelected = [...itemsSelected]
        newItemsSelected = newItemsSelected.slice(0, -1)
        setItemsSelected([...newItemsSelected])
      }
      setArrobaCount(currentCount)
      if (currentCount > selectItemCount) {
        setContainsArroba(true)
      } else setContainsArroba(false)
    } else {
      setSelectItemCount(0)
      setItemsSelected([])
      setContainsArroba(false)
    }
  }, [inputValue])

  useEffect(() => {
    dispatch(
      getAgentById({
        idSelectedAgent: agentId,
        setUserData: setSelectedAgent,
        setlanguage,
      })
    );


  }, [agentId]);

  // useEffect(() => {
  //   const uuidV4Regex =
  //     /^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;

  //   if (!chatId || !uuidV4Regex.test(chatId)) {
  //     const new_id = uuidv4();
  //     navigate(`/admin/chat/${new_id}`);
  //   } else {
  //     dispatch(fetchByChat({ chatId: chatId }));
  //   }
  // }, [chatId]);

  useEffect(() => {
    if (currentChat.messages?.length > 0) {

      setMessages(currentChat.messages);
    }

  }, [currentChat]);

  useEffect(() => {
    const uuidV4Regex =
      /^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;

    if (chatId) {
      dispatch(fetchByChat({ chatId: chatId }));
    }
  }, [chatId, dispatch]);

  useEffect(() => {

    setAutoClear(currentChat?.autoClear)

  }, [currentChat])

  useEffect(() => {

    setSearchInWeb(currentChat?.searchInWeb)

  }, [currentChat?.searchInWeb])

  useEffect(() => {
    setTokenInput(0)
    setTokenOutput(0)
    setTimeToFinishResponse(0)
  }, [chatId])

  // Actualiza los estados cuando llega location.state
  useEffect(() => {
    if (location?.state?.rowId && location?.state?.selectedAgentState) {
      setInputValue(location.state.rowId);
      setSelectedAgent(location.state.selectedAgentState);
      setInitialChatTriggered(true);
    }
  }, [location.state]);

  // Ejecuta handleChat una vez, después de que los estados estén listos
  useEffect(() => {
    if (inputValue && selectedAgent && initialChatTriggered) {
      // handleChat({
      //   text: location?.state?.rowId,
      //   agent: location?.state?.selectedAgentState.name,
      //   agentId: location?.state?.selectedAgentState._id,
      //   file: filePayload,
      // });
      setInitialChatTriggered(false); // Para evitar múltiples ejecuciones
    }
  }, [location?.state]);

  useEffect(() => {
    // Función para actualizar el ancho de la ventana
    const handleResize = () => {
      setWindowWidth(window.innerWidth);
    };

    // Añadir el event listener para resize
    window.addEventListener("resize", handleResize);
    // Limpiar el event listener cuando el componente se desmonte
    return () => {
      window.removeEventListener("resize", handleResize);
    };
  }, []); // El efecto se ejecuta solo una vez cuando el componente se monta


  // useEffect(() => {
  //   document.title = `${t("facturaGPT")} - ${t("chat")} (${totalNotification > 99 ? "+99" : totalNotification})`;
  // }, [totalNotification]);


  // <PanelTemplate
  //   menuOpenChat={menuOpenChat}
  //   setMenuOpenChat={setMenuOpenChat}
  //   setSwiped={setSwiped}
  //   swiped={swiped}
  //   customContentTemplate={{
  //     width: "100vw",
  //   }}
  //   setSelectedFileS3={setSelectedFileS3}
  //   setFileNameS3={setFileNameS3}
  // >
  return (
    <div className={styles.chatSection}>
      <ChatMenu
        chatId={chatId}
        agentId={agentId}
        leftWidth={leftWidth}
        toggleMenu={toggleMenu}
        isMobile={isMobile}
        setShowNewAgent={setShowNewAgent}
        setSelectedAgent={setSelectedAgent}
        selectedAgent={selectedAgent}
        setIdSelectedAgent={setIdSelectedAgent}
        setMessages={setMessages}
        setChatAgentId={setChatAgentId}
        setShowDeleteChatsAgents={setShowDeleteChatsAgents}
        setSTypeDeleteChatsAgents={setSTypeDeleteChatsAgents}
        setSelectedChatAgentToDelete={setSelectedChatAgentToDelete}
        selectedChatAgentToDelete={selectedChatAgentToDelete}
        setChats={setChats}
        chats={chats}
        handleSendMessage={handleSendMessage}
        setNewChat={setNewChat}
        newChat={newChat}
        user={user}
      />
      {!isMobile && (
        <div
          style={{
            height: "100%",
            width: "8px",
            cursor: "ew-resize",
            marginLeft: "-8px"
            // background: "white",
          }}
          onMouseDown={handleMouseDown}
        ></div>
      )}
      <ChatBody
        handleSendMessage={handleSendMessage}
        user={user}
        isLoadBot={isLoadBot}
        windowWidth={windowWidth}
        showReply={showReply}
        setShowReply={setShowReply}
        handleChat={handleChat}
        messages={messages}
        setMessages={setMessages}
        inputValue={inputValue}
        setInputValue={setInputValue}
        setShowNewAgent={setShowNewAgent}
        setUserData={setUserData}
        setIdSelectedAgent={setIdSelectedAgent}
        setSelectedAgent={setSelectedAgent}
        selectedAgent={selectedAgent}
        userData={userData}
        setChatAgentId={setChatAgentId}
        chatId={chatId}
        autoClear={autoClear}
        setAutoClear={setAutoClear}
        tokenInput={tokenInput}
        tokenOutput={tokenOutput}
        timeToFinishResponse={timeToFinishResponse}
        finishedResponseBot={finishedResponseBot}
        setTokenInput={setTokenInput}
        setTokenOutput={setTokenOutput}
        setTimeToFinishResponse={setTimeToFinishResponse}
        showInfoMessage={showInfoMessage}
        setShowInfoMessage={setShowInfoMessage}
        newChat={newChat}
        searchInWeb={searchInWeb}
        setSearchInWeb={setSearchInWeb}
        setNewChat={setNewChat}
        filePayload={filePayload} setFilePayload={setFilePayload}
        setContainsArroba={setContainsArroba}
        containsArroba={containsArroba}
        handleSelectItem={handleSelectItem}
        agentId={agentId}
        setIsPaused={setIsPaused}
        currentChat={currentChat}
        setItemsSelected={setItemsSelected}
        itemsSelected={itemsSelected}

      />
      {showNewAgent && (
        <NewAgentComponent
          setShowNewAgent={setShowNewAgent}
          idSelectedAgent={idSelectedAgent}
          setUserData={setUserData}
          userData={userData}
          chatAgentId={chatAgentId}
          setSelectedAgent={setSelectedAgent}
        />
      )}

      {showCorporativeModal && (
        // <CorporativeModalText
        //   title={corporativeTitle}
        //   message={corporativeMessage}
        //   setState={setShowCorporativeModal}
        // />
        <SelectAgentModal
          setState={setShowCorporativeModal}
          setSelectedAgent={setSelectedAgent}

          selectedAgent={selectedAgent}
          userData={userData}
          setChatAgentId={setChatAgentId}
          chatId={chatId}
          autoClear={autoClear}
          setAutoClear={setAutoClear}
          setSearchInWeb={setSearchInWeb}
          searchInWeb={searchInWeb}
          currentChat={currentChat}
          tokenInput={tokenInput}
          tokenOutput={tokenOutput}
          timeToFinishResponse={timeToFinishResponse}
          newChat={newChat}
          setNewChat={setNewChat}
          filePayload={filePayload} setFilePayload={setFilePayload}
          setContainsArroba={setContainsArroba}
          containsArroba={containsArroba}
          handleSelectItem={handleSelectItem}
          setTokenInput={setTokenInput}
          setTokenOutput={setTokenOutput}
          setTimeToFinishResponse={setTimeToFinishResponse}


        />
      )}
      {showDeleteChatsAgents && (
        <DeleteChatAgents
          user={user}
          setDeleteChats={setShowDeleteChatsAgents}
          type={typeDeleteChatsAgents}
          selectedOption={selectedChatAgentToDelete}
          setChats={setChats}
          chats={chats}
        />
      )}
      {showNewContact && <NewBIll setShowNewBill={setShowNewContact} />}
    </div>
  );
  {/* </PanelTemplate> */ }
};

export default ChatView;





const HighlightedText = ({ text, annotations }) => {
  const [hoveredAnnotation, setHoveredAnnotation] = useState(null);
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });

  const handleMouseEnter = (annotation, event) => {
    setHoveredAnnotation(annotation);
    setMousePosition({ x: event.clientX, y: event.clientY });
  };

  const handleClick = (annotation) => {
    window.open(annotation.url_citation.url, '_blank');
  };

  if (!text || !annotations || annotations.length === 0) {
    return <div className={styles.highlightedTextContainer}>{text}</div>;
  }

  // Sort annotations by start_index
  const sortedAnnotations = [...annotations].sort((a, b) => a.start_index - b.start_index);

  let result = [];
  let lastIndex = 0;

  sortedAnnotations.forEach((annotation, i) => {
    const start = annotation.url_citation.start_index;
    const end = annotation.url_citation.end_index;
    // Fragmento a subrayar: desde lastIndex hasta start
    if (start > lastIndex) {
      const fragment = text.substring(lastIndex, start);
      result.push(
        <span
          key={`highlight-${i}`}
          className={styles.highlightedCitation}
          onMouseEnter={(e) => handleMouseEnter(annotation, e)}
          onMouseLeave={() => setHoveredAnnotation(null)}
          onClick={() => handleClick(annotation)}
        >
          {fragment}
        </span>
      );
    }
    // Saltar el texto de la referencia (no mostrarlo)
    lastIndex = end;
  });

  // Agregar el texto restante después del último annotation (si hay)
  if (lastIndex < text.length) {
    result.push(text.substring(lastIndex));
  }

  return (
    <p className={styles.highlightedTextContainer}>
      {result}
      {hoveredAnnotation && (
        <div
          className={styles.citationPopup}
          style={{
            position: 'fixed',
            left: `${mousePosition.x + 10}px`,
            top: `${mousePosition.y + 10}px`,
            zIndex: 1000
          }}
        >
          <b>{hoveredAnnotation.url_citation.title}</b>
          <a href={hoveredAnnotation.url_citation.url} target="_blank" rel="noopener noreferrer">
            {hoveredAnnotation.url_citation.url}
          </a>
        </div>
      )}
    </p>
  );
};

// VoiceRecorderWave: Componente de grabación y visualización de onda tipo WhatsApp
const VoiceRecorderWave = forwardRef(({ onSend, onCancel }, ref) => {
  const [recording, setRecording] = useState(false);
  const [audioUrl, setAudioUrl] = useState(null);
  const [audioBlob, setAudioBlob] = useState(null);
  const [samples, setSamples] = useState([]); // Array de amplitudes cada 0.25s
  const [mediaRecorder, setMediaRecorder] = useState(null);
  const [audioChunks, setAudioChunks] = useState([]);
  const [playing, setPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const audioRef = useRef(null);
  const analyserRef = useRef(null);
  const dataArrayRef = useRef([]);
  const animationRef = useRef(null);
  const [visualSamples, setVisualSamples] = useState([]); // Para visualización en tiempo real
  const [recordingTime, setRecordingTime] = useState(0);
  const [hoverBar, setHoverBar] = useState(null); // <-- Nuevo estado para hover
  const recordingRef = useRef(recording);
  const playingRef = useRef(playing);
  const audioUrlRef = useRef(audioUrl);

  // Iniciar grabación
  const startRecording = async () => {
    setSamples([]);
    setVisualSamples([]);
    setAudioUrl(null);
    setAudioBlob(null);
    setAudioChunks([]);
    setCurrentTime(0);
    setDuration(0);
    setPlaying(false);
    setRecordingTime(0);
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      const mediaRecorder = new window.MediaRecorder(stream);
      setMediaRecorder(mediaRecorder);
      let localChunks = [];
      mediaRecorder.ondataavailable = (e) => {
        if (e.data.size > 0) localChunks.push(e.data);
      };
      mediaRecorder.onstop = () => {
        const blob = new Blob(localChunks, { type: "audio/webm" });
        setAudioBlob(blob);
        setAudioUrl(URL.createObjectURL(blob));
        setDuration(blob.duration); // Se actualizará al cargar el audio
      };
      // Web Audio API para analizar amplitud
      const audioCtx = new (window.AudioContext || window.webkitAudioContext)();
      const source = audioCtx.createMediaStreamSource(stream);
      const analyser = audioCtx.createAnalyser();
      analyser.fftSize = 2048;
      source.connect(analyser);
      analyserRef.current = analyser;
      dataArrayRef.current = new Uint8Array(analyser.frequencyBinCount);
      let lastSampleTime = 0;
      let tempSamples = [];
      let tempMax = 0;
      let startTimestamp = Date.now();
      // Animación para capturar amplitud cada 0.25s
      const capture = () => {
        analyser.getByteTimeDomainData(dataArrayRef.current);
        // Calcular amplitud máxima en la ventana
        const max = Math.max(...dataArrayRef.current.map(v => Math.abs(v - 128)));
        // Escalar la amplitud para que sea más visible (tipo WhatsApp)
        const scaled = Math.min(1, max / 64); // 0-1, 64 es un valor empírico para "exagerar"
        tempMax = Math.max(tempMax, scaled);
        const now = Date.now();
        if (now - lastSampleTime >= 250) { // 0.25s
          tempSamples.push(tempMax);
          setVisualSamples([...tempSamples]);
          tempMax = 0;
          lastSampleTime = now;
        }
        if (mediaRecorder.state === "recording") {
          setRecordingTime(((now - startTimestamp) / 1000));
          animationRef.current = requestAnimationFrame(capture);
        } else {
          setSamples([...tempSamples]);
        }
      };
      mediaRecorder.onstart = () => {
        setRecording(true);
        animationRef.current = requestAnimationFrame(capture);
      };
      mediaRecorder.onstop = () => {
        setRecording(false);
        cancelAnimationFrame(animationRef.current);
        setSamples([...tempSamples]);
        setVisualSamples([...tempSamples]);
        stream.getTracks().forEach((track) => track.stop());
        const blob = new Blob(localChunks, { type: "audio/webm" });
        setAudioBlob(blob);
        setAudioUrl(URL.createObjectURL(blob));
      };
      mediaRecorder.start();
    } catch (err) {
      alert("No se pudo acceder al micrófono");
      setRecording(false);
    }
  };

  // Detener grabación
  const stopRecording = () => {
    if (mediaRecorder && mediaRecorder.state === "recording") {
      mediaRecorder.stop();
    }
  };

  // Borrar grabación
  const handleCancel = () => {
    setAudioUrl(null);
    setAudioBlob(null);
    setSamples([]);
    setVisualSamples([]);
    setAudioChunks([]);
    setRecording(false);
    setPlaying(false);
    setCurrentTime(0);
    setDuration(0);
    if (onCancel) onCancel();
  };

  // Reproducir audio
  const handlePlay = () => {
    if (!audioUrl) return;
    setPlaying(true);
    if (audioRef.current) {
      audioRef.current.currentTime = 0;
      audioRef.current.play();
    }
  };
  const handlePause = () => {
    setPlaying(false);
    if (audioRef.current) {
      audioRef.current.pause();
    }
  };

  useEffect(() => {
    if (!audioRef.current) return;
    const audio = audioRef.current;
    const onEnded = () => {
      setPlaying(false);
      setCurrentTime(0);
    };
    const onTimeUpdate = () => {
      setCurrentTime(audio.currentTime);
    };
    const onLoadedMetadata = () => {
      // Fix para blobs: si la duración es Infinity o 0, forzar seek para obtener la duración real
      if (!isFinite(audio.duration) || audio.duration === 0) {
        const fixDuration = () => {
          if (isFinite(audio.duration) && audio.duration > 0) {
            setDuration(audio.duration);
            audio.removeEventListener('timeupdate', fixDuration);
            audio.currentTime = 0; // Opcional: volver al inicio
          }
        };
        audio.addEventListener('timeupdate', fixDuration);
        audio.currentTime = 1e101;
      } else {
        setDuration(audio.duration);
      }
    };
    audio.addEventListener("ended", onEnded);
    audio.addEventListener("timeupdate", onTimeUpdate);
    audio.addEventListener("loadedmetadata", onLoadedMetadata);
    return () => {
      audio.removeEventListener("ended", onEnded);
      audio.removeEventListener("timeupdate", onTimeUpdate);
      audio.removeEventListener("loadedmetadata", onLoadedMetadata);
    };
  }, [audioUrl]);

  // Visualización de barras
  const bars = audioUrl ? samples : visualSamples;
  // Barra activa: calcula el índice de barra según currentTime y duración
  let currentBar = 0;
  if (audioUrl && duration > 0 && bars.length > 0) {
    currentBar = Math.floor((currentTime / duration) * bars.length);
    if (currentBar < 0) currentBar = 0;
    if (currentBar > bars.length - 1) currentBar = bars.length - 1;
  }

  // Fuerza re-render en cada frame de reproducción para animar la onda
  useEffect(() => {
    let raf;
    if (playing) {
      const update = () => {
        setCurrentTime(audioRef.current.currentTime);
        raf = requestAnimationFrame(update);
      };
      raf = requestAnimationFrame(update);
    }
    return () => raf && cancelAnimationFrame(raf);
  }, [playing]);

  // Click en barra (scrubbing)
  const handleBarClick = (i) => {
    if (!audioRef.current || !duration || !audioUrl) return;
    const newTime = (i / bars.length) * duration;
    audioRef.current.currentTime = newTime;
    setCurrentTime(newTime);
    // Si está en pausa, fuerza un re-render para actualizar la onda
    if (!playing) {
      setTimeout(() => setCurrentTime(audioRef.current.currentTime), 10);
    } else {
      setPlaying(true);
      audioRef.current.play();
    }
  };

  // Formatear segundos a mm:ss
  const formatTime = (s) => {
    if (!isFinite(s) || isNaN(s) || s < 0) return "00:00";
    const m = Math.floor(s / 60);
    const sec = Math.floor(s % 60);
    return `${m.toString().padStart(2, '0')}:${sec.toString().padStart(2, '0')}`;
  };

  useEffect(() => {
    startRecording()
  }, [])
  const audioBlobRef = useRef(null);
  const samplesRef = useRef([]);

  const audioBlobReadyRef = useRef(null);

  useEffect(() => {
    if (audioBlob && audioBlobReadyRef.current) {
      audioBlobReadyRef.current(audioBlob);
      audioBlobReadyRef.current = null;
    }
  }, [audioBlob]);
  useEffect(() => {
    audioBlobRef.current = audioBlob;
    samplesRef.current = samples;
  }, [audioBlob, samples]);


  useEffect(() => {
    recordingRef.current = recording;
  }, [recording]);

  useEffect(() => {
    playingRef.current = playing;
  }, [playing]);

  useEffect(() => {
    audioUrlRef.current = audioUrl;
  }, [audioUrl]);
  // Exponer métodos con useImperativeHandle
  useImperativeHandle(ref, () => ({
    startRecording,
    stopRecording,
    handlePlay,
    handlePause,
    handleCancel,
    sendRecording: async () => {
      // Si ya existe el blob, enviarlo de inmediato
      if (audioBlobRef.current) {
        onSend && onSend({ audioBlob: audioBlobRef.current, samples: samplesRef.current });
        return;
      }

      // Si no, esperar a que se genere
      await new Promise((resolve) => {
        audioBlobReadyRef.current = resolve;
      });

      onSend && onSend({ audioBlob: audioBlobRef.current, samples: samplesRef.current });
    },

    isRecording: () => recordingRef.current,
    isPlaying: () => playingRef.current,
    hasAudio: () => !!audioUrlRef.current,
  }));
  return (
    <div className={styles.chatRecorder}>
      <div className={styles.chatRecorderPlay}>
        {/* Play/Pause */}
        {/* {audioUrl && (
          playing ? (
            <button onClick={handlePause} title="Pausar">⏸️</button>
          ) : (
            <button onClick={handlePlay} title="Reproducir">▶️</button>
          )
        )}
        
        {!audioUrl && !recording && (
          <button onClick={startRecording} title="Grabar">🎤</button>
        )}
        {recording && (
          <button onClick={stopRecording} title="Detener">⏹️</button>
        )}
        {(audioUrl || recording) && (
          <button onClick={handleCancel} title="Borrar">🗑️</button>
        )}
        {audioUrl && (
          <button
            onClick={() =>{
              onSend && onSend({ audioBlob, samples })
            }}
            title="Enviar"
            className={styles.chatRecorderPlayButton}
          >
            📤
          </button>
        )} */}
        {/* Duración */}
        {/* {audioUrl && (
          <span style={{ fontSize: 12, color: "#888" }}>
            {formatTime(duration)}
          </span>
        )} */}
        <audio ref={audioRef} src={audioUrl || undefined} style={{ display: "none" }} />
      </div>
      {/* Barras de onda */}
      <div className={styles.chatRecorderBars}>
        {bars.map((amp, i) => {
          let color = "#bbb";
          // Marcar de verde desde el inicio hasta la barra actual (incluida)
          if (audioUrl && duration > 0 && i <= currentBar) color = "rgb(16 163 127)";
          if (hoverBar === i) color = "#81c784";
          return (
            <div
              key={i}
              style={{
                width: 6,
                height: Math.max(amp * 40, 4),
                background: color,
                borderRadius: 2,
                transition: "background 0.1s, height 0.1s",
              }}
              onClick={() => handleBarClick(i)}
              onMouseEnter={() => setHoverBar(i)}
              onMouseLeave={() => setHoverBar(null)}
            />
          );
        })}
      </div>
      {/* Mostrar segundos grabados o duración total */}
      <div className={styles.chatRecorderBarsBar}>
        {recording && !audioUrl && (
          <span>{formatTime(recordingTime)}</span>
        )}
        {/* {!recording && audioUrl && (
          <span>
            Duración: {formatTime(isFinite(duration) && !isNaN(duration) && duration > 0 ? duration : (audioRef.current && !isNaN(audioRef.current.duration) && isFinite(audioRef.current.duration) && audioRef.current.duration > 0 ? audioRef.current.duration : 0))}
          </span>
        )} */}
        {audioUrl && (
          <span style={{ marginLeft: 8 }}>
            {formatTime(currentTime)} / {formatTime(isFinite(duration) && !isNaN(duration) && duration > 0 ? duration : (audioRef.current && !isNaN(audioRef.current.duration) && isFinite(audioRef.current.duration) && audioRef.current.duration > 0 ? audioRef.current.duration : 0))}
          </span>
        )}
      </div>
    </div>
  );
});

// Componente para mostrar el mensaje de voz en el chat
const VoiceMessageBubble = ({ audioBlob, samples }) => {
  // Si no hay audioBlob o samples válidos, muestra un mensaje de error
  if (!audioBlob || !samples || !Array.isArray(samples) || samples.length === 0) {
    return (
      <div style={{ padding: 16, color: '#888', fontStyle: 'italic', background: '#f8f8f8', borderRadius: 8, margin: '12px 0' }}>
        No hay audio para reproducir o los datos de la onda no están disponibles.
      </div>
    );
  }

  const [playing, setPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [hoverBar, setHoverBar] = useState(null);

  // Convertir el string base64 de vuelta a Blob
  const createBlobFromBase64 = (base64String) => {
    try {
      // Verificar que el string no esté vacío
      if (!base64String || typeof base64String !== 'string') {
        console.error('Invalid base64 string:', base64String);
        return null;
      }

      // Limpiar el string de posibles caracteres extra
      const cleanBase64 = base64String.replace(/^data:audio\/[^;]+;base64,/, '');

      // Verificar que el string sea válido base64
      if (!/^[A-Za-z0-9+/]*={0,2}$/.test(cleanBase64)) {
        console.error('Invalid base64 format');
        return null;
      }

      // Convertir el string base64 a un array de bytes
      const byteCharacters = atob(cleanBase64);
      const byteNumbers = new Array(byteCharacters.length);
      for (let i = 0; i < byteCharacters.length; i++) {
        byteNumbers[i] = byteCharacters.charCodeAt(i);
      }
      const byteArray = new Uint8Array(byteNumbers);

      // Crear el Blob
      return new Blob([byteArray], { type: 'audio/webm' });
    } catch (error) {
      console.error('Error converting base64 to Blob:', error);
      return null;
    }
  };

  const blob = createBlobFromBase64(audioBlob);


  // Si no se pudo crear el blob, mostrar error
  if (!blob) {
    return (
      <div style={{ padding: 16, color: '#ff6b6b', fontStyle: 'italic', background: '#fff5f5', borderRadius: 8, margin: '12px 0' }}>
        Error: No se pudo procesar el audio. Verifica que los datos sean válidos.
      </div>
    );
  }

  const audioUrl = useRef(blob ? URL.createObjectURL(blob) : null);
  const audioRef = useRef(null);

  useEffect(() => {
    if (!audioRef.current) return;
    const audio = audioRef.current;
    const onEnded = () => {
      setPlaying(false);
      setCurrentTime(0);
    };
    const onTimeUpdate = () => {
      setCurrentTime(audio.currentTime);
    };
    const onLoadedMetadata = () => {
      // Fix para blobs: si la duración es Infinity o 0, forzar seek para obtener la duración real
      if (!isFinite(audio.duration) || audio.duration === 0) {
        const fixDuration = () => {
          if (isFinite(audio.duration) && audio.duration > 0) {
            setDuration(audio.duration);
            audio.removeEventListener('timeupdate', fixDuration);
            audio.currentTime = 0; // Opcional: volver al inicio
          }
        };
        audio.addEventListener('timeupdate', fixDuration);
        audio.currentTime = 1e101;
      } else {
        setDuration(audio.duration);
      }
    };
    audio.addEventListener("ended", onEnded);
    audio.addEventListener("timeupdate", onTimeUpdate);
    audio.addEventListener("loadedmetadata", onLoadedMetadata);
    return () => {
      audio.removeEventListener("ended", onEnded);
      audio.removeEventListener("timeupdate", onTimeUpdate);
      audio.removeEventListener("loadedmetadata", onLoadedMetadata);
    };
  }, [audioBlob]);

  // Forzar re-render en cada frame de reproducción para animar la onda
  useEffect(() => {
    let raf;
    if (playing) {
      const update = () => {
        setCurrentTime(audioRef.current.currentTime);
        raf = requestAnimationFrame(update);
      };
      raf = requestAnimationFrame(update);
    }
    return () => raf && cancelAnimationFrame(raf);
  }, [playing]);

  const handlePlay = () => {
    setPlaying(true);
    audioRef.current.currentTime = 0;
    audioRef.current.play();
  };
  const handlePause = () => {
    setPlaying(false);
    audioRef.current.pause();
  };

  // Formatear segundos a mm:ss
  const formatTime = (s) => {
    const m = Math.floor(s / 60);
    const sec = Math.floor(s % 60);
    return `${m.toString().padStart(2, '0')}:${sec.toString().padStart(2, '0')}`;
  };

  // Barra activa
  let currentBar = 0;
  if (duration > 0 && samples.length > 0) {
    currentBar = Math.floor((currentTime / duration) * samples.length);
    if (currentBar < 0) currentBar = 0;
    if (currentBar > samples.length - 1) currentBar = samples.length - 1;
  }

  // Click en barra (scrubbing)
  const handleBarClick = (i) => {
    if (!audioRef.current || !duration || !samples.length) return;
    const newTime = (i / samples.length) * duration;
    audioRef.current.currentTime = newTime;
    setCurrentTime(newTime);
    if (!playing) {
      setTimeout(() => setCurrentTime(audioRef.current.currentTime), 10);
    } else {
      setPlaying(true);
      audioRef.current.play();
    }
  };

  return (
    <div style={{ display: "flex", alignItems: "center", gap: 8, margin: "12px 0" }}>
      {playing ? (
        <button onClick={handlePause} title="Pausar" style={{ background: 'none', border: 'none', outline: 'none', cursor: 'pointer' }}>⏸️</button>
      ) : (
        <button onClick={handlePlay} title="Reproducir" style={{ background: 'none', border: 'none', outline: 'none', cursor: 'pointer' }}>▶️</button>
      )}
      <div style={{ display: "flex", alignItems: "flex-end", height: 32, gap: 2, cursor: 'pointer', userSelect: 'none' }}>
        {samples.map((amp, i) => {
          let color = "#bbb";
          if (i <= currentBar) color = "#4caf50";
          if (hoverBar === i) color = "#81c784";
          return (
            <div
              key={i}
              style={{
                width: 4,
                height: Math.max(amp * 32, 4),
                background: color,
                borderRadius: 2,
                transition: "background 0.1s, height 0.1s",
              }}
              onClick={() => handleBarClick(i)}
              onMouseEnter={() => setHoverBar(i)}
              onMouseLeave={() => setHoverBar(null)}
            />
          );
        })}
      </div>
      <span style={{ fontSize: 12, color: "#888", minWidth: 70, textAlign: 'right' }}>
        {formatTime(currentTime)} / {formatTime(duration)}
      </span>
      <audio ref={audioRef} src={audioUrl.current || undefined} style={{ display: "none" }} />
    </div>
  );
};



const ViewerContainer = ({ message }) => {
  const navigate = useNavigate()

  const data = message.text?.data || {}
  const type = message.text?.type || null

  const items = [
    {
      label: 'Categoría',
      value: 'Categoría'
    },
  ]

  const Tags = ({ items }) => {
    return (
      <div className={styles.viewerContainerTags}>
        {items.map((item, index) => (
          <div
            key={index}
            className={styles.viewerContainerTagsItem}
          >
            {item.label}

            <IconDelete />
          </div>
        ))}
      </div>
    )
  }


  const [title, setTitle] = useState("")

  useEffect(() => {
    let text = ""
    if (type === 'docs') {
      text = "Buscar un nuevo documento"
    } else if (type === 'assets') {
      text = "Buscar un nuevo activo"
    } else if (type === 'contacts') {
      text = "Buscar un nuevo contacto"
    } else if (type === 'agents') {
      text = "Buscar un nuevo agente"
    }

    setTitle(text)
  }, [type])

  const [viewMore, setViewMore] = useState(false)

  const onViewMore = () => {
    setViewMore(!viewMore)
  }

  const onClick = () => {
    if (type === 'docs') {
      navigate(`/admin/docs/${data._id}`)
    } else if (type === 'assets') {
      navigate(`/admin/assets/${data._id}`)
    } else if (type === 'contacts') {
      navigate(`/admin/contacts/${data._id}`)
    } else if (type === 'agents') {
      navigate(`/admin/agents/${data._id}`)
    }
  }

  return (
    <div className={styles.viewerSection}>
      <div className={styles.viewerContainerSearch}>
        <p>
          {title}
        </p>
        <div>
          <IconSearch />
          <input type="text" placeholder={title} />
        </div>
      </div>
      {type === 'docs' ? (
        <div className={styles.viewerContainer} onClick={onClick}>
          <div className={styles.viewerContainerHeader}>
            <div className={styles.viewerContainerAvatar}>
              ABC
            </div>
            <div className={styles.viewerContainerInfo}>
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 10 }}>
                <b>
                  {data.title || 'Titulo del documento'}
                </b>
                <div className={styles.viewerContainerStatus}>
                  {true ? (
                    <label>
                      aceptado
                    </label>
                  ) : (
                    <label>

                      no aceptado
                    </label>
                  )}
                </div>

              </div>
              <div className={styles.viewerContainerStats}>
                <label>
                  999kb
                </label>
                <label>
                  Categoría
                </label>
                <label>
                  Concepto
                </label>
              </div>
              <span style={{ display: 'block' }}>/location</span>
              <Tags items={items} />
              <div className={styles.viewerContainerButtons}>
                <button>
                  <IconView />
                  Ver
                </button>
                <button className={styles.active}>
                  <IconLock />
                  Aprobar
                </button>
                <button>
                  <div className={styles.viewerContainerButtonsDot} />
                  Pagado
                </button>

              </div>
            </div>
          </div>
          <div className={styles.viewerContainerActions}>
            {viewMore && (
              <div>
                <button>
                  <IconSend />
                </button>
                <button>
                  <IconTag />
                </button>
                <button>
                  <IconEmail />
                </button>
              </div>
            )}
            {viewMore && (
              <>
                <button>
                  <IconPrint />
                </button>
                <button>
                  <IconCopy />
                </button>
                <button>
                  <IconDownload />
                </button>
                <button>
                  <IconShare />
                </button>
                <button>
                  <IconAutomate />
                </button>
              </>
            )}
            <button className={styles.second}>
              <IconEdit />
            </button>
            <button
              className={styles.second}
              onClick={onViewMore}
            >
              <IconPlus />
            </button>
          </div>
        </div>
      ) : type === 'assets' ? (
        <div className={styles.viewerContainer} onClick={onClick}>
          <div className={styles.viewerContainerHeader}>
            <div className={styles.viewerContainerAvatar}>

            </div>
            <div className={styles.viewerContainerInfo}>
              <b>
                {data.title || 'Nombre del activo'}
              </b>
              <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                <span>
                  {data.text || 'Tipo de activo'}
                </span>
                <span>
                  {data.text || 'Tipo de categoria'}
                </span>
                <span>
                  {data.text || 'Código'}
                </span>
              </div>
              <span>
                {data.id || 'Descripción'}
              </span>
              <div className={styles.viewerContainerButtons}>
                <button>
                  <IconView />
                  Ver
                </button>
                <Tags items={items} />
              </div>
            </div>
          </div>
          <div className={styles.viewerContainerActions}>
            <button>
              <IconAttach />
            </button>
            <button>
              <IconTag />
            </button>
            <button>
              <IconLocation />
            </button>
            <button className={styles.second}>
              <IconEdit />
            </button>
            <button className={styles.second}>
              <IconPlus />
            </button>
          </div>
        </div>
      ) : type === 'contacts' ? (
        <div className={styles.viewerContainer} onClick={onClick}>
          <div className={styles.viewerContainerHeader}>
            <div className={styles.viewerContainerAvatar}>

            </div>
            <div className={styles.viewerContainerInfo}>
              <b>
                {data.title || 'Nombre del contacto'}
              </b>
              <p>
                {data.text || 'Tipo de contacto'}
              </p>
              <span>
                {data.id || 'Número Fiscal'}
              </span>
              <span>
                {data.id || 'Email address, Zip code, etc.'}
              </span>
              <div className={styles.viewerContainerButtons}>
                <button>
                  <IconView />
                  Ver
                </button>
                <Tags items={items} />
              </div>
            </div>
          </div>
          <div className={styles.viewerContainerActions}>
            {viewMore && (
              <>
                <button>
                  <IconAttach />
                </button>
                <button>
                  <IconTag />
                </button>
                <button>
                  <IconWorld />
                </button>
              </>
            )}
            {!viewMore && (
              <>
                <button>
                  <IconView />
                </button>
                <button>
                  <IconPhone />
                </button>
                <button>
                  <IconEmail />
                </button>
              </>
            )}
            <button className={styles.second}>
              <IconEdit />
            </button>
            <button
              className={styles.second}
              onClick={onViewMore}
            >
              <IconPlus />
            </button>
          </div>
        </div>
      ) : type === 'agents' ? (
        <div className={styles.viewerContainer} onClick={onClick}>
          <div className={styles.viewerContainerHeader}>

            <div className={styles.viewerContainerAvatar}>
              <IconAgent />
            </div>
            <div className={styles.viewerContainerInfo}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                <b>
                  Nombre del agente
                </b>
                <div className={styles.viewerContainerLabel}>
                  <div>
                    5 Resp.
                    <IconClock />
                  </div>
                  <div>
                    5
                    <IconAutomate />
                  </div>
                </div>
              </div>
              <span>
                Publico, privado, clave: *** asd
              </span>
              <span>
                Descripción del agente
              </span>
              <Tags items={items} />

              <div className={styles.viewerContainerLabelBottom}>
                Aythen
                <IconStar />
                <IconField />
                <span>
                  Hace un año
                </span>
              </div>
            </div>
          </div>
          <div className={styles.viewerContainerActions}>

            {!viewMore && (
              <>
                <button>
                  <IconAgent />
                </button>
                <button>
                  <IconChat />
                </button>
                <button>
                  <IconShare />
                </button>
              </>
            )}
            <button className={styles.second}>
              <IconEdit />
            </button>
            <button
              className={styles.second}
              onClick={onViewMore}
            >
              <IconPlus />
            </button>
          </div>
        </div>
      ) : null}

    </div>
  );
};