import React, { useEffect, useState, useMemo, useRef, useLayoutEffect } from "react";
import styles from "./NavbarAdmin.module.css";
import {ReactComponent as Star} from "../../assets/starPlus.svg";
import { ReactComponent as FacturaGPTSVG } from "../../assets/facturaGPTBlackIcon.svg";
import { useTranslation } from "react-i18next";
import { ReactComponent as AddPlus } from "../../assets/addPlus.svg";
import { ReactComponent as AddPlusWhite } from "../../assets/addPlusWhite.svg";
import { ReactComponent as ChatIcon } from "../../assets/chatIcon.svg";
import { ReactComponent as BoxIcon } from "../../assets/boxIcon.svg";
import { ReactComponent as DotsNotification } from "../../assets/dotsNotification.svg";
import { ReactComponent as SettingBlackIcon } from "../../assets/SettingBlackIcon.svg";
import { ReactComponent as DashboardBlackIcon } from "../../assets/DashboardBlackIcon.svg";
import { ReactComponent as StarPlus } from "../../assets/starPlus.svg";
import { ReactComponent as LogoutBlackIcon } from "../../assets/LogoutBlackIcon.svg";
import { ReactComponent as GptsBlackIcon } from "../../assets/GptsBlackIcon.svg";
import { ReactComponent as ClientIcon } from "../../assets/clientsIconGray.svg";
import { ReactComponent as PaperMicrophone } from "../../assets/paperMicrophone.svg";
import { ReactComponent as MenuMobileIcon } from "../../assets/menuIconBlack.svg";
import { ReactComponent as LunaDarkMode } from "../../assets/lunaDarkMode.svg";
import { ReactComponent as IconArrowDown } from "../PopUpNews/asset/icon-arrow-down.svg";
import { ReactComponent as IconArrowUp } from "../PopUpNews/asset/icon-arrow-up.svg";
import { ReactComponent as VoiceIcon } from "../../assets/voiceIcon.svg";
// import ImageLogoExample from "../PopUpNews/asset/example-logo.png";

import FloatingMenu from "../FloatingMenu/FloatingMenu";
import Automate from "../Automate/Automate";
import PanelAutomate from "../Automate/panelAutomate/PanelAutomate";
import { useSelector, useDispatch, shallowEqual } from "react-redux";
import { useNavigate, useLocation, useParams } from "react-router-dom";
import UpgradePlanWrapper from "../../screens/UpgradePlan/UpgradePlan";
import NewTag from "../NewTag/NewTag";
import SelectLocation from "../SelectLocation/SelectLocation";
// import ProfileImage from "./ProfileImage";
import { ReactComponent as BlackCircleChecked } from "../../assets/blackCircleChecked.svg";
import { sendEmail, setNotification, checkWorkBackend } from "@src/actions/user";
import NewContact from "../NewContact/NewContact";
import NewAsset from "../NewAsset/NewAsset";
import NewBIll from "../NewBIll/NewBIll";
import Notification from "../Notification/Notification";
import CreateFolderModal from "../CreateFolderModal/CreateFolderModal";
import PopUpNews from "../PopUpNews/PopUpNews";
import MobileAsidebarNavigation from "./MobileAsidebarNavigation/MobileAsidebarNavigation";
import SelectCurrencyPopup from "../SelectCurrencyPopup/SelectCurrencyPopup";
import SeeHistory from "../SeeHistory/SeeHistory";
import GeneralSettings from "../GeneralSettings/GeneralSettings";
import ModalBlackBgTemplate from "../ModalBlackBgTemplate/ModalBlackBgTemplate";
// import HeaderCard from "../HeaderCard/HeaderCard";
// import Button from "../Button/Button";
import ColorPicker from "../ColorPicker/ColorPicker";
import SeeBill from "../Preview/SeeBill/SeeBill";
import CorporativeModalText from "../CorporativeModalText/CorporativeModalText";
import { MdDarkMode, MdLightMode } from "react-icons/md";

// import { div } from "@tensorflow/tfjs";

import DeleteChatAgents from "../DeleteChatAgents/DeleteChatAgents";
import { setTheme } from "../../../../slices/themeSlices";
import ConfirmationPopup from "../ConfirmationPopup/ConfirmationPopup";
import { deleteAutomation } from "../../../../actions/automate";
import ChatVoice from "./ChatVoice/ChatVoice";
import VariableListModal from "../VariableListModal/VariableListModal";
import VariableModal from "../VariableModal/VariableModal";
import SelectAgentModal from "../../screens/ChatView/SelectAgentModal/SelectAgentModal";
import {
  setFatherNewAgent,
  setIdFatherNewAgent,
} from "../../../../slices/agentSlices";
// import { ConversationRelay } from "twilio/lib/twiml/VoiceResponse";
import NewUserInformation from "../NewUserInformation/NewUserInformation";

import { syncNews } from "../../../../actions/news";

import TokenModal from "../GeneralSettings/components/ConnectedApps/tokenModal/tokenModal";
import AddPaymethodPopup from "../AddPaymethodPopup/AddPaymethodPopup";
import { reinitI18n } from "../../../../i18";
import NewWorkspace from "../NewWorkspace/NewWorkspace";
import InviteToWorkspace from "../NewWorkspace/InviteToWorkspace/InviteToWorkspace";
import ConfirmationWithPasswordPopup from "../ConfirmationWithPasswordPopup/ConfirmationWithPasswordPopup";
import { apiUrl } from "../../../../apiBackend";
import { createVariable, getVariable, updateAccount } from "../../../../actions/user";
import AudioWaves from "../AudioWaves/AudioWaves";
import { getAgentById } from "../../../../actions/chat";
import { FaMoneyCheck } from "react-icons/fa";

// import { apiUrl } from "../../../../apiBackend";
// import axios from "axios";

const NavbarAdmin = ({ fromPath, setFromPath = () => { } }) => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const location = useLocation();
  const [themeStyles, setThemeStyles] = useState(
    document.documentElement?.getAttribute("data-theme")
  );
  const [selectedAgent, setSelectedAgent] = useState({});
  const [showSelectAgent, setShowSelectAgent] = useState(false);
  const [searchAutomate, setSearchAutomate] = useState();
  const [editingCurrency, setEditingCurrency] = useState(false);
  const [currentSetting, setCurrentSetting] = useState(null); // valor del arreglo que coincide
  const [showWorkspace, setShowWorkspace] = useState(false);
  const [showInviteToWorkspace, setShowInviteToWorkspace] = useState(false);
  const [userToInvite, setUserToInvite] = useState({
    mergePlanChecked: false,
  });
  const [showMergePlan, setShowMergePlan] = useState(false);
  const [hideAutomate, setHideAutomate] = useState(false);
  const [variant, setVariant] = useState('')
  const settingsOptions = [
    "general",
    "account",
    "team",
    "getPlus",
    "workspace",
    "dataControls",
    "connectedApps",
    "security",
  ];
  const { unseenCount } = useSelector((state) => state.notifications)
  const [elapsedTime, setElapsedTime] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);

  // Función para formatear el tiempo
  const formatTime = (seconds) => {
    const hours = Math.floor(seconds / 3600);
    const minutes = Math.floor((seconds % 3600) / 60);
    const secs = seconds % 60;

    if (hours > 0) {
      return `${hours}h${minutes.toString().padStart(2, '0')}m`;
    } else if (minutes > 0) {
      return `${minutes}m${secs.toString().padStart(2, '0')}s`;
    } else {
      return `${secs}s`;
    }
  };

  // Efecto para actualizar el tiempo
  useEffect(() => {
    const updateTimer = () => {
      const startTime = localStorage.getItem('startTime');
      const baseTime = parseInt(localStorage.getItem('baseTime') || '0');
      const isStopped = localStorage.getItem('isStopped') === 'true';

      if (isStopped) {
        setElapsedTime(0);
        setIsPlaying(false);
        return;
      }

      if (!startTime && baseTime > 0) {
        setElapsedTime(baseTime);
        setIsPlaying(false);
      } else if (startTime) {
        const now = Date.now();
        const currentSessionTime = Math.floor((now - parseInt(startTime)) / 1000);
        setElapsedTime(baseTime + currentSessionTime);
        setIsPlaying(true);
      }
    };

    // Actualizar inmediatamente
    updateTimer();

    // Configurar intervalo para actualizaciones en tiempo real
    const intervalId = setInterval(updateTimer, 1000);

    return () => clearInterval(intervalId);
  }, []);

  const checkMergedPlan = () => {
    setUserToInvite((prev) => ({
      ...prev,
      mergePlanChecked: true,
    }));
  };

  useEffect(() => {
    const translation = localStorage.getItem("translationId");
    setVariant(translation ? translation : 'Factura')

    setThemeStyles(document.documentElement?.getAttribute("data-theme"));
    // reinitI18n();
  }, []);

  useEffect(() => {
    const currentPath = location.pathname;

    if (currentPath.includes("settings")) {
      const lastSegment = currentPath.split("/").filter(Boolean).pop(); // obtiene lo último de la ruta

      // Comparamos solo el último segmento con settingsOptions
      const matchedOption = settingsOptions.find(
        (option) => option === lastSegment
      );
      setCurrentSetting(matchedOption || null);
      setShowSidebar(true);
    } else {
      setCurrentSetting(null);
    }
  }, [location]);

  //const [showPopUpNews, setShowPopUpNews] = useState(false);
  const [selectedNews, setSelectedNews] = useState([]);

  // News
  const [news, setNews] = useState([]);

  const currenciesOptions = [
    { name: "United States Dollar", code: "USD", symbol: "US$" },
    { name: "Euro", code: "EUR", symbol: "€" },
    { name: "British Pound", code: "GBP", symbol: "£" },
    { name: "Australian Dollar", code: "AUD", symbol: "A$" },
    { name: "Canadian Dollar", code: "CAD", symbol: "CA$" },
    { name: "Israeli Shekel", code: "ILS", symbol: "₪" },
    { name: "Brazilian Real", code: "BRL", symbol: "R$" },
    { name: "Hong Kong Dollar", code: "HKD", symbol: "HK$" },
    { name: "Swedish Krona", code: "SEK", symbol: "SEK" },
    { name: "New Zealand Dollar", code: "NZD", symbol: "NZ$" },
    { name: "Singapore Dollar", code: "SGD", symbol: "SGD" },
    { name: "Swiss Franc", code: "CHF", symbol: "CHF" },
    { name: "South African Rand", code: "ZAR", symbol: "ZAR" },
    { name: "Chinese Renminbi Yuan", code: "CNY", symbol: "CN¥" },
    { name: "Indian Rupee", code: "INR", symbol: "₹" },
    { name: "Malaysian Ringgit", code: "MYR", symbol: "MYR" },
    { name: "Mexican Peso", code: "MXN", symbol: "MX$" },
    { name: "Pakistani Rupee", code: "PKR", symbol: "PKR" },
    { name: "Philippine Peso", code: "PHP", symbol: "₱" },
    { name: "New Taiwan Dollar", code: "TWD", symbol: "NT$" },
    { name: "Thai Baht", code: "THB", symbol: "THB" },
    { name: "Turkish New Lira", code: "TRY", symbol: "TRY" },
    { name: "United Arab Emirates Dirham", code: "AED", symbol: "AED" },
  ];

  const fakeNews = [
    {
      title: "FacturaGPT launches CouchDB integration",
      description: "Dynamic news is now available in the system.",
      image: "https://via.placeholder.com/150",
      prompt: "Update",
      time: "10 minutes ago",
      variation: "+10%",
    },
    // Duplicated for 3 fallback
    {
      title: "FacturaGPT launches CouchDB integration",
      description: "Dynamic news is now available in the system.",
      image: "https://via.placeholder.com/150",
      prompt: "Update",
      time: "10 minutes ago",
      variation: "+10%",
    },
    {
      title: "FacturaGPT launches CouchDB integration",
      description: "Dynamic news is now available in the system.",
      image: "https://via.placeholder.com/150",
      prompt: "Update",
      time: "10 minutes ago",
      variation: "+10%",
    },
  ];

  useEffect(() => {
    const getNews = async () => {
      try {
        const res = await dispatch(syncNews());
        // const res = await axios.get(`${apiUrl}/api/news`);
        if (res.payload && res.payload.data?.length > 0) {
          setNews(res.payload.data.slice(0, 5));
        } else {
          setNews(fakeNews);
        }
      } catch (error) {
        console.error("Error getting news:", error);
        setNews(fakeNews);
      }
    };
    getNews();
    const theme = localStorage.getItem("theme");
    dispatch(setTheme(theme || "light")); // Set default theme if not found
  }, []);

  const addFilterPath = (nuevoFiltro) => {
    const searchParams = new URLSearchParams(location.search);
    searchParams.set("automation", nuevoFiltro); // agrega o actualiza

    navigate(
      {
        pathname: location.pathname,
        search: `?${searchParams.toString()}`,
      },
      { replace: true }
    ); // evita recargar o añadir al historial
  };

  useEffect(() => {
    if (location.search) {
      if (location.search.split("=")[0] == "?automation") {
        const searchParams = new URLSearchParams(location.search);
        const valorOriginal = decodeURIComponent(
          searchParams.get("automation") || ""
        );
        setSearchAutomate(valorOriginal);
        setTimeout(() => {
          addFilterPath(valorOriginal);
        }, 0);
        // handleSubOptionClick(category,subOption)
      }
    }
  }, [location.search]);

  useEffect(() => {
    let path = location.pathname.split("/");
    if (path?.length == 3) {
      dispatch(setFatherNewAgent(path[2]));
    } else if (path?.length == 4) {
      dispatch(setFatherNewAgent(path[2]));
      path[3] !== "undefined" && dispatch(setIdFatherNewAgent(path[3]));
    }
  }, [location.pathname]);

  useEffect(() => {
    const searchParams = new URLSearchParams(window.location.search);
    const automationId = searchParams.get("automation");

    if (automationId) {
      setIsModalAutomate(true);
      setSelectedAutomationData({
        id: automationId,
      });
    }
  }, []);

  const [seeHistory, setSeeHistory] = useState(false);

  const { user, showNotification, showAutomation, isWorkBackend } = useSelector(
    (state) => state.user,
    shallowEqual
  );

  // const { profileImage } = useSelector(
  //   (state) => state.user.user,
  //   shallowEqual
  // );
  const { theme } = useSelector((state) => state.theme);
  const [isModalAutomate, setIsModalAutomate] = useState(false);
  const [isOpen, setIsOpen] = useState(false);
  const { t } = useTranslation("navbarAdmin");
  const [imageError, setImageError] = useState(false);
  const [showCreateFolder, setShowCreateFolder] = useState(false);
  const [showLocationModal, setShowLocationModal] = useState(false);
  // const { initials } = useSelector((state) => state.user, shallowEqual);

  const [typeVariableModal, setTypeVariableModal] = useState("category");
  const [showVariableListModal, setShowVariableListModal] = useState(false);
  const [showVariableModal, setShowVariableModal] = useState(false);

  const [showNewTagModal, setShowNewTagModal] = useState(false);
  const [showNewContact, setShowNewContact] = useState(false);
  const [showNewProduct, setShowNewProduct] = useState(false);
  const [showNewBill, setShowNewBill] = useState(false);
  const [selectedAutomationData, setSelectedAutomationData] = useState(null);
  const [seeBill, setSeeBill] = useState(false);

  // const [showNotifications, setShowNotifications] = useState(true);
  const [showPopUpNews, setShowPopUpNews] = useState(false);
  const [showPlusModal, setShowPlusModal] = useState(false);
  const [showSidebar, setShowSidebar] = useState(false);
  const [isAnimating, setIsAnimating] = useState(false);
  const [numNotification, setNumNotification] = useState(0);
  const [showChangeCurrencyPopup, setShowChangeCurrencyPopup] = useState(false);
  const [selectedCurrency, setSelectedCurrency] = useState(
    user?.currency || "EUR"
  );

  const [typeDelete, setTypeDelete] = useState("");

  const [deleteChats, setDeleteChats] = useState(false);
  const [showColorPicker, setShowColorPicker] = useState(null);
  const [showOptions, setShowOptions] = useState(false);
  const [showTokenModal, setShowTokenModal] = useState(false);

  // =======================
  const [typeContentAutomate, setTypeContentAutomate] = useState("");

  const buttonRef = useRef(null);
  const popupRef = useRef(null);
  const [coords, setCoords] = useState({ top: 0, left: 0, width: 0 });



  useEffect(() => {
    console.log('showAutomation', showAutomation)
    if (showAutomation) {
      // setShowAutomation(false)
      openModalAutomate(true)
    }
  }, [showAutomation])



  useLayoutEffect(() => {
    // console.log('esto entra en el layouteffect')
    if (isOpen && buttonRef.current) {

      const rect = buttonRef.current.getBoundingClientRect();
      //  console.log('esto entra en el condicional', rect)
      setCoords({ top: rect.bottom, left: rect.left, width: rect.width, right: rect.right });
    }
  }, [isOpen]);
// console.log("esto es isOpen", isOpen)
//   console.log("esto es coords", coords)

  const handleCloseNewClient = () => {
    // setIsAnimating(true);
    setHideAutomate(false);
    window.history.pushState({}, "", `${window.location.pathname}`);
    setTimeout(() => {
      setTypeContentAutomate(false);
      setIsAnimating(false);
    }, 300);
  };
  const handleCloseSetting = () => {
    setIsAnimating(true);
    setTimeout(() => {
      setShowSidebar(false);
      setIsAnimating(false);
    }, 300);
  };
  // =======================
  const [clickCount, setClickCount] = useState(0);
  const [clickTimer, setClickTimer] = useState(null);

  const handleProfileClick = () => {
    setClickCount((prev) => prev + 1);

    if (clickTimer) {
      clearTimeout(clickTimer);
    }

    const timer = setTimeout(() => {
      if (clickCount === 0) {
        // Single click
        // setShowSidebar(!showSidebar);
        setShowOptions(true);
      } else {
        // Double click
        // window.location.href = "/admin/home";
        navigate("/admin/home");
      }
      setClickCount(0);
    }, 300); // 300ms window for double click

    setClickTimer(timer);
  };

  const handleClickRole = (e) => {
    e.stopPropagation();

    if (user.role == "superadmin" || user.role == "admin") {
      navigate("/admin/accounts");
    } else {
      navigate("/admin/home");
    }
  };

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

  const handleShowContentAutomate = (
    type,
    automationData,
    fromSelectedAutomation
  ) => {
    // setIsModalAutomate(false);
    if (fromSelectedAutomation) {
      setTypeContentAutomate("");
      setTimeout(() => {
        setTypeContentAutomate(type);
        setSelectedAutomationData(automationData);
      }, 300);
    } else {
      setTypeContentAutomate(type);
      setSelectedAutomationData(automationData);
    }
  };

  // ========================

  const [selectedLocationNew, setSelectedLocationNew] = useState(
    user?.id + "/"
  );
  const [menuOpen, setMenuOpen] = useState(false);

  const [isLoading, setIsLoading] = useState(false);

  const close = () => {
    setDeleteChats(false);
  };

  const [colors, setColors] = useState({
    color1: user?.colorPrimary || "#000000", // Color para el primer div
    color2: user?.colorSecundary || "#10A37F", // Color para el segundo div
  });

  const [presetColors, setPresetColors] = useState([]);

  // Función para actualizar el color específico
  const handleSetColor = (key, newColor) => {
    setColors((prevColors) => ({
      ...prevColors,
      [key]: newColor,
    }));
  };
  const [showCorporativeModal, setShowCorporativeModal] = useState(false);
  const [corporativeTitle, setCorporativeTitle] = useState("");
  const [corporativeMessage, setCorporativeMessage] = useState("");
  const [logout, setLogout] = useState(false);
  const [showDeletePopup, setShowDeletePopup] = useState(false);
  const [showAddPayMethodPopup, setShowAddPayMethodPopup] = useState(false);
  useEffect(() => {
    if (logout) {
      localStorage.clear();
      navigate("/login");
    }
  }, [logout]);

  const handleLogOut = () => {
    // const isConfirm = confirm(t("confirmLogout"));
    setShowCorporativeModal(true);
    setCorporativeTitle(t("logout"));
    setCorporativeMessage(t("areYouSureLogout"));
  };


  useEffect(() => {

  console.log('esto es showNotification',showNotification)

    if (showNotification.id) {
      setTimeout(function () {
        dispatch(setNotification({}));
      }, 5000);
    }
  }, [showNotification]);
  const [existCreateFolder, setExistCreateFolder] = useState(false);
  // const profileContent = useMemo(() => {
  //   if (user?.profileImage && !imageError) {
  //     return (
  //       <img
  //         className={styles.profileImage}
  //         src={user.profileImage}
  //         onError={() => setImageError(true)}
  //       />
  //     );
  //   }
  //   return (
  //     <div className={styles.initials}>
  //       {user?.nombre?.split(" ").map((word) => word[0] || "U")}
  //     </div>
  //   );
  // }, [profileImage, nombre, imageError]);

  const [selectedAutomateToDelete, setSelectedAutomateToDelete] =
    useState(null);




    const [voiceChat, setVoiceChat] = useState(false);       // grabación activa o no
    const [finalTranscript, setFinalTranscript] = useState(""); // texto grabado
    const [countdownNumber, setCountdownNumber] = useState(null); // número para mostrar cuenta regresiva
    const [shouldSendTranscript, setShouldSendTranscript] = useState(false);
    const finalTranscriptRef = useRef("");
    const countdownNumberRef = useRef(5);

    const { agentId, chatId } = useParams();
    console.log('obtenienod agente:',agentId)
    useEffect(() => {
      dispatch(
        getAgentById({
          idSelectedAgent: agentId,
          setUserData: setSelectedAgent,
          setlanguage:() => {},
        })
      );
  
  
    }, [agentId]);


    const recognitionRef = useRef(null);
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
        console.log('final',final)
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
        console.log("Reconocimiento finalizado. Enviando transcript...");
        sendTranscriptIfReady(); // ← solo se llama cuando el reconocimiento terminó
      };

      recognitionRef.current = recognition;

      if(selectedAgent?._id) {
        sendTranscriptIfReady()
       }
       
      return () => {
        recognition.stop();

      };
      
    }, [selectedAgent]);

    const sendTranscriptIfReady = () => {
      const transcript = finalTranscriptRef.current.trim();
      console.log("esto es lo que llega:", transcript);
      console.log('agente seleccionado:',selectedAgent)
      if (!transcript) {
        console.log('no llega nada')
        return
      }

      if (selectedAgent?._id) {
        console.log("2");
        navigate(`/admin/chat/${selectedAgent._id}`, {
          state: {
            rowId: transcript,
            selectedAgentState: selectedAgent,
          },
        });
        setFinalTranscript("");
        finalTranscriptRef.current = "";
      } else {
        console.log("1");
        setShowSelectAgent(true);
      }
    };


    // useEffect para navegar o pedir seleccionar agente cuando finalTranscript cambia
    // useEffect(() => {
    //   console.log('finalTranscript',finalTranscript)
    //   console.log('shouldSendTranscript',shouldSendTranscript)
    //   if (!finalTranscript || !shouldSendTranscript) return;


    //   if (selectedAgent?._id) {
    //     console.log("2");
    //     navigate(`/admin/chat/${selectedAgent._id}`, {
    //       state: {
    //         rowId: finalTranscript,
    //         selectedAgentState: selectedAgent,
    //       },
    //     });
    //     setFinalTranscript(""); // opcional
    //   } else {
    //     console.log("1");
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
        recognitionRef.current?.stop();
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
        recognitionRef.current?.start();
      } else {
        // Detener grabación y enviar resultado
        stopRecordingAndSend();
      }
    };

  const handleDelete = async () => {
    const res = await dispatch(
      deleteAutomation({
        automationId: selectedAutomateToDelete.id,
        userId: selectedAutomateToDelete.userId,
      })
    );
    return res;
  };

  const [userData, setUserData] = useState();
  const [initialUserData, setInitialUserData] = useState(null);

  const onToggleTheme = async (theme) => {
    try {
      //   create-variable
      dispatch(setTheme(theme));
      localStorage.setItem('theme', theme);
      const data = await dispatch(createVariable({ variableData: { type: "theme", title: "theme", description: theme } }));
      console.log(data, 'data');
    } catch (e) {
      console.log("Error setting theme:", e);
    }
  }

  const getTheme = async () => {
    try {
      const colorPrimary = await dispatch(getVariable({ type: "theme" }));
      dispatch(setTheme(colorPrimary?.payload?.data?.[0]?.description || "light"));
    } catch (e) {
      console.log("Error getting theme:", e);
    }
  }

  useEffect(() => {
    if (user) {
      const newUserData = {
        nombre: user?.nombre || "",
        email: user?.email || "",
        profileImage: user?.profileImage || "",
        password: user?.password || "",
        phone: user?.phone || "",
        profileImage: user?.profileImage || "",
        countryCode: user?.countryCode || "+34",
        areaCode: user?.areaCode || "+34",
        country: user?.country || "",
        payMethod: user?.payMethod || [],
        plan: user?.plan || "Free",
        userDomain: user?.userDomain || "",
        corporativeLogos: user?.corporativeLogos || [],
        signatureImages: user?.signatureImages || [],
        selectedSignatureImage: user?.selectedSignatureImage || "",
        selectedCorporativeLogo: user?.selectedCorporativeLogo || "",
        fiscalNumber: user?.fiscalNumber || "",
        currency: user?.currency || "EUR",
        maxAccount: user?.maxAccount || 0,
        language: user?.language || "Español",
        selectedCurrency: user?.selectedCurrency || "Español",
        tokenGPT: user?.tokenGPT || "",
        colorPrimary: user?.colorPrimary || colors?.color1,
        colorSecundary: user?.colorSecundary || colors?.color2,
        billingDetails: user?.billingDetails || "",
      };
      setUserData(newUserData);
      setInitialUserData(newUserData); // Guardamos la copia inicial
      // Get Variable de color
      getTheme().then()
    }
  }, [user]);

  const [settingMenuIsVisible, setSettingMenuIsVisible] = useState(false);

  const menuItems = [
    {
      icon: <SettingBlackIcon />,
      text: t("setting"),
      action: () => {
        setShowOptions(false);
        setShowSidebar(true);
        let basePath = location.pathname;
        basePath = basePath.replace(/\/settings\/[^\/]+/, "");
        basePath = basePath.replace(/\/$/, "");
        const newPath = `${basePath}/settings/general`;
        navigate(newPath);
      },
      shortCut: "Alt + S",
    },
    {
      icon: <DashboardBlackIcon />,
      text: t("dashboard"),
      action: () => navigate("/admin/home"),
      shortCut: "Alt + H",

    },
    {
      icon: <GptsBlackIcon />,
      text: t("orchestrators"),
      action: () =>
        navigate(`/admin/agent`, {
          state: { backgroundLocation: location },
        }),
      shortCut: "Alt + O",
    },
    {
      icon: <StarPlus />,
      text: t("upgradePlan"),
      action: () => {
        setShowOptions(false);
        setShowPlusModal(true);
      },
      className: styles.upgradePlan,
    },
    theme === "dark"
      ? {
        icon: <MdLightMode size={18} />,
        text: t("lightMode"),
        action: () => onToggleTheme("light"),
        shortCut: "Alt + J",
      }
      : {
        icon: <LunaDarkMode size={18} />,
        text: t("darkMode"),
        action: () => onToggleTheme("dark"),
        shortCut: "Alt + J",
      },
    {
      icon: <LogoutBlackIcon style={{ marginLeft: "4px" }} />,
      text: t("LogOut"),
      action: handleLogOut,
    },
  ];


  useEffect(() => {
    const handleKeyPress = (e) => {
      if (e.key === 'Alt') {
        setSettingMenuIsVisible(true);
        return;
      }

      // Solo manejar atajos si Alt está pulsado
      if (e.altKey) {
        switch (e.key.toLowerCase()) {
          case 's':
            e.preventDefault();
            menuItems.find(item => item.shortCut === "Alt + S")?.action();
            setSettingMenuIsVisible(false);
            break;
          case 'h':
            e.preventDefault();
            menuItems.find(item => item.shortCut === "Alt + H")?.action();
            setSettingMenuIsVisible(false);
            break;
          case 'o':
            e.preventDefault();
            menuItems.find(item => item.shortCut === "Alt + O")?.action();
            setSettingMenuIsVisible(false);
            break;
          case 'j':
            e.preventDefault();
            menuItems.find(item => item.shortCut === "Alt + J")?.action();
            setSettingMenuIsVisible(false);
            break;
        }
      }
    };

    const handleKeyUp = (e) => {
      if (e.key === 'Alt') {
        setSettingMenuIsVisible(false);
      }
    };

    document.addEventListener('keydown', handleKeyPress);
    document.addEventListener('keyup', handleKeyUp);

    return () => {
      document.removeEventListener('keydown', handleKeyPress);
      document.removeEventListener('keyup', handleKeyUp);
    };
  }, []);

  useEffect(() => {
    const handleKeyPress = (e) => {
      if (e.key === 'Control') {
        setIsOpen(true);
        return;
      }
    };

    const handleKeyUp = (e) => {
      if (e.key === 'Control') {
        setIsOpen(false);
      }
    };

    document.addEventListener('keydown', handleKeyPress);
    document.addEventListener('keyup', handleKeyUp);

    return () => {
      document.removeEventListener('keydown', handleKeyPress);
      document.removeEventListener('keyup', handleKeyUp);
    };
  }, []);

  // const [isWorkBackend, setIsWorkBackend] = useState(false);
  
  // const fnCheckWorkBackend = async () => {
  //   const res = await dispatch(checkWorkBackend())
  //   console.log('res check work backend', res);
  // }

  // useEffect(() => {
  //   // fnCheckWorkBackend();
  // }, []);

  return (
    <>
      <div className={`${styles.navbarAdmin}`}>
        <div
          className={`${styles.loading} ${isLoading ? styles.active : ""}`}
        />
        <div className={styles.navbarAdminIcons}>
          <a className={styles.noTooltip} href={user ? "/admin/chat" : "/"}>
            <div className={styles.name}>
              {/*<img*/}
              {/*  onClick={() => navigate("/home")}*/}
              {/*  src={facturaGPT}*/}
              {/*  alt="FacturaGPT"*/}
              {/*  className={styles.logo}*/}
              {/*/>*/}
              <FacturaGPTSVG />
              {variant == 'Factura' ? variant : variant?.slice(0, -3) || 'Factura'}
              <span><strong>Gpt</strong></span>
            </div>

          </a>
          <div
            onClick={() => setMenuOpen(true)}
            className={styles.MenuMobileIcon}
          >
            <MenuMobileIcon />
          </div>
        </div>
        <div className={styles.popUpNewsCarousel}>
          <div className={styles.popUpNewsCarouselContent}>
            {news.map((item, index) => (
              <div
                key={index}
                className={styles.popUpNewsCarouselItem}
                onClick={() => {
                  setSelectedNews(news.slice(0, 5));
                  setShowPopUpNews(true);
                }}
                data-tooltip={item.title}
              >
                {/* <img src={item.image} alt={item.description} /> */}
                <img
                  src={
                    item.image && item.image.startsWith("http")
                      ? item.image
                      : "https://cdn-icons-png.flaticon.com/512/21/21601.png"
                  }
                  alt={item.title}
                  onError={(e) => {
                    e.target.onerror = null;
                    e.target.src =
                      "https://cdn-icons-png.flaticon.com/512/21/21601.png";
                  }}
                />
                <div className={styles.popUpNewsCarouselItemContent}>
                  <b>
                    {item.title?.slice(0, 32)}
                    {item.title?.length > 32 ? "..." : ""}
                  </b>
                  <p>
                    {item.description?.slice(0, 32)}
                    {item.description?.length > 32 ? "..." : ""}
                  </p>
                  <span>{item.time}</span>
                </div>
                {item.variation?.includes("-") ? (
                  <IconArrowDown />
                ) : item.variation?.includes("+") ? (
                  <IconArrowUp />
                ) : null}
              </div>
            ))}
          </div>
        </div>

        {user?.payMethod?.length == 0 ? (

          <div className={styles.hiddenMobile}>
            {" "}
            <button
              onClick={() => setShowPlusModal(true)}
              className={styles.plus}
            >
              {t("buttonGetPlus")} <Star/>
            </button>
          </div>
        ) : (
          <></>
        )}

        <div className={styles.hiddenMobile}>
          <div className={styles.profile}>

            <a
              ref={buttonRef}
              data-tooltip={t("deployOptions")}
              onClick={() => setIsOpen((prev) => !prev)}
              className={`${styles.addIcon} ${isOpen ? styles.active : ""}`}
              style={{ marginBottom: "3px" }}
            >
              <AddPlus />
            </a>
            {/* {!isOpen ? (
              <a
              ref={buttonRef}

                data-tooltip={t("deployOptions")}
                onClick={() => setIsOpen((prev) => !prev)}
                className={styles.addIcon}
                style={{ marginBottom: "3px" }}
              >
                <AddPlus />
              </a>
            ) : (
              <a ref={buttonRef}
                className={`${styles.addIconGreen} ${styles.addIcon}`}
                style={{ marginBottom: "3px" }}
              >
                <AddPlusWhite />
              </a>
            )} */}
            <a
              // href="/admin/chat"
              onClick={() => {
                setFromPath("chat");
                // dispatch(setFatherNewAgent('chat'))
              }}
              className={fromPath.includes("chat") ? styles.active : ""}

              data-tooltip={t("chat")}
            >
              <ChatIcon />
            </a>
            <a
              href="#!"
              onClick={handleClick}
            
              // onClick={() => {
              //   // alert(1)
              //   // setVoiceChat(true);
              //   // startCountdown();
              // }}
              onMouseLeave={() => {
                if (voiceChat) startCountdown();
              }}
              onMouseEnter={cancelCountdown}
              className={voiceChat ? "active" : ""}
              data-tooltip="Voice Chat"
              style={{ cursor: "pointer" }}
            >
              <AudioWaves isRecording={voiceChat} setIsRecording={setVoiceChat} />
              {countdownNumber && <span className={styles.notificationTotal}>{countdownNumber}</span>}
            </a>



            <a

                // href="/admin/contacts"
              data-tooltip={t("contacts")}
              onClick={() => {
                setFromPath("contacts");
                // dispatch(setFatherNewAgent('contacts'))
              }}
              className={fromPath?.startsWith("contacts") ? styles.active : ""}
            >
              <ClientIcon />
            </a>
            <a
              data-tooltip={t("assets")}
              onClick={() => {
                setFromPath("assets");
                // dispatch(setFatherNewAgent('assets'))
              }}
              className={fromPath == "assets" ? styles.active : ""}
            >
              <BoxIcon />
            </a>
            <a
              data-tooltip={t("notifications")}
              className={`${styles.number} 
                ${fromPath == "notification" ? styles.active : ""}`}
              onClick={() => {
                // dispatch(setFatherNewAgent('notification'))
                setFromPath("notification");
              }}
            >
              <DotsNotification />
              {numNotification !== 0 && <span>{numNotification}</span>}
              {unseenCount > 0 && <span className={styles.notificationTotal}>{unseenCount >= 100 ? '+99' : unseenCount}</span>}
            </a>

            <div
              onClick={handleProfileClick}
              className={styles.profileContainer}
              // style={!menuOpen && {display:"none"}}
            >
              <div className={styles.profileText}>

                {user?.nombre?.length >= 23 && <p className={styles.pWithTooltip} data-tooltip={user?.nombre}>{`${user?.nombre.slice(0, 22)}..`}</p>}

                {user?.nombre?.length <= 22 && <p>{user?.nombre || t("noFound")}</p>}
                <span onClick={(e) => handleClickRole(e)}>
                  {(user?.role === "superadmin" && isWorkBackend) && (
                    <>
                    👑
                    </>
                  )}

                  {user?.role || t("noFound")}
                </span>
              </div>

              {/* <ProfileImage profileImage={profileImage} nombre={initials} /> */}
              {/* <div>{profileContent}</div> */}

              <div>
                {user?.profileImage && !imageError ? (
                  <img
                    className={styles.profileImage}
                    src={user.profileImage}
                    onError={() => setImageError(true)}
                  />
                ) : (
                  <div className={styles.initials}>
                    {user?.nombre?.split(" ").map((word) => word[0] || "U").slice(0,2)}

                    {elapsedTime > 0 && location.pathname !== '/admin/home' && (
                      <span className={`${styles.timeHour} ${isPlaying ? styles.playing : styles.paused}`}>
                        {formatTime(elapsedTime)}
                      </span>
                    )}
                  </div>
                )}
              </div>
            </div>
          </div>
          <div
            className={` ${showSidebar || showOptions ? styles.settingsBg : styles.none}`}
            onClick={() => {
              setShowOptions(false);
              handleCloseSetting();
            }}
          ></div>
        </div>
      </div>
      {(showOptions || settingMenuIsVisible) && (
        <div className={styles.options}>
          <ul>
            {menuItems.map((item, index) => (
              <li
                key={index}
                onClick={item.action}
                className={item.className || ""}
              >
                {item.icon} {item.text}
                {item.shortCut && <span className={styles.shortcut}>{item.shortCut}</span>}
              </li>
            ))}
          </ul>
        </div>
      )}


      {showSidebar && (
        <ModalBlackBgTemplate
          close={() => {
            setShowSidebar(false);
            const path = location.pathname;

            // Elimina el segmento /settings/loquesea
            const cleanedPath = path.replace(/\/settings\/[^\/]+$/, "");

            navigate(cleanedPath);
          }}
          customStyle={{
            maxWidth: "700px",
            width: "100vw",
            height: "80vh",
            minHeight: "80vh",
          }}
        >
          <div className={`${styles.sidebar}`}>
            <GeneralSettings
              showSidebar={showSidebar}
              setShowSidebar={setShowSidebar}
              setDeleteChats={setDeleteChats}
              setShowColorPicker={setShowColorPicker}
              colors={colors}
              openModalAutomate={openModalAutomate}
              setSeeBill={setSeeBill}
              setTypeDelete={setTypeDelete}
              setShowTokenModal={setShowTokenModal}
              setShowAddPayMethodPopup={setShowAddPayMethodPopup}
              currentSetting={currentSetting}
              setEditingCurrency={setEditingCurrency}
              editingCurrency={editingCurrency}
              selectedCurrency={userData?.selectedCurrency || "EUR"}
              setSelectedCurrency={setSelectedCurrency}
              initialUserData={initialUserData}
              setInitialUserData={setInitialUserData}
              setUserData={setUserData}
              userData={userData}
              maxAccount={userData?.maxAccount}
              setShowWorkspace={setShowWorkspace}
              setShowInviteToWorkspace={setShowInviteToWorkspace}
              showWorkspace={showWorkspace}
            />
          </div>
        </ModalBlackBgTemplate>
      )}
      {showWorkspace && (
        <NewWorkspace
          setShowWorkspace={setShowWorkspace}
          setShowInviteToWorkspace={setShowInviteToWorkspace}
        />
      )}

      {showInviteToWorkspace && (
        <InviteToWorkspace
          setShowInviteToWorkspace={setShowInviteToWorkspace}
          setUserToInvite={setUserToInvite}
          userToInvite={userToInvite}
          setShowMergePlan={setShowMergePlan}
        />
      )}

      {showMergePlan && (
        <ConfirmationWithPasswordPopup
          setState={setShowMergePlan}
          confirmatedPassword={checkMergedPlan}
          titlePopup={t("mergePlan")}
          descPopup={t("mergePlanDesc")}
          acceptBtn={
            <>
              {t('mergePlan')}
            </>}
        />
      )}

      {showAddPayMethodPopup && (
        <AddPaymethodPopup
          setShowAddPayMethodPopup={setShowAddPayMethodPopup}
        />
      )}
      {showTokenModal && (
        <ModalBlackBgTemplate
          close={() => setShowTokenModal(false)}
          customStyle={{
            maxWidth: "50%",
            minHeight: "60%",
          }}
        >
          <TokenModal setShowTokenModal={setShowTokenModal} />
        </ModalBlackBgTemplate>
      )}

      {showPopUpNews && (
        <ModalBlackBgTemplate
          close={() => setShowPopUpNews(false)}
          customStyle={{
            maxWidth: "50%",
            minHeight: "69vh",
            position: "absolute",
            top: "46px",
            left: "100px",
          }}
        >
          <PopUpNews
            noticia={selectedNews}
            onClose={() => setShowPopUpNews(false)}
          />
          {/* <div style={{ top: "49%", left: "32%" }} className={`${styles.sidebar}`}>
            </div> */}
        </ModalBlackBgTemplate>
      )}

      <MobileAsidebarNavigation
        menuOpen={menuOpen}
        setMenuOpen={setMenuOpen}
        fromPath={fromPath}
        setFromPath={setFromPath}
        setShowPlusModal={setShowPlusModal}
        setIsOpen={setIsOpen}
        setShowOptions={setShowOptions}
        setShowSidebar={setShowSidebar}
      />
      {showPlusModal && (
        <UpgradePlanWrapper
          onClose={() => setShowPlusModal(false)}
          setShowSelectCurrencyPopup={setEditingCurrency}
          setSelectedCurrency={setSelectedCurrency}
          selectedCurrency={selectedCurrency}
          setSeeHistory={setSeeHistory}
          seeHistory={seeHistory}
          isAnimating={isAnimating}
          setIsAnimating={setIsAnimating}
        />
      )}
      <NewUserInformation />
      {showCorporativeModal && (
        <CorporativeModalText
          title={corporativeTitle}
          message={corporativeMessage}
          setState={setShowCorporativeModal}
          action={true}
          setAction={setLogout}
          father={"logout"}
        />
      )}
      {deleteChats && (
        <DeleteChatAgents
          user={user}
          setDeleteChats={setDeleteChats}
          type={typeDelete}
        />
      )}

      {showColorPicker && (
        <ColorPicker
          setShowColorPicker={() => setShowColorPicker(null)}
          color={colors[showColorPicker]} // Color según el estado activo
          setColor={(newColor) => handleSetColor(showColorPicker, newColor)} // Actualiza el color correcto
          presetColors={presetColors}
          setPresetColors={setPresetColors}
        />
      )}
      {seeHistory && (
        <div className={styles.seeHistoryContainer}>
          <SeeHistory
            setSeeHistory={setSeeHistory}
            seeHistory={seeHistory}
            isAnimating={isAnimating}
            setIsAnimating={setIsAnimating}
          />
        </div>
      )}

      {showChangeCurrencyPopup && (
        <SelectCurrencyPopup
          setShowSelectCurrencyPopup={setShowChangeCurrencyPopup}
          setSelectedCurrency={setSelectedCurrency}
          selectedCurrency={selectedCurrency}
        />
      )}

      {editingCurrency && (
        <>
          <div
            className={styles.bgCurrency}
            onClick={() => setEditingCurrency(false)}
          ></div>
          <div className={styles.newCurrencyPopup}>
            {currenciesOptions.map((currency, subIndex) => {
              const subOption = `${currency.name} (${currency.code}) - ${currency.symbol}`;
              return (
                <div
                  key={subIndex}
                  className={styles.dropdownOption}
                  onClick={async () => {
                    const newCurrency = currency.code;
                  
                    // Actualizás el estado visual
                    setUserData((prev) => ({
                      ...prev,
                      selectedCurrency: newCurrency,
                    }));
                  
                    // Y mandás los datos directamente con el nuevo valor
                    await dispatch(updateAccount({
                      data: {
                        ...userData,
                        selectedCurrency: newCurrency,
                      },
                    }));
                  }}
                  
                >
                  {subOption}
                  {userData.selectedCurrency === currency.code && (
                    <BlackCircleChecked />
                  )}
                </div>
              );
            })}
          </div>
        </>
      )}

      {isOpen && (



        <FloatingMenu
          customStyle={{
            positioin: "absolute",
            top: "0px",
            right: `-${coords.right + coords.width}px`,
            transform: 'translateX(-50%)'
          }}
          ref={popupRef}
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
          setShowLocationModal={setShowLocationModal}
          setExistCreateFolder={setExistCreateFolder}
        />
      )}

      {/* )} */}

      {/* {voiceChat && (
        <ChatVoice setVoicechat={setVoicechat} voiceChat={voiceChat} />
      )}
       */}

      {isModalAutomate && (
        <Automate
          typeContent={handleShowContentAutomate}
          close={closeModalAutomate}
          isModalAutomate={isModalAutomate}
          setIsModalAutomate={setIsModalAutomate}
          isAnimating={isAnimating}
          setIsAnimating={setIsAnimating}
          type={typeContentAutomate}
          showDeletePopup={showDeletePopup}
          setShowDeletePopup={setShowDeletePopup}
          setSelectedAutomateToDelete={setSelectedAutomateToDelete}
          search={searchAutomate}
          setHideAutomate={setHideAutomate}
          hideAutomate={hideAutomate}
        />
      )}

      {showDeletePopup && (
        <ConfirmationPopup
          onClose={() => setShowDeletePopup(false)}
          message={t("wantToDeleteAutomation")}
          titleMessage={t("deleteAutomation")}
          handleAccept={handleDelete}
          customStyles={{
            minHeight: "200px",
          }}
          customStylesMessage={{
            textAlign: "center",
          }}
          handleCloseNewClient={handleCloseNewClient}
          openModalAutomate={openModalAutomate}
        />
      )}
      {showNewTagModal && <NewTag setShowNewTagModal={setShowNewTagModal} />}
      {showCreateFolder && (
        <CreateFolderModal
          onClose={() => setShowCreateFolder(false)}
          location={selectedLocationNew}
          setShowLocationModal={setShowLocationModal}
          existCreateFolder={existCreateFolder}
        />
      )}
      {showLocationModal && (
        <SelectLocation
          onClose={() => setShowLocationModal(false)}
          setSelectedLocationNew={setSelectedLocationNew}
          selectedLocationNew={selectedLocationNew}
          showNewFolder={false}
          setIsLoading={setIsLoading}
          existCreateFolder={existCreateFolder}
        />
      )}
      {/* falta */}
      {typeContentAutomate && (
        <PanelAutomate
          automationData={selectedAutomationData}
          typeContent={handleShowContentAutomate}
          setIsModalAutomate={setIsModalAutomate}
          close={handleCloseNewClient}
          type={typeContentAutomate}
          isAnimating={isAnimating}
          selectedAgent={selectedAgent}
          setSelectedAgent={setSelectedAgent}
          showSelectAgent={showSelectAgent}
          setShowSelectAgent={setShowSelectAgent}
          typeVariableModal={typeVariableModal}
          setTypeVariableModal={setTypeVariableModal}
          showVariableListModal={showVariableListModal}
          setShowVariableListModal={setShowVariableListModal}
          showVariableModal={showVariableModal}
          setShowVariableModal={setShowVariableModal}
          setHideAutomate={setHideAutomate}
        />
      )}
      {seeBill && <SeeBill setSeeBill={setSeeBill} />}
      {showNewContact && (
        <NewContact
          setShowNewContact={setShowNewContact}
          newContactProp={showNewContact}
        />
      )}
      {showNewProduct && (
        <NewAsset
        setShowNewAsset={setShowNewProduct}
          showNewProduct={showNewProduct}
          setShowNewContact={setShowNewContact}
          showNewContact={showNewContact}
        />
      )}

      {/* {true && (
        <VariableListModal
          type={typeVariableModal}
          setShowVariableListModal={setShowVariableListModal}
          setShowVariableModal={setShowVariableModal}
          fromAutomateOut={"SelectCategoryAndConcept"}
        />
      )} */}

      {showSelectAgent && (
        <SelectAgentModal
          setState={setShowSelectAgent}
          setSelectedAgent={setSelectedAgent}
        />
      )}

      {showVariableModal && (
        <VariableModal
          setShowVariableModal={setShowVariableModal}
          VariableModal={showVariableModal}
          type={typeVariableModal}
          fromAutomateOut={"SelectCategoryAndConcept"}
        />
      )}
      {showNewBill && <NewBIll setShowNewBill={setShowNewBill} />}
      {/* {true && <Notification  notification={showNotification} />} */}
      {showNotification.id && <Notification />}
    </>
  );
};

export default NavbarAdmin;
