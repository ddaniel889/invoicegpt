import React, { useState, useEffect } from "react";
import apiBackend from "@src/apiBackend.js";
import HeaderCard from "../HeaderCard/HeaderCard";
import Button from "../Button/Button";
import ModalBlackBgTemplate from "../ModalBlackBgTemplate/ModalBlackBgTemplate";
import ProfileImage from "../ProfileImage/ProfileImage";
import styles from "./NewAgentComponent.module.css";
import EditableInput from "../AccountSettings/EditableInput/EditableInput";
import DropdownFlags from "../GeneralSettings/components/DropdownFlags/DropdownFlags";
import { data } from "../Automate/utils/automatesJson";

import CustomDropdown from "../CustomDropdown/CustomDropdown";
import { ReactComponent as MoreCasualGreenIcon } from "../../assets/MoreCasualGreenIcon.svg";
import { ReactComponent as MoreFormalGreenIcon } from "../../assets/MoreFormalGreenIcon.svg";
import { ReactComponent as ResumeGreenIcon } from "../../assets/ResumeGreenIcon.svg";
import { ReactComponent as DetailGreenIcon } from "../../assets/DetailGreenIcon.svg";
import { ReactComponent as ConnectedAppsSettingIcon } from "../../assets/ConnectedAppsSettingIcon.svg";
import { ReactComponent as OpenaiIcon } from "../../assets/openaiIcon.svg";
import { ReactComponent as ArrowDiagonalWhite } from "../../assets/arrowDiagonalWhite.svg";
import { ChatBody } from "../../screens/ChatView/ChatView";
import { useNavigate } from "react-router-dom";
import { createAsyncThunk } from "@reduxjs/toolkit";
import { useDispatch, useSelector } from "react-redux";
import { getAgents } from "../../../../actions/agents";
import {
  createAgent,
  getAgentById,
  updateAgent,
} from "../../../../actions/chat";
import CorporativeModalText from "../CorporativeModalText/CorporativeModalText";

const NewAgentComponent = ({
  setShowNewAgent,
  idSelectedAgent,
  userData,
  setUserData,
}) => {
  console.log("userData", userData);
  const [instructionText, setInstructionText] = useState("");
  const [tempInstruction, setTempInstruction] = useState("");
  const [language, setlanguage] = useState("");
  const dispatch = useDispatch();
  const close = () => {
    setShowNewAgent(false);
  };

  const [tempCapabilities, setTempCapabilities] = useState({
    webSearch: false,
    dallEImageGeneration: false,
    facturaGPTCodeInterpretor: false,
  });

  useEffect(() => {
    if (userData.Capabilities && userData.Capabilities.length > 0) {
      setTempCapabilities({
        webSearch: userData.Capabilities[0]?.webSearch || false,
        dallEImageGeneration:
          userData.Capabilities[0]?.dallEImageGeneration || false,
        facturaGPTCodeInterpretor:
          userData.Capabilities[0]?.facturaGPTCodeInterpretor || false,
      });
    }
  }, [userData]);

  const handleChange = ({ name, newValue }) => {
    console.log(`Setting ${name} to ${newValue}`);

    if (
      name === "webSearch" ||
      name === "dallEImageGeneration" ||
      name === "facturaGPTCodeInterpretor"
    ) {
      // Si el nombre es uno de los valores especiales, actualizamos el arreglo Capabilities
      const updatedData = {
        ...userData,
        Capabilities: [
          ...userData.Capabilities,
          { [name]: newValue }, // Agregar el nombre como clave y el valor como el valor
        ],
        [name]: newValue, // Actualizamos el nombre en el estado
      };
      setUserData(updatedData);
    } else {
      // Si no es uno de esos valores especiales, solo actualizamos el valor normal
      const updatedData = { ...userData, [name]: newValue };
      setUserData(updatedData);
    }
  };
  const handleSelectLanguage = (selectedLanguage) => {
    console.log(selectedLanguage);
    setlanguage(selectedLanguage);
    setUserData((prevUserData) => ({
      ...prevUserData,
      selectedLanguage: selectedLanguage, // Solo actualiza el valor de 'text'
    }));
  };
  console.log(userData);

  const handleEnterPress = () => {
    if (tempInstruction.trim() !== "") {
      // Verifica si la instrucción ya existe en userData.instructions
      const instructionExists =
        userData.instructions?.includes(tempInstruction);

      if (!instructionExists) {
        setUserData((prev) => ({
          ...prev,
          instructions: [...(prev.instructions || []), tempInstruction], // Agrega la instrucción al array
        }));
      }
      setTempInstruction(""); // Limpiar el estado temporal después de agregar la instrucción
    }
  };
  const handleModelChange = (selectedModel) => {
    setUserData((prevUserData) => ({
      ...prevUserData,
      aiModel: selectedModel, // Actualiza el modelo de IA en userData
    }));
  };

  // const automates = [
  //   {
  //     name: "OpenAi",
  //     token: "tokenid",
  //     logo: <OpenaiIcon />,
  //   },
  //   {
  //     name: "OpenAi",
  //     token: "tokenid",
  //     logo: <OpenaiIcon />,
  //   },
  // ];

  const handleChat = (action) => {
    if (action.id == 0) {
      navigate(`/admin/panel`);
    } else if (action.id == 1) {
      navigate(`/admin/home`);
    } else if (action.id == 5) {
      navigate(`/contact`);
    } else if (!action.id) {
      handleSendMessage(action.text);
    }
  };
  const navigate = useNavigate();

  const [messages, setMessages] = useState([]);
  const [inputValue, setInputValue] = useState("");

  const [isTokenValid, setIsTokenValid] = useState(false);

  const handleCheckboxChange = (name, newValue) => {
    setTempCapabilities((prev) => ({
      ...prev,
      [name]: newValue,
    }));
  };

  const [showCorporativeModal, setShowCorporativeModal] = useState(false);
  const [corporativeTitle, setCorporativeTitle] = useState("");
  const [corporativeMessage, setCorporativeMessage] = useState("");
  const handleCreateAgent = async () => {
    // Actualiza userData con los valores temporales de las capacidades
    console.log(userData.name);
    if (userData.name == "" || userData.name == undefined) {
      setShowCorporativeModal(true);
      setCorporativeTitle("Se requiere un nombre para el agente");
      setCorporativeMessage(
        "Por favor, ingresa un nombre válido para continuar."
      );

      return;
    }
    const updatedUserData = {
      ...userData,
      Capabilities: [tempCapabilities],
    };

    if (idSelectedAgent) {
      // await updateAgent(idSelectedAgent, userData )
      await dispatch(
        updateAgent({ agentId: idSelectedAgent, agentData: updatedUserData })
      );
    } else {
      await dispatch(createAgent({ userData: updatedUserData }));
    }

    dispatch(getAgents({}));

    setShowNewAgent(false);
  };

  useEffect(() => {
    if (idSelectedAgent) {
      console.log("editando");
      dispatch(getAgentById({ idSelectedAgent, setUserData, setlanguage }));
    }
  }, [idSelectedAgent]); // Solo se ejecuta cuando idSelectedAgent cambia
  const { userAutomations } = useSelector((state) => state.automate);

  const filteredData = userAutomations.filter((item) => {
    // if (selectedType === "all") return true;
    // if (selectedType === "input") return item.inputType;
    // if (selectedType === "output") return !item.inputType;
    return true;
  });

  const handleConnectApp = (app) => {
    setUserData((prevUserData) => ({
      ...prevUserData,
      connectedApps: [...(prevUserData.connectedApps || []), app], // Agrega la aplicación conectada
    }));
  };
  const [editLanguage, setEditLanguage] = useState(false);
  const [editInstructions, setEditInstructions] = useState(false);
  const [editAIModel, setEditAIModel] = useState(false);
  return (
    <ModalBlackBgTemplate close={close}>
      <HeaderCard setState={setShowNewAgent} title={"New Agent"}>
        <Button action={() => setShowNewAgent(false)} type="white">
          Cancel
        </Button>

        <Button action={handleCreateAgent}>
          {idSelectedAgent ? "Actualizar" : "Guardar"}
        </Button>
      </HeaderCard>
      <div className={styles.NewAgentContainer}>
        <div className={styles.ProfileImageContainer}>
          <ProfileImage
            customStyles={{
              width: "150px",
              maxWidth: "150px",
              height: "150px",
            }}
            changeImageStyles={{ height: "80px" }}
          />
        </div>
        <div className={styles.infoAgentSection}>
          <div className={styles.newAgentSection}>
            <EditableInput
              label={"Name"}
              value={userData.name}
              name="name"
              onSave={handleChange}
              placeholder="Name your GPT"
            />
            <EditableInput
              label={"Description"}
              value={userData.description}
              name="description"
              onSave={handleChange}
              placeholder="Add a short description about what this GPT does"
            />
            <div>
              <div className={styles.headerSectionOption}>
                <p>Language</p>
                <Button
                  type="button"
                  action={() => setEditLanguage((prev) => !prev)}
                >
                  {editLanguage ? "Guardar" : "Editar"}
                </Button>
              </div>
              <DropdownFlags
                selectedCountry={language}
                setSelectedCountry={handleSelectLanguage}
                textMode={true}
                type="language"
                editing={editLanguage}
              />
            </div>

            <div>
              <div className={styles.headerSectionOption}>
                <p>Instructions</p>
                <Button
                  type="button"
                  action={() => setEditInstructions((prev) => !prev)}
                >
                  {editInstructions ? "Guardar" : "Editar"}
                </Button>
              </div>
              <div
                className={`${styles.instructionsWrapper} ${!editInstructions && styles.instructionsWrapperDisabled}`}
              >
                <textarea
                  value={tempInstruction}
                  onChange={(e) => setTempInstruction(e.target.value)} // Actualiza el estado temporal
                  placeholder="What does this GPT do? How does it behave? What should it avoid doing?"
                  rows={4}
                  disabled={!editInstructions}
                  onKeyDown={(e) => {
                    if (e.key === "Enter") {
                      e.preventDefault(); // Prevenir el salto de línea
                      handleEnterPress(); // Agregar la instrucción al array de instrucciones
                    }
                  }}
                />
                <div className={styles.instructionsTagsContainer}>
                  {userData?.instructions &&
                    userData?.instructions.map((instruction, index) => (
                      <div key={index} className={styles.instructionTag}>
                        {instruction}
                      </div>
                    ))}
                </div>
              </div>
            </div>

            <div>
              <div className={styles.headerSectionOption}>
                <p>AI Model</p>
                <Button
                  type="button"
                  action={() => setEditAIModel((prev) => !prev)}
                >
                  {editAIModel ? "Guardar" : "Editar"}
                </Button>
              </div>
              <CustomDropdown
                options={[
                  "GPT4O-Mini",
                  "GPT-4",
                  "GPT-4 Turbo",
                  "GPT-3.5",
                  "LLaMA 3",
                  "LLaMA 2",
                  "LLaMA 1",
                  "Claude 3",
                  "Claude 2.1",
                  "Claude Instant",
                  "Gemini 1.5 Pro",
                  "Gemini 1.5 Flash",
                  "Gemini 1 Ultra",
                  "DeepSeek-V2",
                  "StableCode 3B",
                  "StableCode 7B",
                ]}
                placeholder={"Select a published model"}
                selectedOption={userData.aiModel}
                setSelectedOption={handleModelChange}
                CustomDropdownOptionStyles={styles.padding}
                AIModels={true}
                editable={editAIModel}
                textStyles={{
                  fontWeight: 300,
                  color: "#1E0045",
                  // color: "#8e8eb7",
                }}
              />
            </div>

            <div>
              <p>Instructions</p>
              {userData?.instructions && (
                <div className={styles.instructionsWrapper}>
                  {userData?.instructions.map((instruction, index) => (
                    <div key={index}>{instruction}</div>
                  ))}
                </div>
              )}
            </div>

            <div>
              <div>
                <p>Tono (1-5)</p>
                <div className={styles.rowQuantity}>
                  <button
                    onClick={(e) => {
                      console.log(userData.tone); // Verifica qué tipo de dato es

                      const toneNumber = Number(userData.tone); // Asegura que sea un número

                      if (toneNumber <= 5 && toneNumber > 0) {
                        console.log("incrementando");

                        handleChange({
                          name: "tone",
                          newValue: toneNumber - 1, // Suma en vez de concatenar
                        });
                      }
                    }}
                  >
                    {" "}
                    <MoreCasualGreenIcon /> More Casual
                  </button>
                  <input
                    type="number"
                    min={1}
                    max={5}
                    value={userData.tone || 1}
                    onChange={(e) => {
                      if (e.target.value <= 5 && e.target.value >= 0) {
                        handleChange({
                          name: "tone",
                          newValue: e.target.value,
                        });
                      }
                    }}
                  />
                  <button
                    onClick={(e) => {
                      console.log(userData.tone); // Verifica qué tipo de dato es
                      console.log(userData); // Verifica qué tipo de dato es

                      const toneNumber = Number(userData.tone); // Asegura que sea un número

                      if (toneNumber < 5 && toneNumber >= 0) {
                        console.log("incrementando");

                        handleChange({
                          name: "tone",
                          newValue: toneNumber + 1, // Suma en vez de concatenar
                        });
                      }
                    }}
                  >
                    {" "}
                    <MoreFormalGreenIcon /> More Formal
                  </button>
                </div>
              </div>
              <div>
                <p>Respuesta (1-5)</p>
                <div className={styles.rowQuantity}>
                  <button
                    onClick={(e) => {
                      console.log(userData.answer); // Verifica qué tipo de dato es

                      const answerNumber = Number(userData.answer); // Asegura que sea un número

                      if (answerNumber <= 5 && answerNumber > 0) {
                        console.log("incrementando");

                        handleChange({
                          name: "answer",
                          newValue: answerNumber - 1, // Suma en vez de concatenar
                        });
                      }
                    }}
                  >
                    {" "}
                    <ResumeGreenIcon /> Resumir
                  </button>
                  <input
                    type="number"
                    min={1}
                    max={5}
                    value={userData.answer || 1}
                    onChange={(e) => {
                      if (e.target.value <= 5 && e.target.value >= 0) {
                        handleChange({
                          name: "answer",
                          newValue: e.target.value,
                        });
                      }
                    }}
                  />
                  <button
                    onClick={(e) => {
                      console.log(userData.answer); // Verifica qué tipo de dato es

                      const answerNumber = Number(userData.answer); // Asegura que sea un número

                      if (answerNumber < 5 && answerNumber >= 0) {
                        console.log("incrementando");

                        handleChange({
                          name: "answer",
                          newValue: answerNumber + 1, // Suma en vez de concatenar
                        });
                      }
                    }}
                  >
                    <DetailGreenIcon /> Detallar
                  </button>
                </div>
              </div>
            </div>
          </div>
          <div className={styles.newAgentSection}>
            <div className={styles.rowHeaderCapacities}>
              <p>Capacidades</p>
              <span>Coming Soon</span>
            </div>
            <div className={styles.comingSoon}>
              <div className={styles.capacitiesContainer}>
                <div className={styles.row}>
                  <input
                    type="checkbox"
                    checked={tempCapabilities.webSearch}
                    onChange={(e) =>
                      handleCheckboxChange("webSearch", e.target.checked)
                    }
                    disabled
                  />
                  <span>Web Search</span>
                </div>
                <div className={styles.row}>
                  <input
                    type="checkbox"
                    checked={tempCapabilities.dallEImageGeneration}
                    onChange={(e) =>
                      handleCheckboxChange(
                        "dallEImageGeneration",
                        e.target.checked
                      )
                    }
                    disabled
                  />
                  <span>DALL·E Image Generation</span>
                </div>
                <div className={styles.row}>
                  <input
                    type="checkbox"
                    checked={tempCapabilities.facturaGPTCodeInterpretor}
                    onChange={(e) =>
                      handleCheckboxChange(
                        "facturaGPTCodeInterpretor",
                        e.target.checked
                      )
                    }
                    disabled
                  />
                  <span>FacturaGPT Code Interpreter & Data Analysis</span>
                </div>
              </div>

              <Button
                type="white"
                headerStyle={{ borderRadius: "999px", width: "fit-content" }}
                disabledOption={true}
              >
                <ConnectedAppsSettingIcon />
                Connected Apps
              </Button>
              <div className={styles.automates}>
                {filteredData.map((card) => {
                  const filteredAutomation = data.find(
                    (automation) => automation?.type === card?.type
                  );

                  const isConnected = userData.connectedApps?.some(
                    (connectedApp) =>
                      connectedApp.type === filteredAutomation?.type
                  );

                  return (
                    <div className={styles.automateConnectedApps} key={card.id}>
                      <div className={styles.container}>
                        <img src={filteredAutomation?.image} alt="" />
                        <div className={styles.automateConnectedAppsInfo}>
                          <div>
                            <p>{filteredAutomation?.type}</p>
                          </div>
                          <p>tokenId</p>{" "}
                        </div>
                      </div>
                      {!isConnected ? (
                        <Button
                          headerStyle={{ fontSize: "9px", padding: "4px 2px" }}
                          action={() => handleConnectApp(filteredAutomation)}
                          disabledOption={true}
                        >
                          Conectar
                        </Button>
                      ) : (
                        <Button
                          type="white"
                          headerStyle={{
                            borderRadius: "999px",
                            fontSize: "9px",
                            padding: "7px",
                          }}
                        >
                          Añadido
                        </Button>
                      )}
                    </div>
                  );
                })}
              </div>

              <div className={styles.Knowledge}>
                <p>Knowledge</p>
                <span>
                  If you upload files under Knowledge, conversations with your
                  GPT may include file contents. Files can be downloaded when
                  Code Interpreter is enabled
                </span>
              </div>
              <Button
                type="white"
                headerStyle={{ borderRadius: "999px", width: "fit-content" }}
                disabledOption={true}
              >
                Upload files
              </Button>
            </div>
          </div>
        </div>
        <div className={styles.chatSection}>
          <ChatBody
            handleChat={handleChat}
            messages={messages}
            inputValue={inputValue}
            setInputValue={setInputValue}
            isTokenValid={isTokenValid}
            isAgentPopup={true}
          />
        </div>
      </div>

      {showCorporativeModal && (
        <CorporativeModalText
          title={corporativeTitle}
          message={corporativeMessage}
          setState={setShowCorporativeModal}
        />
      )}
    </ModalBlackBgTemplate>
  );
};

export default NewAgentComponent;
