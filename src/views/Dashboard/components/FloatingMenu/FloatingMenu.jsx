import { useEffect, useRef, useState } from "react";
import styles from "./FloatingMenu.module.css";
import FolderModal from "../FolderModal/FolderModal";
import TagModal from "../TagModal/TagModal";
import { ReactComponent as FolderIcon } from "../../assets/folderOutline.svg";
import { ReactComponent as CameraIcon } from "../../assets/camIconBW.svg";
import { ReactComponent as NewBill } from "../../assets/penIconOutline.svg";
import { ReactComponent as PlusIcon } from "../../assets/automatizaIconNew.svg";
import { ReactComponent as PaperClipWhite } from "../../assets/paperClipWhite.svg";
import { ReactComponent as NewContact } from "../../assets/bookOutline.svg";
import { ReactComponent as NewActive } from "../../assets/NewAssetWhiteIcon.svg";
import { shallowEqual, useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import HeaderCard from "../HeaderCard/HeaderCard";
import { useTranslation } from "react-i18next";

export default function FloatingMenu({
  openModalAutomate,
  isOpen,
  setIsOpen,
  setShowLocationModal,
  setShowCreateFolder,
  setShowNewContact,
  setShowNewProduct,
  setShowNewBill,
  customPosition = {},
  setExistCreateFolder,
  ref,
  customStyle
}) {
  const { t } = useTranslation("navbarAdmin");
  const { user, showNotification, showAutomation } = useSelector(
    (state) => state.user,
    shallowEqual
  );
  const [activeModal, setActiveModal] = useState(null);
  const dispach = useDispatch();
  const navigate =useNavigate()
  const [isMobile, setIsMobile] = useState(window.innerWidth < 768);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const handleResize = () => setIsMobile(window.innerWidth < 768);
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);


  const handleClickOutside = (e) => {
    if (e.target === e.currentTarget) {
      setIsOpen(false);
    }
  };

  const closeModal = () => setActiveModal(null);

  const handleSave = (color) => {
    closeModal();
  };
  const videoRef = useRef(null);
  const canvasRef = useRef(null);
  const [isCameraActive, setIsCameraActive] = useState(false);

  const handleCameraAccess = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ video: true });
      videoRef.current.srcObject = stream;
      setIsCameraActive(true);
    } catch (error) {
      console.error("❌ Acceso a la cámara denegado o error:", error);
      alert("No se pudo acceder a la cámara. Por favor, revisa los permisos.");
    }
  };

  const handleCapture = () => {
    if (canvasRef.current && videoRef.current) {
      const context = canvasRef.current.getContext("2d");
      context.drawImage(
        videoRef.current,
        0,
        0,
        canvasRef.current.width,
        canvasRef.current.height
      );
      const imageData = canvasRef.current.toDataURL("image/png");
    }
  };
  const baseMenuItems = [
    {
      icon: <PlusIcon />,
      text: t('automate'),
      action: openModalAutomate,
      shortCut: "Ctrl + F",
    },
    {
      icon: <PaperClipWhite />,
      text: t('uploadDocument'),
      action: () => {
        setShowLocationModal(true);
        setIsOpen(false);
        setExistCreateFolder(false)
      },
    },
    {
      icon: <FolderIcon />,
      text: t('newFolder'),
      action: () => {
        setShowCreateFolder(true);
        setIsOpen(false);
        setExistCreateFolder(true)
      },
    },
    {
      icon: <NewBill />,
      text: t('newInvoice'),
      action: () => {
        setShowNewBill(true);
        setShowNewContact(false);
        setShowNewProduct(false);
        setIsOpen(false);
      },
      shortCut: "Ctrl + D"
    },
    {
      icon: <NewActive />,
      text: t('newAsset'),
      action: () => {
        setShowNewProduct(true);
         setShowNewContact(false);
         setShowNewBill(false);
        setIsOpen(false);
      },
      shortCut: "Ctrl + A"
    },
    {
      icon: <NewContact />,
      text: t('newContact'),
      action: () => {
        setShowNewContact(true);
         setShowNewProduct(false);
         setShowNewBill(false);
        setIsOpen(false);
      },
      shortCut: "Ctrl + C",
    },
  ];
  
  // Extiende con ítems extra si el usuario tiene métodos de pago
  const menuItems = [
    ...baseMenuItems,
    ...(user?.payMethod?.length > 0 ? [
      {
        icon: <NewContact />,
        text: t('seeAllTransactions'),
        action: () => {
          // tu lógica
          navigate('/admin/docs/allDocs')
          setIsOpen(false);
        },
      },
      {
        icon: <NewContact />,
        text: t('createTemplate'),
        action: () => {
          // tu lógica
        },
      }
    ] : [])
  ];
  if (isMobile) {
    menuItems.splice(2, 0, {
      icon: <CameraIcon />,
      text: t('takeAPhoto'),
      action: handleCameraAccess,
    });
  }


  useEffect(() => {
    const handleKeyPress = (e) => {
      // Mostrar menú cuando se pulsa Ctrl
      if (e.key === 'Control') {
        setIsVisible(true);
        return;
      }

      // Solo manejar atajos si Ctrl está pulsado
      if (e.ctrlKey) {
        switch (e.key.toLowerCase()) {
          case 'f':
            e.preventDefault();
            // New Invoice shortcut
            menuItems.find(item => item.shortCut === "Ctrl + F")?.action();
            setIsVisible(false);
            break;
          case 'd':
            e.preventDefault();
            // New Invoice shortcut
            menuItems.find(item => item.shortCut === "Ctrl + D")?.action();
            setIsVisible(false);
            break;
          case 'a':
            e.preventDefault();
            // New Asset shortcut
            menuItems.find(item => item.shortCut === "Ctrl + A")?.action();
            setIsVisible(false);
            break;
          case 'c':
            e.preventDefault();
            // New Contact shortcut
            menuItems.find(item => item.shortCut === "Ctrl + C")?.action();
            setIsVisible(false);
            break;
        }
      }
    };

    const handleKeyUp = (e) => {
      // Ocultar menú cuando se suelta Ctrl
      if (e.key === 'Control') {
        setIsVisible(false);
      }
    };

    document.addEventListener('keydown', handleKeyPress);
    document.addEventListener('keyup', handleKeyUp);

    return () => {
      document.removeEventListener('keydown', handleKeyPress);
      document.removeEventListener('keyup', handleKeyUp);
    };
  }, []);



  return (
    <>
      <div style={customStyle} ref={ref} className={styles.fabContainer}>
        {(isOpen || isVisible) && (
          <div className={styles.overlay} onClick={handleClickOutside}>
            <div
              className={`${styles.menuContainer} ${styles.menuOpen}`}
              style={customPosition}
            >
              {isMobile && (
                <HeaderCard
                  setState={handleClickOutside}
                  headerStyle={{ padding: "0 6px,", margin: "10px 0", background: "transparent" }}
                />
              )}
              {menuItems.map((item, index) => (
                <button
                  key={index}
                  className={`${styles.menuItem} ${item.text == t('createTemplate') && styles.disabledMenuItem}`}
                  disabled={item.text == t('createTemplate') }
                  onClick={() => {
                    item.action();
                    setIsVisible(false); // Ocultar menú después de hacer clic
                  }}
                >
                  <span className={styles.menuIcon}>{item.icon}</span>
                  <span className={styles.menuText}>{item.text}</span>
                  {item.shortCut && <span className={styles.shortcut}>{item.shortCut}</span>}
                </button>
              ))}
            </div>
          </div>
        )}
      </div>
      {isCameraActive && (
        <>
          <video
            ref={videoRef}
            autoPlay
            width="100%"
            height="auto"
            style={{ border: "1px solid #ccc", marginTop: "10px" }}
          ></video>
          <button onClick={handleCapture} style={{ marginTop: "10px" }}>
            {t('capturePhoto')}
          </button>
          <canvas
            ref={canvasRef}
            width="640"
            height="480"
            style={{ display: "none" }}
          ></canvas>
        </>
      )}
      {/* <FolderModal isOpen={activeModal === "folder"} onClose={closeModal} /> */}

      {/* <TagModal
        isOpen={activeModal === "tag"}
        onClose={closeModal}
        onSave={handleSave}
      /> */}
    </>
  );
}

