import React, { useState, useEffect } from "react";
import { apiUrl } from "../../../../apiBackend";
import HeaderCard from "../HeaderCard/HeaderCard";
import dataCodes from "./codes.json";
import Button from "../Button/Button";
import ModalBlackBgTemplate from "../ModalBlackBgTemplate/ModalBlackBgTemplate";
import ProfileImage from "../ProfileImage/ProfileImage";
import styles from "./NewAgentComponent.module.css";
import EditableInput from "../AccountSettings/EditableInput/EditableInput";
import DropdownFlags from "../GeneralSettings/components/DropdownFlags/DropdownFlags";
import { AutomateDataComponent } from "../Automate/utils/automatesJson";
import { ReactComponent as RedTrash } from "../../assets/redTrash.svg";
import CustomDropdown from "../CustomDropdown/CustomDropdown";
import { ReactComponent as MoreCasualGreenIcon } from "../../assets/MoreCasualGreenIcon.svg";
import { ReactComponent as MoreFormalGreenIcon } from "../../assets/MoreFormalGreenIcon.svg";
import { ReactComponent as ResumeGreenIcon } from "../../assets/ResumeGreenIcon.svg";
import { ReactComponent as DetailGreenIcon } from "../../assets/DetailGreenIcon.svg";
import { ReactComponent as ConnectedAppsSettingIcon } from "../../assets/ConnectedAppsSettingIcon.svg";
import { ReactComponent as PlayIcon } from "../../assets/PlayIcon.svg";
import { ReactComponent as Plus } from "../../assets/plus.svg";
import { ChatBody } from "../../screens/ChatView/ChatView";
import { useNavigate, useParams } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { getAgents } from "../../../../actions/agents";
import {
  createAgent,
  deleteAgent,
  deleteChatAgent,
  getAgentById,
  getChatAgents,
  getImagesAgents,
  updateAgent,
} from "../../../../actions/chat";
import CorporativeModalText from "../CorporativeModalText/CorporativeModalText";
import { useTranslation } from "react-i18next";
import ProfileModalTemplate from "../ProfileModalTemplate/ProfileModalTemplate";
import ScheduledResponses from "./ScheduledResponses/ScheduledResponses";
import { setSelectedAgentSlice } from "../../../../slices/agentSlices";
import CheckboxWithText from "../CheckboxWithText/CheckboxWithText";
import DeleteButton from "../DeleteButton/DeleteButton";
import InputWithTitle from "../InputWithTitle/InputWithTitle";
import ItemNavigation from "../NavigationPopups/ItemNavigation/ItemNavigation";

const Tab = ({
  localAgent,
  setLocalAgent,
  title
}) => {
  return (
    <button
      className={localAgent}
      onClick={setLocalAgent}
      type="button"
    >
      {title}
    </button>
  );
}

const NewAgentComponent = ({
  setShowNewAgent,
  idSelectedAgent,//cambie todos los idSelectedAteng por localAgentId
  userData, // los cambie por localAgent
  setUserData, // los cambie por setLocalAgent
  chatAgentId,
  setSelectedAgent,
}) => {
  const data = AutomateDataComponent();
  const [t] = useTranslation("ChatView");

  const [tempInstruction, setTempInstruction] = useState("");
  const [language, setlanguage] = useState("");
  const [inputCode, setInputCode] = useState("");
  const { user } = useSelector((state) => state.user);
  const dispatch = useDispatch();
  const [isLoadBot, setIsLoadBot] = useState(false);
  const { id } = useParams();
  const [localAgentId, setLocalAgentId] = useState(idSelectedAgent)
  const [localAgent, setLocalAgent] = useState(userData ? userData : {
    Capabilities: [],
    pinned: false,
    tone: 3,
    answer: 3,
  })
  const { agents, fatherNewAgent, idFatherNewAgent } = useSelector((state) => state.agents);
  const [initialAgent, setInitialAgent] = useState(null);


  const fileTypes = ["PDF", "PNG", "JPEG", "SVG", "XLS"];
  const [selectedTypes, setSelectedTypes] = useState([]);

  const navigate = useNavigate();

  const handleContactData = (field, value) => {
    const formattedValue =
      field === "cardNumber" ? formatCardNumber(value) : value;

    // setUserData((prev) => ({
    //   ...prev,
    //   [field]: formattedValue,
    // }));
    setLocalAgent((prev) => ({
      ...prev,
      [field]: formattedValue,
    }));
  };



  // =======================================================================
  // Eventos del nuevo agente
  // =======================================================================
  const handleExit = () => {
    const shouldCloseOnly = !!setShowNewAgent;

    if (shouldCloseOnly) {
      setShowNewAgent(false);
    } else {
      const routes = {
        chat: `/admin/chat`,
        contacts: `/admin/contacts`,
        assets: `/admin/assets`,
        notification: `/admin/notification`,
        panel: `/admin/panel/${idFatherNewAgent}`,
        accounts: `/admin/accounts`,
        home: `/admin/home`,
      };

      const route = routes[fatherNewAgent] || `/admin/chat/${id}`;
      navigate(route);
    }

    setInitialAgent(null);
  };

  const handleSaveOrUpdate = () => {
    handleCreateAgent();
    setInitialAgent(null);
  };

  /*
  |--------------------------------------------------------------------------
  | Método de renderización
  |--------------------------------------------------------------------------
  */
  return (
    <ModalBlackBgTemplate close={handleExit}>
      <HeaderCard
        fatherNewAgent={fatherNewAgent}
        father="newAgent"
        setState={handleExit}
        title={t("newAgent")}
      >
        <Button
          type="white"
          action={handleExit}
        >
          {t("cancel")}
        </Button>

        {(!localAgentId || (localAgentId && hasAgentChanged)) && (
          <Button
            action={handleSaveOrUpdate}
          >
            {localAgentId ? t("update") : t("save")}
          </Button>
        )}
      </HeaderCard>

      <div className={styles.NewAgentContainer}>
        <div className={styles.ProfileImageContainer}>
          <Button
            action={
              () => {

              }
            }
            type="white"
            headerStyle={{ width: "100%" }}
          >
            <PlayIcon
              width={18}
              height={18}
              style={{
                color: "#B0B0B0",

              }} />
            <span style={{ fontSize: '14px' }}>Probar agente</span>
          </Button>

          <ItemNavigation items={[
            { id: "contactIdentification", label: 'Información General' },
            { id: "billingDetails", label: 'Instrucciones' },
            { id: "temperature", label: 'Temperatura' },
          ]} />

          <Button
            action={() => {

            }}
            type="white"
            headerStyle={{
              borderRadius: "999px",
              width: "fit-content",
              fontSize: "12px",
              padding: "10px 10px",
            }}
          >
            + Nueva respuesta programada
          </Button>
        </div>

        <div className={styles.infoAgentSection}>
          <div className={styles.tabsSection}>
            <ProfileModalTemplate
              image={localAgent.image}
              handleContactData={handleContactData}
              id={localAgent._id}
              sticky={true}
              customStyle={{
                width: "150px",
                height: "150px",
              }}
            />

            <div className={styles.content}>
              <div className={`${styles.typeContact}`}>
                <Tab 
                  localAgent={localAgent.type == "public" && styles.selected}
                  setLocalAgent={() =>
                    setLocalAgent((prev) => ({ ...prev, type: "public" }))
                  }
                  title={t("public")}
                />

                <Tab 
                  localAgent={localAgent.type == "private" && styles.selected}
                  setLocalAgent={() =>
                    setLocalAgent((prev) => ({ ...prev, type: "private" }))
                  }
                  title={t("private")}
                />

                <Tab 
                  localAgent={localAgent.type == "key" && styles.selected}
                  setLocalAgent={() =>
                    setLocalAgent((prev) => ({ ...prev, type: "key" }))
                  }
                  title={t("key")}
                />            
              </div>

              <div className={styles.newAgentSection}>
                <CustomDropdown
                  placeholder={"Categoría"}
                  options={fileTypes}
                  selectedOption={selectedTypes}
                  height="31px"
                  textStyles={{
                    display: "flex",
                    gap: "5px",
                    fontWeight: 500,
                    color: "#3d3c42",
                    marginLeft: "6px",
                    userSelect: "none",
                  }}
                  setSelectedOption={(selected) =>
                    setSelectedTypes((prev) => {
                      if (prev.includes(selected)) {
                        return prev.filter((option) => option !== selected);
                      } else {
                        return [...prev, selected];
                      }
                    })
                  }
                />

                <InputWithTitle
                  bgColor="#F4F4F4"
                  titleColor="#18181B"
                  placeholder={"Clave"}
                  textStyles={{
                    display: "flex",
                    gap: "5px",
                    fontWeight: 500,
                    color: "#3d3c42",
                    marginLeft: "6px",
                    userSelect: "none",
                  }}
                  inputHeight="31px"
                  title=""
                />
              </div>
            </div>
          </div>

          <h3>Información General</h3>

          <div className={styles.newAgentSection}>

          </div>

          <h3>Instrucciones</h3>

          <div className={styles.newAgentSection}>

          </div>

          <h3>Temperatura</h3>

          <div className={styles.newAgentSection}>

          </div>

          <h3>Respuestas programadas</h3>

          <div className={styles.newAgentSection}>

          </div>

          <h3>Capacidades</h3>

          <div className={styles.newAgentSection}>

          </div>

        </div>
      </div>
    </ModalBlackBgTemplate>
  );
};

export default NewAgentComponent
