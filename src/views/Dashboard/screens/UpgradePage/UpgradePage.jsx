import React, { useEffect, useRef, useState } from "react";
import Navbar from "../../components/Navbar/Navbar";
import FooterLanding from "../../components/FooterLanding/FooterLanding";
import styles from "./UpgradePage.module.css";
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
import { useTranslation } from "react-i18next";
import { useNavigate, useParams } from "react-router-dom";
import { useDispatch } from "react-redux";
import { upgradeNote, getUpgradeNotes, deleteUpgradeNote } from "../../../../actions/user";


const HelpPage = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const { t } = useTranslation(["helpPage", "ChatView"]);
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState(null);
  const searchInputRef = useRef();
  const { categoryId } = useParams();
  useFocusShortcut(searchInputRef, "k");
  const [isFocused, setIsFocused] = useState(false);

  const articles = [
    {
      icon: (
        <>
          <SettingGreenIcon />
        </>
      ),
      title: t("yourAccount"),
      quantity: 5,
    },
    {
      icon: (
        <>
          <TeamWithHearthGreenIcon />
        </>
      ),
      title: t("team"),
      quantity: 3,
    },
    {
      icon: (
        <>
          <GreenDotsAppIcon />
        </>
      ),
      title: t("Apps"),
      quantity: 3,
    },

  ];

  const categories = [
    {
      id: "yourAccount",
      name: t("yourAccount"),
      articles: [
        { title: t("currentPlanHistory") },
        { title: t("language") },
        { title: t("currency") },
        { title: t("chats") },
        { title: t("connections") },
      ],
    },
    {
      id: "team",
      name: t("team"),
      articles: [
        { title: t("accessPermissions") },
        { title: t("timeTrackingDigitalSignConfig") },
        { title: t("mergePlan") },
      ],
    },
    {
      id: "Apps",
      name: t("Apps"),
      articles: [
        { title: t("createYourGPTs") },
        { title: t("automate") },
        { title: t("notifications") },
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

  const categoryComponents = {
    yourAccount: <YourAccount setSelectedCategory={setSelectedCategory} />,
    team: <Team setSelectedCategory={setSelectedCategory} />,
    Apps: <App setSelectedCategory={setSelectedCategory} />,
    documentManagement: (
      <DocumentManagement setSelectedCategory={setSelectedCategory} />
    ),
    contactManagement: (
      <ContactManagement setSelectedCategory={setSelectedCategory} />
    ),
    assetManagement: (
      <AssetManagement setSelectedCategory={setSelectedCategory} />
    ),
    transactions: <Transactions setSelectedCategory={setSelectedCategory} />,
    controlPanel: <ControlPanel setSelectedCategory={setSelectedCategory} />,
    security: <Security setSelectedCategory={setSelectedCategory} />,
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
        ?.slice(translationId?.length - 3, translationId?.length), 'GPT')
        ?.toUpperCase() || t("ChatView:facturaGPT")} - ${t('helpCenter')}`;
    }, []
  )

  const [notes, setNotes] = useState([]);
  const [note, setNote] = useState("");

  const handleSaveNote = async () => {
    console.log("save");

    setNote("");
    const language = localStorage.getItem("language").toLowerCase() || "español";

    const response = await dispatch(upgradeNote({
      lan: language,
      ref: "upgrade",
      title: "Upgrade Note",
      description: note,
      descriptionHTML: note,
      category: "upgrade",
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    }));


   
    if(response && response.payload && response.payload.success){
      setNotes([...notes, response.payload.data]);
    }
  }


  const handleDeleteNote = async (id) => {

    if(id === 'all'){
      dispatch(deleteUpgradeNote({id: id, lan: localStorage.getItem("language").toLowerCase() || "español"}));
    } else {
      dispatch(deleteUpgradeNote({id: id, lan: null}));
    }

    if(id === 'all'){
      setNotes([]);
    } else {
      const newNotes = notes.filter((note) => note._id !== id);
      setNotes(newNotes);
    }
  }

  const fn = async () => {
    const language = localStorage.getItem("language").toLowerCase() || "español";

    const response = await dispatch(getUpgradeNotes({lan: language}));
    console.log('rertfg', response);
    if (response && response.payload && response.payload.success) {
      setNotes(response.payload.data);
    }
  }

  useEffect(() => {
    fn()
  }, [localStorage.getItem("language")]);

  return (
    <div className={styles.HelpPage}>
      <Navbar />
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
                          navigate(`/help/${category.id}`);
                          setSelectedCategory(category.id);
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
                    navigate(`/help/${category.id}`);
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
          categoryComponents[selectedCategory] || <p>{t("categoryNotFound")}</p>
        )}
      </div>


      <div className={styles.upgradeNotesContainer}>
        <button
          onClick={() => {
            handleDeleteNote('all');
          }}
        >
          Delete All Notes
        </button>
        <div className={styles.upgradeNotesContainerList}>
          {notes.map((note, index) => (
            
            <div key={index} className={styles.upgradeNotesItem}>
              <h3>{note?._id}</h3>
              <h3>{note?.lan}</h3>
              {/* <h3>{note?.title}</h3> */}
              <p>{note?.description}</p>
              {/* <p>{note?.createdAt}</p>
              <p>{note?.updatedAt}</p>
              <p>{note?.category}</p>
              <p>{note?.ref}</p>
              <p>{note?.owner}</p> */}
              <button
                onClick={() => {
                  handleDeleteNote(note._id);
                }}
              >
                Delete
              </button>

              ----------------------------
              ----------------------------
            </div>
          ))}
        </div>
        <div className={styles.upgradeNotesForm}>
          <textarea
            placeholder="Write your note here"
            value={note}
            onChange={(e) => setNote(e.target.value)}
          />
          <button
            onClick={() => {
              handleSaveNote();
            }}
          >
            Save
          </button>
        </div>
      </div>

      <FooterLanding />
    </div>
  );
};

export default HelpPage;
