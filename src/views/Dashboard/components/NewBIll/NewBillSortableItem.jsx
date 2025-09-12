import { useTranslation } from "react-i18next";
import React, { useEffect, useRef, useState } from "react";
import styles from "./NewBIll.module.css";
import { ReactComponent as GrabIcon } from "../../assets/grabIcon.svg";
import EditableInput from "../../screens/Contacts/EditableInput/EditableInput";
import { useTranslation } from "react-i18next";
import SearchIconWithIcon from "../SearchIconWithIcon/SearchIconWithIcon";
import ContactsPopup from "../ContactsPopup/ContactsPopup";
import ProfileModalTemplate from "../ProfileModalTemplate/ProfileModalTemplate";
import Button from "../Button/Button";
import CustomDropdown from "../CustomDropdown/CustomDropdown";
import DeleteButton from "../DeleteButton/DeleteButton";
import { ReactComponent as HorizontalDots } from "../../assets/S3/horizontalDots.svg";
import iconImageDefaultProdOrServ from "../../assets/imageDefaultProdOrServ.svg";

import {

  useSortable,
} from "@dnd-kit/sortable";
import { CSS } from '@dnd-kit/utilities';
import { ReactComponent as Pencil } from "../../assets/pencilEdit.svg";
import { ReactComponent as AssetIconColor } from "../../assets/AssettSectionIcon.svg";



const SortableItem = ({ parameter,
  index,
  showEyes,
  showButtonAdd,
  setShowEyes,
  setShowButtonAdd,
  setShowEye,
  showEye,
  handleHidden,
  addParameterColumn,
  deleteParameter,
  type, father,
  action, TruncatedText,
  typeIcons,
  isOpen, isHover,
  isGroupDragging = false,
  groupId = null,
  showSubtitlesOnly = false,
  onSubtitleClick = null,
  parameters = [],
  handleEditParameter = null,
  tableId = null,
  tableData = null,
  addParameter = null,
  setCurrentParameter = null,
  data = null,
  setCurrentLocalParameter = null,
  canEdit,
  canDelete,
  setInputsEditing,
  inputsEditing,
  setInfoBill,
  infoBill,
  setShowContactPopupProductsOrServicesRelated,
  showContactPopupProductsOrServicesRelated,
  setShowNewAssetProductsOrServicesRelated,
  userData,
  setShowDiscountModal,
  showDiscountModal,
  setShowTaxModal,
  showTaxModal,
  setSelectedAssetLine,
}) => {
  const {
    attributes,
    listeners,
    setActivatorNodeRef,
    setNodeRef,
    transform,
    transition,

  } = useSortable({ id: parameter.id || parameter._id });

  console.log(parameter)

  const [t] = useTranslation("navbarAdmin");
  const [isEditing, setIsEditing] = useState(false);
  const [showContactPopup, setShowContactPopup] = useState(false);
  const contactsRef = useRef(null);
  const searchTermRef = useRef(null);
  const [searchTerm, setSearchTerm] = useState("");
  const firstInputRef = useRef(null);
  const [showAsset, setShowAsset] = useState(false);
  const dotsButtonRef = useRef(null);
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
    // if (parameter.type === "title") {
    //   onSubtitleClick(parameter.title);
    // }
  };

  const handleContactPopupClick = (asset) => {
    console.log(asset)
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
  }

  useEffect(() => {
    if (parameter.baseImport ) {
      let discount = 0;
      let tax = 0;
      if (parameter.discountQuantity) {
    discount = Number(parameter.baseImport) * Number(parameter.discountQuantity.quantity) /100;
    }
    if (parameter.taxQuantity) {
      tax = Number(parameter.baseImport) * Number(parameter.taxQuantity.quantity) /100;
    }
    const total = Number(parameter.baseImport) - discount + tax;
    setInfoBill({
      ...infoBill,
      localAssets: infoBill.localAssets.map((item) =>
        item.id === parameter.id ? { ...item, total: total } : item
      ),
    });
  }
  }, [parameter.baseImport, parameter.discountQuantity, parameter.taxQuantity]);

    return (

      <li
        className={styles.sortableItemContainer}
        ref={setNodeRef}
        style={style}
        onClick={handleClick}
      >
        <div className={styles.contentParameterItemContainer}>
          <div
            className={`${styles.infoParameterItem} `}
          >
            {true  && (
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
                <EditableInput
                          nameInput={"title"}

                          placeholderInput={t(parameter.title)  || t("title")}
                          placeholderSpan={t(parameter.title)  || t("title")}
                          isEditing={inputsEditing[parameter.id]?.title}
                          value={t(parameter.title)}
                          showEditButton={true}
                          inputVisible={true}
                          customSpan={{fontSize:"14px", color:"black", fontWeight:"700"}}
                          customInput={{fontSize:"14px", color:"#71717a", fontWeight:"600"}}
                          onChange={(e) => {
                            setInfoBill({
                              ...infoBill,
                              localAssets: infoBill.localAssets.map((item) =>
                                item.id === parameter.id ? { ...item, title: e.target.value } : item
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
  <div>
<EditableInput
                          nameInput={"description"}

                          placeholderInput={t(parameter.description) || t("description")}
                          placeholderSpan={t(parameter.description) || t("description")}
                          isEditing={inputsEditing[parameter.id]?.description}
                          value={t(parameter.description)}
                          showEditButton={true}
                          inputVisible={true}
                          customSpan={{fontSize:"14px", color:"black", fontWeight:"700"}}
                          customInput={{fontSize:"14px", color:"#71717a", fontWeight:"600"}}
                          onChange={(e) => {
                            setInfoBill({
                              ...infoBill,
                              localAssets: infoBill.localAssets.map((item) =>
                                item.id === parameter.id ? { ...item, description: e.target.value } : item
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
                    </div>}
                    {parameter.type === "asset" && <div className={styles.assetContainer}>
                    { parameter.asset === "load" &&
                    <div className={styles.searchAndPopupContainer}>

<SearchIconWithIcon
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
    father={"productsOrServicesRelated"}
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


<div className={styles.row1}>
<ProfileModalTemplate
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
                          nameInput={"name"}
                          placeholderInput={t(parameter.name)  || t("assetName3")}
                          isEditing={inputsEditing[parameter.id]?.assetName}
                          value={t(parameter.name)}
                          showEditButton={true}
                          customInput={{fontSize:"12px", color:"black"}}
                          customSpan={{fontSize:"12px", color:"black"}}
                          customLabelEditableInput={{gap:"0"}}
                          placeholderColor="black"
                          onChange={(e) => {
                            setInfoBill({
                              ...infoBill,
                              localAssets: infoBill.localAssets.map((item) =>
                                item.id === parameter.id ? { ...item, name: e.target.value } : item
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
                        nameInput={"description"}
                        placeholderInput={t(parameter.title)  || t("description")}
                        isEditing={inputsEditing[parameter.id]?.assetDescription}
                        value={t(parameter.description)}
                        showEditButton={true}
                          customInput={{fontSize:"12px", color:"black"}}
                          customSpan={{fontSize:"12px", color:"black"}}
                          customLabelEditableInput={{gap:"0"}}
                         placeholderColor="black"
                        onChange={(e) => {
                          setInfoBill({
                            ...infoBill,
                            localAssets: infoBill.localAssets.map((item) =>
                              item.id === parameter.id ? { ...item, description: e.target.value } : item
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
                      nameInput={"referenceCode"}
                      placeholderInput={t(parameter.referenceCode)  || t("assetReferenceCode2")}
                      isEditing={inputsEditing[parameter.id]?.assetReferenceCode}
                      value={t(parameter.referenceCode)}
                      showEditButton={true}
                      customInput={{fontSize:"12px", color:"black"}}
                      customSpan={{fontSize:"12px", color:"black"}}
                      customLabelEditableInput={{gap:"0"}}
                      placeholderColor="black"
                      onChange={(e) => {
                        setInfoBill({
                          ...infoBill,
                          localAssets: infoBill.localAssets.map((item) =>
                            item.id === parameter.id ? { ...item, referenceCode: e.target.value } : item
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


</div>
<div className={styles.row2}>
                      <div className={styles.textAndInputContainer}>
                          <p>{t("quantity")}</p>
                        <EditableInput
                          nameInput={"quantity"}
                          placeholderInput={t(parameter.quantity)  || "1"}
                          placeholderSpan={t(parameter.quantity)  || "1"}
                          isEditing={inputsEditing[parameter.id]?.assetQuantity}
                          value={t(parameter.quantity)}
                          showEditButton={true}
                          customSpan={{fontSize:"12px", color:"black"}}
                          customInput={{fontSize:"12px", color:"black"}}
                          customLabelEditableInput={{gap: "0"}}
                          placeholderColor="black"
                          onChange={(e) => {
                            setInfoBill({
                              ...infoBill,
                              localAssets: infoBill.localAssets.map((item) =>
                                item.id === parameter.id ? { ...item, quantity: e.target.value } : item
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
                        nameInput={"currency"}
                        placeholderInput={parameter.baseImport  || "0.0 €"}
                        placeholderSpan={parameter.baseImport  || "0.0"}
                        isEditing={inputsEditing[parameter.id]?.assetBaseImport}
                        value={t(parameter.baseImport)}
                        showEditButton={true}
                        customSpan={{fontSize:"12px", color:"black"}}
                        customInput={{fontSize:"12px", color:"black"}}
                        customLabelEditableInput={{gap: "0",marginBottom:"0"}}
                         placeholderColor="black"
                        onChange={(e) => {
                          setInfoBill({
                            ...infoBill,
                            localAssets: infoBill.localAssets.map((item) =>
                              item.id === parameter.id ? { ...item, baseImport: e.target.value } : item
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
                      {/* <div className={styles.textAndInputContainer}>
                      <p>{t("supplement")}</p>
                      <EditableInput
                      nameInput={"currency"}
                      placeholderInput={parameter.supplement  || "0.0 €"}
                      placeholderSpan={parameter.supplement  || "0.0"}
                      isEditing={inputsEditing[parameter.id]?.assetSupplement}
                      value={t(parameter.supplement)}
                      showEditButton={true}
                      customSpan={{fontSize:"12px", color:"black", fontWeight:"600"}}
                      customInput={{fontSize:"12px", color:"black", fontWeight:"600", maxWidth:"60px"}}
                      placeholderColor="black"
                      onChange={(e) => {
                        setInfoBill({
                          ...infoBill,
                          localAssets: infoBill.localAssets.map((item) =>
                            item.id === parameter.id ? { ...item, supplement: e.target.value } : item
                          ),
                        });
                      }}
                      onClick={() =>
                        setInputsEditing((prev) => ({
                          ...prev,
                          [parameter.id]: {assetSupplement:!prev[parameter.id]?.assetSupplement},
                        }))
                      }
                      newFormat={true}
                    ></EditableInput>
                    </div> */}
                         <div className={styles.discount}>
                          <p>{t("discountPercentage")}</p>
                      <Button
                       type="white" 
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
                            action={() => {
                              handleSaveAsset()
                            }}
                          >
                            {t("save")}
                          </Button>
                          

                          <DeleteButton
                           action={() => {
                            setSelectedAssetLine(parameter.id)
                            setShowTaxModal(true)
                           }}
                          />
                
                 
                        
</div>
                        
                        {/* 
                        <div className={styles.column5}>
                          <div className={styles.total}>
                            <p>{t("total")}</p>
                            <p> € {parameter.baseImport} </p>
                          </div>
                          <Button
                           headerStyle={{}} 
                            action={() => {
                              setSelectedAssetLine(parameter.id)
                              setShowTaxModal(true)
                            }}
                          >
                            {t("save")}
                          </Button>
                          <Button type="white" headerStyle={{padding: "6px 6px"}} >
                <div ref={dotsButtonRef}  >
                <HorizontalDots />
              </div>
                </Button>

                          <DeleteButton
                           action={() => {
                            setSelectedAssetLine(parameter.id)
                            setShowTaxModal(true)
                           }}
                          />
                        </div> */}
                      </div>
                    )}

                    {parameter.asset === "save" && 
                    <div className={styles.saveAssetContainer} onMouseDown={() => {
                      // handleSelectItem(parameter)
                    }
                    }>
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
                        action={() => {
                          handleSaveAsset()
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
                          handleSaveAsset()
                        }}
                      >
                        <Pencil />
                      </Button>
                      </div>
                      <div className={styles.buttonsContainer}>
                      <Button type="white" headerStyle={{padding: "8px", borderRadius: "8px"}} >
                <div ref={dotsButtonRef}  >
                <HorizontalDots />
              </div>
                </Button>
                </div>
                    </div>
                    </div>
                    }
                  
                    </div>}
                    
                  
                </div>
          </div>

        </div>

      </li>
    );
  


};

export default SortableItem