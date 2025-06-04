import React, { useEffect, useRef, useState } from "react";
import styles from "./CustomAgent.module.css";
import CustomAutomationsWrapper from "../../../../CustomAutomationsWrapper/CustomAutomationsWrapper";
import { ReactComponent as GreenCheck } from "../../../../../assets/GreenCheck.svg";
import { ReactComponent as CampanaBordes } from "../../../../../assets/CampanaBordes.svg";
import { ReactComponent as IconAgent } from "../../../../../assets/agent.svg";
import OptionsSwitchComponent from "../../../../OptionsSwichComponent/OptionsSwitchComponent";
import { useTranslation } from "react-i18next";
import { useDispatch, useSelector } from "react-redux";

import { getAgents } from "../../../../../../../actions/agents";
const CustomAgent = ({
  configuration,
  handleConfigurationChange,
  icon,
  action,
  emailConnections = [],
  selectedEmailConnection,
  setSelectedEmailConnection,
  placeholder,
  headerStyle = {},
  setShowCategory,
  setShowGmailModalAddConnection,
}) => {
  const [t] = useTranslation("AutomatesComponent");
  const dispatch = useDispatch();


  const [showContent, setShowContent] = useState({
    info1: false,
    info2: false,
    info3: false,
    info4: false,
    info5: false,
    info6: false,
    info7: false,
    info8: false,
    info9: false,
  });



  const handleSetShowContent = (content) => {
    setShowContent({
      ...showContent,
      [content]: !showContent[content],
    });
  };


  const { agents } = useSelector((state) => state.agents);
  
  useEffect(() => {
    dispatch(getAgents());
  }, []);

  useEffect(() => {
    console.log('agents', agents);
  }, [agents]);

  return (
    <CustomAutomationsWrapper
      Icon={<IconAgent />}
      showContent={showContent.info1}
    >
      <div
        className={styles.infoContainerWrapper}
      // onClick={() => handleSetShowContent("info1")}
      >
        <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
          {showContent.info1 && <GreenCheck />}
          <div className={styles.infoContainer}>
            <div>
              Personaliza el orquestador
            </div>
            <span>
              Realiza una acción específica en tus agentes.
            </span>
          </div>
        </div>
        <OptionsSwitchComponent
          border={"none"}
          marginLeft={"auto"}
          isChecked={showContent.info1}
          setIsChecked={(value) => {
            // setOptionSwitch(value);
            handleSetShowContent("info1");
            // setOptionSwitch(value);
          }}
        />
      </div>

      {/* Outlook Configuration */}
      {showContent.info1 && (
        <div>
          <div className={styles.searchContainer}>
            icono buscar
            <input type="text" placeholder="Buscar agente" />
            <div className={styles.searchContainerShortcuts}>
              K
            </div>
          </div>
          <ul className={styles.searchContainerList}>
            {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map((item, index) => (

              <li>
                <div>
                  icon agente
                </div>
                <p>Nombre del agente</p>
                <span>fecha del agente</span>
              </li>
            ))}
          </ul>
          <ul className={styles.containerListAgents}>
            {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map((item, index) => (
              <li key={index}>
                <div>
                  icon agente
                </div>
                <p>Nombre del agente</p>
                <p>fecha del agente</p>
                <div>
                  icon delete
                </div>
              </li>
            ))}
          </ul>
        </div>
      )}


    </CustomAutomationsWrapper>
  );
};

export default CustomAgent;
