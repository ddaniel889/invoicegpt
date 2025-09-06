import React, { useEffect, useRef, useState } from "react";
import styles from "./CustomAgent.module.css";
import CustomAutomationsWrapper from "../../../../CustomAutomationsWrapper/CustomAutomationsWrapper";
import { ReactComponent as GreenCheck } from "../../../../../assets/GreenCheck.svg";
import { ReactComponent as AutomateBlack } from "../../../../../assets/automateBlack.svg";
import OptionsSwitchComponent from "../../../../OptionsSwichComponent/OptionsSwitchComponent";
import { useTranslation } from "react-i18next";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";

import { getAgents, getAgentsByIds } from "../../../../../../../actions/agents";
import { getImagesAgents } from "../../../../../../../actions/chat";


// import { ReactComponent as IconOpenAI } from "../../../../../assets/icon-openai.svg";
// import { ReactComponent as IconAutomate } from "../../../../../assets/icon-automate.svg";
// import { ReactComponent as IconVerify } from "../../../../../assets/icon-verify.svg";
// import { ReactComponent as IconAttach } from "../../../../../assets/icon-attach.svg";
import { ReactComponent as IconStar } from "../../../../../assets/icon-star.svg";
import { ReactComponent as IconAgent } from "../../../../../assets/agent.svg";
import { ReactComponent as IconSearch } from "../../../../../assets/searchGray.svg";

import { formatAgoDate } from "../../../../../../../utils/agoDateUtil";


import HelpPopup from "../../../../../../../components/HelpPopup/HelpPopup";

const CustomAgent = ({
  configuration = {},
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
  const [t] = useTranslation(["AutomatesComponent", "Preview"]);
  const dispatch = useDispatch();
  const [searchValue, setSearchValue] = useState("");
  const [filteredAgents, setFilteredAgents] = useState([]);
  const [selectedAgents, setSelectedAgents] = useState([]);
  const [showSearchResults, setShowSearchResults] = useState(false);
  const [isSearchFocused, setIsSearchFocused] = useState(false);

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
    if (configuration?._id && configuration?.agents && configuration.agents.length > 0) {
      dispatch(getAgentsByIds(configuration.agents));
    }
  }, [configuration._id])
  useEffect(() => {
    if (agents.success) {
      setFilteredAgents(agents.agents);
      if (configuration?.agents && Array.isArray(configuration.agents)) {
        const initialSelectedAgents = agents.agents.filter(agent =>
          configuration.agents.includes(agent._id)
        );
        setSelectedAgents(initialSelectedAgents);

        fetchImages(initialSelectedAgents).then(updatedAgents => {
          if (updatedAgents) {
            setSelectedAgents(updatedAgents);
          }
        });
      }
      setShowSearchResults(true);
    }
  }, [agents]);

  const fetchImages = async (agentsList) => {
    try {
      if (!agentsList || agentsList.length === 0) return;

      const agentIds = agentsList.map(agent => agent._id);

      const response = await dispatch(getImagesAgents({ agentIds }));
      const images = response.payload.images;

      const updatedAgents = agentsList.map((agent) => {
        const image = images.find((img) => img._id === agent._id)?.image;
        return {
          ...agent,
          image,
        };
      });

      return updatedAgents;
    } catch (error) {
      console.error("Error al obtener las imágenes de los agentes:", error);
      return agentsList;
    }
  };

  useEffect(() => {

    if (filteredAgents.length > 0 && agents.success) {
      const hasImages = filteredAgents.some(agent => agent.image);

      if (!hasImages) {
        fetchImages(filteredAgents).then(updatedAgents => {
          if (updatedAgents) {
            setFilteredAgents(updatedAgents);
          }
        });
      } else {
        console.error('Ya tiene imágenes, no se ejecuta fetchImages');
      }
    }
  }, [agents.success]);

  useEffect(() => {
    if (searchValue || filteredAgents.length > 0) {
      setShowSearchResults(true);
    }
  }, [searchValue, filteredAgents.length]);

  const getFilteredAgentsForRender = () => {
    let filtered = filteredAgents;

    if (searchValue) {
      filtered = filtered.filter(agent =>
        agent.name.toLowerCase().includes(searchValue.toLowerCase())
      );
    }

    filtered = filtered.filter(agent =>
      !selectedAgents.some(selected => selected._id === agent._id)
    );

    return filtered;
  };

  const handleAgentSelect = (agent) => {
    const isSelected = selectedAgents.some(selected => selected._id === agent._id);
    let newSelectedAgents;

    if (isSelected) {
      newSelectedAgents = selectedAgents.filter(selected => selected._id !== agent._id);
    } else {
      const agentWithImage = agent.image ? agent : { ...agent, image: null };
      newSelectedAgents = [...selectedAgents, agentWithImage];
    }

    setSelectedAgents(newSelectedAgents);

    const agentIds = newSelectedAgents.map(agent => agent._id);
    handleConfigurationChange('agents', agentIds);
  };

  const handleSearchFocus = () => {
    setIsSearchFocused(true);
  };

  const handleSearchBlur = () => {
    setTimeout(() => {
      setIsSearchFocused(false);
    }, 200);
  };

  return (
    <HelpPopup helpId="2-35" width>
      <CustomAutomationsWrapper
        Icon={<IconAgent />}
        showContent={showContent.info1}
        className={styles.hiddenMobile}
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
          <div className={styles.containerAgents}>
            <div className={styles.searchContainer}>
              <IconSearch />
              <input
                type="text"
                placeholder="Buscar agente"
                value={searchValue}
                onChange={(e) => setSearchValue(e.target.value)}
                onFocus={handleSearchFocus}
                onBlur={handleSearchBlur}
              />
              <div className={styles.searchContainerShortcuts}>
                K
              </div>
            </div>
            {isSearchFocused && (
              <div className={styles.customAgentsContainer}>
                {(showSearchResults && getFilteredAgentsForRender()?.length === 0) && (
                  <div className={styles.noResultsContainer}>
                    <span>
                      {t("noResults")}
                    </span>
                    <p>
                      {t("noResultsDescription")}
                    </p>
                  </div>
                )}
                {showSearchResults && getFilteredAgentsForRender()?.length > 0 && (
                  <ul className={styles.searchContainerList}>
                    {getFilteredAgentsForRender()?.map((item, index) => (
                      <AgentItem
                        key={index}
                        agent={item}
                        onSelect={handleAgentSelect}
                        isSelected={selectedAgents.some(selected => selected._id === item._id)}
                      />
                    ))}
                  </ul>
                )}
              </div>
            )}
            <ul className={styles.containerListAgents}>
              {selectedAgents?.map((item, index) => (
                <AgentItem
                  key={index}
                  agent={item}
                  onSelect={handleAgentSelect}
                  isSelected={true}
                />
              ))}
            </ul>

          </div>
        )}
      </CustomAutomationsWrapper>
    </HelpPopup>
  );
};

export default CustomAgent;



const AgentItem = ({ agent, onSelect, isSelected }) => {
  const [t] = useTranslation("AutomatesComponent");
  const navigate = useNavigate();

  const openAgentModal = (agent) => {
    navigate(`/admin/bot/${agent._id}`)
  }

  return (
    <li
      className={styles.agentItem}
      onClick={() => onSelect(agent)}
    >
      {agent.image ? (
        <div className={styles.agentItemIcon}>
          <img src={agent.image} alt="agent" />
        </div>
      ) : (

        <div className={styles.agentItemIcon}>
          <IconAgent />
        </div>
      )}
      <div className={styles.agentItemInfo}>
        <p>
          {agent.name}
          {' '}
          <IconStar />

        </p>
        <span>
          {agent.description}

        </span>
      </div>
      <div className={styles.agentItemActions}>

        <div className={styles.agentItemActionsItem}>
          <span>
            {formatAgoDate({ dateString: agent.createdAt, t })}
          </span>
          <div className={styles.agentItemActionsItemLabel}>
            <AutomateBlack />
            5
          </div>
        </div>
      </div>
    </li>
  );
};