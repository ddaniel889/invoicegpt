import React, { useState, useEffect } from "react";
import styles from "./Navbar.module.css";
import { ReactComponent as ChevDown } from "../../assets/arrowDownGray.svg";
import facturaLogo from "../../assets/FacturaGPTBlack.svg";
import menuIcon from "../../assets/menuIconBlack.svg"; // Ícono de menú
import { useNavigate, useLocation } from "react-router-dom";
import english_flag from "../../assets/english_flag.svg";
import spain_flag from "../../assets/spain_flag.svg";
import { ReactComponent as ArrowGray } from "../../assets/arrowDownGray.svg";
import { ReactComponent as SearchWhite } from "../../assets/searchWhite.svg";
import { ReactComponent as FolderClosedWhite } from "../../assets/folderClosedWhite.svg";
import { ReactComponent as BillingWhite } from "../../assets/billingWhite.svg";
import { ReactComponent as WorldWhite } from "../../assets/worldWhite.svg";
import { ReactComponent as StandardsWhite } from "../../assets/standardsWhite.svg";
import { ReactComponent as WhiteCheck } from "../../assets/whiteCheck.svg";
import { ReactComponent as Automation } from "../../assets/automation.svg";
import { ReactComponent as ChatIconWhite } from "../../assets/chatIconWhite.svg";
import { ReactComponent as ImageIconWhite } from "../../assets/imageIconWhite.svg";
import { languageFlags } from "../../../../utils/flags";
import { useTranslation } from "react-i18next";
import i18n from "../../../../i18";
import { useDispatch, useSelector } from "react-redux";
import HeaderCard from "../HeaderCard/HeaderCard";
import Solutions from "./Solutions/Solutions";
const Navbar = () => {
  const [t] = useTranslation("navBar");

  const [imageError, setImageError] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false); // Estado para el menú
  const [showSolutions, setShowSolutions] = useState(false);
  const [isMobile, setIsMobile] = useState(false);

  const navigate = useNavigate();
  const location = useLocation();
  const { user } = useSelector((state) => state.user);

  useEffect(() => {
    // Detectar tamaño de pantalla para saber si es móvil
    const handleResize = () => {
      setIsMobile(window.innerWidth <= 1000); // Define el breakpoint para mobile
    };
    handleResize(); // Verificar al cargar la página
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  // console.log(user);
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [location.pathname]); // Agrega user.nombre como dependencia

  const toggleMenu = () => {
    setMenuOpen(!menuOpen);
  };

  const scrollToContact = () => {
    // Redirige y hace scroll después de cargar la página
    navigate("/contact");
  };

  const handleLanguage = (lng) => {
    localStorage.setItem("language", lng);
    i18n.changeLanguage(lng);
  };

  const handleProfileClick = () => {
    navigate("/admin/chat");
  };

  const [showLanguageOptions, setShowLanguageOptions] = useState(false);

  return (
    <nav className={styles.navbar}>
      {showSolutions && isMobile ? (
        <div
          className={styles.buttonContainer}
          onClick={(e) => e.stopPropagation()}
        >
          <HeaderCard
            title={"Soluciones"}
            setState={setShowSolutions}
            headerStyle={{
              width: "100%",
              background: "transparent",
              padding: "0",
            }}
          ></HeaderCard>
          {/* <button
          className={styles.toggleButton}
          onClick={(e) => {
            e.stopPropagation();
            setShowSolutions(false);
          }}
        >
          <ChevDown className={styles.icon} />
        </button> */}
        </div>
      ) : (
        <img
          onClick={() => navigate("/home")}
          src={facturaLogo}
          alt="FacturaGPT"
          className={styles.logo}
        />
      )}
      <button className={styles.hamburger} onClick={toggleMenu}>
        <img src={menuIcon} alt="Menu Icon" />
      </button>
      <div
        className={`${styles.navLinks} ${
          menuOpen ? styles.navLinksOpen : styles.navLinksClosed
        }`}
      >
        <div className={styles.navFlex}>
          <div className={styles.nav}>
            {["home", "soluciones", "contact", "pricing", "language"].map(
              (link, index) => (
                <div
                  key={index}
                  {...(link !== "soluciones"
                    ? { onClick: () => navigate(`/${link}`) }
                    : {})}
                  className={`${
                    location.pathname.slice(1) !== link
                      ? styles.disabledBtn
                      : ""
                  }`}
                >
                  {link === "soluciones" ? (
                    <div
                      className={styles.solucionesWrapper}
                      onClick={(e) => {
                        e.stopPropagation();
                        isMobile && setShowSolutions(true);
                        setMenuOpen(false);
                      }}
                    >
                      <span className={styles.solucionesHover}>
                        {t(`item${index + 1}`)}
                        <ArrowGray className={styles.icon} />
                      </span>
                      <div
                        className={`${styles.solutionsContainer} ${
                          showSolutions
                            ? styles.display
                            : isMobile
                              ? styles.none
                              : ""
                        }`}
                      >
                        <div className={styles.showGrid}>
                          <Solutions />
                        </div>
                      </div>
                    </div>
                  ) : link === "language" ? (
                    /* Si es "language" */
                    <div
                      className={`${styles.test} ${styles.languagecontainer}`}
                      onClick={(e) => {
                        e.stopPropagation();
                        setShowLanguageOptions((prev) => !prev); // Cambia el estado al hacer clic
                      }}
                    >
                      <span className={styles.languageHover}>
                        {t(`item${index + 1}`)}
                        <ArrowGray className={styles.icon} />
                      </span>
                      <div
                        className={`${styles.languageDropdown} ${showLanguageOptions && styles.showLanguageOptions}`}
                      >
                        {/* Aquí puedes agregar opciones de idioma */}
                        {languageFlags.map((item) => (
                          <div
                            key={item.code || item.value} // Usa "code" para idiomas y "value" para países
                            className={styles.dropdownItem}
                            onClick={() => {
                              handleLanguage(item.code)
                            }}
                          >
                            {item.flag}
                            {item.value}
                            {item.label}
                          </div>
                        ))}
                      </div>
                    </div>
                  ) : (
                    <div className={styles.test}>{t(`item${index + 1}`)}</div>
                  )}
                </div>
              )
            )}
          </div>

          {/* <div className={styles.flagContainer}>
            <img
              onClick={() => handleLanguage("en")}
              src={english_flag}
              alt="img"
              style={{
                width: 30,
                height: 30,
                cursor: "pointer",
                borderRadius: "8px",
              }}
            />
            <img
              onClick={() => handleLanguage("es")}
              src={spain_flag}
              alt="img"
              style={{
                width: 30,
                height: 30,
                cursor: "pointer",
                borderRadius: "8px",
              }}
            />
          </div> */}
        </div>

        {!user ? (
          <div className={styles.btnContainerNavbar}>
            <button
              className={`${styles.button} ${styles.buttonLogIn}`}
              onClick={() => navigate("/login")}
            >
              {t("logIn")}
            </button>
            <button
              className={styles.button}
              onClick={() => navigate("/freetrial")}
            >
              {t("button")}
            </button>
          </div>
        ) : (
          <div onClick={handleProfileClick} className={styles.profileContainer}>
            <div className={styles.profileText}>
              <p>{user?.nombre}</p>
              <span>{user?.role}</span>
            </div>
            {user?.profileImage && !imageError ? (
              <img
                className={styles.profileImage}
                src={user.profileImage}
                alt="Imagen de perfil del usuario"
                onError={() => setImageError(true)}
              />
            ) : (
              <div className={styles.initials}>
                {user?.nombre?.split(" ").map((word) => word[0] || "U")}
              </div>
            )}
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
