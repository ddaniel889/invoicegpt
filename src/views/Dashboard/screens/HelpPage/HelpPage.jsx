import React, { useEffect, useRef, useState, useMemo } from "react";
import html2pdf from "html2pdf.js";
import Navbar from "../../components/Navbar/Navbar";
import FooterLanding from "../../components/FooterLanding/FooterLanding";
import styles from "./HelpPage.module.css";
import { ReactComponent as HelpIcon } from "../../assets/HelpIcon.svg";
import KIcon from "../../assets/KIcon.svg";
import { ReactComponent as Arrow } from "../../assets/BlackDiagonalArrow.svg";
import { ReactComponent as ControlPanelIcon } from "../../assets/ControlPanelIcon.svg";
import { ReactComponent as WebNewsOportunityIcon } from "../../assets/WebNewsOportunityIcon.svg";
import { ReactComponent as IconSettings } from "../../assets/IconSettings.svg";
import { ReactComponent as BlackProfileIcon } from "../../assets/BlackProfileIcon.svg";
import { ReactComponent as ManagementIcon } from "../../assets/ManagementIcon.svg";
import { ReactComponent as SpeechAndAccesibilityIcon } from "../../assets/SpeechAndAccesibilityIcon.svg";
import { ReactComponent as CubeIcon } from "../../assets/CubeIcon.svg";
import { ReactComponent as InviteMembersIcon } from "../../assets/InviteMembersIcon.svg";
import { ReactComponent as AppsMOdelAndLanguage } from "../../assets/AppsMOdelAndLanguage.svg";
import { ReactComponent as DataControlHelpIcon } from "../../assets/DataControlHelpIcon.svg";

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
import AllCategoryList from "./AllCategoryList/AllCategoryList";
import { useIntersectionObserver } from "../../../../hooks/useIntersectionObserver";
const HelpPage = () => {
  const { t } = useTranslation(["helpPage", "ChatView"]);
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState(null);
  const searchInputRef = useRef();
  const { categoryId } = useParams();
  const navigate = useNavigate();
  useFocusShortcut(searchInputRef, "k");
  const [isFocused, setIsFocused] = useState(false);
  const pdfRef = useRef(null);
 const [activeSection, setActiveSection] = useState("");

  const pageAdmin = useMemo(() => {
    if (location.pathname.includes('/admin')) {
      return true;
    }
    return false;
  })
 
  const baseHelpPath = pageAdmin ? "/admin/help" : "/help";

  const UpdateHelpCategory = (category) => {
    console.log("CATEGORY", category);

    setSelectedCategory(category);
    navigate(`/help/${category}`);
  }


 const articles = [
  {
    key: "firstSteeps",
    icon: <Rocket />,
    title: t("firstSteeps"),
    quantity: 3,
  },
  {
    key: "yourAccount",
    icon: <Account />,
    title: t("yourAccount"),
    quantity: 5,
  },
  {
    key: "tables",
    icon: <Bd />,
    title: t("tables"),
    quantity: 3,
  },
  {
    key: "automatize",
    icon: <Workflows />,
    title: t("automatize"),
    quantity: 3,
  },
  {
    key: "agents",
    icon: <Agent />,
    title: t("agents"),
    quantity: 5,
  },
  {
    key: "docs",
    icon: <ClipPath />,
    title: t("docs"),
    quantity: 5,
  },
  {
    key: "activity",
    icon: <ButtonIcon />,
    title: t("activity"),
    quantity: 6,
  },
  {
    key: "comunity",
    icon: <Vector />,
    title: t("comunity"),
    quantity: 3,
  },
  {
    key: "security",
    icon: <SecurityIcon />,
    title: t("security"),
    quantity: 3,
  },
  {
    key: "subscription",
    icon: <Star />,
    title: t("subscription"),
    quantity: 3,
  },
];
  const handleScrollTo = (id) => {
   
    const element = document.getElementById(id);
    if (element) {
      
      const offset = -100;
      const elementPosition = element.getBoundingClientRect().top;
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
        { title: t("controlPanel"), id: "controlPanel", icon: <ControlPanelIcon /> },
        { title: t('news_and_opportunities'), id: "news_and_opportunities", icon: <WebNewsOportunityIcon /> },
        { title: t("access_to_settings"), id: "access_to_settings" },
        { title: t("general_settings"), id: "general_settings", icon: <IconSettings /> },
        { title: t("account_profile"), id: "account_profile", icon: <BlackProfileIcon /> },
        { title: t("device_session_management"), id: "device_session_management", icon: <ManagementIcon /> },
        { title: t("speech_and_accessibility"), id: "speech_and_accessibility", icon: <SpeechAndAccesibilityIcon /> },
        { title: t("workspaces"), id: "workspaces", icon: <CubeIcon /> },
        { title: t("invite_team_roles_access"), id: "invite_team_roles_access", icon: <InviteMembersIcon /> },
        { title: t("connected_apps_llms"), id: "connected_apps_llms", icon: <AppsMOdelAndLanguage /> },
        { title: t("data_control"), id: "data_control", icon: <DataControlHelpIcon /> },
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
      id: "tables",
      name: t("tables"),
      articles: [
        { title: t("accessPermissions"), id: "accessPermissions" },
        { title: t("limits_by_plan"), id: "limits_by_plan" },
        { title: t("table_types_and_use_cases"), id: "table_types_and_use_cases" },
        { title: t("what_you_can_do_in_tables"), id: "what_you_can_do_in_tables" },
        { title: t("create_new_table_step_by_step"), id: "create_new_table_step_by_step" },
        { title: t("contacts"), id: "contacts" },
        { title: t("assets"), id: "assets" },
        { title: t("table_visibility"), id: "table_visibility" },
        { title: t("import_export_data"), id: "import_export_data" },
        { title: t("data_table_relationships"), id: "data_table_relationships" },
        { title: t("advanced_functions_with_ia_and_best_practices"), id: "advanced_functions_with_ia_and_best_practices" },
      ],
    },
    {
      id: "automatize",
      name: t("automatize"),
      articles: [
        { title: t("what_are_automations"), id: "what_are_automations" },
        { title: t("how_to_access_automations"), id: "how_to_access_automations" },
        { title: t("glossary"), id: "glossary" },
        { title: t("how_to_configure_automation"), id: "how_to_configure_automation" },
        { title: t("external_app_integration"), id: "external_app_integration" },
        { title: t("automation_management"), id: "automation_management" },
        { title: t("automate_from_agent_conversations"), id: "automate_from_agent_conversations" },
        { title: t("common_errors_and_optimization_tips"), id: "common_errors_and_optimization_tips" },
        { title: t("practical_examples"), id: "practical_examples" },
      ],
    },
    {
      id: "agents",
      name: t("agents"),
      articles: [
        { title: t("what_are_agents"), id: "what_are_agents" },
        { title: t("available_capabilities"), id: "available_capabilities" },
        { title: t("send_read_voice_messages"), id: "send_read_voice_messages" },
        { title: t("agent_general_vs_custom"), id: "agent_general_vs_custom" },
        { title: t("share_and_monetize_agents"), id: "share_and_monetize_agents" },
        { title: t("create_and_configure_agent"), id: "create_and_configure_agent" },
        { title: t("temperature_and_tone_settings"), id: "temperature_and_tone_settings" },
        { title: t("programmed_responses"), id: "programmed_responses" },
        { title: t("upload_and_scraping"), id: "upload_and_scraping" },
        { title: t("voice_and_accessibility"), id: "voice_and_accessibility" },
        { title: t("visibility_share_publish"), id: "visibility_share_publish" },
        { title: t("best_practices_prompts"), id: "best_practices_prompts" }
      ],
    },
    {
      id: "docs",
      name: t("docs"),
      articles: [
        { title: t("what_is_documents_section"), id: "what_is_documents_section" },
        { title: t("ways_to_work_with_documents"), id: "ways_to_work_with_documents" },
        { title: t("supported_file_types"), id: "supported_file_types" },
        { title: t("folder_structure_navigation"), id: "folder_structure_navigation" },
        { title: t("advanced_filters"), id: "advanced_filters" },
        { title: t("document_overview"), id: "document_overview" },
        { title: t("data_extraction"), id: "data_extraction" },
        { title: t("document_states_and_approval"), id: "document_states_and_approval" },
        { title: t("add_annotation"), id: "add_annotation" },
        { title: t("send_document_by_email"), id: "send_document_by_email" },
        { title: t("create_billable_documents"), id: "create_billable_documents" },
        { title: t("document_security_traceability"), id: "document_security_traceability" },
      ],
    },
    {
      id: "activity",
      name: t("activity"),
      articles: [
        { title: t("What_is_system_activity"), id: "What_is_system_activity" },
        { title: t("activity_agenda"), id: "activity_agenda" },
        { title: t("activity_recorded"), id: "activity_recorded" },
        { title: t("notification_types"), id: "notification_types" },
        { title: t("reception_options"), id: "reception_options" },
        { title: t("usage_recommendations"), id: "usage_recommendations" },
      ],
    },
    {
      id: "comunity",
      name: t("comunity"),
      articles: [
        { title: t("what_is_community"), id: "what_is_community" },
        { title: t("explore_all_resources"), id: "explore_all_resources" },
        { title: t("usage_metrics_and_ratings"), id: "usage_metrics_and_ratings" },
        { title: t("publish_any_resource_step_by_step"), id: "publish_any_resource_step_by_step" },
        { title: t("publish_and_monetize_resources"), id: "publish_and_monetize_resources" },
        { title: t("community_recommendations"), id: "community_recommendations" },
      ],
    },
    {
      id: "security",
      name: t("security"),
      articles: [
        { title: t("account_security"), id: "account_security" },
        { title: t("reset_password"), id: "reset_password" },
        { title: t("logout"), id: "logout" },
        { title: t("workspace_and_table_security"), id: "workspace_and_table_security" },
        { title: t("agent_security"), id: "agent_security" },
        { title: t("document_custody"), id: "document_custody" },
        { title: t("payment_methods_and_bank_data"), id: "payment_methods_and_bank_data" },
        { title: t("delete_account"), id: "delete_account" },
        { title: t("privacy_and_data_storage_policy"), id: "privacy_and_data_storage_policy" },
        { title: t("security_recommendations"), id: "security_recommendations" },
      ],
    },
    {
      id: "subscription",
      name: t("subscription"),
      articles: [
        { title: t("manage_from_settings_subscription"), id: "manage_from_settings_subscription" },
        { title: t("plan_types"), id: "plan_types" },
        { title: t("ia_token_management"), id: "ia_token_management" },
        { title: t("billing_and_payment_methods"), id: "billing_and_payment_methods" },
        { title: t("plan_changes_and_cancellations"), id: "plan_changes_and_cancellations" },
        { title: t("support_and_commercial_contact"), id: "support_and_commercial_contact" },
        { title: t("current_plan"), id: "current_plan" },
        { title: t("subscription_history"), id: "subscription_history" },
        { title: t("spending_limit"), id: "spending_limit" },
        { title: t("invitation_codes"), id: "invitation_codes" },
        { title: t("usage_tips"), id: "usage_tips" },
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

 const currentCategory = categories.find(cat => cat.id === selectedCategory);
  
const getCategoryComponent = () => {
  if (!selectedCategory) {
    return <p>{t("categoryNotFound")}</p>;
  }
  switch (selectedCategory) {
    case 'firstSteeps':
      return (
        <FirstSteeps
          setSelectedCategory={setSelectedCategory}
          setSelectedSubCategory={selectedSubCategory}
          articles={articles}
          registerSectionRef={registerRef}
        />
      );

    case 'yourAccount':
      return (
        <YourAccount
          setSelectedCategory={setSelectedCategory}
          setSelectedSubCategory={selectedSubCategory}
          articles={articles}
          registerSectionRef={registerRef}
        />
      );

    case 'tables':
      return (
        <Table
          setSelectedCategory={setSelectedCategory}
          setSelectedSubCategory={selectedSubCategory}
          articles={articles}
          registerSectionRef={registerRef}
        />
      );

    case 'automatize':
      return (
        <DocumentManagement
          setSelectedCategory={setSelectedCategory}
          setSelectedSubCategory={selectedSubCategory}
          articles={articles}
          registerSectionRef={registerRef}
        />
      );

    case 'agents':
      return (
        <ContactManagement
          setSelectedCategory={setSelectedCategory}
          setSelectedSubCategory={selectedSubCategory}
          articles={articles}
          registerSectionRef={registerRef}
        />
      );

    case 'docs':
      return (
        <AssetManagement
          setSelectedCategory={setSelectedCategory}
          setSelectedSubCategory={selectedSubCategory}
          articles={articles}
          registerSectionRef={registerRef}
        />
      );

    case 'activity':
      return (
        <Transactions
          setSelectedCategory={setSelectedCategory}
          setSelectedSubCategory={selectedSubCategory}
          articles={articles}
          registerSectionRef={registerRef}
        />
      );

    case 'comunity':
      return (
        <ControlPanel
          setSelectedCategory={setSelectedCategory}
          setSelectedSubCategory={selectedSubCategory}
          articles={articles}
          registerSectionRef={registerRef}
        />
      );

    case 'security':
      return (
        <Security
          setSelectedCategory={setSelectedCategory}
          setSelectedSubCategory={selectedSubCategory}
          articles={articles}
          registerSectionRef={registerRef}
        />
      );

    case 'subscription':
      return (
        <Subscription
          setSelectedCategory={setSelectedCategory}
          setSelectedSubCategory={selectedSubCategory}
          articles={articles}
          registerSectionRef={registerRef}
        />
      );

    default:
      return <p>{t("categoryNotFound")}</p>;
  }
};
useEffect(() => {
  console.log('[HelpPage] activeSection actualizado:', activeSection);
}, [activeSection]);
const articleIds = useMemo(() => {
    return currentCategory?.articles.map(a => a.id) || [];
  }, [currentCategory]);

  const { registerRef } = useIntersectionObserver({
    articleIds,
    onIntersect: setActiveSection,
  });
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
        ?.slice(translationId?.length - 3, translationId?.length), 'GPT')
        ?.toUpperCase() || t("ChatView:facturaGPT")} - ${t('helpCenter')}`;
    }, []
  )
  const selectedCategoryData = categories.find(cat => cat.id === selectedCategory);
  const selectedArticle = articles.find(
    article => article.title === selectedCategoryData?.name
  );

  const handlePrint = async () => {
    try {
      const node = pdfRef.current;
      if (!node) return;

      const printWindow = window.open('', 'PRINT', 'height=842,width=595');
      if (!printWindow) return;

      const headHtml = document.head ? document.head.innerHTML : '';
      // Ensure visibility in print window (override hidden styles)
      const printableHtml = node.outerHTML
        .replace(/display:\s*none/gi, 'display: block')
        .replace(/visibility:\s*hidden/gi, 'visibility: visible')
        .replace(/opacity:\s*0(\s*;)?/gi, 'opacity: 1$1');

      printWindow.document.open();
      printWindow.document.write(`<!doctype html><html><head><meta charset="utf-8" /><meta name="viewport" content="width=device-width, initial-scale=1" /><base href="${window.location.origin}">${headHtml}<style>
        @page { margin: 10mm; }
        @media print {
          html, body { -webkit-print-color-adjust: exact; print-color-adjust: exact; }
          svg, img { image-rendering: optimizeQuality; }
        }
      </style></head><body>${printableHtml}</body></html>`);
      printWindow.document.close();

      // Wait for resources
      await new Promise((resolve) => setTimeout(resolve, 500));
      printWindow.focus();
      printWindow.print();
      setTimeout(() => {
        try { printWindow.close(); } catch (_) {}
      }, 500);
    } catch (err) {
      console.error('Error while printing:', err);
    }
  };

const [progress, setProgress] = useState(0); // 0% a 100%
const contentRef = useRef(null);


useEffect(() => {
  if (!selectedCategory || !contentRef.current) {
    setProgress(0);
    return;
  }

  const currentCategory = categories.find(cat => cat.id === selectedCategory);
  if (!currentCategory) return;

  const articleIds = currentCategory.articles.map(a => a.id);
  const firstId = articleIds[0];
  const lastId = articleIds[articleIds.length - 1];

  let cleanupScroll = () => {};

  const waitForElements = () => {
    const firstElement = document.getElementById(firstId);
    const lastElement = document.getElementById(lastId);

    if (!firstElement || !lastElement) {
      // Vuelve a intentar en el próximo frame
      requestAnimationFrame(waitForElements);
      return;
    }

 
    const handleScroll = () => {
      const scrollTop = window.scrollY;
      const windowHeight = window.innerHeight;

      const firstRect = firstElement.getBoundingClientRect();
      const lastRect = lastElement.getBoundingClientRect();

      const firstTop = firstRect.top + scrollTop;
      const lastTop = lastRect.top + scrollTop;
      const totalHeight = lastTop - firstTop + lastRect.height;

      let progress = 0;
      if (totalHeight > 0) {
        const userPosition = scrollTop + windowHeight / 2;
        progress = (userPosition - firstTop) / totalHeight;
        progress = Math.max(0, Math.min(1, progress));
      }

      setProgress(progress * 100);
    };

    // Ejecuta una vez y añade listener
    handleScroll();
    window.addEventListener("scroll", handleScroll);

    // Función de limpieza
    cleanupScroll = () => {
      window.removeEventListener("scroll", handleScroll);
    };
  };

  // Inicia la espera
  requestAnimationFrame(waitForElements);

  // Cleanup
  return () => {
    cleanupScroll();
  };
}, [selectedCategory, categories]);

  return (
    <div className={styles.HelpPage}>
      {!pageAdmin && <Navbar />}
      <div className={styles.HelpPageContent} >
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
                          setTimeout(() => {
                            handleScrollTo(article.id);
                          }, 100);
                        }}
                        className={styles.articleItem}
                      >
                        <div>
                        {article.id}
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
    
              <button
                type="button"
                onClick={() => handlePrint()}
              >
                Imprimir/Guardar PDF (nativo)
              </button>
          {/* <div onClick={handleDownload}>
            download here
          </div> */}
          <div
            ref={pdfRef}
            style={{
              // Keep it in the DOM for native print, but hide visually when not downloading
              // visibility: `${!isDownloading ? "hidden" : "visible"}`,
              // position: 'relative'
              display: 'none'
            }}
          >
            <AllCategoryList
              // ref={pdfRef}
              setSelectedCategory={setSelectedCategory}
            />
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
            <HelpCategory category={selectedCategory} updateCategory={UpdateHelpCategory} />
            <div className={styles.categoryArticles} ref={contentRef}>
                {getCategoryComponent()}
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
              activeSubcategoryFromScroll={activeSection}
              progress={progress}
            />
          </div>
        )}
      </div>
      {!pageAdmin && <FooterLanding />}
    </div>
  );
};

export default HelpPage;
