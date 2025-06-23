import styles from "./PanelTemplate.module.css";
import FileExplorer from "../../components/FileExplorer/FileExplorer.jsx";
import InvoiceForm from "../../components/InvoiceForm/InvoiceForm.jsx";
import Preview from "../../components/Preview/Preview.jsx";
import FloatingMenu from "../../components/FloatingMenu/FloatingMenu.jsx";
import NavbarAdmin from "../../components/NavbarAdmin/NavbarAdmin.jsx";
import { useRef, useState } from "react";
import { useTranslation } from "react-i18next";
import { ReactComponent as AddPlus } from "../../assets/addPlus.svg";
import { ReactComponent as ChatIcon } from "../../assets/chatIcon.svg";
import { ReactComponent as PanelMobileIcon } from "../../assets/panelMobileIcon.svg";
import { ReactComponent as FileMobileIcon } from "../../assets/fileIcon.svg";
import { ReactComponent as BoxIcon } from "../../assets/boxIcon.svg";
import { ReactComponent as DotsNotification } from "../../assets/dotsNotification.svg";
import { ReactComponent as ClientIcon } from "../../assets/clientsIcon.svg";
// import Automate from "../../components/Automate/Automate.jsx";
// import PanelAutomate from "../../components/Automate/panelAutomate/PanelAutomate.jsx";
import { useDispatch, useSelector } from "react-redux";
// import Chat from "../../components/Chat/Chat.jsx";
import { useLocation, useNavigate } from "react-router-dom";
import { useEffect } from "react";
import GetPlusButton from "../GetPlusButton/GetPlusButton.jsx";
import { setSearchPath } from "../../../../slices/userSlices.js";
// import { getUserFiles } from "../../../../actions/scaleway.js";

const PanelTemplate = ({
  isOpenChat,
  setMenuOpenChat,
  children,
  mobileSelectedDocument,
  setMobileSelectedDocument,
  setSwiped,
  swiped,
  setSelectedPdf,
  customContentTemplate ={},
  // setSelectedFileS3,
  // setFileNameS3
}) => {


  const [selectedFileS3, setSelectedFileS3] = useState(null);
  const [fileNameS3, setFileNameS3] = useState(null);

  const location = useLocation();
  const { t } = useTranslation("PanelTemplate");
  const navigate = useNavigate();
  const dispatch = useDispatch()
  const [isOpen, setIsOpen] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const { user } = useSelector((state) => state.user);
  const [clickCount, setClickCount] = useState(0);
  const [clickTimer, setClickTimer] = useState(null);
  const [showSidebar, setShowSidebar] = useState(false);
  const [numNotification, setNumNotification] = useState(0);
  // const [leftW, setLeftW] = useState()
  // const [leftWidth, setLeftWidth] = useState();

// const handleMouseD = (e) => {
//   const startX = e.clientX;
//   const startWidth = leftWidth;

//   const handleMouseMove = (e) => {
//     const newWidth = startWidth + e.clientX - startX;
//     setLeftWidth(newWidth);
//   };

//   const handleMouseUp = () => {
//     window.removeEventListener("mousemove", handleMouseMove);
//     window.removeEventListener("mouseup", handleMouseUp);
//   };

//   window.addEventListener("mousemove", handleMouseMove);
//   window.addEventListener("mouseup", handleMouseUp);
// };


  const handleProfileClick = () => {
    setClickCount((prev) => prev + 1);

    if (clickTimer) {
      clearTimeout(clickTimer);
    }

    const timer = setTimeout(() => {
      if (clickCount === 0) {
        // Single click
        setShowSidebar(!showSidebar);
      } else {
        // Double click
        // window.location.href = "/admin/home";
        navigate("/admin/home");
      }
      setClickCount(0);
    }, 300); // 300ms window for double click

    setClickTimer(timer);
  };
  const toggleMenu = () => {
    setMenuOpen(!menuOpen);
  };

  // const [fromPath, setFromPath] = useState("chat");

  // useEffect(() => {
  //   setFromPath(fromPath);
  //   navigate("/admin/"+fromPath);
  // }, [fromPath]);

  // const [fromPath, setFromPath] = useState(() => {
  //   const savedPath = localStorage.getItem('lastPath');
  //   return savedPath || "chat";
  // });

  const [fromPath, setFromPath] = useState(() => {
    const savedPath = localStorage.getItem("lastPath");
    const currentPath = window.location.pathname.split("/admin/")[1];
    return currentPath && currentPath !== savedPath
      ? currentPath
      : savedPath || "chat";
  });
 
  useEffect(() => {
    const savedPath = localStorage.getItem("lastPath");
    const currentPath = location.pathname.split("/admin/")[1];
    
    const newPath = currentPath && currentPath !== savedPath
      ? currentPath
      : savedPath || "chat";
  
    setFromPath(newPath);
  }, [location.pathname]);
  

  const [pagePath, setPagePath] = useState(() => {
    const path = window.location.pathname.split("/")[2];

    return path;
  });
  const agentId = localStorage.getItem("selectedAgentId");
  const chatId = localStorage.getItem("selectedChatId");
  useEffect(() => {
    localStorage.setItem("lastPath", fromPath);
    if (agentId && chatId && fromPath == 'chat') {
      navigate(`/admin/${fromPath}/${agentId}/${chatId}${location?.search}`,{ state: location?.state});
      // navigate(`/admin/${fromPath}`);
    }else if(agentId && fromPath == 'chat') {
      navigate(`/admin/${fromPath}/${agentId}${location?.search}`,{ state: location?.state});
    } else {
      navigate(`/admin/${fromPath}${location?.search}`,{ state: location?.state});
    }
  // }, [fromPath]);
  }, [fromPath]);

  useEffect(() => {
  const path = window.location.pathname;
  if (path === '/admin' || path === '/admin/') {
    if (agentId && chatId && fromPath === 'chat') {
      navigate(`/admin/${fromPath}/${agentId}/${chatId}`);
    } else if (agentId && fromPath === 'chat') {
      navigate(`/admin/${fromPath}/${agentId}`);
    } else {
      navigate(`/admin/${fromPath}`);
    }
  }
}, []); // <--- SIN dependencias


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

  const isMobile = windowWidth <= 768;


  return (
    <div style={{ display: "flex", flexDirection: "column", width: "100%" }}>
      <NavbarAdmin fromPath={fromPath} setFromPath={setFromPath} />
      <div className={styles.container}>
        {/* {pagePath !== "accounts" &&
          pagePath !== "chat" &&
          pagePath !== undefined &&
          pagePath !== "users" && (
            <FileExplorer
              isOpen={isOpen}
              setIsOpen={setIsOpen}
              toggleMenu={toggleMenu}
              setMobileSelectedDocument={setMobileSelectedDocument}
              mobileSelectedDocument={mobileSelectedDocument}
              pagePath={pagePath}
              setSwiped={setSwiped}
              swiped={swiped}
              setSelectedPdf={setSelectedPdf}
              leftWidth={leftWidth}
              setSelectedFileS3={setSelectedFileS3}
              setFileNameS3={setFileNameS3}
            />
            )} */}
            {/* {!menuOpenChat && ( */}
            <FileExplorer
              isOpen={!isOpenChat}
              // setIsOpen={setIsOpen}
              toggleMenu={toggleMenu}
              setMobileSelectedDocument={setMobileSelectedDocument}
              mobileSelectedDocument={mobileSelectedDocument}
              pagePath={pagePath}
              setSwiped={setSwiped}
              swiped={swiped}
              setSelectedPdf={setSelectedPdf}
              leftWidth={leftWidth}
              setSelectedFileS3={setSelectedFileS3}
              setFileNameS3={setFileNameS3}
            />
            {/* )} */}
        <>
        {!isMobile && pagePath !== "accounts" && (
          <div
            style={{
              height: "100%",
              minWidth: "8px",
              cursor: "ew-resize",
              marginLeft: "-8px",
              zIndex: "9",
              // background: "red",
            }}
            onMouseDown={handleMouseDown}
          ></div>
        )}
          <div
            className={`${styles.mobileMenuOverlay} ${(menuOpen && styles.activeMenuOverlay) || (menuOpen && styles.activeMenuOverlay)} `}
            onClick={() => {
              // setMenuOpenChat !== undefined && setMenuOpenChat(false);
              setMenuOpen(false);
              
            }}
          ></div>
          <div
            className={`${styles.mobileMenu} ${(menuOpen && styles.activeMobileMenu) || (menuOpen && styles.activeMobileMenu)}`}
            // className={`${styles.mobileMenu}`}
          >
            <ul>
              <li>
                <a
                  // href={`/admin/chat${agentId}${chatId}`}
                  className={fromPath == "chat" ? styles.active : ""}
                >
                  <ChatIcon />
                  {t('chat')}
                </a>
              </li>
              <li>
                <a
                  href="/admin/panel"
                  className={fromPath == "panel" ? styles.active : ""}
                >
                  <PanelMobileIcon />
                  {t('panel')}
                </a>
              </li>
              <li>
                <a
                  href="/admin/documents"
                  className={fromPath == "documents" ? styles.active : ""}
                >
                  <FileMobileIcon />
                  {t('documents')}
                </a>
              </li>
              <li>
                <a
                  href="/admin/contacts"
                  className={fromPath == "contacts" ? styles.active : ""}
                >
                  <ClientIcon />
                  {t('contacts')}
                </a>
              </li>{" "}
              <li>
                <a
                  href="/admin/products"
                  className={fromPath == "products" ? styles.active : ""}
                >
                  <BoxIcon />
                  {t('assets')}
                </a>
              </li>{" "}
              <li>
                <a
                  href="/admin/notification"
                  className={`${styles.number} 
                ${fromPath == "notification" ? styles.active : ""}`}
                >
                  <DotsNotification />
                  {t('notification')}
                  {numNotification !== 0 && <span>{numNotification}</span>}
                </a>
              </li>
              <li>
                {" "}
                <div
                  onClick={handleProfileClick}
                  className={styles.profileContainer}
                >
                  {user?.profileImage ? (
                    <img
                      className={styles.profileImage}
                      src={user?.profileImage}
                      alt=""
                    />
                  ) : (
                    <div className={styles.initials}>
                      {user?.nombre
                        ?.split(" ")
                        .map((letter) => letter?.[0] || "U")}
                    </div>
                  )}{" "}
                  <div className={styles.profileText}>
                    <p>{user?.nombre || t('noFound')}</p>
                    <span>{user?.role || t('noFound')}</span>
                  </div>
                </div>
              </li>
              <li>
                {" "}
                <GetPlusButton />
              </li>
            </ul>
          </div>
        </>


        <div className={styles.contentTemplate} style={ customContentTemplate}>
 {children}
          </div>
      </div>
    </div>
  );
};

export default PanelTemplate;


/*            <div style={{ width: `${leftWidth}px`, background: "lightblue" }}>
              {children}

  </div>

  <div
    style={{
      width: "5px",
      cursor: "col-resize",
      background: "#ccc"
    }}
    onMouseDown={handleMouseDown}
  ></div>

  <div style={{ flex: 1, background: "lightgray" }}>
    {children}
  </div>*/
