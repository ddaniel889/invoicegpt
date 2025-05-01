import React from "react";
import styles from "./Solutions.module.css";
import { ReactComponent as AutomateGreenIcon } from "../../../assets/AutomateGreenIcon.svg";
import { ReactComponent as ChatGreenIcon } from "../../../assets/ChatGreenIcon.svg";
import { ReactComponent as AssistantGreenIcon } from "../../../assets/AssistantGreenIcon.svg";
import { ReactComponent as ConectionsWithAppsGreenIcon } from "../../../assets/ConectionsWithAppsGreenIcon.svg";
import { ReactComponent as TransactionsGreenIcon } from "../../../assets/TransactionsGreenIcon.svg";
import { ReactComponent as DocumentManagementGreenIcon } from "../../../assets/DocumentManagementGreenIcon.svg";
import { ReactComponent as AssetsManagementGreenIcon } from "../../../assets/AssetsManagementGreenIcon.svg";
import { ReactComponent as ContactsManagement } from "../../../assets/ContactsManagement.svg";
import { ReactComponent as ConsultingGreenIcon } from "../../../assets/ConsultingGreenIcon.svg";
import { ReactComponent as CloudSecurityGreenIcon } from "../../../assets/CloudSecurityGreenIcon.svg";
import { ReactComponent as CustomerSuccessGreenIcon } from "../../../assets/CustomerSuccessGreenIcon.svg";
import { ReactComponent as TecnichalSupport } from "../../../assets/TecnichalSupport.svg";
import { ReactComponent as HelpCenter } from "../../../assets/HelpCenter.svg";
import { useTranslation } from "react-i18next";
const Solutions = () => {
  const [t] = useTranslation("Landing");
  const sections = [
    {
      title: t('coreProductTitle'),
      description:
      t('coreProductDesc'),
      cards: [
        {
          icon: <AutomateGreenIcon />,
          title: t('automateTitle'),
          description:
            t('automateDesc'),
        },
        {
          icon: <ChatGreenIcon />,
          title: t('generativeAnalysis'),
          description:
          t('generativeDesc'),
        },
        {
          icon: <AssistantGreenIcon />,
          title: t('gptAssistant'),
          description:
           t('gptAssistantDesc')
        },
        {
          icon: <ConectionsWithAppsGreenIcon />,
          title: t('connectionsWithApps'),
          description:
          t('connectionsWithAppsDesc')
        },
      ],
    },
    {
      title: t('operationalCollaboration'),
      description:
        t('operationalCollaborationDesc1'),
      secondDescription:
      t('operationalCollaborationDesc2'),
      cards: [
        {
          icon: <TransactionsGreenIcon />,
          title: t('transactionsTitle'),
          description:
            t('transactionsDesc'),
        },
        {
          icon: <DocumentManagementGreenIcon />,
          title: t('documentManagementTitle'),
          description:
            t('documentManagementDesc'),
        },
        {
          icon: <AssetsManagementGreenIcon />,
          title: t('assetsManagement'),
          description:
            t('assetsManagementDesc'),
        },
        {
          icon: <ContactsManagement />,
          title: t('contactManagement'),
          description:
            t('financialCRMTitle'),
        },
      ],
    },
    {
      title: t('platformAndSupport'),
      description:
        t("platformAndSupportDesc"),
      cards: [
        {
          icon: <ConsultingGreenIcon />,
          title: t('consultingAndSolutions'),
          description:
            t('consultingAndSolutionsDesc'),
        },
        {
          icon: <CloudSecurityGreenIcon />,
          title: t('cloudInfrastructure'),
          description:
            t('cloudInfrastructureDesc'),
        },
        {
          icon: <CustomerSuccessGreenIcon />,
          title: t('commercialSupport'),
          description:
            t('commercialSupportDesc'),
        },
        {
          icon: <TecnichalSupport />,
          title: t('technicalSupport'),
          description:
            t('technicalSupportDesc'),
        },
        {
          icon: <HelpCenter />,
          title: t('helpCenter'),
          description:
            t('helpCenterDesc'),
        },
      ],
    },
  ];

  return (
    <div className={styles.solutionsContainer}>
      {sections.map((section, index) => (
        <div key={index} className={styles.section}>
          <h2>{section.title}</h2>
          <p>{section.description}</p>
          {index === 2 ? (
           <div
           className={`${styles.grid} ${index === 2 ? styles.specialGrid : ""}`}
         >
           {section.cards.map((card, cardIndex) => (
             <div
               key={cardIndex}
               className={`${styles.card} ${index === 2 ? styles[`card${cardIndex}`] : ""}`}
             >
               <div className={styles.cardHeader}>
                 {card.icon}
                 <h3>{card.title}</h3>
               </div>
               <p>{card.description}</p>
             </div>
           ))}
         </div>
         
          ) : (
            <div className={styles.grid}>
              {section.cards.map((card, cardIndex) => (
                <div key={cardIndex} className={styles.card}>
                  <div className={styles.cardHeader}>
                    {card.icon}
                    <h3>{card.title}</h3>
                  </div>
                  <p>{card.description}</p>
                </div>
              ))}
            </div>
          )}
        </div>
      ))}
    </div>
  );
};

export default Solutions;
