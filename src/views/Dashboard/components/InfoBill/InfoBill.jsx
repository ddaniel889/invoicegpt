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
import AssetLine from "../AssetLine/AssetLine";
import { ReactComponent as WhiteFolder } from "../../assets/whiteFolder.svg";
import { ReactComponent as GrayChevron } from "../../assets/grayChevron.svg";
import { ReactComponent as ArrowSquare } from "../../assets/whiteArrowSquareIn.svg";
import { ReactComponent as ArrowSquareInGreen } from "../../assets/ArrowSquareInGreen.svg";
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
const InfoBill = ({
  stateAsset,
  setStateAsset,
  stateContact,
  setStateContact,
  stateDoc,
  isNewBill
}) => {
  const dispatch = useDispatch();
  const [t] = useTranslation("InfoBill");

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
  const [showContent, setShowContent] = useState({
    info1: false,
    info2: false,
    info3: false,
  });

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
  const handleAddActivo = () => {
    const newActivo = {
      quantity: 1.0,
      baseImport: "0.0€",
      amount: "0.0 €",
      id: Date.now(),
      name: ``,
      description: ``,
    };
    setStateAsset((prev) => {
      return prev ? [...prev, newActivo]:  [newActivo]});
  };

  const handleDeleteParameter = (id) => {
    setParameters((prev) => prev.filter((param) => param.id !== id));
  };
  const handleDeleteActivo = (id) => {
    setStateAsset((prev) => prev.filter((param) => param.id !== id));
  };

  const handleDragEnd = (event) => {
    const { active, over } = event;
    if (active.id !== over.id) {
      setStateAsset((prev) => {
        const oldIndex = prev.findIndex((item) => item._id === active.id);
        const newIndex = prev.findIndex((item) => item._id === over.id);
        return arrayMove(prev, oldIndex, newIndex);
      });
      console.log("activo", active.id);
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
      console.log(active.id);
    }
  };

  const handleInputChange = (id, field, value) => {
    setStateAsset((prev) =>
      prev.map((article) =>
        article._id === id ? { ...article, [field]: value } : article
      )
    );
  };
  const handleInputChangeDiscount = (id, value) => {
    setStateAsset((prev) =>
      prev.map((article) =>
        article._id === id
          ? { ...article, DiscountQuantity: { quantity: value } }
          : article
      )
    );
  };

  const handleDeleteAsset = async (id) => {
    console.log("id del asset a eliminar", id);
    await dispatch(deleteAssets({ clientSelected: id }));
    console.log("=======================");

    const response = await dispatch(
      getOneDocsById({
        docId: stateDoc._id,
      })
    );
    if (response.payload) {
      setStateAsset(response.payload.assets);
    }
  };
  const handleConfigurationChange = (key, value) => {
    setStateAsset((prev) => ({
      ...prev,
      [key]: value,
    }));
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

  return (
    <div className={styles.infoBillContainer}>
      <div className={styles.infoBill}>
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
      </div>
      <div className={styles.parameters}>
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
            // onClick={() => {
            //   setShowContent({ ...showContent, info2: !showContent.info2 });
            //   handleConfigurationChange("showContentImport", {
            //     ...showContent,
            //     info2: !showContent.info2,
            //   });
            // }}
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
                        // padding: "0 10px",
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
                    // onClick={() =>
                    //     setShowContent({ ...showContent, info7: !showContent.info7 })
                    // }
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
                    {/* <Advertency
              text={`Escribe ${automate.allVariablesFromEnPointUse.length > 3
                ? automate.allVariablesFromEnPointUse.map(
                  (variable, index) => {
                    if (index >= 6) {
                      return "";
                    }
                    return ` [${variable.title}]`;
                  }
                )
                : automate.allVariablesFromEnPointUse.length > 0
                  ? `${automate.allVariablesFromEnPointUse.map(
                    (variable) => ` [${variable.title}]`
                  )} [id], [title], [date], [totalamount]`
                  : "[id], [title], [date], [totalamount], [contactid], [category]"
                } ${t("toCustomizeUploadedDocuments")}`}
            /> */}
                  </div>
                </CustomAutomationsWrapper>
                {/* <CustomAutomationsWrapper
          Icon={<TorkWhiteIcon />}
          showContent={configuration?.actionExtractionFrequency}
        >
          <div className={styles.infoContainerWrapper} style={{ gap: "10px" }}>
            <div
              className={styles.infoContainer}
              onClick={() =>
                setShowContent({ ...showContent, info3: !showContent.info3 })
              }
            >
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "10px",
                }}
              >
                {configuration?.actionExtractionFrequency && (
                  <TorkGreenIcon height="45px" width="45px" />
                )}
                <div className={styles.infoContainer}>
                  <div>{t("configureCategoryStatusProcessed")}</div>
                  <span>{t("ifThisOptionNotSelected")}</span>
                </div>
              </div>
            </div>

            <OptionsSwitchComponent
              border={"none"}
              marginLeft={"auto"}
              isChecked={configuration?.actionExtractionFrequency || false}
              setIsChecked={(value) =>
                handleConfigurationChange("actionExtractionFrequency", value)
              }
            />
          </div>
          <div
            className={`${styles.contentContainer} ${configuration?.actionExtractionFrequency ? styles.active : styles.disabled}`}
          >

            <div className={styles.selectedVariablesContainer}>
              {configuration?.selectedVariables?.map((variable, index) => (
                <div key={index} className={styles.selectedVariables}>
                  {variable.title} <DeleteButton action={() => console.log(`eliminando ${variable.title}`)} />
                </div>
              ))}


            </div>
            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: "10px",
                justifyContent: "end",
              }}
            >

              <Button
                action={() => { }}
                actionCategory={setShowCategory}
                type="button"
                headerStyle={{
                  backgroundColor: "#666666",
                  color: "#fff",
                  fontSize: "11px",
                  // fontWeight: 500,
                  padding: "5px 10px",
                  display: "flex",
                  alignItems: "center",
                  gap: "5px",
                  textDecoration: "none",
                  borderRadius: "20px",
                }}
              >
                <Plus /> {t("newCategory")}
              </Button>
            </div>
            {dataCategoryConcept &&
              dataCategoryConcept.map((categoryConcept, index) => (
                <div
                  key={index}
                  style={{
                    display: "flex",
                    gap: "10px",
                    flexDirection: "column",
                  }}
                >
                  <div
                    style={{
                      display: "flex",
                      alignItems: "center",
                      gap: "10px",
                      justifyContent: "space-between",
                    }}
                  >
                    <p className={styles.formLabel}>{categoryConcept.name}</p>
                  </div>
                  <CustomDropdown
                    options={[
                      t("bill"),
                      t("ordinary"),
                      t("expensesOther"),
                      t("pending"),
                    ]}
                    selectedOption={categoryConcept?.firstSelected || ""}
                    height="31px"
                    textStyles={{
                      fontWeight: 300,
                      color: "#1E0045",
                      fontSize: "13px",
                      marginLeft: "6px",
                      userSelect: "none",
                    }}
                    setSelectedOption={(selected) => {
                      const newCategoryConcept = dataCategoryConcept.map(
                        (ele) => {
                          // se hara una copia profunda del objeto
                          return { ...ele };
                        }
                      );
                      newCategoryConcept[index].firstSelected = selected;
                      setDataCategoryConcept(newCategoryConcept);
                      handleConfigurationChange(
                        "categoryConcept",
                        newCategoryConcept
                      );
                    }}
                    placeholder={t("selectCategory")}
                    optionsSecond={true}
                    formAutomateContainerRef={formAutomateContainerRef}
                  />
                  {categoryConcept?.firstSelected && (
                    <>
                      <div style={{ display: "flex", gap: "10px" }}>
                        <CustomDropdown
                          options={[
                            t("bill"),
                            t("ordinary"),
                            t("expensesOther"),
                            t("pending"),
                          ]}
                          selectedOption={categoryConcept?.secondSelected || ""}
                          height="31px"
                          textStyles={{
                            fontWeight: 300,
                            color: "#1E0045",
                            fontSize: "13px",
                            marginLeft: "6px",
                            userSelect: "none",
                          }}
                          setSelectedOption={(selected) => {
                            const newCategoryConcept = dataCategoryConcept.map(
                              (ele) => {
                                // se hara una copia profunda del objeto
                                return { ...ele };
                              }
                            );
                            newCategoryConcept[index].secondSelected = selected;
                            setDataCategoryConcept(newCategoryConcept);
                            handleConfigurationChange(
                              "categoryConcept",
                              newCategoryConcept
                            );
                          }}
                          placeholder={t("ordinary")}
                          optionsSecond={true}
                          formAutomateContainerRef={formAutomateContainerRef}
                        />
                        <CustomDropdown
                          options={[
                            t("bill"),
                            t("ordinary"),
                            t("expensesOther"),
                            t("pending"),
                          ]}
                          selectedOption={categoryConcept?.thirdSelected || ""}
                          height="31px"
                          textStyles={{
                            fontWeight: 300,
                            color: "#1E0045",
                            fontSize: "13px",
                            marginLeft: "6px",
                            userSelect: "none",
                          }}
                          setSelectedOption={(selected) => {
                            const newCategoryConcept = dataCategoryConcept.map(
                              (ele) => {
                                // se hara una copia profunda del objeto
                                return { ...ele };
                              }
                            );
                            newCategoryConcept[index].thirdSelected = selected;
                            setDataCategoryConcept(newCategoryConcept);
                            handleConfigurationChange(
                              "categoryConcept",
                              newCategoryConcept
                            );
                          }}
                          placeholder={t("expensesOther")}
                          optionsSecond={true}
                          formAutomateContainerRef={formAutomateContainerRef}
                        />
                      </div>
                      <div style={{ display: "flex", gap: "10px" }}>
                        <label
                          style={{
                            margin: "0px",
                            display: "flex",
                            alignItems: "center",
                            color: "#1E0045",
                          }}
                        >
                          {t('state')}
                        </label>
                        <CustomDropdown
                          options={[
                            t("bill"),
                            t("ordinary"),
                            t("expensesOther"),
                            t("pending"),
                          ]}
                          selectedOption={categoryConcept?.fourthSelected || ""}
                          height="31px"
                          textStyles={{
                            fontWeight: 300,
                            color: "#1E0045",
                            fontSize: "13px",
                            marginLeft: "6px",
                            userSelect: "none",
                          }}
                          setSelectedOption={(selected) => {
                            const newCategoryConcept = dataCategoryConcept.map(
                              (ele) => {
                                // se hara una copia profunda del objeto
                                return { ...ele };
                              }
                            );
                            newCategoryConcept[index].fourthSelected = selected;
                            setDataCategoryConcept(newCategoryConcept);
                            handleConfigurationChange(
                              "categoryConcept",
                              newCategoryConcept
                            );
                          }}
                          placeholder={t('pending')}
                          optionsSecond={true}
                          formAutomateContainerRef={formAutomateContainerRef}
                        />
                      </div>
                    </>
                  )}
                </div>
              ))}
          </div>
        </CustomAutomationsWrapper> */}
              </>
            )}
          </div>
        </CustomAutomationsWrapper></>
        )}

        {showSelectOutputLocation && (
          <SelectLocation
            onClose={() => setShowSelectOutputLocation(false)}
            pickLocation={(location) => {
              console.log("location", location);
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
      </div>
      {newAsset && <NewAsset setNewAsset={setNewAsset} />}
    </div>
  );
};

export default InfoBill;
