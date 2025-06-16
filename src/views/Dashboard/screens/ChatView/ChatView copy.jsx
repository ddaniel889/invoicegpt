import styles from "./ChatView.module.css";
import { useRef, useEffect } from "react";
import { format, isToday, isYesterday } from "date-fns";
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
import arrowUp from "../../assets/arrowUp.svg";
import pauseIcon from "../../assets/PauseIcon.svg";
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

import { setShowAutomation } from "@src/slices/userSlices";
import { clearCurrentChat } from "@src/slices/chatSlices";
import useFocusShortcut from "../../../../utils/useFocusShortcut.js";
import ChatTags from "./ChatTags/ChatTags.jsx";
import mermaid from "mermaid";
import { formatAgoDate } from "../../../../utils/agoDateUtil.js";
import AutomateDataComponent from "../../components/Automate/utils/automatesJson.js";

import DynamicTable from "../../components/DynamicTable/DynamicTable.jsx";
// Inicializar mermaid
mermaid.initialize({
  startOnLoad: true,
  theme: "default",
  securityLevel: "loose",
});
import FloatingMenu from "../../components/FloatingMenu/FloatingMenu.jsx";
import NewAgentComponent from "../../components/NewAgentComponent/NewAgentComponent.jsx";
import { getAgents } from "../../../../actions/agents.js";
import { getAutomatesByIds } from "../../../../actions/automate.js";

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


import { ReactComponent as IconOpenAI } from "../../assets/icon-openai.svg";
import { ReactComponent as IconAutomate } from "../../assets/icon-automate.svg";
import { ReactComponent as IconVerify } from "../../assets/icon-verify.svg";
import { ReactComponent as IconStar } from "../../assets/icon-star.svg";
import { ReactComponent as IconAttach } from "../../assets/icon-attach.svg";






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
  setNewChat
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
    setSelectedChatAgentToDelete(chatId?.chat);

    setShowDeleteChatsAgents(true);
    setSTypeDeleteChatsAgents("chats");
    // dispatch(deleteChat({ chatId }));
    // await dispatch(deleteChat({ chatId }));
    // setSelectedOption(false);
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

  const user = localStorage.getItem("user");
  const userJson = JSON.parse(user);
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
    .filter((chat) => chat?.agent === selectedAgent?.name)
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
                      chat.agent === selectedAgent.name &&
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
                                sortChat[0]?.filter((chat) => chat.agent === agent?.name)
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
                                sortChat[0]?.filter((chat) => chat.agent === agent?.name)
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
                <li
                  onClick={() => {
                    if (selectedAgent) {
                      handleTogglePinned(
                        selectedAgent._id,
                        selectedAgent.pinned
                      );
                      setSelectedAgent((prev) => ({
                        ...prev,
                        pinned: !prev.pinned,
                      }));
                    } else {
                      handleTogglePinned(
                        selectedOption.agent._id,
                        selectedOption.agent?.pinned
                      );
                    }
                    // setSelectedAgent(null);
                    setSelectedOption(null);
                  }}
                >
                  {selectedAgent
                    ? selectedAgent.pinned
                      ? `${t("unpin")} `
                      : `${t("pin")} `
                    : selectedOption.agent?.pinned
                      ? `${t("unpin")} `
                      : `${t("pin")} `}
                  {t("agent")}
                </li>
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
              </>
            ) : (
              <>
                <li onClick={() => handleDeleteMessage(selectedOption)}>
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
      </div>
      <div className={styles.communitiContainer}>
        <button onClick={(e) => {
          e.stopPropagation()
          setShowExplore(true)
        }} className={styles.communiti}>
          <ExploreCommunitiIcon /> {t("exploreCommunity")}
        </button>
      </div>
      {showExplore && (
        <ExploreCommuniti setShowExplore={setShowExplore} />
      )}
    </div>
  );
};

export const ChatBody = ({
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
  agentId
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
  const [scrollTop, setScrollTop] = useState(0);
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

  const [muted, setMuted] = useState(false)

  const handleToggleSound = () => {
    const current = localStorage.getItem("mutedSound");

    // Convertir el valor actual a booleano (puede ser null, "true" o "false")
    const isMuted = current === "true";
    setMuted(isMuted)
    // Invertir el valor
    const newValue = !isMuted;

    // Guardarlo como string
    localStorage.setItem("mutedSound", newValue.toString());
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
  const [groupedMessages, setGroupedMessages] = useState({});


  useEffect(() => {
    if (newChat) {
      setNewChat(false)
      setGroupedMessages("")
    } else {
      // Agrupar los mensajes siempre que cambie el estado de `messages`
      const grouped = messages?.reduce((acc, message) => {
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
      if (messageContainerRef.current) {
        messageContainerRef.current.scrollTop =
          messageContainerRef.current.scrollHeight;
      }

      setGroupedMessages(grouped); // Actualizar el estado de los mensajes agrupados
    }
  }, [messages]); // Solo se ejecuta cuando cambian los mensajes


  useEffect(() => {

    if (messageContainerRef.current) {
      messageContainerRef.current.scrollTop =
        messageContainerRef.current.scrollHeight;
    }
  }, [groupedMessages]);

  const restartLastMessageFn = async () => {
    setAutoClear((prev) => !prev)
    const res = await dispatch(restartLastMessage({ chatId }));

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
    }


    updatedEvents[1].data = {
      id: auto.id,
      name: auto.inputValue,
      type: auto.type,
      timestamp: auto.createdAt
    }

    updatedEvents[2].data = {
      parameters: 10,
      type: null
    }


    const index = automations.findIndex(item => item._id === auto._id)
    if (index !== -1) {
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
                    if (text === 'data-error') {
                      setIsDropping(false)
                      setIsDragging(false)
                      reader.cancel();
                      setLoadingStates(prev => Array(6).fill(undefined));

                      return false
                    }

                    if (text === 'loaded' && loadStates[0] === false) {
                      loadStates[0] = true

                      setLoadingStates(prev => {
                        const newStates = [...prev];
                        newStates[0] = 'active';
                        return newStates;
                      });

                      setLoadingStates(prev => {
                        const newStates = [...prev];
                        newStates[1] = 'pending';
                        return newStates;
                      });

                      setTimeout(() => {
                        setLoadingStates(prev => {
                          const newStates = [...prev];
                          newStates[1] = 'active';
                          return newStates;
                        });
                      }, 2000);
                    } else if (text === 'data-processed' && loadStates[1] === false) {
                      loadStates[1] = true

                      setLoadingStates(prev => {
                        const newStates = [...prev];
                        newStates[3] = 'active';
                        return newStates;
                      });

                      setLoadingStates(prev => {
                        const newStates = [...prev];
                        newStates[4] = 'pending';
                        return newStates;
                      });

                      if (loadStates[2] === false) {
                        setLoadingStates(prev => {
                          const newStates = [...prev];
                          newStates[5] = 'pending';
                          return newStates;
                        });
                      }

                      setLoadingStates(prev => {
                        const newStates = [...prev];
                        newStates[4] = 'active';
                        return newStates;
                      });

                    } else if (text === 'data-finished' && loadStates[2] === false) {
                      loadStates[2] = true

                      setLoadingStates(prev => {
                        const newStates = [...prev];
                        newStates[5] = 'active';
                        return newStates;
                      });


                      console.log('diff', diff)
                      setProcessingTime(Math.abs(diff / 1000))

                      setTimeout(() => {
                        setLoadingStates(prev => {
                          return Array(prev.length).fill(undefined);
                        });

                        setIsDropping(false)
                        setIsDragging(false)

                        setMessages(prev => {
                          const newMessages = [...prev, {
                            type: 'bot',
                            // text: 'Hola',
                            isAutomate: true,
                            text: updatedEvents,
                            timestamp: new Date().toISOString()

                          }];

                          return newMessages;
                        })
                      }, 4000);
                    }
                  } else if (type === "automate") {
                    setLoadingStates(prev => {
                      const newStates = [...prev];
                      newStates[2] = 'active';
                      return newStates;
                    });

                    setLoadingStates(prev => {
                      const newStates = [...prev];
                      newStates[3] = 'pending';
                      return newStates;
                    });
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
    title: 'Se esta procesando el archivo',
    description: '{size} - {name}',
    type: 'upload',
    data: {
      size: null,
      name: null,
      extension: null
    }
  }, {
    title: 'Leyendo la automatización de -',
    description: 'fue creada hace {timestamp} días',
    type: 'automate',
    data: {
      id: null,
      name: null,
      type: null,
      timestamp: null
    }
  }, {
    title: 'Extrayendo información con IA',
    description: '{parameters} parámetros detectados',
    type: 'extract',
    data: {
      parameters: null,
      type: null
    }
  }, {
    title: 'Importando información',
    description: '{contacts} contactos - {actives} activos - {documents} documento',
    type: 'import',
    data: {
      contacts: null,
      actives: null,
      documents: null
    }
  }, {
    title: 'Generando reporte',
    description: '{percentage}% de la información fue procesada',
    type: 'report',
    data: null
  }, {
    title: 'Completando auatomatización',
    description: 'Error {error}',
    type: 'api',
    data: null
  }])



  const renderDescription = (event) => {
    const { description, data } = event;
    if (!description) return '';


    // Use regex to find all matches of {something} pattern
    const matches = description.match(/\{([^}]+)\}/g) || [];
    const parameters = matches.map(match => match.slice(1, -1));

    if (parameters.length === 0) {
      return description;
    }

    let result = description;

    // Replace each parameter with its value from data
    for (const param of parameters) {
      if (typeof data === 'string' && data !== null) {
        // If data is a string, use it directly for all replacements
        result = result.replace(new RegExp(`\\{${param}\\}`, 'g'), data);
      } else if (data && typeof data === 'object' && data[param] !== undefined) {
        // If data is an object, use the value from the matching property
        result = result.replace(new RegExp(`\\{${param}\\}`, 'g'), data[param]);
      }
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
        console.log('1111')
        setShouldRenderActions(!inputValue && noMessages);
      } else {
        console.log('222')
        setShouldRenderActions(true);
      }
    } else {
      console.log('333')
      setShouldRenderActions(false);
    }
    // }, [isAgentPopup, windowWidth, inputValue, messages]);
  }, [isAgentPopup, windowWidth, inputValue]);




  const [showReply, setShowReply] = useState(false);
  // const [replyText, setReplyText] = useState("");




  return (
    <>
      {/* {JSON.stringify(selectedAgent)} */}
      <div
        ref={dragContainerRef}
        className={`${styles.messageDrag} ${!isDragging && styles.hidden}`}
        // className={`${styles.messageDrag} ${isDragging && styles.hidden}`}
        onDragEnter={handleDragEnter}
        onDragLeave={handleDragLeave}
        onDragOver={handleDragOver}

      >
        <div className={styles.messageDragContainer}>
          {/* {JSON.stringify(loadingStates)} */}
          {automations.length > 0 && (
            <div

              className={`${styles.messageDragAgent} ${automations.length <= 4 ? styles.big : ''} ${(loadingStates.some(state => state === 'pending') && loadingStates.every(state => state !== 'active')) ? styles.loadingMessage : ((loadingStates.length > 0) && loadingStates.every(state => state === 'active')) ? styles.loadedAgent : ''}`}
            // onMouseEnter={() => setIsHovering(true)}
            // onMouseLeave={() => setIsHovering(false)}
            >
              {/* {JSON.stringify(loadingStates)} */}
              {automations.map((auto, index) => (
                <div
                  key={index}
                  className={styles.messageDragAgentItem}
                  data-automate-type={auto.type}
                  data-automate-name={auto.name}
                  onDrop={(e) => handleDrop(e, auto)}
                // onDragEnter={(e) => {
                //   e.preventDefault();
                //   e.stopPropagation();
                //   if (dragTimeoutRef.current) {
                //     clearTimeout(dragTimeoutRef.current);
                //   }
                // }}
                // onDragLeave={(e) => {
                //   e.preventDefault();
                //   e.stopPropagation();
                //   dragTimeoutRef.current = setTimeout(() => {
                //   }, 50);
                // }}
                >
                  {/* {JSON.stringify(auto)} */}
                  <button
                    className={styles.messageDragAgentItemClose}
                    onClick={() => {
                      setLoadingStates([]);
                      setIsDropping(false)
                      setIsDragging(false)
                    }}
                  >
                    Cancelar
                  </button>
                  <div
                    className={styles.messageDragAgentItemHeader}
                    onClick={() => {
                      dispatch(setShowAutomation(true))
                      navigate(`/admin/chat/${selectedAgent._id}/${chatId}?automation=${auto._id}`, '_blank');
                    }}
                  >
                    <div className={styles.messageDragAgentItemHeaderIcon}>
                      {/* <IconOpenAI /> */}
                      <img src={automateData?.find(item => item.type === auto.type)?.image} alt="icon" />
                    </div>
                    <div className={styles.messageDragAgentItemHeaderContent}>
                      <b>
                        {auto.inputValue}
                      </b>
                      <p>
                        {auto.type}&nbsp;-&nbsp;
                        {automateData?.find(item => item.type === auto.type)?.description}
                      </p>
                    </div>
                    <div className={styles.messageDragAgentItemHeaderTags}>
                      <div>
                        <b>
                          {/* {auto?.createdAt} */}
                          {auto?.createdAt && formatAgoDate({ dateString: auto.createdAt, t })}
                        </b>
                        <IconVerify />
                      </div>
                      <div>
                        <IconStar />
                        <div className={styles.messageDragAgentItemHeaderTagsLabel}>
                          <span>
                            {events?.length || "-"}
                          </span>
                          <IconAutomate />
                        </div>
                      </div>
                    </div>

                  </div>
                  <ul
                    className={`${styles.messageDragAgentItemList} ${isDropping ? styles.showList : ''}`}
                  >
                    {auto.automate?.map((event, index) => (
                      <li
                        key={index}
                        className={`${styles[loadingStates[index]]}`}
                        style={{ '--index': index }}
                      >
                        <label className={styles.loadingBar}></label>
                        <div className={styles.messageDragAgentItemListContainer}>
                          <div className={styles.messageDragAgentItemListNumber}>
                            {index + 1}
                          </div>
                          <div className={styles.messageDragAgentItemListContent}>
                            <p>
                              {event.title}
                            </p>
                            <span>
                              {renderDescription(event)}
                              {/* {event.description} */}
                            </span>
                          </div>
                          <div className={styles.messageDragAgentItemListTags}>
                            {[1, 2].map((item, index) => (
                              <div key={index}>
                              </div>
                            ))}
                          </div>
                        </div>
                      </li>
                    ))}
                  </ul>
                  <div className={styles.messageDragAgentItemAlert}>
                    Proceso <b>{auto.inputValue || 'auto1'}</b> terminado
                    en <b>{processingTime || '2.5'} segundos</b>
                  </div>
                </div>
              ))}
            </div>
          )}
          <div className={styles.messageDragAttachment} ref={attachmentAreaRef}>
            <IconAttach />
            <p>
              Adjuntar el archivo
            </p>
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
            ref={messageContainerRef}
          >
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
                    <h2 className={styles.lineBreak} style={{ marginTop: "0px" }}>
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
              <div className={`${styles.initialMessage}`}>
                no hay mensajes
              </div>
            ) :
              Object.entries(groupedMessages).map(([dayKey, messagesForDay]) => {
                let dateObj;
                try {
                  dateObj = new Date(messagesForDay[0]?.timestamp);
                  if (isNaN(dateObj.getTime())) throw new Error("Invalid date");
                } catch (error) {
                  // console.error(
                  //   "Error parsing date:",
                  //   messagesForDay[0]?.timestamp
                  // );
                  dateObj = new Date(); // Agrupar como "Hoy" si hay error
                }

                let label = format(dateObj, "MMMM dd, yyyy");
                if (isToday(dateObj)) label = t("today");
                else if (isYesterday(dateObj)) label = t("yesterday");

                return (
                  <div key={dayKey} className={styles.dateSeparatorContainer}>
                    <div className={styles.dateSeparator}>
                      <span>{label}</span>
                    </div>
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
                                  {message?.fileName && (
                                    <div className={styles.fileContainerMessage}>
                                      <p>{message?.fileName}</p>
                                      <div className={styles.iconFileContainer}>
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
                                        const date = new Date(message.timestamp);
                                        if (isNaN(date))
                                          throw new Error("Invalid date");
                                        return date.toLocaleTimeString("en-US", {
                                          hour: "2-digit",
                                          minute: "2-digit",
                                          hour12: true,
                                        });
                                      } catch {
                                        const now = new Date();
                                        return now.toLocaleTimeString("en-US", {
                                          hour: "2-digit",
                                          minute: "2-digit",
                                          hour12: true,
                                        });
                                      }
                                    })()}
                                  </span>
                                </p>
                              </div>
                              <div className={styles.avatar}>{"A"}</div>
                            </div>
                            <div className={styles.optionsBtnMessage}>
                              <BtnOPtionsMessage
                                isBotMessage={false}
                                message={message}
                                chatId={chatId}
                                setShowReply={setShowReply}
                              />
                            </div>
                          </div>
                        ) : message.type == "bot" ? (
                          <div className={`${styles.message} ${styles.botMessage}`}>
                            <div className={styles.message}>
                              <img
                                src={facturaGPTBlack}
                                className={styles.avatarBot}
                              />
                              {message.isGraph ? (
                                <>
                                  <GenerateGraph text={message.text} />
                                </>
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
                                    dispatch(setShowAutomation(true))
                                    navigate(`/admin/chat/${selectedAgent._id}/${chatId}?automation=${message?.text?.find(item => item.type === 'automate')?.id}`, '_blank');
                                  }}
                                >
                                  <div className={styles.messageAutomateItemHeader}>
                                    <div className={styles.messageAutomateItemHeaderIcon}>
                                      {/* <IconOpenAI /> */}
                                      {/* {JSON.stringify(message?.automate)} */}
                                      <img src={automateData?.find(item => item.type === message?.text?.find(item => item.type === 'automate')?.type)?.image} alt="icon" />
                                    </div>
                                    <div className={styles.messageAutomateItemHeaderContent}>
                                      <b>
                                        {/* {JSON.stringify(message?.automate?.find(item => item.type === 'automate'))} */}
                                        {/* {message?.automate?.find(item => item.type === 'upload')?.data?.name} */}
                                        {message?.text?.find(item => item.type === 'automate')?.name || '-'}
                                      </b>
                                      <p>
                                        {/* {message?.automate?.find(item => item.type === 'automate')?.data?.type}&nbsp;-&nbsp; */}
                                        {automateData?.find(item => item.type === message?.text?.find(item => item.type === 'automate')?.type)?.description}
                                      </p>
                                    </div>
                                    <div className={styles.messageAutomateItemHeaderTags}>
                                      <div>
                                        <b>
                                          {/* FacturaGPT */}
                                          {message?.timestamp && formatAgoDate({ dateString: message?.timestamp, t })}
                                        </b>
                                        <IconVerify />
                                      </div>
                                      <div>
                                        <IconStar />
                                        <div className={styles.messageAutomateItemHeaderTagsLabel}>
                                          <span>
                                            {message?.text?.length || '-'}
                                          </span>
                                          <IconAutomate />
                                        </div>
                                      </div>
                                    </div>

                                  </div>
                                  <ul
                                    className={`${styles.messageAutomateItemList} `}
                                  >
                                    {/* {JSON.stringify(message?.automate)} */}
                                    {message?.text?.map((event, index) => (
                                      <li
                                        key={index}
                                        className={`${styles[loadingStates[index]]}`}
                                        style={{ '--index': index }}
                                      >
                                        <label className={styles.loadingBar}></label>
                                        <div className={styles.messageAutomateItemListContainer}>
                                          <div className={styles.messageAutomateItemListNumber}>
                                            {index + 1}
                                          </div>
                                          <div className={styles.messageAutomateItemListContent}>
                                            <p>
                                              {event.title}
                                            </p>
                                            <span>
                                              {/* {JSON.stringify(event.data)} */}
                                              {renderDescription(event)}
                                              {/* {event.description} */}
                                            </span>
                                          </div>
                                          <div className={styles.messageAutomateItemListTags}>
                                            {[1, 2].map((item, index) => (
                                              <div key={index}>
                                              </div>
                                            ))}
                                          </div>
                                        </div>
                                      </li>
                                    ))}
                                  </ul>
                                </div>
                              ) : message.isAction ? (
                                <div className={`${styles.isAction} ${message?.text?.length >= 4 ? styles.big : ''}`}>
                                  {/* <p>{JSON.stringify(message.text)}</p> */}
                                  {!message.text ? (
                                    <p className={styles.messageText}>-</p>
                                  ) : (
                                    <>
                                      {message?.text?.map((item, index) => (
                                        <div
                                          key={index}
                                          onMouseEnter={() => {
                                            const isMuted = localStorage.getItem("mutedSound") === "true";

                                            if (!isMuted) {
                                              // Detener cualquier síntesis de voz en curso
                                              window.speechSynthesis.cancel();

                                              // Crear y reproducir el nuevo texto
                                              const utterance = new SpeechSynthesisUtterance(item.text);
                                              utterance.lang = 'es-ES'; // Configurar el idioma a español
                                              window.speechSynthesis.speak(utterance);
                                            }
                                          }}

                                          onMouseLeave={() => {
                                            // Detener la síntesis de voz cuando el mouse sale
                                            window.speechSynthesis.cancel();
                                          }}
                                        >
                                          <div>
                                            {item.icon}
                                          </div>
                                          <span>{item.title}</span>
                                          <p>{item.text}</p>
                                          {/* <code>
                                    {JSON.stringify(item.sql)}
                                  </code> */}
                                        </div>
                                      ))}
                                    </>
                                  )}

                                </div>
                              ) : message.isTable ? (
                                <DynamicTable
                                  columns={message.text && message.text.length > 0
                                    ? Object.keys(message.text[0]).map(key => ({
                                      label: key.charAt(0).toUpperCase() + key.slice(1),
                                      key: key
                                    }))
                                    : []}
                                  data={typeof message.text == "object" ? message.text : []}
                                  ref={dynamicTableRef}
                                  renderRow={(item) => {
                                    return (
                                      <tr>
                                        <td
                                          style={{
                                            position: "static",
                                          }}
                                        >
                                          <div className={styles.inputWrapperHover}>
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
                                            <div className={styles.inputContainer}></div>
                                          </div>
                                        </td>
                                        <td>{item.name}</td>
                                        <td>{item.email}</td>
                                        <td>{item.phone}</td>
                                      </tr>
                                    )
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
                              ) : message.isAsset ? (
                                <div className={styles.isActive}>
                                  <div>

                                    copiar link
                                    <p>{message.text}</p>
                                  </div>
                                  <div>
                                    QR

                                  </div>
                                  <div>
                                    Foto del producto
                                    <div>

                                      Nombre del producto

                                      Precio del producto

                                      Descripción del producto
                                    </div>
                                  </div>
                                  <div>
                                    <p>
                                      Acccioens rapidas segun lo que el usuario pida
                                    </p>
                                    Creaar factura
                                    Añadir contacto
                                    Fijar contacto
                                  </div>
                                </div>
                              ) : (
                                <p
                                  dangerouslySetInnerHTML={{ __html: message.text }}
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
                          </div >
                        ) : null}
                      </>
                    ))}
                  </div>
                );
              })}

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

          {selectedAgent?.instructions?.length > 0 && messages?.length === 0 && (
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

          {isAgentPopup ? userData?.instructions &&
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
                      <span>
                        {timeToFinishResponse < 1000
                          ? `${timeToFinishResponse.toFixed(2)} ms`
                          : `${(timeToFinishResponse / 1000).toFixed(2)} s`}
                      </span>
                    )}
                    <span> <Arrow className={styles.upArrow} />{tokenInput} </span>
                    <span> <Arrow className={styles.downArrow} />{tokenOutput} </span>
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
            <div >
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
                {containsArroba &&
                  <ContactsPopup
                    ref={contactsRef}
                    handleSelectItem={handleSelectItem}
                    type={'chat'}
                    inputValue={inputValue.split("@").pop()}
                    customStyle={{
                      top: "initial",
                      bottom: "100%", width: "55%",
                      padding: "4px", maxWidth: "270px",
                      background: "#fafafa", boxShadow: "0 2px 10px #0000001a", gap: "0px"
                    }}
                    handleClickFocus={handleClickFocus}
                  />
                }
                {inputValue && <div style={{
                  transform: `translateY(-${scrollTop - 2}px)`,
                }} className={`${styles.highlight}`} aria-hidden="true">{parseText(inputValue)}</div>}

                {showReply && (
                  <div className={styles.replyContainer}>
                    <div>
                      <b>
                        Tú
                      </b>
                      <p>
                        responder con 3
                      </p>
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
                    setIsFocused(false)
                    handleBlur(e)
                  }}

                  onChange={(e) => {
                    setInputValue(e.target.value)
                    setShowInfoMessage(false)
                    // setTokenInput(0)
                    // setTokenOutput(0)
                    // setTimeToFinishResponse(0)
                  }}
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

                      // handleFileChange({ target: { files } }); // Simula el input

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
                      <AddPlus style={{
                        height: "14px",
                        width: "14px"
                      }} />
                    </button>
                    {inputValue && !isAgentPopup && (
                      <>
                        <button data-tooltip={t("searchTheWeb")} onClick={searchInWebFn}>
                          <InternetIconChat className={searchInWeb && styles.activeIcon} />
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
                      data-tooltip={!isListening ? t("speakByVoice") : t("stopVoice")}
                      onClick={handleButtonMicrophone}
                    // style={{ opacity: !isListening ? 1 : 0.6 }}

                    >
                      <BlackMicrophone className={isListening && styles.activeIcon} />
                    </button>
                    <button
                      data-tooltip={muted ? t('muteSound') : t('unMuteSound')}
                      onClick={handleToggleSound}
                    // style={{ opacity: !isListening ? 1 : 0.6 }}

                    >
                      {muted ? <SoundOnIcon /> : <SoundOffIcon />}
                    </button>



                  </div>
                  <div>


                    {/* {messages?.length >= 1 && ( */}
                    <div onClick={restartLastMessageFn} className={styles.restartButton} style={{

                      color: autoClear && 'black'
                    }}>Auto-clear</div>
                    {/* )} */}
                    {inputValue.length >= 1 && (
                      <button
                        data-tooltip={!isLoadBot ? t("sendMessage") : t('pauseChat')}
                        className={`${styles.sendMessageBtn} `}
                        onClick={() => {
                          handleChat({
                            text: inputValue,
                            agent: selectedAgent?.name,
                            agentId: selectedAgent?._id,
                            file: filePayload,
                          });
                          setFilePayload(null);
                          setFileInfo(null);
                        }}
                        disabled={!inputValue}
                      >
                        {!isLoadBot ? (
                          <img src={arrowUp} alt="Icon" />
                        ) : (
                          <img src={pauseIcon} alt="icon" />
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
                                  {text.slice(matchIndex, matchIndex + matchLength)}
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


          {shouldRenderActions && (
            windowWidth >= 768 ? (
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
            )
          )}

          {!inputValue && messages?.length === 0 && !isAgentPopup && shouldRenderActions && (
            <ChatTags handleChat={handleChat} />
          )}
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
      </div >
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


  const handleSendMessage = async (
    text = false,
    agentInfo,
    agentName,
    agentId,
    file,
    newChat
  ) => {

    if (agentName == "" || agentName == undefined) {
      setShowCorporativeModal(true);
      setCorporativeTitle(t("itIsNecessarySelectAgent"));
      setCorporativeMessage(t("selectAgentToEnableMessage"));

      return;
    }
    try {
      setIsLoadBot(true);

      const lastMessage = messages[messages.length - 1]

      console.log('lastMessage', lastMessage)
      if (autoClear && !lastMessage?.threadId) {
        setMessages([])
        // const res = await dispatch(restartLastMessage({ chatId }));
      }
      if (text) {
        setMessages((prevMessages) => {
          const newMessages = [
            ...prevMessages,
            {
              text: text,
              type: "me",
              agent: agentName,
              fileName: file?.name,
              fileType: file?.type,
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

      if (newChat) {
        setIsLoadBot(false);
        setMessages("");
      } else {
        const lastMessage = messages[messages.length - 1]
        const threadId = lastMessage?.threadId || null
        
        // action agent
        const frontendTime = Date.now();
        await fetch(`${apiUrl}/api/chat/${selectedAgent._id}/${selectedChat}/messages`, {
          method: "POST",
          body: JSON.stringify({
            text: text, // Manteniendo la variable text
            // agent: agentName, // Agregando la variable agent
            // tone: agentInfo.tone,
            // answer: agentInfo.answer,
            // description: agentInfo.description,
            file: file,
            threadId: threadId,
            // language: user?.language,
          }),
          headers: {
            "Content-Type": "application/octet-stream",
            Authorization: `Bearer ${token}`,
          },
        }).then((response) => {
          setIsLoadBot(false);
          if (response.ok) {
            const reader = response.body.getReader();
            const decoder = new TextDecoder();
            let accumulatedChunks = "";
            let accumulatedText = "";

            const insertMessageBot = ({
              text,
              isGraph = false,
              isApi = false,
              };

      
              // Remove text-to-speech from stream processing
              // if (text && typeof text === 'string') {
              //   addToSpeechQueue(text);
              // }

              // addToSpeechQueue(text)
              // addToSpeechQueue(text)


              
              setMessages((prevMessages) => {
                const newMessages = [...prevMessages];

                if (isAction && isTable) {
                  // accumulatedText = JSON.parse(text);
                  accumulatedText = text;
                } else {
                  accumulatedText += text;
                }

                console.log('isImage', isImage)

                if (
                  newMessages.length > 0 &&
                  newMessages[newMessages.length - 1].type === "bot"
                ) {
                  newMessages[newMessages.length - 1].text = accumulatedText;
                  newMessages[newMessages.length - 1].isGraph = isGraph;
                  newMessages[newMessages.length - 1].isApi = isApi;
                  newMessages[newMessages.length - 1].isAction = isAction;
                  newMessages[newMessages.length - 1].isTable = isTable;
                  newMessages[newMessages.length - 1].isAutomate = isAutomate;
                  newMessages[newMessages.length - 1].isAsset = isAsset;
                  newMessages[newMessages.length - 1].isImage = isImage;
                  newMessages[newMessages.length - 1].isAudio = isAudio;
                  newMessages[newMessages.length - 1].isOnline = isOnline;
                  newMessages[newMessages.length - 1].threadId = threadId;
                } else {
                  newMessages.push({
                    // text: content,
                    text: accumulatedText,
                    type: "bot",
                    ...(isGraph && { isGraph: isGraph }),
                    ...(isApi && { isApi: isApi }),
                    ...(isAction && { isAction: isAction }),
                    ...(isTable && { isTable: isTable }),
                    ...(isAutomate && {ate })    ...(isAsset && { isAsset: isAsset }),
                    ...(isImage && { isImage: isImage }),
                    ...(isAudio && { isAudio: isAudio }),
                    ...(isOnline && { isOnline: isOnline }),
                    ...(threadId && { threadId: threadId }),
                  });
                }
                return newMessages;
              });
              // }
            };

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
                        if (text === 'data-error') {
                          setIsDropping(false)
                          setIsDragging(false)
                          reader.cancel();
                          setLoadingStates(prev => Array(6).fill(undefined));

                          return false
                        }

                        if (text === 'loaded' && loadStates[0] === false) {
                          loadStates[0] = true

                          setLoadingStates(prev => {
                            const newStates = [...prev];
                            newStates[0] = 'active';
                            return newStates;
                          });

                          setLoadingStates(prev => {
                            const newStates = [...prev];
                            newStates[1] = 'pending';
                            return newStates;
                          });

                          setTimeout(() => {
                            setLoadingStates(prev => {
                              const newStates = [...prev];
                              newStates[1] = 'active';
                              return newStates;
                            });
                          }, 2000);
                        } else if (text === 'data-processed' && loadStates[1] === false) {
                          loadStates[1] = true

                          setLoadingStates(prev => {
                            const newStates = [...prev];
                            newStates[3] = 'active';
                            return newStates;
                          });

                          setLoadingStates(prev => {
                            const newStates = [...prev];
                            newStates[4] = 'pending';
                            return newStates;
                          });

                          if (loadStates[2] === false) {
                            setLoadingStates(prev => {
                              const newStates = [...prev];
                              newStates[5] = 'pending';
                              return newStates;
                            });
                          }

                          setLoadingStates(prev => {
                            const newStates = [...prev];
                            newStates[4] = 'active';
                            return newStates;
                          });

                        } else if (text === 'data-finished' && loadStates[2] === false) {
                          loadStates[2] = true

                          setLoadingStates(prev => {
                            const newStates = [...prev];
                            newStates[5] = 'active';
                            return newStates;
                          });


                          console.log('diff', diff)
                          setProcessingTime(Math.abs(diff / 1000))

                          setTimeout(() => {
                            setLoadingStates(prev => {
                              return Array(prev.length).fill(undefined);
                            });

                            setIsDropping(false)
                            setIsDragging(false)

                            setMessages(prev => {
                              const newMessages = [...prev, {
                                type: 'bot',
                                // text: 'Hola',
                                isAutomate: true,
                                text: updatedEvents,
                                timestamp: new Date().toISOString()

                              }];

                              return newMessages;
                            })
                          }, 4000);
                        }
                      } else if (type === "automate") {
                        setLoadingStates(prev => {
                          const newStates = [...prev];
                          newStates[2] = 'active';
                          return newStates;
                        });

                        setLoadingStates(prev => {
                          const newStates = [...prev];
                          newStates[3] = 'pending';
                          return newStates;
                        });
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
    } catch (error) {
      console.error("Error sending message:", error);
      setIsLoadBot(false);
    }
  };

  const [isGraph, setIsGraph] = useState(false);
  const [isApi, setIsApi] = useState(false);
  const [isAction, setIsAction] = useState(false);
  const [isTable, setIsTable] = useState(false);
  const [isAutomate, setIsAutomate] = useState(false);
  const [isAsset, setIsAsset] = useState(false);
  const [isImage, setIsImage] = useState(false);
  const [isAudio, setIsAudio] = useState(false);
  const [isOnline, setIsOnline] = useState(false);

  const [isGraphLoading, setIsGraphLoading] = useState(false);
  const [isApiLoading, setIsApiLoading] = useState(false);
  const [isActionLoading, setIsActionLoading] = useState(false);
  const [isTableLoading, setIsTableLoading] = useState(false);
  const [isAutomateLoading, setIsAutomateLoading] = useState(false);
  const [isAssetLoading, setIsAssetLoading] = useState(false);
  const [isImageLoading, setIsImageLoading] = useState(false);
  const [isAudioLoading, setIsAudioLoading] = useState(false);
  const [isOnlineLoading, setIsOnlineLoading] = useState(false);

  const [isGraphError, setIsGraphError] = useState(false);
  const [isApiError, setIsApiError] = useState(false);
  const [isActionError, setIsActionError] = useState(false);
  const [isTableError, setIsTableError] = useState(false);
  const [isAutomateError, setIsAutomateError] = useState(false);
  const [isAssetError, setIsAssetError] = useState(false);
  const [isImageError, setIsImageError] = useState(false);
  const [isAudioError, setIsAudioError] = useState(false);
  const [isOnlineError, setIsOnlineError] = useState(false);

  const [isGraphData, setIsGraphData] = useState(null);
  const [isApiData, setIsApiData] = useState(null);
  const [isActionData, setIsActionData] = useState(null);
  const [isTableData, setIsTableData] = useState(null);
  const [isAutomateData, setIsAutomateData] = useState(null);
  const [isAssetData, setIsAssetData] = useState(null);
  const [isImageData, setIsImageData] = useState(null);
  const [isAudioData, setIsAudioData] = useState(null);
  const [isOnlineData, setIsOnlineData] = useState(null);

  const [isGraphErrorData, setIsGraphErrorData] = useState(null);
  const [isApiErrorData, setIsApiErrorData] = useState(null);
  const [isActionErrorData, setIsActionErrorData] = useState(null);
  const [isTableErrorData, setIsTableErrorData] = useState(null);
  const [isAutomateErrorData, setIsAutomateErrorData] = useState(null);
  const [isAssetErrorData, setIsAssetErrorData] = useState(null);
  const [isImageErrorData, setIsImageErrorData] = useState(null);
  const [isAudioErrorData, setIsAudioErrorData] = useState(null);
  const [isOnlineErrorData, setIsOnlineErrorData] = useState(null);

  const [isGraphErrorMessage, setIsGraphErrorMessage] = useState("");
  const [isApiErrorMessage, setIsApiErrorMessage] = useState("");
  const [isActionErrorMessage, setIsActionErrorMessage] = useState("");
  const [isTableErrorMessage, setIsTableErrorMessage] = useState("");
  const [isAutomateErrorMessage, setIsAutomateErrorMessage] = useState("");
  const [isAssetErrorMessage, setIsAssetErrorMessage] = useState("");
  const [isImageErrorMessage, setIsImageErrorMessage] = useState("");
  const [isAudioErrorMessage, setIsAudioErrorMessage] = useState("");
  const [isOnlineErrorMessage, setIsOnlineErrorMessage] = useState("");

  const [isGraphSuccessMessage, setIsGraphSuccessMessage] = useState("");
  const [isApiSuccessMessage, setIsApiSuccessMessage] = useState("");
  const [isActionSuccessMessage, setIsActionSuccessMessage] = useState("");
  const [isTableSuccessMessage, setIsTableSuccessMessage] = useState("");
  const [isAutomateSuccessMessage, setIsAutomateSuccessMessage] = useState("");
  const [isAssetSuccessMessage, setIsAssetSuccessMessage] = useState("");
  const [isImageSuccessMessage, setIsImageSuccessMessage] = useState("");
  const [isAudioSuccessMessage, setIsAudioSuccessMessage] = useState("");
  const [isOnlineSuccessMessage, setIsOnlineSuccessMessage] = useState("");

  const [isGraphWarningMessage, setIsGraphWarningMessage] = useState("");
  const [isApiWarningMessage, setIsApiWarningMessage] = useState("");
  const [isActionWarningMessage, setIsActionWarningMessage] = useState("");
  const [isTableWarningMessage, setIsTableWarningMessage] = useState("");
  const [isAutomateWarningMessage, setIsAutomateWarningMessage] = useState("");
  const [isAssetWarningMessage, setIsAssetWarningMessage] = useState("");
  const [isImageWarningMessage, setIsImageWarningMessage] = useState("");
  const [isAudioWarningMessage, setIsAudioWarningMessage] = useState("");
  const [isOnlineWarningMessage, setIsOnlineWarningMessage] = useState("");

  const [isGraphInfoMessage, setIsGraphInfoMessage] = useState("");
  const [isApiInfoMessage, setIsApiInfoMessage] = useState("");
  const [isActionInfoMessage, setIsActionInfoMessage] = useState("");
  const [isTableInfoMessage, setIsTableInfoMessage] = useState("");
  const [isAutomateInfoMessage, setIsAutomateInfoMessage] = useState("");
  const [isAssetInfoMessage, setIsAssetInfoMessage] = useState("");
  const [isImageInfoMessage, setIsImageInfoMessage] = useState("");
  const [isAudioInfoMessage, setIsAudioInfoMessage] = useState("");
  const [isOnlineInfoMessage, setIsOnlineInfoMessage] = useState("");

  const [isGraphDebugMessage, setIsGraphDebugMessage] = useState("");
  const [isApiDebugMessage, setIsApiDebugMessage] = useState("");
  const [isActionDebugMessage, setIsActionDebugMessage] = useState("");
  const [isTableDebugMessage, setIsTableDebugMessage] = useState("");
  const [isAutomateDebugMessage, setIsAutomateDebugMessage] = useState("");
  const [isAssetDebugMessage, setIsAssetDebugMessage] = useState("");
  const [isImageDebugMessage, setIsImageDebugMessage] = useState("");
  const [isAudioDebugMessage, setIsAudioDebugMessage] = useState("");
  const [isOnlineDebugMessage, setIsOnlineDebugMessage] = useState("");

  const [isGraphSuccess, setIsGraphSuccess] = useState(false);
  const [isApiSuccess, setIsApiSuccess] = useState(false);
  const [isActionSuccess, setIsActionSuccess] = useState(false);
  const [isTableSuccess, setIsTableSuccess] = useState(false);
  const [isAutomateSuccess, setIsAutomateSuccess] = useState(false);
  const [isAssetSuccess, setIsAssetSuccess] = useState(false);
  const [isImageSuccess, setIsImageSuccess] = useState(false);
  const [isAudioSuccess, setIsAudioSuccess] = useState(false);
  const [isOnlineSuccess, setIsOnlineSuccess] = useState(false);

  const [isGraphFailure, setIsGraphFailure] = useState(false);
  const [isApiFailure, setIsApiFailure] = useState(false);
  const [isActionFailure, setIsActionFailure] = useState(false);
  const [isTableFailure, setIsTableFailure] = useState(false);
  const [isAutomateFailure, setIsAutomateFailure] = useState(false);
  const [isAssetFailure, setIsAssetFailure] = useState(false);
  const [isImageFailure, setIsImageFailure] = useState(false);
  const [isAudioFailure, setIsAudioFailure] = useState(false);
  const [isOnlineFailure, setIsOnlineFailure] = useState(false);

  const [isGraphInfo, setIsGraphInfo] = useState(false);
  const [isApiInfo, setIsApiInfo] = useState(false);
  const [isActionInfo, setIsActionInfo] = useState(false);
  const [isTableInfo, setIsTableInfo] = useState(false);
  const [isAutomateInfo, setIsAutomateInfo] = useState(false);
  const [isAssetInfo, setIsAssetInfo] = useState(false);
  const [isImageInfo, setIsImageInfo] = useState(false);
  const [isAudioInfo, setIsAudioInfo] = useState(false);
  const [isOnlineInfo, setIsOnlineInfo] = useState(false);

  const [isGraphDebug, setIsGraphDebug] = useState(false);
  const [isApiDebug, setIsApiDebug] = useState(false);
  const [isActionDebug, setIsActionDebug] = useState(false);
  const [isTableDebug, setIsTableDebug] = useState(false);
  const [isAutomateDebug, setIsAutomateDebug] = useState(false);
  const [isAssetDebug, setIsAssetDebug] = useState(false);
  const [isImageDebug, setIsImageDebug] = useState(false);
  const [isAudioDebug, setIsAudioDebug] = useState(false);
  const [isOnlineDebug, setIsOnlineDebug] = useState(false);

  const [isGraphFailure, setIsGraphFailure] = useState(false);
  const [isApiFailure, setIsApiFailure] = useState(false);
  const [isActionFailure, setIsActionFailure] = useState(false);
  const [isTableFailure, setIsTableFailure] = useState(false);
  const [isAutomateFailure, setIsAutomateFailure] = useState(false);
  const [isAssetFailure, setIsAssetFailure] = useState(false);
  const [isImageFailure, setIsImageFailure] = useState(false);
  const [isAudioFailure, setIsAudioFailure] = useState(false);
  const [isOnlineFailure, setIsOnlineFailure] = useState(false);

  const [isGraphInfo, setIsGraphInfo] = useState(false);
  const [isApiInfo, setIsApiInfo] = useState(false);
  const [isActionInfo, setIsActionInfo] = useState(false);
  const [isTableInfo, setIsTableInfo] = useState(false);
  const [isAutomateInfo, setIsAutomateInfo] = useState(false);
  const [isAssetInfo, setIsAssetInfo] = useState(false);
  const [isImageInfo, setIsImageInfo] = useState(false);
  const [isAudioInfo, setIsAudioInfo] = useState(false);
  const [isOnlineInfo, setIsOnlineInfo] = useState(false);

  const [isGraphDebug, setIsGraphDebug] = useState(false);
  const [isApiDebug, setIsApiDebug] = useState(false);
  const [isActionDebug, setIsActionDebug] = useState(false);
  const [isTableDebug, setIsTableDebug] = useState(false);
  const [isAutomateDebug, setIsAutomateDebug] = useState(false);
  const [isAssetDebug, setIsAssetDebug] = useState(false);
  const [isImageDebug, setIsImageDebug] = useState(false);
  const [isAudioDebug, setIsAudioDebug] = useState(false);
  const [isOnlineDebug, setIsOnlineDebug] = useState(false);

  const [isGraphFailure, setIsGraphFailure] = useState(false);
  const [isApiFailure, setIsApiFailure] = useState(false);
  const [isActionFailure, setIsActionFailure] = useState(false);
  const [isTableFailure, setIsTableFailure] = useState(false);
  const [isAutomateFailure, setIsAutomateFailure] = useState(false);
  const [isAssetFailure, setIsAssetFailure] = useState(false);
  const [isImageFailure, setIsImageFailure] = useState(false);
  const [isAudioFailure, setIsAudioFailure] = useState(false);
  const [isOnlineFailure, setIsOnlineFailure] = useState(false);

  const [isGraphInfo, setIsGraphInfo] = useState(false);
  const [isApiInfo, setIsApiInfo] = useState(false);
  const [isActionInfo, setIsActionInfo] = useState(false);
  const [isTableInfo, setIsTableInfo] = useState(false);
  const [isAutomateInfo, setIsAutomateInfo] = useState(false);
  const [isAssetInfo, setIsAssetInfo] = useState(false);
  const [isImageInfo, setIsImageInfo] = useState(false);
  const [isAudioInfo, setIsAudioInfo] = useState(false);
  const [isOnlineInfo, setIsOnlineInfo] = useState(false);

  const [isGraphDebug, setIsGraphDebug] = useState(false);
  const [isApiDebug, setIsApiDebug] = useState(false);
  const [isActionDebug, setIsActionDebug] = useState(false);
  const [isTableDebug, setIsTableDebug] = useState(false);
  const [isAutomateDebug, setIsAutomateDebug] = useState(false);
  const [isAssetDebug, setIsAssetDebug] = useState(false);
  const [isImageDebug, setIsImageDebug] = useState(false);
  const [isAudioDebug, setIsAudioDebug] = useState(false);
  const [isOnlineDebug, setIsOnlineDebug] = useState(false);

  const [isGraphFailure, setIsGraphFailure] = useState(false);
  const [isApiFailure, setIsApiFailure] = useState(false);
  const [isActionFailure, setIsActionFailure] = useState(false);
  const [isTableFailure, setIsTableFailure] = useState(false);
  const [isAutomateFailure, setIsAutomateFailure] = useState(false);
  const [isAssetFailure, setIsAssetFailure] = useState(false);
  const [isImageFailure, setIsImageFailure] = useState(false);
  const [isAudioFailure, setIsAudioFailure] = useState(false);
  const [isOnlineFailure, setIsOnlineFailure] = useState(false);

  const [isGraphInfo, setIsGraphInfo] = useState(false);
  const [isApiInfo, setIsApiInfo] = useState(false);
  const [isActionInfo, setIsActionInfo] = useState(false);
  const [isTableInfo, setIsTableInfo] = useState(false);
  const [isAutomateInfo, setIsAutomateInfo] = useState(false);
  const [isAssetInfo, setIsAssetInfo] = useState(false);
  const [isImageInfo, setIsImageInfo] = useState(false);
  const [isAudioInfo, setIsAudioInfo] = useState(false);
  const [isOnlineInfo, setIsOnlineInfo] = useState(false);

  const [isGraphDebug, setIsGraphDebug] = useState(false);
  const [isApiDebug, setIsApiDebug] = useState(false);
  const [isActionDebug, setIsActionDebug] = useState(false);
  const [isTableDebug, setIsTableDebug] = useState(false);
  const [isAutomateDebug, setIsAutomateDebug] = useState(false);
  const [isAssetDebug, setIsAssetDebug] = useState(false);
  const [isImageDebug, setIsImageDebug] = useState(false);
  const [isAudioDebug, setIsAudioDebug] = useState(false);
  const [isOnlineDebug, setIsOnlineDebug] = useState(false);

  const [isGraphFailure, setIsGraphFailure] = useState(false);
  const [isApiFailure, setIsApiFailure] = useState(false);
  const [isActionFailure, setIsActionFailure] = useState(false);
  const [isTableFailure, setIsTableFailure] = useState(false);
  const [isAutomateFailure, setIsAutomateFailure] = useState(false);
  const [isAssetFailure, setIsAssetFailure] = useState(false);
  const [isImageFailure, setIsImageFailure] = useState(false);
  const [isAudioFailure, setIsAudioFailure] = useState(false);
  const [isOnlineFailure, setIsOnlineFailure] = useState(false);

  const [isGraphInfo, setIsGraphInfo] = useState(false);
  const [isApiInfo, setIsApiInfo] = useState(false);
  const [isActionInfo, setIsActionInfo] = useState(false);
  const [isTableInfo, setIsTableInfo] = useState(false);
  const [isAutomateInfo, setIsAutomateInfo] = useState(false);
  const [isAssetInfo, setIsAssetInfo] = useState(false);
  const [isImageInfo, setIsImageInfo] = useState(false);
  const [isAudioInfo, setIsAudioInfo] = useState(false);
  const [isOnlineInfo, setIsOnlineInfo] = useState(false);

  const [isGraphDebug, setIsGraphDebug] = useState(false);
  const [isApiDebug, setIsApiDebug] = useState(false);
  const [isActionDebug, setIsActionDebug] = useState(false);
  const [isTableDebug, setIsTableDebug] = useState(false);
  const [isAutomateDebug, setIsAutomateDebug] = useState(false);
  const [isAssetDebug, setIsAssetDebug] = useState(false);
  const [isImageDebug, setIsImageDebug] = useState(false);
  const [isAudioDebug, setIsAudioDebug] = useState(false);
  const [isOnlineDebug, setIsOnlineDebug] = useState(false);

  const [isGraphFailure, setIsGraphFailure] = useState(false);
  const [isApiFailure, setIsApiFailure] = useState(false);
  const [isActionFailure, setIsActionFailure] = useState(false);
  const [isTableFailure, setIsTableFailure] = useState(false);
  const [isAutomateFailure, setIsAutomateFailure] = useState(false);
  const [isAssetFailure, setIsAssetFailure] = useState(false);
  const [isImageFailure, setIsImageFailure] = useState(false);
  const [isAudioFailure, setIsAudioFailure] = useState(false);
  const [isOnlineFailure, setIsOnlineFailure] = useState(false);

  const [isGraphInfo, setIsGraphInfo] = useState(false);
  const [isApiInfo, setIsApiInfo] = useState(false);
  const [isActionInfo, setIsActionInfo] = useState(false);
  const [isTableInfo, setIsTableInfo] = useState(false);
  const [isAutomateInfo, setIsAutomateInfo] = useState(false);
  const [isAssetInfo, setIsAssetInfo] = useState(false);
  const [isImageInfo, setIsImageInfo] = useState(false);
  const [isAudioInfo, setIsAudioInfo] = useState(false);
  const [isOnlineInfo, setIsOnlineInfo] = useState(false);

  const [isGraphDebug, setIsGraphDebug] = useState(false);
  const [isApiDebug, setIsApiDebug] = useState(false);
  const [isActionDebug, setIsActionDebug] = useState(false);
  const [isTableDebug, setIsTableDebug] = useState(false);
  const [isAutomateDebug, setIsAutomateDebug] = useState(false);
  const [isAssetDebug, setIsAssetDebug] = useState(false);
  const [isImageDebug, setIsImageDebug] = useState(false);
  const [isAudioDebug, setIsAudioDebug] = useState(false);
  const [isOnlineDebug, setIsOnlineDebug] = useState(false);

  const [isGraphFailure, setIsGraphFailure] = useState(false);
  const [isApiFailure, setIsApiFailure] = useState(false);
  const [isActionFailure, setIsActionFailure] = useState(false);
  const [isTableFailure, setIsTableFailure] = useState(false);
  const [isAutomateFailure, setIsAutomateFailure] = useState(false);
  const [isAssetFailure, setIsAssetFailure] = useState(false);
  const [isImageFailure, setIsImageFailure] = useState(false);
  const [isAudioFailure, setIsAudioFailure] = useState(false);
  const [isOnlineFailure, setIsOnlineFailure] = useState(false);

  const [isGraphInfo, setIsGraphInfo] = useState(false);
  const [isApiInfo, setIsApiInfo] = useState(false);
  const [isActionInfo, setIsActionInfo] = useState(false);
  const [isTableInfo, setIsTableInfo] = useState(false);
  const [isAutomateInfo, setIsAutomateInfo] = useState(false);
  const [isAssetInfo, setIsAssetInfo] = useState(false);
        break;geInfo, setIsImageInfo] = useState(false);
  const [isAudioInfo, setIsAudioInfo] = useState(false);
  const [isOnlineInfo, setIsOnlineInfo] = useState(false);

  const [isGraphDebug, setIsGraphDebug] = useState(false);
  const [isApiDebug, setIsApiDebug] = useState(false);
  const [isActionDebug, setIsActionDebug] = useState(false);
  const [isTableDebug, setIsTableDebug] = useState(false);
  const [isAutomateDebug, setIsAutomateDebug] = useState(false);
  const [isAssetDebug, setIsAssetDebug] = useState(false);
  const [isImageDebug, setIsImageDebug] = useState(false);
  const [isAudioDebug, setIsAudioDebug] = useState(false);
  const [isOnlineDebug, setIsOnlineDebug] = useState(false);

  const [isGraphFailure, setIsGraphFailure] = useState(false);
  const [isApiFailure, setIsApiFailure] = useState(false);
  const [isActionFailure, setIsActionFailure] = useState(false);
  const [isTableFailure, setIsTableFailure] = useState(false);
  const [isAutomateFailure, setIsAutomateFailure] = useState(false);
  const [isAssetFailure, setIsAssetFailure] = useState(false);
  const [isImageFailure, setIsImageFailure] = useState(false);
  const [isAudioFailure, setIsAudioFailure] = useState(false);
  const [isOnlineFailure, setIsOnlineFailure] = useState(false);

  const [isGraphInfo, setIsGraphInfo] = useState(false);
  const [isApiInfo, setIsApiInfo] = useState(false);
  const [isActionInfo, setIsActionInfo] = useState(false);
  const [isTableInfo, setIsTableInfo] = useState(false);
  const [isAutomateInfo, setIsAutomateInfo] = useState(false);
  const [isAssetInfo, setIsAssetInfo] = useState(false);
  const [isImageInfo, setIsImageInfo] = useState(false);
  const [isAudioInfo, setIsAudioInfo] = useState(false);
  const [isOnlineInfo, setIsOnlineInfo] = useState(false);

  const [isGraphDebug, setIsGraphDebug] = useState(false);
  const [isApiDebug, setIsApiDebug] = useState(false);
  const [isActionDebug, setIsActionDebug] = useState(false);
  const [isTableDebug, setIsTableDebug] = useState(false);
  const [isAutomateDebug, setIsAutomateDebug] = useState(false);
  const [isAssetDebug, setIsAssetDebug] = useState(false);
  const [isImageDebug, setIsImageDebug] = useState(false);
  const [isAudioDebug, setIsAudioDebug] = useState(false);
  const [isOnlineDebug, setIsOnlineDebug] = useState(false);

  const [isGraphFailure, setIsGraphFailure] = useState(false);
  const [isApiFailure, setIsApiFailure] = useState(false);
  const [isActionFailure, setIsActionFailure] = useState(false);
  const [isTableFailure, setIsTableFailure] = useState(false);
  const [isAutomateFailure, setIsAutomateFailure] = useState(false);
  const [isAssetFailure, setIsAssetFailure] = useState(false);
  const [isImageFailure, setIsImageFailure] = useState(false);
  const [isAudioFailure, setIsAudioFailure] = useState(false);
  const [isOnlineFailure, setIsOnlineFailure] = useState(false);

  const [isGraphInfo, setIsGraphInfo] = useState(false);
  const [isApiInfo, setIsApiInfo] = useState(false);
  const [isActionInfo, setIsActionInfo] = useState(false);
  const [isTableInfo, setIsTableInfo] = useState(false);
  const [isAutomateInfo, setIsAutomateInfo] = useState(false);
  const [isAssetInfo, setIsAssetInfo] = useState(false);
  const [isImageInfo, setIsImageInfo] = useState(false);
  const [isAudioInfo, setIsAudioInfo] = useState(false);
  const [isOnlineInfo, setIsOnlineInfo] = useState(false);

  const [isGraphDebug, setIsGraphDebug] = useState(false);
  const [isApiDebug, setIsApiDebug] = useState(false);
  const [isActionDebug, setIsActionDebug] = useState(false);
  const [isTableDebug, setIsTableDebug] = useState(false);
  const [isAutomateDebug, setIsAutomateDebug] = useState(false);
  const [isAssetDebug, setIsAssetDebug] = useState(false);
  const [isImageDebug, setIsImageDebug] = useState(false);
  const [isAudioDebug, setIsAudioDebug] = useState(false);
  const [isOnlineDebug, setIsOnlineDebug] = useState(false);

  const [isGraphFailure, setIsGraphFailure] = useState(false);
  const [isApiFailure, setIsApiFailure] = useState(false);
  const [isActionFailure, setIsActionFailure] = useState(false);
  const [isTableFailure, setIsTableFailure] = useState(false);
  const [isAutomateFailure, setIsAutomateFailure] = useState(false);
  const [isAssetFailure, setIsAssetFailure] = useState(false);
  const [isImageFailure, setIsImageFailure] = useState(false);
  const [isAudioFailure, setIsAudioFailure] = useState(false);
  const [isOnlineFailure, setIsOnlineFailure] = useState(false);

  const [isGraphInfo, setIsGraphInfo] = useState(false);
  const [isApiInfo, setIsApiInfo] = useState(false);
  const [isActionInfo, setIsActionInfo] = useState(false);
  const [isTableInfo, setIsTableInfo] = useState(false);
  const [isAutomateInfo, setIsAutomateInfo] = useState(false);
  const [isAssetInfo, setIsAssetInfo] = useState(false);
  const [isImageInfo, setIsImageInfo] = useState(false);
  const [isAudioInfo, setIsAudioInfo] = useState(false);
  const [isOnlineInfo, setIsOnlineInfo] = useState(false);

  const [isGraphDebug, setIsGraphDebug] = useState(false);
  const [isApiDebug, setIsApiDebug] = useState(false);
  const [isActionDebug, setIsActionDebug] = useState(false);
  const [isTableDebug, setIsTableDebug] = useState(false);
  const [isAutomateDebug, setIsAutomateDebug] = useState(false);
  const [isAssetDebug, setIsAssetDebug] = useState(false);
  const [isImageDebug, setIsImageDebug] = useState(false);
  const [isAudioDebug, setIsAudioDebug] = useState(false);
  const [isOnlineDebug, setIsOnlineDebug] = useState(false);

  const [isGraphFailure, setIsGraphFailure] = useState(false);
  const [isApiFailure, setIsApiFailure] = useState(false);
  const [isActionFailure, setIsActionFailure] = useState(false);
  const [isTableFailure, setIsTableFailure] = useState(false);
  const [isAutomateFailure, setIsAutomateFailure] = useState(false);
  const [isAssetFailure, setIsAssetFailure] = useState(false);
  const [isImageFailure, setIsImageFailure] = useState(false);
  const [isAudioFailure, setIsAudioFailure] = useState(false);
  const [isOnlineFailure, setIsOnlineFailure] = useState(false);

  const [isGraphInfo, setIsGraphInfo] = useState(false);
  const [isApiInfo, setIsApiInfo] = useState(false);
  const [isActionInfo, setIsActionInfo] = useState(false);
  const [isTableInfo, setIsTableInfo] = useState(false);
  const [isAutomateInfo, setIsAutomateInfo] = useState(false);
  const [isAssetInfo, setIsAssetInfo] = useState(false);
  const [isImageInfo, setIsImageInfo] = useState(false);
  const [isAudioInfo, setIsAudioInfo] = useState(false);
  const [isOnlineInfo, setIsOnlineInfo] = useState(false);

  const [isGraphDebug, setIsGraphDebug] = useState(false);
  const [isApiDebug, setIsApiDebug] = useState(false);
  const [isActionDebug, setIsActionDebug] = useState(false);
  const [isTableDebug, setIsTableDebug] = useState(false);
  const [isAutomateDebug, setIsAutomateDebug] = useState(false);
  const [isAssetDebug, setIsAssetDebug] = useState(false);
  const [isImageDebug, setIsImageDebug] = useState(false);
  const [isAudioDebug, setIsAudioDebug] = useState(false);
  const [isOnlineDebug, setIsOnlineDebug] = useState(false);

  const [isGraphFailure, setIsGraphFailure] = useState(false);
  const [isApiFailure, setIsApiFailure] = useState(false);
  const [isActionFailure, setIsActionFailure] = useState(false);
  const [isTableFailure, setIsTableFailure] = useState(false);
  const [isAutomateFailure, setIsAutomateFailure] = useState(false);
  const [isAssetFailure, setIsAssetFailure] = useState(false);
  const [isImageFailure, setIsImageFailure] = useState(false);
  const [isAudioFailure, setIsAudioFailure] = useState(false);
  const [isOnlineFailure, setIsOnlineFailure] = useState(false);

  const [isGraphInfo, setIsGraphInfo] = useState(false);
  const [isApiInfo, setIsApiInfo] = useState(false);
  const [isActionInfo, setIsActionInfo] = useState(false);
  const [isTableInfo, setIsTableInfo] = useState(false);
  const [isAutomateInfo, setIsAutomateInfo] = useState(false);
  const [isAssetInfo, setIsAssetInfo] = useState(false);
  const [isImageInfo, setIsImageInfo] = useState(false);
  const [isAudioInfo, setIsAudioInfo] = useState(false);
  const [isOnlineInfo, setIsOnlineInfo] = useState(false);

  const [isGraphDebug, setIsGraphDebug] = useState(false);
  const [isApiDebug, setIsApiDebug] = useState(false);
  const [isActionDebug, setIsActionDebug] = useState(false);
  const [isTableDebug, setIsTableDebug] = useState(false);
  const [isAutomateDebug, setIsAutomateDebug] = useState(false);
  const [isAssetDebug, setIsAssetDebug] = useState(false);
  const [isImageDebug, setIsImageDebug] = useState(false);
  const [isAudioDebug, setIsAudioDebug] = useState(false);
  const [isOnlineDebug, setIsOnlineDebug] = useState(false);

  const [isGraphFailure, setIsGraphFailure] = useState(false);
  const [isApiFailure, setIsApiFailure] = useState(false);
  const [isActionFailure, setIsActionFailure] = useState(false);
  const [isTableFailure, setIsTableFailure] = useState(false);
  const [isAutomateFailure, setIsAutomateFailure] = useState(false);
  const [isAssetFailure, setIsAssetFailure] = useState(false);
  const [isImageFailure, setIsImageFailure] = useState(false);
  const [isAudioFailure, setIsAudioFailure] = useState(false);
  const [isOnlineFailure, setIsOnlineFailure] = useState(false);

  const [isGraphInfo, setIsGraphInfo] = useState(false);
  const [isApiInfo, setIsApiInfo] = useState(false);
  const [isActionInfo, setIsActionInfo] = useState(false);
  const [isTableInfo, setIsTableInfo] = useState(false);
  const [isAutomateInfo, setIsAutomateInfo] = useState(false);
  const [isAssetInfo, setIsAssetInfo] = useState(false);
  const [isImageInfo, setIsImageInfo] = useState(false);
  const [isAudioInfo, setIsAudioInfo] = useState(false);
  const [isOnlineInfo, setIsOnlineInfo] = useState(false);

  const [isGraphDebug, setIsGraphDebug] = useState(false);
  const [isApiDebug, setIsApiDebug] = useState(false);
  const [isActionDebug, setIsActionDebug] = useState(false);
  const [isTableDebug, setIsTableDebug] = useState(false);
  const [isAutomateDebug, setIsAutomateDebug] = useState(false);
  const [isAssetDebug, setIsAssetDebug] = useState(false);
  const [isImageDebug, setIsImageDebug] = useState(false);
  const [isAudioDebug, setIsAudioDebug] = useState(false);
  const [isOnlineDebug, setIsOnlineDebug] = useState(false);

  const [isGraphFailure, setIsGraphFailure] = useState(false);
  const [isApiFailure, setIsApiFailure] = useState(false);
  const [isActionFailure, setIsActionFailure] = useState(false);
  const [isTableFailure, setIsTableFailure] = useState(false);
  const [isAutomateFailure, setIsAutomateFailure] = useState(false);
  const [isAssetFailure, setIsAssetFailure] = useState(false);
  const [isImageFailure, setIsImageFailure] = useState(false);
  const [isAudioFailure, setIsAudioFailure] = useState(false);
  const [isOnlineFailure, setIsOnlineFailure] = useState(false);

  const [isGraphInfo, setIsGraphInfo] = useState(false);
  const [isApiInfo, setIsApiInfo] = useState(false);
  const [isActionInfo, setIsActionInfo] = useState(false);
  const [isTableInfo, setIsTableInfo] = useState(false);
  const [isAutomateInfo, setIsAutomateInfo] = useState(false);
  const [isAssetInfo, setIsAssetInfo] = useState(false);
  const [isImageInfo, setIsImageInfo] = useState(false);
  const [isAudioInfo, setIsAudioInfo] = useState(false);
  const [isOnlineInfo, setIsOnlineInfo] = useState(false);

  const [isGraphDebug, setIsGraphDebug] = useState(false);
  const [isApiDebug, setIsApiDebug] = useState(false);
  const [isActionDebug, setIsActionDebug] = useState(false);
  const [isTableDebug, setIsTableDebug] = useState(false);
  const [isAutomateDebug, setIsAutomateDebug] = useState(false);
  const [isAssetDebug, setIsAssetDebug] = useState(false);
  const [isImageDebug, setIsImageDebug] = useState(false);
  const [isAudioDebug, setIsAudioDebug] = useState(false);
  const [isOnlineDebug, setIsOnlineDebug] = useState(false);

  const [isGraphFailure, setIsGraphFailure] = useState(false);
  const [isApiFailure, setIsApiFailure] = useState(false);
  const [isActionFailure, setIsActionFailure] = useState(false);
  const [isTableFailure, setIsTableFailure] = useState(false);
  const [isAutomateFailure, setIsAutomateFailure] = useState(false);
  const [isAssetFailure, setIsAssetFailure] = useState(false);
  const [isImageFailure, setIsImageFailure] = useState(false);
  const [isAudioFailure, setIsAudioFailure] = useState(false);
  const [isOnlineFailure, setIsOnlineFailure] = useState(false);

  const [isGraphInfo, setIsGraphInfo] = useState(false);
  const [isApiInfo, setIsApiInfo] = useState(false);
  const [isActionInfo, setIsActionInfo] = useState(false);
  const [isTableInfo, setIsTableInfo] = useState(false);
  const [isAutomateInfo, setIsAutomateInfo] = useState(false);
  const [isAssetInfo, setIsAssetInfo] = useState(false);
  const [isImageInfo, setIsImageInfo] = useState(false);
  const [isAudioInfo, setIsAudioInfo] = useState(false);
  const [isOnlineInfo, setIsOnlineInfo] = useState(false);

  const [isGraphDebug, setIsGraphDebug] = useState(false);
  const [isApiDebug, setIsApiDebug] = useState(false);
  const [isActionDebug, setIsActionDebug] = useState(false);
  const [isTableDebug, setIsTableDebug] = useState(false);
  const [isAutomateDebug, setIsAutomateDebug] = useState(false);
  const [isAssetDebug, setIsAssetDebug] = useState(false);
  const [isImageDebug, setIsImageDebug] = useState(false);
  const [isAudioDebug, setIsAudioDebug] = useState(false);
  const [isOnlineDebug, setIsOnlineDebug] = useState(false);

  const [isGraphFailure, setIsGraphFailure] = useState(false);
  const [isApiFailure, setIsApiFailure] = useState(false);
  const [isActionFailure, setIsActionFailure] = useState(false);
  const [isTableFailure, setIsTableFailure] = useState(false);
  const [isAutomateFailure, setIsAutomateFailure] = useState(false);
  const [isAssetFailure, setIsAssetFailure] = useState(false);
  const [isImageFailure, setIsImageFailure] = useState(false);
  const [isAudioFailure, setIsAudioFailure] = useState(false);
  const [isOnlineFailure, setIsOnlineFailure] = useState(false);

  const [isGraphInfo, setIsGraphInfo] = useState(false);
  const [isApiInfo, setIsApiInfo] = useState(false);
  const [isActionInfo, setIsActionInfo] = useState(false);
  const [isTableInfo, setIsTableInfo] = useState(false);
  const [isAutomateInfo, setIsAutomateInfo] = useState(false);
  const [isAssetInfo, setIsAssetInfo] = useState(false);
  const [isImageInfo, setIsImageInfo] = useState(false);
  const [isAudioInfo, setIsAudioInfo] = useState(false);
  const [isOnlineInfo, setIsOnlineInfo] = useState(false);

  const [isGraphDebug, setIsGraphDebug] = useState(false);
  const [isApiDebug, setIsApiDebug] = useState(false);
  const [isActionDebug, setIsActionDebug] = useState(false);
  const [isTableDebug, setIsTableDebug] = useState(false);
  const [isAutomateDebug, setIsAutomateDebug] = useState(false);
  const [isAssetDebug, setIsAssetDebug] = useState(false);
  const [isImageDebug, setIsImageDebug] = useState(false);
  const [isAudioDebug, setIsAudioDebug] = useState(false);
  const [isOnlineDebug, setIsOnlineDebug] = useState(false);

  const [isGraphFailure, setIsGraphFailure] = useState(false);
  const [isApiFailure, setIsApiFailure] = useState(false);
  const [isActionFailure, setIsActionFailure] = useState(false);
  const [isTableFailure, setIsTableFailure] = useState(false);
  const [isAutomateFailure, setIsAutomateFailure] = useState(false);
  const [isAssetFailure, setIsAssetFailure] = useState(false);
  const [isImageFailure, setIsImageFailure] = useState(false);
  const [isAudioFailure, setIsAudioFailure] = useState(false);
  const [isOnlineFailure, setIsOnlineFailure] = useState(false);

  const [isGraphInfo, setIsGraphInfo] = useState(false);
  const [isApiInfo, setIsApiInfo] = useState(false);
  const [isActionInfo, setIsActionInfo] = useState(false);
  const [isTableInfo, setIsTableInfo] = useState(false);
  const [isAutomateInfo, setIsAutomateInfo] = useState(false);
  const [isAssetInfo, setIsAssetInfo] = useState(false);
  const [isImageInfo, setIsImageInfo] = useState(false);
  const [isAudioInfo, setIsAudioInfo] = useState(false);
  const [isOnlineInfo, setIsOnlineInfo] = useState(false);

  const [isGraphDebug, setIsGraphDebug] = useState(false);
  const [isApiDebug, setIsApiDebug] = useState(false);
  const [isActionDebug, setIsActionDebug] = useState(false);
  const [isTableDebug, setIsTableDebug] = useState(false);
  const [isAutomateDebug, setIsAutomateDebug] = useState(false);
  const [isAssetDebug, setIsAssetDebug] = useState(false);
  const [isImageDebug, setIsImageDebug] = useState(false);
  const [isAudioDebug, setIsAudioDebug] = useState(false);
  const [isOnlineDebug, setIsOnlineDebug] = useState(false);

  const [isGraphFailure, setIsGraphFailure] = useState(false);
  const [isApiFailure, setIsApiFailure] = useState(false);
  const [isActionFailure, setIsActionFailure] = useState(false);
  const [isTableFailure, setIsTableFailure] = useState(false);
  const [isAutomateFailure, setIsAutomateFailure] = useState(false);
  const [isAssetFailure, setIsAssetFailure] = useState(false);
  const [isImageFailure, setIsImageFailure] = useState(false);
  const [isAudioFailure, setIsAudioFailure] = useState(false);
  const [isOnlineFailure, setIsOnlineFailure] = useState(false);

  const [isGraphInfo, setIsGraphInfo] = useState(false);
  const [isApiInfo, setIsApiInfo] = useState(false);
  const [isActionInfo, setIsActionInfo] = useState(false);
  const [isTableInfo, setIsTableInfo] = useState(false);
  const [isAutomateInfo, setIsAutomateInfo] = useState(false);
  const [isAssetInfo, setIsAssetInfo] = useState(false);
  const [isImageInfo, setIsImageInfo] = useState(false);
  const [isAudioInfo, setIsAudioInfo] = useState(false);
  const [isOnlineInfo, setIsOnlineInfo] = useState(false);

  const [isGraphDebug, setIsGraphDebug] = useState(false);
  const [isApiDebug, setIsApiDebug] = useState(false);
  const [isActionDebug, setIsActionDebug] = useState(false);
  const [isTableDebug, setIsTableDebug] = useState(false);
  const [isAutomateDebug, setIsAutomateDebug] = useState(false);
  const [isAssetDebug, setIsAssetDebug] = useState(false);
  const [isImageDebug, setIsImageDebug] = useState(false);
  const [isAudioDebug, setIsAudioDebug] = useState(false);
  const [isOnlineDebug, setIsOnlineDebug] = useState(false);

  const [isGraphFailure, setIsGraphFailure] = useState(false);
  const [isApiFailure, setIsApiFailure] = useState(false);
  const [isActionFailure, setIsActionFailure] = useState(false);
  const [isTableFailure, setIsTableFailure] = useState(false);
  const [isAutomateFailure, setIsAutomateFailure] = useState(false);
  const [isAssetFailure, setIsAssetFailure] = useState(false);
  const [isImageFailure, setIsImageFailure] = useState(false);
  const [isAudioFailure, setIsAudioFailure] = useState(false);
  const [isOnlineFailure, setIsOnlineFailure] = useState(false);

  const [isGraphInfo, setIsGraphInfo] = useState(false);
  const [isApiInfo, setIsApiInfo] = useState(false);
  const [isActionInfo, setIsActionInfo] = useState(false);
  const [isTableInfo, setIsTableInfo] = useState(false);
  const [isAutomateInfo, setIsAutomateInfo] = useState(false);
  const [isAssetInfo, setIsAssetInfo] = useState(false);
  const [isImageInfo, setIsImageInfo] = useState(false);
  const [isAudioInfo, setIsAudioInfo] = useState(false);
  const [isOnlineInfo, setIsOnlineInfo] = useState(false);

  const [isGraphDebug, setIsGraphDebug] = useState(false);
  const [isApiDebug, setIsApiDebug] = useState(false);
  const [isActionDebug, setIsActionDebug] = useState(false);
  const [isTableDebug, setIsTableDebug] = useState(false);
  const [isAutomateDebug, setIsAutomateDebug] = useState(false);
  const [isAssetDebug, setIsAssetDebug] = useState(false);
  const [isImageDebug, setIsImageDebug] = useState(false);
  const [isAudioDebug, setIsAudioDebug] = useState(false);
  const [isOnlineDebug, setIsOnlineDebug] = useState(false);

  const [isGraphFailure, setIsGraphFailure] = useState(false);
  const [isApiFailure, setIsApiFailure] = useState(false);
  const [isActionFailure, setIsActionFailure] = useState(false);
  const [isTableFailure, setIsTableFailure] = useState(false);
  const [isAutomateFailure, setIsAutomateFailure] = useState(false);
  const [isAssetFailure, setIsAssetFailure] = useState(false);
  const [isImageFailure, setIsImageFailure] = useState(false);
  const [isAudioFailure, setIsAudioFailure] = useState(false);
  const [isOnlineFailure, setIsOnlineFailure] = useState(false);

  const [isGraphInfo, setIsGraphInfo] = useState(false);
  const [isApiInfo, setIsApiInfo] = useState(false);
  const [isActionInfo, setIsActionInfo] = useState(false);
  const [isTableInfo, setIsTableInfo] = useState(false);
  const [isAutomateInfo, setIsAutomateInfo] = useState(false);
  const [isAssetInfo, setIsAssetInfo] = useState(false);
  const [isImageInfo, setIsImageInfo] = useState(false);
  const [isAudioInfo, setIsAudioInfo] = useState(false);
  const [isOnlineInfo, setIsOnlineInfo] = useState(false);

  const [isGraphDebug, setIsGraphDebug] = useState(false);
  const [isApiDebug, setIsApiDebug] = useState(false);
  const [isActionDebug, setIsActionDebug] = useState(false);
  const [isTableDebug, setIsTableDebug] = useState(false);
  const [isAutomateDebug, setIsAutomateDebug] = useState(false);
  const [isAssetDebug, setIsAssetDebug] = useState(false);
  const [isImageDebug, setIsImageDebug] = useState(false);
  const [isAudioDebug, setIsAudioDebug] = useState(false);
  const [isOnlineDebug, setIsOnlineDebug] = useState(false);

  const [isGraphFailure, setIsGraphFailure] = useState(false);
  const [isApiFailure, setIsApiFailure] = useState(false);
  const [isActionFailure, setIsActionFailure] = useState(false);
  const [isTableFailure, setIsTableFailure] = useState(false);
  const [isAutomateFailure, setIsAutomateFailure] = useState(false);
  const [isAssetFailure, setIsAssetFailure] = useState(false);
  const [isImageFailure, setIsImageFailure] = useState(false);
  const [isAudioFailure, setIsAudioFailure] = useState(false);
  const [isOnlineFailure, setIsOnlineFailure] = useState(false);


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

    // Renderizar el gráfico
    const { svg } = await mermaid.render(
      graphId,
      mermaidCode
    );


    return svg


  } catch (error) {
    console.error(error)
  }
}

const GenerateGraph = ({ text }) => {
  try {

    // let svg = 'edwsrftg'

    const [svg, setSvg] = useState('')

    const fn = async () => {
      // Renderizar el gráfico
      // const { svg: _svg } = await mermaid.render(
      //   graphId,
      //   mermaidCode
      // );

      const _svg = await fnGraph(text)

      // svg = _svg
      setSvg(_svg)
    }

    useEffect(() => {
      fn()
    }, [text])

    return (
      <div class={styles.mermaidGraph}
        dangerouslySetInnerHTML={{ __html: svg }}
      />
    )

  } catch (mermaidError) {
    console.error(
      "Error renderizando gráfico:",
      mermaidError
    );
    // insertMessageBot({
    //   text: `Error en el gráfico`,
    // });
  }
}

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

  // const result = [];

  const [result, setResult] = useState([])
  useEffect(() => {
    console.log('sortedAnnotations', sortedAnnotations)
    fn()
  }, [annotations])

  const fn = () => {
    let arr = []
    let currentIndex = 0;


    sortedAnnotations.forEach((annotation, i) => {
      console.log('annotation', annotation)
      // Add text before highlight
      if (annotation.url_citation.start_index > currentIndex) {
        arr.push(text.substring(currentIndex, annotation.url_citation.start_index));
      }

      // Add highlighted text
      arr.push(
        <span
          key={`highlight-${i}`}
          className={styles.highlightedCitation}
          onMouseEnter={(e) => handleMouseEnter(annotation, e)}
          onMouseLeave={() => setHoveredAnnotation(null)}
          onClick={() => handleClick(annotation)}
        >
          {text.substring(annotation.url_citation.start_index, annotation.url_citation.end_index)}
        </span>
      );

      // console.log('annotation', annotation.start_index, annotation.end_index, text.substring(annotation.start_index, annotation.end_index))

      // console.log('currentIndex', currentIndex, 'annotation.end_index', annotation.end_index)
      currentIndex = annotation.url_citation.end_index;
    });

    // Add remaining text
    if (currentIndex < text.length) {
      arr.push(text.substring(currentIndex));
    }

    setResult(arr)
  }

  // console.log('result', result)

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