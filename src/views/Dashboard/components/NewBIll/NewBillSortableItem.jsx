import React, { useEffect, useRef, useState } from "react";
import {
  useSortable,
} from "@dnd-kit/sortable";
import { CSS } from '@dnd-kit/utilities';
import { useTranslation } from "react-i18next";

import styles from "./NewBIll.module.css";

import { ReactComponent as HorizontalDots } from "../../assets/S3/horizontalDots.svg";
import { ReactComponent as GrabIcon } from "../../assets/grabIcon.svg";
import iconImageDefaultProdOrServ from "../../assets/imageDefaultProdOrServ.svg";
import emptyImage from "../../assets/ImageEmpty.svg";
import EditableInput from "../EditableInput/EditableInput";
import SearchIconWithIcon from "../SearchIconWithIcon/SearchIconWithIcon";
import ContactsPopup from "../ContactsPopup/ContactsPopup";
import ProfileModalTemplate from "../ProfileModalTemplate/ProfileModalTemplate";
import Button from "../Button/Button";
import DeleteButton from "../DeleteButton/DeleteButton";
import { v4 as uuidv4 } from "uuid";
import { ReactComponent as Pencil } from "../../assets/pencilEdit.svg";
import { ReactComponent as AssetIconColor } from "../../assets/AssettSectionIcon.svg";
import { ReactComponent as PlusIconCircleGreen } from "../../assets/plusIconCircleGreen.svg";
import { ReactComponent as PencilBlack } from "../../assets/pencilBlack.svg";
import { ReactComponent as DotsBlack } from "../../assets/dotsBlack.svg";
import OptionsPopup from "../OptionsPopup/OptionsPopup";
import { useDispatch } from "react-redux";
import { setShowModal } from "../../../../slices/userSlices.js";
import { setGlobalInfoBill } from "../../../../slices/docsSlices.js";



const SortableItem = ({ parameter,
  index,
  parameters = [],
  setInputsEditing,
  inputsEditing,
  setInfoBill,
  infoBill,
  setShowDiscountModal,
  setShowTaxModal,
  setSelectedAssetLine,
  handleOpenAsset,
  handleAddAssetWithTitle,
  disabled,
  saveDocumentUnclosed,
  typeContainer
}) => {
  const dispatch = useDispatch();
  const {
    attributes,
    listeners,
    setActivatorNodeRef,
    setNodeRef,
    transform,
    transition,

  } = useSortable({ id: parameter.id || parameter._id });

  const [t] = useTranslation("navbarAdmin");
  const [isEditing, setIsEditing] = useState(false);
  const [showContactPopup, setShowContactPopup] = useState(false);
  const contactsRef = useRef(null);
  const searchTermRef = useRef(null);
  const [searchTerm, setSearchTerm] = useState("");
  const firstInputRef = useRef(null);
  const [showAsset, setShowAsset] = useState(false);
  const dotsButtonRef = useRef(null);
  const popupButtonRef = useRef([]);
  const [selectedRowIndex, setSelectedRowIndex] = useState(null);
  useEffect(() => {
    if (isEditing && firstInputRef.current) {
      firstInputRef.current.focus();

    }
  }, [isEditing]);
  const getAdjacentCodeColumns = () => {
    const currentIndex = parameters.findIndex(p => p.id === parameter.id);
    if (currentIndex === -1) return { hasPreviousCode: false, hasNextCode: false };

    const previousColumn = parameters[currentIndex - 1];
    const nextColumn = parameters[currentIndex + 1];

    const isLastElement = currentIndex === parameters.length - 1;

    return {
      hasPreviousCode: previousColumn && previousColumn.hasOwnProperty('code'),
      hasNextCode: (nextColumn && nextColumn.hasOwnProperty('code')) || isLastElement
    };
  };

  const { hasPreviousCode, hasNextCode } = getAdjacentCodeColumns();


  const style = {
    transform: CSS.Transform.toString(transform),
    transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
    ...(parameter.type === "asset" && {
      backgroundColor: 'white',
      padding: '10px 0px',
    }),
  };



  const taxesOptions = Array.from({ length: 21 }, (_, i) => 21 - i);


  const handleClick = () => {

  };

  const handleContactPopupClick = (asset) => {
    const {_id, _rev, createdAt, tableId, type, ...rest} = asset
    const newAsset = {
      ...rest,
      asset: "edit",
    }
    setInfoBill({
      ...infoBill,
      localAssets: infoBill.localAssets.map((item) =>
        item.id === parameter.id ? { ...item, ...newAsset } : item
      ),
    });
  }
  const handleEmptyEditAsset = () => {
    setInfoBill({
      ...infoBill,
      localAssets: infoBill.localAssets.map((item) =>
        item.id === parameter.id ? { ...item, asset: "edit" } : item
      ),
    });
  }


  const handleImageData = (key, value) => {
    setInfoBill({
      ...infoBill,
      localAssets: infoBill.localAssets.map((item) =>
        item.id === parameter.id ? { ...item, [key]: value } : item
      ),
    });
  }

  const handleSaveAsset = () => {

    setInfoBill({
      ...infoBill,
      localAssets: infoBill.localAssets.map((item) =>
        item.id === parameter.id ? { ...item, asset: "save" } : item
      ),
    });

    const newInfoBill = {
      ...infoBill,
      localAssets: infoBill.localAssets.map((item) =>
        item.id === parameter.id ? { ...item, asset: "save" } : item
      ),
    }

    saveDocumentUnclosed( newInfoBill );
  }

  const handleDeleteAsset = () => {
    setInfoBill({
      ...infoBill,
      localAssets: infoBill.localAssets.filter((item) => item.id !== parameter.id),
    });
  }
  const handleDeleteTitleAndAsset = () => {

    setInfoBill({
      ...infoBill,
      localAssets: infoBill.localAssets.filter((item) => item.id !== parameter.id && item.fatherTitleId !== parameter.id),
    });
  }

  const handleAssetEdit = () => {
    setInfoBill({
      ...infoBill,
      localAssets: infoBill.localAssets.map((item) =>
        item.id === parameter.id ? { ...item, asset: "edit" } : item
      ),
    });
  }

  const handleActions = (rowIndex, e) => {
    e.stopPropagation();
    setSelectedRowIndex(selectedRowIndex === rowIndex ? null : rowIndex);
  };


  const handleDoubleAsset = () => {

    const index = infoBill.localAssets.findIndex((item) => item.id === parameter.id);
    const {id, ...rest} = parameter
    const newAsset = {
      ...rest, id: uuidv4()
    }
    setInfoBill({
      ...infoBill,
      localAssets: [...infoBill.localAssets.slice(0, index + 1), newAsset, ...infoBill.localAssets.slice(index + 1)],
    });
  }

  useEffect(() => {
    if (parameter.baseImport ) {
      let discount = 0;
      let tax = 0;
      let baseImportWithQuantity = (Number(parameter.baseImport) * ((parameter.quantity) || 1))
      if (parameter.discountQuantity) {
    discount = baseImportWithQuantity * Number(parameter.discountQuantity.quantity) /100;
    }
    if (parameter.taxQuantity) {
      tax =baseImportWithQuantity * Number(parameter.taxQuantity.quantity) /100;
    }
    const total = baseImportWithQuantity - discount + tax;
    setInfoBill({
      ...infoBill,
      localAssets: infoBill.localAssets.map((item) =>
        item.id === parameter.id ? { ...item, total: total } : item
      ),
    });
  }
  }, [parameter.baseImport, parameter.discountQuantity, parameter.taxQuantity]);

  const MENU_ESTIMATED_HEIGHT = 100;
  const VERTICAL_GAP = 2;
  const [menuPosition, setMenuPosition] = useState({ top: 0, left: 0 });

  const computeMenuPosition = (triggerEl) => {
    if (!triggerEl) return null;
    const rect = triggerEl.getBoundingClientRect();
    const viewportHeight = window.innerHeight || document.documentElement.clientHeight;

    const canOpenBelow = rect.bottom + VERTICAL_GAP + MENU_ESTIMATED_HEIGHT <= viewportHeight;
    const top = canOpenBelow
      ? (typeContainer === "popup" ? rect.bottom + VERTICAL_GAP -50 : rect.bottom + VERTICAL_GAP)
      : (typeContainer === "popup" ? Math.max(8, rect.top - VERTICAL_GAP - MENU_ESTIMATED_HEIGHT -50) : Math.max(8, rect.top - VERTICAL_GAP - MENU_ESTIMATED_HEIGHT));

    const left = typeContainer === "popup" ? 110 : rect.left -80;
    return { top, left };
  };

  useEffect(() => {
    if (selectedRowIndex !== null) {
      const triggerEl = popupButtonRef.current?.[parameter.id]?.[index];
      const pos = computeMenuPosition(triggerEl);
      if (pos) setMenuPosition(pos);

      const handleReposition = () => {
        const el = popupButtonRef.current?.[parameter.id]?.[index];
        const p = computeMenuPosition(el);
        if (p) setMenuPosition(p);
      };
      window.addEventListener('scroll', handleReposition, true);
      window.addEventListener('resize', handleReposition);
      return () => {
        window.removeEventListener('scroll', handleReposition, true);
        window.removeEventListener('resize', handleReposition);
      };
    }
  }, [selectedRowIndex, index, parameter?.id]);




    return (

      <li
        className={`${styles.sortableItemContainer} ${typeContainer === "popup" ? styles.sortableItemContainerPopup : ""}`}
        ref={setNodeRef}
        style={style}
        onClick={handleClick}
      >
        <div className={styles.contentParameterItemContainer}>
          <div
            className={`${styles.infoParameterItem} `}
          >
            {(typeContainer === "popup" && parameter.asset === "edit") ? null : typeContainer === "popup" && parameter.asset === "save" ? null : (
              <GrabIcon
                ref={setActivatorNodeRef}
                {...listeners}
                {...attributes}
                onClick={handleClick}
                style={{
                  cursor: "pointer",
                  margin: "0px 10px 0px 2px",
                  outline: "none"
                }}
              />)}
                <div className={styles.contentContainer}>

                   {parameter.type === "title" && <div className={styles.textContainer}>
                    <div className={styles.titleContainer}>
                <EditableInput
                          nameInput={"title"}

                          placeholder={t(parameter.title)  || t("title")}
                          placeholderSpan={t(parameter?.title)  || t("title")}
                          isEditing={inputsEditing[parameter?.id]?.title}
                          value={t(parameter?.title)}
                          showEditButton={true}
                          inputVisible={true}
                          sameLine={true}
                          customSpan={{fontSize:"14px", color:"black", fontWeight:"700"}}
                          customInput={{fontSize:"14px", color:"black" }}
                          onSave={(e) => {
                            setInfoBill({
                              ...infoBill,
                              localAssets: infoBill.localAssets.map((item) =>
                                item.id === parameter.id ? { ...item, title: e.newValue } : item
                              ),
                            });
                          }}
                          onClick={() =>
                            setInputsEditing((prev) => ({
                              ...prev,
                              [parameter.id]: {title:!prev[parameter.id]?.title},
                            }))
                          }

                          newFormat={true}
                        ></EditableInput>
                        {typeContainer !== "popup" && (
                         <div>
                         <EditableInput
                          nameInput={"description"}

                          placeholder={t(parameter.description) || t("description")}
                          placeholderSpan={t(parameter.description) || t("description")}
                          isEditing={inputsEditing[parameter.id]?.description}
                          value={t(parameter.description)}
                          showEditButton={true}
                          inputVisible={true}
                          customSpan={{fontSize:"14px", color:"black", fontWeight:"700"}}
                            customInput={{fontSize:"14px", color:"black"}}
                            onSave={(e) => {
                            setInfoBill({
                              ...infoBill,
                              localAssets: infoBill.localAssets.map((item) =>
                                item.id === parameter.id ? { ...item, description: e.newValue } : item
                              ),
                            });
                          }}
                          onClick={() =>
                            setInputsEditing((prev) => ({
                              ...prev,
                              [parameter.id]: {description:!prev[parameter.id]?.description},
                            }))
                          }
                          newFormat={true}
                        ></EditableInput>
                        </div>
                        )}
                        </div>
                        <div className={styles.btnsContainer}>
                        <DeleteButton
                        customStyleAssetLine={{padding:"2px", backgroundColor:"#C5221F"}}
                        disabled={disabled}
                            action={ () => {
                              if(!disabled) {
                            handleDeleteTitleAndAsset()
                          }
                          }}
                        />
                       {typeContainer !== "popup" ? (<Button
                        type="white"
                        disabledOption={disabled}
                        headerStyle={{borderRadius: "999px"}}
                          action={() => {
                            handleAddAssetWithTitle(parameter.id)
                          }}
                        >
                          + {t("addAsset")}
                        </Button>)
                        : 
                          (<PlusIconCircleGreen className={styles.plusIconCircleGreen}  onClick={() => {
                            handleAddAssetWithTitle(parameter.id)
                          }}/> 
                       
                        )}
                        </div>
                    </div>}
                    {parameter.type === "asset" && <div className={styles.assetContainer}>
                    { parameter.asset === "load" &&
                    <div className={styles.searchAndPopupContainer}>

<SearchIconWithIcon
  disabled={disabled}
  onFocusP={() => setShowContactPopup(true)}
  onBlurP={() => setShowContactPopup(false)}
  searchTerm={searchTerm}
  setSearchTerm={setSearchTerm}
  placeholder={t("addOrCreateAsset")}
  customSearchInputWrapper={{backgroundColor: "#f4f4f4", width: "96%"}}
  customInputStyle={{fontSize: "12px", fontWeight: "600", color: "#71717a"}}
  ref={searchTermRef}
/>
{showContactPopup && (
  <ContactsPopup
    ref={contactsRef}
    handleSelectItem={handleContactPopupClick}
    setShowNewContact={setShowContactPopup}
    type="asset"
    slice={typeContainer === "popup" ? 3 : 5}
    father={"productsOrServicesRelated"}
    customAssetAction={handleEmptyEditAsset}
    inputValue={searchTerm}
    customStyle={{
      bottom: "inherit",
    }}
    setNewAsset={setShowAsset}
  />
)}
</div>}

                    {parameter.asset === "edit" && (
                      <div className={styles.assetContent}>


                        {typeContainer !== "popup" ? ( <div className={styles.row1}>
  <ProfileModalTemplate
        disabled={disabled}
        image={parameter?.image}
        handleContactData={handleImageData}
        id={parameter.id}
        sticky={true}
        customStyle={{
          width: "150px",
          height: "150px",
          borderRadius:"8px" ,
        }}
      />

<div className={styles.rightSide}>
  <p className={styles.nameP}>{t("assetName2")}</p>
                        <EditableInput
                          disabled={disabled}
                          nameInput={"name"}
                          placeholder={t(parameter.name)  || t("assetName3")}
                          isEditing={inputsEditing[parameter.id]?.assetName}
                          value={t(parameter.name)}
                          showEditButton={true}
                          customInput={{fontSize:"12px", color:"black"}}
                          customSpan={{fontSize:"12px", color:"black"}}
                          customLabelEditableInput={{gap:"0"}}
                          placeholderColor="black"
                          onSave={(e) => {
                            setInfoBill({
                              ...infoBill,
                              localAssets: infoBill.localAssets.map((item) =>
                                item.id === parameter.id ? { ...item, name: e.newValue } : item
                              ),
                            });
                          }}
                          onClick={() =>
                            setInputsEditing((prev) => ({
                              ...prev,
                              [parameter.id]: {assetName:!prev[parameter.id]?.assetName},
                            }))
                          }

                          newFormat={true}
                        ></EditableInput>
                        
                        <p className={styles.descriptionP}>{t("description")}</p>
                        <EditableInput
                        disabled={disabled}
                        nameInput={"description"}
                        placeholder={t(parameter.title)  || t("description")}
                        isEditing={inputsEditing[parameter.id]?.assetDescription}
                        value={t(parameter.description)}
                        showEditButton={true}
                          customInput={{fontSize:"12px", color:"black"}}
                          customSpan={{fontSize:"12px", color:"black"}}
                          customLabelEditableInput={{gap:"0"}}
                         placeholderColor="black"
                        onSave={(e) => {
                          setInfoBill({
                            ...infoBill,
                            localAssets: infoBill.localAssets.map((item) =>
                              item.id === parameter.id ? { ...item, description: e.newValue } : item
                            ),
                          });
                        }}
                        onClick={() =>
                          setInputsEditing((prev) => ({
                            ...prev,
                            [parameter.id]: {assetDescription:!prev[parameter.id]?.assetDescription},
                          }))
                        }
                        newFormat={true}
                      ></EditableInput>

                      <p className={styles.referenceCodeP}>{t("assetReferenceCode")}</p>
                      <EditableInput
                      disabled={disabled}
                      nameInput={"referenceCode"}
                      placeholder={t(parameter.referenceCode)  || t("assetReferenceCode2")}
                      isEditing={inputsEditing[parameter.id]?.assetReferenceCode}
                      value={t(parameter.referenceCode)}
                      showEditButton={true}
                      customInput={{fontSize:"12px", color:"black"}}
                      customSpan={{fontSize:"12px", color:"black"}}
                      customLabelEditableInput={{gap:"0"}}
                      placeholderColor="black"
                      onSave={(e) => {
                        setInfoBill({
                          ...infoBill,
                          localAssets: infoBill.localAssets.map((item) =>
                            item.id === parameter.id ? { ...item, referenceCode: e.newValue } : item
                          ),
                        });
                      }}
                      onClick={() =>
                        setInputsEditing((prev) => ({
                          ...prev,
                          [parameter.id]: {assetReferenceCode:!prev[parameter.id]?.assetReferenceCode},
                        }))
                      }
                      newFormat={true}
                    ></EditableInput>
                        </div>


                        </div>)
                        : (<div className={styles.row1}>
                          <div className={styles.grabIconContainer}>
                          <GrabIcon
                ref={setActivatorNodeRef}
                {...listeners}
                {...attributes}
                onClick={handleClick}
                style={{
                  cursor: "pointer",
                  margin: "0px 10px 0px 2px",
                  outline: "none"
                }}
              />
              </div>
                          <ProfileModalTemplate
                                disabled={disabled}
                                image={parameter?.image}
                                handleContactData={handleImageData}
                                id={parameter.id}
                                sticky={true}
                                customStyle={{
                                  width: "30px",
                                  height: "30px",
                                  borderRadius:"8px" ,
                                }}
                              />
                        
                        <div className={styles.rightSide}>
                                                <EditableInput
                                                  disabled={disabled}
                                                  nameInput={"name"}
                                                  placeholder={t(parameter.name)  || t("assetName3")}
                                                  isEditing={inputsEditing[parameter.id]?.assetName}
                                                  value={t(parameter.name)}
                                                  showEditButton={true}
                                                  customPlaceholder={"black"}
                                                  sameLine={true}
                                                  inputVisible={true}
                                                  customInput={{fontSize:"12px", color:"black", fontWeight:"600", padding:"0", height:"20px"}}
                                                  customLabelEditableInput={{gap:"0"}}
                                                  placeholderColor="black"
                                                  onSave={(e) => {
                                                    setInfoBill({
                                                      ...infoBill,
                                                      localAssets: infoBill.localAssets.map((item) =>
                                                        item.id === parameter.id ? { ...item, name: e.newValue } : item
                                                      ),
                                                    });
                                                  }}
                                                  onClick={() =>
                                                    setInputsEditing((prev) => ({
                                                      ...prev,
                                                      [parameter.id]: {assetName:!prev[parameter.id]?.assetName},
                                                    }))
                                                  }
                        
                                                  newFormat={true}
                                                ></EditableInput>
                                                
                                               
                                                <EditableInput
                                                disabled={disabled}
                                                nameInput={"description"}
                                                placeholder={t(parameter.title)  || t("description")}
                                                isEditing={inputsEditing[parameter.id]?.assetDescription}
                                                value={t(parameter.description)}
                                                sameLine={true}
                                                inputVisible={true}
                                                showEditButton={true}
                                                  customInput={{fontSize:"12px", color:"black", padding:"0", height:"20px"}}
                                                  customLabelEditableInput={{gap:"0"}}
                                                 placeholderColor="black"
                                                onSave={(e) => {
                                                  setInfoBill({
                                                    ...infoBill,
                                                    localAssets: infoBill.localAssets.map((item) =>
                                                      item.id === parameter.id ? { ...item, description: e.newValue } : item
                                                    ),
                                                  });
                                                }}
                                                onClick={() =>
                                                  setInputsEditing((prev) => ({
                                                    ...prev,
                                                    [parameter.id]: {assetDescription:!prev[parameter.id]?.assetDescription},
                                                  }))
                                                }
                                                newFormat={true}
                                              ></EditableInput>
                        
                                                </div>
                        
                        
                                                </div>)}
                        {typeContainer !== "popup" ? (
                         <div className={styles.row2}>
                      <div className={styles.textAndInputContainer}>
                          <p>{t("quantity")}</p>
                        <EditableInput
                          disabled={disabled}
                          nameInput={"quantity"}
                          placeholder={t(parameter.quantity)  || "1"}
                          placeholderSpan={t(parameter.quantity)  || "1"}
                          isEditing={inputsEditing[parameter.id]?.assetQuantity}
                          value={t(parameter.quantity)}
                          showEditButton={true}
                          customSpan={{fontSize:"12px", color:"black"}}
                          customInput={{fontSize:"12px", color:"black"}}
                          customLabelEditableInput={{gap: "0"}}
                          placeholderColor="black"
                          onSave={(e) => {
                            setInfoBill({
                              ...infoBill,
                              localAssets: infoBill.localAssets.map((item) =>
                                item.id === parameter.id ? { ...item, quantity: e.newValue } : item
                              ),
                            });
                          }}
                          onClick={() =>
                            setInputsEditing((prev) => ({
                              ...prev,
                              [parameter.id]: {assetQuantity:!prev[parameter.id]?.assetQuantity},
                            }))
                          }
                          newFormat={true}
                        ></EditableInput>
                        </div>
                        <div className={styles.textAndInputContainer}>
                        <p>{t("price")}</p>
                         <EditableInput
                        disabled={disabled}
                        nameInput={"currency"}
                        placeholder={parameter.baseImport  || "0.0 €"}
                        placeholderSpan={parameter.baseImport  || "0.0"}
                        isEditing={inputsEditing[parameter.id]?.assetBaseImport}
                        value={t(parameter.baseImport)}
                        showEditButton={true}
                        customSpan={{fontSize:"12px", color:"black"}}
                        customInput={{fontSize:"12px", color:"black"}}
                        customLabelEditableInput={{gap: "0",marginBottom:"0"}}
                         placeholderColor="black"
                        onSave={(e) => {
                          setInfoBill({
                            ...infoBill,
                            localAssets: infoBill.localAssets.map((item) =>
                              item.id === parameter.id ? { ...item, baseImport: e.newValue} : item
                            ),
                          });
                        }}
                        onClick={() =>
                          setInputsEditing((prev) => ({
                            ...prev,
                            [parameter.id]: {assetBaseImport:!prev[parameter.id]?.assetBaseImport},
                          }))
                        }
                        newFormat={true}
                      ></EditableInput> 
                      <span>+ {t("supplement")}</span>
                      </div>
                         <div className={styles.discount}>
                          <p>{t("discountPercentage")}</p>
                      <Button
                       type="white" 
                       disabledOption={disabled}
                        action={() => {
                          setSelectedAssetLine(parameter.id)
                          setShowDiscountModal(true)
                        }}
                        headerStyle={{fontSize: "13px", backgroundColor: "#FAFAFA",padding: "5px 10px" }} 
                      >
                        {t("addDiscount")}
                      </Button>
                         </div>

                         <div className={styles.taxs}>
                          <p>{t("taxPercentage")}</p>
                          <Button
                           type="white"
                           headerStyle={{fontSize: "13px", backgroundColor: "#FAFAFA",padding: "5px 10px" }} 
                           disabledOption={disabled}
                            action={() => {
                              setSelectedAssetLine(parameter.id)                              
                              setShowTaxModal(true)}}
                          >
                            {t("addTax")}
                            
                          </Button>

                          </div>
                          <div className={styles.total}>
                            <p>{t("total")}</p>
                            <p> € {parameter.total} </p>
                          </div>
                          <Button
                           headerStyle={{}} 
                           disabledOption={disabled}
                            action={() => {
                              handleSaveAsset()
                            }}
                          >
                            {t("save")}
                          </Button>
                          

                          <DeleteButton
                          customStyleAssetLine={{padding:"2px", backgroundColor:"#C5221F"}}
                          disabled={disabled}
                           action={ () =>  {
                            if(!disabled) {
                            handleDeleteAsset()
                           }
                          }}
                          />
                
                 
                        
                        </div>)
                        : (<div className={styles.row2}>
                          <div className={styles.row2Content}>
                          <div className={styles.textAndInputContainer}>
                              <p>{t("quantity")}</p>
                            <EditableInput
                              disabled={disabled}
                              nameInput={"quantity"}
                              placeholder={t(parameter.quantity)  || "1"}
                              placeholderSpan={t(parameter.quantity)  || "1"}
                              isEditing={inputsEditing[parameter.id]?.assetQuantity}
                              value={t(parameter.quantity)}
                              showEditButton={true}
                              customPlaceholder={"black"}
                              customInfo={{fontSize:"12px", color:"#757575 !important"}}
                              info={t(parameter.quantity)  || "1"}
                              customSpan={{fontSize:"12px", color:"black"}}
                              customInput={{fontSize:"12px", color:"black"}}
                              customLabelEditableInput={{gap: "0"}}
                              placeholderColor="black"
                              onSave={(e) => {
                                setInfoBill({
                                  ...infoBill,
                                  localAssets: infoBill.localAssets.map((item) =>
                                    item.id === parameter.id ? { ...item, quantity: e.newValue } : item
                                  ),
                                });
                              }}
                              onClick={() =>
                                setInputsEditing((prev) => ({
                                  ...prev,
                                  [parameter.id]: {assetQuantity:!prev[parameter.id]?.assetQuantity},
                                }))
                              }
                              newFormat={true}
                            ></EditableInput>
                            </div>
                            <div className={styles.textAndInputContainer}>
                              <div className={styles.priceTitleContainer}>
                            <p>{t("price")}</p>
                            <span>+ {t("supplement")}</span>
                            </div>
                             <EditableInput
                            disabled={disabled}
                            nameInput={"currency"}
                            customInfo={{fontSize:"12px", color:"#757575 !important"}}
                            placeholder={parameter.baseImport  || "0.0 €"}
                            placeholderSpan={parameter.baseImport  || "0.0"}
                            isEditing={inputsEditing[parameter.id]?.assetBaseImport}
                            value={t(parameter.baseImport)}
                            showEditButton={true}
                            customPlaceholder={"black"}
                            info={t(parameter.baseImport)  || "0.0 €"}
                            customSpan={{fontSize:"12px", color:"black"}}
                            customInput={{fontSize:"12px", color:"black"}}
                            customLabelEditableInput={{gap: "0",marginBottom:"0"}}
                             placeholderColor="black"
                            onSave={(e) => {
                              setInfoBill({
                                ...infoBill,
                                localAssets: infoBill.localAssets.map((item) =>
                                  item.id === parameter.id ? { ...item, baseImport: e.newValue} : item
                                ),
                              });
                            }}
                            onClick={() =>
                              setInputsEditing((prev) => ({
                                ...prev,
                                [parameter.id]: {assetBaseImport:!prev[parameter.id]?.assetBaseImport},
                              }))
                            }
                            newFormat={true}
                          ></EditableInput> 
                          </div>
                          </div>
                          <div className={styles.row2Content}>
                             <div className={styles.discount}>
                              <p>{t("discountPercentage")}</p>
                              <EditableInput
                              disabled={disabled}
                              nameInput={"discountPercentage"}
                              placeholder={t(parameter.discountQuantity?.quantity)  || "10%"}
                              placeholderSpan={t(parameter.discountQuantity?.quantity)  || "10%"}
                              isEditing={inputsEditing[parameter.id]?.assetDiscountQuantity}
                              value={t(parameter.discountQuantity?.quantity)}
                              showEditButton={true}
                              inputVisible={true}
                              customPlaceholder={"black"}
                              sameLine={true}
                              customSpan={{fontSize:"12px", color:"black"}}
                              customInput={{fontSize:"12px", color:"black"}}
                              customLabelEditableInput={{gap: "0"}}
                              placeholderColor="black"
                              onSave={(e) => {
                                setInfoBill({
                                  ...infoBill,
                                  localAssets: infoBill.localAssets.map((item) =>
                                    item.id === parameter.id ? { ...item, discountQuantity: { ...item.discountQuantity, quantity: e.newValue } } : item
                                  ),
                                });
                              }}
                              onClick={() =>
                                setInputsEditing((prev) => ({
                                  ...prev,
                                  [parameter.id]: {assetDiscountQuantity:!prev[parameter.id]?.assetDiscountQuantity},
                                }))
                              }
                              newFormat={true}
                            ></EditableInput>
                          <Button
                           type="white" 
                           disabledOption={disabled}
                            action={() => {
                              if(typeContainer !== "popup") {
                              setSelectedAssetLine(parameter.id)
                              setShowDiscountModal(true)
                              } else {
                                dispatch(setShowModal({type:"discountQuantity", selectedAssetLine:parameter.id}))
                                dispatch(setGlobalInfoBill({
                                  ...infoBill,
                                }))
                              }
                            }}
                            headerStyle={{fontSize: "13px", backgroundColor: "#FAFAFA",padding: "5px 10px", width: "100%" }} 
                          >
                            {t("addDiscount2")}
                          </Button>
                             </div>
    
                             <div className={styles.taxs}>
                              <p>{t("taxPercentage")}</p>
                              <EditableInput
                              disabled={disabled}
                              nameInput={"discountPercentage"}
                              placeholder={t(parameter.taxQuantity?.quantity)  || "10%"}
                              placeholderSpan={t(parameter.taxQuantity?.quantity)  || "10%"}
                              isEditing={inputsEditing[parameter.id]?.assetTaxQuantity}
                              value={t(parameter.taxQuantity?.quantity)}
                              showEditButton={true}
                              inputVisible={true}
                              sameLine={true}
                              customPlaceholder={"black"}
                              customSpan={{fontSize:"12px", color:"black"}}
                              customInput={{fontSize:"12px", color:"black"}}
                              customLabelEditableInput={{gap: "0"}}
                              placeholderColor="black"
                              onSave={(e) => {
                                setInfoBill({
                                  ...infoBill,
                                  localAssets: infoBill.localAssets.map((item) =>
                                    item.id === parameter.id ? { ...item, taxQuantity: { ...item.taxQuantity, quantity: e.newValue } } : item
                                  ),
                                });
                              }}
                              onClick={() =>
                                setInputsEditing((prev) => ({
                                  ...prev,
                                  [parameter.id]: {assetTaxQuantity:!prev[parameter.id]?.assetTaxQuantity},
                                }))
                              }
                              newFormat={true}
                            ></EditableInput>
                              <Button
                               type="white"
                               headerStyle={{fontSize: "13px", backgroundColor: "#FAFAFA",padding: "5px 10px", width: "100%" }} 
                               disabledOption={disabled}
                                action={() => {
                                  if(typeContainer !== "popup") {
                                  setSelectedAssetLine(parameter.id)                              
                                  setShowTaxModal(true)}
                                  else {
                                    dispatch(setShowModal({type:"taxQuantity", selectedAssetLine:parameter.id}))
                                    dispatch(setGlobalInfoBill({
                                      ...infoBill,
                                    }))
                                  } 
                                }}
                              >
                                {t("addTax2")}
                                
                              </Button>
    
                              </div>
                              </div>
                              <div className={styles.row2ContentButtons}>

                              <div className={styles.buttonsContainer}>
                      <Button
                        type="white"
                        headerStyle={{padding: "8px", borderRadius: "8px"}} 
                        disabledOption={disabled}
                        action={() => {
                          handleOpenAsset(parameter)
                        }}
                      >
                        <div className={styles.iconContainer}>
                         <AssetIconColor />
                        </div>
                        {t("open")}
                      </Button>
                      
                              <DeleteButton
                              customStyleAssetLine={{padding:"2px", backgroundColor:"#C5221F",  width: "18px", height: "18px"}}
                              disabled={disabled}
                               action={ () =>  {
                                if(!disabled) {
                                handleDeleteAsset()
                               }
                              }}
                              />
                              </div>
                              
                              <Button
                               headerStyle={{}} 
                               disabledOption={disabled}
                                action={() => {
                                  handleSaveAsset()
                                }}
                              >
                                {t("save")}
                              </Button>
                              
    
                            
                              </div>
                    
                     
                            
                            </div>)}
                        
                      </div>
                    )}

                    {parameter.asset === "save" && typeContainer !== "popup" ?(
                    
                    <div className={styles.saveAssetContainer}
                    onClick={(e) => {
                      setTimeout(() => {
                        if (!e.detail || e.detail === 1) {
                          handleAssetEdit();
                        }
                      }, 200);
                    }}
                    onDoubleClick={() => handleOpenAsset(parameter)}
                    >
                      <div
                        key={parameter._id}
                        className={`${styles.asset} ${styles.chatCard} ${styles.transparent}`}
        
                      >
                        <img style={{ borderRadius: "0px" }}
                          src={parameter.image || iconImageDefaultProdOrServ}
                          width={30}
                          height={30}
                          alt=""
                          onError={(e) => {
                            e.target.onerror = null;
                            e.target.src = iconImageDefaultProdOrServ;
                          }}
                        />
                        <div >
                          <p>{parameter.name ? parameter.name : t("assetName3")}</p>
        
                          <span style={{ whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>{parameter.description ? parameter.description : t("description") }</span>
                        </div>
                      </div>
                      <div className={styles.rightSide}>
                        <div className={styles.textContainer}>
                        <p>{t("quantity")}</p>
                        <span>{parameter.quantity || t("quantity")}</span>
                      </div>
                      <div className={styles.textContainer}>
                        <p>{t("price")}</p>
                        <span>{parameter.baseImport || t("-")}</span>
                      </div>
                      <div className={styles.textContainer}>
                        <p>{t("discountPercentage")}</p>
                        <span>{typeof parameter.discountQuantity === "object" ? parameter.discountQuantity.quantity :  t("-")}</span>
                      </div>
                      <div className={styles.textContainer}>
                        <p>{t("taxPercentage")}</p>
                        <span>{typeof parameter.taxQuantity === "object" ? parameter.taxQuantity.quantity :  t("-")}</span>
                      </div>
                      <div className={styles.textContainer}>
                        <p>{t("total")}</p>
                        <span>{parameter.total || t("-")}</span>
                      </div>
                      <div className={styles.buttonsContainer}>
                      <Button
                        type="white"
                        headerStyle={{padding: "8px", borderRadius: "8px"}} 
                        disabledOption={disabled}
                        action={() => {
                          handleOpenAsset(parameter)
                        }}
                      >
                        <div className={styles.iconContainer}>
                         <AssetIconColor />
                        </div>
                        {t("open")}
                      </Button>
                      </div>
                      <div className={styles.buttonsContainer}>
                      <Button
                        type="white"
                        headerStyle={{padding: "8px", borderRadius: "8px"}} 
                        action={() => {
                          handleAssetEdit()
                        }}
                      >
                        <Pencil />
                      </Button>
                      </div>
                      <div className={styles.buttonsContainer} ref={(el) => {
                if (!popupButtonRef.current[parameter.id]) {
                  popupButtonRef.current[parameter.id] = {};
                }
                return (popupButtonRef.current[parameter.id][index] = el);
              }} >
                      <Button type="white" headerStyle={{padding: "8px", borderRadius: "8px"}} action={(e) => handleActions(index, e)} disabledOption={disabled}  >
                <div ref={dotsButtonRef}  >
                <HorizontalDots />
              </div>
                </Button>
                </div>
                    </div>
                    {selectedRowIndex === index &&  (
          <div className={styles.optionsPopupContainer}>
            <OptionsPopup
              style={{ position: "fixed", top: menuPosition.top, left: menuPosition.left }}
              close={setSelectedRowIndex}
              options={[
                {
                  label: t("openAsset"),
                  onClick: (e) => {
                    e.stopPropagation();
                    handleOpenAsset(parameter)
                    setSelectedRowIndex(null);
                  },
                },
                {
                  label: `${t("double")}`,
                  onClick: (e) => {
                    e.stopPropagation();
                    handleDoubleAsset();
                    setSelectedRowIndex(null);
                  },
                },
                {
                  label: t("delete"),
                  onClick: (e) => {
                    e.stopPropagation();
                    handleDeleteAsset()
                    setSelectedRowIndex(null);
                  },
                },
             
              ]}
            />
          </div>
        )}
                    </div>) : parameter.asset === "save" && typeContainer === "popup" ? (
                      <div className={`${styles.saveAssetContainer} ${styles.saveAssetContainerPopup}`}
                      onClick={(e) => {
                        setTimeout(() => {
                          if (!e.detail || e.detail === 1) {
                            handleAssetEdit();
                          }
                        }, 200);
                      }}
                      onDoubleClick={() => handleOpenAsset(parameter, "tables")}
                      >
                        <div
                          key={parameter._id}
                          className={`${styles.asset} ${styles.chatCard} ${styles.transparent}`}
          
                        >
                          <GrabIcon
                ref={setActivatorNodeRef}
                {...listeners}
                {...attributes}
                onClick={handleClick}
                style={{
                  cursor: "pointer",
                  margin: "0px 10px 0px 2px",
                  outline: "none"
                }}
              />
                          <img style={{ borderRadius: "0px" }}
                            src={parameter.image || emptyImage}
                            width={30}
                            height={30}
                            alt=""
                            onError={(e) => {
                              e.target.onerror = null;
                              e.target.src = emptyImage;
                            }}
                          />
                          <div >
                            <p>{parameter.name ? parameter.name : t("assetName3")}</p>
          
                            <span style={{ whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>{parameter.description ? parameter.description : t("description") }</span>
                          </div>
                        </div>
                        <div className={styles.textContainerMain}>
                          <div className={styles.textContainer}>
                          <p>{t("quantity")}</p>
                          <span>{parameter.quantity || t("quantity")}</span>
                        </div>
                        <div className={styles.textContainer}>
                          <p>{t("price")}</p>
                          <span>{parameter.baseImport || t("-")}</span>
                        </div>
                        <div className={styles.textContainer}>
                          <p>{t("discountPercentage")}</p>
                          <span>{typeof parameter.discountQuantity === "object" ? parameter.discountQuantity.quantity :  t("-")}</span>
                        </div>
                        <div className={styles.textContainer}>
                          <p>{t("taxPercentage")}</p>
                          <span>{typeof parameter.taxQuantity === "object" ? parameter.taxQuantity.quantity :  t("-")}</span>
                        </div>
                        <div className={styles.textContainer}>
                          <p>{t("total")}</p>
                          <span>{parameter.total || t("-")}</span>
                        </div>
                        </div>
                        <div className={styles.buttonsContainerMain}>
                          <div className={styles.buttonsContainer}>
                        <div className={styles.buttonsContainer}>
                        <Button
                          type="white"
                          headerStyle={{padding: "8px", borderRadius: "8px", color: "#666"}} 
                          disabledOption={disabled}
                          action={() => {
                            handleOpenAsset(parameter, "tables")
                          }}
                        >
                          <div className={styles.iconContainer}>
                           <AssetIconColor />
                          </div>
                          {t("open")}
                        </Button>
                        </div>
                        <div className={styles.buttonsContainer}>
                        <Button
                          type="white"
                          headerStyle={{padding: "8px", borderRadius: "8px"}} 
                          action={() => {
                            handleAssetEdit()
                          }}
                        >
                          <div className={styles.iconContainerPencil}>
                           <PencilBlack />
                          </div>
                         
                        </Button>
                        </div>
                        </div>
                        <div className={styles.buttonsContainer} ref={(el) => {
                  if (!popupButtonRef.current[parameter.id]) {
                    popupButtonRef.current[parameter.id] = {};
                  }
                  return (popupButtonRef.current[parameter.id][index] = el);
                }} >
                        <Button type="white" headerStyle={{padding: "8px", borderRadius: "8px"}} action={(e) =>{ handleActions(index, e)}} disabledOption={disabled}  >
                  <div  ref={dotsButtonRef}  >
                  <DotsBlack />
                </div>
                  </Button>
                  </div>
                      </div>
                      
                      {selectedRowIndex === index &&  (
            <div className={styles.optionsPopupContainer}>
              <OptionsPopup
                style={{ position: "fixed", top: menuPosition.top, left: menuPosition.left }}
                close={setSelectedRowIndex}
                options={[
                  {
                    label: t("openAsset"),
                    onClick: (e) => {
                      e.stopPropagation();
                      handleOpenAsset(parameter, "tables")
                      setSelectedRowIndex(null);
                    },
                  },
                  {
                    label: `${t("double")}`,
                    onClick: (e) => {
                      e.stopPropagation();
                      handleDoubleAsset();
                      setSelectedRowIndex(null);
                    },
                  },
                  {
                    label: t("delete"),
                    onClick: (e) => {
                      e.stopPropagation();
                      handleDeleteAsset()
                      setSelectedRowIndex(null);
                    },
                  },
               
                ]}
              />
            </div>
          )}
                      </div>
                    ) : null
                    }
                  
                    </div>}
                    
                  
                </div>
          </div>

        </div>

      </li>
    );
  


};

export default SortableItem