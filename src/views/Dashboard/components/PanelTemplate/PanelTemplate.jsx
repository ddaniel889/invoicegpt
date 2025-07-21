import styles from "./PanelTemplate.module.css";
import FileExplorer from "../../components/FileExplorer/FileExplorer.jsx";
// import InvoiceForm from "../../components/InvoiceForm/InvoiceForm.jsx";
// import Preview from "../../components/Preview/Preview.jsx";
// import FloatingMenu from "../../components/FloatingMenu/FloatingMenu.jsx";
import NavbarAdmin from "../../components/NavbarAdmin/NavbarAdmin.jsx";
import { useRef, useState } from "react";
import { useTranslation } from "react-i18next";
// import { ReactComponent as AddPlus } from "../../assets/addPlus.svg";
// import { ReactComponent as ChatIcon } from "../../assets/chatIcon.svg";
// import { ReactComponent as PanelMobileIcon } from "../../assets/panelMobileIcon.svg";
// import { ReactComponent as FileMobileIcon } from "../../assets/fileIcon.svg";
// import { ReactComponent as BoxIcon } from "../../assets/boxIcon.svg";
// import { ReactComponent as DotsNotification } from "../../assets/dotsNotification.svg";
// import { ReactComponent as ClientIcon } from "../../assets/clientsIcon.svg";
import { useDispatch, useSelector } from "react-redux";
import { useLocation, useNavigate, useParams } from "react-router-dom";
import { useEffect } from "react";
// import GetPlusButton from "../GetPlusButton/GetPlusButton.jsx";
// import { setSearchPath } from "../../../../slices/userSlices.js";
import HomeExplorer from "../HomeExplorer/HomeExplorer.jsx";
import ChatExplorer from "../ChatExplorer/ChatExplorer.jsx";

const PanelTemplate = ({
  isOpenChat,
  setMenuOpenChat,
  children,
  mobileSelectedDocument,
  setMobileSelectedDocument,
  setSwiped,
  swiped,
  setSelectedPdf,
  customContentTemplate = {},
}) => {


  const [selectedFileS3, setSelectedFileS3] = useState(null);
  const [fileNameS3, setFileNameS3] = useState(null);

  const location = useLocation();
  const { t } = useTranslation("PanelTemplate");
  const navigate = useNavigate();
  const dispatch = useDispatch()
  // const [isOpen, setIsOpen] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const { user } = useSelector((state) => state.user);
  const [clickCount, setClickCount] = useState(0);
  const [clickTimer, setClickTimer] = useState(null);
  const [showSidebar, setShowSidebar] = useState(false);
  const [numNotification, setNumNotification] = useState(0);
  const params = useParams();

  // Scroll state management
  const [isAtBottom, setIsAtBottom] = useState(false);
  const [isAtTop, setIsAtTop] = useState(true);
  const [scrollPercentage, setScrollPercentage] = useState(0);
  const contentRef = useRef(null);
  const scrollTimeoutRef = useRef(null);

  const handleProfileClick = () => {
    setClickCount((prev) => prev + 1);

    if (clickTimer) {
      clearTimeout(clickTimer);
    }

    const timer = setTimeout(() => {
      if (clickCount === 0) {
        setShowSidebar(!showSidebar);
      } else {
        navigate("/admin/home");
      }
      setClickCount(0);
    }, 300);

    setClickTimer(timer);
  };
  const toggleMenu = () => {
    setMenuOpen(!menuOpen);
  };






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

  // const cameFromInside = sessionStorage.getItem("internalNavigation")
  // console.log("cameFromInside", cameFromInside);

  // const navEntries = performance.getEntriesByType("navigation");
  // if (navEntries.length > 0 && navEntries[0].type === "reload") {
  //   console.log("Refrescaste la página");
  // } else if (navEntries[0].type === "navigate") {
  //   console.log("Es una navegación normal (desde otro link)");
  // } else if (navEntries[0].type === "back_forward") {
  //   console.log("Viniste con el botón atrás o adelante");
  // } else if (navEntries[0].type === "prerender") {
  //   console.log("Estaba prerenderizada");
  // }

  // if(cameFromInside === "true"){
  // console.log("esto es el use Effecyt de cameFromInside");
  useEffect(() => {
    const handleBeforeUnload = () => {
      navigate(`/admin/${fromPath}${location?.search}`);

    };

    window.addEventListener("beforeunload", handleBeforeUnload);

    return () => {
      window.removeEventListener("beforeunload", handleBeforeUnload);
    };
  }, []);

  // }

  useEffect(() => {
    // console.log('esto es fromPath', fromPath)
    localStorage.setItem("lastPath", fromPath);
    // console.log('esto es params', params)
    // console.log('esto es location', location)

    if (agentId && chatId && fromPath == 'chat') {
      navigate(`/admin/${fromPath}/${agentId}/${chatId}${location?.search}`, { state: location?.state });
    } else if (agentId && fromPath == 'chat') {
      navigate(`/admin/${fromPath}/${agentId}${location?.search}`, { state: location?.state });
    } else {
      navigate(`/admin/${fromPath}${location?.search}`, { state: location?.state });
    }
    // else if(cameFromInside === "false" || cameFromInside === null) {
    //   console.log("esto es el valor de cameFromInside false");
    //   navigate(`/admin/${fromPath}${location?.search}`);
    // }
    // else if(cameFromInside === "true") {
    //   console.log("esto es el valor de cameFromInside true");
    //   navigate(`/admin/${fromPath}${location?.search}`,{ state: location?.state});
    // }
  }, [fromPath]);

  useEffect(() => {
    const path = window.location.pathname;
    if (path === '/admin' || path === '/admin/') {
      if (agentId && chatId && fromPath === 'chat') {
        navigate(`/admin/${fromPath}/${agentId}/${chatId}`);
      } else if (agentId && fromPath === 'chat') {
        navigate(`/admin/${fromPath}/${agentId}`);
      } else {
        console.log('esto es el else del useEffect de path');
        navigate(`/admin/${fromPath}`);
      }
    }
  }, []);


  useEffect(() => {
    const handleResize = () => {
      setWindowWidth(window.innerWidth);
    };

    window.addEventListener("resize", handleResize);
    return () => {
      window.removeEventListener("resize", handleResize);
    };
  }, []);

  // Scroll event handler
  useEffect(() => {
    const contentElement = contentRef.current;
    
    if (!contentElement) return;

    const handleScroll = () => {
      // Get scroll metrics
      const { scrollTop, scrollHeight, clientHeight } = contentElement;
      const currentScrollPercentage = (scrollTop / (scrollHeight - clientHeight)) * 100;
      const isBottom = scrollTop + clientHeight >= scrollHeight - 10; // 10px threshold
      const isTop = scrollTop <= 10; // 10px threshold for top
      
      // Update scroll states immediately
      setIsAtBottom(isBottom);
      setIsAtTop(isTop);
      setScrollPercentage(Math.round(currentScrollPercentage));
      
      // Log scroll information (you can remove this in production)
      console.log('Scroll Info:', {
        scrollTop,
        scrollHeight,
        clientHeight,
        scrollPercentage: Math.round(currentScrollPercentage),
        isAtBottom: isBottom,
        isAtTop: isTop
      });
    };

    // Direct scroll handler for real-time detection
    contentElement.addEventListener('scroll', handleScroll, { passive: true });
    
    // Initial check
    handleScroll();

    return () => {
      contentElement.removeEventListener('scroll', handleScroll);
    };
  }, []);

  const [leftWidth, setLeftWidth] = useState(200);
  const isResizing = useRef(false);
  const startX = useRef(0);

  const handleMouseDown = (e) => {
    isResizing.current = true;
    startX.current = e.clientX;
    document.body.style.cursor = "ew-resize";
    document.body.style.userSelect = "none";
    document.addEventListener("mousemove", handleMouseMove);
    document.addEventListener("mouseup", handleMouseUp);
  };


  const handleMouseMove = (e) => {
    if (!isResizing.current) return;

    const offset = e.clientX - startX.current;
    const newWidth = leftWidth + (offset / window.innerWidth) * 2000;

    if (newWidth > 200 && newWidth < 700) {
      setLeftWidth(newWidth);
    }
  };


  const handleMouseUp = () => {
    isResizing.current = false;
    document.body.style.cursor = "auto";
    document.body.style.userSelect = "auto";
    document.removeEventListener("mousemove", handleMouseMove);
    document.removeEventListener("mouseup", handleMouseUp);
  };
  const [windowWidth, setWindowWidth] = useState(window.innerWidth);

  useEffect(() => {
    const handleResize = () => {
      setWindowWidth(window.innerWidth);
    };

    window.addEventListener("resize", handleResize);

    return () => {
      window.removeEventListener("resize", handleResize);
    };
  }, []);

  const isMobile = windowWidth <= 768;

  const [isOpen, setIsOpen] = useState(() => {
    const isOpen = localStorage.getItem("isOpen") || "false";
    return isOpen === "true";
  });


  useEffect(() => {
    localStorage.setItem("isOpen", `${isOpen}`);
  }, [isOpen]);

  // console.log("PanelTemplate render, isOpen:", isOpen);

  // const { showModal } = useSelector((state) => state.user);

  const [path, setPath] = useState(window.location.pathname.split("/")[2]);

  // const activeFileExplore = ['accounts', 'chat', 'docs', 'assets', 'contacts', 'tables', 'bots', 'chats', 'calendar', 'workflows', 'events', 'settings', 'plus', 'exploreCommunity'];
  const activeChatExplorer = ['chat', 'chats', 'marketplace'];
  const activeExpand = ['home', 'docs', 'contacts', 'assets', 'tables', 'calendar']
  const [activeFileExplore, setActiveFileExplore] = useState(false);


  useEffect(() => {
    console.log("path", path);
    if (path && path.includes('panel')) {
      setActiveFileExplore(true);
    }

    // Check URL params for ?open to activate chat explorer
    const params = new URLSearchParams(window.location.search);
    if (params.get('open')) {
      setActiveFileExplore(false);
    }
    // else {
    //   setActiveFileExplore(false);
    // }

    setPath(window.location.pathname.split("/")[2]);
  }, [window.location.pathname]);

  const [sidebarOpen, setSidebarOpen] = useState(false);
  const touchStartX = useRef(null);

  const handleTouchStart = (e) => {
    if (e.touches && e.touches.length === 1) {
      touchStartX.current = e.touches[0].clientX;
    }
  };

  const handleTouchEnd = (e) => {
    if (touchStartX.current !== null) {
      const touchEndX = e.changedTouches[0].clientX;
      const diffX = touchEndX - touchStartX.current;
      // Swipe de izquierda a derecha, solo si empieza cerca del borde
      if (diffX > 60 && touchStartX.current < 40) {
        setSidebarOpen(true);
      }
      touchStartX.current = null;
    }
  };

  const handleSidebarClose = () => setSidebarOpen(false);


  return (
    <div
     ref={contentRef}
     className={styles.body}
      // style={{ display: "flex", flexDirection: "column", width: "100%" }}
      onTouchStart={isMobile ? handleTouchStart : undefined}
      onTouchEnd={isMobile ? handleTouchEnd : undefined}
    >
      <NavbarAdmin fromPath={fromPath} setFromPath={setFromPath} />
      <div className={styles.container}>
        {/* {JSON.stringify(isOpen)} */}
        {/* {JSON.stringify(path)} */}
        {/* {JSON.stringify(path)}
        {JSON.stringify(isOpen && activeExpand.includes(path))}
        {JSON.stringify(isOpen)}
        {JSON.stringify(activeExpand.includes(path))} */}
        <HomeExplorer
          isOpen={isOpen}
          setIsOpen={setIsOpen}
          isTransparent={!activeFileExplore && (activeExpand.includes(path) || !isOpen && activeChatExplorer.includes(path))}
          activeFileExplore={activeFileExplore}
          setActiveFileExplore={setActiveFileExplore}
          zIndex={(isMobile && sidebarOpen) ? {zIndex:"1001",background: "linear-gradient(to top, #ffffff 0%, #ffffffc4 43%, #f5f5f5 100%)"}:undefined}
        />
        {/* Overlay para cerrar el sidebar en móvil */}
        {isMobile && sidebarOpen && (
          <div
            className={styles.mobileSidebarOverlay}
            onClick={handleSidebarClose}
            style={{
              position: 'fixed',
              top: 0,
              left: 0,
              width: '100vw',
              height: '100vh',
              background: 'rgba(0,0,0,0.2)',
              zIndex: 1000,
            }}
          />
        )}

        <FileExplorer
          isOpen={activeFileExplore}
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

        {isOpen && !activeFileExplore && activeChatExplorer.includes(path) && (
          <>
            <ChatExplorer leftWidth={leftWidth}
            />
            {/* {JSON.stringify(activeFileExplore)}d.lwcrm */}
            {/* {activeFileExplore ? (
            ) : activeChatExplorer.includes(path) && (
              <ChatExplorer
              />
            )} */}

            {/* {(isOpen && false) && ( */}
            {/* {} */}
          </>
        )}



        <>
          {!isMobile && pagePath !== "accounts" && (
            <div
              style={{
                height: "100%",
                minWidth: "8px",
                cursor: "ew-resize",
                marginLeft: "-8px",
                zIndex: "9",
              }}
              onMouseDown={handleMouseDown}
            />
          )}
          <div
            className={`${styles.mobileMenuOverlay} ${(menuOpen && styles.activeMenuOverlay) || (menuOpen && styles.activeMenuOverlay)} `}
            onClick={() => {
              setMenuOpen(false);
            }}
          />
          {/* <ChatExplorer

          /> */}
        </>


        <div
         
          className={`${styles.contentTemplate}  ${isAtBottom ? styles.isAtBottom : ''}`}
          style={customContentTemplate}

        >
         
          {children}
        </div>
      </div>
    </div>
  );
};

export default PanelTemplate;

