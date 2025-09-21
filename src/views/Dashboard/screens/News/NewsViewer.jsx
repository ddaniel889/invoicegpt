import { useDispatch, useSelector } from "react-redux";
import React, { useEffect, useState, useRef, forwardRef, useImperativeHandle } from "react"; // Removido 'use'
import { useTranslation } from "react-i18next";
import { v4 as uuidv4 } from 'uuid';
// import e from "cors"; // Importe innecesario, removido
import styles from "./NewsViewer.module.css";

import { ReactComponent as IconArrow } from "./assets/icon-arrow.svg";
import { ReactComponent as IconArrowUp } from "./assets/icon-arrow-up.svg";
import { ReactComponent as IconCategoryEmployee } from "./assets/icon-category-employee.svg";
import { ReactComponent as IconVivienda } from "./assets/viviendaIcon.svg";
import { ReactComponent as IconBuy } from "./assets/comprasIcon.svg";
import { ReactComponent as IconEducation } from "./assets/educationIcon.svg";
import { ReactComponent as IconFood } from "./assets/IconFood.svg";
import { ReactComponent as Iconentertainment } from "./assets/Iconentertainment.svg";
import { ReactComponent as IconBeauty } from "./assets/IconBeauty.svg";
import { ReactComponent as IconLiterary } from "./assets/IconLIterary.svg";
import { ReactComponent as IconEvent } from "./assets/IconEvent.svg";
import { ReactComponent as IconPet } from "./assets/IconPet.svg";
import { ReactComponent as IconHome } from "./assets/IconHome.svg";
import { ReactComponent as IconArt } from "./assets/iconArt.svg";
import { ReactComponent as IconModa } from "./assets/IconModa.svg";
import { ReactComponent as IconMusic } from "./assets/IconMusic.svg";
import { ReactComponent as IconServices } from "./assets/IconServices.svg";
import { ReactComponent as IconSecuries } from "./assets/IconSecuries.svg";
import { ReactComponent as IconLegal } from "./assets/IconLegal.svg";
import { ReactComponent as IconQueries } from "./assets/IconQueries.svg";
import { ReactComponent as IconRepairs } from "./assets/IconRepairs.svg";
import { ReactComponent as Iconconstruction } from "./assets/Iconconstruction.svg";
import { ReactComponent as IconAgriculture } from "./assets/IconAgriculture.svg";
import { ReactComponent as Iconenergy } from "./assets/Iconenergy.svg";
import { ReactComponent as IconTransport } from "./assets/IconTransport.svg";
import { ReactComponent as IconComunication } from "./assets/IconComunication.svg";
import { ReactComponent as IconSecurity } from "./assets/IconSecurity.svg";
import { ReactComponent as IconAmbient } from "./assets/IconAmbient.svg";
import { ReactComponent as IconScience } from "./assets/IconScience.svg";
import { ReactComponent as IconSocial } from "./assets/IconSocial.svg";
import { ReactComponent as IconEspiritualidad } from "./assets/IconEspiritualidad.svg";
import { ReactComponent as IconBussiness } from "./assets/IconBussiness.svg";
import { ReactComponent as IconINversiones } from "./assets/IconINversiones.svg";
import { ReactComponent as IconRealestate } from "./assets/IconRealestate.svg";
import { ReactComponent as IconStartups } from "./assets/IconStartups.svg";
import { ReactComponent as IconCamera } from "./assets/IconCamera.svg";
import { ReactComponent as IconCategoryFintech } from "./assets/icon-category-fintech.svg";
import { ReactComponent as IconCategoryHealth } from "./assets/icon-category-health.svg";
import { ReactComponent as IconCategoryImage } from "./assets/icon-category-image.svg";
import { ReactComponent as IconCategoryNew } from "./assets/icon-category-news.svg";
import { ReactComponent as IconCategoryNews } from "./assets/icon-category-newss.svg";
import { ReactComponent as IconCategoryOpportunity } from "./assets/icon-category-opportunity.svg";
import { ReactComponent as IconCategorySport } from "./assets/icon-category-sport.svg";
import { ReactComponent as IconCategoryStock } from "./assets/icon-category-stock.svg";
import { ReactComponent as IconCategoryTech } from "./assets/icon-category-tech.svg";
import { ReactComponent as IconCategoryTravel } from "./assets/icon-category-travel.svg";
import { ReactComponent as IconCategoryVehicle } from "./assets/icon-category-vehicle.svg";
import { ReactComponent as IconCategoryVideo } from "./assets/icon-category-video.svg";
import { ReactComponent as IconCategoryWeb } from "./assets/icon-category-web.svg";
import { ReactComponent as IconDelete } from "./assets/icon-delete.svg";
import { ReactComponent as IconFilter } from "./assets/icon-filter.svg";
import { ReactComponent as IconGrid } from "./assets/icon-grid.svg";
import { ReactComponent as IconLine } from "./assets/icon-line.svg";
import { ReactComponent as IconMagic } from "./assets/icon-magic.svg";
import { ReactComponent as IconWaves } from "./assets/icon-waves.svg";
import ImageExample from "./assets/example-image.png";
import { apiUrl } from "../../../../apiBackend.js";
import HelpPopup from "../../components/HelpPopup/HelpPopup";
import { getHistorySearchNews, updateAccount, uploadHistorySearchNews } from "../../../../actions/user";
import { autocomplete, checkNewsHour, getNews, getStock, recordNewsHour, syncNews } from "../../../../actions/news";
import ImageComponent from "./components/image";
import NewComponent from "./components/new";
import OpportunityComponent from "./components/opportunity";
import StockComponent from "./components/stock";
import VideoComponent from "./components/video";
import WebComponent from "./components/web";
import SelectAgentModal from "../ChatView/SelectAgentModal/SelectAgentModal.jsx";
import { setSelectedAgent } from "../../../../slices/chatSlices.js";
import { useNavigate } from "react-router-dom";
import { setGlobalSearch } from "../../../../slices/userSlices.js";
import { setNewsGlobal } from "../../../../slices/newsSlices.js";
import ModalBlackBgTemplate from "../../components/ModalBlackBgTemplate/ModalBlackBgTemplate.jsx";
import { getDefaultAutomateAgent } from "../../../../actions/agents.js";
import { createAgent } from "../../../../actions/chat.js";
import SimplePagination from "./SimplePagination/SimplePagination.jsx";
import Replicate from 'replicate'

const CategoryContainer = React.memo(({ selectedCategory, handleCategoryChange, categories }) => {
  const shuffleArray = (array) => {
    const arr = [...array];
    for (let i = arr.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [arr[i], arr[j]] = [arr[j], arr[i]];
    }
    return arr;
  };

  const [carouselRows, setCarouselRows] = useState([]);

  useEffect(() => {
    const createCarouselRows = () => {
      const rows = [];
      const itemsPerRow = 15;
      const numClones = 8;
      const shuffled = shuffleArray(categories);
      let startIndex = 0;
      for (let i = 0; i < 3; i++) {
        const rowItems = [];
        for (let j = 0; j < itemsPerRow; j++) {
          const index = (startIndex + j) % shuffled.length;
          rowItems.push(shuffled[index]);
        }
        const clones = rowItems.slice(0, numClones);
        rows.push([...rowItems, ...clones]);
        startIndex += 15;
      }
      return rows;
    };

    setCarouselRows(createCarouselRows());
  }, [categories]);

  return (
    <div className={styles.categoryCarouselContainer}>
      <div className={styles.carouselWrapper}>
        {carouselRows.map((row, rowIndex) => (
          <div
            key={rowIndex}
            className={styles.carouselRow}
            style={{
              animationDelay: `${rowIndex * 0.3}s`,
              transform: `translateX(${rowIndex % 2 === 0 ? 0 : -50}%)`
            }}
          >
            {row.map((item, itemIndex) => (
              <div
                key={`${rowIndex}-${itemIndex}`}
                className={styles.carouselItem}
                onClick={() => handleCategoryChange(item)}
                style={{
                  background: `linear-gradient(135deg, rgba(255, 255, 255, 0.8), rgba(255, 255, 255, 0.6))`,
                  border: `1px solid ${item.color}30`,
                  boxShadow: `0 4px 12px ${item.color}20`
                }}
              >
                <div
                  className={styles.carouselItemIcon}
                  style={{
                    background: `linear-gradient(135deg, ${item.color}, ${item.color}dd)`,
                    boxShadow: `0 4px 12px ${item.color}40`
                  }}
                >
                  {item.icon || <IconCategoryNews />}
                </div>
                <span className={styles.carouselItemName}>
                  {item.name}
                </span>
                <div className={styles.carouselItemGlow} />
              </div>
            ))}
          </div>
        ))}
      </div>

      <div className={styles.selectedCategoryIndicator}>
        <div
          className={styles.selectedCategoryIcon}
          style={{
            background: `linear-gradient(135deg, ${selectedCategory.color}, ${selectedCategory.color}dd)`,
            boxShadow: `0 6px 16px ${selectedCategory.color}40`
          }}
        >
          {selectedCategory.icon}
        </div>
        <span className={styles.selectedCategoryName}>
          {selectedCategory.name}
        </span>
      </div>
    </div>
  );
});
// --- Fin de CategoryContainer ---

const PopUpNews = ({ }) => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { user } = useSelector((state) => state.user);
  const [t, i18n] = useTranslation(["ChatView", "Preview"]);
  const [showSearchInput, setShowSearchInput] = useState(false);
  const [searchValue, setSearchValue] = useState("");
  const [ShowGradientNews, setShowGradientNews] = useState(true);
  const [isLoadBot, setIsLoadBot] = useState(false);

  const [filters, setFilters] = useState([
    "Para ti",
    "Noticias destacadas"
  ]);
  const [showVoiceRecorder, setShowVoiceRecorder] = useState(false);

  // Este selector es necesario para la lógica de transcripción.
  const {
    selectedAgent, searchTerm: searchTermState
  } = useSelector((state) => state.chat);

  const handleSendVoice = async ({ audioBlob, samples }) => {
    setShowVoiceRecorder(false);
    try {
      const transcribedText = await transcribeAudioOnly(audioBlob);
      if (transcribedText !== null) {
        setSearchValueTextArea(transcribedText);
      } else {
        alert("No se recibió ninguna transcripción del servidor.");
      }
    } catch (error) {
      console.error("❌ Error en handleSendVoice:", error);
      alert("Hubo un problema al procesar tu audio: " + (error.message || "Error desconocido"));
    }
  };

  const transcribeAudioOnly = async (audioBlob) => {
    const userStorage = localStorage.getItem("user");
    if (!userStorage) {
      alert("No estás autenticado. Por favor, inicia sesión.");
      return null;
    }

    let userJson;
    try {
      userJson = JSON.parse(userStorage);
    } catch (e) {
      alert("Error al leer tus datos de sesión. Por favor, vuelve a iniciar sesión.");
      return null;
    }

    const token = userJson?.accessToken;
    if (!token) {
      alert("Token de autenticación no encontrado. Por favor, inicia sesión.");
      return null;
    }

    const DEFAULT_AGENT_ID = "60a7c5b9d8f1a2001b7c9f1a";
    const agentId = selectedAgent?._id || DEFAULT_AGENT_ID;
    const agentName = selectedAgent?.name || "Asistente General";

    const timestamp = Date.now();
    const chatId = uuidv4();

    try {
      const formData = new FormData();
      formData.append('audio', audioBlob, 'recording.webm');
      formData.append('record', 'true');
      formData.append('timestamp', timestamp.toString());
      formData.append('type', 'me');
      formData.append('agent', agentName);

      const response = await fetch(`${apiUrl}/api/chat/${agentId}/${chatId}/messages`, {
        method: "POST",
        headers: {
          Authorization: `Bearer ${token}`,
        },
        body: formData
      });

      if (!response.ok) {
        throw new Error(`Error del servidor: ${response.status} ${response.statusText}`);
      }

      const reader = response.body.getReader();
      const decoder = new TextDecoder();
      let accumulatedChunks = "";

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
              const parsed = JSON.parse(line);
              const { text, type } = parsed.data || {};

              if (type === "voice" || type === "text" || !type) {
                return text || "";
              }
            } catch (error) {
              console.warn("Chunk no es JSON válido, ignorando:", line);
            }
          }
        }
      }

      return null;

    } catch (error) {
      console.error("❌ Error al transcribir audio:", error);
      alert("No se pudo transcribir el audio: " + (error.message || "Error desconocido"));
      return null;
    }
  };

  const categories = React.useMemo(() => [
    { name: "Noticias", icon: <IconCategoryNews />, color: "#FF6B6B" },
    { name: "Vehículos", icon: <IconCategoryVehicle />, color: "#4ECDC4" },
    { name: "Tecnología", icon: <IconCategoryTech />, color: "#45B7D1" },
    { name: "Empleo", icon: <IconCategoryEmployee />, color: "#96CEB4" },
    { name: "Finanzas", icon: <IconCategoryFintech />, color: "#FFEEAD" },
    { name: "Salud", icon: <IconCategoryHealth />, color: "#D4A5A5" },
    { name: "Deporte", icon: <IconCategorySport />, color: "#9DE0AD" },
    { name: "Viajes", icon: <IconCategoryTravel />, color: "#FF9999" },
    { name: "Vivienda", icon: <IconVivienda/>, color: "#45B7D1" },
    { name: "Compras", icon: <IconBuy/>, color: "#96CEB4" },
    { name: "Educación", icon: <IconEducation/>, color: "#FFEEAD" },
    { name: "Comida", icon: <IconFood/>, color: "#FF9966" },
    { name: "Entretenimiento", icon: <Iconentertainment/>, color: "#66CCFF" },
    { name: "Belleza", icon: <IconBeauty/>, color: "#FF99CC" },
    { name: "Literatura", icon: <IconLiterary/>, color: "#99FF99" },
    { name: "Eventos", icon: <IconEvent/>, color: "#FFCC66" },
    { name: "Mascotas", icon: <IconPet/>, color: "#CC99FF" },
    { name: "Hogar", icon: <IconHome/>, color: "#99CCFF" },
    { name: "Arte", icon: <IconArt/>, color: "#FF9999" },
    { name: "Moda", icon: <IconModa/>, color: "#99FFCC" },
    { name: "Música", icon: <IconMusic/>, color: "#FFFF99" },
    { name: "Servicios", icon: <IconServices/>, color: "#FF99FF" },
    { name: "Seguros", icon: <IconSecuries/>, color: "#99FF66" },
    { name: "Legal", icon: <IconLegal/>, color: "#FF6666" },
    { name: "Consultoría", icon: <IconQueries/>, color: "#66FF99" },
    { name: "Reparaciones", icon: <IconRepairs/>, color: "#FFCC99" },
    { name: "Construcción", icon: <Iconconstruction/>, color: "#9999FF" },
    { name: "Agricultura", icon: <IconAgriculture/>, color: "#66FFCC" },
    { name: "Energía", icon: <Iconenergy/>, color: "#FF6699" },
    { name: "Transporte", icon: <IconTransport/>, color: "#99FFFF" },
    { name: "Comunicación", icon: <IconComunication/>, color: "#FFCC33" },
    { name: "Seguridad", icon: <IconSecurity/>, color: "#CC66FF" },
    { name: "Medio ambiente", icon: <IconAmbient/>, color: "#66FF66" },
    { name: "Ciencia", icon: <IconScience/>, color: "#FF3366" },
    { name: "Espiritualidad", icon: <IconEspiritualidad/>, color: "#33CCFF" },
    { name: "Negocios", icon: <IconBussiness/>, color: "#FF9933" },
    { name: "Inversiones", icon: <IconINversiones/>, color: "#66CC99" },
    { name: "Inmobiliario", icon: <IconRealestate/>, color: "#FF6633" },
    { name: "Startups", icon: <IconStartups/>, color: "#33FF99" },
    { name: "Fotografía", icon: <IconCamera/>, color: "#CC3366" }
  ], []);

  const [showCategoryDropdown, setShowCategoryDropdown] = useState(false);
  const [dropdownPosition, setDropdownPosition] = useState({ top: 0, left: 0 });
  const dropdownRef = useRef(null);
  const categoryButtonRef = useRef(null);
  useEffect(() => {
    if (showCategoryDropdown && categoryButtonRef.current) {
      const rect = categoryButtonRef.current.getBoundingClientRect();
      setDropdownPosition({
        top: rect.bottom + window.scrollY,
        left: rect.left + window.scrollX,
      });
    }

    const handleClickOutside = (event) => {
      if (!showCategoryDropdown) return;

      if (
        categoryButtonRef.current?.contains(event.target) ||
        dropdownRef.current?.contains(event.target)
      ) {
        return;
      }

      setShowCategoryDropdown(false);
    };

    if (showCategoryDropdown) {
      document.addEventListener('mousedown', handleClickOutside);
    }

    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
    
  }, [showCategoryDropdown]);
  const [suggestedAutocomplete, setSuggestedAutocomplete] = useState([])
  const handleAutocomplete = async (texto) =>{
    const res = await dispatch(autocomplete({texto:texto}))
    setSuggestedAutocomplete(res)
  }
  
  const [selectedCategory, setSelectedCategory] = useState(() => {
    const savedHistory = localStorage.getItem('categoryHistory');
    if (savedHistory) {
      const history = JSON.parse(savedHistory);
      const lastCategoryName = history[0];
      const savedCategory = categories.find(cat => cat.name === lastCategoryName);
      return savedCategory || { name: "Noticias", icon: <IconCategoryNews /> };
    }
    return { name: "Noticias", icon: <IconCategoryNews /> };
  });

  const [categoryHistory, setCategoryHistory] = useState(() => {
    const saved = localStorage.getItem('categoryHistory');
    return saved ? JSON.parse(saved) : [];
  });

  useEffect(() => {
    const saved = localStorage.getItem('categoryHistory');
    if (!saved) {
      setCategoryHistory([]);
      setSelectedCategory({ name: "Noticias", icon: <IconCategoryNews /> });
      handleCategoryChange({ name: "Noticias", color: "red" });
    }
  }, []);

  const handleCategoryChange = React.useCallback((category) => {
    setSelectedCategory(category);

    const headerElement = document.querySelector(`.${styles.popUpNewsContainerHeader}`);
    if (category.name == "Noticias") {
      headerElement.removeAttribute('style');
    }

    if (headerElement) {
      const gradient = generateGradientFromColor(category.color, 0.4);
      headerElement.style.background = gradient;
    }

    setCategoryHistory(prev => {
      const next = [category.name, ...prev.filter(n => n !== category.name)];
      const limited = next.slice(0, 5);
      localStorage.setItem('categoryHistory', JSON.stringify(limited));
      return limited;
    });
  }, []);



  const [isFutureDate, setIsFutureDate] = useState(false);
  const [currentDate, setCurrentDate] = useState(new Date());

  const formatDate = (date) => {
    return date.toLocaleDateString("es-ES", {
      weekday: 'long',
      day: 'numeric',
      month: 'long'
    });
  };

  const formatDateToDDMMYYYY = (date) => {
    const day = String(date.getDate()).padStart(2, '0');
    const month = String(date.getMonth() + 1).padStart(2, '0');
    const year = date.getFullYear();
    return `${day}${month}${year}`;
  };

  const nextDay = () => {
    setCurrentDate(prev => {
      const next = new Date(prev);
      next.setDate(prev.getDate() + 1);
      return next;
    });
  };

  const prevDay = () => {
    setCurrentDate(prev => {
      const prevDate = new Date(prev);
      prevDate.setDate(prev.getDate() - 1);
      return prevDate;
    });
  };

  const generateGradient = (color1, color2, angle = 45) => {
    return `linear-gradient(${angle}deg, ${color1}, ${color2})`;
  };

  const generateGradientFromColor = (baseColor, intensity = 0.3) => {
    const hex = baseColor.replace('#', '');
    const r = parseInt(hex.substr(0, 2), 16);
    const g = parseInt(hex.substr(2, 2), 16);
    const b = parseInt(hex.substr(4, 2), 16);

    const lighterR = Math.min(255, r + (255 - r) * intensity);
    const lighterG = Math.min(255, g + (255 - g) * intensity);
    const lighterB = Math.min(255, b + (255 - b) * intensity);

    const lighterColor = `rgb(${lighterR}, ${lighterG}, ${lighterB})`;

    return generateGradient(baseColor, lighterColor, Math.random() * 360);
  };


  const [_categories, _setCategories] = useState([{
    icon: <IconCategoryOpportunity />,
    type: 'opportunity',
    name: 'Oportunidades',
    data: [1],
    stats: [],
    categories: [{
      name: 'Calentadores',
      value: 'calentadores'
    }, {
      name: 'Híbrido',
      value: 'hibrido'
    }, {
      name: 'Eléctrico',
      value: 'electrico'
    }]
  }, {
    icon: <IconCategoryNew />,
    type: 'new',
    name: 'Noticias',
    data: [],
    stats: [],
    categories: [{
      name: 'Calentadores',
      value: 'calentadores'
    }, {
      name: 'Híbrido',
      value: 'hibrido'
    }, {
      name: 'Eléctrico',
      value: 'electrico'
    }]
  }, {
    icon: <IconCategoryWeb />,
    type: 'web',
    name: 'Página web',
     data : [1, 2],
    stats: [],
    categories: [{
      name: 'Calentadores',
      value: 'calentadores'
    }, {
      name: 'Híbrido',
      value: 'hibrido'
    }, {
      name: 'Eléctrico',
      value: 'electrico'
    }]
  }, {
    icon: <IconCategoryImage />,
    type: 'image',
    name: 'Imágenes',
    data : [1, 2, 3, 4],
    stats: [],
    categories: [{
      name: 'Calentadores',
      value: 'calentadores'
    }, {
      name: 'Híbrido',
      value: 'hibrido'
    }, {
      name: 'Eléctrico',
      value: 'electrico'
    }]
  }, {
    icon: <IconCategoryVideo />,
    type: 'video',
    name: 'Vídeos',
     data : [1, 2, 3, 4],
    stats: [],
    categories: [{
      name: 'Calentadores',
      value: 'calentadores'
    }, {
      name: 'Híbrido',
      value: 'hibrido'
    }, {
      name: 'Eléctrico',
      value: 'electrico'
    }]
  }, {
    icon: <IconCategoryStock />,
    type: 'stock',
    name: 'Stock',
    data : [1, 2, 3, 4],
    stats: [],
    categories: [{
      name: 'Calentadores',
      value: 'calentadores'
    }, {
      name: 'Híbrido',
      value: 'hibrido'
    }, {
      name: 'Eléctrico',
      value: 'electrico'
    }]
  }])

  const urlToBlob = async (url) => {
    const proxyUrl = 'https://corsproxy.io/?';
    try {
      const response = await fetch(proxyUrl + encodeURIComponent(url));
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }
      return await response.blob();
    } catch (error) {
      console.error(`❌ Error al obtener la imagen a través del proxy: ${url}`, error);
      throw error;
    }
  };

  const resizeImage = (
    file,
    maxWidth = 500,
    maxHeight = 500,
    quality = 0.7
  ) => {
    return new Promise((resolve) => {
      const reader = new FileReader();
      reader.readAsDataURL(file);
      reader.onload = (event) => {
        const img = new Image();
        img.src = event.target.result;
        img.onload = () => {
          let width = img.width;
          let height = img.height;
          const aspectRatio = width / height;
          if (width > height) {
            width = maxWidth;
            height = maxWidth / aspectRatio;
          } else {
            height = maxHeight;
            width = maxHeight * aspectRatio;
          }
          const canvas = document.createElement("canvas");
          const ctx = canvas.getContext("2d");
          canvas.width = width;
          canvas.height = height;
          ctx.drawImage(img, 0, 0, width, height);
          const base64Image = canvas.toDataURL("image/jpeg", quality);
          resolve(base64Image);
        };
      };
    });
  };

  const[NewsFilterLength, setNewsFilterLength] = useState(0)

  useEffect(()=>{
    _setCategories(prev =>
        prev.map(cat =>
           cat.type == 'opportunity' 
            ? { 
              ...cat,
              stats: [{
                value: NewsFilterLength,
                label: 'resultados'
              }]
            }
            : cat
        )
      );
  }, [NewsFilterLength])

  const languageMap = {
    Español: "spa",
    English: "eng",
    日本語: "jap",
    普通话: "zh",
    Deutsch: "deu",
    Français: "fra",
    Italiano: "ita",
    Português: "por",
  };
    const categoryKeywordsByLang = {
  "spa": {
    "Noticias": ["actualidad", "sucesos", "reportajes", "internacional", "nacional", "política", "economía", "sociedad", "urgente", "tendencias", "noticias", "noticia","tendencia"],
    "Vehículos": ["automóviles", "motos", "camiones", "eléctricos", "híbridos", "combustible", "seguridad", "mantenimiento", "concesionarios", "accesorios"],
    "Tecnología": ["innovación", "gadgets", "software", "hardware", "ciberseguridad", "blockchain", "robótica", "inteligencia", "digital", "ia", 'IA', "chatgpt"],
    "Empleo": ["trabajo", "ofertas", "currículum", "entrevistas", "salarios", "remoto", "freelance", "capacitación", "oportunidades", "contratación"],
    "Finanzas": ["inversiones", "ahorro", "créditos", "bolsa", "criptomonedas", "banca", "impuestos", "presupuesto", "economía", "mercado"],
    "Salud": ["bienestar", "nutrición", "ejercicio", "medicina", "prevención", "mental", "vacunas", "terapias", "hábitos", "consultas"],
    "Deporte": ["resultados", "competencias", "atletas", "equipos", "olímpicos", "fitness", "entrenamiento", "torneos", "mundiales", "medallas"],
    "Viajes": ["destinos", "turismo", "hoteles", "vuelos", "aventura", "playas", "montañas", "cultura", "pasaportes", "maletas"],
    "Vivienda": ["alquiler", "venta", "hipotecas", "reformas", "decoración", "mobiliario", "barrios", "compra", "pisos", "chalets"],
    "Compras": ["descuentos", "ofertas", "tiendas", "productos", "precios", "reseñas", "envíos", "devoluciones", "comercio", "consumo"],
    "Educación": ["cursos", "becas", "universidad", "idiomas", "plataformas", "certificados", "tutorías", "recursos", "aprendizaje", "estudios"],
    "Comida": ["recetas", "restaurantes", "cocina", "ingredientes", "gastronomía", "delivery", "vegano", "postres", "bebidas", "sabores"],
    "Entretenimiento": ["películas", "series", "música", "videojuegos", "conciertos", "festivales", "celebridades", "streaming", "eventos", "cultura"],
    "Belleza": ["maquillaje", "piel", "cabello", "perfumes", "spa", "cosmética", "tratamientos", "rutinas", "estética", "productos"],
    "Literatura": ["libros", "autores", "lectura", "géneros", "bestsellers", "clásicos", "poesía", "novelas", "reseñas", "editoriales"],
    "Eventos": ["ferias", "conferencias", "seminarios", "fiestas", "celebraciones", "boletos", "organización", "patrocinios", "corporativos", "locales"],
    "Mascotas": ["perros", "gatos", "animales", "veterinarias","veterinarios", "alimentos", "adiestramiento", "juguetes", "adopción", "mascotas", "cuidados"],
    "Hogar": ["decoración", "muebles", "electrodomésticos", "limpieza", "jardinería", "organización", "iluminación", "textiles", "soluciones", "comodidad"],
    "Arte": ["pintura", "escultura", "galerías", "artistas", "exposiciones", "subastas", "colecciones", "historia", "técnicas", "movimientos"],
    "Moda": ["tendencias", "diseñadores", "ropa", "calzado", "accesorios", "pasarelas", "estilo", "marcas", "temporada", "compras"],
    "Música": ["lanzamientos", "artistas", "géneros", "conciertos", "festivales", "streaming", "instrumentos", "producción", "bandas", "ritmos"],
    "Servicios": ["profesionales", "contratación", "calidad", "proveedores", "domicilio", "evaluación", "técnicos", "consultoría", "digitales", "clientes"],
    "Seguros": ["vida", "auto", "salud", "coberturas", "comparación", "aseguradoras", "pólizas", "reclamaciones", "empresas", "protección"],
    "Legal": ["abogados", "derechos", "contratos", "litigios", "juicios", "leyes", "propiedad", "laboral", "civil", "jurídico"],
    "Consultoría": ["estrategias", "empresarial", "digital", "proyectos", "mercado", "procesos", "financiera", "organizacional", "innovación", "soluciones"],
    "Reparaciones": ["electrodomésticos", "vehículos", "fontanería", "electricidad", "carpintería", "dispositivos", "técnicos", "presupuestos", "garantías", "servicios"],
    "Construcción": ["proyectos", "materiales", "arquitectura", "ingeniería", "licencias", "contratistas", "diseño", "sostenibilidad", "obras", "innovación"],
    "Agricultura": ["cultivos", "cosechas", "sostenible", "tecnología", "maquinaria", "fertilizantes", "ganadería", "mercados", "riego", "orgánica"],
    "Energía": ["renovables", "eficiencia", "solares", "eólica", "ahorro", "tarifas", "limpia", "infraestructura", "transición", "tecnología"],
    "Transporte": ["logística", "sistemas", "carga", "público", "urbano", "empresas", "rutas", "tecnología", "seguridad", "sostenible"],
    "Comunicación": ["estrategias", "marketing", "redes", "públicas", "corporativa", "branding", "contenido", "publicidad", "medios", "digital"],
    "Seguridad": ["sistemas", "vigilancia", "personal", "informática", "alarmas", "empresas", "protocolos", "riesgos", "hogar", "ciber"],
    "Medio ambiente": ["sostenibilidad", "clima", "recursos", "limpias", "reciclaje", "biodiversidad", "contaminación", "políticas", "educación", "planeta"],
    "Ciencia": ["investigación", "descubrimientos", "tecnología", "avances", "laboratorios", "experimentos", "datos", "universidades", "física", "química"],
    "Espiritualidad": ["meditación", "yoga", "conciencia", "energía", "mente", "alma", "religión", "filosofía", "bienestar", "equilibrio"],
    "Negocios": ["emprendimiento", "startups", "inversión", "mercado", "estrategia", "liderazgo", "ventas", "marketing", "finanzas", "crecimiento"],
    "Inversiones": ["acciones", "bolsa", "rentabilidad", "riesgo", "portafolio", "diversificación", "mercados", "análisis", "estrategia", "capital"],
    "Inmobiliario": ["propiedades", "compra", "venta", "alquiler", "agentes", "valor", "urbanismo", "desarrollos", "hipotecas", "inversión"],
    "Startups": ["innovación", "emprendedores", "financiación", "inversores", "aceleradoras", "tecnología", "crecimiento", "modelo", "escalabilidad", "éxito"],
    "Fotografía": ["cámaras", "lentes", "retratos", "paisajes", "profesional", "edición", "exposiciones", "artistas", "técnicas", "iluminación"]
  },
  "eng": {
    "Noticias": ["news", "current", "events", "international", "national", "politics", "economy", "society", "urgent", "trends"],
    "Vehículos": ["cars", "motorcycles", "trucks", "electric", "hybrid", "fuel", "safety", "maintenance", "dealerships", "accessories"],
    "Tecnología": ["innovation", "gadgets", "software", "hardware", "cybersecurity", "blockchain", "robotics", "intelligence", "digital", "future"],
    "Empleo": ["jobs", "offers", "resume", "interviews", "salaries", "remote", "freelance", "training", "opportunities", "hiring"],
    "Finanzas": ["investments", "savings", "loans", "stock", "cryptocurrencies", "banking", "taxes", "budget", "economy", "market"],
    "Salud": ["wellness", "nutrition", "exercise", "medicine", "prevention", "mental", "vaccines", "therapies", "habits", "consultations"],
    "Deporte": ["results", "competitions", "athletes", "teams", "olympics", "fitness", "training", "tournaments", "world", "medals"],
    "Viajes": ["destinations", "tourism", "hotels", "flights", "adventure", "beaches", "mountains", "culture", "passports", "luggage"],
    "Vivienda": ["rent", "sale", "mortgages", "renovations", "decoration", "furniture", "neighborhoods", "purchase", "apartments", "houses"],
    "Compras": ["discounts", "offers", "stores", "products", "prices", "reviews", "shipping", "returns", "commerce", "consumption"],
    "Educación": ["courses", "scholarships", "university", "languages", "platforms", "certificates", "tutoring", "resources", "learning", "studies"],
    "Comida": ["recipes", "restaurants", "cooking", "ingredients", "gastronomy", "delivery", "vegan", "desserts", "drinks", "flavors"],
    "Entretenimiento": ["movies", "series", "music", "videogames", "concerts", "festivals", "celebrities", "streaming", "events", "culture"],
    "Belleza": ["makeup", "skin", "hair", "perfumes", "spa", "cosmetics", "treatments", "routines", "aesthetics", "products"],
    "Literatura": ["books", "authors", "reading", "genres", "bestsellers", "classics", "poetry", "novels", "reviews", "publishers"],
    "Eventos": ["fairs", "conferences", "seminars", "parties", "celebrations", "tickets", "organization", "sponsorships", "corporate", "local"],
    "Mascotas": ["dogs", "cats", "animals", "veterinarians", "food", "training", "toys", "adoption", "health", "care"],
    "Hogar": ["decoration", "furniture", "appliances", "cleaning", "gardening", "organization", "lighting", "textiles", "solutions", "comfort"],
    "Arte": ["painting", "sculpture", "galleries", "artists", "exhibitions", "auctions", "collections", "history", "techniques", "movements"],
    "Moda": ["trends", "designers", "clothing", "shoes", "accessories", "runways", "style", "brands", "season", "shopping"],
    "Música": ["releases", "artists", "genres", "concerts", "festivals", "streaming", "instruments", "production", "bands", "rhythms"],
    "Servicios": ["professionals", "hiring", "quality", "providers", "home", "evaluation", "technicians", "consulting", "digital", "customers"],
    "Seguros": ["life", "car", "health", "coverage", "comparison", "insurers", "policies", "claims", "companies", "protection"],
    "Legal": ["lawyers", "rights", "contracts", "litigation", "trials", "laws", "property", "labor", "civil", "legal"],
    "Consultoría": ["strategies", "business", "digital", "projects", "market", "processes", "financial", "organizational", "innovation", "solutions"],
    "Reparaciones": ["appliances", "vehicles", "plumbing", "electricity", "carpentry", "devices", "technicians", "quotes", "warranties", "services"],
    "Construcción": ["projects", "materials", "architecture", "engineering", "licenses", "contractors", "design", "sustainability", "works", "innovation"],
    "Agricultura": ["crops", "harvests", "sustainable", "technology", "machinery", "fertilizers", "livestock", "markets", "irrigation", "organic"],
    "Energía": ["renewables", "efficiency", "solar", "wind", "savings", "rates", "clean", "infrastructure", "transition", "technology"],
    "Transporte": ["logistics", "systems", "cargo", "public", "urban", "companies", "routes", "technology", "security", "sustainable"],
    "Comunicación": ["strategies", "marketing", "social", "public", "corporate", "branding", "content", "advertising", "media", "digital"],
    "Seguridad": ["systems", "surveillance", "personal", "cyber", "alarms", "companies", "protocols", "risks", "home", "security"],
    "Medio ambiente": ["sustainability", "climate", "resources", "clean", "recycling", "biodiversity", "pollution", "policies", "education", "planet"],
    "Ciencia": ["research", "discoveries", "technology", "advances", "labs", "experiments", "data", "universities", "physics", "chemistry"],
    "Espiritualidad": ["meditation", "yoga", "consciousness", "energy", "mind", "soul", "religion", "philosophy", "wellbeing", "balance"],
    "Negocios": ["entrepreneurship", "startups", "investment", "market", "strategy", "leadership", "sales", "marketing", "finance", "growth"],
    "Inversiones": ["stocks", "market", "profitability", "risk", "portfolio", "diversification", "markets", "analysis", "strategy", "capital"],
    "Inmobiliario": ["properties", "buy", "sell", "rent", "agents", "value", "urbanism", "developments", "mortgages", "investment"],
    "Startups": ["innovation", "entrepreneurs", "funding", "investors", "accelerators", "technology", "growth", "model", "scalability", "success"],
    "Fotografía": ["cameras", "lenses", "portraits", "landscapes", "professional", "editing", "exhibitions", "artists", "techniques", "lighting"]
  },
  "jap": {
    "Noticias": ["ニュース", "最新", "出来事", "国際", "国内", "政治", "経済", "社会", "緊急", "トレンド"],
    "Vehículos": ["車", "バイク", "トラック", "電気", "ハイブリッド", "燃料", "安全", "メンテナンス", "ディーラー", "アクセサリー"],
    "Tecnología": ["革新", "ガジェット", "ソフトウェア", "ハードウェア", "サイバーセキュリティ", "ブロックチェーン", "ロボット", "知能", "デジタル", "未来"],
    "Empleo": ["仕事", "求人", "履歴書", "面接", "給料", "リモート", "フリーランス", "研修", "機会", "採用"],
    "Finanzas": ["投資", "貯蓄", "ローン", "株式", "暗号通貨", "銀行", "税金", "予算", "経済", "市場"],
    "Salud": ["健康", "栄養", "運動", "医療", "予防", "精神", "ワクチン", "治療", "習慣", "相談"],
    "Deporte": ["結果", "競技", "選手", "チーム", "オリンピック", "フィットネス", "トレーニング", "大会", "世界", "メダル"],
    "Viajes": ["目的地", "観光", "ホテル", "フライト", "冒険", "ビーチ", "山", "文化", "パスポート", "荷物"],
    "Vivienda": ["賃貸", "売買", "住宅ローン", "リフォーム", "インテリア", "家具", "地域", "購入", "マンション", "一戸建て"],
    "Compras": ["割引", "セール", "店舗", "商品", "価格", "レビュー", "配送", "返品", "商業", "消費"],
    "Educación": ["講座", "奨学金", "大学", "言語", "プラットフォーム", "資格", "チューター", "教材", "学習", "研究"],
    "Comida": ["レシピ", "レストラン", "料理", "食材", "グルメ", "デリバリー", "ビーガン", "デザート", "ドリンク", "味"],
    "Entretenimiento": ["映画", "ドラマ", "音楽", "ゲーム", "コンサート", "フェス", "有名人", "ストリーミング", "イベント", "文化"],
    "Belleza": ["メイク", "肌", "髪", "香水", "スパ", "コスメ", "ケア", "ルーティン", "エステ", "製品"],
    "Literatura": ["本", "作家", "読書", "ジャンル", "ベストセラー", "古典", "詩", "小説", "レビュー", "出版社"],
    "Eventos": ["見本市", "会議", "セミナー", "パーティー", "祝祭", "チケット", "企画", "スポンサー", "企業", "地元"],
    "Mascotas": ["犬", "猫", "動物", "獣医", "フード", "しつけ", "おもちゃ", "里親", "健康", "世話"],
    "Hogar": ["インテリア", "家具", "家電", "掃除", "ガーデニング", "整理", "照明", "布", "解決", "快適"],
    "Arte": ["絵画", "彫刻", "ギャラリー", "芸術家", "展示", "オークション", "コレクション", "歴史", "技法", "運動"],
    "Moda": ["トレンド", "デザイナー", "服", "靴", "小物", "ファッションショー", "スタイル", "ブランド", "季節", "買い物"],
    "Música": ["新曲", "アーティスト", "ジャンル", "ライブ", "フェスティバル", "ストリーミング", "楽器", "制作", "バンド", "リズム"],
    "Servicios": ["専門家", "雇用", "品質", "業者", "出張", "評価", "技術者", "コンサルティング", "デジタル", "顧客"],
    "Seguros": ["生命", "自動車", "医療", "補償", "比較", "保険会社", "契約", "請求", "企業", "保護"],
    "Legal": ["弁護士", "権利", "契約", "訴訟", "裁判", "法律", "財産", "労働", "民事", "法的"],
    "Consultoría": ["戦略", "ビジネス", "デジタル", "プロジェクト", "市場", "プロセス", "財務", "組織", "革新", "解決"],
    "Reparaciones": ["家電", "車両", "配管", "電気", "大工", "機器", "技術者", "見積もり", "保証", "サービス"],
    "Construcción": ["工事", "材料", "建築", "工学", "許可", "業者", "設計", "持続可能性", "現場", "革新"],
    "Agricultura": ["作物", "収穫", "持続可能", "技術", "機械", "肥料", "畜産", "市場", "灌漑", "有機"],
    "Energía": ["再生可能", "効率", "太陽光", "風力", "節約", "料金", "クリーン", "インフラ", "転換", "技術"],
    "Transporte": ["物流", "システム", "貨物", "公共", "都市", "企業", "ルート", "技術", "安全", "持続可能"],
    "Comunicación": ["戦略", "マーケティング", "ソーシャル", "公共", "企業", "ブランディング", "コンテンツ", "広告", "メディア", "デジタル"],
    "Seguridad": ["システム", "監視", "個人", "サイバー", "警報", "企業", "手順", "リスク", "家庭", "セキュリティ"],
    "Medio ambiente": ["持続可能性", "気候", "資源", "クリーン", "リサイクル", "生物多様性", "汚染", "政策", "教育", "地球"],
    "Ciencia": ["研究", "発見", "技術", "進歩", "実験室", "実験", "データ", "大学", "物理", "化学"],
    "Espiritualidad": ["瞑想", "ヨガ", "意識", "エネルギー", "心", "魂", "宗教", "哲学", "幸福", "バランス"],
    "Negocios": ["起業", "スタートアップ", "投資", "市場", "戦略", "リーダーシップ", "販売", "マーケティング", "財務", "成長"],
    "Inversiones": ["株式", "市場", "収益性", "リスク", "ポートフォリオ", "分散", "市場", "分析", "戦略", "資本"],
    "Inmobiliario": ["不動産", "購入", "売却", "賃貸", "仲介", "価値", "都市計画", "開発", "ローン", "投資"],
    "Startups": ["革新", "起業家", "資金調達", "投資家", "アクセラレーター", "技術", "成長", "モデル", "スケーラビリティ", "成功"],
    "Fotografía": ["カメラ", "レンズ", "ポートレート", "風景", "プロ", "編集", "展示", "アーティスト", "技術", "照明"]
  },
  "zh": {
    "Noticias": ["新闻", "最新", "事件", "国际", "国内", "政治", "经济", "社会", "紧急", "趋势"],
    "Vehículos": ["汽车", "摩托车", "卡车", "电动", "混合", "燃料", "安全", "维护", "经销商", "配件"],
    "Tecnología": ["创新", "小工具", "软件", "硬件", "网络安全", "区块链", "机器人", "智能", "数字", "未来"],
    "Empleo": ["工作", "招聘", "简历", "面试", "薪资", "远程", "自由职业", "培训", "机会", "雇佣"],
    "Finanzas": ["投资", "储蓄", "贷款", "股票", "加密货币", "银行", "税收", "预算", "经济", "市场"],
    "Salud": ["健康", "营养", "锻炼", "医学", "预防", "心理", "疫苗", "治疗", "习惯", "咨询"],
    "Deporte": ["结果", "比赛", "运动员", "球队", "奥运会", "健身", "训练", "锦标赛", "世界", "奖牌"],
    "Viajes": ["目的地", "旅游", "酒店", "航班", "冒险", "海滩", "山脉", "文化", "护照", "行李"],
    "Vivienda": ["出租", "出售", "房贷", "装修", "装饰", "家具", "社区", "购买", "公寓", "别墅"],
    "Compras": ["折扣", "优惠", "商店", "产品", "价格", "评论", "配送", "退货", "商业", "消费"],
    "Educación": ["课程", "奖学金", "大学", "语言", "平台", "证书", "辅导", "资源", "学习", "研究"],
    "Comida": ["食谱", "餐厅", "烹饪", "食材", "美食", "外卖", "素食", "甜点", "饮料", "味道"],
    "Entretenimiento": ["电影", "电视剧", "音乐", "游戏", "演唱会", "节日", "名人", "流媒体", "活动", "文化"],
    "Belleza": ["化妆", "皮肤", "头发", "香水", "水疗", "化妆品", "护理", "日常", "美容", "产品"],
    "Literatura": ["书籍", "作者", "阅读", "类型", "畅销书", "经典", "诗歌", "小说", "评论", "出版社"],
    "Eventos": ["展会", "会议", "研讨会", "派对", "庆典", "门票", "组织", "赞助", "企业", "本地"],
    "Mascotas": ["狗", "猫", "动物", "兽医", "食物", "训练", "玩具", "领养", "健康", "照顾"],
    "Hogar": ["装饰", "家具", "电器", "清洁", "园艺", "整理", "照明", "布艺", "解决方案", "舒适"],
    "Arte": ["绘画", "雕塑", "画廊", "艺术家", "展览", "拍卖", "收藏", "历史", "技术", "运动"],
    "Moda": ["潮流", "设计师", "服装", "鞋子", "配饰", "时装秀", "风格", "品牌", "季节", "购物"],
    "Música": ["新歌", "艺人", "流派", "演唱会", "音乐节", "流媒体", "乐器", "制作", "乐队", "节奏"],
    "Servicios": ["专家", "雇佣", "质量", "供应商", "上门", "评估", "技师", "咨询", "数字", "客户"],
    "Seguros": ["人寿", "汽车", "健康", "保障", "比较", "保险公司", "保单", "理赔", "公司", "保护"],
    "Legal": ["律师", "权利", "合同", "诉讼", "审判", "法律", "财产", "劳动", "民事", "法律"],
    "Consultoría": ["战略", "商业", "数字", "项目", "市场", "流程", "财务", "组织", "创新", "解决方案"],
    "Reparaciones": ["家电", "车辆", "管道", "电路", "木工", "设备", "技师", "报价", "保修", "服务"],
    "Construcción": ["工程", "材料", "建筑", "工程", "许可", "承包商", "设计", "可持续", "工地", "创新"],
    "Agricultura": ["作物", "收获", "可持续", "技术", "机械", "肥料", "畜牧", "市场", "灌溉", "有机"],
    "Energía": ["可再生", "效率", "太阳能", "风能", "节省", "费率", "清洁", "基础设施", "转型", "技术"],
    "Transporte": ["物流", "系统", "货运", "公共交通", "城市", "公司", "路线", "技术", "安全", "可持续"],
    "Comunicación": ["战略", "营销", "社交", "公共", "企业", "品牌", "内容", "广告", "媒体", "数字"],
    "Seguridad": ["系统", "监控", "个人", "网络", "警报", "公司", "协议", "风险", "家庭", "安全"],
    "Medio ambiente": ["可持续性", "气候", "资源", "清洁", "回收", "生物多样性", "污染", "政策", "教育", "地球"],
    "Ciencia": ["研究", "发现", "技术", "进步", "实验室", "实验", "数据", "大学", "物理", "化学"],
    "Espiritualidad": ["冥想", "瑜伽", "意识", "能量", "心灵", "灵魂", "宗教", "哲学", "福祉", "平衡"],
    "Negocios": ["创业", "初创", "投资", "市场", "战略", "领导", "销售", "营销", "财务", "增长"],
    "Inversiones": ["股票", "市场", "收益", "风险", "组合", "分散", "市场", "分析", "策略", "资本"],
    "Inmobiliario": ["房地产", "购买", "出售", "租赁", "中介", "价值", "城市规划", "开发", "按揭", "投资"],
    "Startups": ["创新", "创业者", "融资", "投资者", "加速器", "技术", "增长", "模式", "扩展性", "成功"],
    "Fotografía": ["相机", "镜头", "肖像", "风景", "专业", "编辑", "展览", "艺术家", "技术", "灯光"]
  },
  "deu": {
    "Noticias": ["Nachrichten", "aktuell", "Ereignisse", "international", "national", "Politik", "Wirtschaft", "Gesellschaft", "dringend", "Trends"],
    "Vehículos": ["Autos", "Motorräder", "LKW", "elektrisch", "Hybrid", "Kraftstoff", "Sicherheit", "Wartung", "Händler", "Zubehör"],
    "Tecnología": ["Innovation", "Gadgets", "Software", "Hardware", "Cybersicherheit", "Blockchain", "Robotik", "Intelligenz", "digital", "Zukunft"],
    "Empleo": ["Jobs", "Angebote", "Lebenslauf", "Vorstellungsgespräche", "Gehälter", "remote", "Freelancer", "Schulung", "Chancen", "Einstellung"],
    "Finanzas": ["Investitionen", "Sparen", "Kredite", "Börse", "Kryptowährungen", "Banken", "Steuern", "Budget", "Wirtschaft", "Markt"],
    "Salud": ["Wohlbefinden", "Ernährung", "Bewegung", "Medizin", "Prävention", "mental", "Impfungen", "Therapien", "Gewohnheiten", "Beratungen"],
    "Deporte": ["Ergebnisse", "Wettbewerbe", "Athleten", "Teams", "Olympia", "Fitness", "Training", "Turniere", "Welt", "Medaillen"],
    "Viajes": ["Ziele", "Tourismus", "Hotels", "Flüge", "Abenteuer", "Strände", "Berge", "Kultur", "Pässe", "Gepäck"],
    "Vivienda": ["Miete", "Verkauf", "Hypotheken", "Renovierungen", "Dekoration", "Möbel", "Viertel", "Kauf", "Wohnungen", "Häuser"],
    "Compras": ["Rabatte", "Angebote", "Geschäfte", "Produkte", "Preise", "Bewertungen", "Versand", "Rückgaben", "Handel", "Konsum"],
    "Educación": ["Kurse", "Stipendien", "Universität", "Sprachen", "Plattformen", "Zertifikate", "Nachhilfe", "Ressourcen", "Lernen", "Studien"],
    "Comida": ["Rezepte", "Restaurants", "Kochen", "Zutaten", "Gastronomie", "Lieferung", "vegan", "Desserts", "Getränke", "Aromen"],
    "Entretenimiento": ["Filme", "Serien", "Musik", "Videospiele", "Konzerte", "Festivals", "Prominente", "Streaming", "Events", "Kultur"],
    "Belleza": ["Make-up", "Haut", "Haare", "Parfums", "Spa", "Kosmetik", "Behandlungen", "Routinen", "Ästhetik", "Produkte"],
    "Literatura": ["Bücher", "Autoren", "Lesen", "Genres", "Bestseller", "Klassiker", "Poesie", "Romane", "Rezensionen", "Verlage"],
    "Eventos": ["Messen", "Konferenzen", "Seminare", "Partys", "Feiern", "Tickets", "Organisation", "Sponsoring", "Unternehmen", "lokal"],
    "Mascotas": ["Hunde", "Katzen", "Tiere", "Tierärzte", "Futter", "Training", "Spielzeug", "Adoption", "Gesundheit", "Pflege"],
    "Hogar": ["Dekoration", "Möbel", "Geräte", "Reinigung", "Garten", "Organisation", "Beleuchtung", "Textilien", "Lösungen", "Komfort"],
    "Arte": ["Malerei", "Skulptur", "Galerien", "Künstler", "Ausstellungen", "Auktionen", "Sammlungen", "Geschichte", "Techniken", "Bewegungen"],
    "Moda": ["Trends", "Designer", "Kleidung", "Schuhe", "Accessoires", "Laufsteg", "Stil", "Marken", "Saison", "Einkaufen"],
    "Música": ["Veröffentlichungen", "Künstler", "Genres", "Konzerte", "Festivals", "Streaming", "Instrumente", "Produktion", "Bands", "Rhythmen"],
    "Servicios": ["Profis", "Einstellung", "Qualität", "Anbieter", "Haus", "Bewertung", "Techniker", "Beratung", "digital", "Kunden"],
    "Seguros": ["Leben", "Auto", "Gesundheit", "Deckung", "Vergleich", "Versicherer", "Policen", "Ansprüche", "Unternehmen", "Schutz"],
    "Legal": ["Anwälte", "Rechte", "Verträge", "Prozesse", "Gericht", "Gesetze", "Eigentum", "Arbeit", "Zivil", "rechtlich"],
    "Consultoría": ["Strategien", "geschäftlich", "digital", "Projekte", "Markt", "Prozesse", "finanziell", "organisatorisch", "Innovation", "Lösungen"],
    "Reparaciones": ["Geräte", "Fahrzeuge", "Sanitär", "Elektrik", "Zimmermann", "Geräte", "Techniker", "Angebote", "Garantien", "Service"],
    "Construcción": ["Projekte", "Materialien", "Architektur", "Ingenieurwesen", "Lizenzen", "Auftragnehmer", "Design", "Nachhaltigkeit", "Bau", "Innovation"],
    "Agricultura": ["Anbau", "Ernte", "nachhaltig", "Technologie", "Maschinen", "Dünger", "Viehzucht", "Märkte", "Bewässerung", "organisch"],
    "Energía": ["erneuerbar", "Effizienz", "Solar", "Wind", "Einsparung", "Tarife", "sauber", "Infrastruktur", "Übergang", "Technologie"],
    "Transporte": ["Logistik", "Systeme", "Fracht", "öffentlich", "städtisch", "Unternehmen", "Routen", "Technologie", "Sicherheit", "nachhaltig"],
    "Comunicación": ["Strategien", "Marketing", "sozial", "öffentlich", "Unternehmens", "Branding", "Inhalt", "Werbung", "Medien", "digital"],
    "Seguridad": ["Systeme", "Überwachung", "persönlich", "Cyber", "Alarme", "Unternehmen", "Protokolle", "Risiken", "Zuhause", "Sicherheit"],
    "Medio ambiente": ["Nachhaltigkeit", "Klima", "Ressourcen", "sauber", "Recycling", "Biodiversität", "Verschmutzung", "Politik", "Bildung", "Planet"],
    "Ciencia": ["Forschung", "Entdeckungen", "Technologie", "Fortschritte", "Labore", "Experimente", "Daten", "Universitäten", "Physik", "Chemie"],
    "Espiritualidad": ["Meditation", "Yoga", "Bewusstsein", "Energie", "Geist", "Seele", "Religion", "Philosophie", "Wohlbefinden", "Balance"],
    "Negocios": ["Unternehmertum", "Startups", "Investition", "Markt", "Strategie", "Führung", "Verkauf", "Marketing", "Finanzen", "Wachstum"],
    "Inversiones": ["Aktien", "Markt", "Rentabilität", "Risiko", "Portfolio", "Diversifikation", "Märkte", "Analyse", "Strategie", "Kapital"],
    "Inmobiliario": ["Immobilien", "kaufen", "verkaufen", "mieten", "Agenten", "Wert", "Stadtplanung", "Entwicklungen", "Hypotheken", "Investition"],
    "Startups": ["Innovation", "Gründer", "Finanzierung", "Investoren", "Beschleuniger", "Technologie", "Wachstum", "Modell", "Skalierbarkeit", "Erfolg"],
    "Fotografía": ["Kameras", "Objektive", "Porträts", "Landschaften", "professionell", "Bearbeitung", "Ausstellungen", "Künstler", "Techniken", "Beleuchtung"]
  },
  "fra": {
    "Noticias": ["actualités", "actuel", "événements", "international", "national", "politique", "économie", "société", "urgent", "tendances"],
    "Vehículos": ["voitures", "motos", "camions", "électrique", "hybride", "carburant", "sécurité", "entretien", "concessionnaires", "accessoires"],
    "Tecnología": ["innovation", "gadgets", "logiciel", "matériel", "cybersécurité", "blockchain", "robotique", "intelligence", "numérique", "futur"],
    "Empleo": ["emplois", "offres", "cv", "entretiens", "salaires", "télétravail", "freelance", "formation", "opportunités", "embauche"],
    "Finanzas": ["investissements", "épargne", "prêts", "bourse", "cryptomonnaies", "banque", "impôts", "budget", "économie", "marché"],
    "Salud": ["bien-être", "nutrition", "exercice", "médecine", "prévention", "mental", "vaccins", "thérapies", "habitudes", "consultations"],
    "Deporte": ["résultats", "compétitions", "athlètes", "équipes", "olympiques", "fitness", "entraînement", "tournois", "monde", "médailles"],
    "Viajes": ["destinations", "tourisme", "hôtels", "vols", "aventure", "plages", "montagnes", "culture", "passeports", "bagages"],
    "Vivienda": ["location", "vente", "hypothèques", "rénovations", "décoration", "meubles", "quartiers", "achat", "appartements", "maisons"],
    "Compras": ["réductions", "offres", "magasins", "produits", "prix", "avis", "livraison", "retours", "commerce", "consommation"],
    "Educación": ["cours", "bourses", "université", "langues", "plateformes", "certificats", "tutorat", "ressources", "apprentissage", "études"],
    "Comida": ["recettes", "restaurants", "cuisine", "ingrédients", "gastronomie", "livraison", "végan", "desserts", "boissons", "saveurs"],
    "Entretenimiento": ["films", "séries", "musique", "jeux vidéo", "concerts", "festivals", "célébrités", "streaming", "événements", "culture"],
    "Belleza": ["maquillage", "peau", "cheveux", "parfums", "spa", "cosmétiques", "traitements", "routines", "esthétique", "produits"],
    "Literatura": ["livres", "auteurs", "lecture", "genres", "best-sellers", "classiques", "poésie", "romans", "avis", "éditeurs"],
    "Eventos": ["foires", "conférences", "séminaires", "fêtes", "célébrations", "billets", "organisation", "sponsoring", "entreprise", "local"],
    "Mascotas": ["chiens", "chats", "animaux", "vétérinaires", "nourriture", "dressage", "jouets", "adoption", "santé", "soins"],
    "Hogar": ["décoration", "meubles", "appareils", "nettoyage", "jardinage", "organisation", "éclairage", "textiles", "solutions", "confort"],
    "Arte": ["peinture", "sculpture", "galeries", "artistes", "expositions", "enchères", "collections", "histoire", "techniques", "mouvements"],
    "Moda": ["tendances", "designers", "vêtements", "chaussures", "accessoires", "passerelles", "style", "marques", "saison", "shopping"],
    "Música": ["sorties", "artistes", "genres", "concerts", "festivals", "streaming", "instruments", "production", "groupes", "rythmes"],
    "Servicios": ["professionnels", "embauche", "qualité", "fournisseurs", "domicile", "évaluation", "techniciens", "conseil", "numérique", "clients"],
    "Seguros": ["vie", "auto", "santé", "couverture", "comparaison", "assureurs", "polices", "réclamations", "entreprises", "protection"],
    "Legal": ["avocats", "droits", "contrats", "litiges", "procès", "lois", "propriété", "travail", "civil", "juridique"],
    "Consultoría": ["stratégies", "entreprise", "numérique", "projets", "marché", "processus", "financier", "organisationnel", "innovation", "solutions"],
    "Reparaciones": ["appareils", "véhicules", "plomberie", "électricité", "menuiserie", "dispositifs", "techniciens", "devis", "garanties", "services"],
    "Construcción": ["projets", "matériaux", "architecture", "ingénierie", "licences", "entrepreneurs", "design", "durabilité", "travaux", "innovation"],
    "Agricultura": ["cultures", "récoltes", "durable", "technologie", "machines", "engrais", "élevage", "marchés", "irrigation", "biologique"],
    "Energía": ["renouvelables", "efficacité", "solaire", "éolien", "économie", "tarifs", "propre", "infrastructure", "transition", "technologie"],
    "Transporte": ["logistique", "systèmes", "fret", "public", "urbain", "entreprises", "itinéraires", "technologie", "sécurité", "durable"],
    "Comunicación": ["stratégies", "marketing", "réseaux", "publique", "entreprise", "branding", "contenu", "publicité", "médias", "numérique"],
    "Seguridad": ["systèmes", "surveillance", "personnel", "cyber", "alarmes", "entreprises", "protocoles", "risques", "maison", "sécurité"],
    "Medio ambiente": ["durabilité", "climat", "ressources", "propres", "recyclage", "biodiversité", "pollution", "politiques", "éducation", "planète"],
    "Ciencia": ["recherche", "découvertes", "technologie", "avancées", "laboratoires", "expériences", "données", "universités", "physique", "chimie"],
    "Espiritualidad": ["méditation", "yoga", "conscience", "énergie", "esprit", "âme", "religion", "philosophie", "bien-être", "équilibre"],
    "Negocios": ["entrepreneuriat", "startups", "investissement", "marché", "stratégie", "leadership", "ventes", "marketing", "finance", "croissance"],
    "Inversiones": ["actions", "marché", "rentabilité", "risque", "portefeuille", "diversification", "marchés", "analyse", "stratégie", "capital"],
    "Inmobiliario": ["immobilier", "achat", "vente", "location", "agents", "valeur", "urbanisme", "développements", "hypothèques", "investissement"],
    "Startups": ["innovation", "entrepreneurs", "financement", "investisseurs", "accélérateurs", "technologie", "croissance", "modèle", "scalabilité", "succès"],
    "Fotografía": ["appareils", "objectifs", "portraits", "paysages", "professionnel", "édition", "expositions", "artistes", "techniques", "éclairage"]
  },
  "ita": {
    "Noticias": ["notizie", "attualità", "eventi", "internazionale", "nazionale", "politica", "economia", "società", "urgente", "tendenze"],
    "Vehículos": ["auto", "moto", "camion", "elettrico", "ibrido", "carburante", "sicurezza", "manutenzione", "concessionari", "accessori"],
    "Tecnología": ["innovazione", "gadget", "software", "hardware", "cybersicurezza", "blockchain", "robotica", "intelligenza", "digitale", "futuro"],
    "Empleo": ["lavoro", "offerte", "curriculum", "colloqui", "stipendi", "remoto", "freelance", "formazione", "opportunità", "assunzione"],
    "Finanzas": ["investimenti", "risparmio", "prestiti", "borsa", "criptovalute", "banca", "tasse", "budget", "economia", "mercato"],
    "Salud": ["benessere", "nutrizione", "esercizio", "medicina", "prevenzione", "mentale", "vaccini", "terapie", "abitudini", "consultazioni"],
    "Deporte": ["risultati", "competizioni", "atleti", "squadre", "olimpici", "fitness", "allenamento", "tornei", "mondiali", "medaglie"],
    "Viajes": ["destinazioni", "turismo", "hotel", "voli", "avventura", "spiagge", "montagne", "cultura", "passaporti", "bagagli"],
    "Vivienda": ["affitto", "vendita", "mutui", "ristrutturazioni", "arredamento", "mobili", "quartieri", "acquisto", "appartamenti", "case"],
    "Compras": ["sconti", "offerte", "negozi", "prodotti", "prezzi", "recensioni", "spedizione", "reso", "commercio", "consumo"],
    "Educación": ["corsi", "borse di studio", "università", "lingue", "piattaforme", "certificati", "lezioni", "risorse", "apprendimento", "studi"],
    "Comida": ["ricette", "ristoranti", "cucina", "ingredienti", "gastronomia", "consegna", "vegano", "dolci", "bevande", "sapori"],
    "Entretenimiento": ["film", "serie", "musica", "videogiochi", "concerti", "festival", "celebrità", "streaming", "eventi", "cultura"],
    "Belleza": ["trucco", "pelle", "capelli", "profumi", "spa", "cosmetici", "trattamenti", "routine", "estetica", "prodotti"],
    "Literatura": ["libri", "autori", "lettura", "generi", "bestseller", "classici", "poesia", "romanzi", "recensioni", "editori"],
    "Eventos": ["fiere", "conferenze", "seminari", "feste", "celebrazioni", "biglietti", "organizzazione", "sponsorizzazioni", "aziendali", "locali"],
    "Mascotas": ["cani", "gatti", "animali", "veterinari", "cibo", "addestramento", "giocattoli", "adozione", "salute", "cura"],
    "Hogar": ["arredamento", "mobili", "elettrodomestici", "pulizia", "giardinaggio", "organizzazione", "illuminazione", "tessuti", "soluzioni", "comfort"],
    "Arte": ["pittura", "scultura", "gallerie", "artisti", "mostre", "aste", "collezioni", "storia", "tecniche", "movimenti"],
    "Moda": ["tendenze", "designer", "abbigliamento", "scarpe", "accessori", "passerelle", "stile", "marchi", "stagione", "shopping"],
    "Música": ["uscite", "artisti", "generi", "concerti", "festival", "streaming", "strumenti", "produzione", "band", "ritmi"],
    "Servicios": ["professionisti", "assunzione", "qualità", "fornitori", "domicilio", "valutazione", "tecnici", "consulenza", "digitale", "clienti"],
    "Seguros": ["vita", "auto", "salute", "copertura", "confronto", "assicuratori", "polizze", "richieste", "aziende", "protezione"],
    "Legal": ["avvocati", "diritti", "contratti", "contenziosi", "processi", "leggi", "proprietà", "lavoro", "civile", "legale"],
    "Consultoría": ["strategie", "aziendale", "digitale", "progetti", "mercato", "processi", "finanziario", "organizzativo", "innovazione", "soluzioni"],
    "Reparaciones": ["elettrodomestici", "veicoli", "idraulica", "elettricità", "falegnameria", "dispositivi", "tecnici", "preventivi", "garanzie", "servizi"],
    "Construcción": ["progetti", "materiali", "architettura", "ingegneria", "licenze", "appaltatori", "design", "sostenibilità", "lavori", "innovazione"],
    "Agricultura": ["colture", "raccolti", "sostenibile", "tecnologia", "macchinari", "fertilizzanti", "allevamento", "mercati", "irrigazione", "biologico"],
    "Energía": ["rinnovabili", "efficienza", "solare", "eolico", "risparmio", "tariffe", "pulito", "infrastruttura", "transizione", "tecnologia"],
    "Transporte": ["logistica", "sistemi", "trasporto", "pubblico", "urbano", "aziende", "percorsi", "tecnologia", "sicurezza", "sostenibile"],
    "Comunicación": ["strategie", "marketing", "social", "pubbliche", "aziendale", "branding", "contenuto", "pubblicità", "media", "digitale"],
    "Seguridad": ["sistemi", "sorveglianza", "personale", "cyber", "allarmi", "aziende", "protocolli", "rischi", "casa", "sicurezza"],
    "Medio ambiente": ["sostenibilità", "clima", "risorse", "pulite", "riciclo", "biodiversità", "inquinamento", "politiche", "educazione", "pianeta"],
    "Ciencia": ["ricerca", "scoperte", "tecnologia", "progressi", "laboratori", "esperimenti", "dati", "università", "fisica", "chimica"],
    "Espiritualidad": ["meditazione", "yoga", "coscienza", "energia", "mente", "anima", "religione", "filosofia", "benessere", "equilibrio"],
    "Negocios": ["imprenditoria", "startup", "investimento", "mercato", "strategia", "leadership", "vendite", "marketing", "finanza", "crescita"],
    "Inversiones": ["azioni", "mercato", "redditività", "rischio", "portafoglio", "diversificazione", "mercati", "analisi", "strategia", "capitale"],
    "Inmobiliario": ["immobiliare", "acquisto", "vendita", "affitto", "agenti", "valore", "urbanistica", "sviluppi", "mutui", "investimento"],
    "Startups": ["innovazione", "imprenditori", "finanziamento", "investitori", "acceleratori", "tecnologia", "crescita", "modello", "scalabilità", "successo"],
    "Fotografía": ["fotocamere", "obiettivi", "ritratti", "paesaggi", "professionale", "editing", "mostre", "artisti", "tecniche", "illuminazione"]
  },
  "por": {
    "Noticias": ["notícias", "atual", "eventos", "internacional", "nacional", "política", "economia", "sociedade", "urgente", "tendências"],
    "Vehículos": ["carros", "motos", "caminhões", "elétrico", "híbrido", "combustível", "segurança", "manutenção", "concessionárias", "acessórios"],
    "Tecnología": ["inovação", "gadgets", "software", "hardware", "cibersegurança", "blockchain", "robótica", "inteligência", "digital", "futuro"],
    "Empleo": ["empregos", "ofertas", "currículo", "entrevistas", "salários", "remoto", "freelance", "treinamento", "oportunidades", "contratação"],
    "Finanzas": ["investimentos", "poupança", "empréstimos", "bolsa", "criptomoedas", "banco", "impostos", "orçamento", "economia", "mercado"],
    "Salud": ["bem-estar", "nutrição", "exercício", "medicina", "prevenção", "mental", "vacinas", "terapias", "hábitos", "consultas"],
    "Deporte": ["resultados", "competições", "atletas", "equipes", "olímpicos", "fitness", "treino", "torneios", "mundial", "medalhas"],
    "Viajes": ["destinos", "turismo", "Hotéis", "voos", "aventura", "praias", "montanhas", "cultura", "passaportes", "bagagem"],
    "Vivienda": ["aluguel", "venda", "hipotecas", "reformas", "decoração", "móveis", "bairros", "compra", "apartamentos", "casas"],
    "Compras": ["descontos", "ofertas", "lojas", "produtos", "preços", "avaliações", "entrega", "devoluções", "comércio", "consumo"],
    "Educación": ["cursos", "bolsas", "universidade", "idiomas", "plataformas", "certificados", "tutoria", "recursos", "aprendizado", "estudos"],
    "Comida": ["receitas", "restaurantes", "cozinha", "ingredientes", "gastronomia", "entrega", "vegano", "sobremesas", "bebidas", "sabores"],
    "Entretenimiento": ["filmes", "séries", "música", "videogames", "shows", "festivais", "celebridades", "streaming", "eventos", "cultura"],
    "Belleza": ["maquiagem", "pele", "cabelo", "perfumes", "spa", "cosméticos", "tratamentos", "rotinas", "estética", "produtos"],
    "Literatura": ["livros", "autores", "leitura", "gêneros", "best-sellers", "clássicos", "poesia", "romances", "avaliações", "editoras"],
    "Eventos": ["feiras", "conferências", "seminários", "festas", "celebrações", "ingressos", "organização", "patrocínios", "corporativo", "locais"],
    "Mascotas": ["cães", "gatos", "animais", "veterinários", "ração", "treinamento", "brinquedos", "adoção", "saúde", "cuidados"],
    "Hogar": ["decoração", "móveis", "eletrodomésticos", "limpeza", "jardinagem", "organização", "iluminação", "tecidos", "soluções", "conforto"],
    "Arte": ["pintura", "escultura", "galerias", "artistas", "exposições", "leilões", "coleções", "história", "técnicas", "movimentos"],
    "Moda": ["tendências", "designers", "roupas", "sapatos", "acessórios", "passarelas", "estilo", "marcas", "temporada", "compras"],
    "Música": ["lançamentos", "artistas", "gêneros", "shows", "festivais", "streaming", "instrumentos", "produção", "bandas", "ritmos"],
    "Servicios": ["profissionais", "contratação", "qualidade", "fornecedores", "domicílio", "avaliação", "técnicos", "consultoria", "digital", "clientes"],
    "Seguros": ["vida", "carro", "saúde", "cobertura", "comparação", "seguradoras", "apólices", "reclamações", "empresas", "proteção"],
    "Legal": ["advogados", "direitos", "contratos", "litígios", "julgamentos", "leis", "propriedade", "trabalhista", "civil", "jurídico"],
    "Consultoría": ["estratégias", "empresarial", "digital", "projetos", "mercado", "processos", "financeiro", "organizacional", "inovação", "soluções"],
    "Reparaciones": ["eletrodomésticos", "veículos", "encanamento", "elétrica", "marcenaria", "dispositivos", "técnicos", "orçamentos", "garantias", "serviços"],
    "Construcción": ["projetos", "materiais", "arquitetura", "engenharia", "licenças", "empreiteiros", "design", "sustentabilidade", "obras", "inovação"],
    "Agricultura": ["culturas", "colheitas", "sustentável", "tecnologia", "máquinas", "fertilizantes", "pecuária", "mercados", "irrigação", "orgânico"],
    "Energía": ["renováveis", "eficiência", "solar", "eólica", "economia", "tarifas", "limpa", "infraestrutura", "transição", "tecnologia"],
    "Transporte": ["logística", "sistemas", "carga", "público", "urbano", "empresas", "rotas", "tecnologia", "segurança", "sustentável"],
    "Comunicación": ["estratégias", "marketing", "redes", "público", "corporativo", "branding", "conteúdo", "publicidade", "mídia", "digital"],
    "Seguridad": ["sistemas", "vigilância", "pessoal", "cibernética", "alarmes", "empresas", "protocolos", "riscos", "casa", "segurança"],
    "Medio ambiente": ["sustentabilidade", "clima", "recursos", "limpas", "reciclagem", "biodiversidade", "poluição", "políticas", "educação", "planeta"],
    "Ciencia": ["pesquisa", "descobertas", "tecnologia", "avanços", "laboratórios", "experimentos", "dados", "universidades", "física", "química"],
    "Espiritualidad": ["meditação", "yoga", "consciência", "energia", "mente", "alma", "religião", "filosofia", "bem-estar", "equilíbrio"],
    "Negocios": ["empreendedorismo", "startups", "investimento", "mercado", "estratégia", "liderança", "vendas", "marketing", "finanças", "crescimento"],
    "Inversiones": ["ações", "mercado", "rentabilidade", "risco", "portfólio", "diversificação", "mercados", "análise", "estratégia", "capital"],
    "Inmobiliario": ["imobiliário", "compra", "venda", "aluguel", "agentes", "valor", "urbanismo", "desenvolvimentos", "hipotecas", "investimento"],
    "Startups": ["inovação", "empreendedores", "financiamento", "investidores", "aceleradoras", "tecnologia", "crescimento", "modelo", "escalabilidade", "sucesso"],
    "Fotografía": ["câmeras", "lentes", "retratos", "paisagens", "profissional", "edição", "exposições", "artistas", "técnicas", "iluminação"]
  }
};
const getNewsSet = async () => {
  try {
    const langCode = languageMap[i18n.language] || "spa";
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    const selectedDateNormalized = new Date(currentDate);
    selectedDateNormalized.setHours(0, 0, 0, 0);
    if (selectedDateNormalized > today) {
      setIsFutureDate(true);
      return; 
    }
    setIsFutureDate(false);
    const formattedDateBD = formatDateToDDMMYYYY(currentDate);
    const currentHour = new Date().getUTCHours();

    _setCategories(prev =>
      prev.map(cat =>
        cat.type != 'stock' && cat.type != 'opportunity'
          ? {
              ...cat,
              data: [],
              stats: [{
                value: '0',
                label: 'resultados'
              }]
            }
          : cat
      )
    );

    const startTime = performance.now();

    let hourExists = false;
    try {
      if (!formattedDateBD || !selectedCategory?.name || !langCode) {
        console.warn("⚠️ Datos incompletos para verificar hora.");
        hourExists = false;
      } else {
        const checkRes = await dispatch(
          checkNewsHour({
            date: formattedDateBD,
            hour: currentHour,
            category: selectedCategory.name,
            langCode
          })
        );
        hourExists = checkRes.payload;
      }
    } catch (error) {
      console.warn("⚠️ No se pudo verificar hora de noticias. Asumiendo que no existe.");
      hourExists = false;
    }

    let res = await dispatch(getNews({ 
      category: selectedCategory.name, 
      formatDateToNews: formattedDateBD, 
      langCode: langCode 
    }));

    let processedNews = [];
    let searchStats = {
      totalResults: 0,
      searchTime: "0.00",
      followedNews: "0"
    };

    if (!res.payload?.allNews?.length || !hourExists) {
      try {
        const API_KEY = "728d826a-45f9-4cec-9d11-c7c12bdb231c";
        const now = new Date();
        const startDate = new Date(now);
        startDate.setDate(now.getDate() - 1);
        const endDate = now;

        const formattedStartDate = startDate.toISOString().split('.')[0] + 'Z';
        const formattedEndDate = endDate.toISOString().split('.')[0] + 'Z';

        let url = `https://newsapi.ai/api/v1/article/getArticles?lang=${langCode}&sortBy=date&resultType=articles&articlesCount=70&include=keywords&apiKey=${API_KEY}&dateTimeStart=${formattedStartDate}&dateTimeEnd=${formattedEndDate}`;
        
        const response = await fetch(url);
        if (!response.ok) {
          throw new Error(`HTTP error! status: ${response.status}`);
        }
        
        const data = await response.json();
        const articles = data?.articles?.results || [];

        if (articles.length === 0) {
          console.warn("🟡 La API no devolvió artículos. Mostrando noticias de respaldo.");
          _setCategories(prev =>
            prev.map(cat =>
              cat.type != 'stock' 
                ? { 
                    ...cat, 
                    data: false,
                    stats: [{
                      value: '0',
                      label: 'resultados'
                    }]
                  }
                : cat 
            ) 
          );
          return;
        }

        const keywords = categoryKeywordsByLang[langCode]?.[selectedCategory.name] || [];

      const containsWholeWordTokenized = (text, phrase) => {
        if (!text || !phrase) return false;
        const textLower = text.toLowerCase();
        const phraseLower = phrase.toLowerCase();
        const words = textLower
          .split(/[\s.,;:!?()"\[\]{}—–\-_]+/)
          .map(word => word.trim())
          .filter(word => word.length > 0);
        return words.includes(phraseLower);
      };

      let filteredArticles = []; 

      if (keywords.length > 0) {
        filteredArticles = articles.filter(article => {
          const title = (article.title || "").slice(0, 100).toLowerCase();
          const description = (
            (article.body || article.summary || "").slice(0, 300)
          ).toLowerCase();

          const matchingKeywords = keywords.filter(keyword => {
            const match = 
              containsWholeWordTokenized(title, keyword) || 
              containsWholeWordTokenized(description, keyword);
            
            // console.log para depurar
            // if (match) {
            //   console.log(`✅ Coincidencia encontrada: "${keyword}"`);
            //   console.log(`   En título: "${title}"`);
            //   console.log(`   En descripción (truncada): "${description}"`);
            // }
            
            return match;
          });

          return matchingKeywords.length >= 1;
        });
      } else {
        console.warn(`⚠️ No hay palabras clave para: ${selectedCategory?.name} (${langCode})`);
        filteredArticles = [];
      }
        if (filteredArticles.length === 0) {
          console.warn("❗ Ninguna noticia coincidió con las keywords. ¿FallbackNews activado?");
        }

        processedNews = await Promise.all(
          filteredArticles.map(async (article) => {
            let base64Image = "";
            if (article.image) {
              try {
                const imageBlob = await urlToBlob(article.image);
                base64Image = await resizeImage(imageBlob, 500, 500, 0.7);
              } catch (error) {
                console.error(`❌ Error al procesar la imagen: ${article.image}`, error);
                base64Image = "";
              }
            }
            return {
              _id: article.uri,
              title: article.title?.slice(0, 100) || "Sin título",
              description: article.body?.slice(0, 300) || article.summary?.slice(0, 300) || "",
              source: article.source?.title || "newsapi.ai",
              publishedAt: article.dateTimePub || article.dateTime || new Date().toISOString(),
              url: article.url,
              image: base64Image,
              language: langCode,
              category: selectedCategory.name,
              type: "new",
            };
          })
        );

        // ✅ Solo guardar en BD si hay noticias filtradas
        console.log(processedNews,'processedNews');
        if (processedNews.length > 0) {
          await dispatch(syncNews({ data: processedNews, date: formattedDateBD }));
          
          try {
            console.log(currentHour,'currentHour')
            await dispatch(
              recordNewsHour({
                date: formattedDateBD,
                hour: currentHour,
                category: selectedCategory.name,
                langCode
              })
            );
          } catch (error) {
            console.error("❌ Error al registrar hora de noticias:", error);
          }

          // ✅ Volver a consultar BD
          res = await dispatch(getNews({ 
            category: selectedCategory.name, 
            formatDateToNews: formattedDateBD, 
            langCode: langCode 
          }));
        } else {
          console.warn("🟡 Ningún artículo coincidió con las palabras clave. Mostrando noticias de respaldo.");
          processedNews = false;
        }

        const endTime = performance.now();
        const searchTimeSeconds = ((endTime - startTime) / 1000).toFixed(2);
        searchStats = {
          totalResults: processedNews.length,
          searchTime: searchTimeSeconds,
        };

      } catch (apiError) {
        console.error("❌ Error al obtener noticias de la API:", apiError);
        throw apiError;
      }
    }

    // ✅ Si llegamos aquí, SIEMPRE tenemos noticias de la BD (ya sea porque ya existían o porque las acabamos de guardar)
    if (res.payload?.allNews?.length > 0) {
      processedNews = await Promise.all(
        res.payload.allNews.map(async (newsItem) => {
          if (newsItem.image && !newsItem.image.startsWith('data:image')) {
            try {
              const imageBlob = await urlToBlob(newsItem.image);
              const base64Image = await resizeImage(imageBlob, 500, 500, 0.7);
              return { ...newsItem, image: base64Image };
            } catch (error) {
              console.error(`❌ Error al procesar imagen de BD: ${newsItem.image}`, error);
              return { ...newsItem, image: "" };
            }
          }
          return newsItem; 
        })
      );
      if (searchStats.searchTime === "0.00") {
        const endTime = performance.now();
        const searchTimeSeconds = ((endTime - startTime) / 1000).toFixed(2);
        searchStats = {
          totalResults: res.payload.allNews.length,
          searchTime: searchTimeSeconds, 
        };
      }
    } else {
      console.warn("🟡 No se encontraron noticias en la BD después de intentar guardar. Mostrando noticias de respaldo.");
      processedNews = false;
      searchStats = {
        totalResults: 0,
        searchTime: "0.00",
      };
    }

    dispatch(setNewsGlobal(processedNews));
    _setCategories(prev =>
      prev.map(cat =>
        cat.type != 'stock' 
          ? { 
              ...cat, 
              data: processedNews,
              stats: [{
                value: cat.type == "opportunity" ? NewsFilterLength : processedNews.length,
                label: 'resultados'
              }],
              searchTime: searchStats.searchTime
            }
          : cat
      )
    );

  } catch (error) {
    console.error("❌ Error getting news:", error);
    _setCategories(prev =>
      prev.map(cat =>
        cat.type != 'stock'
          ? { 
              ...cat, 
              data: false,
              stats: [ {
                value: '0',
                label: 'resultados'
              }],
              searchTime: "0.00"
            }
          : cat
      )
    );
  } 
};

  const syncStock = async () => {
    const startTime = performance.now();

    const res = await dispatch(getStock())
    const data = res.payload.data

    const endTime = performance.now();
    const searchTimeSeconds = ((endTime - startTime) / 1000).toFixed(2);
    _setCategories(prev =>
      prev.map(cat =>
        cat.type === 'stock'
          ? {
            ...cat,
            data: data,
            stats: [{
              value: data.length,
              label: 'Noticias seguidas'
            }],
            searchTime: searchTimeSeconds
          }
          : cat
      )
    );
  }

  useEffect( () => {
    if (selectedCategory?.name) {
      getNewsSet();
      syncStock()
    }
  }, [selectedCategory, currentDate]);

  useEffect(() => {
    if (selectedCategory?.name) {
      getNewsSet();
      syncStock()
    }
  }, []);

  const [activeCategory, setActiveCategory] = useState('new');
  const initialCategoriesRef = useRef([]);

  useEffect(() => {
    if (initialCategoriesRef.current.length === 0 && _categories.length > 0) {
      initialCategoriesRef.current = _categories;
    }
  }, [_categories]);

  useEffect(() => {
    if (activeCategory === 'all') {
      if (initialCategoriesRef.current.length > 0) {
        _setCategories(initialCategoriesRef.current);
      }
      return;
    }
    _setCategories(prev => {
      const selectedIndex = prev.findIndex(c => c.type === activeCategory);
      if (selectedIndex === -1) return prev;
      const selected = prev[selectedIndex];
      const rest = prev.filter((_, i) => i !== selectedIndex);
      return [selected, ...rest];
    });
  }, [activeCategory]);

  const [activeList, setActiveList] = useState(() => {
    return user?.showNewsGrid || "list";
  });

   useEffect(()=>{
     dispatch(
       updateAccount({
         data: {
           accountId: user.id,
           showNewsGrid: activeList ,
          }
        })
      );
    }, [activeList])

    const [lista, setLista]=useState()
    const loadHistory = async () => {
      const lista = await dispatch(getHistorySearchNews());
      setLista(lista.payload?.doc)
  };

    useEffect(() => {
        loadHistory();
    }, [])

  const [searchValueTextArea, setSearchValueTextArea] = useState('');
  const recorderRef = useRef();
  const [hasStoppedRecording, setHasStoppedRecording] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isRecording, setIsRecording] = useState(false);

  useEffect(() => {
    const interval = setInterval(() => {
      if (!recorderRef.current) return;
      setHasStoppedRecording(!recorderRef.current.isRecording());
      setIsPlaying(recorderRef.current.isPlaying());
      setIsRecording(recorderRef.current.isRecording());
    }, 200);
    return () => clearInterval(interval);
  }, []);
  const [btnActive, setBtnActive] = useState()
  const [hiddenNewsIds, setHiddenNewsIds] = useState(new Set());
  const [selectAgentModalData, setSelectAgentModalData] = useState(null);
  const handleSelectAgent = (data) => {
    setSelectAgentModalData(data);
  };

  const handleOpenInChat = async (news) => {
    const finalTranscript = news.title;
    if (!selectedAgent) {
      const responseDefaultAgent = await dispatch(getDefaultAutomateAgent({ type: "isAutomateDefaultNews" }));
      if (responseDefaultAgent?.payload?.count == 0) {
        const updatedUserData = {
          name: 'agentDefault',
          description: '',
          category: '',
          createdBy: user._id,
          tone: 50,
          answer: 50,
          type: "public",
          isGlobal: false,
          isGlobalCopy: true,
          isAutomateDefaultNews: true,
          recommended: true,
          systemAgent: true,
          Capabilities: [
            {
              webSearch: false,
              dallEImageGeneration: false,
              facturaGPTCodeInterpretor: false
            }
          ],
        }
        const responseCreateAgent = await dispatch(
          createAgent({ userData: updatedUserData })
        );
        if (responseCreateAgent?.payload?.agent._id) {
          navigate(`/admin/chat/${responseCreateAgent?.payload?.agent._id}/${uuidv4()}`, {
            state: {
              rowId: finalTranscript,
              useDefaultAgent: responseCreateAgent?.payload?.agent
            },
          });
        }
      } else {
        navigate(`/admin/chat/${responseDefaultAgent?.payload?.agents[0]._id}/${uuidv4()}`, {
          state: {
            rowId: finalTranscript,
            useDefaultAgent: responseDefaultAgent?.payload?.agents[0]
          },
        });
      }
    } else {
      dispatch(
        setSelectedAgent({
          _id: selectedAgent._id,
          ImageEmpty: selectedAgent.image,
          name: selectedAgent.name,
          pinned: selectedAgent.pinned,
          instructions: selectedAgent.instructions,
        })
      );
      navigate(`/admin/chat/${selectedAgent._id}/${uuidv4()}`, {
        state: {
          typeAutomate: true,
          rowId: finalTranscript,
        },
      });
      dispatch(setGlobalSearch(""));
    }
  };
  const [PopupNew, setPopupNew] = useState(false);

  const setPopupModalShow = () => {
    setPopupNew(true);
  };
  const setPopupModalClose = () => {
    setPopupNew(false);
  };
  const [ShowModalNew, SetShowModalNew] = useState(); 

  // const categoryButtonRef = useRef(null);

  const [pagination, setPagination] = useState({
    new: { page: 0, limit: 20 },
    web: { page: 0, limit: 20 },
    image: { page: 0, limit: 20 },
    video: { page: 0, limit: 20 },
    stock: { page: 0, limit: 20 },
    opportunity: { page: 0, limit: 20 },
  });

const { filteredNews, filteredCount } = React.useMemo(() => {
  const opportunityItem = _categories.find(cat => cat.type === 'opportunity');
  if (!Array.isArray(lista) || !Array.isArray(opportunityItem?.data)) {
    return { filteredNews: [], filteredCount: 0 };
  }
  const palabrasClave = lista
    .map(item => item.message)
    .filter(msg => typeof msg === 'string' && msg.trim() !== '')
    .flatMap(msg => msg.split(/\s+/));
  const noticiasFiltradas = opportunityItem.data.filter(newsItem => {
    if (palabrasClave.length === 0) {
      return true;
    }
    const textoCompleto = (
      (newsItem.title || "") + " " + (newsItem.description || "")
    ).toLowerCase();
    return palabrasClave.some(palabra => 
      textoCompleto.includes(palabra.toLowerCase().trim())
    );
  });
  return {
    filteredNews: noticiasFiltradas,
    filteredCount: noticiasFiltradas.length
  };
}, [lista, _categories]);

React.useEffect(() => {
  setNewsFilterLength(filteredCount);
}, [filteredCount]);
  const [ selectedIndex, setSelectedIndex] = useState();
  return (
    <div className={styles.popUpNewsContainer}>
      <div className={styles.popUpNewsContainerHeader}>
        <div className={styles.popUpNewsContainerHeaderTop}>
          <div className={styles.popUpNewsContainerHeaderTopFilters} style={{ position: 'relative' }}>
            <IconFilter />
          <span
            ref={categoryButtonRef}
            onClick={() => setShowCategoryDropdown(prev => !prev)}
            style={{ cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '4px' }}
          >
            Cambiar categoría:
            <IconArrow style={{ 
              transform: showCategoryDropdown ? 'rotate(-90deg)' : 'rotate(0deg)', 
              transition: 'transform 0.2s',
              marginLeft: '4px'
            }} />
          </span>
           {showCategoryDropdown && (
            <div 
              ref={dropdownRef}
              className={`${styles.categoryDropdown} ${styles.dropdownContainer}`}   
              onClick={(e) => e.stopPropagation()}
            >
              {categories.map((category, index) => (
                <div
                  key={index}
                  onClick={() => {
                    handleCategoryChange(category);
                    setShowCategoryDropdown(false);
                  }}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '8px',
                    padding: '8px 12px',
                    borderRadius: '6px',
                    cursor: 'pointer',
                    background: selectedCategory.name === category.name ? '#f0f0f0' : 'transparent',
                    color: selectedCategory.name === category.name ? 'black' : "white",
                    transition: 'background 0.2s',
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.background = '#f8f9fa'
                    e.currentTarget.style.color = 'black'
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.background = selectedCategory.name === category.name ? 'black' : 'transparent'
                    e.currentTarget.style.color = 'white'
                  }}
                >
                  <div
                    style={{
                      width: '24px',
                      height: '24px',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      background: `linear-gradient(135deg, ${category.color}, ${category.color}dd)`,
                      borderRadius: '50%',
                      color: '#fff',
                      fontSize: '12px',
                    }}
                  >
                    {category.icon || <IconCategoryNews style={{ width: '16px', height: '16px' }} />}
                  </div>
                  <span style={{ fontSize: '14px', fontWeight: selectedCategory.name === category.name ? '600' : 'normal' }}>
                    {category.name}
                  </span>
                </div>
              ))}
            </div>
          )}
          </div>
          <div className={styles.popUpNewsContainerHeaderTopButtons}>
            <button>
              Seguir oportunidad
            </button>
            <button
              onClick={() => {
                localStorage.removeItem('categoryHistory');
                setCategoryHistory([]);
                setShowGradientNews(false)
              }}
            >
              Cobertura completa
              <IconMagic />
            </button>
          </div>
        </div>
        <div className={styles.popUpNewsContainerHeaderBottom}>
          <div className={styles.popUpNewsContainerHeaderBottomLeft}>
            <div className={styles.popUpNewsContainerHeaderBottomTitle}>
              {selectedCategory.icon || <IconCategoryNews />}
              <b>
                {selectedCategory.name}
              </b>
            </div>
            <div className={styles.popUpNewsContainerHeaderBottomDescription}>
              <div style={{ display: "flex", gap: "4px" }} >
                <span onClick={() => prevDay()} style={{ cursor: "pointer" }}>
                  <IconArrow />
                </span>
                <span>{formatDate(currentDate)}</span>
                <span onClick={() => nextDay()} style={{ cursor: "pointer" }}>
                  <IconArrow style={{
                    transform: 'rotate(180deg)',
                  }} />
                </span>
              </div>
              <span>
                Encuentra las mejores {selectedCategory.name}
              </span>
            </div>
          </div>
          <div className={styles.popUpNewsContainerHeaderBottomRight}>
            <div>
              <button
                onClick={() => (
                  setActiveList("grid")
                )}
              >
                <IconGrid />
              </button>
              <button onClick={() => (
                setActiveList("list")
              )}>
                <IconLine />
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* ✅ Componente memoizado y con props estables */}
      <CategoryContainer
        selectedCategory={selectedCategory}
        handleCategoryChange={handleCategoryChange}
        categories={categories}
      />

      {isFutureDate ? (
        <div className={styles.futureDateMessage}>
          <h3>📅 Fecha seleccionada no válida</h3>
          <p>Las noticias de fechas futuras aún no están disponibles.</p>
        </div>
      ) : (
        <div className={`${styles.items} ${activeList == "list" ? styles.itemsList : styles.itemsGrid}`}>
          <div className={styles.itemsHistory}>
            <span>
              Historial de búsqueda:
            </span>
            <ul>
              {categoryHistory.length === 0 ? (
                <li>{selectedCategory.name}</li>
              ) : (
                categoryHistory.map((name, index) => (
                  <li key={`${name}-${index}`}>
                    {name}
                  </li>
                ))
              )}
            </ul>
          </div>
          <div className={styles.itemsSearch}>
          <textarea
            value={searchValueTextArea}
            onChange={(e) => {
              setSearchValueTextArea(e.target.value);
              handleAutocomplete(e.target.value);
            }}
            placeholder="Start writing what you are looking for..."
            onKeyDown={async (e) => {
              if (suggestedAutocomplete.payload?.data?.length > 0) {
                if (e.key === 'ArrowDown') {
                  e.preventDefault();
                  setSelectedIndex((prev) => Math.min(prev + 1, suggestedAutocomplete.payload?.data?.length - 1));
                }
                if (e.key === 'ArrowUp') {
                  e.preventDefault();
                  setSelectedIndex((prev) => Math.max(prev - 1, 0));
                }
                if (e.key === 'Enter') {
                  e.preventDefault();
                  const selectedSuggestion = suggestedAutocomplete.payload?.data[selectedIndex];
                  setSearchValueTextArea(selectedSuggestion);
                  setSuggestedAutocomplete([]);
                  setSelectedIndex(-1);
                  return;
                }
              }


              if (e.key === 'Enter' && !e.shiftKey) {
                e.preventDefault();
                await dispatch(
                  uploadHistorySearchNews({
                    message: searchValueTextArea,
                  })
                );
                loadHistory();
                setSearchValueTextArea('');
                setSuggestedAutocomplete([]);
              }
            }}
            style={{ width: '100%' }}
          />
          {suggestedAutocomplete.payload?.data?.length > 0 && (
          <div
            className={styles.suggestionsDropdown}
            style={{
              position: 'absolute',
              top: '75%',
              left: 0,
              right: 0,
              backgroundColor: 'white',
              border: '1px solid #ddd',
              borderRadius: '4px',
              boxShadow: '0 2px 8px rgba(0,0,0,0.15)',
              zIndex: 1000,
              maxHeight: '200px',
              overflowY: 'auto',
              padding: '4px 0',
            }}
          >
            {suggestedAutocomplete.payload?.data?.map((suggestion, index) => (
              <div
                key={index}
                onClick={() => {
                  setSearchValueTextArea(suggestion);
                  setSuggestedAutocomplete([]);
                  setSelectedIndex(-1);
                }}
                onMouseEnter={() => setSelectedIndex(index)}
                style={{
                  padding: '8px 12px',
                  cursor: 'pointer',
                  backgroundColor: index === selectedIndex ? '#f0f0f0' : 'transparent',
                  fontSize: '14px',
                  borderBottom: index < suggestedAutocomplete.payload?.data?.length - 1 ? '1px solid #eee' : 'none',
                }}
              >
                {suggestion}
              </div>
            ))}
          </div>
        )}
              {showVoiceRecorder && (
                <VoiceRecorderWave
                  onSend={handleSendVoice}
                  onCancel={() => setShowVoiceRecorder(false)}
                  ref={recorderRef}
                />
              )}
            <div className={styles.itemsSearchButtons}>
              <HelpPopup helpId="2-4">
                <button
                  className={btnActive == "voiceWave" ? styles.selectedButton : ""}
                  onClick={() => {
                    setBtnActive("voiceWave")
                    setShowVoiceRecorder((v) => !v)
                  }}
                  data-tooltip={t('voiceWave')}
                >
                  <IconWaves />
                </button>
              </HelpPopup>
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
              <button>
                <IconArrowUp
                  className={btnActive == "arrowup" ? styles.selectedButton : ""}
                  onClick={() => setBtnActive("arrowup")} />
              </button>
            </div>
          </div>
          <ul>
            {Array.isArray(lista) &&
              lista.length > 0 &&
              lista.map((li, index) => (
                <li
                  key={index}
                  style={{ cursor: 'pointer' }}
                  role="button"
                  tabIndex={0}
                  onClick={(e) => {
                    e.preventDefault();
                    setSearchValueTextArea(li.message);
                  }}
                >
                  {li.message}
                </li>
              ))}
          </ul>
          <div className={styles.itemsCategories}>
            <ul>
              <li
                className={activeCategory === 'all' ? styles.active : ''}
                onClick={() => setActiveCategory('all')}
              >
                Todo
                <label>
                  0
                </label>
              </li>
              {_categories.map((cat) => (
                <li
                  key={cat.type}
                  className={activeCategory === cat.type ? styles.active : ''}
                  onClick={() => setActiveCategory(cat.type)}
                >
                  {cat.name}
                </li>
              ))}
            </ul>
          </div>
          <div className={styles.itemsContainer}>
            {_categories.map((item, index) => (
              <div key={index} className={styles.categoryContainer}>
                <div className={styles.info}>
                  <div>
                    {item.icon}
                  </div>
                  <b>
                    {item.name}
                  </b>
                </div>
                <div className={styles.stats}>
                  {item.stats.map((stat, index) => (
                    <div key={index}>
                      <span>
                        Aproximadamente{' '}
                        {stat.value}
                      </span>
                      ·
                      <span>
                        {stat.label}
                      </span>
                       <span className={styles.results}>
                        ({item.searchTime}s)
                      </span>
                    </div>
                  ))}
                </div>
                <div className={styles.labels}>
                  <ul>
                    {item.categories.map((category, index) => (
                      <li key={index}>
                        {category.name}
                        <button>
                          <IconDelete />
                        </button>
                      </li>
                    ))}
                  </ul>
                </div>
                <div className={item.type == "opportunity" || item.data.length === 0 || !Array.isArray(item.data) ? styles.sectionOportunitty :styles.section}>
                 {!Array.isArray(item.data) ? (
                      <div className={styles.noNewsMessage}>
                        No hay noticias para esta categoría
                      </div>
                    ) : item.data.length === 0 ? (
                      <div className={styles.loadingMessage}>
                        Cargando noticias
                        <span className={styles.dot}>.</span>
                        <span className={styles.dot}>.</span>
                        <span className={styles.dot}>.</span>
                      </div>
                    ) : (
                      <>
                        {item.type === 'opportunity' ? (
                          <div>
                            <OpportunityComponent
                              key="opportunity-full"
                              newsList={filteredNews} 
                              onHide={(id) => setHiddenNewsIds(prev => new Set([...prev, id]))}
                              hiddenNewsIds={hiddenNewsIds}
                              selectedAgent={selectedAgent}
                              onSelectAgent={handleSelectAgent}
                              handleOpenInChat={handleOpenInChat}
                              setPopupModalShow={setPopupModalShow}
                              SetShowModalNew={SetShowModalNew}
                              iconModal={item.icon}
                              FilterSearch={lista}
                            />
                          </div>
                        ) : (
                          item.data
                            .slice(
                              pagination[item.type].page * pagination[item.type].limit,
                              (pagination[item.type].page + 1) * pagination[item.type].limit
                            )
                            .map((itemData, index) => {
                              let ComponentToRender = null;
                              if (item.type === 'web') {
                                ComponentToRender = WebComponent;
                              } else if (item.type === 'new') {
                                ComponentToRender = NewComponent;
                              } else if (item.type === 'image') {
                                ComponentToRender = ImageComponent;
                              } else if (item.type === 'video') {
                                ComponentToRender = VideoComponent;
                              } else if (item.type === 'stock') {
                                ComponentToRender = StockComponent;
                              }
                              const formatDate = formatTimeAgo(itemData.publishedAt);
                              return ComponentToRender ? (
                                <ComponentToRender
                                  key={index}
                                  news={itemData}
                                  data={itemData}
                                  onHide={() =>
                                    setHiddenNewsIds(prev => new Set([...prev, itemData._id || itemData.title]))
                                  }
                                  hiddenNewsIds={hiddenNewsIds}
                                  selectedAgent={selectedAgent}
                                  onSelectAgent={handleSelectAgent}
                                  handleOpenInChat={handleOpenInChat}
                                  setPopupModalShow={setPopupModalShow}
                                  SetShowModalNew={SetShowModalNew}
                                  iconModal={item.icon}
                                  formatDate={formatDate}
                                  handleDownloadImage={handleDownloadImage}
                                />
                              ) : null;
                            })
                        )}
                      </>
                    )}
                </div>
                 {item.type != 'opportunity' &&(
                    <div style={{ width: "100%", display:"flex", justifyContent:"end" }}>
                        <SimplePagination
                          totalData={item.data.length}
                          limit={pagination[item.type].limit}
                          page={pagination[item.type].page}
                          setPage={(newPage) => {
                            setPagination(prev => ({
                              ...prev,
                              [item.type]: {
                                ...prev[item.type],
                                page: newPage,
                              },
                            }));
                          }}
                          setLimit={(newLimit) => {
                            setPagination(prev => ({
                              ...prev,
                              [item.type]: {
                                ...prev[item.type],
                                limit: newLimit,
                                page: 0,
                              },
                            }));
                          }}
                        />
                    </div>
                  )}
              </div>
            ))}
          </div>
        </div>
      )}
      {selectAgentModalData && (
        <SelectAgentModal
          close={() => setSelectAgentModalData(null)}
          finalTranscript={selectAgentModalData.transcript}
          globalSearch={selectAgentModalData.transcript}
          globalSearchValidate={false}
          setState={false}
        />
      )}
      {PopupNew && (
        <div style={{ zIndex: "2" }}>
          <ModalBlackBgTemplate
            close={setPopupModalClose}
            customStyle={{
              maxHeight: "fit-content",
              minHeight: "fit-content",
              width: "600px",
            }}
          >
            {ShowModalNew && (
              <div className={styles.containerModalNews}>
                <h2 style={{ display: "flex", gap: "5px", alignItems: "center" }}>
                  {ShowModalNew.icon}
                  {ShowModalNew.category}
                </h2>
                <h3>{ShowModalNew.newsList.title}</h3>
                <label>{ShowModalNew.newsList.description}</label>
                <p><a className={styles.containerLinkNew} href={ShowModalNew.newsList.url} target="_blank" >{ShowModalNew.newsList.source}</a></p>
                <img src={ShowModalNew.newsList.image} />
              </div>
            )}
          </ModalBlackBgTemplate>
        </div>
      )}
    </div>
  )
};

const formatTimeAgo = (dateString) => {
  if (!dateString) return "Hace un momento";
  const date = new Date(dateString);
  const now = new Date();
  const diffMs = now - date;
  const diffMins = Math.floor(diffMs / 60000);
  const diffHours = Math.floor(diffMins / 60);
  const diffDays = Math.floor(diffHours / 24);
  if (diffDays > 0) return `Hace ${diffDays} día${diffDays > 1 ? 's' : ''}`;
  if (diffHours > 0) return `Hace ${diffHours} hora${diffHours > 1 ? 's' : ''}`;
  if (diffMins > 0) return `Hace ${diffMins} minuto${diffMins > 1 ? 's' : ''}`;
  return "Hace un momento";
};

const handleDownloadImage = (data) => {
  if (!data.image) return;
  const link = document.createElement('a');
  link.href = data.image;
  let fileName = 'imagen-noticia.jpg';
  if (data.title && typeof data.title === 'string') {
    let cleanTitle = data.title.trim().substring(0, 30);
    cleanTitle = cleanTitle.replace(/[^\w\s.-]/g, '')
      .replace(/\s+/g, '_');
    cleanTitle = cleanTitle.replace(/^_+|_+$/g, '');
    if (cleanTitle.length === 0) {
      cleanTitle = 'imagen';
    }
    fileName = `${cleanTitle}.jpg`;
  }
  link.download = fileName;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
};

export default PopUpNews;

// --- VoiceRecorderWave sin el useEffect problemático ---
const VoiceRecorderWave = forwardRef(({ onSend, onCancel }, ref) => {
  const [recording, setRecording] = useState(false);
  const [audioUrl, setAudioUrl] = useState(null);
  const [audioBlob, setAudioBlob] = useState(null);
  const [samples, setSamples] = useState([]);
  const [mediaRecorder, setMediaRecorder] = useState(null);
  const [audioChunks, setAudioChunks] = useState([]);
  const [playing, setPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const audioRef = useRef(null);
  const analyserRef = useRef(null);
  const dataArrayRef = useRef([]);
  const animationRef = useRef(null);
  const [visualSamples, setVisualSamples] = useState([]);
  const [recordingTime, setRecordingTime] = useState(0);
  const [hoverBar, setHoverBar] = useState(null);
  const recordingRef = useRef(recording);
  const playingRef = useRef(playing);
  const audioUrlRef = useRef(audioUrl);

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
        setDuration(blob.duration);
      };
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
      const capture = () => {
        analyser.getByteTimeDomainData(dataArrayRef.current);
        const max = Math.max(...dataArrayRef.current.map(v => Math.abs(v - 128)));
        const scaled = Math.min(1, max / 64);
        tempMax = Math.max(tempMax, scaled);
        const now = Date.now();
        if (now - lastSampleTime >= 250) {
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

  const stopRecording = () => {
    if (mediaRecorder && mediaRecorder.state === "recording") {
      mediaRecorder.stop();
    }
  };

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
      if (!isFinite(audio.duration) || audio.duration === 0) {
        const fixDuration = () => {
          if (isFinite(audio.duration) && audio.duration > 0) {
            setDuration(audio.duration);
            audio.removeEventListener('timeupdate', fixDuration);
            audio.currentTime = 0;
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

  const bars = audioUrl ? samples : visualSamples;
  let currentBar = 0;
  if (audioUrl && duration > 0 && bars.length > 0) {
    currentBar = Math.floor((currentTime / duration) * bars.length);
    if (currentBar < 0) currentBar = 0;
    if (currentBar > bars.length - 1) currentBar = bars.length - 1;
  }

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

  const handleBarClick = (i) => {
    if (!audioRef.current || !duration || !audioUrl) return;
    const newTime = (i / bars.length) * duration;
    audioRef.current.currentTime = newTime;
    setCurrentTime(newTime);
    if (!playing) {
      setTimeout(() => setCurrentTime(audioRef.current.currentTime), 10);
    } else {
      setPlaying(true);
      audioRef.current.play();
    }
  };

  const formatTime = (s) => {
    if (!isFinite(s) || isNaN(s) || s < 0) return "00:00";
    const m = Math.floor(s / 60);
    const sec = Math.floor(s % 60);
    return `${m.toString().padStart(2, '0')}:${sec.toString().padStart(2, '0')}`;
  };

  // --- EL useEffect PROBLEMÁTICO HA SIDO ELIMINADO ---
  // useEffect(() => {
  //   startRecording()
  // }, [])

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

  useImperativeHandle(ref, () => ({
    startRecording,
    stopRecording,
    handlePlay,
    handlePause,
    handleCancel,
    sendRecording: async () => {
      if (audioBlobRef.current) {
        onSend && onSend({ audioBlob: audioBlobRef.current, samples: samplesRef.current });
        return;
      }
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
        <audio ref={audioRef} src={audioUrl || undefined} style={{ display: "none" }} />
      </div>
      <div className={styles.chatRecorderBars}>
        {bars.map((amp, i) => {
          let color = "#bbb";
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
      <div className={styles.chatRecorderBarsBar}>
        {recording && !audioUrl && (
          <span>{formatTime(recordingTime)}</span>
        )}
        {audioUrl && (
          <span style={{ marginLeft: 8 }}>
            {formatTime(currentTime)} / {formatTime(isFinite(duration) && !isNaN(duration) && duration > 0 ? duration : (audioRef.current && !isNaN(audioRef.current.duration) && isFinite(audioRef.current.duration) && audioRef.current.duration > 0 ? audioRef.current.duration : 0))}
          </span>
        )}
      </div>
    </div>
  );
});