import React, { useEffect, useRef, useState } from "react";
import { useTranslation } from "react-i18next";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate, useParams, useSearchParams } from "react-router-dom";
import styles from "./UpgradePage.module.css";
import useFocusShortcut from "../../../../utils/useFocusShortcut";

import MiniWordDocs from '../../components/Automate/Components/SectionsAutomate/MiniWordDocs/MiniWordDocs';

import FooterLanding from "../../components/FooterLanding/FooterLanding";
import Navbar from "../../components/Navbar/Navbar";
import SearchIconWithIcon from "../../components/SearchIconWithIcon/SearchIconWithIcon";
import { deleteCategoryNote, deleteUpgradeNote, getUpgradeNotes, upgradeNote } from "../../../../actions/user";
import { setNotes } from "../../../../slices/userSlices";
import { v4 as uuidv4 } from 'uuid';

// import { useParams } from "react-router-dom";
import { ReactComponent as KIcon } from "../../assets/KIcon.svg";

import { ReactComponent as Arrow } from "../../assets/BlackDiagonalArrow.svg";
import { ReactComponent as HelpIcon } from "../../assets/HelpIcon.svg";
import { ReactComponent as IconArrow } from "./assets/icon-arrow.svg";
import { ReactComponent as IconCog } from "./assets/icon-cog.svg";
import { ReactComponent as IconEdit } from "./assets/icon-edit.svg";
import { ReactComponent as IconFixed } from "./assets/icon-fixed.svg";
import { ReactComponent as IconGithub } from "./assets/icon-github.svg";
import { ReactComponent as IconHappy } from "./assets/icon-happy.svg";
import { ReactComponent as IconLock } from "./assets/icon-lock.svg";
import { ReactComponent as IconNotFixed } from "./assets/icon-not-fixed.svg";
import { ReactComponent as IconPlus } from "./assets/icon-plus.svg";
import { ReactComponent as IconRefresh } from "./assets/icon-refresh.svg";
import { ReactComponent as IconSearch } from "./assets/icon-search.svg";

const UpgradePage = () => {

  const { categoryId } = useParams();
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const { t } = useTranslation(["helpPage", "ChatView"]);

  const { user, notes, categories } = useSelector((state) => state.user);


  const { edit } = useSearchParams();

  const searchInputRef = useRef();

  useFocusShortcut(searchInputRef, "k");

  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState(null);
  const [isFocused, setIsFocused] = useState(false);
  const [ref, setRef] = useState("");
  const [filteredCategories, setFilteredCategories] = useState([]);
  const [isSearching, setIsSearching] = useState(false);


  const fn = async () => {
    const localLanguage = localStorage.getItem("language")

    let language = "español";

    if (localLanguage) {
      language = localLanguage.toLowerCase() || "español";
    }

    const response = await dispatch(getUpgradeNotes({
      lan: language,
      category: selectedCategory || categoryId,
      search: searchTerm
    }));

    if (selectedCategory || categoryId) {
      setRef(selectedCategory || categoryId);
    }

    if (searchTerm) {
      setIsSearching(true);
      navigate(`/upgrade?search=${encodeURIComponent(searchTerm)}`);
    } else if (isSearching && !searchTerm.trim()) {
      setIsSearching(false);
      setRef(null);
      setSelectedCategory(null);
    }

  }

  const handleOpenNote = (id) => {
    navigate(`/upgrade/${id}`);
  }


  const handleShareNote = async (id) => {
    if (navigator.share) {
      try {
        await navigator.share({
          title: 'Upgrade Note',
          text: 'Check out this upgrade note',
          url: `${window.location.origin}/upgrade/${id}`
        });
      } catch (error) {
        console.error('Error sharing:', error);
      }
    } else {
      // Fallback for browsers that don't support native sharing
      const url = `${window.location.origin}/upgrade/${id}`;
      navigator.clipboard.writeText(url);
      // Could add a toast/notification here that URL was copied
    }
  }




  const [openReactionIndex, setOpenReactionIndex] = useState(null);

  const [isAllowedEditing, setIsAllowedEditing] = useState(false);

  const [openMenuIndex, setOpenMenuIndex] = useState(null);

  const [info, setInfo] = useState({
    total: 0,
    pending: 0,
    publishedThisMonth: 0,
    publishedThisYear: 0,
  });

  // const [notesList, setNotesList] = useState([]);

  const handleEditNote = (id) => {
    // setIsEditUpgradeNote(true);
    setSelectedCategory('editNote');
    setRef(id);
    navigate(`/upgrade/${id}?edit=true`);
  }



  const handleAddNote = () => {
    const id = uuidv4();
    navigate(`/upgrade/${id}?edit=true`);
  }

  const handleReaction = (reactionKey, id) => {
    const current = parseInt((notes || []).find((n) => n._id === id)?.info?.[reactionKey]) || 0;
    const updatedNotes = (notes || []).map((n) =>
      n._id === id
        ? { ...n, info: { ...(n.info || {}), [reactionKey]: current + 1 } }
        : n
    );
    dispatch(setNotes(updatedNotes));
    setOpenReactionIndex(null);
  }



  useEffect(() => {
    if (categoryId) {
      setSelectedCategory(categoryId);
    } else {
      setSelectedCategory(null);
    }
  }, [categoryId]);


  useEffect(() => {
    if (user?.role === 'superadmin' || user?.role === 'admin') {
      setIsAllowedEditing(true);
    } else {
      setIsAllowedEditing(false);
    }
  }, [user]);


  useEffect(() => {
    const translationId = localStorage.getItem("translationId");
    document.title = `${translationId?.replace(translationId
      ?.slice(translationId?.length - 3, translationId?.length), 'GPT')
      ?.toUpperCase() || t("ChatView:facturaGPT")} - ${t('helpCenter')}`;
  }, [])


  useEffect(() => {
    if (categoryId) {
      setSelectedCategory(categoryId);
    }
  }, [categoryId]);


  useEffect(() => {
    if (selectedCategory !== 'editNote') {
      fn()
    }
  }, [localStorage.getItem("language"), selectedCategory, categoryId, searchTerm]);


  const handleDeleteNote = async (id) => {
    console.log('id delete note', id);
    let language = 'español';
    if (localStorage.getItem("language")) {
      language = localStorage.getItem("language").toLowerCase() || "español";
    }

    if (id === 'all') {
      dispatch(deleteUpgradeNote({ id: 'all' }));
      dispatch(setNotes([]));
    } else {
      dispatch(deleteUpgradeNote({
        id: id,
        lan: language
      }));
      const newNotes = notes.filter((note) => (note._id !== id));
      dispatch(setNotes(newNotes));
    }

  }


  return (
    <div className={styles.HelpPage}>
      <Navbar />
      {/* {isEditUpgradeNote && ( */}
      {(selectedCategory && edit) ? (
        <EditUpgradeNote
          handleDeleteNote={handleDeleteNote}
        />
      ) : (selectedCategory && !edit) ? (
        <>
          <b>
            aqui el titulo
          </b>
          <p>
            descripcion
          </p>
          <ul>
            <li>
              tag
            </li>
            <li>
              tag
            </li>
          </ul>
          <div>
            categoria -
            <button>
              ver más
            </button>
          </div>
          <p>
            pr----
          </p>
          <p>
            commir---
          </p>
          <p>
            note---
          </p>
        </>
      ) : (
        <>
          <div className={styles.upgradePageHeader}>
            <div className={styles.upgradePageHeaderItem}>
              <b>
                Total Updates
              </b>
              <span>
                {info?.total || '-'}
              </span>
            </div>
            <div className={styles.upgradePageHeaderItem}>
              <b>
                Pendientes
              </b>
              <span>
                {info?.pending || '-'}
              </span>
            </div>
            <div className={styles.upgradePageHeaderItem}>
              <b>
                Publicados este mes
              </b>
              <span>
                {info?.publishedThisMonth || '-'}
              </span>
            </div>
            <div className={styles.upgradePageHeaderItem}>
              <b>
                Publicados este año
              </b>
              <span>
                {info?.publishedThisYear || '-'}
              </span>
            </div>
            {isAllowedEditing && (
              <>
                <div className={styles.upgradePageHeaderItem}>
                  <button onClick={() => setIsAllowedEditing(false)}>
                    Vista visitante
                  </button>
                  <button onClick={() => handleAddNote()}>
                    <IconPlus />
                    Nuevo update
                  </button>
                </div>
              </>
            )}
          </div>
          <div className={styles.upgradePageHeaderInfo}>
            <div className={styles.upgradePageHeaderInfoIcon}>
              <IconRefresh />
            </div>
            <div className={styles.upgradePageHeaderInfoText}>
              <b>
                Actualizaciones y mejoras
              </b>
              <p>
                {t("detailedInfo")}
              </p>
            </div>
          </div>
          <div>
            <SearchIconWithIcon
              ref={searchInputRef}
              searchTerm={searchTerm}
              setSearchTerm={setSearchTerm}
              classNameIconRight={styles.searchContainerL}
              placeholder={"Buscar upgrade por título o fecha"}
              onFocusP={() => setIsFocused(true)}
              onBlurP={() => setIsFocused(false)}
            >

              <div className={styles.searchContainerIcon}>
                <KIcon />
              </div>
            </SearchIconWithIcon>
            {searchTerm && isFocused && filteredCategories.length > 0 && (
              <div className={styles.recomendQuestions}>
                {filteredCategories.map((category, index) => (
                  <div key={index} className={styles.recommendationItem}>
                    {category.map((article, articleIndex) => (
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
          <ul className={styles.upgradeItems}>
            {notes?.map((item, index) => (
              <li
                key={index}
                className={`${styles.upgradeItem} ${index === 0 ? styles.active : ''}`}
              >
                <div className={styles.upgradeItemHeader}>
                  <div className={styles.upgradeItemHeaderLeft}>
                    <b>
                      {item?.title || 'Not found title'}
                    </b>
                    <div className={styles.upgradeItemHeaderLeftTags}>
                      {[1, 2, 3].map((tag, index) => (
                        <label key={index}>
                          {tag || 'Not found tag'}
                        </label>
                      ))}
                    </div>
                    <p>
                      {item?.description || 'Not found description'}
                    </p>
                    <div className={styles.upgradeItemHeaderLeftInfo}>
                      {item?.status == 200 ? (
                        <button>
                          ok
                        </button>
                      ) : item?.status == 201 ? (
                        <button>
                          ok
                        </button>
                      ) : item?.status == 202 ? (
                        <button>
                          <IconLock />
                          Pendiente de aprobar
                        </button>
                      ) : (
                        <button>
                          <IconLock />
                          Pendiente de aprobar
                        </button>
                      )}
                      <span>
                        {item?.user || 'Not found user'}
                      </span>
                      <span>
                        {new Date(item?.createdAt).toLocaleDateString('es-ES', { day: '2-digit', month: 'long', year: 'numeric' }) || 'Not found date'}
                      </span>
                      <span>
                        {new Date(item?.createdAt).toLocaleTimeString('es-ES', { hour: '2-digit', minute: '2-digit' }) || 'Not found time'}
                      </span>
                    </div>
                  </div>
                  <div className={styles.upgradeItemHeaderRight}>
                    <button onClick={() => setOpenMenuIndex((prev) => (prev === index ? null : index))}>
                      <IconCog />
                    </button>
                    {openMenuIndex === index && (
                      <ul>
                        <li onClick={() => {
                          setOpenMenuIndex(null);
                          handleOpenNote(item._id);
                          handleDeleteNote(item._id);
                        }}>
                          Abrir
                        </li>
                        <li onClick={() => {
                          setOpenMenuIndex(null);
                          handleShareNote(item._id);
                          handleDeleteNote(item._id);
                        }}>
                          Compartir
                        </li>
                        <li onClick={() => {
                          setOpenMenuIndex(null);
                          handleEditNote(item._id);
                        }}>
                          Editar
                        </li>
                        <li onClick={() => {
                          setOpenMenuIndex(null);
                          handleDeleteNote(item._id);
                        }}>
                          Eliminar
                        </li>
                      </ul>
                    )}
                  </div>

                </div>
                <ul className={styles.upgradeItemContent}>
                  <li>
                    Github metadatos internos
                  </li>
                  <li>
                    PR: {item?.pr || 'Not found pr'}
                  </li>
                  <li>
                    Commit: {item?.commit || 'Not found commit'}
                  </li>
                  <li>
                    Notas: {item?.notes || 'Not found notes'}
                  </li>
                </ul>
                <div className={styles.upgradeItemButton}>
                  <button>
                    <IconEdit />
                  </button>
                  <button>
                    <IconGithub />
                  </button>
                  <button>
                    <IconFixed />
                  </button>
                </div>
                <div className={styles.upgradeItemReactions}>
                  <button onClick={() => setOpenReactionIndex((prev) => (prev === index ? null : index))}>
                    <IconHappy />
                    Reacionar
                    {openReactionIndex === index && (
                      <div className={styles.reactionSelector}>
                        <button onClick={(e) => { e.stopPropagation(); handleReaction('like', item._id); }}>👍</button>
                        <button onClick={(e) => { e.stopPropagation(); handleReaction('fire', item._id); }}>🔥</button>
                        <button onClick={(e) => { e.stopPropagation(); handleReaction('idea', item._id); }}>💡</button>
                      </div>
                    )}
                  </button>
                  <ul>
                    <li>
                      👍
                      {item?.info?.like || 'Not found like'}
                    </li>
                    <li>
                      🔥
                      {item?.info?.fire || 'Not found fire'}
                    </li>
                    <li>
                      💡
                      {item?.info?.idea || 'Not found idea'}
                    </li>
                  </ul>
                </div>

              </li>
            ))}
          </ul>
          {notes.length == 0 && (
            <div className={styles.upgradeNotesContainerListEmpty}>
              <b>
                No hay actualizaciones
              </b>
              <p>
                No se han encontrado actualizaciones disponibles. Vuelve a consultar más tarde para mantenerte informado de los cambios.
              </p>
            </div>
          )}
        </>
      )}

      {/* <div className={styles.HelpPageBody}>
        <div className={styles.HelpPageBodyLeft}>
          <div className={styles.searchArticleContainer}>
            <div className={styles.inputContainer}>
              <SearchIconWithIcon
                ref={searchInputRef}
                searchTerm={searchTerm}
                setSearchTerm={setSearchTerm}
                classNameIconRight={styles.searchContainerL}
                placeholder={"Buscar upgrade por título o fecha"}
                onFocusP={() => setIsFocused(true)}
                onBlurP={() => setIsFocused(false)}
              >

                <div className={styles.searchContainerIcon}>
                  <KIcon />
                </div>
              </SearchIconWithIcon>
              {searchTerm && isFocused && filteredCategories.length > 0 && (
                <div className={styles.recomendQuestions}>
                  {filteredCategories.map((category, index) => (
                    <div key={index} className={styles.recommendationItem}>
                      {category.map((article, articleIndex) => (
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
              {(user?.role === 'superadmin' && selectedCategory && selectedCategory !== "editNote") && (
                <>
                  <button
                    className={styles.deleteButton}
                    onClick={() => {
                      handleDeleteCategory(selectedCategory);
                    }}
                  >
                    Borrar
                  </button>
                  <button
                    className={styles.addButton}
                    onClick={() => {
                      setSelectedCategory('editNote');
                      navigate(`/upgrade/${ref}`);

                      const index = categories.findIndex(category => category.ref === ref);
                      if (index !== -1) {
                        setCategory(categories[index].name);
                        setDescription(categories[index].description);
                        setRef(categories[index].ref);
                      }
                    }}
                  >
                    Nuevo
                  </button>
                </>
              )}
            </div>
          </div>

          <div className={styles.HelpPageBodyComponent}>
            {renderComponent()}
          </div>
        </div>
        <div className={styles.HelpPageBodyRight}>
          <MenuCategories
            categories={categories}
            setSelectedCategory={setSelectedCategory}
            navigate={navigate}
            ref={ref}
            setRef={setRef}
            setCategory={setCategory}
            setDescription={setDescription}
          />
        </div>
      </div> */}

      <FooterLanding />
    </div>
  );
};

export default UpgradePage;



const MenuCategories = ({
  categories,
  setSelectedCategory,
  navigate,
  ref,
  setRef,
  setCategory,
  setDescription,
}) => {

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
          <div
            key={index}
            onClick={() => {
              setCategory(category.name);
              setDescription(category.description);

              if (category.ref === 'editNote') {
                const id = uuidv4();
                setSelectedCategory('editNote');
                setRef(id);
                navigate(`/upgrade/${id}`);
              } else {
                navigate(`/upgrade/${category.ref || category._id}`);
                setRef(category.ref || category._id);
                setSelectedCategory(category.ref || category._id);
              }
            }}
            className={styles.articleItem}
          >
            <div>
              <p>
                <strong>{category?.name || 'No hay categoría'}</strong>
              </p>
              <span>{category?.description || 'No hay descripción'}</span>
            </div>
            <Arrow />
          </div>
        </div>
      ))}
    </div>
  )
}






const EditUpgradeNote = ({
  handleDeleteNote,
}) => {

  const { categoryId } = useParams();

  const dispatch = useDispatch();
  const navigate = useNavigate();

  const [isLoading, setIsLoading] = useState(false);

  const [configuration, setConfiguration] = useState({
    id: null,
    title: "",
    description: "",
    note: "",
    pr: "",
    commit: "",
    status: 200
  });


  const [tags, setTags] = useState(["mejora", "actualizacion", "integracion"]);



  const handleConfigurationChange = (key, value) => {
    setConfiguration(prev => ({ ...prev, [key]: value }));
  };

  const [forToMessage, setForToMessage] = useState({
    message: "",
  });

  // const whatsappConfiguration = {
  //   whatsappEnabled: true,
  //   whatsappColor: "tagGreen",
  //   whatsappText: "",
  // }


  const icon = "WhatsApp";




  const handleSaveNote = async () => {

    let language = "español";
    if (localStorage.getItem("language")) {
      language = localStorage.getItem("language").toLowerCase() || "español";
    }

    console.log('configuration', configuration);


    if (configuration.category.name == '' || configuration.name == '' || configuration.description == '') {
      alert('Todos los campos son requeridos');
      return;
    }

    setIsLoading(true);




    const response = await dispatch(upgradeNote({
      lan: language,
      category: {
        ref: categoryId,
        name: configuration.category.name,
      },
      info: {
        fire: configuration.info.fire,
        like: configuration.info.like,
        idea: configuration.info.idea,
      },
      name: configuration.name,
      description: configuration.description,
      note: configuration.note,
      tags: configuration.tags,
      pr: configuration.pr,
      commit: configuration.commit,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    }));

    console.log('response save note', response);


    setIsLoading(false);
  }

  const handleDeleteCategory = async (id) => {
    await dispatch(deleteCategoryNote({
      id: id,
      lan: localStorage.getItem("language").toLowerCase() || "español"
    }));
  }






  return (
    <div className={styles.upgradePageContainer}>
      <div className={styles.grid3}>
        <div className={styles.inputAvatar}>
          <div>
            J
          </div>
          <span>
            John Doe
          </span>
        </div>
        <div className={styles.inputDate}>
          15 de enero 2024
        </div>
        <div className={styles.inputTime}>
          10:30
        </div>
      </div>


      <div className={styles.upgradeItemButton}>
        {configuration.status == 200 ? (
          <button onClick={() => setConfiguration({ ...configuration, status: 201 })}>
            Aprobado
          </button>
        ) : configuration.status == 201 ? (
          <button onClick={() => setConfiguration({ ...configuration, status: 202 })}>
            Pendiente
          </button>
        ) : (
          <button onClick={() => setConfiguration({ ...configuration, status: 200 })}>
            Cancelado
          </button>
        )}
        <button
          onClick={() => navigate(`/upgrade`)}
        >
          Cancelar
        </button>
        {configuration.id && (
          <button
            onClick={() => handleDeleteNote(configuration.id)}
          >
            Borrar
          </button>
        )}
        {isLoading ? (
          <button disabled>
            Guardando...
          </button>
        ) : (
          <button
            onClick={() => handleSaveNote()}
          >
            Guardar
          </button>
        )}
      </div>

      <TagsEditor
        tags={configuration.tags}
        setTags={() => {
          setConfiguration({ ...configuration, tags: tags });
        }}
      />



      <MiniWordDocs
        configuration={configuration}
        handleConfigurationChange={handleConfigurationChange}
        message={forToMessage.message}
        setMessage={setForToMessage}
        // whatsappConfiguration={whatsappConfiguration}
        // icon={icon}
        autoResize={true}
      />



      <div className={styles.upgradeItemReactions}>
        <div>
          {/* <b>
            {configuration?.info?.like || 0}
          </b> */}
          <input
            type="number"
            value={configuration?.info?.like || 0}
            onChange={(e) => setConfiguration({ ...configuration, info: { ...configuration.info, like: e.target.value } })}
          />
          <span>
            👍
          </span>
        </div>
        <div>
          {/* <b>
            {configuration?.info?.fire || 0}
          </b> */}
          <input
            type="number"
            value={configuration?.info?.fire || 0}
            onChange={(e) => setConfiguration({ ...configuration, info: { ...configuration.info, fire: e.target.value } })}
          />
          <span>
            🔥
          </span>
        </div >
        <div>
          {/* <b>
            {configuration?.info?.idea || 0}
          </b> */}
          <input
            type="number"
            value={configuration?.info?.idea || 0}
            onChange={(e) => setConfiguration({ ...configuration, info: { ...configuration.info, idea: e.target.value } })}
          />

          <span>
            💡
          </span>
        </div>
      </div>

      <div className={styles.grid2}>

        <div className={styles.input}>
          <label>
            Titulo:
          </label>
          <input
            type="text"
            value={configuration.name}
            onChange={(e) => setConfiguration({ ...configuration, name: e.target.value })}
          />
        </div>
        <div className={styles.input}>
          <label>
            Categoria:
          </label>
          <input
            type="text"
            value={configuration.category?.name}
            onChange={(e) => setConfiguration({ ...configuration, category: { ...configuration.category, name: e.target.value } })}
          />
        </div>
      </div>

      <div className={styles.input}>
        <label>
          Descripcion corta:
        </label>
        <textarea
          placeholder="descripcion corta"
          value={configuration.description}
          onChange={(e) => setConfiguration({ ...configuration, description: e.target.value })}
        />
      </div>


      <div className={styles.grid2}>
        <div className={styles.input}>
          <label>
            idioma
          </label>
          <select>
            <option value="español">Español</option>
          </select>
        </div>

        <div className={styles.input}>
          <label>
            categorias:
          </label>
          <select>
            <option value="español">nueva funcionalidad</option>
          </select>
        </div>
      </div>


      <div className={styles.upgradeItemGithub}>
        <div className={styles.input}>
          <label>
            PR
          </label>
          <input
            type="text"
            value={configuration.pr}
            onChange={(e) => setConfiguration({ ...configuration, pr: e.target.value })}
          />
        </div>

        <div className={styles.input}>
          <label>
            commit
          </label>
          <input
            type="text"
            value={configuration.commit}
            onChange={(e) => setConfiguration({ ...configuration, commit: e.target.value })}
          />
        </div>

        <div className={styles.input}>
          <label>
            Notas
          </label>
          <textarea
            placeholder="not found notes"
            value={configuration.note}
            onChange={(e) => setConfiguration({ ...configuration, note: e.target.value })}
          />
        </div>
      </div>

    </div>
  )
}





const TagsEditor = ({
  tags = [],
  setTags = () => { },
}) => {
  const [inputValue, setInputValue] = useState("");

  const addTag = (rawTag) => {
    const tag = (rawTag || "").trim();
    if (!tag) return;
    const exists = tags.some((t) => t.toLowerCase() === tag.toLowerCase());
    if (exists) {
      setInputValue("");
      return;
    }
    setTags((prev) => [...prev, tag]);
    setInputValue("");
  };

  const removeTag = (tagToRemove) => {
    setTags((prev) => prev.filter((t) => t !== tagToRemove));
  };

  const handleKeyDown = (e) => {
    if (e.key === "Enter") {
      e.preventDefault();
      addTag(inputValue);
    }
  };

  return (
    <div className={styles.upgradeItemTags}>
      <div className={styles.upgradeItemTagsList}>
        {tags?.map((tag) => (
          <span key={tag} className={styles.tagItem}>
            {tag}
            <button
              type="button"
              aria-label={`Eliminar ${tag}`}
              className={styles.tagClose}
              onClick={() => removeTag(tag)}
            >
              ×
            </button>
          </span>
        ))}
      </div>
      <input
        type="text"
        value={inputValue}
        onChange={(e) => setInputValue(e.target.value)}
        onKeyDown={handleKeyDown}
        placeholder="Añade un tag y pulsa Enter"
        className={styles.tagsInput}
      />
    </div>
  );
};

