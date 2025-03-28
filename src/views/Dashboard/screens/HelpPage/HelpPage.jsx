import React, { useRef, useState } from "react";
import Navbar from "../../components/Navbar/Navbar";
import FooterLanding from "../../components/FooterLanding/FooterLanding";
import styles from "./HelpPage.module.css";
import { ReactComponent as HelpIcon } from "../../assets/HelpIcon.svg";
import KIcon from "../../assets/KIcon.svg";
import { ReactComponent as Arrow } from "../../assets/BlackDiagonalArrow.svg";
import { ReactComponent as SettingGreenIcon } from "../../assets/SettingGreenIcon.svg";
import { ReactComponent as TeamWithHearthGreenIcon } from "../../assets/TeamWithHearthGreenIcon.svg";
import { ReactComponent as GreenDotsAppIcon } from "../../assets/GreenDotsAppIcon.svg";
import { ReactComponent as GreenFolderIcon } from "../../assets/GreenFolderIcon.svg";
import { ReactComponent as ContactsGreenIcon } from "../../assets/ContactsGreenIcon.svg";
import { ReactComponent as AssetsGreenIcon } from "../../assets/AssetsGreenIcon.svg";
import { ReactComponent as TransactionsGreenIcon } from "../../assets/TransactionsGreenIcon.svg";
import { ReactComponent as ControlPanelGreenIcon } from "../../assets/ControlPanelGreenIcon.svg";
import { ReactComponent as SecurityGreenIcon } from "../../assets/SecurityGreenIcon.svg";
import useFocusShortcut from "../../../../utils/useFocusShortcut";
import SearchIconWithIcon from "../../components/SearchIconWithIcon/SearchIconWithIcon";
import TemplateArticleHelp from "./TemplateArticleHelp/TemplateArticleHelp";
import YourAccount from "./YourAccount/YourAccount";
import Team from "./Team/Team";
import App from "./Apps/Apps";
import DocumentManagement from "./DocumentManagement/DocumentManagement";
import ContactManagement from "./ContactManagement/ContactManagement";
import AssetManagement from "./AssetManagement/AssetManagement";
import Transactions from "./Transactions/Transactions";
import ControlPanel from "./ControlPanel/ControlPanel";
import Security from "./Security/Security";
const HelpPage = () => {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState(null);
  const searchInputRef = useRef();
  useFocusShortcut(searchInputRef, "k");
  const [isFocused, setIsFocused] = useState(false);
  const articles = [
    {
      icon: (
        <>
          <SettingGreenIcon />
        </>
      ),
      title: "Tu Cuenta",
      quantity: 5,
    },
    {
      icon: (
        <>
          <TeamWithHearthGreenIcon />
        </>
      ),
      title: "Equipo",
      quantity: 3,
    },
    {
      icon: (
        <>
          <GreenDotsAppIcon />
        </>
      ),
      title: "Apps",
      quantity: 3,
    },
    {
      icon: (
        <>
          <GreenFolderIcon />
        </>
      ),
      title: "Gestión Documental",
      quantity: 3,
    },
    {
      icon: (
        <>
          <ContactsGreenIcon />
        </>
      ),
      title: "Gestión de Contactos",
      quantity: 5,
    },
    {
      icon: (
        <>
          <AssetsGreenIcon />
        </>
      ),
      title: "Gestión de Activos",
      quantity: 5,
    },
    {
      icon: (
        <>
          <TransactionsGreenIcon />
        </>
      ),
      title: "Transacciones",
      quantity: 6,
    },
    {
      icon: (
        <>
          <ControlPanelGreenIcon />
        </>
      ),
      title: "Panel de Control",
      quantity: 3,
    },
    {
      icon: (
        <>
          <SecurityGreenIcon />
        </>
      ),
      title: "Seguridad",
      quantity: 3,
    },
  ];

  // Datos de categorías y artículos
  const categories = [
    {
      name: "Tu Cuenta",
      articles: [
        {
          title: "Plan actual y historial",
        },
        {
          title: "Idioma",
        },
        {
          title: "Divisa",
        },
        {
          title: "Chats",
        },
        {
          title: "Conexiones",
        },
      ],
    },
    {
      name: "Equipo",
      articles: [
        {
          title: "Acceso y permisos",
        },
        {
          title: "Configuracion sistema de fichaje y firma digital",
        },
        {
          title: "Fusionar Plan",
        },
      ],
    },
    {
      name: "Apps",
      articles: [
        {
          title: "Crea tus GPTs",
        },
        {
          title: "Automatiza",
        },
        {
          title: "Notificaciones",
        },
      ],
    },
    {
      name: "Gestión Documental",
      articles: [
        {
          title: "Subida de archivos",
        },
        {
          title: "Moverse entre carpetas",
        },
        {
          title: "Clasificación y conceptos",
        },
        {
          title: "Acciones rápidas",
        },
      ],
    },
    {
      name: "Gestión de Contactos",
      articles: [
        {
          title: "Registro y control de contactos",
        },
        {
          title: "Importa contactos",
        },
        {
          title: "Configuración y parámetros",
        },
        {
          title: "Exportar contactos",
        },
        {
          title: "Historial y trazabilidad",
        },
      ],
    },
    {
      name: "Gestión de Activos",
      articles: [
        {
          title: "Registro y control de activos",
        },
        {
          title: "Descuentos y Impuestos",
        },
        {
          title: "Configuración personalizada",
        },
        {
          title: "Exportar Activos",
        },
        {
          title: "Historial y  trazabilidad",
        },
      ],
    },
    {
      name: "Transacciones",
      articles: [
        {
          title: "Emisión y gestión de facturas",
        },
        {
          title: "Consultas en transacciones",
        },
        {
          title: "Aprobación de Documentos",
        },
        {
          title: "Estados en una transacción",
        },
        {
          title: "Automatización de Pagos y Domiciliaciones",
        },
        {
          title: "Reembolsos Stripe (en progreso)",
        },
      ],
    },
    {
      name: "Panel de Control",
      articles: [
        {
          title: "Monitoreo de KPIs",
        },
        {
          title: "Ingresos y gastos",
        },
        {
          title: "Gestión del sistema de fichaje",
        },
      ],
    },
    {
      name: "Seguridad",
      articles: [
        {
          title: "Cústodia de documentos",
        },
        {
          title: "Eliminar cuenta",
        },
        {
          title: "Recuperación de acceso y contraseña olvidada",
        },
      ],
    },
  ];
  // 🔍 Filtrar categorías y artículos según el `searchTerm`
  const filteredCategories = categories
    .map((category) => {
      const matchesCategory = category.name
        .toLowerCase()
        .includes(searchTerm.toLowerCase());

      const filteredArticles = category.articles.filter((article) =>
        article.title.toLowerCase().includes(searchTerm.toLowerCase())
      );

      // Si la categoría coincide, se devuelve con todos sus artículos
      // Si no, solo se devuelven los artículos filtrados (si hay alguno)
      if (matchesCategory) {
        return category;
      } else if (filteredArticles.length > 0) {
        return { ...category, articles: filteredArticles };
      }

      return null; // Si no coincide ni la categoría ni sus artículos, la excluye
    })
    .filter(Boolean); // Filtra las categorías nulas

  const selectedCategoryData = categories.find(
    (category) => category.name === selectedCategory
  );

  const categoryComponents = {
    "Tu Cuenta": <YourAccount setSelectedCategory={setSelectedCategory}/>,
    Equipo: <Team setSelectedCategory={setSelectedCategory}/>,
    Apps: <App setSelectedCategory={setSelectedCategory}/>,
    "Gestión Documental": <DocumentManagement setSelectedCategory={setSelectedCategory}/>,
    "Gestión de Contactos": <ContactManagement setSelectedCategory={setSelectedCategory}/>,
    "Gestión de Activos": <AssetManagement setSelectedCategory={setSelectedCategory}/>,
    Transacciones: <Transactions setSelectedCategory={setSelectedCategory}/>,
    "Panel de Control": <ControlPanel setSelectedCategory={setSelectedCategory}/>,
    Seguridad: <Security setSelectedCategory={setSelectedCategory}/>,
  };

  return (
    <div className={styles.HelpPage}>
      <Navbar />
      <div className={styles.HelpPageContent}>
        <h2>
          <HelpIcon /> Centro de Ayuda
        </h2>

        <div className={styles.searchArticleContainer}>
          <h3>¿Cómo podemos ayudar?</h3>
          <p>
            Aquí encontrarás información detallada para la adopción de
            FacturaGPT.
          </p>
          <div className={styles.inputContainer}>
            <SearchIconWithIcon
              ref={searchInputRef}
              searchTerm={searchTerm}
              setSearchTerm={setSearchTerm}
              classNameIconRight={styles.searchContainerL}
              placeholder="Buscar artículos..."
              onFocusP={() => setIsFocused(true)}
              onBlurP={() => setIsFocused(false)}
            >
              <img
                src={KIcon}
                alt="filterIcon"
                className={styles.searchContainerIcon}
              />
            </SearchIconWithIcon>
        {searchTerm && isFocused && filteredCategories.length > 0 && (
          <div className={styles.recomendQuestions}>
            {filteredCategories.map((category, index) => (
              <div key={index} className={styles.recommendationItem}>
                {category.articles.map((article, articleIndex) => (
                  <div
                    key={articleIndex}
                    onMouseDown={() => setSelectedCategory(category.name)} // Ahora solo guardamos el nombre
                    className={styles.articleItem}
                  >
                    <div>
                    <p>
                      <strong>{category.name}</strong> 
                    </p>
                    <span>{article.title}</span>
                    </div>
                    <Arrow />
                  </div>
                ))}
              </div>
            ))}
          </div>
        )}
          </div>
        </div>
        {!selectedCategory ? (
          <div className={styles.articlesContainer}>
            {articles.map((article, index) => (
              <div key={index} className={styles.articleCard} onMouseDown={() => setSelectedCategory(article.title)} >
                <div className={styles.articleIcon}>{article.icon}</div>
                <h4>{article.title}</h4>
                <p>{article.quantity} artículos</p>
              </div>
            ))}
          </div>
        ) : (
          categoryComponents[selectedCategory] || <p>Categoría no encontrada</p>
        )}
      </div>
      <FooterLanding />
    </div>
  );
};

export default HelpPage;
