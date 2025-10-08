import { FaChevronDown } from "react-icons/fa";
import { useDispatch, useSelector } from "react-redux";
import { useLocation, useNavigate } from "react-router-dom";
import { useTranslation } from "react-i18next";
import React, { useEffect, useRef, useState } from "react";

import styles from "./CustomDropdown.module.css";

import { ReactComponent as AmountIcon } from "../../assets/AmountIcon.svg";
import { ReactComponent as AssessmentIcon } from "../../assets/AssessmentIcon.svg";
import { ReactComponent as AssetIcon } from "../../assets/AssetIcon.svg";
import { ReactComponent as CalendarIcon } from "../../assets/calendarGreyIcon.svg";
import { ReactComponent as CategoryIcon } from "../../assets/CategoryIcon.svg";
import { ReactComponent as CheckDropdown } from "../../assets/checkCustomDropdown.svg";
import { ReactComponent as CheckCircleBlack } from "../../assets/checkCircleBlack.svg";
import { ReactComponent as ChecklistIcon } from "../../assets/ChecklistIcon.svg";
import { ReactComponent as ChronometerIcon } from "../../assets/ChronometerIcon.svg";
import { ReactComponent as ContactIcon } from "../../assets/ContactIcon.svg";
import { ReactComponent as ContactIdentification } from "../../assets/contactIdentificationIcon.svg";
import { ReactComponent as ContainIcon } from "../../assets/containIcon.svg";
import { ReactComponent as DateIcon } from "../../assets/DateIcon.svg";
import { ReactComponent as DateRangesIcon } from "../../assets/DateRangesIcon.svg";
import { ReactComponent as DifferentToIcon } from "../../assets/differentToIcon.svg";
import { ReactComponent as DiscountIcon } from "../../assets/DiscountIcon.svg";
import { ReactComponent as EmailIcon } from "../../assets/EmailIconNew.svg";
import { ReactComponent as EqualIcon } from "../../assets/equalIcon.svg";
import { ReactComponent as FilesMediaIcon } from "../../assets/FilesMediaIcon.svg";
import { ReactComponent as FormulaIcon } from "../../assets/FormulaIcon.svg";
import { ReactComponent as GreaterEqualIcon } from "../../assets/greaterEqualIcon.svg";
import { ReactComponent as GreaterThanIcon } from "../../assets/greaterThanIcon.svg";
import { ReactComponent as IsFalseIcon } from "../../assets/isFalseIcon.svg";
import { ReactComponent as IsNotNullIcon } from "../../assets/isNotNullIcon.svg";
import { ReactComponent as IsNullIcon } from "../../assets/isNullIcon.svg";
import { ReactComponent as IsTrueIcon } from "../../assets/isTrueIcon.svg";
import { ReactComponent as LanguageIcon } from "../../assets/LanguageIcon.svg";
import { ReactComponent as LessEqualIcon } from "../../assets/lessEqualIcon.svg";
import { ReactComponent as LessThanIcon } from "../../assets/lessThanIcon.svg";
import { ReactComponent as listIcon } from "../../assets/ListIconNew.svg";
import { ReactComponent as LocationIcon } from "../../assets/LocationIcon.svg";
import { ReactComponent as NotContainIcon } from "../../assets/notContainIcon.svg";
import { ReactComponent as NumberIcon } from "../../assets/NumberIcon.svg";
import { ReactComponent as PercentageIcon } from "../../assets/PercentageIcon.svg";
import { ReactComponent as PhoneIcon } from "../../assets/phoneIcon.svg";
import { ReactComponent as StatusIcon } from "../../assets/StatusIcon.svg";
import { ReactComponent as TableLockClose } from "../../assets/tableLockClose.svg";
import { ReactComponent as TagIcon } from "../../assets/TagIconNew.svg";
import { ReactComponent as TextBoxIcon } from "../../assets/TextBoxIcon.svg";
import { ReactComponent as UnitOfMeasurementIcon } from "../../assets/UnitOfMeasurementIcon.svg";
import { ReactComponent as UrlIcon } from "../../assets/UrlIcon.svg";
import { ReactComponent as VoiceRecorderIcon } from "../../assets/VoiceRecorderIcon.svg";
import { ReactComponent as PencilIcon } from "../../assets/pencilEdit.svg";
import { typeVariable } from "../NavigationPopups/ParameterNavigation/TypeVariable";
import english_flag from "../../assets/english_flag.svg";
import spanish_flag from "../../assets/spain_flag.svg";

import CardAutomate from "../../screens/Automate/Components/CardAutomate/CardAutomate";
import Deletebutton from "../DeleteButton/DeleteButton";
import { AutomateDataComponent } from "../../screens/Automate/utils/automatesJson";

import { usePermissions } from "../../../../utils/usePermissions";

import { deleteAuth, deleteAutomation, getUserDevices } from "../../../../actions/automate";

import { setShowModal } from "../../../../slices/userSlices";
import {
  setDeleteAuthData,
  setDeleteAuthDrive,
  setSelectedEmailConnection,
} from "../../../../slices/automateSlices";

const CustomDropdown = ({
  editable = true,
  options = [],
  selectedOption,
  setSelectedOption,
  hasObject,
  emailsDropdown,
  height = "35px",
  borderRadius = "4px",
  placeholder,
  textStyles = {
    fontWeight: 500,
    color: "var(--_3d3c42-color)",
    marginLeft: "6px",
    userSelect: "none",
  },
  multioption,
  customStyles = {},
  customStylesOptions = {},
  stateStripe,
  biggerWidth,
  acceptButton = false,
  contentTelematel,
  customOptions,
  CustomDropdownOptionStyles,
  AIModels = false,
  type,
  typeContent,
  configuration,
  handleConfigurationChange,
  deleteSelectedEmail,
  formAutomateContainerRef,
  fromHeader,
  selectedColor,
  setSelectedColor,
  backgroundColor,
  setIcon,
  father,
  fnUpDateDoc,
  generalStyleFilterSort,
  generalDropdownHeader,
  arrowColorCustom,
  arrowSizeCustom,
  translate,
  setTableSelectedColor,
  tableSelectedColor,
  initialColor,
  typeIcons = {},
  currentColor,
  setCurrentColor,
  initialTablesColorMapArray,
  handleOptionClickTable,
  customSelectedOption,
  setFeedBackIsOpen,
  customdropdownContainerStyles,
  doubleScroll,
  secondOptions,
  colorForTypes,
  tableSelected,
  handleOptionClickCreateTable,
  handleEditOption,
  addOption,
  handleDeleteOption,
  disabled,
  tablesQuantity,
  search,
  plusButton,
  customStylesAddOption,
  currentVariable
}) => {
  const [t] = useTranslation(["Preview", "AutomatesComponent"]);
  const data = AutomateDataComponent();
  const dropdownRef = useRef(null);
  const selectorRef = useRef(null);
  const popupRef = useRef(null);
  const location = useLocation();
  const navigate = useNavigate()
  const [isOpen, setIsOpen] = useState(false);
  const [markRender, setMarkRender] = useState(false);
  const [selectedAutomations, setSelectedAutomations] = useState([]);
  const [pagination, setPagination] = useState(false)
  const [searchValue, setSearchValue] = useState("")
  const dispatch = useDispatch();

  const userId = useSelector((state) => state.user?.user?.id);
  const [editOption, setEditOption] = useState(null);
  const stateInputRef = useRef(null);


  useEffect(() => {
    setFeedBackIsOpen && setFeedBackIsOpen(isOpen)
  }, [isOpen])

  const agentItems = {
    "textBox": { label: t('textBox'), Icon: TextBoxIcon },
    "number": { label: t('number'), Icon: NumberIcon },
    "unitOfMeasurement": { label: t('unitOfMeasurement'), Icon: UnitOfMeasurementIcon },
    "amount": { label: t('amount'), Icon: AmountIcon },
    "discount": { label: t('discount'), Icon: DiscountIcon },
    "percentage": { label: t('percentage'), Icon: PercentageIcon },
    "date": { label: t('date'), Icon: DateIcon },
    "hour": { label: t('hour'), Icon: DateIcon },
    "dateAndHour": { label: t('dateAndHour'), Icon: DateIcon },
    "dateRanges": { label: t('dateRanges'), Icon: DateRangesIcon },
    "location": { label: t('location'), Icon: LocationIcon },
    "filesMedia": { label: t('filesMedia'), Icon: FilesMediaIcon },
    "list": { label: t('list'), Icon: listIcon },
    "category": { label: t('category'), Icon: CategoryIcon },
    "colorList": { label: t('colorList'), Icon: ContactIdentification },
    "tag": { label: t('tag'), Icon: TagIcon },
    "status": { label: t('status'), Icon: StatusIcon },
    "checklist": { label: t('checklist'), Icon: ChecklistIcon },
    "email": { label: t('email'), Icon: EmailIcon },
    "phone": { label: t('phone'), Icon: PhoneIcon },
    "contact": { label: t('contact'), Icon: ContactIcon },
    "asset": { label: t('asset'), Icon: AssetIcon },
    "url": { label: t('Url'), Icon: UrlIcon },
    "chronometer": { label: t('chronometer'), Icon: ChronometerIcon },
    "voiceRecorder": { label: t('voiceRecorder'), Icon: VoiceRecorderIcon },
    "language": { label: t('language'), Icon: LanguageIcon },
    "formula": { label: t('formula'), Icon: FormulaIcon },
    "assessment": { label: t('assessment'), Icon: AssessmentIcon },
  }

  const iconMap = {
    "EqualIcon": EqualIcon,
    "DifferentToIcon": DifferentToIcon,
    "ContainIcon": ContainIcon,
    "NotContainIcon": NotContainIcon,
    "GreaterThanIcon": GreaterThanIcon,
    "LessThanIcon": LessThanIcon,
    "GreaterEqualIcon": GreaterEqualIcon,
    "LessEqualIcon": LessEqualIcon,
    "IsTrueIcon": IsTrueIcon,
    "IsFalseIcon": IsFalseIcon,
    "IsNullIcon": IsNullIcon,
    "IsNotNullIcon": IsNotNullIcon
  };

  const addFilterPath = (nuevoFiltro) => {
    if (father != "tables") {
      const searchParams = new URLSearchParams(location.search);
      searchParams.set('limit', nuevoFiltro);

      navigate({
        pathname: location.pathname,
        search: `?${searchParams.toString()}`,
      }, { replace: true });
    }
  }
  const { canDeleteWorkflows } = usePermissions();
  useEffect(() => {
      if (father != "tables") {
      if (location.search) {
        let path = location.search.slice(1,)
        if (path.includes("&")) {
          path = path.split("&").filter(filter => {
            let type = filter.split("=").slice(0, 1)
            if (type == "limit") return true
            else return false
          })
          const [type, limi] = path.join("").split("=")
          if (limi && limi != selectedOption) {
            setTimeout(() => {
              addFilterPath(limi)
            }, 150)
            setSelectedOption(limi)
          }
        } else {
          if (path.split("=")[0] == "limit") {
            const [type, limi] = path.split("=")
            if (limi && limi != selectedOption) {
              setTimeout(() => {
                addFilterPath(limi)
              }, 150)
              setSelectedOption(limi)
            }
          }
        }
      }
    }
    }, [location?.search])

  const handleToggle = (e) => {
    if (editable) {
      e.stopPropagation();
      setIsOpen((prev) => !prev);
    }
  };

  const handleOptionClick = (option, index) => {

    if (type == "pagination") {
      addFilterPath(option)
    }

    fnUpDateDoc && fnUpDateDoc(index)

    if (fromHeader && option.email) {
      setSelectedOption(option);
      setIsOpen(false);

    } else {
      setSelectedOption(option);
      setIsOpen(false);
    }
  };

  useEffect(() => {
    if (placeholder === t("selectOneMoreFlows")) {
      const telematel = data.find((ele) => ele.type === placeholder);
      if (telematel) {
        setMarkRender(telematel);
      }
    }
    if (type === "pagination") { setPagination(true) }
  }, []);

  useEffect(() => {
    function handleClickOutside(e) {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        setIsOpen(false);
      }
    }

    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);
  const colorMap = {
    [t("Paid")]: "#009F7A",
    [t("pending")]: "#FF9D00",
    [t("defaulted")]: "#FF5500",
    [t("due")]: "#C5221F",
    [t("voided")]: "#8A0300",
    [t('draft')]: "#4F5660"
  };
  const tablesColorMap = {
    [t("#0000ff")]: "#0000ff",
    [t("#10a37f")]: "#10a37f",
    [t("#F6851b")]: "#F6851b",
    [t("#000000")]: "#000000",
    [t("#d4af37")]: "#d4af37",
  };



  const [tablesColorMapArray, setTablesColorMapArray] = useState(initialTablesColorMapArray || [])
  useEffect(() => {
    if (
      configuration?.automateSelected &&
      JSON.stringify(configuration?.automateSelected) !==
      JSON.stringify(selectedAutomations)
    ) {
      setSelectedAutomations(configuration?.automateSelected);
    }
  }, [configuration?.automateSelected]);

  let content = [];

  if (customOptions) {
    content = options.map((automate, index) => {
      return data
        .filter((ele) => ele.type === automate.type)
        .map((ele) => (
          <>
            <CardAutomate
              fullContent={true}
              type={type}
              typeContent={typeContent}
              key={`${automate.id}-${ele.id}`}
              name={ele?.automateName}
              nameTitle={automate.inputValue || t("automationName")}
              image={ele.image}
              automationData={automate}
              isBorders={true}
              last={
                index === data.length - 1 &&
                ele.id ===
                data.filter((e) => e.type === automate.type).slice(-1)[0]?.id
              }
              contentTelematel={contentTelematel || "contentTelematel"}
              id={ele.id}
              prueba="elementoPrueba"
            />
          </>
        ));
    });
  }

  const [popupPosition, setPopupPosition] = useState("bottom");

  const updatePopupPosition = () => {

    if (father === 'automate') setPopupPosition("top");
    if (
      isOpen &&
      selectorRef.current &&
      popupRef.current &&
      formAutomateContainerRef?.current
    ) {
      const selectorRect = selectorRef.current.getBoundingClientRect();
      const popupRect = popupRef.current.getBoundingClientRect();
      const parentRect =
        formAutomateContainerRef.current.getBoundingClientRect();
      const windowHeight = window.innerHeight;

      const spaceBelow = Math.min(
        windowHeight - selectorRect.bottom,
        parentRect.bottom - selectorRect.bottom
      );
      const spaceAbove = Math.min(
        selectorRect.top,
        parentRect.bottom - parentRect.top
      );
      if (father === 'automate') setPopupPosition("top");
      else if (spaceBelow >= popupRect.height) {
        setPopupPosition("bottom");
      } else if (spaceAbove >= popupRect.height) {
        setPopupPosition("top");
      } else {
        setPopupPosition("bottom");
      }
    }
  };
  useEffect(() => {
    if (isOpen) {
      updatePopupPosition();

      const handleResize = () => updatePopupPosition();
      const handleScroll = () => updatePopupPosition();

      window.addEventListener("resize", handleResize);

      if (formAutomateContainerRef?.current) {
        formAutomateContainerRef.current.addEventListener(
          "scroll",
          handleScroll
        );
      }
      return () => {
        window.removeEventListener("resize", handleResize);

        if (formAutomateContainerRef?.current) {
          formAutomateContainerRef.current.removeEventListener(
            "scroll",
            handleScroll
          );
        }
      };
    }
  }, [isOpen, formAutomateContainerRef]);

  return (
    <div
      onClick={(e) => e.stopPropagation()}
      className={pagination ? `${styles.dropdownContainer} ` : `${styles.dropdownContainer}`}
      style={father === 'automate' && pagination ? { width: "auto", flex: "none" } :
        father === 'automate' ? { width: "auto", flex: "none" } : father == "ChatToken" ?
          { width: "auto", flex: "none", margin: "5px" } : customdropdownContainerStyles}
      ref={dropdownRef}
    >
      <div
        id="selectorRef"
        style={{
          height,
          borderRadius,
          background: backgroundColor || stateStripe && "transparent",
          minWidth: pagination ? "30px" : "100px",
          padding: pagination ? "0px 6px 0px 0px" : "0px 12px",
          ...generalStyleFilterSort,
        }}
        className={`${emailsDropdown ? styles.emailsFilterSort : styles.filterSort} ${!editable && styles.disabledBtn} ${customStyles}`}
        onClick={(e) => {
          e.stopPropagation();
          if (options.length === 0) return;
          if (!disabled) handleToggle(e);
        }}
        ref={selectorRef}
        onBlur={() => setIsOpen(false)}
      >
        <div
          style={{
            ...textStyles,
            color: stateStripe ? selectedColor : textStyles.colorHeader,
            ...generalDropdownHeader
          }}
          className={styles.dropdownHeader}
        >
          {Array.isArray(selectedOption) && selectedOption.length > 0 ? (
            selectedOption.join(", ")
          ) : Array.isArray(selectedOption) && selectedOption.length === 0 ? (
            placeholder || t("selectAnOption")
          ) : selectedOption == "es" ? (
            <>
              <img src={spanish_flag} />
              Español
            </>
          ) : selectedOption == "en" ? (
            <>
              <img src={english_flag} />
              Inglés
            </>
          ) : (
            (selectedAutomations.length > 0 &&
              selectedAutomations.map((ele, index) => {
                return (
                  <div
                    key={index}
                    style={{
                      backgroundColor: "white",
                      color: "#000000",
                      padding: "5px 10px",
                      borderRadius: "15px",
                      border: "1px solid rgb(196, 196, 196)",
                    }}
                  >
                    {ele.inputValue || t("noName")}
                  </div>
                );
              })) ||

            (translate ? t(selectedOption) : search ? <div className={styles.searchContainer}>
              <input onBlur={(e) => {
                e.stopPropagation()
                setIsOpen(true)}} type="text" value={searchValue} placeholder={placeholder} onChange={(e) => {
                setSearchValue(e.target.value)
              }}/>
            </div>
            
            :father == "docHome" ? <span style={{ color: initialColor }}> {selectedOption}</span> :
              father == 'tablesType' ? <div className={styles.iconContainerWhite} style={{ backgroundColor: currentColor || "#000000" }} >
                {typeIcons[selectedOption]}
              </div>
                :
                father == "columns" ? <span style={customSelectedOption} >
                  {selectedOption?.type ? (
                  <div className={styles.columnSelectedOptionIcon}>
                                  {typeVariable[selectedOption.type] ? React.createElement(typeVariable[selectedOption.type]) : null}
                                </div>
                                ) : null}
                  {selectedOption?.type ? t(selectedOption.type) : placeholder}
                </span>
                :
                father == "newTable" ? <span style={customSelectedOption} >
                  <div className={styles.rowFlex} >
                  <div className={styles.iconContainerBlack} >
                  { typeIcons[selectedOption.key]}
                  </div>
                 {selectedOption?.value ? t(selectedOption.value) : placeholder}
                  </div>
                </span>
                  :
                  father == "operators" ? <span style={customSelectedOption} >
                    {selectedOption?.icon ? (
                    <div className={styles.operatorSelectedOptionIcon}>
                                    {selectedOption.icon && iconMap[selectedOption.icon] ? React.createElement(iconMap[selectedOption.icon]) : null}
                                  </div>
                    ) : null}
                    {selectedOption?.title ? t(selectedOption.title) : placeholder}
                  </span>

                    :
                    father == "documentTypeNewBill" ? <span style={customSelectedOption} >
                      {selectedOption?.title ? t(selectedOption.title) : placeholder}
                    </span>
                      :
                      father == "typeIncome" ? <span style={customSelectedOption} >
                        {selectedOption?.title ? t(selectedOption.title) : t(placeholder)}
                      </span>

                        :
                        father == "typeIncome" ? <span style={customSelectedOption} >
                          {selectedOption?.title ? t(selectedOption.title) : placeholder}
                        </span>
                          :

                          father == "stateNewBill" ? <span style={customSelectedOption} >
                            <div className={styles.quadrateStateContainer} style={{ backgroundColor: selectedOption?.color ? `${selectedOption?.color}20` : "#4F566020" }}>
                              <div className={styles.quadrateState} style={{ backgroundColor: selectedOption?.color ? selectedOption?.color : "#4F5660" }}></div> </div>
                            <span className={styles.quadrateStateText} >{selectedOption ? t(selectedOption?.title) : t(placeholder)}</span>

                          </span>
                            :
                            father == "stateNewBill" ? <span style={customSelectedOption} >
                              <div className={styles.quadrateStateContainer} style={{ backgroundColor: selectedOption !== t("empty") && selectedOption !== undefined ? "#C92D4520" : "#4F566020" }}>
                                <div className={styles.quadrateState} style={{ backgroundColor: selectedOption !== t("empty") && selectedOption !== undefined ? "#C92D45" : "#4F5660" }}></div> </div>
                              <span className={styles.quadrateStateText} style={{ color: selectedOption !== t("empty") && selectedOption !== undefined ? "#C92D45" : "#4F5660" }}>{selectedOption ? t(selectedOption) : t(placeholder)}</span>
                            </span>
                              :
                              father == "phoneCountryCode" ? <span style={customSelectedOption} >
                                {selectedOption?.value ? `${t(selectedOption.country)}, (${t(selectedOption.value)})` : placeholder}
                              </span>
                                :
                                father == "nameAndId" ? <span style={customSelectedOption} >
                                  {selectedOption}

                                </span>

                                  :
                                  father == "operators" ? <span style={customSelectedOption} >
                                    {selectedOption?.title ? t(selectedOption.title) : placeholder}
                                  </span>
                                      :
                                      hasObject && selectedOption && typeof selectedOption === 'object' ? (
                                        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                                          {selectedOption.icon && (React.isValidElement(selectedOption.icon) ? selectedOption.icon : React.createElement(selectedOption.icon))}
                                          <span>{selectedOption.label}</span>
                                        </div>
                                      )

                                        : t(selectedOption)) ||
            (content.length <= 0 && customOptions && t("noAutomations")) ||
            (emailsDropdown && options.length <= 0 && t("notAddedYet")) ||
            (father == "tableStats" ?
              <span style={{ display: "flex", gap: "5px", fontSize: "14px", alignItems: "center" }}>
                {placeholder} {placeholder == "new Table" ? <TableLockClose style={{ width: "12px", height: "12px" }} /> : ""}</span> : placeholder) ||
            t("selectAnOption")
          )}
        </div>
        {fromHeader && selectedOption ? (
          <button
            className={styles.deleteEmailFormHeader}
            onClick={() => {
              setSelectedOption(null);
              handleConfigurationChange(deleteSelectedEmail || "selectedEmailConnection", null);
            }}
          >
            X
          </button>
        ) : fromHeader && options.length === 0 ? null : (
          editable && (tablesQuantity === undefined || tablesQuantity > 0) && (
            <FaChevronDown
              size={arrowSizeCustom ? arrowSizeCustom : 16}
              width={16}
              height={16}
              fill={arrowColorCustom ? arrowColorCustom : selectedColor ? selectedColor : ""}
              className={styles.chevronIcon}
              color={stateStripe ? selectedColor : generalDropdownHeader ? "black" : arrowColorCustom ? arrowColorCustom : "#71717A"}
              style={{
                transform: isOpen ? "rotate(180deg)" : "",
                transition: "transform 0.3s ease-in-out",
                marginLeft: "0",
                height: typeContent === "popup" && "12px",
                width: typeContent === "popup" && "12px",


              }}
            />
          )
        )}
        {acceptButton && (
          <div className={styles.acceptButton}>{t("acept")}</div>
        )}
      </div>

      {isOpen && editable && !doubleScroll && (
        <div
          className={`${contentTelematel || customOptions
            ? styles.dropdownOptionsTelematel
            : styles.dropdownOptions
            }`}
          style={{
            width: biggerWidth ? "150%" : pagination ? "auto" : father == "tablesType" ? "175px" : "",
            top: popupPosition === "bottom" ? "100%" : "auto",
            bottom: popupPosition === "top" ? "100%" : "auto",
            ...customStylesOptions,
          }}
          ref={popupRef}
          id="popupRef"
        >
          {multioption
            ? options.map((category, index) => (

              <div key={index}>
                <div className={styles.subcategoryTitle}>
                  {category.title || 'No tiene nombre'}
                </div>
                {category.items.map((item, subIndex) => (
                  <div

                    key={subIndex}
                    style={{
                      color: textStyles.color,
                      fontWeight: textStyles.fontWeight,
                    }}
                    className={`${styles.dropdownOption} `}
                    onClick={() => {
                      setSelectedOption && handleOptionClick(item.value);
                    }}
                  >
                    {item.label}
                  </div>
                ))}
              </div>
            ))
            : JSON.stringify(options) ===
              JSON.stringify(["XML", "JSON", "PDF", "PNG", "JPG", "HTML"])
              ? options.map((option, index) => (
                <div
                  key={index}
                  style={{
                    fontWeight: textStyles.fontWeight,
                    color:
                      option == "HTML"
                        ? "var(--_8e8eb7-color)"
                        : textStyles.color,
                  }}
                  className={
                    option == "HTML"
                      ? styles.dropdownOptionHover
                      : styles.dropdownOption
                  }
                  onClick={() => {
                    if (option !== "HTML") {
                      setSelectedOption &&
                        handleOptionClick(hasObject ? option.value : option);
                      setSelectedColor && setSelectedColor(colorMap[option]);
                      setTableSelectedColor && setTableSelectedColor(tablesColorMap[option])
                      setIcon && setIcon(index)
                    }
                  }}
                >
                  {hasObject ? (
                    option.label
                  ) : option == "es" ? (
                    <>
                      <img src={spanish_flag} />
                      Español
                    </>
                  ) : option == "en" ? (
                    <>
                      <img src={english_flag} />
                      Inglés
                    </>
                  ) : (
                    <>
                      {option}
                    </>
                  )}
                  {emailsDropdown && (
                    <Deletebutton action={() => console.log("eliminando")} />
                  )}
                </div>
              ))
              : customOptions
                ? content.map((option, index) => {
                  return (
                    <div
                      key={index}
                      style={{
                        fontWeight: textStyles.fontWeight,
                        color: stateStripe
                          ? colorMap[option] : tableSelectedColor ? tablesColorMap[option]
                            : textStyles.color,
                        backgroundColor: "var(--white-background)",
                      }}
                      className={styles.dropdownOption}
                      onClick={(e) => {
                        e.stopPropagation();
                        setSelectedOption &&
                          handleOptionClick(
                            hasObject ? option.value : option
                          );
                        setSelectedColor && setSelectedColor(colorMap[option]);
                        setTableSelectedColor && setTableSelectedColor(tablesColorMap[option])
                        setIcon && setIcon(index)
                      }}
                    >
                      <input
                        type="checkbox"
                        style={{ marginLeft: "10px" }}
                        checked={selectedAutomations.find(
                          (ele) => ele.id === options[index].id
                        )}
                        onChange={(e) => {
                          e.stopPropagation();
                          setSelectedAutomations((prev) => {
                            const findAutomate = selectedAutomations.find(
                              (ele) => ele.id === options[index].id
                            );
                            if (findAutomate) {
                              const newSelectedAutomations = prev.filter(
                                (automationId) =>
                                  automationId.id !== options[index].id
                              );
                              handleConfigurationChange(
                                "automateSelected",
                                newSelectedAutomations
                              );
                              return newSelectedAutomations;
                            } else {
                              const newSelectedAutomations = [
                                ...prev,
                                options[index],
                              ];
                              handleConfigurationChange(
                                "automateSelected",
                                newSelectedAutomations
                              );
                              return newSelectedAutomations;
                            }
                          });

                        }}
                      />
                      {option}
                      {emailsDropdown && (
                        <Deletebutton
                          action={() => {
                            dispatch(
                              deleteAutomation({
                                automationId: options[index].id,
                              })
                            )
                          }

                          }
                        />
                      )}
                    </div>
                  );
                })
                : options.filter(option => {
                  if(search){
                    if(father == "nameAndId" || father == "globalVariables"){
                    return option?.name?.includes(searchValue)
                    }
                    return true
                  } else {
                    return true
                  }
                  }).map((option, index) => {
                  return (
                    <div
                      key={index}
                      style={{
                        fontWeight: textStyles.fontWeight,
                        color: stateStripe
                          ? colorMap[option] : tableSelectedColor ? tablesColorMap[option]
                            : textStyles.color,
                        backgroundColor: pagination && option == selectedOption ? "var(--e4fff9-background)" : "",
                        width: pagination && "auto",
                        padding: currentColor && currentColor == tablesColorMapArray[index] ? "6px" : "8px",
                        paddingLeft: currentColor && currentColor == tablesColorMapArray[index] ? "6px" : father == "tablesType" ? "10px" : "8px",
                        ...CustomDropdownOptionStyles

                      }}
                      className={`${styles.dropdownOption} ${CustomDropdownOptionStyles} 
                        `}
                      onClick={() => {
                        console.log('option', option)
                        if (!AIModels) {
                          console.log('entra en !AIModels')
                          if (father == "nameAndId") {
                            handleOptionClickTable && handleOptionClickTable(option)
                            setSelectedOption && setSelectedOption(option.name)
                            setIsOpen(false)
                          } else {
                            setSelectedOption && father == "tablesType" ?
                              handleOptionClick(
                                { color: tablesColorMapArray[index], type: option }, index
                              ) : setSelectedOption ?
                                handleOptionClick(
                                  hasObject ? option.value : father == "tablesType" ? tablesColorMapArray[index] : option, index
                                ) : null
                            setSelectedColor && setSelectedColor(colorMap[option]);
                            setTableSelectedColor && setTableSelectedColor(tablesColorMap[option])
                            setIcon && setIcon(index)
                            setCurrentColor && setCurrentColor(tablesColorMapArray[index])
                          }
                        } else {
                          
                          setSelectedOption && AIModels && father == "tablesType" ?
                            handleOptionClick(
                              { color: tablesColorMapArray[index], type: option }, index
                            ) : setSelectedOption && AIModels ?
                              handleOptionClick(
                                hasObject ? option.value : father == "tablesType" ? tablesColorMapArray[index] : option, index
                              ) : null
                          setSelectedColor && setSelectedColor(colorMap[option]);
                          setTableSelectedColor && setTableSelectedColor(tablesColorMap[option])
                          setIcon && setIcon(index)
                          setCurrentColor && setCurrentColor(tablesColorMapArray[index])
                        }
                      }}
                    >
                      {hasObject ? (
                        <>
                          {option.icon && (
                            <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                              {option.icon}
                              <span>{option.label}</span>
                            </div>
                          )}
                          {!option.icon && option.label}
                        </>
                      ) : option == "es" ? (
                        <>
                          <img src={spanish_flag} />
                          Español
                        </>
                      ) : option == "en" ? (
                        <>
                          <img src={english_flag} />
                          Inglés
                        </>
                      ) : option?.email && fromHeader ? (
                        option.email
                      ) : father == "ChatToken" ? (
                        <>
                          <option.icon />
                          {option.text.slice(0, 15)}
                        </>
                      ) : (
                        <>
                          {translate ? t(option) :
                              father == "tablesType" ? <div style={{
                                display: "flex", gap: "5px", alignItems: "center",
                                background: currentColor == tablesColorMapArray[index] ? "white" : "transparent",
                                borderRadius: "4px", padding: "2px 8px",
                              }}>
                                <div className={(option == "docs" || option == "assets" || option == "contacts") && styles.iconContainer}>
                                  {typeIcons[option]}
                                </div>
                              </div>
                              : father == "newTable" ? <div className={styles.rowFlex} >
                                <div className={ styles.iconContainerBlack}>
                                  {typeIcons[option.key]}
                                </div>
                                  {option.value}
                              </div>
                              : father == "columns" ? <div className={styles.columnOption}>
                               {selectedOption?.type == option.type ?
                               <div className={styles.columnCheckOptionIcon}>
                                 <CheckCircleBlack />
                               </div> : null}
                                <div className={styles.columnOptionIcon}>
                                  {typeVariable[option.type] ? React.createElement(typeVariable[option.type]) : null}
                                </div>
                                <span> {t(option.type)}</span>
                              </div>
                                : father == "operators" ? <div className={styles.operatorOption}>
                                  <div className={styles.operatorOptionIcon}>
                                    {option.icon && iconMap[option.icon] ? React.createElement(iconMap[option.icon]) : null}
                                  </div>
                                  <div className={styles.operatorOptionText}> <p>{option.title}</p>
                                    <span> {t(option.description)}</span>
                                  </div>
                                </div>

                                 : father == "globalVariables" ? <div className={styles.globalVariablesOption}>
                                  <div className={styles.globalVariablesOptionIcon}>
                                    {option.type  ? React.createElement(typeVariable[option.type]) : null}
                                  </div>
                                  <div className={styles.globalVariablesOptionText}>
                                    <span> {t(option.name)}</span>
                                    {currentVariable.includes(option.name) && <div className={styles.globalVariablesOptionCheckIcon}>
                                      <CheckCircleBlack />
                                    </div>}
                                  </div>
                                </div>

                                  :
                                  father == "stateNewBill" ? <span className={styles.stateNewBillOption} style={{ ...customSelectedOption, padding: editOption === index && "8px 0px" }} >
                                    <div className={styles.stateNewBillOptionContent}>
                                      <div className={styles.quadrateStateContainer} style={{ backgroundColor: option.color ? `${option.color}20` : "#10A37F20", padding: editOption === index && "5px" }}>
                                        <div className={styles.quadrateState} style={{ backgroundColor: option.color ? option.color : "#10A37F", padding: editOption === index && "8px" }}></div> </div>
                                      {editOption !== index && <div className={styles.titleAndPencilContainer}>
                                        <span className={styles.quadrateStateText}>{option.title || t("status")}</span>
                                        {option.canDelete && <div className={styles.pencilIconContainer}> <PencilIcon onClick={(e) => {
                                          e.stopPropagation()
                                          setEditOption(index === editOption ? null : index)
                                          stateInputRef.current?.focus()
                                        }} /></div>}
                                      </div>}
                                      {editOption === index && (
                                        <input ref={stateInputRef} onClick={(e) => e.stopPropagation()} placeholder={t("status")} type="text" value={option.title} onChange={(e) => {
                                          handleEditOption(e.target.value, index)
                                        }} />
                                      )}
                                    </div>
                                    <div className={styles.stateNewBillOptionIcon}>
                                     {selectedOption?.title == option.title ? <CheckCircleBlack /> : null}
                                  </div>
                                    {option.canDelete && editOption === index && <div className={styles.buttonsContainer}>
                                      <Deletebutton customStyleAssetLine={{ width: "18px", height: "18px" }} type="grey" action={(e) => {
                                        e.stopPropagation()
                                        handleDeleteOption(index)
                                      }} />
                                    </div>}
                                  </span>
                                    : father == "documentTypeNewBill" ? <div className={styles.documentTypeNewBillOption}>
                                      {editOption !== index && <p>{option.title || t("customized")}</p>}
                                      {editOption === index && (
                                        <input onClick={(e) => e.stopPropagation()} placeholder={t("customized")} type="text" value={option.title} onChange={(e) => {
                                          handleEditOption(e.target.value, index)
                                        }} />
                                      )}
                                      <div className={styles.buttonsContainer}>
                                        <PencilIcon onClick={(e) => {
                                          e.stopPropagation()
                                          setEditOption(index === editOption ? null : index)
                                        }} />
                                        {option.canDelete && <Deletebutton action={(e) => {
                                          e.stopPropagation()
                                          handleDeleteOption(index)
                                        }} />}
                                      </div>
                                    </div>
                                      : father == "typeIncome" ? <div className={styles.typeIncomeOption}>
                                        <div className={styles.typeIncomeOptionText}> <p>{t(option.title)}</p>
                                          <span> {t(option.description)}</span>
                                        </div>
                                        <div className={styles.typeIncomeOptionIcon}>
                                          {selectedOption?.title == option.title ? <CheckCircleBlack /> : null}
                                        </div>
                                      </div>
                                        : tableSelectedColor ? <div style={{ display: "flex", gap: "5px" }}>
                                          <div style={{
                                            background: tablesColorMap[option],
                                            padding: '5px',
                                            height: '5px',
                                            width: '5px',
                                            borderRadius: "100%"
                                          }}></div>
                                          <span style={{ color: "71717a" }}> {option}</span>  </div>

                                          : father == "nameAndId" ? <div className={styles.optionsNameAndIdContainer}>
                                            <input type="checkbox" checked={tableSelected.includes(option.id)} readOnly />
                                            <div className={styles.optionsNameAndIdIcon} style={{ background: colorForTypes[option.type] }}>
                                              {typeIcons[option.type]}
                                            </div>
                                            <div>
                                              <p>{option.name || 'No tiene nombre'}</p>
                                              <span> {t(option.privacity)}</span>
                                            </div>
                                          </div> : t(option)}


                        </>
                      )}
                      {emailsDropdown && (
                        <Deletebutton
                          action={(e) => {
                            e.stopPropagation();
                            dispatch(setShowModal({
                              modal: 'deleteChats',
                              type: 'automation',
                              variant: 'confirm',
                              action: async () => {
                                await dispatch(deleteAuth(option._id || option.id));
                                type === "Gmail" &&
                                  await dispatch(setDeleteAuthData(option._id));
                                type === "Google Drive" &&
                                  await dispatch(setDeleteAuthDrive(option.id));
                                await dispatch(setSelectedEmailConnection(""));
                                await handleConfigurationChange(deleteSelectedEmail || "selectedEmailConnection", null);
                                setIsOpen(false);
                                type === "WhatsApp" &&
                                  await dispatch(getUserDevices());

                              }
                            }))
                          }}
                        />
                      )}
                    </div>
                  );
                })}

          {((father == "documentTypeNewBill") || (father == "stateNewBill")) && (
            <div className={styles.documentTypeNewBillAddOption} onClick={(e) => {
              e.stopPropagation()
              addOption()
            }}>
              <p>+ {t("customized")}</p>
            </div>
          )}

          {father == "nameAndId" && (
            <div className={styles.createTableOption} onClick={() => {
              handleOptionClickCreateTable()
            }}>
              <p>+ {t("newTable")}</p>
            </div>
          )}

          

        </div>
      )}

      {plusButton && isOpen && (
            <div className={styles.addOption} style={customStylesAddOption} onClick={(e) => {
              e.stopPropagation()
              addOption()
            }}>
              <p>+ {t("newVariable")}</p>
            </div>
          )}

      {isOpen && editable && doubleScroll && secondOptions && secondOptions.length > 0 && (
        <div className={styles.dropdownOptionsDoubleScroll}>
          <div className={`${styles.dropdownOptions} ${styles.leftDropdownOptions}`} style={{
            top: popupPosition === "bottom" ? "100%" : "auto",
            bottom: popupPosition === "top" ? "100%" : "auto",
            ...customStylesOptions,
          }}
            ref={popupRef}
            id="popupRef">
            {options.map((option, index) => (
              <div className={`${styles.dropdownOption} ${styles.leftDropdownOption}`} style={{
              }} onClick={(e) => {
                e.stopPropagation()
                setSelectedOption &&
                  handleOptionClick(
                    { type: option }, index
                  )
              }}>

                <div className={(option == "docs" || option == "assets" || option == "contacts") && styles.iconContainer}>
                  {typeIcons[option]}
                </div>
              </div>
            ))}
          </div>
          <div className={`${styles.dropdownOptions} ${styles.rightDropdownOptions}`} style={{
            top: popupPosition === "bottom" ? "100%" : "auto",
            bottom: popupPosition === "top" ? "100%" : "auto",
            ...customStylesOptions,
          }}
            ref={popupRef}
            id="popupRef">
            {tablesColorMapArray.map((option, index) => (
              <div className={`${styles.dropdownOption} ${styles.rightDropdownOption}`}
                onClick={(e) => {
                  e.stopPropagation()
                  setSelectedOption &&
                    handleOptionClick(
                      { color: tablesColorMapArray[index] }, index
                    );
                  setCurrentColor && setCurrentColor(tablesColorMapArray[index])
                }}>

                <div className={styles.colorContainer} style={{ backgroundColor: currentColor == tablesColorMapArray[index] ? "#f4f4f4" : "transparent" }} >
                  <div className={styles.pointColor} style={{ background: tablesColorMapArray[index] }}></div>
                  <input type="text" value={tablesColorMapArray[index]}
                    onChange={(e) => setTablesColorMapArray(prev => {
                      const newArray = [...prev]
                      newArray[index] = e.target.value
                      return newArray
                    })}
                    onClick={(e) => e.stopPropagation()}
                    onKeyDown={(e) => {
                      if (e.key == "Enter") {
                        e.stopPropagation()
                        setSelectedOption &&
                          handleOptionClick({ color: tablesColorMapArray[index] }, index
                          );
                        setCurrentColor && setCurrentColor(tablesColorMapArray[index])
                      }
                    }
                    }
                    onBlur={(e) => {
                      e.stopPropagation()
                      setSelectedOption &&
                        handleOptionClick(
                          { color: tablesColorMapArray[index] }, index
                        );
                      setCurrentColor && setCurrentColor(tablesColorMapArray[index])
                    }}
                  /></div>

              </div>
            ))}
          </div>
        </div>
      )}

    </div>
  );
};

export default CustomDropdown;
