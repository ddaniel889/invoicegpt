import React from 'react'
import { useTranslation } from 'react-i18next';
import { ReactComponent as ContactIdentification } from "../../../assets/contactIdentificationIcon.svg";
import ItemNavigation from '../ItemNavigation/ItemNavigation';
const ParameterNavigation = ({setParameterType}) => {
    const [t] = useTranslation("ChatView");
    
    const agentItems = [
        { id: "textBox", label: t('textBox'),Icon:ContactIdentification },
        { id: "number", label: t('number'),Icon:ContactIdentification },
        { id: "unitOfMeasurement", label: t('unitOfMeasurement'),Icon:ContactIdentification },
        { id: "amount", label: t('amount'),Icon:ContactIdentification },
        { id: "discount", label: t('discount'),Icon:ContactIdentification },
        { id: "percentage", label: t('percentage'),Icon:ContactIdentification },
        { id: "date", label: t('date'),Icon:ContactIdentification },
        { id: "dateRanges", label: t('dateRanges'),Icon:ContactIdentification },
        { id: "location", label: t('location'),Icon:ContactIdentification },
        { id: "filesMedia", label: t('filesMedia'),Icon:ContactIdentification },
        { id: "List", label: t('List'),Icon:ContactIdentification },
        { id: "category", label: t('category'),Icon:ContactIdentification },
        { id: "colorList", label: t('colorList'),Icon:ContactIdentification },
        { id: "tag", label: t('tag'),Icon:ContactIdentification },
        { id: "email", label: t('email'),Icon:ContactIdentification },
        { id: "phone", label: t('phone'),Icon:ContactIdentification },
        { id: "status", label: t('status'),Icon:ContactIdentification },
        { id: "contact", label: t('contact'),Icon:ContactIdentification },
        { id: "asset", label: t('asset'),Icon:ContactIdentification },
        { id: "url", label: t('url'),Icon:ContactIdentification },
        { id: "chronometer", label: t('chronometer'),Icon:ContactIdentification },
        { id: "voiceRecorder", label: t('voiceRecorder'),Icon:ContactIdentification },
        { id: "language", label: t('language'),Icon:ContactIdentification },
        { id: "formula", label: t('formula'),Icon:ContactIdentification },
        { id: "assessment", label: t('assessment'),Icon:ContactIdentification },
      ];
  return (
    <div>
 <ItemNavigation items={agentItems} setTypeState={setParameterType}/>

    </div>
  )
}

export default ParameterNavigation