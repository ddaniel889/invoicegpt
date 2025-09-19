import { useDispatch, useSelector } from "react-redux";
import React, { useEffect, useState, useRef, forwardRef, useImperativeHandle } from "react"; // Removido 'use'
import { useTranslation } from "react-i18next";
import { v4 as uuidv4 } from 'uuid';
// import e from "cors"; // Importe innecesario, removido
import styles from "./NewsViewer.module.css";
import { ReactComponent as BlackMicrophone } from "../../assets/paperMicrophone.svg";
import { ReactComponent as IconArrow } from "./assets/icon-arrow.svg";
import { ReactComponent as IconArrowUp } from "./assets/icon-arrow-up.svg";
import { ReactComponent as IconCategoryEmployee } from "./assets/icon-category-employee.svg";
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
import { getNews, getStock, syncNews } from "../../../../actions/news";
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
  }, [categories]); // Solo se ejecuta si 'categories' cambia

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

  // ✅ USAMOS useMemo PARA QUE 'categories' SEA ESTABLE
  const categories = React.useMemo(() => [

    { name: "Noticias", icon: <IconCategoryNews />, color: "#FF6B6B" },
    { name: "Vehículos", icon: <IconCategoryVehicle />, color: "#4ECDC4" },
    { name: "Tecnología", icon: <IconCategoryTech />, color: "#45B7D1" },
    { name: "Empleo", icon: <IconCategoryEmployee />, color: "#96CEB4" },
    { name: "Finanzas", icon: <IconCategoryFintech />, color: "#FFEEAD" },
    { name: "Salud", icon: <IconCategoryHealth />, color: "#D4A5A5" },
    { name: "Deporte", icon: <IconCategorySport />, color: "#9DE0AD" },
    { name: "Viajes", icon: <IconCategoryTravel />, color: "#FF9999" },
    { name: "Vivienda", icon: null, color: "#45B7D1" },
    { name: "Compras", icon: null, color: "#96CEB4" },
    { name: "Educación", icon: null, color: "#FFEEAD" },
    { name: "Comida", icon: null, color: "#FF9966" },
    { name: "Entretenimiento", icon: null, color: "#66CCFF" },
    { name: "Belleza", icon: null, color: "#FF99CC" },
    { name: "Literatura", icon: null, color: "#99FF99" },
    { name: "Eventos", icon: null, color: "#FFCC66" },
    { name: "Mascotas", icon: null, color: "#CC99FF" },
    { name: "Hogar", icon: null, color: "#99CCFF" },
    { name: "Arte", icon: null, color: "#FF9999" },
    { name: "Moda", icon: null, color: "#99FFCC" },
    { name: "Música", icon: null, color: "#FFFF99" },
    { name: "Servicios", icon: null, color: "#FF99FF" },
    { name: "Seguros", icon: null, color: "#99FF66" },
    { name: "Legal", icon: null, color: "#FF6666" },
    { name: "Consultoría", icon: null, color: "#66FF99" },
    { name: "Reparaciones", icon: null, color: "#FFCC99" },
    { name: "Construcción", icon: null, color: "#9999FF" },
    { name: "Agricultura", icon: null, color: "#66FFCC" },
    { name: "Energía", icon: null, color: "#FF6699" },
    { name: "Transporte", icon: null, color: "#99FFFF" },
    { name: "Comunicación", icon: null, color: "#FFCC33" },
    { name: "Seguridad", icon: null, color: "#CC66FF" },
    { name: "Medio ambiente", icon: null, color: "#66FF66" },
    { name: "Ciencia", icon: null, color: "#FF3366" },
    { name: "Espiritualidad", icon: null, color: "#33CCFF" },
    { name: "Negocios", icon: null, color: "#FF9933" },
    { name: "Inversiones", icon: null, color: "#66CC99" },
    { name: "Inmobiliario", icon: null, color: "#FF6633" },
    { name: "Startups", icon: null, color: "#33FF99" },
    { name: "Fotografía", icon: null, color: "#CC3366" }

  ], []); // Dependencias vacías

  const [showCategoryDropdown, setShowCategoryDropdown] = useState(false);
  const [dropdownPosition, setDropdownPosition] = useState({ top: 0, left: 0 });

  const categoryButtonRef = useRef(null);


  useEffect(() => {
    if (showCategoryDropdown && categoryButtonRef.current) {
      const rect = categoryButtonRef.current.getBoundingClientRect();
      setDropdownPosition({
        top: rect.bottom + window.scrollY,
        left: rect.left + window.scrollX,
      });
    }
  }, [showCategoryDropdown]);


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

    // createConfetti(category.color);
    // createSoundWaves(category.color);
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

  const carouselRef = useRef(null);
  const animationRefs = useRef([]);

  const handleSearchClick = () => {
    setShowSearchInput(!showSearchInput);
    if (!showSearchInput) {
      setSearchValue("");
    }
  };

  const handleSearchInputChange = (e) => {
    setSearchValue(e.target.value);
  };

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    if (searchValue.trim() && !filters.includes(searchValue.trim())) {
      setFilters([...filters, searchValue.trim()]);
      setSearchValue("");
      setShowSearchInput(false);
    }
  };

  const handleRemoveFilter = (filterToRemove) => {
    if (filterToRemove === "Para ti" || filterToRemove === "Noticias destacadas") {
      return;
    }
    setFilters(filters.filter(filter => filter !== filterToRemove));
  };


  const fallbackNews = [
    {
      href: "/noticias-destacadas",
      title: "Diario de Noticias de Navarra",
      description: "Confirmada la identidad del hombre muerto en San Juan de forma violenta",
      time: "Hace 5 horas",
      image: ImageExample,
    },
    {
      href: "/noticias-destacadas",
      title: "El Comercio",
      description: "Noticias destacadas del día en tu ciudad",
      time: "Hace 3 horas",
      image: ImageExample,
    },
    {
      href: "/noticias-destacadas",
      title: "La República",
      description: "Reportan situación de emergencia en distintas regiones",
      time: "Hace 2 horas",
      image: ImageExample,
    },
    {
      href: "/noticias-destacadas",
      title: "La República",
      description: "Noticias destacadas del día en tu región",
      time: "Hace 4 horas",
      image: ImageExample,
    },
  ];

  const [news, setNews] = useState([]);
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

  const close = () => {
    // setApproveDocument(false); // Esta función usa un estado no definido, la dejo comentada.

  };

  const createConfetti = (color) => {
    const confettiContainer = document.createElement('div');
    confettiContainer.style.cssText = `
      position: fixed;
      top: 0;
      left: 0;
      width: 100%;
      height: 100%;
      pointer-events: none;
      z-index: 9999;
      overflow: hidden;
    `;

    const colors = [color, '#ffffff', '#f8fafc', '#e2e8f0'];
    const shapes = ['circle', 'square'];

    for (let i = 0; i < 20; i++) {
      const confetti = document.createElement('div');
      const randomColor = colors[Math.floor(Math.random() * colors.length)];
      const randomShape = shapes[Math.floor(Math.random() * shapes.length)];
      const size = 3 + Math.random() * 4;

      confetti.style.cssText = `
        position: absolute;
        width: ${size}px;
        height: ${size}px;
        background: ${randomColor};
        left: ${Math.random() * 100}%;
        top: -20px;
        animation: confettiFall ${4 + Math.random() * 2}s linear forwards;
        transform: rotate(${Math.random() * 360}deg);
        ${randomShape === 'circle' ? 'border-radius: 50%;' : ''}
        box-shadow: 0 1px 2px rgba(0,0,0,0.1);
        opacity: 0.8;
      `;

      confettiContainer.appendChild(confetti);
    }

    document.body.appendChild(confettiContainer);

    setTimeout(() => {
      if (document.body.contains(confettiContainer)) {
        document.body.removeChild(confettiContainer);
      }
    }, 6000);
  };

  const createSoundWaves = (color) => {
    const wavesContainer = document.createElement('div');
    wavesContainer.style.cssText = `
      position: fixed;
      top: 50%;
      left: 50%;
      transform: translate(-50%, -50%);
      pointer-events: none;
      z-index: 9998;
    `;

    for (let i = 0; i < 2; i++) {
      const wave = document.createElement('div');
      wave.style.cssText = `
        position: absolute;
        width: 80px;
        height: 80px;
        border: 1px solid ${color}40;
        border-radius: 50%;
        animation: soundWave ${2 + i * 0.5}s ease-out forwards;
        opacity: 0.4;
        background: radial-gradient(circle, ${color}20 0%, transparent 70%);
      `;

      wavesContainer.appendChild(wave);
    }

    document.body.appendChild(wavesContainer);

    setTimeout(() => {
      if (document.body.contains(wavesContainer)) {
        document.body.removeChild(wavesContainer);
      }
    }, 2500);
  };


  // --- Estado y lógica para _categories ---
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
    data: [1, 2],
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
    data: [1, 2, 3, 4],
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
    data: [1, 2, 3, 4],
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
    data: [1, 2, 3, 4],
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

  const convertDDMMYYYYToYYYYMMDD = (ddmmyyyy) => {
    const day = ddmmyyyy.slice(0, 2);
    const month = ddmmyyyy.slice(2, 4);
    const year = ddmmyyyy.slice(4, 8);
    return `${year}-${month}-${day}`;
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


  const [NewsFilterLength, setNewsFilterLength] = useState(0)

  useEffect(() => {
    console.log(NewsFilterLength, 'NewsFilterLength')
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

  const getNewsSet = async () => {
    try {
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
      const formattedDateApi = convertDDMMYYYYToYYYYMMDD(formattedDateBD);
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
      const res = await dispatch(getNews({ category: selectedCategory.name, formatDateToNews: formattedDateBD, langCode: langCode }));
      let processedNews = [];
      let searchStats = {
        totalResults: 0,
        searchTime: "0.00",
        followedNews: "0"
      };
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
        const endTime = performance.now();
        const searchTimeSeconds = ((endTime - startTime) / 1000).toFixed(2);
        searchStats = {
          totalResults: res.payload.allNews.length,
          searchTime: searchTimeSeconds,
        };
      } else {
        const startTime = performance.now();
        const API_KEY = "728d826a-45f9-4cec-9d11-c7c12bdb231c";
        let url = `https://newsapi.ai/api/v1/article/getArticles?lang=${langCode}&sortBy=date&resultType=articles&articlesCount=50&include=keywords&apiKey=${API_KEY}&dateStart=${formattedDateApi}&dateEnd=${formattedDateApi}`;
        const response = await fetch(url);
        if (!response.ok) {
          throw new Error(`HTTP error! status: ${response.status}`);
        }
        const data = await response.json();
        const articles = data?.articles?.results || [];
        const endTime = performance.now();
        const searchTimeSeconds = ((endTime - startTime) / 1000).toFixed(2);
        if (articles.length === 0) {
          console.warn("🟡 La API no devolvió artículos en español. Mostrando noticias de respaldo.");
          setNews(fallbackNews);
          _setCategories(prev =>
            prev.map(cat =>
              cat.type != 'stock'
              && {
                ...cat,
                data: fallbackNews,
                stats: [{
                  value: '0',
                  label: 'resultados'
                }]
              }
            ))

          return;
        }
        searchStats = {
          totalResults: data.articles?.totalResults || articles.length,
          searchTime: searchTimeSeconds,
        };
        processedNews = await Promise.all(
          articles.map(async (article) => {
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
        await dispatch(syncNews({ data: processedNews, date: formattedDateBD }));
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
      setNews(fallbackNews);
      _setCategories(prev =>
        prev.map(cat =>
          cat.type != 'stock'
            ? {
              ...cat,

              data: fallbackNews,
              stats: [{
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
    const res = await dispatch(getStock())
    const data = res.payload.data
    _setCategories(prev =>
      prev.map(cat =>
        cat.type === 'stock'
          ? {
            ...cat,
            data: data,
            stats: [{
              value: '0',
              label: 'Noticias seguidas'
            }, {
              value: '0',
              label: 'resultados'
            }],
            searchTime: "0.00"
          }
          : cat
      )
    );
  }


  useEffect(() => {

    if (selectedCategory?.name) {
      getNewsSet();
      syncStock()
    }
  }, [selectedCategory, currentDate]);

  // Este useEffect solo se ejecuta al montar, para cargar los datos iniciales.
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


  useEffect(() => {
    dispatch(
      updateAccount({
        data: {
          accountId: user.id,
          showNewsGrid: activeList,
        }
      })
    );
  }, [activeList])

  const [lista, setLista] = useState()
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
                onChange={(e) => setSearchValueTextArea(e.target.value)}
                placeholder="Start writing what you are looking for..."
                onKeyDown={async (e) => {
                  if (e.key === 'Enter' && !e.shiftKey) {
                    e.preventDefault();
                    await dispatch(
                      uploadHistorySearchNews({
                        message: searchValueTextArea,
                      }
                      )
                    );
                    loadHistory();
                    setSearchValueTextArea('')
                  }
                }}
              />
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
                  <div className={item.type == "opportunity" ? styles.sectionOportunitty : styles.section}>

                    {item.data.length === 0 ? (
                      <div className={styles.loadingMessage}>
                        Cargando noticias...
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
                  {item.type != 'opportunity' && (
                    <div style={{ width: "100%", display: "flex", justifyContent: "end" }}>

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
}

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