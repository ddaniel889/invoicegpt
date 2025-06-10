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
  const [searchValue, setSearchValue] = useState("");
  const [filteredAgents, setFilteredAgents] = useState([]);
  const [selectedAgents, setSelectedAgents] = useState([]);
  const [showSearchResults, setShowSearchResults] = useState(false);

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

  const {
    agents,
    loading: loadingAgent,
    error,
    selectedAgentSlice,
  } = useSelector((state) => state.agents);


  useEffect(() => {
    dispatch(getAgents());
  }, []);

  useEffect(() => {
    if (agents.success) {
      setFilteredAgents(agents.agents);
    }
  }, [agents]);

  useEffect(() => {
    if (searchValue) {
      const filtered = agents.agents?.filter(agent =>
        agent.name.toLowerCase().includes(searchValue.toLowerCase())
      );
      setFilteredAgents(filtered);
      setShowSearchResults(true);
    } else {
      setFilteredAgents(agents.agents);
      setShowSearchResults(false);
    }
  }, [searchValue, agents]);

  const handleAgentSelect = (agent) => {
    setSelectedAgents([...selectedAgents, agent]);
    setSearchValue(agent.name);
    setShowSearchResults(false);
  };

  return (
    <CustomAutomationsWrapper
      Icon={<IconAgent />}
      showContent={showContent.info1}
    >
      <div
        className={styles.infoContainerWrapper}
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
            handleSetShowContent("info1");
          }}
        />
      </div>

      {showContent.info1 && (
        <div>
          <div className={styles.searchContainer}>
            <IconAgent />
            <input
              type="text"
              placeholder="Buscar agente"
              value={searchValue}
              onChange={(e) => setSearchValue(e.target.value)}
              onFocus={() => setShowSearchResults(true)}
            />
            <div className={styles.searchContainerShortcuts}>
              K
            </div>
          </div>
          {showSearchResults && (
            <ul className={styles.searchContainerList}>
              {filteredAgents?.map((item, index) => (
                <li
                  key={index}
                  onClick={() => handleAgentSelect(item)}
                >
                  <div>
                    <IconAgent />
                  </div>
                  <p>
                    {item.name}
                  </p>
                  <span>
                    {item.createdAt}
                  </span>
                </li>
              ))}
            </ul>
          )}
          <ul className={styles.containerListAgents}>
            {selectedAgents?.map((item, index) => (
              <li key={index}>
                <div>
                  <IconAgent />
                </div>
                <p>

                  {item.name}
                </p>
                <p>
                  {item.createdAt}
                </p>
                <p>
                  {item.type}
                </p>
                <p>
                  {item.lastMessageTimestamp}
                </p>
              </li>
            ))}
          </ul>
        </div>
      )}
    </CustomAutomationsWrapper>
  );
};

export default CustomAgent;
