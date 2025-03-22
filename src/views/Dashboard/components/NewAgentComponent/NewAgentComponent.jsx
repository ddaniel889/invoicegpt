import React, { useState } from "react";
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

const NewAgentComponent = ({ setShowNewAgent }) => {
  const [userData, setUserData] = useState({});
  const [instructionText, setInstructionText] = useState("");
  const [tempInstruction, setTempInstruction] = useState("");

  const close = () => {
    setShowNewAgent(false);
  };

  const handleChange = ({ name, newValue }) => {
    console.log(`Setting ${name} to ${newValue}`);
    const updatedData = { ...userData, [name]: newValue };
    setUserData(updatedData);
  };
  const handleSelectLanguage = (selectedLanguage) => {
    setUserData((prevUserData) => ({
      ...prevUserData,
      selectedLanguage, // Actualiza solo el idioma sin perder otros datos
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

  return (
    <ModalBlackBgTemplate close={close}>
      <HeaderCard setState={setShowNewAgent} title={"New Agent"}>
        <Button action={() => setShowNewAgent(false)} type="white">
          Cancel
        </Button>
        <Button>Guardar</Button>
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
            value={instructionText}
            name="description"
            onSave={(e) => setInstructionText(e.target.value)}
            placeholder="Add a short description about what this GPT does"
          />
          <div>
            <p>Language</p>
            <DropdownFlags
              selectedCountry={userData.selectedLanguage}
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
              options={["GPT4O-Mini","GPT-4","GPT-4 Turbo","GPT-3.5"]}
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
                <input type="number" min={1} max={5} />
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
                <input type="number" min={1} max={5} />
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
              <input type="checkbox" />
              <span>Web Search</span>
            </div>
            <div className={styles.row}>
              <input type="checkbox" />
              <span>DALL·E Image Generation</span>
            </div>
            <div className={styles.row}>
              <input type="checkbox" />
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
