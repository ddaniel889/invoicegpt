import styles from "./ChatView.module.css";
import { useRef, useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import PanelTemplate from "../../components/PanelTemplate/PanelTemplate.jsx";

import { v4 as uuidv4 } from "uuid"; // Add this import at the top with other imports
import { ReactComponent as BlackClip } from "../../assets/paperClipBlack.svg";
import { ReactComponent as BlackMicrophone } from "../../assets/paperMicrophone.svg";
import { ReactComponent as AddPlus } from "../../assets/addPlus.svg";
import { ReactComponent as DotsNotification } from "../../assets/dotsNotification.svg";
import { useParams, useNavigate, useLocation } from "react-router-dom";
import { ReactComponent as Arrow } from "../../assets/BlackDiagonalArrow.svg";
import { ReactComponent as GrayDiagonalArrow } from "../../assets/GrayDiagonalArrow.svg";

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
import mermaid from 'mermaid';

// Inicializar mermaid
mermaid.initialize({
  startOnLoad: true,
  theme: 'default',
  securityLevel: 'loose',
});
import FloatingMenu from "../../components/FloatingMenu/FloatingMenu.jsx";
import NewAgentComponent from "../../components/NewAgentComponent/NewAgentComponent.jsx";
// import user from "../../../../../app/services/user.js";


const ChatMenu = ({ id, leftWidth, toggleMenu }) => {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const [typesChatsBtn, setTypesChatsBtn] = useState("0");
  const {
    chatList,
    searchTerm: searchTermState,
    loading,
  } = useSelector((state) => state.chat);

  useEffect(() => {
    dispatch(fetchByMenu({ query: searchTermState }));
  }, [searchTermState, dispatch]);

  const [chats, setChats] = useState([
    // {
    //   name: "React Hooks",
    //   id: "chat-1",
    //   older: 0,
    // },
    // {
    //   name: "JavaScript Async/Await",
    //   id: "chat-2",
    //   older: 1,
    // },
    // {
    //   name: "CSS Flexbox y Grid",
    //   id: "chat-3",
    //   older: 1,
    // },
    // {
    //   name: "Node.js y Express",
    //   id: "chat-4",
    //   older: 0,
    // },
    // {
    //   name: "APIs REST y GraphQL",
    //   id: "chat-5",
    //   older: 6,
    // },
    // {
    //   name: "MongoDB y Mongoose",
    //   id: "chat-6",
    //   older: 13,
    // },
    // {
    //   name: "Next.js vs. Remix",
    //   id: "chat-7",
    //   older: 28,
    // },
    // {
    //   name: "Optimización Web",
    //   id: "chat-8",
    //   older: 98,
    // },
    // {
    //   name: "Seguridad en Web Apps",
    //   id: "chat-9",
    //   older: 58,
    // },
    // {
    //   name: "Testing con Jest",
    //   id: "chat-10",
    //   older: 0,
    // },
    // {
    //   name: "TypeScript en React",
    //   id: "chat-11",
    //   older: 1,
    // },
    // {
    //   name: "Redux vs. Zustand",
    //   id: "chat-12",
    //   older: 1,
    // },
    // {
    //   name: "Mejorando el SEO",
    //   id: "chat-13",
    //   older: 0,
    // },
    // {
    //   name: "Tailwind CSS en proyectos",
    //   id: "chat-14",
    //   older: 6,
    // },
    // {
    //   name: "Accesibilidad en la Web",
    //   id: "chat-15",
    //   older: 13,
    // },
    // {
    //   name: "Deploy con Vercel",
    //   id: "chat-16",
    //   older: 28,
    // },
    // {
    //   name: "Microservicios con Docker",
    //   id: "chat-17",
    //   older: 98,
    // },
    // {
    //   name: "GraphQL vs. REST",
    //   id: "chat-18",
    //   older: 58,
    // },
  ]);
  const [isOpenMenu, setIsOpenMenu] = useState({});

  useEffect(() => {
    if (chatList.length > 0) {
      setChats(chatList);
      console.log("!!!chatList", chatList);
    }
  }, [chatList]);

  // Asegurarse de que sortChat esté correctamente definido
  const sortChat = chats.reduce((acc, chat) => {
    const olderGroup = chat.older || 0; // Asegúrate de que 'older' esté presente
    if (!acc[olderGroup]) acc[olderGroup] = [];
    acc[olderGroup].push(chat);
    return acc;
  }, {});

  const searchInputRef = useRef(null);
  const [searchTerm, setSearchTerm] = useState("");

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

  const handleChangeName = async (chatId) => {
    console.log("handleChangeName", chatId);
    // dispatch(deleteChat({ chatId }));
    await dispatch(deleteChat({ chatId }));
    setSelectedOption(false);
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
        {/* {isMobile && (
          <div className={styles.showMobile}>
            <img src={ImageEmpty} alt="" onClick={toggleMenu} />
          </div>
        )} */}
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
          <div className={styles.typesChatsBtn}>
            <button
              onClick={() => setTypesChatsBtn(0)}
              className={typesChatsBtn == 0 && styles.selectedTypeChat}
            >
              Agentes
            </button>
            <button
              onClick={() => setTypesChatsBtn(1)}
              className={typesChatsBtn == 1 && styles.selectedTypeChat}
            >
              Chats
            </button>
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

              if (group == 0) groupTitle = "Hoy";
              else if (group == 1) groupTitle = "Ayer";
              else if (group > 1 && group < 7) groupTitle = "Esta semana";
              else if (group >= 7 && group < 14) groupTitle = "Semana pasada";
              else if (group >= 14 && group < 30) groupTitle = "Este mes";
              else if (group >= 30 && group < 60) groupTitle = "Mes pasado";
              else if (group >= 60) groupTitle = "Hace varios meses";
              // console.log(sortChat);
              return (
                <div key={group}>
                  <h3>{groupTitle}</h3>
                  <ul>
                    {chatArray.map((chat) => {
                      return (
                        <li
                          key={chat.id}
                          className={`${id == chat.id && styles.active}`}
                          onClick={() => navigate(`/admin/chat/${chat.id}`)}
                        >
                          {true && <div>fix</div>}
                          <input
                            type="text"
                            value={chat.name}
                            onChange={(e) =>
                              handleChangeName(chat.id, e.target.value)
                            }
                          />
                          {/* {chat.name} */}
                          <div className={styles.chatMenuSettings}>
                            <button
                              // onClick={() =>
                              //   setIsOpenMenu({
                              //     ...isOpenMenu,
                              //     [chat.id]: !isOpenMenu[chat.id],
                              //   })
                              // }
                              onClick={(e) =>
                                setSelectedOption({
                                  chat,
                                  x: e.clientX,
                                  y: e.clientY,
                                })
                              }
                            >
                              <DotsOptions className={styles.icon} />
                            </button>
                          </div>
                        </li>
                      );
                    })}
                  </ul>
                </div>
              );
            })
          )}
        </div>
        {selectedOption && (
          <ul
            className={styles.menuOptions}
            style={{
              top: selectedOption.y,
              left: selectedOption.x,
            }}
          // className={isOpenMenu[chat.id] ? styles.active : ""}
          // className={true ? styles.active : ""}
          >
            {/* {JSON.stringify(selectedOption)} */}
            <li onClick={() => handleDeleteMessage(selectedOption.chat.id)}>
              Eliminar chat
            </li>
            <li onClick={() => handleChangeName(selectedOption.chat.id)}>
              Cambiar nombre
            </li>
            <li onClick={() => handleFixChat(selectedOption.chat.id)}>
              Fijar chat
            </li>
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
  // isTokenValid,
  showNewAgent,
  setShowNewAgent,
  isAgentPopup
}) => {
  // const { id } = useParams()
  // const navigate = useNavigate();
  const dispatch = useDispatch();
  // const { currentChat, loading } = useSelector((state) => state.chat);
  // const { id } = useParams();
  const { user } = useSelector((state) => state.user);
  const [isFocused, setIsFocused] = useState(false);
  const messageContainerRef = useRef(null);

  // Efecto para hacer scroll cuando cambian los mensajes
  useEffect(() => {
    if (messageContainerRef.current) {
      messageContainerRef.current.scrollTop =
        messageContainerRef.current.scrollHeight;
    }
  }, [messages]);


  const handleClick = (text) => {
    setTimeout(() => {
      handleChat({ text });
    }, 0); // Espera un instante antes de ocultar el div
  };

  const actions = [
    {
      id: 0,
      img: orangeAgentIcon,
      text: "Crea un Agente",
      // action: () => {
      //   setShowNewAgent(true)
      // }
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

  // const [seeHistory, setSeeHistory] = useState(false);

  const [isModalAutomate, setIsModalAutomate] = useState(false);
  const [isOpen, setIsOpen] = useState(false);

  const [showCreateFolder, setShowCreateFolder] = useState(false);
  const [showLocationModal, setShowLocationModal] = useState(false);

  const [showNewTagModal, setShowNewTagModal] = useState(false);
  const [showNewContact, setShowNewContact] = useState(false);
  const [showNewProduct, setShowNewProduct] = useState(false);
  const [showNewBill, setShowNewBill] = useState(false);
  const [showUploadFile, setShowUplaodFile] = useState(false);
  const [selectedAutomationData, setSelectedAutomationData] = useState(null);

  // const [showPlusModal, setShowPlusModal] = useState(false);
  // const [showSidebar, setShowSidebar] = useState(false);
  // const [isAnimating, setIsAnimating] = useState(false);
  // const [numNotification, setNumNotification] = useState(0);
  // const [showChangeCurrencyPopup, setShowChangeCurrencyPopup] = useState(false);
  // const [selectedCurrency, setSelectedCurrency] = useState("USD");
  // // =======================
  // const [typeContentAutomate, setTypeContentAutomate] = useState("");
  // const handleCloseNewClient = () => {
  //   setIsAnimating(true);
  //   setTimeout(() => {
  //     setTypeContentAutomate(false);
  //     setIsAnimating(false);
  //   }, 300);
  // };
  // =======================
  // const [clickCount, setClickCount] = useState(0);
  // const [clickTimer, setClickTimer] = useState(null);

  // const handleProfileClick = () => {
  //   setClickCount((prev) => prev + 1);

  //   if (clickTimer) {
  //     clearTimeout(clickTimer);
  //   }

  //   const timer = setTimeout(() => {
  //     if (clickCount === 0) {
  //       // Single click
  //       setShowSidebar(!showSidebar);
  //     } else {
  //       // Double click
  //       // window.location.href = "/admin/home";
  //       navigate("/admin/home");
  //     }
  //     setClickCount(0);
  //   }, 300); // 300ms window for double click

  //   setClickTimer(timer);
  // };

  // const handleClickRole = (e) => {
  //   e.stopPropagation();

  //   console.log("user", user);
  //   if (user.role == "superadmin" || user.role == "admin") {
  //     navigate("/admin/accounts");
  //   } else {
  //     navigate("/admin/home");
  //   }
  // };

  // const handleProfileClick = () => {
  //   setShowSidebar(!showSidebar);
  // };
  const openModalAutomate = () => {
    setIsModalAutomate(true);
    setIsOpen(false);
  };
  const closeModalAutomate = () => {
    setTypeContentAutomate("");
    setIsModalAutomate(false);
  };

  const handleShowContentAutomate = (type, automationData) => {
    setIsModalAutomate(false);
    setTypeContentAutomate(type);
    setSelectedAutomationData(automationData);
  };

  const handleCloseContentAutomate = (type) => {
    setIsModalAutomate(false);
    setTypeContentAutomate("");
  };

  // ========================

  // const [selectedLocationNew, setSelectedLocationNew] = useState("/Inicio/");
  // const [menuOpen, setMenuOpen] = useState(false);
  const fileInputRef = useRef(null);

  const handleButtonClick = () => {
    // Ejecuta el click en el input invisible
    fileInputRef.current.click();
  };
  const [loadingToken, setLoadingToken] = useState(true);
  const [isTokenValid, setIsTokenValid] = useState(false);
  // const [isTokenValid, setIsTokenValid] = useState(null); 
  // const verifyToken = (token) => {
  //   if (!token) {
  //     setIsTokenValid(false);
  //     return;
  //   }

  //   setLoadingToken(true);
  //   setIsTokenValid(true);

  //   // Simula un tiempo de verificación antes de que `isTokenValid` cambie desde props
  //   setTimeout(() => {
  //     setLoadingToken(false);
  //   }, 1500);
  // };


   useEffect(() => {
    const fn = async () => {
      setLoadingToken(true);
      const response = await dispatch(validateTokenGPT());
      console.log("response validateTokenGPT", response);
      setIsTokenValid(response.payload.success);
      // setLoadingToken(false);ç
      setTimeout(() => {
        setLoadingToken(false);
      }, 1500);
    };

    fn();
  }, []);



  // JSX para mostrar mensajes según el estado
  const renderMessage = () => {
    if (loadingToken) {
      return <p className={styles.loading}>Verificando token...</p>;
    }

    if (!isTokenValid) {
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

   

    return isTokenValid ? (
      <p className={styles.errorAlert}>
        FacturaGPT puede cometer errores. Revise la información importante.
      </p>
    ) : (
      <p className={styles.errorAlert}>
        El token proporcionado no es válido.{" "}
        <a
          href="https://platform.openai.com/settings/organization/api-keys"
          target="_blank"
        >
          Obtén un nuevo token
        </a>.
      </p>
    );
  };


  return (
    <div className={styles.chatContainerPage}>
      <div className={styles.chatContainer}>
        <div className={`${styles.messageContainer} `} >
          <div
            className={styles.scroller}
            ref={messageContainerRef}
          >
            {messages.length === 0 && (
              <div className={`${styles.initialMessage}`}>
                {isAgentPopup ? (
                  <div>Prueba tu GPT conversando con nuestros modelos y ajusta su rendimiento en tiempo real.</div>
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

            {messages.map((message, index) => (
              <>
                {/* {JSON.stringify(message)} */}
                {message.type == "me" ? (
                  <div className={`${styles.message} ${styles.userMessage}`}>
                    {/* <div dangerouslySetInnerHTML={{ __html: message.content }} /> */}
                    <p>{message.text}</p>
                    <div className={styles.avatar}>{"A"}</div>
                  </div>
                ) : message.type == "bot" ? (
                  <div className={`${styles.message} ${styles.botMessage}`}>
                    <img src={facturaGPTWhite} className={styles.avatar} />
                    {message.isGraph ? (
                      <div dangerouslySetInnerHTML={{ __html: message.text }} />
                    ) : (
                      <p>{message.text}</p>
                    )}
                  </div>
                ) : null}
              </>
            ))}

            {isLoadBot && (
              <div className={`${styles.message} ${styles.botMessage}`}>
                <img src={facturaGPTWhite} className={styles.avatar} />
                <p>Cargando..</p>
              </div>
            )}
          </div>
        </div>
        <div
          className={`${styles.chatTextContainer} ${messages.length >= 1 && styles.chatTextContainerEnd}`}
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
                  // verifyToken(e.target.value)
                  e.preventDefault(); // Prevents newline
                  handleChat({ text: inputValue });
                }
              }}
            />
            <div className={styles.optionsChat}>
              {inputValue && !isAgentPopup && (
                <>
                  <button
                    data-tooltip="Tu texto aquí"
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
                      customPosition={{
                        top: "285px",
                        left: "453px",
                        height: "fit-content",
                        width: "fit-content",
                        flexDirection: "column-reverse",
                      }}
                    />
                  )}

                  <button data-tooltip="Tu texto aquí">
                    <DotsNotification /> Ayuda
                  </button>
                </>
              )}
              <input
                ref={fileInputRef}
                type="file"
                accept=".pdf, .jpg, .jpeg, .xlsx"
                style={{ display: 'none' }} // Lo hace invisible
                onChange={(e) => console.log(e.target.files)} // Manejador para los archivos seleccionados
              />
              <button data-tooltip="Adjuntar archivo" onClick={handleButtonClick}>
                <BlackClip />
              </button>
              <button data-tooltip="Hablar por voz">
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
            {messages.length === 0 && inputValue && isFocused && !isAgentPopup && (
              <div className={styles.recomendQuestions}>
                {[
                  "¿Cuántos contactos han comprado este mes?",
                  "¿Cuántos activos tengo?",
                  "¿Cuántos contactos tengo?",
                ].map((text, index) => (
                  <div key={index} onMouseDown={() => handleChat({ text })}>
                    <p>{text}</p>
                    <Arrow />
                  </div>
                ))}
              </div>
            )}
          </div>

          {!isAgentPopup && renderMessage()}
          {/* {loading ? (
  <p className={styles.loading}>Verificando token...</p>
) : hasToken ? (
  isTokenValid ? (
    <p className={styles.errorAlert}>
      FacturaGPT puede cometer errores. Revise la información importante.
    </p>
  ) : (
    <p className={styles.errorAlert}>
      El token proporcionado no es válido.{" "}
      <a
        href="https://platform.openai.com/settings/organization/api-keys"
        target="_blank"
      >
        Obtén un nuevo token
      </a>.
    </p>
  )
) : (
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
)} */}


          {/* {isTokenValid ? (
            <p className={styles.errorAlert}>
              FacturaGPT puede cometer errores. Revise la información
              importante.
            </p>
          ) : (
            <p className={styles.errorAlert}>
              Introduce un
              <a
                href="https://platform.openai.com/settings/organization/api-keys"
                target="_blank"
              >
                token
              </a>
              válido para usar FacturaGPT.
            </p>
          )} */}
          {!inputValue && messages.length === 0 && !isAgentPopup && (
            <div className={styles.buttonContainer}>
              {actions.map((action, index) => (
                <button 
                key={index} 
                onClick={() => handleChat(action)}
                >
                  <img src={action.img} alt="Icon" />
                  {action.text}
                  <GrayDiagonalArrow />
                </button>
              ))}
            </div>
          )}



        </div>
      </div>
      {!inputValue && messages.length == 0 && !isAgentPopup && (
        <ChatTags handleChat={handleChat} />
      )}
    </div>
  );
};

const ChatView = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const [menuOpenChat, setMenuOpenChat] = useState(false);

  const [messages, setMessages] = useState([]);
  const [inputValue, setInputValue] = useState("");

  const { currentChat, loading } = useSelector((state) => state.chat);

  useEffect(() => {
    const uuidV4Regex =
      /^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;

    if (!id || !uuidV4Regex.test(id)) {
      const new_id = uuidv4();
      console.log("new_id", new_id);
      navigate(`/admin/chat/${new_id}`);
    } else {
      console.log("loading id", id);
      dispatch(fetchByChat({ chatId: id }));
    }
  }, [id]);

  useEffect(() => {
    console.log("currentChat!1", currentChat);
    if (currentChat.messages.length > 0) {
      setMessages(currentChat.messages);
    } else {
      setMessages([]);
    }
  }, [currentChat]);

  useEffect(() => {
    // const uuidV4Regex = /^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;
    // if (!id || !uuidV4Regex.test(id)) {
    //   const new_id = uuidv4();
    //   console.log("new_id", new_id);
    //   navigate(`/admin/chat/${new_id}`);
    // } else {
    // }
    // dispatch(fetchByChat({ chatId: id }));
  }, [id, dispatch]);

  // const [isTokenValid, setIsTokenValid] = useState(false);

  // useEffect(() => {
  //   const fn = async () => {
  //     const response = await dispatch(validateTokenGPT());
  //     console.log("response validateTokenGPT", response);
  //     setIsTokenValid(response.payload.success);
  //   };

  //   fn();
  // }, []);


  const [isLoadBot, setIsLoadBot] = useState(false)

  const handleSendMessage = async (text = false) => {
    try {
      setIsLoadBot(true)

      if (text) {
        setMessages([
          ...messages,
          { text: text, type: "me" },
        ]);
        setInputValue("");
      }

      console.log("ini");
      // const id = user._id.split('_').pop()
      const user = localStorage.getItem("user");
      const userJson = JSON.parse(user);
      const token = userJson.accessToken;
      console.log("ttt", token);

      await fetch(`https://facturagpt.com/api/chat/${id}/messages`, {
        method: "POST",
        body: text,
        headers: {
          "Content-Type": "application/octet-stream",
          Authorization: `Bearer ${token}`,
        },
      }).then((response) => {
        setIsLoadBot(false)

        if (response.ok) {
          const reader = response.body.getReader();
          const decoder = new TextDecoder();
          let accumulatedChunks = "";
          let accumulatedText = "";

          const insertMessageBot = (text, isGraph = false) => {
            setMessages((prevMessages) => {
              const newMessages = [...prevMessages];
              // console.log('eeee', text)
              accumulatedText += text

              if (
                newMessages.length > 0 &&
                newMessages[newMessages.length - 1].type === "bot"
              ) {
                newMessages[newMessages.length - 1].text = accumulatedText;
                newMessages[newMessages.length - 1].isGraph = isGraph;
              } else {
                newMessages.push({
                  // text: content,
                  text: accumulatedText,
                  type: "bot",
                  isGraph: isGraph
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
                    // console.log("data", chunk);

                    // Verificar si es un gráfico
                    if (type === "graph") {

                      console.log('chunk type', text, type)
                      const mermaidCode = `pie
                      title ${text.title || 'Distribución'}
                  ${text.slices
                          .map(slice => `    "${slice.name || slice.label}" : ${slice.value || slice.count}`)
                          .join('\n')}`;

                      console.log('Mermaid code generado:', mermaidCode); // Para depurar


                      // Crear un ID único para el div del gráfico
                      const graphId = `mermaid-${Date.now()}`;


                      try {
                        // Renderizar el gráfico
                        const { svg } = await mermaid.render(graphId, mermaidCode);
                        insertMessageBot(`<div class="${styles.mermaidGraph}">${svg}</div>`, true);
                      } catch (mermaidError) {
                        console.error('Error renderizando gráfico:', mermaidError);
                        console.log('Código Mermaid:', mermaidCode);
                        insertMessageBot(`Error en el gráfico`, false);
                      }
                    } else {
                      // Mensaje normal de texto
                      insertMessageBot(text);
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
    } catch (error) {
      console.log("error handleSendMessage", error);
    }
  };

  const handleChat = (action) => {
    console.log('chataction', action)
    if (action.id == 0) {
      setShowNewAgent(true)
      // navigate(`/admin/panel`);
    } else if (action.id == 1) {
      navigate(`/admin/home`);
    } else if (action.id == 5) {
      navigate(`/contact`);
    } else if (!action.id) {
      handleSendMessage(action.text);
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
  const [showNewAgent, setShowNewAgent] = useState(location.state?.showAgent || false)
  const [swiped, setSwiped] = useState(false);
  return (
    <PanelTemplate
      menuOpenChat={menuOpenChat}
      setMenuOpenChat={setMenuOpenChat}
      setSwiped={setSwiped}
      swiped={swiped}
    >
      <div className={styles.chatSection}>
        <ChatMenu
          id={id}
          leftWidth={leftWidth}
          toggleMenu={toggleMenu}
          isMobile={isMobile}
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
          // isTokenValid={isTokenValid}
          setShowNewAgent={setShowNewAgent}
        />
        {showNewAgent && <NewAgentComponent setShowNewAgent={setShowNewAgent} />}
      </div>
    </PanelTemplate>
  );
};

export default ChatView;
