import React, { useState } from "react";
import apiBackend from "@src/apiBackend.js";
import HeaderCard from "../HeaderCard/HeaderCard";
import Button from "../Button/Button";
import ModalBlackBgTemplate from "../ModalBlackBgTemplate/ModalBlackBgTemplate";
import ProfileImage from "../ProfileImage/ProfileImage";
import styles from "./NewAgentComponent.module.css";
import EditableInput from "../AccountSettings/EditableInput/EditableInput";
import DropdownFlags from "../GeneralSettings/components/DropdownFlags/DropdownFlags";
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

const NewAgentComponent = ({ setShowNewAgent }) => {
  const [userData, setUserData] = useState({
    Capabilities: [],
    pinned:false
  });
  const [instructionText, setInstructionText] = useState("");
  const [tempInstruction, setTempInstruction] = useState("");
  const [language, setlanguage] = useState("");
  const dispatch = useDispatch();
  const close = () => {
    setShowNewAgent(false);
  };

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
      selectedLanguage: selectedLanguage.text, // Solo actualiza el valor de 'text'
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
      aimodel: selectedModel, // Actualiza el modelo de IA en userData
    }));
  };

  const automates = [
    {
      name: "OpenAi",
      token: "tokenid",
      logo: <OpenaiIcon />,
    },
    {
      name: "OpenAi",
      token: "tokenid",
      logo: <OpenaiIcon />,
    },
  ];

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

  const [agentData, seAgentData] = useState({
    name: "FacturaGPT Modelo Corsa",
    description: "Esta es la descripcion del modelo de prueba de FacturaGPT",
    language: "español",
    instructions: ["hola", "el modelo debe identificar los colores"],
    aiModel: "GPT40-Mini",
    tone: 3,
    answer: 2,
    Capabilities: [
      {
        webSearch: true,
        dallEImageGeneration: true,
        facturaGPTCodeInterpretor: false,
      },
    ],
    connectedApps: [
      {
        name: "Telematel",
        token: "tokenIdTelematel",
      },
    ],
  });

  const createAgent = createAsyncThunk(
    "/chat/createAgent",
    async ({ userData }, { rejectWithValue }) => {
      const user = localStorage.getItem("user");
      const userJson = JSON.parse(user);
      const token = userJson.accessToken;
      console.log("Creating Agent");
      try {
        console.log(userData);
        const res = await apiBackend.post(
          `/chat/create-agent`,
          { agent: userData }, // Enviar los datos en el body como un objeto { agent: agentData }
          {
            headers: {
              Authorization: `Bearer ${token}`, // Enviar el token en los headers
            },
          }
        );
        return res.data;
      } catch (error) {
        console.error(
          "Error Creating Agent:",
          error.response?.data || error.message
        );
        return rejectWithValue(
          error.response?.data || "Failed to create Agent"
        );
      }
    }
  );

  const handleCreateAgent = async () => {
    // Esperamos a que se complete el primer dispatch
    await dispatch(createAgent({ userData }));
  
    // Luego de que el primer dispatch termine, ejecutamos el siguiente
    const user = localStorage.getItem("user");
    const userJson = JSON.parse(user);
    const token = userJson.accessToken;
    
    if (token) {
      dispatch(getAgents({ token }));
    }
  };
  

  return (
    <ModalBlackBgTemplate close={close}>
      <HeaderCard setState={setShowNewAgent} title={"New Agent"}>
        <Button action={() => setShowNewAgent(false)} type="white">
          Cancel
        </Button>

        <Button action={handleCreateAgent}>Guardar</Button>
        {/* <Button action={() => console.log(userData)}>Guardar</Button> */}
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
              <p>Language</p>
              <DropdownFlags
                selectedCountry={language}
                setSelectedCountry={handleSelectLanguage}
                type="language"
              />
            </div>

            <div>
              <p>Instructions</p>
              <div className={styles.instructionsWrapper}>
                <textarea
                  value={tempInstruction}
                  onChange={(e) => setTempInstruction(e.target.value)} // Actualiza el estado temporal
                  placeholder="What does this GPT do? How does it behave? What should it avoid doing?"
                  rows={4}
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
              <p>AI Model</p>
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
                selectedOption={userData.aimodel}
                setSelectedOption={handleModelChange}
                CustomDropdownOptionStyles={styles.padding}
                AIModels={true}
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
                  <div>
                    {" "}
                    <MoreCasualGreenIcon /> More Casual
                  </div>
                  <input
                    type="number"
                    min={1}
                    max={5}
                    value={userData.tone}
                    onChange={(e) =>
                      handleChange({ name: "tone", newValue: e.target.value })
                    }
                  />
                  <div>
                    {" "}
                    <MoreFormalGreenIcon /> More Formal
                  </div>
                </div>
              </div>
              <div>
                <p>Respuesta (1-5)</p>
                <div className={styles.rowQuantity}>
                  <div>
                    {" "}
                    <ResumeGreenIcon /> Resumir
                  </div>
                  <input
                    type="number"
                    min={1}
                    max={5}
                    value={userData.answer}
                    onChange={(e) =>
                      handleChange({ name: "answer", newValue: e.target.value })
                    }
                  />
                  <div>
                    {" "}
                    <DetailGreenIcon /> Detallar
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className={styles.newAgentSection}>
            <div className={styles.capacitiesContainer}>
              <p>Capacidades</p>
              <div className={styles.row}>
                <input
                  type="checkbox"
                  checked={userData.Capabilities.includes("webSearch")}
                  onChange={(e) =>
                    handleChange({
                      name: "webSearch",
                      newValue: e.target.checked,
                    })
                  }
                />
                <span>Web Search</span>
              </div>
              <div className={styles.row}>
                <input
                  type="checkbox"
                  checked={userData.Capabilities.includes("dallEImageGeneration")}
                  onChange={(e) =>
                    handleChange({
                      name: "dallEImageGeneration",
                      newValue: e.target.checked,
                    })
                  }
                />
                <span>DALL·E Image Generation</span>
              </div>
              <div className={styles.row}>
                <input
                  type="checkbox"
                  checked={userData.Capabilities.includes("facturaGPTCodeInterpretor")}
                  onChange={(e) =>
                    handleChange({
                      name: "facturaGPTCodeInterpretor",
                      newValue: e.target.checked,
                    })
                  }
                />
                <span>FacturaGPT Code Interpreter & Data Analysis</span>
              </div>
            </div>

            <Button
              type="white"
              headerStyle={{ borderRadius: "999px", width: "fit-content" }}
            >
              <ConnectedAppsSettingIcon />
              Connected Apps
            </Button>
            <div className={styles.automates}>
              {automates.map((automate) => (
                <div className={styles.automateConnectedApps}>
                  <div className={styles.container}>
                    {automate.logo}
                    <div className={styles.automateConnectedAppsInfo}>
                      <div>
                        <p>{automate.name}</p>
                        {/* <Button headerStyle={{ fontSize: "9px", padding: "4px 2px" }}>
                    Conectar
                  </Button> */}
                      </div>
                      <p>{automate.token}</p>{" "}
                    </div>
                  </div>
                  <Button
                    // type="white"
                    headerStyle={{
                      borderRadius: "999px",
                      fontSize: "12px",
                      padding: "7px",
                    }}
                  >
                    Conectar <ArrowDiagonalWhite className={styles.connect} />
                  </Button>
                </div>
              ))}
            </div>

            <div className={styles.Knowledge}>
              <p>Knowledge</p>
              <span>
                If you upload files under Knowledge, conversations with your GPT
                may include file contents. Files can be downloaded when Code
                Interpreter is enabled
              </span>
            </div>
            <Button
              type="white"
              headerStyle={{ borderRadius: "999px", width: "fit-content" }}
            >
              Upload files
            </Button>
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
    </ModalBlackBgTemplate>
  );
};

export default NewAgentComponent;
