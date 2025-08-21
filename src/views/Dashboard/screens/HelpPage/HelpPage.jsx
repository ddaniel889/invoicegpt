import React, { useEffect, useRef, useState, useMemo } from "react";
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
import { ReactComponent as Rocket } from "../../assets/Rocket.svg";
import { ReactComponent as Account } from "../../assets/account.svg";
import { ReactComponent as Bd } from "../../assets/bd.svg";
import { ReactComponent as Workflows } from "../../assets/code-pull-req.svg";
import { ReactComponent as Agent } from "../../assets/Frame.svg";
import { ReactComponent as ClipPath } from "../../assets/Clippathgroup.svg";
import { ReactComponent as ButtonIcon } from "../../assets/buttonicon.svg";
import { ReactComponent as Vector } from "../../assets/Vector.svg";
import { ReactComponent as SecurityIcon } from "../../assets/Security.svg";
import { ReactComponent as Star } from "../../assets/star-alt.svg";
import useFocusShortcut from "../../../../utils/useFocusShortcut";
import SearchIconWithIcon from "../../components/SearchIconWithIcon/SearchIconWithIcon";
import TemplateArticleHelp from "./TemplateArticleHelp/TemplateArticleHelp";
import YourAccount from "./YourAccount/YourAccount";
import Team from "./Team/Team";
import Table from "./Table/Table";
import DocumentManagement from "./DocumentManagement/DocumentManagement";
import ContactManagement from "./ContactManagement/ContactManagement";
import AssetManagement from "./AssetManagement/AssetManagement";
import Transactions from "./Transactions/Transactions";
import ControlPanel from "./ControlPanel/ControlPanel";
import Security from "./Security/Security";
import { useTranslation } from "react-i18next";
import { useNavigate, useParams } from "react-router-dom";
import HelpCategory from "./HelpCategory/HelpCategory";
import { Frame, Subscript } from "lucide-react";
import FirstSteeps from "./FirstSteeps/FirstSteeps";
import SubcategoriesList from "./SubcategoriesList/SubcategoriesList";
import Subscription from "./Subscription/Subscription";

const HelpPage = () => {
  const { t } = useTranslation(["helpPage", "ChatView"]);
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState(null);
  const searchInputRef = useRef();
  const { categoryId } = useParams();
  const navigate = useNavigate();
  useFocusShortcut(searchInputRef, "k");
  const [isFocused, setIsFocused] = useState(false);

  const pageAdmin = useMemo(() => {
    if(location.pathname.includes('/admin')){
      return true;
    }
    return false;
  })
  
  const baseHelpPath = pageAdmin ? "/admin/help" : "/help";
  
  const UpdateHelpCategory = (category) => {
    setSelectedCategory(category);
    navigate(`/help/${category}`);
  }

  
  const articles = [
    
    {
      icon: (
        <>
          <Rocket />
        </>
      ),
      title: t("firstSteeps"),
      quantity: 3,
    },
    {
      icon: (
        <>
          <Account />
        </>
      ),
      title: t("yourAccount"),
      quantity: 5,
    },
    {
      icon: (
        <>
          <Bd />
        </>
      ),
      title: t("Apps"),
      quantity: 3,
    },
    {
      icon: (
        <>
          <Workflows />
        </>
      ),
      title: t("documentManagement"),
      quantity: 3,
    },
    {
      icon: (
        <>
          <Agent />
        </>
      ),
      title: t("contactManagement"),
      quantity: 5,
    },
    {
      icon: (
        <>
          <ClipPath />
        </>
      ),
      title: t("assetManagement"),
      quantity: 5,
    },
    {
      icon: (
        <>
          <ButtonIcon />
        </>
      ),
      title: t("transactions"),
      quantity: 6,
    },
    {
      icon: (
        <>
          <Vector />
        </>
      ),
      title: t("controlPanel"),
      quantity: 3,
    },
    {
      icon: (
        <>
          <SecurityIcon />
        </>
      ),
      title: t("security"),
      quantity: 3,
    },
    {
      icon: (
        <>
          <Star />
        </>
      ),
      title: t("subscription"),
      quantity: 3,
    },
  ];
  const handleScrollTo = (id) => {
  const element = document.getElementById(id);
  if (element) {
    const offset = -100; // Subir 5px
    const elementPosition = element.getBoundingClientRect().top; // Posición del elemento respecto al viewport
    const offsetPosition = elementPosition + window.pageYOffset + offset;

    window.scrollTo({
      top: offsetPosition,
      behavior: "smooth",
    });
  }
};
  const categories = [
    {
      id: "yourAccount",
      name: t("yourAccount"),
      articles: [
        { title: t("generalSettings"),id: "generalSettings" },
        { title: t('profileSettings'), id: "profileSettings" },
        { title: t("device") , id: "device" },
        { title: t("speech") , id: "speech" },
        { title: t("actualPlan") , id: "actualPlan" },
        { title: t("Workspace"), id: "Workspace" },
        { title: t("teamRolsAndAccess"), id: "teamRolsAndAccess" },
        { title: t("invite"), id: "invite" },
        { title: t("DataControls"), id: "DataControls" },
        { title: t("apps"), id: "apps" },
        { title: t("controlPanel"), id: "controlPanel" },
        { title: t("nowwhat"), id: "nowwhat" },
      ],
    },
    {
      id: "firstSteeps",
      name: t("firstSteeps"),
      articles: [
        { title: t("whatIsFacturaGPT"), id: "whatIsFacturaGPT" },
        { title: t('navigation_menu_title'), id: "sessionsKeyNavbar" },
        { title: t("register_steps_title"), id: "registerSteeptoSteep" },
        { title: t("first_token_activation"), id: "first_token_activation" },
        { title: t("workspace_creation_title"), id: "workspace_creation_title" },
        { title: t("upload_first_document_title"), id: "upload_first_document_title" },
        { title: t("automate_first_flow_title"), id: "automate_first_flow_title" },
        { title: t("activate_first_agent_title"), id: "activate_first_agent_title" },
        { title: t("useCases"), id: "useCases" },
        { title: t("quick_glossary_and_shortcuts"), id: "quick_glossary_and_shortcuts" },
      ],
    },
    {
      id: "Apps",
      name: t("Apps"),
      articles: [
        { title: t("createYourGPTs"), id: "createYourGPTs" },
        { title: t("automate"), id: "automate" },
        { title: t("notifications"), id: "notifications" },
      ],
    },
    {
      id: "documentManagement",
      name: t("documentManagement"),
      articles: [
        { title: t("fileUpload"), id: "fileUpload" },
        { title: t("navigateFolders"), id: "navigateFolders" },
        { title: t("classificationConcepts"), id: "classificationConcepts" },
        { title: t("quickActions"), id: "quickActions" },
      ],
    },
    {
      id: "contactManagement",
      name: t("contactManagement"),
      articles: [
        { title: t("contactRegistrationControl"), id: "contactRegistrationControl" },
        { title: t("importContacts"), id: "importContacts" },
        { title: t("settingsParameters"), id: "settingsParameters" },
        { title: t("exportContacts"), id: "exportContacts" },
        { title: t("historyTraceability"), id: "historyTraceability" },
      ],
    },
    {
      id: "assetManagement",
      name: t("assetManagement"),
      articles: [
        { title: t("assetRegistrationControl"), id: "assetRegistrationControl" },
        { title: t("discountsTaxes"), id: "discountsTaxes" },
        { title: t("customSettings"), id: "customSettings" },
        { title: t("exportAssets"), id: "exportAssets" },
        { title: t("historyTraceability"), id: "historyTraceability" },
      ],
    },
    {
      id: "transactions",
      name: t("transactions"),
      articles: [
        { title: t("invoiceManagement"), id: "invoiceManagement" },
        { title: t("transactionQueries"), id: "transactionQueries" },
        { title: t("documentApproval"), id: "documentApproval" },
        { title: t("transactionStatuses"), id: "transactionStatuses" },
        { title: t("paymentAutomation"), id: "paymentAutomation" },
        { title: t("stripeRefundsInProgress"), id: "stripeRefundsInProgress" },
      ],
    },
    {
      id: "controlPanel",
      name: t("controlPanel"),
      articles: [
        { title: t("kpiMonitoring"), id: "kpiMonitoring" },
        { title: t("incomeExpenses"), id: "incomeExpenses" },
        { title: t("timeTrackingManagement"), id: "timeTrackingManagement" },
      ],
    },
    {
      id: "security",
      name: t("security"),
      articles: [
        { title: t("documentCustody"), id: "documentCustody" },
        { title: t("deleteAccount"), id: "deleteAccount" },
        { title: t("passwordRecovery"), id: "passwordRecovery" },
      ],
    },
    {
      id: "subscription",
      name: t("subscription"),
      articles: [
        { title: t("documentCustody"), id: "documentCustody" },
        { title: t("deleteAccount"), id: "deleteAccount" },
        { title: t("passwordRecovery"), id: "passwordRecovery" },
      ],
    },
  ];

  const filteredCategories = categories
    .map((category) => {
      const matchesCategory = category.name
        .toLowerCase()
        .includes(searchTerm.toLowerCase());

      const filteredArticles = category.articles.filter((article) =>
        article.title.toLowerCase().includes(searchTerm.toLowerCase())
      );

      if (matchesCategory) {
        return category;
      } else if (filteredArticles.length > 0) {
        return { ...category, articles: filteredArticles };
      }

      return null; 
    })
    .filter(Boolean); 
const [selectedSubCategory, setSelectedSubCategory] = useState(null);
  const SelectedSubCategory = (subcategory) => {
    setSelectedSubCategory(subcategory);
  }
  const categoryComponents = {
    firstSteeps: <FirstSteeps setSelectedCategory={setSelectedCategory} setSelectedSubCategory={selectedSubCategory} />,
    yourAccount: <YourAccount setSelectedCategory={setSelectedCategory} setSelectedSubCategory={selectedSubCategory}/>,
    tables: <Table setSelectedCategory={setSelectedCategory} setSelectedSubCategory={selectedSubCategory}/>,
    workflows: (
      <DocumentManagement setSelectedCategory={setSelectedCategory} setSelectedSubCategory={selectedSubCategory}/>
    ),
    agents: (
      <ContactManagement setSelectedCategory={setSelectedCategory} setSelectedSubCategory={selectedSubCategory}/>
    ),
    docs: (
      <AssetManagement setSelectedCategory={setSelectedCategory} setSelectedSubCategory={selectedSubCategory}/>
    ),
    activity: <Transactions setSelectedCategory={setSelectedCategory} setSelectedSubCategory={selectedSubCategory} />,
    comunity: <ControlPanel setSelectedCategory={setSelectedCategory} setSelectedSubCategory={selectedSubCategory} />,
    security: <Security setSelectedCategory={setSelectedCategory} setSelectedSubCategory={selectedSubCategory}/>,
    subscription: <Subscription setSelectedCategory={setSelectedCategory} setSelectedSubCategory={selectedSubCategory}/>,
  };

  useEffect(() => {
    if (!categoryId) return;

    const matched = categories.find(
      (cat) => cat.id.toLowerCase() === categoryId.toLowerCase()
    );

    if (matched) {
      setSelectedCategory(matched.id);
    }
  }, [categoryId]);
  React.useEffect(
    () => {
      const translationId = localStorage.getItem("translationId");
      document.title = `${translationId?.replace(translationId
          ?.slice(translationId?.length - 3, translationId?.length),'GPT')
          ?.toUpperCase() || t("ChatView:facturaGPT")} - ${t('helpCenter')}`;
    },[]
  )
  const selectedCategoryData = categories.find(cat => cat.id === selectedCategory);
  const selectedArticle = articles.find(
    article => article.title === selectedCategoryData?.name
  );
  
  return (
    <div className={styles.HelpPage}>
      {!pageAdmin && <Navbar />}
      <div className={styles.HelpPageContent}>
        <h2>
          <HelpIcon /> {t("helpCenter")}
        </h2>
        <div className={styles.searchArticleContainer}>
          <h3>{t("howCanWeHelp")}</h3>
          <p>{t("detailedInfo")}</p>
          <div className={styles.inputContainer}>
            <SearchIconWithIcon
              ref={searchInputRef}
              searchTerm={searchTerm}
              setSearchTerm={setSearchTerm}
              classNameIconRight={styles.searchContainerL}
              placeholder={t("searchPlaceholder")}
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
                      onMouseDown={() => {
                        navigate(`${baseHelpPath}/${category.id}`);
                        setSelectedCategory(category.id);
                        // 👇 Aquí va el setTimeout con handleScrollTo
                        setTimeout(() => {
                          handleScrollTo(article.id);
                        }, 100);
                      }}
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
            {articles.map((article, index) => {
              const category = categories.find(
                (cat) => cat.name === article.title
              );
              return (
                <div
                  key={index}
                  className={styles.articleCard}
                  onMouseDown={() => {
                    navigate(`${baseHelpPath}/${category.id}`);
                    setSelectedCategory(category.id);
                  }}
                >
                  <div className={styles.articleIcon}>{article.icon}</div>
                  <h4>{article.title}</h4>
                  <p>
                    {article.quantity} {t("articles")}
                  </p>
                </div>
              );
            })}
          </div>
        ) : (
          <div className={styles.selectedCategoryContainer}>
            <HelpCategory category={selectedCategory} updateCategory={UpdateHelpCategory}/>
            <div className={styles.categoryArticles}>
              {categoryComponents[selectedCategory] || <p>{t("categoryNotFound")}</p>}
            </div>
            <SubcategoriesList 
              subcategories={categories.find(cat => cat.id === selectedCategory)?.articles || []}
              onSelectSubCategory={SelectedSubCategory}
              selectedCategoryName={categories.find(cat => cat.id === selectedCategory)?.name || ""}
              article={articles.find(article => article.title === categories.find(cat => cat.id === selectedCategory)?.name)}
              icon={selectedArticle?.icon} 
              selectedCategory={selectedCategory}
              setSelectedCategory={setSelectedCategory}
              handleScrollTo={handleScrollTo}
            />
          </div>
        )}
      </div>
      {!pageAdmin && <FooterLanding />}
    </div>
  );
};

export default HelpPage;
