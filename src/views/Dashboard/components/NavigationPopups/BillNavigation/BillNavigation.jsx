import React, { useEffect, useRef, useState } from "react";
import styles from "./BillNavigation.module.css";
import ItemNavigation from "../ItemNavigation/ItemNavigation";
import { useTranslation } from "react-i18next";

import { ReactComponent as Phone } from "../../../assets/phoneIcon.svg";
import { ReactComponent as GreenMailIcon } from "../../../assets/greenMailIcon.svg";
import { ReactComponent as GreenWebIcon } from "../../../assets/greenWebIcon.svg";
import { ReactComponent as GreenPhoneIcon } from "../../../assets/greenPhoneIcon.svg";
import { ReactComponent as GrayTagIcon } from "../../../assets/grayTagIcon.svg";
import { ReactComponent as GreenCopyIcon } from "../../../assets/greenCopyIcon.svg";
import { ReactComponent as FileIcon } from "../../../assets/fileIcon.svg";
import { ReactComponent as Pencil } from "../../../assets/pencilEdit.svg";
import { ReactComponent as BlackCheckboxIcon } from "../../../assets/blackCheckboxIcon.svg";
import KIcon from "../../../assets/KIcon.svg";
import { ReactComponent as ArrowDown } from "../../../assets/arrowDownGray.svg";

import { ReactComponent as LittleIconStateStripePending } from "../../../assets/littleIconStateStripePending.svg";
import { ReactComponent as LittleIconStateStripeDue } from "../../../assets/littleIconStateStripeDue.svg";
import { ReactComponent as LittleIconStateStripePaid2 } from "../../../assets/littleIconStateStripePaid2.svg";
import { ReactComponent as LittleIconStateStripeDefaulted2 } from "../../../assets/littleIconStateStripeDefaulted2.svg";
import { ReactComponent as LittleIconStateStripeVoided2 } from "../../../assets/littleIconStateStripeVoided2.svg";
import Button from "../../Button/Button";
import CustomDropdown from "../../CustomDropdown/CustomDropdown";
import EditableRow from "../../Preview/EditableRow/EditableRow";
import AddDiscount from "../../AddDiscount/AddDiscount";
import AddTax from "../../AddTax/AddTax";
import SearchIconWithIcon from "../../SearchIconWithIcon/SearchIconWithIcon";
import useFocusShortcut from "../../../../../utils/useFocusShortcut";
const BillNavigation = ({assets,setInfoBill,infoBill,addAssetsLine}) => {
  const { t } = useTranslation("navbarAdmin");
console.log('infoBillinfoBill',infoBill)
  const [currentId, setCurrentId] = useState(); // Limpia las comillas al inicializar
  const [pdfUrl, setPdfUrl] = useState(null);
  const [pdfName, setPdfName] = useState(null);
  const [pdfType, setPdfType] = useState(null);
  const [loadingPdf, setLoadingPdf] = useState(false);
  const [errorLoadingPdf, setErrorLoadingPdf] = useState(false);
  const fileInputRef = useRef(null);
  const [stateStripe, setStateStripe] = useState(t("Paid"));
  const [isAnimating, setIsAnimating] = useState(false);
  const [isParametersVisible, setIsParameterVisible] = useState(true);

  const [showTaxModal, setShowTaxModal] = useState(false);
  const [showDiscountModal, setShowDiscountModal] = useState(false);

  const colorMap = {
    [t("Paid")]: "#009F7A",
    [t("pending")]: "#FF9D00",
    [t("defaulted")]: "#FF5500",
    [t("due")]: "#C5221F",
    [t("voided")]: "#8A0300",
  };

  const optionsName = [
    t("Paid"),
    t("pending"),
    t("defaulted"),
    t("due"),
    t("voided"),
  ];

  const [selectedColor, setSelectedColor] = useState(colorMap[optionsName[0]]);
  const [language, setlanguage] = useState();
  const [localIcon, setIcon] = useState(0);

  const billItems = [
    { id: "generalInformation", label: "generalInformation" },
    { id: "invoiceHeader", label: "invoiceHeader" },
    { id: "invoiceFooter", label: "invoiceFooter" },
    { id: "concepts", label: "concepts" },
    { id: "advanceOptions", label: "advanceOptions" },
    { id: "paymentMethods", label: "paymentMethods" },
  ];

  const handleClick = () => {
    if (fileInputRef.current) {
      fileInputRef.current.click();
    }
  };

  const handleDropFiles = async (event, ETag) => {
    event.preventDefault();
    const files = event.dataTransfer
      ? Array.from(event.dataTransfer.files)
      : Array.from(event.target.files);
    console.log(files);

    const pdfFiles = files.filter((file) => file.type === "application/pdf");

    if (pdfFiles.length > 0) {
      try {
        for (const file of pdfFiles) {
          await handleFileUpload(file, ETag);
        }
        fetchPdfAndSetId();
      } catch (error) {
        console.error("Error al subir archivo(s):", error);
      }
    } else {
      console.warn("No se ha soltado un archivo PDF");
    }
  };
  const handleDragOver = (event) => {
    event.preventDefault(); // Necesario para permitir el "drop"
  };

  const handleDrop = (event) => {
    event.preventDefault();
    // handleDropFiles(event, currentId); // Llama a la función de subida
  };

  const icons = [
    <LittleIconStateStripePaid2 />,
    <LittleIconStateStripePending />,
    <LittleIconStateStripeDefaulted2 />,
    <LittleIconStateStripeDue />,
    <LittleIconStateStripeVoided2 />,
  ];

  useEffect(() => {
    setSelectedColor(colorMap[stateStripe]);
    console.log("opción stripe:", stateStripe);
  }, [stateStripe]);

  console.log("seleccionando este color", selectedColor);

  const handlePercentageChange = async (value, field, isPercentage = false) => {
    console.log("actualizando");
    console.log(infoBill);
    setInfoBill((prev) => {
      const subtotal = prev.subtotal || 0;
      const parsedValue = parseFloat(value);

      // Si el subtotal es 0, evitamos divisiones y simplemente asignamos
      if (!value || isNaN(parsedValue)) {
        console.log(value);
        console.log(parsedValue);
        console.log(subtotal);
        console.log("Valor inválido o subtotal es 0. No se actualiza.");
        return prev;
      }

      const updatedDoc = { ...prev };
      let computedValue;
      let computedPercentage;

      if (isPercentage) {
        computedValue = Number(((parsedValue / 100) * subtotal).toFixed(2)); // cantidad a partir del %
        computedPercentage = Number(parsedValue.toFixed(2)); // el mismo %
      } else {
        computedValue = Number(parsedValue.toFixed(2)); // cantidad fija
        computedPercentage = Number(
          ((parsedValue / subtotal) * 100).toFixed(2)
        ); // % respecto al subtotal
      }
      console.log("b");
      updatedDoc[field] = computedValue;

      // Guardar también el porcentaje correspondiente
      if (field === "discount") {
        updatedDoc.discountPercentage = computedPercentage;
      } else if (field === "tax") {
        updatedDoc.taxPercentage = computedPercentage;
      }

      // Recalcular total
      const discount =
        field === "discount" ? computedValue : prev.discount || 0;
      const tax = field === "tax" ? computedValue : prev.tax || 0;
      const effectiveSubtotal = field === "subtotal" ? computedValue : subtotal;
      const total = field === "total" ? computedValue : prev.total || 0;
      console.log("c");
      if (field === "total") {
        updatedDoc.subtotal = Number((total + discount - tax).toFixed(2));
      } else if (["discount", "tax", "subtotal"].includes(field)) {
        updatedDoc.total = Number(
          (effectiveSubtotal - discount + tax).toFixed(2)
        );
      }
      console.log("updatedDoc", updatedDoc);
      //   saveToBackend(updatedDoc);
      console.log("d");
      return updatedDoc;
    });
  };
  const [searchTerm, setSearchTerm] = useState("");

  const searchInputRef = useRef(null);
  // Llama a la función y pasa la referencia
  useFocusShortcut(searchInputRef, "k");
  return (
    <div className={styles.BillNavigation}>
      <div>
        {" "}
        {pdfUrl ? (
          <div className={styles.seeBillContainer}>
            <embed
              src={`${pdfUrl}#toolbar=0`}
              type="application/pdf"
              height="300px"
              width="100%"
            />
            <div
              className={styles.seeBillContent}
              onClick={() => {
                setFile(null);
                setSeeBill(true);
              }}
            >
              {t("viewPreview")}
            </div>
          </div>
        ) : loadingPdf ? (
          <div className={styles.centedText}>{t("loading")}</div>
        ) : (
          //   errorLoadingPdf && (
          true && (
            <div
              className={styles.centedText}
              onClick={handleClick}
              onDragOver={handleDragOver}
              onDrop={handleDrop}
              style={{
                cursor: "pointer",
                padding: "20px",
                border: "2px dashed #ccc",
              }}
            >
              {t("invoiceDoesntContainFile")}
              <input
                type="file"
                ref={fileInputRef}
                style={{ display: "none" }}
                onChange={(event) => handleDropFiles(event, "id")}
              />
            </div>
          )
        )}
      </div>

      <div className={styles.btnTemplate}>
    

        <Button
          type="white"
          headerStyle={{
            width: "100%",
          }}
        >
          {t("selectTemplate")}
        </Button>
      </div>

      <ItemNavigation items={billItems} />
      <div className={styles.infoBill}>
        <div className={styles.state}>
          <p>{t("state")}:</p>
          <div className={styles.stateStripeContainer}>
            {/* <StripeText /> */}
            {icons[localIcon]}

            <CustomDropdown
              editable={true}
              editing={true}
              options={optionsName}
              icons={icons}
              stateStripe={true}
              selectedOption={infoBill.stateStripe}
              setSelectedOption={(option) => {
                setInfoBill((prev) => ({
                  ...prev,
                  stateStripe: option,
                }));
              }}
              selectedColor={selectedColor}
              setSelectedColor={setSelectedColor}
              setIcon={setIcon}
              iconSelected={localIcon}
            />
          </div>
        </div>

        <div className={styles.state}>
          <p>{t("language")}:</p>
          <div className={styles.stateStripeContainer}>
            {/* <StripeText /> */}

            <CustomDropdown
              editable={true}
              editing={true}
              options={["espanion", "english"]}
              //   icons={icons}
              //   stateStripe={true}
              selectedOption={infoBill.language}
              setSelectedOption={(option) => {
                setInfoBill((prev) => ({
                  ...prev,
                  language: option,
                }));
              }}
              customStyles={styles.background}
              //   selectedColor={selectedColor}
              //   setSelectedColor={setSelectedColor}
              //   setIcon={setIcon}
              //   iconSelected={localIcon}
            />
          </div>
        </div>

        <div className={styles.state}>
          <p>{t("currency")}:</p>
          <div className={styles.stateStripeContainer}>
            {/* <StripeText /> */}

            <CustomDropdown
              editable={true}
              editing={true}
              options={["usd", "eur"]}
              //   icons={icons}
              //   stateStripe={true}
              selectedOption={infoBill.currency}
              setSelectedOption={(option) => {
                setInfoBill((prev) => ({
                  ...prev,
                  currency: option,
                }));
              }}
              customStyles={styles.background}
              //   selectedColor={selectedColor}
              //   setSelectedColor={setSelectedColor}
              //   setIcon={setIcon}
              //   iconSelected={localIcon}
            />
          </div>
        </div>
        <EditableRow
          name={t("discount")}
          type="discount"
          value={infoBill?.discount}
          onValueChange={handlePercentageChange}
          isReadOnly={false}
          isPercentage={true}
          percentValue={infoBill?.discountPercentage}
          action={() => setShowDiscountModal(true)}
        />
        <EditableRow
          name={t("tax")}
          type="tax"
          value={infoBill?.tax}
          onValueChange={handlePercentageChange}
          isReadOnly={false}
          isPercentage={true}
          percentValue={infoBill?.taxPercentage}
          action={() => setShowTaxModal(true)}
        />
      </div>
      <div className={`${styles.infoBill} ${styles.payInfo}`}>
        <p>
          <span>{t("taxBase")} 21%</span>
          <span>0,00 €</span>
        </p>

        <p>
          <span>{t("Base imponible")} 21%</span>
          <span>0,00 €</span>
        </p>

        <p>
          <span>{t("retention")} (0%)</span>
          <span>-0,00 €</span>
        </p>

        <p>
          <span>{t("expensesCovered")}</span>
          <span>0,00 €</span>
        </p>
        <p className={styles.total}>
          <span>{t("Total")}</span>
          <span>0,00 €</span>
        </p>
        <p>
          <span>{t("amountAlreadyPaid")}</span>
          <span>0,00 €</span>
        </p>

        <div className={styles.totalToPay}>
          <p>{t("totalToPay")}</p>
          <span>0 €</span>
        </div>
      </div>

      <Button type="white" headerStyle={{
        borderRadius:"999px",
        width:"fit-content"
      }} action={addAssetsLine}>
        {t('newAssetsLine')}
      </Button>
      <div
      className={styles.parameters}
        onClick={() => {
          setIsParameterVisible((prev) => !prev);
        }}
      >
        <ArrowDown style={{
            transform:isParametersVisible && 'rotate(180deg)',
            transition:"all 300ms",
            
        }}/>
        {t("assets")} <span>{assets?.length > 1 && `(${assets?.length})`}</span>
      </div>

      <SearchIconWithIcon
        ref={searchInputRef}
        searchTerm={searchTerm}
        setSearchTerm={setSearchTerm}
        classNameIconRight={styles.searchContainerL}
        onClickIconRight={() => setIsFilterOpen(true)}
        placeholder={t("searchAutomations")}
        stylesComponent={{ padding: "0" }}
      >
        <>
          <div
            style={{ marginLeft: "5px" }}
            className={styles.searchIconsWrappers}
          >
            <img src={KIcon} alt="kIcon" />
          </div>
        </>
      </SearchIconWithIcon>
      <div
        className={styles.parametersContainer}
        style={{
          height: isParametersVisible ? "auto" : "0px",
          overflow: "hidden",
        }}
      >
        <ul>
          {assets?.map((assets) => (
            <li>{assets.name || t('parameterName')}</li>
          ))}
        </ul>
      </div>
      
 

      {showDiscountModal && (
        <AddDiscount
          showDiscountModal={showDiscountModal}
          setShowDiscountModal={setShowDiscountModal}
          isAnimating={isAnimating}
          setIsAnimating={setIsAnimating}
          setDiscountQuantity={setInfoBill}
          handlePercentageChange={handlePercentageChange}
        />
      )}
      {showTaxModal && (
        <AddTax
          setShowTaxModal={setShowTaxModal}
          showTaxModal={showTaxModal}
          isAnimating={isAnimating}
          setIsAnimating={setIsAnimating}
          setTaxQuantity={setInfoBill}
          handlePercentageChange={handlePercentageChange}
        />
      )}
    </div>
  );
};

export default BillNavigation;
