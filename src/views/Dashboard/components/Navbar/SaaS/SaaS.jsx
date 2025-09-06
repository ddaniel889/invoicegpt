import React from 'react'
import styles from './SaaS.module.css'


import { ReactComponent as Automation } from "../../../assets/AutomationProductSectionIcon.svg";
import { ReactComponent as YourLibrary } from "../../../assets/YourLibraryProductSectionIcon.svg";
import { ReactComponent as DynamicTables } from "../../../assets/DynamicTableProductSectionIcon.svg";
import { ReactComponent as PrivateEnviroment } from "../../../assets/PrivateEnviromentProductSectionIcon.svg";
import { ReactComponent as GenerativeAnalysis } from "../../../assets/GenerativeAnalysisProductSectionIcon.svg";

import { ReactComponent as Documents } from "../../../assets/DocumentsProductSectionIcon.svg";
import { ReactComponent as ShieldIcon } from "../../../assets/ShieldIcon.svg";
// import { ReactComponent as Activity } from "../../../assets/ActiviryProductSectionIcon.svg";
import { ReactComponent as Calendar } from "../../../assets/CalendarProductSectionIcon.svg";
import { ReactComponent as Activity } from "../../../assets/icon-activity.svg";
import { ReactComponent as Task } from "../../../assets/TasksProductSectionIcon.svg";
import { ReactComponent as Notifications } from "../../../assets/NotificationsProductSectionIcon.svg";
import { ReactComponent as DataSecurity } from "../../../assets/DataSecurityProductSectionIcon.svg";
import { ReactComponent as HelpcenterCircleIcon } from "../../../assets/HelpcenterCircleIcon.svg";
import { ReactComponent as Configuration } from "../../../assets/configurationPersonalIcon.svg";
import { ReactComponent as FileIcon } from "../../../assets/fileIconProduct.svg";
import { ReactComponent as ActivityPlus } from "../../../assets/activityPlus.svg";
import { ReactComponent as ProfileIcon } from "../../../assets/ProfileIconProduct.svg";
import { ReactComponent as SupportIcon } from "../../../assets/SupportAndComunityIcon.svg";
import { ReactComponent as Digital } from "../../../assets/DigitalBibliotec.svg";
import { ReactComponent as InteligentVariable } from "../../../assets/InteligentVariable.svg";
import { ReactComponent as Sincronization } from "../../../assets/SincronizationComplete.svg";
import { ReactComponent as ModePanelIntegration } from "../../../assets/ModePanelIntegration.svg";
import { ReactComponent as GlobalPlus } from "../../../assets/GlobalPlus.svg";
import { ReactComponent as ImagePlusIcon } from "../../../assets/ImagePlusIcon.svg";
import { ReactComponent as Micro } from "../../../assets/microWhite.svg";
import { ReactComponent as Tecnic } from "../../../assets/TecSupportIcon.svg";
import { ReactComponent as GlobalIcon } from "../../../assets/GlobalIcon.svg";
import { ReactComponent as Cube } from "../../../assets/CubeIcon.svg";
import { ReactComponent as IconGraphics1 } from "../../../assets/iconGraphics1.svg";
import { ReactComponent as IconGraphics2 } from "../../../assets/iconGraphics2.svg";
import { ReactComponent as IconGraphics3 } from "../../../assets/iconGraphics3.svg";
import { ReactComponent as IconGraphics4 } from "../../../assets/iconGraphics4.svg";
import { ReactComponent as IconGraphics5 } from "../../../assets/iconGraphics5.svg";
import { ReactComponent as IconGraphics6 } from "../../../assets/iconGraphics6.svg";
import { useTranslation } from 'react-i18next';
import HeaderCard from '../../HeaderCard/HeaderCard';
import { useNavigate } from 'react-router-dom';
const SaaS = ({showSaas,setShowSaas,isMobile, setShowSolutions}) => {
    const [t] = useTranslation("Products");
    const navigate = useNavigate(); 

    const solutionsPlatform2 = [
      {
        name: t("AutomatizeAndProcess"),
        desc: t("AutomatizeAndProcessDesc"),
        icon: <ActivityPlus/>,
        subOptions: [
            {
          name: t("automateTitle"),
          desc: t("connectYourSystems"),
          icon: <Automation />,
        },
        {
          name: t("generativeAnalysis2"),
          desc: t("generativeAnalysisDesc2"),
          icon: <GenerativeAnalysis />,
        },
       
        {
          name: t("calendayManagement"),
          desc: t("calendayManagementDesc"),
          icon: <Calendar />,
        },
        {
          name: t("activityRegistrarion"),
          desc: t("activityRegistrarionDesc"),
          icon: <Activity fill='white'/>,
        },
        {
          name: t("TaskManagemnet"),
          desc: t("TaskManagemnetDesc"),
          icon: <Task />,
        },
        {
          name: t("inteligentNoti"),
          desc: t("inteligentNotiDesc"),
          icon: <Notifications />,
        },
        ]
      },
      {
        name: t("dataManagemente"),
        desc: t("dataManagementeDesc"),
        icon: <FileIcon />,
        subOptions: [
          {
            name: t("dynamicTables"),
            desc: t("dynamicTablesDesc"),
            icon: <DynamicTables />,
          },
          {
            name: t("yourData"),
            desc: t("yourDataDesc"),
            icon: <Digital />,
          },
          {
            name: t("privateEnvironment"),
            desc: t("privateEnvironmentDesc"),
            icon: <InteligentVariable />,
          },
          {
            name: t("variables"),
            desc: t("variablesDesc"),
            icon: <Sincronization />,
          },
          {
            name: t("synchronization"),
            desc: t("synchronizationDesc"),
            icon: <ModePanelIntegration fill='none'/>,
          },
          {
            name: t("privateEntorn"),
            desc: t("privateEntornDesc"),
            icon: <PrivateEnviroment />,
          }
        ],
      },
      {
        name: t("multiAgentSystem"),
        desc: t("multiAgentSystemDesc"),
        icon: <ProfileIcon />,
        subOptions: [
          {
            name: t("documents"),
            desc: t("documentsDesc"),
            icon: <Documents />,
          },
          {
            name: t("scraping"),
            desc: t("scrapingDesc"),
            icon: <YourLibrary />,
          },
          {
            name: t("apps"),
            desc: t("appsDesc"),
            icon: <Documents />,
          },
          
          {
            name: t("connection"),
            desc: t("connectionDesc"),
            icon: <GlobalPlus />,
          },
          {
            name: t("privateLevel"),
            desc: t("privateLevelDesc"),
            icon: <ShieldIcon style={{fill:"none"}}/>,
          },
          {
            name: t("GraphicsTomedide"),
            desc: t("GraphicsTomedideDesc"),
            icon: <ImagePlusIcon />,
            icon2: [ <IconGraphics1 />, <IconGraphics2/>, <IconGraphics3/> , <IconGraphics4/>, <IconGraphics5/> , <IconGraphics6 />],
          },
          
          {
            name: t("voiceInteration"),
            desc: t("voiceInterationDesc"),
            icon: <Micro/>,
          },
          
        ],
      },
      {
        name: t("activity"),
        desc: t("activityDesc"),
        icon: <SupportIcon />,
        subOptions: [
          {
            name: t("internalRegistrarion"),
            desc: t("internalRegistrarionDesc"),
            icon: <DataSecurity />,
          },
          {
            name: t("calendar"),
            desc: t("calendarDesc"),
            icon: <Configuration />,
          },
          {
            name: t("task"),
            desc: t("taskDesc"),
            icon: <Tecnic />,
          },
          
          {
            name: t("notifications"),
            desc: t("notificationsDesc"),
            icon: <HelpcenterCircleIcon />,
          },
          {
            name: t("userComunity"),
            desc: t("userComunityDesc"),
            icon: <GlobalIcon />,
          },
          {
            name: t("workSpace"),
            desc: t("workSpaceDesc"),
            icon: <Cube fill='none' style={{fill:"none"}}/>,
          },
          
        ],
      }
    ];
  return (
    <div className={styles.solutionsContainer} style={{
        display:showSaas && 'flex'
      }}>
      
  
      <div className={styles.container}>
      <div className={styles.content}>
        {isMobile && (
  
          <HeaderCard
          setState={setShowSaas}
          title={t('SaaS')}
          headerStyle={{
            width: "100%",
            padding: "0",
               position:"initial"
          }}
          ></HeaderCard>
        )}
    
        </div>
        <div className={styles.content}>
          <div 
          className={`${styles.dailyOperationContainer}`}
          >
            {solutionsPlatform2.map((solution, index) => (
              <div>
                <div className={styles.headerSolution}>
                  {solution.icon}
                  <div style={{display:'flex',flexDirection:"column"}}>
                    <p style={{margin:"2px"}}>{solution.name}</p>
                    <span>{solution.desc}</span>
                  </div>
                </div>
                <div key={index} className={styles.solutionCard}
                 onClick={() => {
                    setShowSolutions(false)
                    navigate('/help')
                  }} >
                  <div className={styles.subOptionsContainer}>
                    {solution?.subOptions?.map((subOption, index) => (
                      <div key={index} className={styles.subOption}>
                        <div className={styles.subOptionHeader}>
                          <div className={styles.icon}>{subOption.icon}</div>
                          <h3>
                            {subOption.name}
                            {subOption.name === 'task' && <span className={styles.soon}>({t("soon")})</span>}
                          </h3>
                        </div>
                        <p>{subOption.desc}</p>
                        {subOption.icon2 && (
                          <div className={styles.icon2Container}>
                            {subOption.icon2.map((icon, idx) => (
                              <div key={idx} className={styles.icon2}>
                                {icon}
                              </div>
                            ))}
                          </div>
                        )}
                      </div>
                    ))}
                  </div>
              </div>
               
              </div>
            ))}
          </div>
        </div>
        <div style={{backgroundColor:"#F3F4F6", marginTop:"10px"}}>
          <span style={{padding:"5px", fontSize:"11px", display:"flex", justifyContent:"center"}}>{t("digitalizeAndStructureAllYourINformation")}</span>
        </div>
      </div>
      </div>
  )
}

export default SaaS