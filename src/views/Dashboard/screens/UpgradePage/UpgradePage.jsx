import React, { useEffect, useRef, useState } from "react";
import { useTranslation } from "react-i18next";
import { useDispatch } from "react-redux";
import { useNavigate, useParams } from "react-router-dom";
import { deleteUpgradeNote, getUpgradeNotes, upgradeNote } from "../../../../actions/user";
import useFocusShortcut from "../../../../utils/useFocusShortcut";
import { ReactComponent as Arrow } from "../../assets/BlackDiagonalArrow.svg";
import { ReactComponent as GreenDotsAppIcon } from "../../assets/GreenDotsAppIcon.svg";
import { ReactComponent as HelpIcon } from "../../assets/HelpIcon.svg";
import KIcon from "../../assets/KIcon.svg";
import { ReactComponent as SettingGreenIcon } from "../../assets/SettingGreenIcon.svg";
import { ReactComponent as TeamWithHearthGreenIcon } from "../../assets/TeamWithHearthGreenIcon.svg";
import FooterLanding from "../../components/FooterLanding/FooterLanding";
import Navbar from "../../components/Navbar/Navbar";
import SearchIconWithIcon from "../../components/SearchIconWithIcon/SearchIconWithIcon";
import App from "./Apps/Apps";
import AssetManagement from "./AssetManagement/AssetManagement";
import ContactManagement from "./ContactManagement/ContactManagement";
import ControlPanel from "./ControlPanel/ControlPanel";
import DocumentManagement from "./DocumentManagement/DocumentManagement";
import Security from "./Security/Security";
import Team from "./Team/Team";
import Transactions from "./Transactions/Transactions";
import styles from "./UpgradePage.module.css";
import YourAccount from "./YourAccount/YourAccount";


const UpgradePage = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const { t } = useTranslation(["helpPage", "ChatView"]);
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState(null);
  const searchInputRef = useRef();
  const { categoryId } = useParams();
  useFocusShortcut(searchInputRef, "k");
  const [isFocused, setIsFocused] = useState(false);

  const [editNote, setEditNote] = useState(null);


  const [notes, setNotes] = useState([]);
  const [note, setNote] = useState("");



  const [title, setTitle] = useState("");
  const [category, setCategory] = useState("");
  const [description, setDescription] = useState("");



  const categories = [
    {
      id: "editNote",
      name: "Editar nota",
      articles: [
        { title: "Editar nota" },
      ],
    },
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


  const handleSaveNote = async () => {
    console.log("save");

    const language = localStorage.getItem("language").toLowerCase() || "español";

    const response = await dispatch(upgradeNote({
      lan: language,
      category: {
        title: title,
        description: description,
      },
      data: note,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    }));

    if (response && response.payload && response.payload.success) {
      setNotes([...notes, response.payload.data]);
    }
  }


  const handleDeleteNote = async (id) => {

    if (id === 'all') {
      dispatch(deleteUpgradeNote({ id: id, lan: localStorage.getItem("language").toLowerCase() || "español" }));
    } else {
      dispatch(deleteUpgradeNote({ id: id, lan: null }));
    }

    if (id === 'all') {
      setNotes([]);
    } else {
      const newNotes = notes.filter((note) => note._id !== id);
      setNotes(newNotes);
    }

  }


  const fn = async () => {
    const language = localStorage.getItem("language").toLowerCase() || "español";

    const response = await dispatch(getUpgradeNotes({ lan: language }));
    if (response && response.payload && response.payload.success) {
      setNotes(response.payload.data);
    }
  }

  useEffect(() => {
    fn()
  }, [localStorage.getItem("language")]);

  const renderComponent = () => {

    if (selectedCategory === 'editNote') {
      return <EditUpgradeNote
        notes={notes}
        handleDeleteNote={handleDeleteNote}
        handleSaveNote={handleSaveNote}
        title={title}
        setTitle={setTitle}
        category={category}
        categories={categories}
        setCategory={setCategory}
      />;
    } else {
      return (
        <div className={styles.upgradeNotesContainerList} >
          {notes.map((note, index) => (
            <div key={index} className={styles.upgradeNotesItem}>
              <label>
                {new Date(note.createdAt).getDate()} de {new Date(note.createdAt).toLocaleString('es-ES', { month: 'long' })}
              </label>
              <h3>{note.title}</h3>
              <div
                className={styles.noteContent}
                dangerouslySetInnerHTML={{ __html: note.descriptionHTML || note.description }}
              />
            </div>
          ))}
        </div>
      )
    }

  }



  return (
    <div className={styles.HelpPage}>
      <Navbar />
      <div className={styles.HelpPageBody}>
        <div className={styles.HelpPageBodyLeft}>
          <div className={styles.searchArticleContainer}>
            <h3>
              <HelpIcon /> Upgrader del día {new Date().getDate()} de {new Date().toLocaleString('es-ES', { month: 'long' })}
            </h3>
            <p>{t("detailedInfo")}</p>
            <div className={styles.inputContainer}>
              <SearchIconWithIcon
                ref={searchInputRef}
                searchTerm={searchTerm}
                setSearchTerm={setSearchTerm}
                classNameIconRight={styles.searchContainerL}
                // placeholder={t("searchPlaceholder")}
                placeholder={"Buscar upgrade por título o fecha"}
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

          <div className={styles.HelpPageBodyComponent}>
            {/* render Componenrt */}
            {renderComponent()}
          </div>
        </div>
        <div className={styles.HelpPageBodyRight}>
          <MenuCategories
            categories={categories}
            filteredCategories={filteredCategories}
            setSelectedCategory={setSelectedCategory}
            navigate={navigate}
            setEditNote={setEditNote}
          />
        </div>
      </div>


      {/* {editNote && (
        <div>
          <EditUpgradeNote
            notes={notes}
            handleDeleteNote={handleDeleteNote}
            handleSaveNote={handleSaveNote}
            title={title}
            setTitle={setTitle}
            category={category}
            setCategory={setCategory}
          />
        </div>
      )} */}

      <FooterLanding />
    </div>
  );
};

export default UpgradePage;



const MenuCategories = ({
  categories,
  filteredCategories,
  setSelectedCategory,
  navigate,
  setEditNote,
}) => {
  const { t } = useTranslation(["helpPage", "ChatView"]);
  const [searchTerm, setSearchTerm] = useState("");
  const [isFocused, setIsFocused] = useState(false);

  return (
    <div
      className={styles.recomendQuestions}
      style={{
        position: 'relative',
        top: '80px',
        maxHeight: '80%',
      }}
    >
      {categories.map((category, index) => (
        <div key={index} className={styles.recommendationItem}>
          {category.articles.map((article, articleIndex) => (
            <div
              key={articleIndex}
              onClick={() => {
                console.log('dceecrv', category.id);
                if (category.id === 'editNote') {
                  setSelectedCategory('editNote');
                } else {
                  navigate(`/upgrade/${category.id}`);
                  setSelectedCategory(category.id);
                }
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
  )
}

const EditUpgradeNote = ({
  notes,
  handleDeleteNote,
  handleSaveNote,
  title,
  setTitle,
  category,
  setCategory,
  categories,
}) => {
  const [note, setNote] = useState("");
  const [editNote, setEditNote] = useState(null);
  const [description, setDescription] = useState("");
  const editorRef = useRef(null);
  const descriptionRef = useRef(null);

  useEffect(() => {
    if (editNote) {
      setTitle(editNote.title);
      setCategory(editNote.category);
      setDescription(editNote.description);
      setNote(editNote.descriptionHTML || editNote.description);
    }
  }, [editNote]);

  const autoResize = () => {
    if (editorRef.current) {
      const editor = editorRef.current;
      editor.style.height = 'auto';
      const scrollHeight = editor.scrollHeight;
      const maxHeight = 400; // Maximum height in pixels
      const newHeight = Math.min(scrollHeight, maxHeight);
      editor.style.height = `${newHeight}px`;

      // Show scrollbar if content exceeds max height
      if (scrollHeight > maxHeight) {
        editor.style.overflowY = 'auto';
      } else {
        editor.style.overflowY = 'hidden';
      }
    }
  };

  const autoResizeDescription = () => {
    if (descriptionRef.current) {
      const textarea = descriptionRef.current;
      textarea.style.height = 'auto';
      const scrollHeight = textarea.scrollHeight;
      const maxHeight = 200; // Maximum height in pixels for description
      const newHeight = Math.min(scrollHeight, maxHeight);
      textarea.style.height = `${newHeight}px`;

      // Show scrollbar if content exceeds max height
      if (scrollHeight > maxHeight) {
        textarea.style.overflowY = 'auto';
      } else {
        textarea.style.overflowY = 'hidden';
      }
    }
  };

  const handleEditorInput = (e) => {
    setNote(e.currentTarget.innerHTML);
    autoResize();
  };

  const handleEditorFocus = () => {
    autoResize();
  };

  const handleDescriptionChange = (e) => {
    setDescription(e.target.value);
    autoResizeDescription();
  };

  const handleDescriptionFocus = () => {
    autoResizeDescription();
  };

  const handleEditNote = (note) => {
    setEditNote(note);
  }

  const handleSave = () => {
    handleSaveNote();
    setNote("");
    setTitle("");
    setCategory("");
    setDescription("");
    // Limpiar el editor
    if (editorRef.current) {
      editorRef.current.innerHTML = '';
      autoResize();
    }
  }

  // Auto-resize when note content changes
  useEffect(() => {
    if (editorRef.current && note) {
      editorRef.current.innerHTML = note;
      autoResize();
    }
  }, [note]);

  // Auto-resize when description content changes
  useEffect(() => {
    if (descriptionRef.current && description) {
      autoResizeDescription();
    }
  }, [description]);


  const [editCategory, setEditCategory] = useState(false);

  return (
    <div className={styles.upgradeNotesContainer}>
      <div className={styles.formActions}>
        <button
          // className={styles.saveButton}
          // onClick={handleSave}
          // disabled={!(note.trim() && category.trim())}
          onClick={() => {
            // setEditNote(null);
            // setCategory(categories[categories.length - 1]);
            setCategory(categories[1]);
          }}
        >
          Cancelar
        </button>
        <button onClick={() => { setEditCategory(prev => !prev); }} >
          Editar Categoria
        </button>
        <button
          className={styles.saveButton}
          onClick={handleSave}
          disabled={!(category.trim() && description.trim())}
  
        >
          Guardar Nota
        </button>
        <button
          className={styles.deleteAllButton}
          onClick={() => {
            if (window.confirm('¿Estás seguro de que quieres eliminar todas las notas?')) {
              handleDeleteNote('all');
            }
          }}
        >
          Eliminar Todo
        </button>
      </div>
      <div className={styles.upgradeNotesForm}>
        {(editCategory && (category.trim() && description.trim())) ? (
          <div>
            <b>
              {category}
            </b>
            <p>
              {description}
            </p>
          </div>
        ) : (
          <>
            <div className={styles.formGroup}>
              <label>Categoría</label>
              <input
                type="text"
                placeholder="Categoría"
                value={category}
                onChange={(e) => setCategory(e.target.value)}
              />
            </div>
            <div className={styles.formGroup}>
              <label>Descripción</label>
              <textarea
                ref={descriptionRef}
                placeholder="Descripción de la categoría"
                value={description}
                onChange={handleDescriptionChange}
                onFocus={handleDescriptionFocus}
                style={{
                  minHeight: '60px',
                  resize: 'none',
                  overflow: 'hidden'
                }}
              />
            </div>
          </>
        )}

        <div className={styles.formGroup}>
          <div className={styles.editorToolbar}>
            <button
              type="button"
              onClick={() => document.execCommand('bold', false, null)}
              className={styles.toolbarButton}
              title="Negrita"
            >
              <strong>B</strong>
            </button>
            <button
              type="button"
              onClick={() => document.execCommand('italic', false, null)}
              className={styles.toolbarButton}
              title="Cursiva"
            >
              <em>I</em>
            </button>
            <button
              type="button"
              onClick={() => document.execCommand('underline', false, null)}
              className={styles.toolbarButton}
              title="Subrayado"
            >
              <u>U</u>
            </button>
            <button
              type="button"
              onClick={() => document.execCommand('insertUnorderedList', false, null)}
              className={styles.toolbarButton}
              title="Lista"
            >
              • Lista
            </button>
            <button
              type="button"
              onClick={() => document.execCommand('insertOrderedList', false, null)}
              className={styles.toolbarButton}
              title="Lista numerada"
            >
              1. Lista
            </button>
            <button
              type="button"
              onClick={() => {
                const url = prompt('Introduce la URL de la imagen:');
                if (url) {
                  document.execCommand('insertImage', false, url);
                }
              }}
              className={styles.toolbarButton}
              title="Insertar imagen"
            >
              🖼️
            </button>
            <button
              type="button"
              onClick={() => {
                const url = prompt('Introduce la URL del enlace:');
                if (url) {
                  document.execCommand('createLink', false, url);
                }
              }}
              className={styles.toolbarButton}
              title="Insertar enlace"
            >
              🔗
            </button>
            <button
              type="button"
              onClick={() => document.execCommand('formatBlock', false, 'h1')}
              className={styles.toolbarButton}
              title="Título 1"
            >
              H1
            </button>
            <button
              type="button"
              onClick={() => document.execCommand('formatBlock', false, 'h2')}
              className={styles.toolbarButton}
              title="Título 2"
            >
              H2
            </button>
            <button
              type="button"
              onClick={() => document.execCommand('formatBlock', false, 'h3')}
              className={styles.toolbarButton}
              title="Título 3"
            >
              H3
            </button>
          </div>
          <div
            ref={editorRef}
            className={styles.editorContent}
            contentEditable={true}
            onInput={handleEditorInput}
            onFocus={handleEditorFocus}
            data-placeholder="Escribe tu nota aquí..."
            suppressContentEditableWarning={true}
          />
        </div>


      </div>

      {notes.length > 0 && (
        <div className={styles.notesList}>
          <div className={styles.upgradeNotesContainerList}>
            {notes.map((note, index) => (
              <div key={index} className={styles.upgradeNotesItem}>
                <div className={styles.noteHeader}>
                  <div className={styles.noteActions}>
                    <button
                      className={styles.editButton}
                      onClick={() => handleEditNote(note)}
                    >
                      Editar
                    </button>
                    <button
                      className={styles.deleteButton}
                      onClick={() => {
                        if (window.confirm('¿Eliminar esta nota?')) {
                          handleDeleteNote(note._id);
                        }
                      }}
                    >
                      Eliminar
                    </button>
                  </div>
                </div>
                <label className={styles.noteDate}>
                  {new Date(note.createdAt).getDate()} de {new Date(note.createdAt).toLocaleString('es-ES', { month: 'long' })}
                </label>
                <div
                  className={styles.noteContent}
                  dangerouslySetInnerHTML={{ __html: note.descriptionHTML || note.description }}
                />
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};



