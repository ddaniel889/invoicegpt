import React from 'react'
import { useTranslation } from 'react-i18next';
import { ReactComponent as ContactIdentification } from "../../../assets/contactIdentificationIcon.svg";
import { ReactComponent as TextBoxIcon } from "../../../assets/TextBoxIcon.svg";
import { ReactComponent as NumberIcon } from "../../../assets/NumberIcon.svg";
import { ReactComponent as UnitOfMeasurementIcon } from "../../../assets/UnitOfMeasurementIcon.svg";
import { ReactComponent as AmountIcon } from "../../../assets/AmountIcon.svg";
import { ReactComponent as DiscountIcon } from "../../../assets/DiscountIcon.svg";
import { ReactComponent as PercentageIcon } from "../../../assets/PercentageIcon.svg";
import { ReactComponent as DateIcon } from "../../../assets/DateIcon.svg";
import { ReactComponent as DateRangesIcon } from "../../../assets/DateRangesIcon.svg";
import { ReactComponent as LocationIcon } from "../../../assets/LocationIcon.svg";
import { ReactComponent as FilesMediaIcon } from "../../../assets/FilesMediaIcon.svg";
import { ReactComponent as listIcon } from "../../../assets/ListIconNew.svg";
import { ReactComponent as CategoryIcon } from "../../../assets/CategoryIcon.svg";
import { ReactComponent as TagIcon } from "../../../assets/TagIconNew.svg";
import { ReactComponent as StatusIcon } from "../../../assets/StatusIcon.svg";
import { ReactComponent as ChecklistIcon } from "../../../assets/ChecklistIcon.svg";
import { ReactComponent as EmailIcon } from "../../../assets/EmailIconNew.svg";
import { ReactComponent as PhoneIcon } from "../../../assets/phoneIcon.svg";
import { ReactComponent as ContactIcon } from "../../../assets/ContactIcon.svg";
import { ReactComponent as AssetIcon } from "../../../assets/AssetIcon.svg";
import { ReactComponent as UrlIcon } from "../../../assets/UrlIcon.svg";
import { ReactComponent as ChronometerIcon } from "../../../assets/ChronometerIcon.svg";
import { ReactComponent as VoiceRecorderIcon } from "../../../assets/VoiceRecorderIcon.svg";
import { ReactComponent as LanguageIcon } from "../../../assets/LanguageIcon.svg";
import { ReactComponent as FormulaIcon } from "../../../assets/FormulaIcon.svg";
import { ReactComponent as AssessmentIcon } from "../../../assets/AssessmentIcon.svg";
import ItemNavigation from '../ItemNavigation/ItemNavigation';
const ParameterNavigation = ({setParameterType, initialParameterType, FunctionsValidation=true}) => {
  const [t] = useTranslation("Contacts");

    
    const agentItems = [
        { id: "textBox", label: t('text'),Icon:TextBoxIcon, desc:t('textBoxDesc') },
        { id: "number", label: t('number'),Icon:NumberIcon , desc:t('numberDesc')},
        { id: "unitOfMeasurement", label: t('unitOfMeasurement'),Icon:UnitOfMeasurementIcon , desc:t('unitOfMeasurementDesc')},
        { id: "amount", label: t('amount'),Icon:AmountIcon , desc:t('amountDesc')},
        // { id: "discount", label: t('discount'),Icon:DiscountIcon , desc:""},
        { id: "percentage", label: t('percentage'),Icon:PercentageIcon , desc:t('percentageDesc')},
        { id: "email", label: t('emailInboxes'),Icon:EmailIcon , desc:t('emailInboxesDesc')},
        { id: "url", label: t('Url'),Icon:UrlIcon , desc:t('UrlDesc')},
        { id: "phone", label: t('phone'),Icon:PhoneIcon , desc:t('phoneDesc')},
        { id: "date", label: t('date'),Icon:DateIcon , desc:t('dateDesc')},
        { id: "hour", label: t('hour'),Icon:DateIcon , desc:t('hourDesc')},
        {id:'dateAndHour',label:t('dateAndHour'),Icon:DateIcon, desc:t('dateAndHourDesc')},
        { id: "chronometer", label: t('chronometer'),Icon:ChronometerIcon , desc:t('chronometerDesc')},
        { id: "richTextEditor", label: t('richTextEditor'),Icon:ChronometerIcon , desc:t('richTextEditorDesc')},
        { id: "tag", label: t('tag'),Icon:TagIcon , desc:t('tagDesc')},
        { id: "html", label: t('html'),Icon:TagIcon , desc:t('htmlDesc')},
        { id: "array", label: t('array'),Icon:TagIcon , desc:t('arrayDesc')},
        { id: "object", label: t('object'),Icon:TagIcon , desc:t('objectDesc')},
        { id: "filesMedia", label: t('filesMedia'),Icon:FilesMediaIcon , desc:t('filesMediaDesc')},
        // { id: "recorder", label: t('recorder'),Icon:FilesMediaIcon , desc:""},
        // { id: "dateRanges", label: t('dateRanges'),Icon:DateRangesIcon , desc:""},
        { id: "voiceRecorder", label: t('voiceRecorder'),Icon:VoiceRecorderIcon , desc:t('voiceRecorderDesc')},
        { id: "checklist", label: t('checklist'),Icon:ChecklistIcon , desc:t('checklistDesc')},
        { id: "json", label: t('json'),Icon:ChecklistIcon , desc:t('jsonDesc')},
        { id: "xml", label: t('xml'),Icon:ChecklistIcon , desc:t('xmlDesc')},
        { id: "currency", label: t('currency'),Icon:ChecklistIcon , desc:t('currencyDesc')},
        { id: "uuid", label: t('uuid'),Icon:ChecklistIcon , desc:t('uuidDesc')},
        { id: "qr", label: t('qr'),Icon:ChecklistIcon , desc:t('qrDesc')},
        { id: "barCode", label: t('barCode'),Icon:ChecklistIcon , desc:t('barCodeDesc')},
        { id: "digitalSignature", label: t('digitalSignature'),Icon:ChecklistIcon , desc:t('digitalSignatureDesc')},
        { id: "coordinates", label: t('coordinates'),Icon:ChecklistIcon , desc:t('coordinatesDesc')},
        { id: "location", label: t('location'),Icon:LocationIcon , desc:t('locationDesc')},
        // { id: "language", label: t('language'),Icon:LocationIcon , desc:""},
        // { id: "List", label: t('list'),Icon:listIcon , desc:""},
        // { id: "category", label: t('category'),Icon:CategoryIcon , desc:""},
        { id: "colorList", label: t('colorList'),Icon:ContactIdentification , desc:t('colorListDesc')},
        { id: "status", label: t('status'),Icon:StatusIcon , desc:t('statusDesc')},
        { id: "contact", label: t('contact'),Icon:ContactIcon , desc:t('contactDesc')},
        { id: "asset", label: t('asset'),Icon:AssetIcon , desc:t('assetDesc')},
        { id: "language", label: t('language'),Icon:LanguageIcon , desc:t('languageDesc')},
        { id: "audio", label: t('audio'),Icon:LanguageIcon , desc:t('audioDesc')},
        { id: "formula", label: t('formula'),Icon:FormulaIcon , desc:t('formulaDesc')},
        { id: "assessment", label: t('assessment'),Icon:AssessmentIcon , desc:t('assessmentDesc')},

      ];
  return (
 <ItemNavigation items={agentItems} setTypeState={setParameterType} father="parameter" initialParameterType={initialParameterType} FunctionsValidation={FunctionsValidation}/>

  )
}

export default ParameterNavigation