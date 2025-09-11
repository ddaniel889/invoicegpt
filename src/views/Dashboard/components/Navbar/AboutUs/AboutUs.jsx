import { useTranslation } from 'react-i18next'
import React from 'react'
import styles from '../SaaS/SaaS.module.css'
import { ReactComponent as Adn } from "../../../assets/adnIcon.svg";
import { ReactComponent as Click} from "../../../assets/ClickIndicator.svg";
import { ReactComponent as Clock } from "../../../assets/clockTwoIcon.svg";
import { ReactComponent as Code } from "../../../assets/Code.svg";
import { ReactComponent as Command } from "../../../assets/Command.svg";
import { ReactComponent as Connection } from "../../../assets/ConnectionProductSectionIcon.svg";
import { ReactComponent as DynamicTables } from "../../../assets/DynamicTablesProductSectionIcon.svg";
import { ReactComponent as GitDiff } from "../../../assets/GitDiff.svg";
import { ReactComponent as GitFork} from "../../../assets/GitFork.svg";
import { ReactComponent as Lupe} from "../../../assets/lupeIcon.svg";
import { ReactComponent as Mission } from "../../../assets/vissionIcon.svg";
import { ReactComponent as Object } from "../../../assets/objectivesIcon.svg";
import { ReactComponent as PrivateEnviroment } from "../../../assets/PrivateEnviromentProductSectionIcon.svg";
import { ReactComponent as Sincronization } from "../../../assets/SincronizationComplete.svg";
import { ReactComponent as Subtract } from "../../../assets/Subtract.svg";
import { ReactComponent as Vission } from "../../../assets/missionIcon.svg";
import HeaderCard from '../../HeaderCard/HeaderCard'

const AboutUs = ({setShowAboutUs, showAboutUs, isMobile, setShowSolutions}) => {
    const [t] = useTranslation("AboutUs");
    const solutionsPlatform2 = [
        {
          name: t("mission"),
          desc: t("missionDesc"),
          icon: <Mission />,
          subOptions: [
         
            {
              name: t("unleashThePotential"),
              desc: t("unleashThePotentialDesc"),
              icon: <GitDiff />,
            },
            {
              name: t("timeSaving"),
              desc: t("timeSavingDesc"),
              icon: <Clock style={{fill:"none"}}/>,
            },
            {
              name: t("frictionLessIntegration"),
              desc: t("frictionLessIntegrationDesc"),
              icon: <Sincronization style={{fill:"none"}}/>,
            },
            {
              name: t("accessibleAutomation"),
              desc: t("accessibleAutomationDesc"),
              icon: <Command />,
            },
          ],
        },
        {
          name: t("vision"),
          desc: t("visionDesc"),
          icon: <Vission />,
          subOptions: [
            {
              name: t("multiSectorImpact"),
              desc: t("multiSectorImpactDesc"),
              icon: <Adn />,
            },
            {
              name: t("reinventYourData"),
              desc: t("reinventYourDataDesc"),
              icon: <Connection />,
            },
            {
              name: t("digitalCulture"),
              desc: t("digitalCultureDesc"),
              icon: <Subtract />,
            },
            
            {
              name: t("universalAccess"),
              desc: t("universalAccessDesc"),
              icon: <Code />,
            },
            
          ],
        },
        {
          name: t("values"),
          desc: t("valuesDesc"),
          icon: <Object />,
          subOptions: [
            {
              name: t("scalabilityConscious"),
              desc: t("scalabilityConsciousDesc"),
              icon: <Lupe style={{fill:"none"}}/>,
            },
            {
              name: t("innovateWithPurpose"),
              desc: t("innovateWithPurposeDesc"),
              icon: <Click />,
            },
            {
              name: t("humanTechnology"),
              desc: t("humanTechnologyDesc"),
              icon: <GitFork />,
            },
            
            {
              name: t("constantSecurity"),
              desc: t("constantSecurityDesc"),
              icon: <PrivateEnviroment />,
            },
            
          ],
        }
      ];

  return (
    <div className={styles.solutionsContainer} style={{
        display:showAboutUs && 'flex'
      }}>
    {isMobile && (

<HeaderCard
setState={setShowAboutUs}
title={t('aboutUs')}
headerStyle={{
  width: "100%",
  padding: "0",
  position:"initial"
}}
></HeaderCard>
)}        
        
        <div className={styles.content}>
       
        <div className={styles.headerSolution}>
           <p>{t("aboutUs")}</p>
          <span>{t("aboutUsDesc")}</span>
        </div>
       
          <div 
          className={`${styles.dailyOperationContainer}`}
          onClick={() => {
            setShowSolutions(false)
          }}
          >
            {solutionsPlatform2.map((solution, index) => (
              <div key={index} className={styles.solutionCard} >
                   <div className={styles.infoSolution}>
                  <span className={styles.containerIcon}>{solution.icon}</span>
                  <h3>{solution.name}</h3>
                </div>
                <div className={styles.subOptionsContainer}>
                {solution?.subOptions?.map((subOption, index) => (
                    <div key={index} className={styles.subOption} style={{background:"#F8F8F8"}}>
                      <div className={styles.subOptionHeader}>
                      <div className={styles.icon}>{subOption.icon}</div>
                      <h3>{subOption.name} {subOption.name == 'task' && <span className={styles.soon}>({t("soon")})</span>}</h3>
                      </div>
                      <p>{subOption.desc}</p>
                
                    </div>
                  ))}
                </div>
               
              </div>
            ))}
          </div>
        </div>

        </div>
  )
}

export default AboutUs