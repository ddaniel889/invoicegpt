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
import { fetchMetadataPDF, fetchPDF, handleFileUpload } from "../../../../../utils/pdfUtils";
import { getUserFiles } from "../../../../../actions/scaleway";
import { useDispatch, useSelector } from "react-redux";
import { languageFlags } from "../../../../../utils/flags";
const BillNavigation = ({assets,setInfoBill,infoBill,addAssetsLine,setShowNewBill,setShowDiscountModalNavigation,setShowTaxModalNavigation}) => {
  const dispatch = useDispatch()
  const { user } = useSelector((state) => state.user);


  const { t } = useTranslation("navbarAdmin");
  const [pdfUrl, setPdfUrl] = useState(null);
  const [pdfName, setPdfName] = useState(null);
  const [pdfType, setPdfType] = useState(null);
  const [loadingPdf, setLoadingPdf] = useState(false);
  const [errorLoadingPdf, setErrorLoadingPdf] = useState(false);
  const fileInputRef = useRef(null);
  const [stateStripe, setStateStripe] = useState(t("Paid"));
  const [isAnimating, setIsAnimating] = useState(false);
  const [isParametersVisible, setIsParameterVisible] = useState(true);
  const [pendingFile, setPendingFile] = useState(null);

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

const [currentId,setCurrentId] = useState(null)

useEffect(() => {
  
  setCurrentId(infoBill._id)
console.log('actualizando el id: ',infoBill._id)
}, [infoBill._id])

  const fetchPdfAndSetId = async (file) => {
    console.log('fetching')
    setLoadingPdf(false);
    setErrorLoadingPdf(false);
    setInfoBill((prev) => ({
      ...prev,
      pdfUrl:null
    }))
    setPdfName(null);
    setPdfType(null);
    console.log('test',currentId)
    if (currentId) {
      const cleanId = currentId; // Elimina comillas al inicio y al final
      console.log("cleanid", cleanId);
      const url = await fetchPDF(cleanId); // Cargar el PDF con el id limpio
      const metadataFiles = await fetchMetadataPDF(cleanId); // Cargar el PDF con el id limpio
      const originalFilename = metadataFiles?.filename;
      const parts = originalFilename?.split("-");
      const realFilename = parts?.slice(1).join("-");
      console.log("metadataFiles", metadataFiles);
      if (!url) {
        setErrorLoadingPdf(true);
      }
      setLoadingPdf(true);
      setTimeout(() => {
        console.log('url',url)
     
  setInfoBill((prev) => ({
    ...prev,
    pdfFile: file, // ✅ Guardamos el archivo real
    pdfUrl:url, // solo para previsualizar
  }));
        setPdfUrl(url);
        setPdfName(realFilename);
        setPdfType(metadataFiles?.type);
        setLoadingPdf(false);
      }, 200);
    }
  };

  const handleDropFiles = async (event) => {
    event.preventDefault();
    const files = event.dataTransfer
      ? Array.from(event.dataTransfer.files)
      : Array.from(event.target.files);
  
    const pdfFiles = files.filter((file) => file.type === "application/pdf");
  
    if (pdfFiles.length > 0) {
      const file = pdfFiles[0];
  
      // Previsualización inmediata (sin subir todavía)
      const previewUrl = URL.createObjectURL(file);
  console.log('actualizando pendingfile',file)
      setPendingFile(file); // Guardamos archivo para subir después
  
      setInfoBill((prev) => ({
        ...prev,
        pdfUrl: previewUrl, // Se puede ver el embed
        pdfFile: file,
      }));
  
      setPdfUrl(previewUrl);
      setPdfName(file.name);
      setPdfType(file.type);
    }
  };
  
  useEffect(() => {
    const maybeUpload = async () => {
      console.log('testinggg',infoBill.ETag)
      if (infoBill.ETag && pendingFile) {
        console.log('subiendo pdf')
        try {
          await handleFileUpload(pendingFile, infoBill.ETag); // Ahora subimos
          console.log("Archivo subido correctamente.");
          setPendingFile(null); // Limpiamos

          const userLocalStorage = localStorage.getItem("user");
      const parsedUser = userLocalStorage ? JSON.parse(userLocalStorage) : null;
      await dispatch(getUserFiles({ userId: user.id ,token: parsedUser.accessToken })).unwrap();
      setShowNewBill(false)
        } catch (err) {
          console.error("Error al subir el archivo:", err);
        }
      }
    };
  
    maybeUpload();
  }, [infoBill.ETag, pendingFile]);
  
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

  const handlePercentageChange = async (value, field, isPercentage = false) => {
    console.log("actualizando", value, field);
  
    setInfoBill((prev) => {
      const subtotal = prev.subtotal;
      const parsedValue = parseFloat(value);
  
      if (!value || isNaN(parsedValue)) {
        console.log("Valor inválido");
        return prev;
      }
  
      const updatedDoc = { ...prev };
      let computedValue;
      let computedPercentage;
  
      if (isPercentage) {
        computedValue = Number(((parsedValue / 100) * (subtotal || 0)).toFixed(2));
        computedPercentage = Number(parsedValue.toFixed(2));
      } else {
        computedValue = Number(parsedValue.toFixed(2));
  
        if (!subtotal || subtotal === 0) {
          console.warn("No se puede calcular el porcentaje: subtotal es 0");
          computedPercentage = 0;
        } else {
          computedPercentage = Number(((parsedValue / subtotal) * 100).toFixed(2));
        }
      }
  
      updatedDoc[field] = computedValue;
  
      if (field === "discount") {
        updatedDoc.discountPercentage = computedPercentage;
      } else if (field === "tax") {
        updatedDoc.taxPercentage = computedPercentage;
      }
  
      const discount = field === "discount" ? computedValue : prev.discount || 0;
      const tax = field === "tax" ? computedValue : prev.tax || 0;
      const effectiveSubtotal = field === "subtotal" ? computedValue : subtotal || 0;
      const total = field === "total" ? computedValue : prev.total || 0;
  
      if (field === "total") {
        updatedDoc.subtotal = Number((total + discount - tax).toFixed(2));
      } else if (["discount", "tax", "subtotal"].includes(field)) {
        updatedDoc.total = Number((effectiveSubtotal - discount + tax).toFixed(2));
      }
  
      console.log("updatedDoc", updatedDoc);
      return updatedDoc;
    });
  };
  
  const [searchTerm, setSearchTerm] = useState("");

  const searchInputRef = useRef(null);
  // Llama a la función y pasa la referencia
  useFocusShortcut(searchInputRef, "k");


  const currenciesOptions = [
    { name: "United States Dollar", code: "USD", symbol: "US$" },
    { name: "Euro", code: "EUR", symbol: "€" },
    { name: "British Pound", code: "GBP", symbol: "£" },
    { name: "Australian Dollar", code: "AUD", symbol: "A$" },
    { name: "Canadian Dollar", code: "CAD", symbol: "CA$" },
    { name: "Israeli Shekel", code: "ILS", symbol: "₪" },
    { name: "Brazilian Real", code: "BRL", symbol: "R$" },
    { name: "Hong Kong Dollar", code: "HKD", symbol: "HK$" },
    { name: "Swedish Krona", code: "SEK", symbol: "SEK" },
    { name: "New Zealand Dollar", code: "NZD", symbol: "NZ$" },
    { name: "Singapore Dollar", code: "SGD", symbol: "SGD" },
    { name: "Swiss Franc", code: "CHF", symbol: "CHF" },
    { name: "South African Rand", code: "ZAR", symbol: "ZAR" },
    { name: "Chinese Renminbi Yuan", code: "CNY", symbol: "CN¥" },
    { name: "Indian Rupee", code: "INR", symbol: "₹" },
    { name: "Malaysian Ringgit", code: "MYR", symbol: "MYR" },
    { name: "Mexican Peso", code: "MXN", symbol: "MX$" },
    { name: "Pakistani Rupee", code: "PKR", symbol: "PKR" },
    { name: "Philippine Peso", code: "PHP", symbol: "₱" },
    { name: "New Taiwan Dollar", code: "TWD", symbol: "NT$" },
    { name: "Thai Baht", code: "THB", symbol: "THB" },
    { name: "Turkish New Lira", code: "TRY", symbol: "TRY" },
    { name: "United Arab Emirates Dirham", code: "AED", symbol: "AED" },
  ];

  return (
    <div className={styles.BillNavigation}>
      <div>
        {" "}
        {infoBill?.pdfUrl ? (
          <div className={styles.seeBillContainer}>
            <embed
              src={`${infoBill?.pdfUrl}#toolbar=0`}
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
                onChange={(event) => handleDropFiles(event, currentId)}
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
              options={languageFlags.map(flag => flag.text)}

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
              options={currenciesOptions.map(currency => currency.code)}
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
          action={() => setShowDiscountModalNavigation(true)}
        />
        <EditableRow
          name={t("tax")}
          type="tax"
          value={infoBill?.tax}
          onValueChange={handlePercentageChange}
          isReadOnly={false}
          isPercentage={true}
          percentValue={infoBill?.taxPercentage}
          action={() => setShowTaxModalNavigation(true)}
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
