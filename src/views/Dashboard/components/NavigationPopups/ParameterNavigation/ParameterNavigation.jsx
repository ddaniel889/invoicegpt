import { useTranslation } from 'react-i18next';
import React, { useRef, useState } from 'react'
import styles from "../ItemNavigation/ItemNavigation.module.css";
import { ReactComponent as TextBoxIcon } from "../../../assets/TextBoxParameterIcon.svg";
import { ReactComponent as NumberIcon } from "../../../assets/NumberParameterIcon.svg";
import { ReactComponent as AmountIcon } from "../../../assets/AmountParameterIcon.svg";
import { ReactComponent as UnitOfMeasurementIcon } from "../../../assets/UnitOfMeasurementParameterIcon.svg";
import { ReactComponent as PercentageIcon } from "../../../assets/PercentageParameterIcon.svg";
import { ReactComponent as EmailIcon } from "../../../assets/EmailParameterIcon.svg";
import { ReactComponent as UrlIcon } from "../../../assets/UrlParameterIcon.svg";
import { ReactComponent as PhoneIcon } from "../../../assets/phoneParameterIcon.svg";
import { ReactComponent as DateIcon } from "../../../assets/DateParameterIcon.svg";
import { ReactComponent as HourIcon } from "../../../assets/HourParameterIcon.svg";
import { ReactComponent as DateHourIcon } from "../../../assets/DateHourParameterIcon.svg";
import { ReactComponent as ChronometerIcon } from "../../../assets/ChronometerParameterIcon.svg";
import { ReactComponent as RichTextEditorIcon } from "../../../assets/richTextEditorParameterIcon.svg";
import { ReactComponent as HtmlIcon } from "../../../assets/htmlParameterIcon.svg";
import { ReactComponent as TagsIcon } from "../../../assets/tagsParameterIcon.svg";
import { ReactComponent as ArrayIcon } from "../../../assets/ArrayParameterIcon.svg";
import { ReactComponent as ObjectIcon } from "../../../assets/ObjectParameterIcon.svg";
import { ReactComponent as FormulaIcon } from "../../../assets/FormulaIcon.svg";
import { ReactComponent as MultipleFilesIcon } from "../../../assets/MultipleFilesParameterIcon.svg";
import { ReactComponent as VoiceRecorderIcon } from "../../../assets/VoiceRecorderParameterIcon.svg";
import { ReactComponent as ChecklistIcon } from "../../../assets/ChecklistParameterIcon.svg";
import { ReactComponent as JsonIcon } from "../../../assets/JsonParameterIcon.svg";
import { ReactComponent as JavascriptXmlIcon } from "../../../assets/JavascriptXmlParameterIcon.svg";
import { ReactComponent as CurrencyIcon } from "../../../assets/CurrencyParameterIcon.svg";
import { ReactComponent as UuidIcon } from "../../../assets/UuidParameterIcon.svg";
import { ReactComponent as QrCodeIcon } from "../../../assets/QrCodeParameterIcon.svg";
import { ReactComponent as BarCodeIcon } from "../../../assets/BarCodeParameterIcon.svg";
import { ReactComponent as DigitalSignatureIcon } from "../../../assets/DigitalSignatureParameterIcon.svg";
import { ReactComponent as CoordinatesIcon } from "../../../assets/CoordinatesParameterIcon.svg";
import { ReactComponent as LocationIcon } from "../../../assets/LocationParameterIcon.svg";
import { ReactComponent as StatusIcon } from "../../../assets/StateParameterIcon.svg";
import { ReactComponent as ContactIcon } from "../../../assets/ContactParameterIcon.svg";
import { ReactComponent as AssetIcon } from "../../../assets/assetsParameterIcon.svg";
import { ReactComponent as LanguageIcon } from "../../../assets/LanguageParameterIcon.svg";
import { ReactComponent as LocalLocationIcon } from "../../../assets/LocalLocationParameterIcon.svg";
import { ReactComponent as DatasetIcon } from "../../../assets/DatasetParameterIcon.svg";
import { ReactComponent as ImageIcon } from "../../../assets/ImageParameterParameterIcon.svg";
import { ReactComponent as VideoIcon } from "../../../assets/VideoParameterParameterIcon.svg";
import { ReactComponent as AudioIcon } from "../../../assets/AudioParameterParameterIcon.svg";
import { ReactComponent as ColorIcon } from "../../../assets/ColorParameterParameterIcon.svg";
import { ReactComponent as PasswordIcon } from "../../../assets/PasswordParameterParameterIcon.svg";
import { ReactComponent as AssessmentIcon } from "../../../assets/AssessmentParameterParameterIcon.svg";
import KIcon from "../../../assets/KIcon.svg";

// import { ReactComponent as DateHourIcon } from "../../../assets/DateHourParameterIcon.svg";
// import { ReactComponent as CategoryIcon } from "../../../assets/CategoryIcon.svg";
// import { ReactComponent as ContactIdentification } from "../../../assets/contactIdentificationIcon.svg";
// import { ReactComponent as DateRangesIcon } from "../../../assets/DateRangesIcon.svg";
// import { ReactComponent as DiscountIcon } from "../../../assets/DiscountIcon.svg";
// import { ReactComponent as FilesMediaIcon } from "../../../assets/FilesMediaIcon.svg";
// import { ReactComponent as LanguageIcon } from "../../../assets/LanguageIcon.svg";
// import { ReactComponent as listIcon } from "../../../assets/ListIconNew.svg";
// import { ReactComponent as StatusIcon } from "../../../assets/StatusIcon.svg";
// import { ReactComponent as TagIcon } from "../../../assets/TagIconNew.svg";
import ItemNavigation from '../ItemNavigation/ItemNavigation';
import SearchIconWithIcon from '../../SearchIconWithIcon/SearchIconWithIcon';

const ParameterNavigation = ({setParameterType, initialParameterType, FunctionsValidation=true}) => {
  const [t] = useTranslation("Contacts");
  const [searchTerm, setSearchTerm] = useState("");
  const searchInputRef = useRef(null);

  // Función para filtrar items basado en el término de búsqueda
  const filterItems = (items, searchTerm) => {
    if (!searchTerm.trim()) return items;
    
    const lowerSearchTerm = searchTerm.toLowerCase();
    return items.filter(item => 
      item.label.toLowerCase().includes(lowerSearchTerm) ||
      (item.desc && item.desc.toLowerCase().includes(lowerSearchTerm))
    );
  };

  const agentItems = [
        { id: "textBox", label: t('text'),desc:t('textBoxDesc') },
        { id: "number", label: t('number'), desc:t('numberDesc')},
        { id: "amount", label: t('amount'), desc:t('amountDesc')},
        { id: "unitOfMeasurement", label: t('unitOfMeasurement'), desc:t('unitOfMeasurementDesc')},
        { id: "percentage", label: t('percentage'), desc:t('percentageDesc')},
        { id: "email", label: t('emailInboxes'), desc:t('emailInboxesDesc')},
        { id: "url", label: t('Url'), desc:t('UrlDesc')},
        { id: "phone", label: t('phone'), desc:t('phoneDesc')},
        { id: "date", label: t('date'), desc:t('dateDesc')},
        { id: "hour", label: t('hour'), desc:t('hourDesc')},
        {id:'dateAndHour',label:t('dateAndHour'),desc:t('dateAndHourDesc')},
        { id: "chronometer", label: t('chronometer'), desc:t('chronometerDesc')},
        { id: "richTextEditor", label: t('richTextEditor'), desc:t('richTextEditorDesc')},
        { id: "html", label: t('html'), desc:t('htmlDesc')},
        { id: "tag", label: t('tag'), desc:t('tagDesc')},
        { id: "array", label: t('array'), desc:t('arrayDesc')},
        { id: "object", label: t('object'), desc:t('objectDesc')},
        { id: "formula", label: t('formula'), desc:t('formulaDesc')},
        { id: "filesMedia", label: t('multipleFiles'), desc:t('multipleFilesDesc')},
        { id: "voiceRecorder", label: t('voiceRecorder'), desc:t('voiceRecorderDesc')},
        { id: "checklist", label: t('checklist'), desc:t('checklistDesc')},
        { id: "json", label: t('json'), desc:t('jsonDesc')},
        { id: "xml", label: t('xml'), desc:t('xmlDesc')},
        { id: "currency", label: t('currency'), desc:t('currencyDesc')},
        { id: "uuid", label: t('uuid'), desc:t('uuidDesc')},
        { id: "qr", label: t('qr'), desc:t('qrDesc')},
        { id: "barCode", label: t('barCode'), desc:t('barCodeDesc')},
        { id: "digitalSignature", label: t('digitalSignature'), desc:t('digitalSignatureDesc')},
        { id: "coordinates", label: t('coordinates'), desc:t('coordinatesDesc')},
        { id: "location", label: t('location'), desc:t('locationDesc')},
        { id: "status", label: t('status'), desc:t('statusDesc')},
        { id: "contact", label: t('contact'), desc:t('contactDesc')},
        { id: "asset", label: t('asset'), desc:t('assetDesc')},
        { id: "language", label: t('language'), desc:t('languageDesc')},
        // { id: "localLocation", label: t('localLocation'), desc:t('localLocationDesc')},
        { id: "dataset", label: t('dataset'), desc:t('datasetDesc')},
        { id: "image", label: t('image'), desc:t('imageDesc')},
        { id: "video", label: t('video'), desc:t('videoDesc')},
        { id: "audio", label: t('audio'), desc:t('audioDesc')},
        { id: "colorList", label: t('colorList'), desc:t('colorListDesc')},
        { id: "password", label: t('password'), desc:t('passwordDesc')},
        { id: "assessment", label: t('assessment'), desc:t('assessmentDesc')},

      ];
  return (
    <>
    <span>
    <SearchIconWithIcon
                searchTerm={searchTerm}
                setSearchTerm={setSearchTerm}
                ref={searchInputRef}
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
    </span>
 <ItemNavigation items={filterItems(agentItems, searchTerm)} setTypeState={setParameterType} father="parameter" initialParameterType={initialParameterType} FunctionsValidation={FunctionsValidation}/>
    </>
  )
}

export default ParameterNavigation