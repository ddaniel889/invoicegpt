import styles from "./ChatView.module.css";
import { useRef, useEffect } from "react";
import { format, isToday, isYesterday, parseISO } from "date-fns";

import { useDispatch, useSelector } from "react-redux";
import PanelTemplate from "../../components/PanelTemplate/PanelTemplate.jsx";
import apiBackend from "@src/apiBackend.js";
import { v4 as uuidv4 } from "uuid"; // Add this import at the top with other imports
import { ReactComponent as BlackClip } from "../../assets/paperClipBlack.svg";
import { ReactComponent as BlackMicrophone } from "../../assets/paperMicrophone.svg";
import { ReactComponent as AddPlus } from "../../assets/addPlus.svg";
import { ReactComponent as DownloadIcon } from "../../assets/downloadIconGray.svg";

import { ReactComponent as DotsNotification } from "../../assets/dotsNotification.svg";
import { useParams, useNavigate, useLocation } from "react-router-dom";
import { ReactComponent as Arrow } from "../../assets/BlackDiagonalArrow.svg";
import { ReactComponent as ArrowLeft } from "../../assets/ArrowLeftWhite.svg";

import { ReactComponent as GrayDiagonalArrow } from "../../assets/GrayDiagonalArrow.svg";
import { ReactComponent as ImageIcon } from "../../assets/imageIcon.svg";
import { ReactComponent as FileIcon } from "../../assets/fileIcon.svg";

import { ReactComponent as Pinned } from "../../assets/PinnedIcon.svg";
import { ReactComponent as NotPinned } from "../../assets/NotPinned.svg";
import ImageEmpty from "../../assets/ImageEmpty.svg";
import React, { useState } from "react";
import arrowUp from "../../assets/arrowUp.svg";
import facturaGPT from "../../assets/FacturaLogoIconGreen.svg";
import facturaGPTWhite from "../../assets/FacturaGPTW.svg";
import createBill from "../../assets/createBill.svg";
import analizeBill from "../../assets/analizeBill.svg";
import askDocument from "../../assets/askDocument.svg";
import askClient from "../../assets/askClient.svg";
import askAssets from "../../assets/askAssets.svg";
import askHelp from "../../assets/askHelp.svg";
import { ReactComponent as DotsOptions } from "../../assets/optionDots.svg";
import pencilSquareIcon from "../../assets/pencilSquareIcon.svg";
import grayAgentIcon from "../../assets/grayAgentIcon.svg";
import orangeAgentIcon from "../../assets/orangeAgentIcon.svg";
import SearchIconWithIcon from "../../components/SearchIconWithIcon/SearchIconWithIcon.jsx";
import l from "../../assets/lIcon.svg";

import ModalConnectionGoogle from "../../components/Automate/Components/GmailFormCreateAutomate/ModalAddConnectionGmail.jsx";

import {
  fetchByMenu,
  fetchByChat,
  sendMessage,
  deleteChat,
  validateTokenGPT,
} from "@src/actions/chat";

import { clearCurrentChat } from "@src/slices/chatSlices";
import useFocusShortcut from "../../../../utils/useFocusShortcut.js";
import useSwipe from "../../../../utils/useSwipe.jsx";
import ChatTags from "./ChatTags/ChatTags.jsx";
import mermaid from "mermaid";

// Inicializar mermaid
mermaid.initialize({
  startOnLoad: true,
  theme: "default",
  securityLevel: "loose",
});
import FloatingMenu from "../../components/FloatingMenu/FloatingMenu.jsx";
import NewAgentComponent from "../../components/NewAgentComponent/NewAgentComponent.jsx";
import { createAsyncThunk } from "@reduxjs/toolkit";
import { getAgents } from "../../../../actions/agents.js";

import {
  deleteAgent,
  getAgentById,
  updateAgent,
} from "../../../../actions/chat.js";

import { apiUrl } from "../../../../apiBackend.js";
import CorporativeModalText from "../../components/CorporativeModalText/CorporativeModalText.jsx";
import Button from "../../components/Button/Button.jsx";

// import user from "../../../../../app/services/user.js";

const ChatMenu = ({
  chatId,
  agentId,
  leftWidth,
  setShowNewAgent,
  selectedAgent,
  setSelectedAgent,
  setIdSelectedAgent,
  setMessages,
}) => {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const [typesChatsBtn, setTypesChatsBtn] = useState(0);
  const {
    chatList,
    searchTerm: searchTermState,
    loading,
  } = useSelector((state) => state.chat);

  useEffect(() => {
    dispatch(fetchByMenu({ query: searchTermState }));
  }, [searchTermState, dispatch]);

  const [chats, setChats] = useState([]);
  const [isOpenMenu, setIsOpenMenu] = useState({});

  useEffect(() => {
    if (chatList.length > 0) {
      setChats(chatList);
      console.log("!!!chatList", chatList);
    }
  }, [chatList]);

  // Asegurarse de que sortChat esté correctamente definido
  const sortChat = chats.reduce((acc, chat) => {
    console.log('mostrando los chats:',chat)
    if (chat.typeChat === "agentConfiguration") return acc; // ❌ Excluir estos chats
  
    const olderGroup = chat.older || 0;
    if (!acc[olderGroup]) acc[olderGroup] = [];
    acc[olderGroup].push(chat);
    return acc;
  }, {});
  

  const searchInputRef = useRef(null);
  const [searchTerm, setSearchTerm] = useState("");
useEffect(() => {
  dispatch(clearCurrentChat());
}, [])

  const addMessage = () => {
    console.log("addMessage");
    dispatch(clearCurrentChat());
    navigate(`/admin/chat/${uuidv4()}`);
  };

  const handleDeleteMessage = async (chatId) => {
    console.log("handleDeleteMessage", chatId);
    // dispatch(deleteChat({ chatId }));
    await dispatch(deleteChat({ chatId }));
    setSelectedOption(false);
  };
  const [selectedChat, setSelectedChat] = useState(null);
  const [tempChatNames, setTempChatNames] = useState({});

  const handleChangeName = async (chatId) => {
    console.log("handleChangeName", chatId);
    setSelectedOption(false);
    setSelectedChat(chatId);
    const selectedChat = chats.find((chat) => chat.id === chatId);
    if (selectedChat) {
      setTempChatNames((prev) => ({ ...prev, [chatId]: selectedChat.name }));
    }
  };

  const handleFixChat = async (chatId) => {
    console.log("handleFixChat", chatId);
    // dispatch(deleteChat({ chatId }));
    await dispatch(deleteChat({ chatId }));
    setSelectedOption(false);
  };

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

  const isMobile = windowWidth <= 768; // Usar el ancho de la ventana actualizado
  // Manejador para ocultar el menú
  const handleMenuClose = () => {
    setLeft(-100);
  };

  const [swiped, setSwiped] = useState(false);

  useSwipe(setSwiped);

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
  } = useSelector((state) => state.agents);
  const user = localStorage.getItem("user");
  const userJson = JSON.parse(user);
  const token = userJson.accessToken;
  const [filteredAgents, setFilteredAgents] = useState([]);

  const [optionsSelectedAgent, setOptionsSelectedAgent] = useState(false);

  useEffect(() => {
    if (token) {
      dispatch(getAgents({ token }));
    }
    console.log(agents.agents);
  }, [dispatch, token]);

  // Filtrar agentes cuando `searchTerm` cambie
  useEffect(() => {
    console.log(agents.agents);
    if (searchTerm.trim() === "") {
      setFilteredAgents(agents.agents); // Si no hay búsqueda, mostrar todos los agentes
    } else {
      setFilteredAgents(
        agents.agents.filter((agent) =>
          agent.name.toLowerCase().includes(searchTerm.toLowerCase())
        )
      );
    }
  }, [searchTerm, agents]);
  const handleTogglePinned = async (agentId, currentPinned = false) => {
    if (!token) {
      console.error("Token no disponible, evitando la petición");
      return;
    }

    try {
      console.log("Agent ID:", agentId);
      console.log("Token:", token);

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
      console.log("Agent ID:", chatId);
      console.log("Token:", token);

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
      console.log("Agent ID:", chatId);
      console.log("Token:", token);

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
          iconRight={grayAgentIcon}
          classNameIconRight={styles.searchContainerL}
          onClickIconRight={() => addMessage()}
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
                  }}
                  headerStyle={{ padding: "8px 12px" }}
                >
                  <ArrowLeft />
                </Button>

                <div className={styles.selectedAgentContainer}>
                  <img src={selectedAgent.img || ImageEmpty} alt="" />
                  {selectedAgent.name}
                  <div className={styles.pinnedIcon}>
                    {selectedAgent.pinned ? <Pinned /> : <NotPinned />}
                  </div>
                  <div className={styles.chatMenuSettings}>
                    <button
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
                      <DotsOptions className={styles.icon} />
                    </button>
                  </div>
                </div>
              </div>
              {searchTerm !== "" && Object.keys(sortChat).length === 0 ? (
                <div className={styles.noChats}>
                  <p>Ningún chat coincide con esta búsqueda.</p>
                </div>
              ) : Object.keys(sortChat).length === 0 ? (
                <div className={styles.noChats}>
                  <p>Actualmente no tienes chats.</p>
                  <p>Envía un mensaje para iniciar un chat nuevo.</p>
                </div>
              ) : (
                Object.entries(sortChat).map(([group, chatArray]) => {
                  let groupTitle = "Antiguo";

                  // Definir el título de los grupos por fecha
                  if (group == 0) groupTitle = "Hoy";
                  else if (group == 1) groupTitle = "Hoy";
                  else if (group > 1 && group < 7) groupTitle = "Esta semana";
                  else if (group >= 7 && group < 14)
                    groupTitle = "Semana pasada";
                  else if (group >= 14 && group < 30) groupTitle = "Este mes";
                  else if (group >= 30 && group < 60) groupTitle = "Mes pasado";
                  else if (group >= 60) groupTitle = "Hace varios meses";
                  const filteredChats = chatArray.filter(
                    (chat) => chat.agent === selectedAgent.name
                  );

                  // Si no hay chats después de filtrar, mostrar el mensaje de no chats
                  if (filteredChats.length === 0) {
                    return (
                      <div key={group} className={styles.noChat}>
                        <h3>{groupTitle}</h3>
                        <span>No hay chats para este grupo.</span>
                      </div>
                    );
                  }
                  return (
                    <div key={group}>
                      <h3>{groupTitle}</h3>
                      <ul>
                        {filteredChats
                          .sort((a, b) => b.pinned - a.pinned) // Ordenar por 'pinned'
                          .map((chat) => (
                            <li
                              key={chat.id}
                              className={`${chatId === chat.id ? styles.active : ""}`}
                              onClick={() =>
                                navigate(`/admin/chat/${agentId}/${chat.id}`)
                              }
                            >
                              {selectedChat != chat?.id ? (
                                <>
                                  <span>
                                    {tempChatNames[chat.id] ||
                                      chat.name ||
                                      "Chat Nuevo"}
                                  </span>
                                  <div className={styles.pinnedIcon}>
                                    {chat.pinned ? <Pinned /> : <NotPinned />}
                                  </div>
                                </>
                              ) : (
                                <input
                                  type="text"
                                  value={tempChatNames[chat.id] || ""}
                                  className={
                                    selectedChat == chat?.id &&
                                    styles.selectedChat
                                  }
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
                                  onClick={(e) => {
                                    setOptionsSelectedAgent(false);
                                    setSelectedOption({
                                      chat,
                                      x: e.clientX,
                                      y: e.clientY,
                                    });
                                  }}
                                >
                                  <DotsOptions className={styles.icon} />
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
                  {[...filteredAgents] // Hacemos una copia del array antes de ordenar
                    .sort((a, b) => b.pinned - a.pinned) // Ordena por "pinned", primero los true
                    .map((agent) => (
                      <li
                        key={agent._id}
                        onClick={() => {
                          setSelectedAgent({
                            _id: agent._id,
                            img: agent.img,
                            name: agent.name,
                            pinned: agent.pinned,
                            instructions: agent.instructions,
                          });
                          console.log("seleccionando agente:", agent);
                          console.log(`/admin/chat/${agent._id}/${chatId}`);
                          navigate(`/admin/chat/${agent._id}/${chatId}`);
                        }}
                      >
                        <div className={styles.agentInfo}>
                          <img src={agent.img || ImageEmpty} alt="" />
                          {agent.name || "Agente Nuevo"}
                        </div>

                        <div className={styles.pinnedIcon}>
                          {agent.pinned ? <Pinned /> : <NotPinned />}
                        </div>
                        <div className={styles.chatMenuSettings}>
                          <button
                            onClick={(e) => {
                              e.stopPropagation();
                              setSelectedOption({
                                agent,
                                x: e.clientX,
                                y: e.clientY,
                              });
                            }}
                          >
                            <DotsOptions className={styles.icon} />
                          </button>
                        </div>
                      </li>
                    ))}
                </ul>
              ) : (
                <div className={styles.noFilesContainer}>
                  <h3>No se encontraron agentes</h3>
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
                    console.log(selectedOption?.agent?._id);
                    if (selectedAgent) {
                      setIdSelectedAgent(selectedAgent._id);
                    } else {
                      setIdSelectedAgent(selectedOption.agent._id);
                    }
                    setShowNewAgent(true);
                    setSelectedOption(null);
                  }}
                >
                  Editar Agente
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
                      ? "Desfijar "
                      : "Fijar "
                    : selectedOption.agent?.pinned
                      ? "Desfijar "
                      : "Fijar "}
                  Agente
                </li>
                <li
                  onClick={async () => {
                    console.log("antes de eliminar");
                    console.log(selectedOption?.agent?._id);
                    console.log(selectedAgent?._id);

                    if (selectedOption || selectedAgent) {
                      try {
                        await dispatch(
                          deleteAgent({
                            agentId:
                              selectedOption?.agent?._id || selectedAgent._id,
                          })
                        ).unwrap();
                        console.log("Agente eliminado correctamente");
                      } catch (error) {
                        console.error("Error eliminando el agente:", error);
                        return; // Detener la ejecución si hay un error
                      }
                    }
                    setSelectedAgent(null);
                    setSelectedOption(null);
                    dispatch(getAgents({})); // Ahora se ejecuta solo si la eliminación fue exitosa
                  }}
                >
                  Eliminar Agente
                </li>
              </>
            ) : (
              <>
                <li
                  onClick={() => handleDeleteMessage(selectedOption.chat?.id)}
                >
                  Eliminar chat
                </li>
                <li
                  onClick={() =>
                    handleTogglePinnedChat(
                      selectedOption.chat.id,
                      selectedOption.chat.pinned
                    )
                  }
                >
                  {selectedOption.chat.pinned ? "Desfijar " : "Fijar "}
                  chat
                </li>
                <li onClick={() => handleChangeName(selectedOption.chat?.id)}>
                  Cambiar nombre
                </li>
                {/* <li onClick={() => handleFixChat(selectedOption.chat?.id)}>
                  Fijar chat
                </li> */}
              </>
            )}
          </ul>
        )}
      </div>
    </div>
  );
};

export const ChatBody = ({
  isLoadBot,
  handleChat,
  messages,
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
  setChatAgentId,
}) => {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const [isFocused, setIsFocused] = useState(false);
  const messageContainerRef = useRef(null);
  // Efecto para hacer scroll cuando cambian los mensajes
  useEffect(() => {
    if (messageContainerRef.current) {
      messageContainerRef.current.scrollTop =
        messageContainerRef.current.scrollHeight;
    }
  }, [messages]);

  const actions = [
    {
      id: 0,
      img: orangeAgentIcon,
      text: "Crea un Agente",
      action: () => {
        // const new_id = uuidv4();
        console.log("new_idnew_idnew_id");
        // setChatAgentId(new_id);
        setIdSelectedAgent(null);
        setShowNewAgent(true);
      },
    },
    {
      id: 1,
      img: analizeBill,
      text: "Analiza tu Facturación",
    },
    {
      id: 2,
      img: analizeBill,
      text: "Crea una Factura",
    },
    {
      id: 3,
      img: askDocument,
      text: "Pregunta sobre tus Documentos",
    },
    {
      id: 4,
      img: askAssets,
      text: "Pregunta sobre tus Activos",
    },
    {
      id: 5,
      img: askClient,
      text: "Pregunta sobre tus Clientes",
    },
    {
      id: 6,
      img: askHelp,
      text: "Pide Ayuda",
    },
  ];

  const [seeHistory, setSeeHistory] = useState(false);

  const [isModalAutomate, setIsModalAutomate] = useState(false);
  const [isOpen, setIsOpen] = useState(false);

  const [showCreateFolder, setShowCreateFolder] = useState(false);
  const [showLocationModal, setShowLocationModal] = useState(false);

  const [showNewTagModal, setShowNewTagModal] = useState(false);
  const [showNewContact, setShowNewContact] = useState(false);
  const [showNewProduct, setShowNewProduct] = useState(false);
  const [showNewBill, setShowNewBill] = useState(false);
  const [showUploadFile, setShowUplaodFile] = useState(false);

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

  const handleFileChange = (e) => {
    console.log("hola");
    const file = e.target.files[0];
    if (file) {
      setFileInfo({
        name: file.name,
        size: (file.size / 1024).toFixed(2) + " KB", // Convertir bytes a KB
      });
    }
  };
  const handleButtonClick = () => {
    // Ejecuta el click en el input invisible
    fileInputRef.current.click();
  };

  const [isListening, setIsListening] = useState(false);
  const [transcript, setTranscript] = useState("");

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

      const SpeechRecognition =
        window.SpeechRecognition || window.webkitSpeechRecognition;
      const recognition = new SpeechRecognition();

      // Configurar el reconocimiento
      recognition.lang = "es-ES"; // O el idioma que prefieras
      recognition.continuous = true;
      recognition.interimResults = true;

      recognition.onstart = () => {
        setIsListening(true);
        // Opcional: mostrar feedback visual
        console.log("Escuchando...");
      };

      recognition.onresult = (event) => {
        const current = event.resultIndex;
        const transcription = event.results[current][0].transcript;
        setTranscript(transcription);

        // Si quieres actualizar directamente el input del chat
        if (event.results[current].isFinal) {
          // Asumiendo que tienes un estado para el mensaje del chat
          // setMessage(prev => prev + transcription);
          // setInputValue(prev => prev + transcription);
          setIsListening(false);
          handleChat({
            text: transcription,
            agent: selectedAgent?.name,
          });
        }
      };

      recognition.onerror = (event) => {
        console.error("Error en reconocimiento:", event.error);
        setIsListening(false);
      };

      recognition.onend = () => {
        setIsListening(false);
        // Opcional: mostrar feedback visual
        console.log("Reconocimiento finalizado");
      };

      // Iniciar/Detener reconocimiento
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
      console.log("response validateTokenGPT", response);
      if (response.payload.success) {
        setIsTokenValid("auth");
      } else {
        setIsTokenValid("not-auth");
      }
    };

    fn();
  }, []);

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
      return <p className={styles.loading}>Verificando token...</p>;
    }

    if (isTokenValid == "not-auth") {
      return (
        <p className={styles.errorAlert}>
          Introduce un{" "}
          <a
            href="https://platform.openai.com/settings/organization/api-keys"
            target="_blank"
          >
            token
          </a>{" "}
          válido para usar FacturaGPT.
        </p>
      );
    }

    if (isTokenValid == "auth") {
      return (
        <p className={styles.errorAlert}>
          FacturaGPT puede cometer errores. Revise la información importante.
        </p>
      );
    }
  };

  const renderApi = (type) => {
    console.log("tocoo", type);
    switch (type) {
      case "google":
        return <ModalConnectionGoogle />;
    }

    return <div>Continua el juego aqui y metemos algo de miedo</div>;
  };

  const recommendedQuestions = [
    "¿Cómo puedo analizar mis facturas para detectar inconsistencias?",
    "¿Qué datos necesito para emitir una factura correcta?",
    "¿FacturaGPT puede identificar clientes con pagos atrasados?",
    "¿Cómo calcular correctamente el IVA o impuestos aplicables?",
    "¿Cómo comparar mis ingresos entre diferentes periodos?",
    "¿Puedo extraer información clave de mis facturas automáticamente?",
    "¿Cómo verifico si una factura cumple con los requisitos fiscales?",
    "¿Qué clientes generan más ingresos en mi negocio?",
    "¿Puedo detectar errores contables en mis registros?",
    "¿Cómo identificar clientes con historial de pagos tardíos?",
    "¿FacturaGPT puede identificar gastos deducibles en mis facturas?",
    "¿Cómo puedo ver el historial de facturación de un cliente específico?",
    "¿Cómo gestionar facturas recurrentes de manera automática?",
    "¿Qué tendencias puedo identificar en mi facturación?",
    "¿Puedo visualizar gráficos de evolución de mis facturas?",
  ];

  const imageExtensions = ["png", "jpg", "jpeg", "gif", "bmp", "svg", "webp"];

  const groupedMessages = (messages || []).reduce((acc, message) => {
    let date = new Date(message.timestamp);
  
    // Si la fecha no es válida, agruparla como "Hoy"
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
  
  console.log("userDatauserDatauserData", userData);
  return (
    <div className={styles.chatContainerPage}>
      <div className={styles.chatContainer}>
        <div
          className={`${styles.messageContainer} `}
          ref={messageContainerRef}
        >
          {messages?.length === 0 && (
            <div className={`${styles.initialMessage}`}>
              {isAgentPopup ? (
                <div>
                  Prueba tu GPT conversando con nuestros modelos y ajusta su
                  rendimiento en tiempo real.
                </div>
              ) : inputValue.length >= 1 ? (
                <h2>¿En qué puedo ayudarte?</h2>
              ) : (
                <>
                  <div className={styles.facturaGPTLogo}>
                    <img src={facturaGPT} alt="Icon" />
                  </div>
                  <h2>
                    Obtén respuestas. Encuentra inspiración. Aumenta tu
                    productividad.
                  </h2>
                  <div className={styles.messageSettings}>
                    <p>
                      Antes de hablar con FacturaGPT, debes completar tu
                      información en la sección de Ajustes.
                    </p>
                    <span>
                      Esto garantiza que todos los datos necesarios estén
                      presentes y evita errores en el proceso de facturación.
                    </span>
                  </div>
                </>
              )}
            </div>
          )}
          {Object.entries(groupedMessages).map(([dayKey, messagesForDay]) => {
            let dateObj;

            try {
              dateObj = new Date(messagesForDay[0]?.timestamp);
              if (isNaN(dateObj.getTime())) throw new Error("Invalid date");
            } catch (error) {
              console.error(
                "Error parsing date:",
                messagesForDay[0]?.timestamp
              );
              dateObj = new Date(); // Agrupar como "Hoy" si hay error
            }

            let label = format(dateObj, "MMMM dd, yyyy");
            if (isToday(dateObj)) label = "Hoy";
            else if (isYesterday(dateObj)) label = "Ayer";

            return (
              <div key={dayKey} className={styles.dateSeparatorContainer}>
                <div className={styles.dateSeparator}>
                  <span>{label}</span>
                </div>
                {messagesForDay.map((message, index) => (
                  <>
                    {/* Aquí va tu lógica actual de renderizado */}
                    {message.type == "me" ? (
                      <div
                        className={`${styles.message} ${styles.userMessage}`}
                      >
                        <p>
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
                        <div className={styles.avatar}>{"A"}</div>
                      </div>
                    ) : message.type == "bot" ? (
                      <div className={`${styles.message} ${styles.botMessage}`}>
                        <img src={facturaGPTWhite} className={styles.avatar} />
                        {message.isGraph ? (
                          <div
                            dangerouslySetInnerHTML={{ __html: message.text }}
                          />
                        ) : message.isApi ? (
                          <div className={styles.isApi}>
                            <div className={styles.message}>
                              <p>
                                Sigue los siguientes pasos para conectarte a la
                                api de {message.text}.
                              </p>
                            </div>
                            {renderApi(message.text)}
                          </div>
                        ) : (
                          <p
                            dangerouslySetInnerHTML={{ __html: message.text }}
                          />
                        )}
                      </div>
                    ) : null}
                  </>
                ))}
              </div>
            );
          })}

          {false && (
            <div className={`${styles.message} ${styles.botMessage}`}>
              <img src={facturaGPTWhite} className={styles.avatar} />
              <p>Cargando..</p>
            </div>
          )}
        </div>
        {selectedAgent?.instructions?.length > 0 && (
          <div className={styles.buttonContainer}>
            {selectedAgent.instructions.map((instruction, index) => (
              <button key={index}>{instruction}</button>
            ))}
          </div>
        )}
        {isAgentPopup
          ? userData?.instructions && (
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
          <div className={styles.chat}>
            <textarea
              spellCheck="false"
              type="text"
              placeholder="Habla con FacturaGPT"
              value={inputValue}
              onFocus={() => setIsFocused(true)}
              onBlur={() => setIsFocused(false)}
              onChange={(e) => setInputValue(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter" && !e.shiftKey) {
                  // verifyToken(e.target.value);
                  e.preventDefault(); // Prevents newline
                  handleChat({ text: inputValue, agent: selectedAgent?.name });
                }
              }}
            />
            {fileInfo && (
              <div className={styles.fileContainer}>
                <div
                  className={styles.deleteFileButton}
                  onClick={() => setFileInfo(null)}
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
            <div className={styles.optionsChat}>
              {inputValue && !isAgentPopup && (
                <>
                  <button
                    data-tooltip="Más opciones aquí"
                    onClick={() => setIsOpen((prev) => !prev)}
                  >
                    <AddPlus />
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

                  <button
                    data-tooltip="Centro de Ayuda"
                    onClick={() => navigate("/help")}
                  >
                    <DotsNotification /> Ayuda
                  </button>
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
                data-tooltip="Adjuntar archivo"
                onClick={handleButtonClick}
              >
                <BlackClip />
              </button>
              <button
                data-tooltip={!isListening ? "Hablar por voz" : "Detener voz"}
                onClick={handleButtonMicrophone}
                style={{ opacity: !isListening ? 1 : 0.6 }}
              >
                <BlackMicrophone />
              </button>
              <button
                className={`${styles.sendMessageBtn} `}
                onClick={() =>
                  handleChat({
                    text: inputValue,
                  })
                }
                disabled={!inputValue}
              >
                <img src={arrowUp} alt="Icon" />
              </button>
            </div>
            {messages?.length === 0 &&
              inputValue &&
              // && isFocused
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
                          onMouseDown={() => handleChat({ text })}
                        >
                          <p>
                            <span style={{ color: "black" }}>
                              {text.slice(0, matchIndex)}
                            </span>

                            <span style={{ color: "black" }}>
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

          {!isAgentPopup && renderMessage()}

          {!inputValue && messages?.length === 0 && !isAgentPopup && (
            <div className={styles.buttonContainer}>
              {actions.map((action, index) => (
                <button key={index} onClick={() => handleChat(action)}>
                  <img src={action.img} alt="Icon" />
                  {action.text}
                  <GrayDiagonalArrow />
                </button>
              ))}
            </div>
          )}
        </div>

        {!inputValue && messages?.length === 0 && !isAgentPopup && (
          <ChatTags handleChat={handleChat} />
        )}
      </div>
    </div>
  );
};

const ChatView = () => {
  const { agentId, chatId } = useParams();
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const [menuOpenChat, setMenuOpenChat] = useState(false);

  const [messages, setMessages] = useState([]);
  const [inputValue, setInputValue] = useState("");
  const [selectedAgent, setSelectedAgent] = useState(null);
  const [selectedLanguage, setlanguage] = useState(null);
  const { currentChat, loading } = useSelector((state) => state.chat);
  const [chatAgentId, setChatAgentId] = useState(null);

  useEffect(() => {
    console.log("id del agente", agentId);
    dispatch(
      getAgentById({
        idSelectedAgent: agentId,
        setUserData: setSelectedAgent,
        setlanguage,
      })
    );
  }, [agentId]);

  useEffect(() => {
    const uuidV4Regex =
      /^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;

    if (!chatId || !uuidV4Regex.test(chatId)) {
      const new_id = uuidv4();
      console.log("new_id", new_id);
      navigate(`/admin/chat/${new_id}`);
    } else {
      console.log("loading chatId", chatId);
      dispatch(fetchByChat({ chatId: chatId }));
    }
  }, [chatId]);

  useEffect(() => {
    console.log("currentChat!1", currentChat);
    if (currentChat.messages?.length > 0) {
      setMessages(currentChat.messages);
    } else {
      setMessages([]);
    }
  }, [currentChat]);

  useEffect(() => {
    const uuidV4Regex =
      /^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;
    if (!chatId || !uuidV4Regex.test(chatId)) {
      const new_id = uuidv4();
      console.log("new_id", new_id);
      navigate(`/admin/chat/${agentId}/${new_id}`);
    } else {
    }
    dispatch(fetchByChat({ chatId: chatId }));
  }, [chatId, dispatch]);

  const [isLoadBot, setIsLoadBot] = useState(false);
  const [showCorporativeModal, setShowCorporativeModal] = useState(false);
  const [corporativeTitle, setCorporativeTitle] = useState("");
  const [corporativeMessage, setCorporativeMessage] = useState("");

  const handleSendMessage = async (text = false, agent) => {
    if (agent == "" || agent == undefined) {
      setShowCorporativeModal(true);
      setCorporativeTitle("Es necesario seleccionar un agente");
      setCorporativeMessage(
        "Selecciona un agente para habilitar el envío del mensaje."
      );

      return;
    }
    try {
      setIsLoadBot(true);

      if (text) {
        setMessages([...messages, { text: text, type: "me", agent }]);
        setInputValue("");
      }
      console.log("messagesmessagesmessages", messages);
      console.log("ini");
      // const chatId = user._id.split('_').pop()
      const user = localStorage.getItem("user");
      const userJson = JSON.parse(user);
      const token = userJson.accessToken;
      console.log("ttt", token);

      // action agent
      console.log(agent);
      await fetch(`${apiUrl}/api/chat/${chatId}/messages`, {
        method: "POST",
        body: JSON.stringify({
          text: text, // Manteniendo la variable text
          agent: agent, // Agregando la variable agent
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
          }) => {
            setMessages((prevMessages) => {
              const newMessages = [...prevMessages];
              // console.log('eeee', text)
              accumulatedText += text;

              if (
                newMessages.length > 0 &&
                newMessages[newMessages.length - 1].type === "bot"
              ) {
                newMessages[newMessages.length - 1].text = accumulatedText;
                newMessages[newMessages.length - 1].isGraph = isGraph;
                newMessages[newMessages.length - 1].isApi = isApi;
              } else {
                newMessages.push({
                  // text: content,
                  text: accumulatedText,
                  type: "bot",
                  isGraph: isGraph,
                  isApi: isApi,
                });
              }
              return newMessages;
            });
          };

          const processStream = async () => {
            while (true) {
              const { done, value } = await reader.read();
              if (done) break;

              const chunk = decoder.decode(value, { stream: true });
              accumulatedChunks += chunk;

              let lines = accumulatedChunks.split("\n");
              accumulatedChunks = lines.pop();

              for (const line of lines) {
                if (line.trim()) {
                  try {
                    const chunk = JSON.parse(line);
                    // const text = chunk.data.text;
                    const { text, type } = chunk.data;
                    console.log("data", chunk);

                    // Verificar si es un gráfico
                    if (type === "graph") {
                      console.log("chunk type", text, type);
                      const mermaidCode = `pie
                      title ${text.title || "Distribución"}
                  ${text.slices
                    .map(
                      (slice) =>
                        `    "${slice.name || slice.label}" : ${slice.value || slice.count}`
                    )
                    .join("\n")}`;

                      console.log("Mermaid code generado:", mermaidCode); // Para depurar

                      // Crear un ID único para el div del gráfico
                      const graphId = `mermaid-${Date.now()}`;

                      try {
                        // Renderizar el gráfico
                        const { svg } = await mermaid.render(
                          graphId,
                          mermaidCode
                        );
                        insertMessageBot({
                          text: `<div class="${styles.mermaidGraph}">${svg}</div>`,
                          isGraph: true,
                        });
                      } catch (mermaidError) {
                        console.error(
                          "Error renderizando gráfico:",
                          mermaidError
                        );
                        console.log("Código Mermaid:", mermaidCode);
                        insertMessageBot({
                          text: `Error en el gráfico`,
                        });
                      }
                    } else if (type === "api") {
                      insertMessageBot({ text, isApi: true });
                    } else {
                      // Mensaje normal de texto
                      insertMessageBot({ text });
                    }
                  } catch (error) {
                    console.error("Failed to parse JSON:", error);
                  }
                }
              }
            }
          };
          processStream()
            .then(() => {})
            .catch(console.error);
        }
      });
    } catch (error) {
      console.log("error handleSendMessage", error);
    }
  };

  const handleChat = (action) => {
    console.log("chataction", action);
    if (action.id == 0) {
      setShowNewAgent(true);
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
       console.log("new_idnew_idnew_id");
       setChatAgentId(new_id);
      setIdSelectedAgent(null);
      // navigate(`/admin/panel`);
    } else if (action.id == 1) {
      navigate(`/admin/home`);
    } else if (action.id == 5) {
      navigate(`/contact`);
    } else if (action.id == 6) {
      navigate(`/help`);
    } else if (!action.id) {
      console.log(action);
      handleSendMessage(action.text, action.agent);
    }
  };

  const [leftWidth, setLeftWidth] = useState(200); // Establecer el ancho inicial al 50%
  const isResizing = useRef(false); // Para detectar cuando el usuario está arrastrando
  const startX = useRef(0); // Almacenar la posición inicial del ratón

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
  const [windowWidth, setWindowWidth] = useState(window.innerWidth);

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

  const isMobile = windowWidth <= 768; // Usar el ancho de la ventana actualizado
  const toggleMenu = () => {
    setMenuOpenChat(!menuOpenChat);
  };
  const location = useLocation();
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
  return (
    <PanelTemplate
      menuOpenChat={menuOpenChat}
      setMenuOpenChat={setMenuOpenChat}
      setSwiped={setSwiped}
      swiped={swiped}
      customContentTemplate={{
        width: "100vw",
      }}
    >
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
        />
        {!isMobile && (
          <div
            style={{
              height: "100%",
              width: "8px",
              cursor: "ew-resize",
              // background: "white",
            }}
            onMouseDown={handleMouseDown}
          ></div>
        )}
        <ChatBody
          isLoadBot={isLoadBot}
          handleChat={handleChat}
          messages={messages}
          inputValue={inputValue}
          setInputValue={setInputValue}
          setShowNewAgent={setShowNewAgent}
          setUserData={setUserData}
          setIdSelectedAgent={setIdSelectedAgent}
          setSelectedAgent={setSelectedAgent}
          selectedAgent={selectedAgent}
          userData={userData}
          setChatAgentId={setChatAgentId}
        />
        {showNewAgent && (
          <NewAgentComponent
            setShowNewAgent={setShowNewAgent}
            idSelectedAgent={idSelectedAgent}
            setUserData={setUserData}
            userData={userData}
            chatAgentId={chatAgentId}
          />
        )}

        {showCorporativeModal && (
          <CorporativeModalText
            title={corporativeTitle}
            message={corporativeMessage}
            setState={setShowCorporativeModal}
          />
        )}
      </div>
    </PanelTemplate>
  );
};

export default ChatView;
