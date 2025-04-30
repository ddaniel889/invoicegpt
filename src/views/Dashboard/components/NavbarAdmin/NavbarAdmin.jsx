import React, { useEffect, useState, useMemo } from "react";
import styles from "./NavbarAdmin.module.css";
import star from "../../assets/starPlus.svg";
import facturaGPT from "../../assets/FacturaGPTBlack.svg";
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
import { ReactComponent as WhiteLock } from "../../assets/WhiteLock.svg";
import { ReactComponent as MenuMobileIcon } from "../../assets/menuIconBlack.svg";
import FloatingMenu from "../FloatingMenu/FloatingMenu";
import Automate from "../Automate/Automate";
import PanelAutomate from "../Automate/panelAutomate/PanelAutomate";
import { useSelector, useDispatch,shallowEqual } from "react-redux";
import { useNavigate } from "react-router-dom";
import UpgradePlanWrapper from "../../screens/UpgradePlan/UpgradePlan";
import NewTag from "../NewTag/NewTag";
import SelectLocation from "../SelectLocation/SelectLocation";
import ProfileImage from "./ProfileImage";
import { sendEmail, setNotification } from "@src/actions/user";
import NewContact from "../NewContact/NewContact";
import NewAsset from "../NewAsset/NewAsset";
import NewBIll from "../NewBIll/NewBIll";
import Notification from "../Notification/Notification";
import CreateFolderModal from "../CreateFolderModal/CreateFolderModal";
import MobileAsidebarNavigation from "./MobileAsidebarNavigation/MobileAsidebarNavigation";
import SelectCurrencyPopup from "../SelectCurrencyPopup/SelectCurrencyPopup";
import SeeHistory from "../SeeHistory/SeeHistory";
import GeneralSettings from "../GeneralSettings/GeneralSettings";
import ModalBlackBgTemplate from "../ModalBlackBgTemplate/ModalBlackBgTemplate";
import HeaderCard from "../HeaderCard/HeaderCard";
import Button from "../Button/Button";
import ColorPicker from "../ColorPicker/ColorPicker";
import SeeBill from "../Preview/SeeBill/SeeBill";
import CorporativeModalText from "../CorporativeModalText/CorporativeModalText";
import { div } from "@tensorflow/tfjs";


const NavbarAdmin = ({ fromPath, setFromPath = () => {} }) => {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  useEffect(() => {
    console.log('esto es name ', nombre)
    const searchParams = new URLSearchParams(window.location.search);
    const automationId = searchParams.get('automation');
    
    if (automationId) {
      setIsModalAutomate(true);
      setSelectedAutomationData({
        id: automationId
      });
    }
  }, []);

  const [seeHistory, setSeeHistory] = useState(false);

  const { user, showNotification } = useSelector((state) => state.user,shallowEqual);
  // const profileImage = useSelector((state) => state.user.profileImage);
const {nombre,profileImage} = useSelector((state) => state.user.user,shallowEqual);
  const [isModalAutomate, setIsModalAutomate] = useState(false);
  const [isOpen, setIsOpen] = useState(false);
  const { t } = useTranslation("navbarAdmin");
  const [imageError, setImageError] = useState(false);
  const [showCreateFolder, setShowCreateFolder] = useState(false);
  const [showLocationModal, setShowLocationModal] = useState(false);

  const profileImageMemo = useMemo(() => user?.profileImage, [user?.profileImage]);
const nombreMemo = useMemo(() => user?.nombre, [user?.nombre]);

  const [showNewTagModal, setShowNewTagModal] = useState(false);
  const [showNewContact, setShowNewContact] = useState(false);
  const [showNewProduct, setShowNewProduct] = useState(false);
  const [showNewBill, setShowNewBill] = useState(false);
  const [selectedAutomationData, setSelectedAutomationData] = useState(null);
  const [seeBill, setSeeBill] = useState(false);

  // const [showNotifications, setShowNotifications] = useState(true);

  const [showPlusModal, setShowPlusModal] = useState(false);
  const [showSidebar, setShowSidebar] = useState(false);
  const [isAnimating, setIsAnimating] = useState(false);
  const [numNotification, setNumNotification] = useState(0);
  const [showChangeCurrencyPopup, setShowChangeCurrencyPopup] = useState(false);
  const [selectedCurrency, setSelectedCurrency] = useState(
    user?.currency || "EUR"
  );
  const [deleteChats, setDeleteChats] = useState(false);
  const [showColorPicker, setShowColorPicker] = useState(null);
  const [showOptions, setShowOptions] = useState(false);
  // =======================
  const [typeContentAutomate, setTypeContentAutomate] = useState("");


  const handleCloseNewClient = () => {
    setIsAnimating(true);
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

    console.log("user", user);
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
    console.log("automationData 666", automationData);
    setIsModalAutomate(false);
    if (fromSelectedAutomation) {
      setTypeContentAutomate("");
      setTimeout(() => {
        console.log("type 123 ==> 123...", type, fromSelectedAutomation);
        setTypeContentAutomate(type);
        setSelectedAutomationData(automationData);
      }, 300);
    } else {
      console.log(
        "type 123 ==> fromSelectedAutomation...",
        type,
        automationData
      );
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
  const [logout, setLogout] = useState(false)

  useEffect(() => {
    
  if(logout){
    
    localStorage.clear();
    navigate("/login");
  }
    
  }, [logout])
  
  const handleLogOut = () => {
    // const isConfirm = confirm(t("confirmLogout"));
    setShowCorporativeModal(true);
    setCorporativeTitle(t('logout'));
    setCorporativeMessage(t('areYouSureLogout'));


  
  };
  useEffect(() => {
    if (showNotification.id) {
      setTimeout(function () {
        dispatch(setNotification({}));
      }, 5000);
    }
  }, [showNotification]);
  const [existCreateFolder, setExistCreateFolder] = useState(false);

  // const profileContent = useMemo(() => {
  //   console.log('esta entrando al use memo de image profileeeeeeeeeeeeeeeeeeeeeeeeeee')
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


  return (
    <>
      <div className={`${styles.navbarAdmin}`}>
        <div
          className={`${styles.loading} ${isLoading ? styles.active : ""}`}
        />
        <div className={styles.navbarAdminIcons}>
          <a href={user ? "/admin/chat" : "/"}>
            <img src={facturaGPT} alt="Icon" />
          </a>
          <div
            onClick={() => setMenuOpen(true)}
            className={styles.MenuMobileIcon}
          >
            <MenuMobileIcon />
          </div>
        </div>

        <div className={styles.hiddenMobile}>
          {" "}
          <button
            onClick={() => setShowPlusModal(true)}
            className={styles.plus}
          >
            {t("buttonGetPlus")} <img src={star} alt="Icon" />
          </button>
        </div>
        <div className={styles.hiddenMobile}>
          <div className={styles.profile}>
            {!isOpen ? (
              <a
                onClick={() => setIsOpen((prev) => !prev)}
                className={styles.addIcon}
              >
                <AddPlus />
              </a>
            ) : (
              <a className={`${styles.addIconGreen} ${styles.addIcon}`}>
                <AddPlusWhite />
              </a>
            )}
            <a
              // href="/admin/chat"
              onClick={() => setFromPath("chat")}
              className={fromPath == "chat" ? styles.active : ""}
            >
              <ChatIcon />
            </a>
            <a
              onClick={() => setFromPath("contacts")}
              className={fromPath?.startsWith("contacts") ? styles.active : ""}
            >
              <ClientIcon />
            </a>
            <a
              onClick={() => setFromPath("assets")}
              className={fromPath == "assets" ? styles.active : ""}
            >
              <BoxIcon />
            </a>
            <a
              className={`${styles.number} 
                ${fromPath == "notification" ? styles.active : ""}`}
              onClick={() => setFromPath("notification")}
            >
              <DotsNotification />
              {numNotification !== 0 && <span>{numNotification}</span>}
            </a>

            <div
              onClick={handleProfileClick}
              className={styles.profileContainer}
            >
              <div className={styles.profileText}>
                <p>{user?.nombre || t('noFound')}</p>
                <span onClick={(e) => handleClickRole(e)}>
                  {user?.role || t('noFound')}
                </span>
              </div>
              <ProfileImage profileImage={profileImageMemo} nombre={nombreMemo} />
              {/* <div>{profileContent}</div> */}
              {/* <div>
                {user?.profileImage && !imageError ? (
                  <img
                    className={styles.profileImage}
                    src={user.profileImage}
                    onError={() => setImageError(true)}
                  />
                ) : (
                  <div className={styles.initials}>
                    {user?.nombre?.split(" ").map((word) => word[0] || "U")}
                  </div>
                )}
              </div> */}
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
      {showOptions && (
        <div className={styles.options}>
          <ul>
            <li
              onClick={() => {
                setShowOptions(false);
                setShowSidebar(true);
              }}
            >
              <SettingBlackIcon /> {t('setting')}
            </li>
            <li onClick={() => navigate("/admin/home")}>
              <DashboardBlackIcon /> {t('dashboard')}
            </li>
            <li
              onClick={() =>
                navigate("/admin/chat", { state: { showAgent: true } })
              }
            >
              <GptsBlackIcon /> {t('gpts')}
            </li>
            <li
              className={styles.upgradePlan}
              onClick={() => {
                setShowOptions(false);
                setShowPlusModal(true);
              }}
            >
              <StarPlus /> {t('upgradePlan')}
            </li>
            <li onClick={handleLogOut}>
              <LogoutBlackIcon /> {t('LogOut')}
            </li>
          </ul>
        </div>
      )}

      {showSidebar && (
        <ModalBlackBgTemplate
          close={() => setShowSidebar(false)}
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
            />
          </div>
        </ModalBlackBgTemplate>
      )}

      <MobileAsidebarNavigation
        menuOpen={menuOpen}
        setMenuOpen={setMenuOpen}
        fromPath={fromPath}
        setFromPath={setFromPath}
        setShowPlusModal={setShowPlusModal}
        setIsOpen={setIsOpen}
      />
      {showPlusModal && (
        <UpgradePlanWrapper
          onClose={() => setShowPlusModal(false)}
          setShowSelectCurrencyPopup={setShowChangeCurrencyPopup}
          setSelectedCurrency={setSelectedCurrency}
          selectedCurrency={selectedCurrency}
          setSeeHistory={setSeeHistory}
          seeHistory={seeHistory}
          isAnimating={isAnimating}
          setIsAnimating={setIsAnimating}
        />
      )}

{showCorporativeModal && (
        <CorporativeModalText
          title={corporativeTitle}
          message={corporativeMessage}
          setState={setShowCorporativeModal}
          action={true}
          setAction={setLogout}
        />
      )}
      {deleteChats && (
        <ModalBlackBgTemplate
          close={close}
          customStyle={{ minHeight: "10vh", width: "50vw", maxHeight: "700px" }}
        >
          <HeaderCard
            title={t('deleteAccount')}
            setState={setDeleteChats}
            titleStyle={{ fontSize: " clamp(9px, 1.5vw, 18px)" }}
          >
            <Button type="white" action={() => setDeleteChats(false)}>
              {t('cancel')}
            </Button>
            <Button type="discard">
              {t('delete')} <WhiteLock />
            </Button>
          </HeaderCard>
          <div className={styles.deleteChatContent}>
            <div className={styles.deleteChatsContainer}>
              <b>{t('wantDeleteYourChats')}</b>
              <p>
               {t('ifYouDeleteYourChats')}
              </p>
              <div className={styles.password}>
                <span>{t('enterYourPassword')}</span>
                <div>
                  <input type="password" placeholder="****" />
                  <span>{t('youMustEnterYourPassword')}</span>
                </div>
              </div>
            </div>
          </div>
        </ModalBlackBgTemplate>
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
          setShowLocationModal={setShowLocationModal}
          setExistCreateFolder={setExistCreateFolder}
        />
      )}
      {isModalAutomate && (
        <Automate
          typeContent={handleShowContentAutomate}
          close={closeModalAutomate}
          isModalAutomate={isModalAutomate}
          setIsModalAutomate={setIsModalAutomate}
          isAnimating={isAnimating}
          setIsAnimating={setIsAnimating}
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
        />
      )}
      {seeBill && <SeeBill setSeeBill={setSeeBill} />}
      {showNewContact && (
        <NewContact
          setShowNewContact={setShowNewContact}
          showNewContact={showNewContact}
        />
      )}
      {showNewProduct && (
        <NewAsset
          setShowNewClient={setShowNewProduct}
          showNewProduct={showNewProduct}
          setShowNewContact={setShowNewContact}
          showNewContact={showNewContact}
        />
      )}
      {showNewBill && <NewBIll setShowNewBill={setShowNewBill} />}
      {showNotification.id && <Notification />}
    </>
  );
};

export default NavbarAdmin;
