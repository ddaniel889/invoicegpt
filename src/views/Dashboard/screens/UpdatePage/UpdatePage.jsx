import React, { useEffect, useRef, useState } from "react";
import { useTranslation } from "react-i18next";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate, useParams, useSearchParams } from "react-router-dom";
import styles from "./UpdatePage.module.css";
import useFocusShortcut from "../../../../utils/useFocusShortcut";
import i18n from "../../../../i18";


import MiniWordDocs from '../../components/Automate/Components/SectionsAutomate/MiniWordDocs/MiniWordDocs';

import FooterLanding from "../../components/FooterLanding/FooterLanding";
import Navbar from "../../components/Navbar/Navbar";
import SearchIconWithIcon from "../../components/SearchIconWithIcon/SearchIconWithIcon";
import {
  deleteCategoryNote,
  deleteUpdateNote,
  getUpdateNotes,
  updateNote,
  fixedNote,
  translateNote,
  updateReactionNote
} from "../../../../actions/update";
import { setNotes, setNote } from "../../../../slices/updateSlices";
import { v4 as uuidv4 } from 'uuid';

// import { useParams } from "react-router-dom";
import { ReactComponent as KIcon } from "../../assets/KIcon.svg";

import { ReactComponent as Arrow } from "../../assets/BlackDiagonalArrow.svg";
import { ReactComponent as IconCog } from "./assets/icon-cog.svg";
import { ReactComponent as IconEdit } from "./assets/icon-edit.svg";
import { ReactComponent as IconNotFixed } from "./assets/icon-not-fixed.svg";
import { ReactComponent as IconFixed } from "./assets/icon-fixed.svg";
import { ReactComponent as IconGithub } from "./assets/icon-github.svg";
import { ReactComponent as IconHappy } from "./assets/icon-happy.svg";
import { ReactComponent as IconLock } from "./assets/icon-lock.svg";
import { ReactComponent as IconPlus } from "./assets/icon-plus.svg";
import { ReactComponent as IconView } from "./assets/icon-view.svg";
import { ReactComponent as IconRefresh } from "./assets/icon-refresh.svg";
import { ReactComponent as IconSearch } from "./assets/icon-search.svg";

import { ReactComponent as IconSave } from "./assets/icon-save.svg";
import { ReactComponent as IconPR } from "./assets/icon-pr.svg";
import { ReactComponent as IconCancel } from "./assets/icon-cancel.svg";
import { ReactComponent as IconLockOpen } from "./assets/icon-lock-open.svg";
import { ReactComponent as IconTranslate } from "./assets/icon-translate.svg";

import { ReactComponent as IconChina } from "./assets/Flag_of_China.svg";
import { ReactComponent as IconFrench } from "./assets/Flag_of_French.svg";
import { ReactComponent as IconGerman } from "./assets/Flag_of_German.svg";
import { ReactComponent as IconItaly } from "./assets/Flag_of_Italy.svg";
import { ReactComponent as IconJapan } from "./assets/Flag_of_Japan.svg";
import { ReactComponent as IconPortugal } from "./assets/Flag_of_Portugal.svg";
import { ReactComponent as IconSpain } from "./assets/Flag_of_Spain.svg";
import { ReactComponent as IconUnitedStates } from "./assets/Flag_of_UnitedStates.svg";

const UpdatePage = () => {

  const navigate = useNavigate();
  const dispatch = useDispatch();

  const { t } = useTranslation(["helpPage", "ChatView"]);

  const { user } = useSelector((state) => state.user);
  const { notes, info, note, categories } = useSelector((state) => state.update);


  const { categoryId } = useParams();
  const [searchParams] = useSearchParams();
  const edit = searchParams.get('edit');

  const searchInputRef = useRef();

  useFocusShortcut(searchInputRef, "k");

  const [searchTerm, setSearchTerm] = useState("");
  // const [selectedCategory, setSelectedCategory] = useState(null);
  const [isFocused, setIsFocused] = useState(false);
  const [ref, setRef] = useState("");
  const [filteredCategories, setFilteredCategories] = useState([]);
  const [isSearching, setIsSearching] = useState(false);


  const [language, setLanguage] = useState(() => {
    const localLanguage = localStorage.getItem("language")
    let language = "spanish";
    if (localLanguage) {
      switch (localLanguage) {
        case 'es':
          language = 'spanish';
          break;
        case 'fr':
          language = 'french';
          break;
        case 'de':
          language = 'german';
          break;
        case 'it':
          language = 'italian';
          break;
        case 'jpn':
          language = 'japanese';
          break;
        case 'zh':
          language = 'chinese';
          break;
        case 'pt':
          language = 'portuguese';
          break;
        case 'en':
          language = 'english';
          break;
      }
      // language = localLanguage.toLowerCase() || "spanish";
    }

    return language;
  });

  // const localLanguage = localStorage.getItem("language")
  // let language = "spanish";
  // if (localLanguage) {
  //   language = localLanguage.toLowerCase() || "spanish";
  // }


  const fn = async () => {


    if (categoryId) {
      console.log('1234567', categoryId)

      const response = await dispatch(getUpdateNotes({
        lan: language,
        id: categoryId,
        // search: searchTerm
      }));

      console.log('1111 response', response);
      // setRef(selectedCategory || categoryId);
    } else {

      const response = await dispatch(getUpdateNotes({
        lan: language,
        // id: selectedCategory || categoryId,
        search: searchTerm
      }));

      if (categoryId) {
        setRef(categoryId);
      }

      if (searchTerm) {
        setIsSearching(true);
        navigate(`/update?search=${encodeURIComponent(searchTerm)}`);
      } else if (isSearching && !searchTerm.trim()) {
        setIsSearching(false);
        setRef(null);
        // setSelectedCategory(null);
      }
    }

  }

  const handleOpenNote = (id) => {
    navigate(`/update/${id}`);
  }


  const handleShareNote = async (id) => {
    if (navigator.share) {
      try {
        await navigator.share({
          title: 'Update Note',
          text: 'Check out this update note',
          url: `${window.location.origin}/update/${id}`
        });
      } catch (error) {
        console.error('Error sharing:', error);
      }
    } else {
      // Fallback for browsers that don't support native sharing
      const url = `${window.location.origin}/update/${id}`;
      navigator.clipboard.writeText(url);
      // Could add a toast/notification here that URL was copied
    }
  }




  const [openReactionIndex, setOpenReactionIndex] = useState(null);

  const [isAllowedEditing, setIsAllowedEditing] = useState(false);

  const [openMenuIndex, setOpenMenuIndex] = useState(null);
  const menuRefs = useRef({});

  // const [info, setInfo] = useState({
  //   total: 0,
  //   pending: 0,
  //   publishedThisMonth: 0,
  //   publishedThisYear: 0,
  // });

  // const [notesList, setNotesList] = useState([]);

  const handleEditNote = (id) => {
    // setIsEditUpgradeNote(true);
    // setSelectedCategory('editNote');
    setRef(id);
    navigate(`/update/${id}?edit=true`);
  }


  const handleFixedNote = async (id, fixed) => {
    // navigate(`/update/${id}?fixed=true`);
    try {
      await dispatch(fixedNote({
        id: id,
        lan: language,
        fixed: fixed
      }));
    } catch (error) {
      console.log('error', error);
    }
  }


  const handleAddNote = () => {
    const id = uuidv4();
    navigate(`/update/${id}?edit=true`);
  }

  const handleReaction = async (reactionKey, id) => {
    try {

      const current = parseInt((notes || []).find((n) => n.id === id)?.info?.[reactionKey]) || 0;
      const updatedNotes = (notes || []).map((n) =>
        n.id === id
          ? { ...n, info: { ...(n.info || {}), [reactionKey]: current + 1 } }
          : n
      );

      await dispatch(updateReactionNote({
        id: id,
        lan: language,
        info: reactionKey
      }));

      dispatch(setNotes(updatedNotes));
      setOpenReactionIndex(null);
    } catch (error) {
      console.log('error', error);
    }

  }



  // useEffect(() => {
  //   if (categoryId) {
  //     setSelectedCategory(categoryId);
  //   } else {
  //     setSelectedCategory(null);
  //   }
  // }, [categoryId]);





  useEffect(() => {
    const translationId = localStorage.getItem("translationId");
    document.title = `${translationId?.replace(translationId
      ?.slice(translationId?.length - 3, translationId?.length), 'GPT')
      ?.toUpperCase() || t("ChatView:facturaGPT")} - ${t('helpCenter')}`;
  }, [])


  useEffect(() => {
    fn()
    // if (categoryId) {
    //   setSelectedCategory(categoryId);
    // }
  }, [categoryId, language, searchTerm]);
  // }, [categoryId]);

  useEffect(() => {
    if (user?.role === 'superadmin' || user?.role === 'admin') {
      setIsAllowedEditing(true);
    } else {
      setIsAllowedEditing(false);
    }
  }, [user]);


  // useEffect(() => {
  // }, [categoryId]);
  // }, [localStorage.getItem("language"), selectedCategory, categoryId, searchTerm]);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (openMenuIndex !== null) {
        const container = menuRefs.current[openMenuIndex];
        if (container && !container.contains(event.target)) {
          setOpenMenuIndex(null);
        }
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [openMenuIndex]);


  const handleDeleteNote = async (id) => {
    console.log('id delete note', id);
    // let language = 'spanish';
    // if (localStorage.getItem("language")) {
    //   language = localStorage.getItem("language").toLowerCase() || "spanish";
    // }
    try {

      if (id === 'all') {
        dispatch(deleteUpdateNote({ id: 'all' }));
        dispatch(setNotes([]));
        dispatch(setNote(null));
      } else {
        dispatch(deleteUpdateNote({
          id: id,
          lan: language
        }));

        if (categoryId) {
          // dispatch(setNote(null));
          navigate(`/update`);
        }
        // const newNotes = notes.filter((note) => (note.id !== id));
        // dispatch(setNotes(newNotes));
      }
    } catch (error) {
      console.log('error delete note', error);
    }


  }


  const handleLanguage = (language) => {
    localStorage.setItem("language", language);
    i18n.changeLanguage(language);
    fn();
  }

  return (
    <div className={styles.HelpPage}>
      <Navbar />
      {/* {isEditUpgradeNote && ( */}
      {(categoryId && edit) ? (
        <EditUpdateNote
          language={language}
          setLanguage={setLanguage}
          note={note}
          handleDeleteNote={handleDeleteNote}
        />
      ) : (categoryId && !edit) ? (
        <div className={styles.updatePageInfoContainer}>
          <div className={styles.updatePageInfoButtons}>
            <button
              onClick={() => navigate('/update')}
              style={{ marginRight: 'auto' }}
            >
              <IconCancel />
            </button>
            <button onClick={() => window.open(note?.pr, '_blank')}>
              <IconGithub />
            </button>
            <button onClick={() => handleEditNote(note?.id)}>
              <IconEdit />
            </button>

            <div className={styles.updatePageInfoCategory}>
              <button onClick={() => alert(note?.category)}>
                ver más
              </button>
            </div>
          </div>
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: '180px 1fr',
            }}
          >
            <div
              className={styles.updatePageInfoSection}
              style={{
                borderRight: '1px solid var(--db-background)',
                paddingRight: '10px'
              }}
            >
              <label>
                categoria
              </label>
              <b >
                {note?.name || 'Not found title'}
              </b>
            </div>
            <div className={styles.updatePageInfoSection}>
              <label>
                titulo
              </label>
              <b >
                {note?.name || 'Not found title'}
              </b>
            </div>
          </div>
          <div className={styles.updatePageInfoSection}>
            <label>
              descripcion
            </label>
            <p>
              {note?.description || 'Not found description'}
            </p>
          </div>
          {note?.tags && (
            <div className={styles.updatePageInfoSection}>
              <label>
                tags
              </label>
              <ul>
                {note?.tags?.map((tag, index) => (
                  <li key={index}>
                    {tag || 'Not found tag'}
                  </li>
                ))}
              </ul>
            </div>
          )}

          <div className={styles.updatePageInfoSection}>
            <label>
              pr
            </label>
            <a href={note?.pr || 'Not found pr'} target="_blank" rel="noopener noreferrer">
              {note?.pr || 'Not found pr'}
            </a>
          </div>
          <div className={styles.updatePageInfoSection}>
            <label>
              commir
            </label>
            <p>
              {note?.commit || 'Not found commit'}
            </p>
          </div>
          <div className={styles.updatePageInfoSection}>
            <label>
              note
            </label>
            <p>
              {note?.note || 'Not found note'}
            </p>
          </div>
          {notes?.length > 0 && (
            <div className={styles.updatePageInfoSuggestions}>
              <div>
                <b>
                  Total updates
                </b>
                <label>
                  10
                </label>
              </div>
              <ul>
                {notes?.map((item, index) => (
                  <li key={index}>
                    <b>
                      titulo
                    </b>
                    <p>
                      descripcion
                    </p>
                    <div>
                      <button>
                        button github
                      </button>
                      <div>
                        <span>
                          fire
                        </span>
                        <span>
                          idea
                        </span>
                        <span>
                          like
                        </span>
                      </div>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      ) : (
        <>
          <div className={styles.updatePageHeader}>
            <div className={styles.updatePageHeaderItem}>
              <b>
                Total Updates
              </b>
              <span>
                {info?.totalUpdates || '-'}
              </span>
            </div>
            <div className={styles.updatePageHeaderItem}>
              <b>
                Pendientes
              </b>
              <span>
                {info?.pendentUpdates || '-'}
              </span>
            </div>
            <div className={styles.updatePageHeaderItem}>
              <b>
                Publicados este mes
              </b>
              <span>
                {info?.monthUpdates || '-'}
              </span>
            </div>
            <div className={styles.updatePageHeaderItem}>
              <b>
                Publicados este año
              </b>
              <span>
                {info?.yearUpdates || '-'}
              </span>
            </div>
            {isAllowedEditing && (
              <>
                <div className={styles.updatePageHeaderItem}>
                  <button
                    className={styles.viewButton}
                    onClick={() => setIsAllowedEditing(false)}
                  >
                    <IconView />
                  </button>
                  <button onClick={() => handleAddNote()}>
                    <IconPlus />
                  </button>
                </div>
              </>
            )}
          </div>
          <div className={styles.updatePageHeaderInfo}>
            <div className={styles.updatePageHeaderInfoIcon}>
              <IconRefresh />
            </div>
            <div className={styles.updatePageHeaderInfoText}>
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
              placeholder={"Buscar update por título o fecha"}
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
          <ul className={styles.updateItems}>
            {notes?.map((item, index) => (
              <li
                key={index}
                className={`${styles.updateItem} ${index === 0 ? styles.active : ''}`}
              >
                <div className={styles.updateItemHeader}>
                  <div className={styles.updateItemHeaderLeft}>
                    <div className={styles.updateItemHeaderLeftTitle}>
                      <b onClick={() => handleOpenNote(item.id)}>
                        {item?.name || 'Not found title'}
                      </b>
                      <div className={styles.updateItemLanguages}>
                        <button
                          className={`${(language == 'spanish' || item?.translate) ? styles.active : styles.desactive}`}
                          onClick={() => handleLanguage('es')}
                        >
                          <IconSpain />
                        </button>
                        <button
                          className={`${(language == 'french' || item?.translate) ? styles.active : styles.desactive}`}
                          onClick={() => handleLanguage('fr')}
                        >
                          <IconFrench />
                        </button>
                        <button
                          className={`${(language == 'german' || item?.translate) ? styles.active : styles.desactive}`}
                          onClick={() => handleLanguage('de')}
                        >
                          <IconGerman />
                        </button>
                        <button
                          className={`${(language == 'italian' || item?.translate) ? styles.active : styles.desactive}`}
                          onClick={() => handleLanguage('it')}
                        >
                          <IconItaly />
                        </button>
                        <button
                          className={`${(language == 'japanese' || item?.translate) ? styles.active : styles.desactive}`}
                          onClick={() => handleLanguage('jpn')}
                        >
                          <IconJapan />
                        </button>
                        <button
                          className={`${(language == 'chinese' || item?.translate) ? styles.active : styles.desactive}`}
                          onClick={() => handleLanguage('zh')}
                        >
                          <IconChina />
                        </button>
                        <button
                          className={`${(language == 'portuguese' || item?.translate) ? styles.active : styles.desactive}`}
                          onClick={() => handleLanguage('pt')}
                        >
                          <IconPortugal />
                        </button>
                        <button
                          className={`${(language == 'english' || item?.translate) ? styles.active : styles.desactive}`}
                          onClick={() => handleLanguage('en')}
                        >
                          <IconUnitedStates />
                        </button>
                      </div>
                    </div>
                    {item?.tags && (
                      <div className={styles.updateItemHeaderLeftTags}>
                        {item?.tags?.map((tag, index) => (
                          <label key={index}>
                            {tag || 'Not found tag'}
                          </label>
                        ))}
                      </div>
                    )}
                    <p>
                      {item?.description || 'Not found description'}
                    </p>
                    <div className={styles.updateItemHeaderLeftInfo}>
                      {item?.status == 200 ? (
                        <button className={styles.statusApproveButton}>
                          <IconLock />
                          Aprobado
                        </button>
                      ) : item?.status == 300 ? (
                        <button className={styles.statusPendingButton}>
                          <IconLockOpen />
                          Pendiente de aprobar
                        </button>
                      ) : (
                        <button className={styles.statusCancelButton}>
                          Cancelado
                        </button>
                      )}
                      <span>
                        {item?.user?.name || 'Not found user'}
                      </span>
                      <span>
                        {new Date(item?.createdAt).toLocaleDateString('es-ES', { day: '2-digit', month: 'long', year: 'numeric' }) || 'Not found date'}
                      </span>
                      <span>
                        {new Date(item?.createdAt).toLocaleTimeString('es-ES', { hour: '2-digit', minute: '2-digit' }) || 'Not found time'}
                      </span>
                    </div>
                  </div>
                  <div
                    className={styles.updateItemHeaderRight}
                    ref={(el) => {
                      if (el) {
                        menuRefs.current[index] = el;
                      } else {
                        delete menuRefs.current[index];
                      }
                    }}
                  >
                    <button onClick={() => setOpenMenuIndex((prev) => (prev === index ? null : index))}>
                      <IconCog />
                    </button>
                    {openMenuIndex === index && (
                      <ul>
                        <li onClick={() => {
                          setOpenMenuIndex(null);
                          handleOpenNote(item.id);
                          handleDeleteNote(item.id);
                        }}>
                          Abrir
                        </li>
                        <li onClick={() => {
                          setOpenMenuIndex(null);
                          handleShareNote(item.id);
                          handleDeleteNote(item.id);
                        }}>
                          Compartir
                        </li>
                        <li onClick={() => {
                          setOpenMenuIndex(null);
                          handleEditNote(item.id);
                        }}>
                          Editar
                        </li>
                        <li onClick={() => {
                          setOpenMenuIndex(null);
                          handleDeleteNote(item.id);
                        }}>
                          Eliminar
                        </li>
                      </ul>
                    )}
                  </div>

                </div>
                {item?.pr && (
                  <ul className={styles.updateItemContent}>
                    <li>
                      Github metadatos internos
                    </li>
                    <li>
                      PR: {item?.pr || 'Not found pr'}
                    </li>
                    {item?.commit && (
                      <li>
                        Commit: {item?.commit || 'Not found commit'}
                      </li>
                    )}
                    {item?.note && (
                      <li>
                        Notas: {item?.note || 'Not found notes'}
                      </li>
                    )}
                  </ul>
                )}
                <div className={styles.updateItemButton}>
                  {user?.role === 'superadmin' || user?.role === 'admin' && (
                    <button
                      onClick={() => handleEditNote(item._id)}
                    >
                      <IconEdit />
                    </button>
                  )}
                  {(item?.pr && item.pr.startsWith('https://github.com/aythen3/facturagpt/pull')) && (
                    <button
                      onClick={() => window.open(item?.pr, '_blank')}
                    >
                      <IconGithub />
                    </button>
                  )}
                  {item?.fixed ? (
                    <button
                      onClick={() => handleFixedNote(item.id, false)}
                    >
                      <IconFixed />
                    </button>
                  ) : (
                    <button
                      onClick={() => handleFixedNote(item.id, true)}
                    >
                      <IconNotFixed />
                    </button>
                  )}
                </div>
                <div className={styles.updateItemReactions}>
                  <button onClick={() => setOpenReactionIndex((prev) => (prev === index ? null : index))}>
                    <IconHappy />
                    Reacionar
                    {openReactionIndex === index && (
                      <div className={styles.reactionSelector}>
                        <button onClick={(e) => { e.stopPropagation(); handleReaction('like', item.id); }}>👍</button>
                        <button onClick={(e) => { e.stopPropagation(); handleReaction('fire', item.id); }}>🔥</button>
                        <button onClick={(e) => { e.stopPropagation(); handleReaction('idea', item.id); }}>💡</button>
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
          {notes?.length == 0 && (
            <div className={styles.updateNotesContainerListEmpty}>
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



      <FooterLanding />
    </div>
  );
};

export default UpdatePage;







const EditUpdateNote = ({
  language,
  setLanguage,
  note,
  handleDeleteNote,
}) => {

  const { categoryId } = useParams();


  const { user } = useSelector((state) => state.user);

  const dispatch = useDispatch();
  const navigate = useNavigate();

  const [isLoading, setIsLoading] = useState(false);

  console.log('note', note);
  const [configuration, setConfiguration] = useState(
    //   {
    //   id: note?._id || null,
    //   name: note?.name || "",
    //   data: note?.data || "",
    //   note: note?.note || "",
    //   pr: note?.pr || "",
    //   description: note?.description || "",
    //   commit: note?.commit || "",
    //   status: 200
    // }
    {
      id: categoryId,
      ref: categoryId,
      translate: note?.translate || false,
      // ...(note?._id && { _id: note?._id }),
      name: note?.name || '',
      description: note?.description || '',
      note: note?.note || '',
      pr: note?.pr || '',
      commit: note?.commit || '',
      status: note?.status || 200,
      category: note?.category || '',
      info: {
        fire: note?.info?.fire || 0,
        like: note?.info?.like || 0,
        idea: note?.info?.idea || 0,
      }
    }
  );


  useEffect(() => {
    console.log('note333', note)
    if (note) {
      setConfiguration({
        ...configuration,
        ...note,
      });
    }
  }, [note]);


  const [tags, setTags] = useState(["mejora", "actualizacion", "integracion"]);





  const handleSaveNote = async () => {

    if (configuration?.category?.name == '' || configuration.name == '' || configuration.description == '') {
      alert('Todos los campos son requeridos');
      return;
    }

    setIsLoading(true);

    const response = await dispatch(updateNote({
      // lan: language,
      id: categoryId,
      ref: categoryId,
      lan: language,

      user: {
        id: user?.id,
        name: user?.name || 'Aythen',
      },

      translate: configuration?.translate,
      // category: {
      //   ref: categoryId,
      //   name: configuration?.category?.name,
      // },
      category: configuration?.category,
      info: {
        fire: configuration?.info?.fire,
        like: configuration?.info?.like,
        idea: configuration?.info?.idea,
      },
      tags: configuration?.tags,
      name: configuration.name,
      description: configuration?.description,
      note: configuration?.note,
      pr: configuration?.pr,
      commit: configuration?.commit,
      year: configuration?.year || new Date().getFullYear(),
      month: configuration?.month || new Date().getMonth() + 1,
      day: configuration?.day || new Date().getDate(),
      fixed: false,
      status: configuration?.status || 300,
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




  const [isGithub, setIsGithub] = useState(false);



  const handleLanguage = (language) => {
    localStorage.setItem("language", language);
    i18n.changeLanguage(language);

    console.log('language', language);
    switch (language) {
      case 'zh':
        setLanguage('chinese');
        break;
      case 'jpn':
        setLanguage('japanese');
        break;
      case 'pt':
        setLanguage('portuguese');
        break;
      case 'de':
        setLanguage('german');
        break;
      case 'it':
        setLanguage('italian');
        break;
      case 'fr':
        setLanguage('french');
        break;
      case 'en':
        setLanguage('english');
        break;
      case 'es':
        setLanguage('spanish');
        break;
      default:
        setLanguage(language);
    }

  }


  const [isLoadingTranslate, setIsLoadingTranslate] = useState(false);

  const handleTranslate = async () => {
    console.log('translate');
    try {
      setIsLoadingTranslate(true);

      if (isLoadingTranslate) return;

      const response = await dispatch(translateNote({
        lan: language,
        id: note?.id,
        // category: configuration?.category,
        // ...configuration,
      }));
      console.log('response translate', response);

      setIsLoadingTranslate(false);

    } catch (error) {
      console.log('error translate', error);
      setIsLoadingTranslate(false);
    }
  }

  const [isErrorAvatar, setIsErrorAvatar] = useState(false);

  return (
    <div className={styles.updatePageContainer}>
      <div className={styles.grid3}>
        <div className={styles.inputAvatar}>
          {isErrorAvatar ? (
            <div>
              {configuration?.user?.name ? configuration?.user?.name[0] || '-' : '-'}
            </div>
          ) : (
            <img
              onError={(e) => {
                setIsErrorAvatar(true);
              }}
              src={`https://facturagpt.com/api/user/avatar/${configuration?.user?.id}`}
              alt="avatar"
            />
          )}
          <span>
            {configuration?.user?.name || 'Not found user'}
          </span>
        </div>
        <div className={styles.inputDate}>
          {new Date().toLocaleDateString('es-ES', {
            day: 'numeric',
            month: 'long',
            year: 'numeric'
          })}
        </div>
        <div className={styles.inputTime}>
          {new Date().toLocaleTimeString('es-ES', {
            hour: '2-digit',
            minute: '2-digit',
            hour12: true
          })}
        </div>
      </div>


      <div className={styles.updateItemButton}>
        <button
          className={styles.cancelButton}
          onClick={() => {
            dispatch(setNote(null))
            navigate(`/update`)
          }}
        >
          <IconCancel />
        </button>

        {isGithub ? (
          <button
            className={styles.githubButton}
            onClick={() => setIsGithub(false)}
          >
            <IconGithub />
            Github
          </button>
        ) : (
          <button onClick={() => setIsGithub(true)}>
            <IconPR />
            PR
          </button>
        )}


        {configuration.status == 200 ? (
          <button
            className={styles.statusApproveButton}
            onClick={() => setConfiguration({ ...configuration, status: 300 })}
          >
            <IconLock />
            Aprobado
          </button>
        ) : configuration.status == 300 ? (
          <button
            className={styles.statusPendingButton}
            onClick={() => setConfiguration({ ...configuration, status: 400 })}
          >
            <IconLockOpen />
            Pendiente
          </button>
        ) : (
          <button
            className={styles.statusCancelButton}
            onClick={() => setConfiguration({ ...configuration, status: 200 })}
          >
            <IconCancel />
            Cancelado
          </button>
        )}

        {configuration.id && (
          <button
            className={styles.deleteButton}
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
            <IconSave />
            Guardar
          </button>
        )}
      </div>
      {!isGithub ? (
        <>
          <TagsEditor
            tags={configuration.tags}
            setTags={(updater) => {
              setConfiguration((prev) => {
                const nextTags = typeof updater === 'function'
                  ? updater(prev.tags || [])
                  : updater;
                return { ...prev, tags: nextTags };
              });
            }}
          />




          <div className={styles.input}>
            <label>
              Titulo
            </label>
            <input
              type="text"
              value={configuration.name}
              onChange={(e) => setConfiguration({ ...configuration, name: e.target.value })}
            />
          </div>

          <div className={styles.grid2}>
            <div className={styles.input}>
              <label>
                Idioma
              </label>
              <select
                // value={localStorage.getItem("language")?.toLowerCase() || "español"}
                value={language || "spanish"}
                onChange={(e) => handleLanguage(e.target.value)}
              >
                <option value="spanish">Español</option>
                <option value="english">English</option>
                <option value="portuguese">Português</option>
                <option value="italian">Italiano</option>
                <option value="french">Français</option>
                <option value="german">Deutsch</option>
                <option value="chinese">日本語</option>
                <option value="japanese">普通话</option>
              </select>
            </div>
            <div className={styles.input}>
              <label>
                Categoria
              </label>
              <input
                type="text"
                value={configuration?.category}
                // onChange={(e) => setConfiguration({ ...configuration, category: { ...configuration.category, name: e.target.value } })}
                onChange={(e) => setConfiguration({ ...configuration, category: e.target.value })}
              />
            </div>


          </div>

          <MiniWordDocs
            configuration={configuration}
            setConfiguration={(value) => {
              setConfiguration((prev) => ({ ...prev, description: value }));
            }}
          // handleConfigurationChange={handleConfigurationChange}
          // message={forToMessage.message}
          // setMessage={setForToMessage}
          // autoResize={true}
          />

          <div className={styles.grid2}>
            <div className={styles.updateItemReactions}>
              <div>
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
            <div className={styles.updateItemLanguages}>
              <button
                className={`${styles.translateButton} ${isLoadingTranslate ? styles.loading : ''}`}
                onClick={() => handleTranslate()}
              >
                <IconTranslate />
              </button>
              <button
                className={`${(language == 'spanish' || configuration?.translate) ? styles.active : styles.desactive}`}
                onClick={() => handleLanguage('es')}
              >
                <IconSpain />
              </button>
              <button
                className={`${(language == 'french' || configuration?.translate) ? styles.active : styles.desactive}`}
                onClick={() => handleLanguage('fr')}
              >
                <IconFrench />
              </button>
              <button
                className={`${(language == 'german' || configuration?.translate) ? styles.active : styles.desactive}`}
                onClick={() => handleLanguage('de')}
              >
                <IconGerman />
              </button>
              <button
                className={`${(language == 'italian' || configuration?.translate) ? styles.active : styles.desactive}`}
                onClick={() => handleLanguage('it')}
              >
                <IconItaly />
              </button>
              <button
                className={`${(language == 'japanese' || configuration?.translate) ? styles.active : styles.desactive}`}
                onClick={() => handleLanguage('jpn')}
              >
                <IconJapan />
              </button>
              <button
                className={`${(language == 'chinese' || configuration?.translate) ? styles.active : styles.desactive}`}
                onClick={() => handleLanguage('zh')}
              >
                <IconChina />
              </button>
              <button
                className={`${(language == 'portuguese' || configuration?.translate) ? styles.active : styles.desactive}`}
                onClick={() => handleLanguage('pt')}
              >
                <IconPortugal />
              </button>
              <button
                className={`${(language == 'english' || configuration?.translate) ? styles.active : styles.desactive}`}
                onClick={() => handleLanguage('en')}
              >
                <IconUnitedStates />
              </button>
            </div>
          </div>
        </>
      ) : (
        <div className={styles.updateItemGithub}>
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
      )}
    </div>
  )
}





const TagsEditor = ({
  tags = [],
  setTags = () => { },
}) => {
  const [inputValue, setInputValue] = useState("");
  const [isInputVisible, setIsInputVisible] = useState(false);
  const inputRef = useRef(null);

  useEffect(() => {
    if (isInputVisible) {
      inputRef.current?.focus();
    }
  }, [isInputVisible]);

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
      setIsInputVisible(false);
    }
  };

  return (
    <div className={styles.updateItemTags}>
      <div className={styles.updateItemTagsList}>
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
        {!isInputVisible && (
          <button type="button" onClick={() => setIsInputVisible(true)}>
            +
          </button>
        )}
      </div>
      {isInputVisible && (
        <input
          ref={inputRef}
          type="text"
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
          onKeyDown={handleKeyDown}
          onBlur={() => setIsInputVisible(false)}
          placeholder="Añade un tag y pulsa Enter"
          className={styles.tagsInput}
        />
      )}
    </div>
  );
};

