import React, { useRef, useState } from "react";
import styles from "./InfoBill.module.css";
import arrowDown from "../../assets/arrowDownBold.svg";
import NewAsset from "../NewAsset/NewAsset";
import InfoClientBill from "./InfoClientBill/InfoClientBill";
import profileImage from "../../assets/profileIcon.svg";
import AddTax from "../AddTax/AddTax";
import AddDiscount from "../AddDiscount/AddDiscount";
import NewContact from "../NewContact/NewContact";
import { DndContext, closestCenter } from "@dnd-kit/core";
import { SortableContext, useSortable, arrayMove } from "@dnd-kit/sortable";
import ContactsPopup from "../ContactsPopup/ContactsPopup";
import AssetLine from "../AssetLine/AssetLine";
import { ReactComponent as WhiteFolder } from "../../assets/whiteFolder.svg";
import { ReactComponent as GrayChevron } from "../../assets/grayChevron.svg";
import { ReactComponent as ArrowSquare } from "../../assets/whiteArrowSquareIn.svg";
import { ReactComponent as ArrowSquareInGreen } from "../../assets/ArrowSquareInGreen.svg";
import { ReactComponent as AssettSectionIcon } from "../../assets/AssettSectionIcon.svg";
import { ReactComponent as ContactSectionIcon } from "../../assets/ContactSectionIcon.svg";
import { ReactComponent as DocSectionIcon } from "../../assets/DocSectionIcon.svg";
import { ReactComponent as Lupa } from "../../assets/searchGray.svg";
import SearchSVG from "../Automate/svgs/SearchSVG";

import { ReactComponent as GreenFileDesk } from "../../assets/GreenFileDesk.svg";
import ParameterGrab from "../ParameterGrab/ParameterGrab";
import { deleteAssets } from "../../../../actions/assets";
import { useDispatch, useSelector } from "react-redux";
import { getOneDocsById } from "../../../../actions/docs";
import { useTranslation } from "react-i18next";
import FileInputImport from "../Automate/Components/FileInput/Import";
import SelectLocation from "../SelectLocation/SelectLocation";
import CustomAutomationsWrapper from "../CustomAutomationsWrapper/CustomAutomationsWrapper";
import InputComponent from "../InputComponent/InputComponent";
import CustomDropdown from "../CustomDropdown/CustomDropdown";
import OptionsSwitchComponent from "../OptionsSwichComponent/OptionsSwitchComponent";
import Advertency from "../Automate/Components/Advertency/Advertency";
import DocSection from "./DocSection/DocSection";
import SkeletonScreen from "../SkeletonScreen/SkeletonScreen";
const InfoBill = ({
  stateAsset,
  setStateAsset,
  stateContact,
  setStateContact,
  stateDoc,
  setStateDoc,
  isNewBill
}) => {
  const dispatch = useDispatch();
  const [t] = useTranslation("InfoBill");

  const contactsRef = useRef(null);
  const [newAsset, setNewAsset] = useState(false);
  const [parametersEditing, setParametersEditing] = useState({});
  const [articlesEditing, setArticlesEditing] = useState({});
  const [editBaseImport, setEditBaseImport] = useState({});
  const [seeParameters, setSeeParameters] = useState(true);
  const [seeArticles, setSeeArticles] = useState(true);
  const [articlesTags, setArticlesTags] = useState({});
  const [parameters, setParameters] = useState([]);
  const [isAnimating, setIsAnimating] = useState(false);
  const [articles, setArticles] = useState([]);
  const [showTaxModal, setShowTaxModal] = useState(false);
  const [showDiscountModal, setShowDiscountModal] = useState(false);
  const [showNewContactPopup, setShowNewContactPopup] = useState(false);
  const [taxQuantity, setTaxQuantity] = useState();
  const [editingTax, setEditingTax] = useState(false);
  const [discountQuantity, setDiscountQuantity] = useState();
  const [editingDiscount, setEditingDiscount] = useState(false);
  const [showSelectOutputLocation, setShowSelectOutputLocation] =
    useState(false);
  const [showCategory, setShowCategory] = useState(false);
  const formAutomateContainerRef = useRef();
  const automate = useSelector((state) => state.automate);
  const [isFocused, setIsFocused] = useState(false);
  const [inputValue, setInputValue] = useState("")
  const [showContent, setShowContent] = useState({
    info1: false,
    info2: false,
    info3: false,
  });

  const [expandedId, setExpandedId] = useState(null);
  const [indexSelected, setIndexSelected] = useState(null)
  const [update, setUpdate] = useState(false)

const toggleExpanded = (id, index) => {
  if(id === expandedId){
    setExpandedId(null);
  setIndexSelected(null)
  }else{
    setExpandedId(prev => (prev === id ? null : id));
    setIndexSelected(index)
  }
};


  const toggleEditing = (id) => {
    setParametersEditing((prev) => ({
      ...prev,
      [id]: !prev[id],
    }));
  };

  const toggleArticleEditing = (id) => {
    setArticlesEditing((prev) => ({
      ...prev,
      [id]: !prev[id],
    }));
  };

  const handleEditBaseImport = (id) => {
    setEditBaseImport((prev) => ({
      ...prev,
      [id]: !prev[id],
    }));
  };

  const handleAddParameter = () => {
    const newParameter = {
      id: Date.now(),
      name: `${t("parameter")} ${parameters.length + 1}`,
      value: `${t("parameterValue")} ${parameters.length + 1}`,
    };
    setParameters((prev) => [...prev, newParameter]);
  };



  const handleDeleteActivo = (id) => {
    setStateDoc((prev) => ({
      ...prev,
      assets: (prev.assets || []).filter((param) => param.id !== id),
    }));
  };
  

  const handleDragEnd = (event) => {
    const { active, over } = event;
    if (active.id !== over.id) {
      setStateDoc((prevState) => {
        const oldIndex = prevState.assets.findIndex((item) => item._id === active.id);
        const newIndex = prevState.assets.findIndex((item) => item._id === over.id);
  
        if (oldIndex === -1 || newIndex === -1) return prevState;
  
        const newAssets = arrayMove(prevState.assets, oldIndex, newIndex);
  
        return {
          ...prevState,
          assets: newAssets
        };
      });
    }
  };
  
  const handleDragEndParameters = (event) => {
    const { active, over } = event;
    if (active.id !== over.id) {
      setParameters((prev) => {
        const oldIndex = prev.findIndex((item) => item.id === active.id);
        const newIndex = prev.findIndex((item) => item.id === over.id);
        return arrayMove(prev, oldIndex, newIndex);
      });
    }
  };
  const handleInputChange = (id, field, value, index) => {
    setUpdate(index);
    setStateDoc((prevState) => {
      const updatedAssets = prevState.assets.map((article) =>
        article._id === id ? { ...article, [field]: value } : article
      );
      return {
        ...prevState,
        assets: updatedAssets,
      };
    });
  };
  
  const handleInputChangeDiscount = (id, value) => {
    setStateDoc((prevState) => {
      const updatedAssets = prevState.assets.map((article) =>
        article._id === id
          ? { ...article, DiscountQuantity: { quantity: value } }
          : article
      );
      return {
        ...prevState,
        assets: updatedAssets,
      };
    });
  };
  

  const handleDeleteAsset = async (id) => {
    try {
      // Eliminar en base de datos
      await dispatch(deleteAssets({ clientSelected: id }));
  
      // Si el documento ya existe en la base de datos, recargar desde el servidor
      if (stateDoc?._id && !stateDoc._id.includes("uuidv4")) {
        const response = await dispatch(
          getOneDocsById({
            docId: stateDoc._id,
          })
        );
  
        if (response.payload) {
          setStateDoc((prev) => ({
            ...prev,
            ...response.payload.doc,
            assets: response.payload.assets || [],
          }));
        }
      } else {
        // Si es un nuevo documento o falla el fetch, actualizar solo localmente
        setStateDoc((prev) => ({
          ...prev,
          assets: prev.assets.filter((asset) => asset._id !== id),
        }));
      }
    } catch (error) {
      console.error("Error deleting asset:", error);
      // Incluso si falla, actualizar localmente
      setStateDoc((prev) => ({
        ...prev,
        assets: prev.assets.filter((asset) => asset._id !== id),
      }));
    }
  };
  


  const getFilterOptions = (label) => {
    return label.conditions.length > 0
      ? label.conditions
      : [t("noOptionsAvailable")];
  };

  const [draggedItem, setDraggedItem] = useState(null);

  const handleDragStart = (e, index) => {
    setDraggedItem(index);
    e.target.classList.add(styles.dragging);
  };

  /* Start Date */
  const [startDate, setStartDate] = useState("");
  const startDateInputRef = useRef(null);
  const [showStartDate, setShowStartDate] = useState(false);
  const handleLabelClickStartDate = () => {
    if (startDateInputRef.current) {
      startDateInputRef.current.showPicker(); // Abre el selector de fecha
    }
  };

  /* End Date */
  const [endDate, setEndDate] = useState("");
  const endDateInputRef = useRef(null);
  const [showEndDate, setShowEndDate] = useState(false);
  const handleLabelClickEndDate = () => {
    if (endDateInputRef.current) {
      endDateInputRef.current.showPicker(); // Abre el selector de fecha
    }
  };

  const [selectedSection,setSelectedSection] = useState(0)

  const handleBlur = (event) => {
    setTimeout(() => {
      if (
        contactsRef.current &&
        !contactsRef.current.contains(event.relatedTarget)
      ) {
        setIsFocused(false);
      }
    }, 100);
  };

  const handleAssetClick = (asset) => {
    setStateDoc((prev) => ({
      ...prev,
      assets: [...(prev.assets || []), asset],
    }));
    setIsFocused(false); // Cierra el dropdown después de seleccionar
  };
  

  return (
    <div className={styles.infoBillContainer}>
      <div className={styles.btnSectionsSelector}>
        <button
          onClick={() => setSelectedSection(0)}
          className={selectedSection === 0 ? styles.sectionSelect : ''}
        >
          <DocSectionIcon />
        </button>
        <button
          onClick={() => setSelectedSection(1)}
          className={selectedSection === 1 ? styles.sectionSelect : ''}
        >
          <ContactSectionIcon />
        </button>
        <button
          onClick={() => setSelectedSection(2)}
          className={selectedSection === 2 ? styles.sectionSelect : ''}
        >
          <AssettSectionIcon />
        </button>
      </div>
      {selectedSection === 0 ? (
        <DocSection stateDoc={stateDoc} setStateDoc={setStateDoc} />
      ) : selectedSection === 1 ? (
        <div>
          <InfoClientBill
            textareaPlaceHolder={t("textareaPlaceHolderContact")}
            urlImg={profileImage}
            placeholderInput={t("placeholderInputContact")}
            setShowNewContact={setShowNewContactPopup}
            contact={stateDoc?.contacts}
            setStateContact={setStateDoc}
            stateDoc={stateDoc}
            textHeader={t("textHeader")}
            type="contact"
            setNewAssetFather={setNewAsset}
          />
        </div>
      ) : selectedSection === 2 ? (
        <>
          <div
            className={styles.inputContainer}
            // style={{ background: !editing && "transparent" }}
          >
            <Lupa />
            <input
              type="text"
              placeholder={"Buscar Activos"}
              // disabled={!editing}
              onFocus={() => setIsFocused(true)}
              onBlur={handleBlur}
              onChange={(e) => setInputValue(e.target.value)}
              value={inputValue}
              className={styles.searchContactInput}
            />
            {isFocused && inputValue.length > 0 && (
              <ContactsPopup
                ref={contactsRef}
                // handleContactClick={handleContactClick}
                handleAssetClick={handleAssetClick}
                // setShowNewContact={setShowNewContact}
                type={"asset"}
                inputValue={inputValue}
                // setNewContact={setNewContact}
                setNewAsset={setNewAsset}
              />
            )}
          </div>

          {stateDoc?.assets.length > 0 ? (
            <DndContext
              collisionDetection={closestCenter}
              onDragEnd={handleDragEnd}
            >
              <SortableContext items={stateDoc?.assets.map((item) => item._id)}>
                <div
                  className={styles.parametersInfo}
                  style={{
                    height: seeArticles ? "auto" : "0px",
                    padding: seeArticles ? "20px 0" : "0px",
                    borderBottom: !seeArticles && "1px solid transparent",
                  }}
                >
                  <div className={styles.articleBill}>
                    {stateDoc?.assets.map((item, index) => (
                      <AssetLine
                        update={update}
                        setUpdate={setUpdate}
                        endItem={stateDoc?.assets.length-1}
                        index={index}
                        indexSelected={indexSelected}
                        expanded={expandedId === item._id}
                        toggleExpanded={() => toggleExpanded(item._id, index)}
                        key={item._id}
                        article={item}
                        id={item._id}
                        articlesEditing={articlesEditing}
                        editBaseImport={editBaseImport}
                        toggleArticleEditing={toggleArticleEditing}
                        handleDeleteActivo={handleDeleteActivo}
                        setShowTaxModal={setShowTaxModal}
                        setShowDiscountModal={setShowDiscountModal}
                        handleEditBaseImport={handleEditBaseImport}
                        handleInputChange={handleInputChange}
                        handleDeleteAsset={handleDeleteAsset}
                        setNewAsset={setNewAsset}
                        taxQuantity={taxQuantity}
                        setEditingTax={setEditingTax}
                        editingTax={editingTax}
                        handleInputChangeDiscount={handleInputChangeDiscount}
                        discountQuantity={discountQuantity}
                        editingDiscount={editingDiscount}
                      />
                    ))}
                  </div>
                </div>
              </SortableContext>
            </DndContext>
          ) : (
            <div className={styles.skeletonScreenInfoBill}>
              <SkeletonScreen
                labelText={t("noAssetFound")}
                helperText={t("yourAssetsListedHere")}
                showInput={true}
                enableLabelClick={false}
              />
            </div>
          )}
        </>
      ) : (
        ""
      )}

      {/* <div className={styles.infoBill}>
        <InfoClientBill
          textareaPlaceHolder={t("textareaPlaceHolderContact")}
          urlImg={profileImage}
          placeholderInput={t("placeholderInputContact")}
          setShowNewContact={setShowNewContactPopup}
          contact={stateContact}
          setStateContact={setStateContact}
          stateDoc={stateDoc}
          textHeader={t("textHeader")}
          type="contact"
          setNewAssetFather={setNewAsset}
        />
      </div> */}
      {/* <div className={styles.parameters}>
        <div className={styles.addParameters}>
          <button onClick={handleAddParameter}>{t("AddNewParameter")}</button>
        </div>
        <div
          className={styles.seeParameters}
          onClick={() => setSeeParameters((prev) => !prev)}
        >
          <p>
            <img
              src={arrowDown}
              alt="Icon"
              className={seeParameters && styles.arrowDown}
            />
            {t("parameters")}{" "}
            {parameters.length > 1 && `(${parameters.length})`}
          </p>
        </div>
        {parameters.length >= 1 && (
          <DndContext
            collisionDetection={closestCenter}
            onDragEnd={handleDragEndParameters}
          >
            <SortableContext items={parameters.map((item) => item.id)}>
              <div
                className={styles.parametersInfo}
                style={{
                  height: seeParameters ? "auto" : "0px",
                  padding: seeParameters ? "20px 0" : "0px",
                  borderBottom: !seeParameters && "1px solid transparent",
                }}
              >
                {parameters.map((param) => (
                  <ParameterGrab
                    article={param}
                    parametersEditing={parametersEditing}
                    toggleEditing={toggleEditing}
                    handleDeleteParameter={handleDeleteParameter}
                  />
                ))}
              </div>
            </SortableContext>
          </DndContext>
        )}

        <InfoClientBill
          textareaPlaceHolder={t("textareaPlaceHolderAsset")}
          urlImg={profileImage}
          setShowNewContact={setShowNewContactPopup}
          placeholderInput={t("placeholderInputAsset")}
          showSearch={false}
          stateDoc={stateDoc}
          textHeader={t("textHeader")}
          type="asset"
          setStateAsset={setStateAsset}
        />
        <div className={styles.addParameters}>
          <button onClick={handleAddActivo}>{t("addAsset")}</button>
        </div>
        <div
          className={styles.seeParameters}
          onClick={() => setSeeArticles((prev) => !prev)}
        >
          <p>
            <img
              src={arrowDown}
              alt="Icon"
              className={seeArticles && styles.arrowDown}
            />
            {t("assetLine")}{" "}
            {stateAsset?.length > 0 && `(${stateAsset?.length})`}
          </p>
        </div>
        {stateAsset?.length >= 1 && (
          <DndContext
            collisionDetection={closestCenter}
            onDragEnd={handleDragEnd}
          >
            <SortableContext items={stateAsset.map((item) => item._id)}>
              <div
                className={styles.parametersInfo}
                style={{
                  height: seeArticles ? "auto" : "0px",
                  padding: seeArticles ? "20px 0" : "0px",
                  borderBottom: !seeArticles && "1px solid transparent",
                }}
              >
                <div className={styles.articleBill}>
                  {stateAsset.map((item) => (
                    <AssetLine
                      key={item._id}
                      article={item}
                      id={item._id}
                      articlesEditing={articlesEditing}
                      editBaseImport={editBaseImport}
                      toggleArticleEditing={toggleArticleEditing}
                      handleDeleteActivo={handleDeleteActivo}
                      setShowTaxModal={setShowTaxModal}
                      setShowDiscountModal={setShowDiscountModal}
                      handleEditBaseImport={handleEditBaseImport}
                      handleInputChange={handleInputChange}
                      handleDeleteAsset={handleDeleteAsset}
                      setNewAsset={setNewAsset}
                      taxQuantity={taxQuantity}
                      setEditingTax={setEditingTax}
                      editingTax={editingTax}
                      handleInputChangeDiscount={handleInputChangeDiscount}
                      discountQuantity={discountQuantity}
                      editingDiscount={editingDiscount}
                    />
                  ))}
                </div>
              </div>
            </SortableContext>
          </DndContext>
        )}

        {isNewBill && (


   <>
        <FileInputImport
          configuration={stateAsset}
          handleConfigurationChange={handleConfigurationChange}
          setShowSelectOutputLocation={setShowSelectOutputLocation}
          setShowCategory={setShowCategory}
          formAutomateContainerRef={formAutomateContainerRef}
          renderedInBillComponent={true}
        />

        <CustomAutomationsWrapper
          Icon={<WhiteFolder />}
          showContent={showContent.info2}
        >
          <div
            className={`${styles.infoContainerWrapper}`}
         
          >
            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: "10px",
              }}
            >
              {showContent.info2 && <GreenFileDesk />}
              <div className={styles.infoContainer}>
                <div>{t("wantSaveRecurrentDoc")}</div>
                <span>{t("selectFrequencyRecurrentDoc")}</span>
              </div>
            </div>
            <OptionsSwitchComponent
              border={"none"}
              marginLeft={"auto"}
              isChecked={stateAsset?.createRecurrentDocu || false}
              setIsChecked={(value) =>
                handleConfigurationChange("createRecurrentDocu", value)
              }
            />
          </div>
          <div
            className={`${styles.contentContainer} ${stateAsset?.createRecurrentDocu ? styles.active : styles.disabled}`}
          >
            <div className={styles.contentInput}>
              <span className={styles.quantityContainer}>
                <div className={styles.quantityContent}>
                  <div
                    className={styles.quantityContent}
                    style={{ position: "relative" }}
                    onClick={() => setShowStartDate(!showStartDate)}
                  >
                    <label
                      onClick={handleLabelClickStartDate}
                      style={{
                        cursor: "pointer",
                        width: "100%",
                        background: "#f4f4f4",
                        height: "35px",
                        borderRadius: "8px",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        margin: 0,
                      }}
                    >
                      {startDate ? startDate : t("from")}
                    </label>
                    <input
                      ref={startDateInputRef}
                      id="startDate"
                      type="date"
                      onChange={(e) => {
                        setStartDate(e.target.value);
                        handleConfigurationChange("startDate", e.target.value);
                      }}
                      value={startDate}
                      style={{
                        position: "absolute",
                        top: "100%", // Coloca el popup debajo del label
                        left: "0",
                        width: "1px", // Lo hace prácticamente invisible
                        height: "1px",
                        opacity: 0,
                        pointerEvents: "none", // Evita que interfiera con otros elementos
                      }}
                    />
                  </div>
                </div>

                <div
                  className={styles.quantityContent}
                  style={{ position: "relative" }}
                  onClick={() => setShowEndDate(!showEndDate)}
                >
                  <label
                    onClick={handleLabelClickEndDate}
                    style={{
                      cursor: "pointer",
                      width: "100%",
                      background: "#f4f4f4",
                      height: "35px",
                      borderRadius: "8px",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      // padding: "0 10px",
                      margin: 0,
                    }}
                  >
                    {endDate ? endDate : t("until")}
                  </label>
                  <input
                    ref={endDateInputRef}
                    id="endDate"
                    type="date"
                    min={startDate}
                    onChange={(e) => {
                      setEndDate(e.target.value);
                      handleConfigurationChange("endDate", e.target.value);
                    }}
                    value={endDate}
                    style={{
                      position: "absolute",
                      top: "100%", // Coloca el popup debajo del label
                      left: "0",
                      width: "1px", // Lo hace prácticamente invisible
                      height: "1px",
                      opacity: 0,
                      pointerEvents: "none", // Evita que interfiera con otros elementos
                    }}
                    onBlur={() => setShowEndDate(false)}
                  />
                </div>
              </span>
            </div>
            {true && (
              <>
                <CustomAutomationsWrapper
                  Icon={<ArrowSquare />}
                  showContent={stateAsset?.selectStandardExport}
                >
                  <div
                    className={styles.infoContainerWrapper}
                 
                  >
                    <div
                      style={{
                        display: "flex",
                        alignItems: "center",
                        gap: "10px",
                      }}
                    >
                      {stateAsset?.selectStandardExport && (
                        <ArrowSquareInGreen height="65px" width="65px" />
                      )}
                      <div className={styles.infoContainer}>
                        <div>{t("automaticallyRenameFiles")}</div>
                        <span>{t("setClearCustomNames")}</span>
                      </div>
                    </div>
                    <OptionsSwitchComponent
                      border={"none"}
                      marginLeft={"auto"}
                      isChecked={stateAsset?.selectStandardExport || false}
                      setIsChecked={(value) =>
                        handleConfigurationChange("selectStandardExport", value)
                      }
                    />
                  </div>
                  <div
                    className={`${styles.contentContainer} ${stateAsset?.selectStandardExport ? styles.active : styles.disabled}`}
                  >
                    <InputComponent
                      value={stateAsset?.renameFile}
                      setValue={(value) =>
                        handleConfigurationChange("renameFile", value)
                      }
                      placeholder={
                        t('write[id][title]toCustomDocuments')
                      }
                    />
               
                  </div>
                </CustomAutomationsWrapper>
             
              </>
            )}
          </div>
        </CustomAutomationsWrapper></>
        )}

        {showSelectOutputLocation && (
          <SelectLocation
            onClose={() => setShowSelectOutputLocation(false)}
            pickLocation={(location) => {
              handleConfigurationChange("folderLocation", location);
            }}
            emailListColab={(emailListColab) => {
              handleConfigurationChange("emailListColab", emailListColab);
            }}
            configuration={stateAsset}
          />
        )}

        {showDiscountModal && (
          <AddDiscount
            setShowDiscountModal={setShowDiscountModal}
            isAnimating={isAnimating}
            setIsAnimating={setIsAnimating}
            setEditingDiscount={setEditingDiscount}
            setDiscountQuantity={setDiscountQuantity}
          />
        )}
        {showTaxModal && (
          <AddTax
            setShowTaxModal={setShowTaxModal}
            isAnimating={isAnimating}
            setIsAnimating={setIsAnimating}
            setTaxQuantity={setTaxQuantity}
            setEditingTax={setEditingTax}
          />
        )}
        {showNewContactPopup && (
          <NewContact setShowNewContact={setShowNewContactPopup} />
        )}
      </div> */}
      {newAsset && <NewAsset setNewAsset={setNewAsset} />}
    </div>
  );
};

export default InfoBill;
