import React, { useState, useEffect } from "react";
import { apiUrl } from "../../../../apiBackend";
import HeaderCard from "../HeaderCard/HeaderCard";
import dataCodes from "./codes.json";
import Button from "../Button/Button";
import EditableInput from "../AccountSettings/EditableInput/EditableInput";
import DropdownFlags from "../GeneralSettings/components/DropdownFlags/DropdownFlags";
import ModalBlackBgTemplate from "../ModalBlackBgTemplate/ModalBlackBgTemplate";
import styles from "./Formulario.module.css";
import { AutomateDataComponent } from "../Automate/utils/automatesJson";
import CustomDropdown from "../CustomDropdown/CustomDropdown";
import { ReactComponent as MoreCasualGreenIcon } from "../../assets/MoreCasualGreenIcon.svg";
import { ReactComponent as MoreFormalGreenIcon } from "../../assets/MoreFormalGreenIcon.svg";
import { ReactComponent as ResumeGreenIcon } from "../../assets/ResumeGreenIcon.svg";
import { ReactComponent as DetailGreenIcon } from "../../assets/DetailGreenIcon.svg";
import { ReactComponent as ConnectedAppsSettingIcon } from "../../assets/ConnectedAppsSettingIcon.svg";
import { ReactComponent as PlayIcon } from "../../assets/PlayIcon.svg";
import { ReactComponent as GreenCopyIcon } from "../../assets/greenCopyIcon.svg";
import ScheduledResponses from "./ScheduledResponses/ScheduledResponses";
import { ChatBody } from "../../screens/ChatView/ChatView";
import { useNavigate, useParams } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { getAgents } from "../../../../actions/agents";
import CorporativeModalText from "../CorporativeModalText/CorporativeModalText";
import DeleteButton from "../DeleteButton/DeleteButton";
import {
  createAgent,
  deleteAgent,
  deleteChatAgent,
  getAgentById,
  getChatAgents,
  getImagesAgents,
  updateAgent,
} from "../../../../actions/chat";
import { useTranslation } from "react-i18next";
import ProfileModalTemplate from "../ProfileModalTemplate/ProfileModalTemplate";
import { setSelectedAgentSlice } from "../../../../slices/agentSlices";
import CheckboxWithText from "../CheckboxWithText/CheckboxWithText";
import InputWithTitle from "../InputWithTitle/InputWithTitle";
import ItemNavigation from "../NavigationPopups/ItemNavigation/ItemNavigation";
import { ParametersLabel } from "../ParametersLabel/ParametersLabel";
import VolumeSlider from "../VolumeSlider/VolumeSlider";

const fileTypes = ["PDF", "PNG", "JPEG", "SVG", "XLS"];

const AgentTypes = [
  {
    name: "Agante de resumen",
    type: "summary",
  },
  {
    name: "Agente de detección de objetos",
    type: "object_detection",
  },
  {
    name: "Agente redactor",
    type: "redactor",
  },
  {
    name: "Agente de transcripción",
    type: "transcription",
  },
  {
    name: "Agente de clasificación y etiquetado",
    type: "classification",
  },
];

const Tab = ({
  className,
  setLocalAgent,
  title
}) => {
  return (
    <button
      className={`${className}`}
      onClick={setLocalAgent}
      type="button"
    >
      {title}
    </button>
  );
}

const Formulario = ({
  setShowNewAgent,
  idSelectedAgent,//cambie todos los idSelectedAteng por localAgentId
  userData, // los cambie por localAgent
  setUserData, // los cambie por setLocalAgent
  chatAgentId,
  setSelectedAgent,
}) => {
  const data = AutomateDataComponent();
  const [t] = useTranslation("ChatView");
  console.log("userDatauserDatauserDatauserData", userData);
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
  const [allFiles, setAllFiles] = useState(false);

  const [contactData, setContactData] = useState({
    contactName: "",
    companyEmail: "",
    companyPhoneNumber: [],
    codeCountry: "",
    webSite: "",
    billingEmail: "",
    contactZ: "",
    country: "",
    contactCif: "",
    preferredCurrency: "",
    cardNumber: "",
    companyAddress: "",
    companyCity: "",
    companyProvince: "",
    companyCountry: "",
    infoBill: [],
    paymethod: [],
    parameters: [],
    selectedtags: [],
    image: "",
  });
  const [editingIndices, setEditingIndices] = useState([]);
  const [showCreateParameter, setShowCreateParameter] = useState(false);

  const [selectedTypes, setSelectedTypes] = useState([]);

  // console.log('esto es agents',agents) 
  useEffect(() => {
    idSelectedAgent ? setLocalAgentId(idSelectedAgent) : setLocalAgentId(id)
    if (!agents.length > 0) {
      const fn = async () => {
        let agents = await dispatch(getAgents({}))
        console.log('esto es agentes de dispatch', agents)
        agents.payload

        if (agents.payload && agents.payload.agents && Array.isArray(agents.payload.agents)) {
          if (idSelectedAgent || id) {
            const selectedAgent = idSelectedAgent
              ? agents.payload.agents.find(agent => agent._id === idSelectedAgent)
              : agents.payload.agents.find(agent => agent._id === id);

            if (selectedAgent) {
              setLocalAgent(selectedAgent);
            }
          }
        }
      }
      fn()
    }

    if (agents && agents.agents && Array.isArray(agents.agents)) {
      if (idSelectedAgent || id) {
        const selectedAgent = idSelectedAgent
          ? agents.agents.find(agent => agent._id === idSelectedAgent)
          : agents.agents.find(agent => agent._id === id);

        if (selectedAgent) {
          setLocalAgent(selectedAgent);
        }
      }
    }
  }, [])



  const [searchStatus, setSearchStatus] = useState(null);

  // useEffect(() => {

  //   dispatch(fetchByChat({ chatId: userData._id }));
  // }, [ dispatch]);


  const [tempCapabilities, setTempCapabilities] = useState({
    webSearch: false,
    dallEImageGeneration: false,
    facturaGPTCodeInterpretor: false,
  });

  // useEffect(() => {
  //   if (userData.Capabilities && userData.Capabilities.length > 0) {
  //     setTempCapabilities({
  //       webSearch: userData.Capabilities[0]?.webSearch || false,
  //       dallEImageGeneration:
  //         userData.Capabilities[0]?.dallEImageGeneration || false,
  //       facturaGPTCodeInterpretor:
  //         userData.Capabilities[0]?.facturaGPTCodeInterpretor || false,
  //     });
  //   }
  // }, [userData]);

  useEffect(() => {
    if (localAgent.Capabilities && localAgent.Capabilities.length > 0) {
      setTempCapabilities({
        webSearch: localAgent.Capabilities[0]?.webSearch || false,
        dallEImageGeneration:
          localAgent.Capabilities[0]?.dallEImageGeneration || false,
        facturaGPTCodeInterpretor:
          localAgent.Capabilities[0]?.facturaGPTCodeInterpretor || false,
      });
    }
  }, [localAgent]);

  const handleChange = ({ name, newValue }) => {
    console.log(`Setting ${name} to ${newValue}`);

    // if (
    //   name === "webSearch" ||
    //   name === "dallEImageGeneration" ||
    //   name === "facturaGPTCodeInterpretor"
    // ) {
    //   // Si el nombre es uno de los valores especiales, actualizamos el arreglo Capabilities
    //   const updatedData = {
    //     ...userData,
    //     Capabilities: [
    //       ...userData.Capabilities,
    //       { [name]: newValue }, // Agregar el nombre como clave y el valor como el valor
    //     ],
    //     [name]: newValue, // Actualizamos el nombre en el estado
    //   };
    //   setUserData(updatedData);
    // } else {
    //   // Si no es uno de esos valores especiales, solo actualizamos el valor normal
    //   const updatedData = { ...userData, [name]: newValue };
    //   setUserData(updatedData);
    // }
    if (
      name === "webSearch" ||
      name === "dallEImageGeneration" ||
      name === "facturaGPTCodeInterpretor"
    ) {
      // Si el nombre es uno de los valores especiales, actualizamos el arreglo Capabilities
      const updatedData = {
        ...localAgent,
        Capabilities: [
          ...localAgent.Capabilities,
          { [name]: newValue }, // Agregar el nombre como clave y el valor como el valor
        ],
        [name]: newValue, // Actualizamos el nombre en el estado
      };
      console.log('actualizando agente', updatedData)
      setLocalAgent(updatedData);
    } else {
      // Si no es uno de esos valores especiales, solo actualizamos el valor normal
      const updatedData = { ...localAgent, [name]: newValue };
      console.log('actualizando agente', updatedData)
      setLocalAgent(updatedData);
    }
  };
  // const handleSelectLanguage = (selectedLanguage) => {
  //   console.log(selectedLanguage);
  //   setlanguage(selectedLanguage);
  //   setUserData((prevUserData) => ({
  //     ...prevUserData,
  //     selectedLanguage: selectedLanguage, // Solo actualiza el valor de 'text'
  //   }));
  // };
  const handleSelectLanguage = (selectedLanguage) => {
    console.log(selectedLanguage);
    setlanguage(selectedLanguage);
    setLocalAgent((prevUserData) => ({
      ...prevUserData,
      selectedLanguage: selectedLanguage, // Solo actualiza el valor de 'text'
    }));
  };
  console.log(userData);

  const handleEnterPress = () => {
    if (tempInstruction.trim() !== "") {
      // Verifica si la instrucción ya existe en userData.instructions
      const instructionExists =
        localAgent.instructions?.includes(tempInstruction);
      // userData.instructions?.includes(tempInstruction);

      if (!instructionExists) {
        // setUserData((prev) => ({
        //   ...prev,
        //   instructions: [...(prev.instructions || []), tempInstruction], // Agrega la instrucción al array
        // }));
        setLocalAgent((prev) => ({
          ...prev,
          instructions: [...(prev.instructions || []), tempInstruction], // Agrega la instrucción al array
        }));
      }
      setTempInstruction(""); // Limpiar el estado temporal después de agregar la instrucción
    }
  };
  const handleModelChange = (selectedModel) => {
    // setUserData((prevUserData) => ({
    //   ...prevUserData,
    //   aiModel: selectedModel, // Actualiza el modelo de IA en userData
    // }));
    setLocalAgent((prevUserData) => ({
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

  const handleSendMessage = async (text = false, agent, file) => {
    if (agent == "" || agent == undefined) {
      setShowCorporativeModal(true);
      setCorporativeTitle(t("itIsNecessarySelectAgent"));
      setCorporativeMessage(t("selectAgentToEnableMessage"));

      return;
    }
    try {
      setIsLoadBot(true);

      if (text) {
        setMessages([
          ...messages,
          {
            text: text,
            type: "me",
            agent: agent,
            fileName: file?.name,
            fileType: file?.type,
          },
        ]);
        setInputValue("");
      }

      // const chatId = user._id.split('_').pop()
      const userStorage = localStorage.getItem("user");
      const userJson = JSON.parse(userStorage);
      const token = userJson.accessToken;

      await fetch(`${apiUrl}/api/chat/${chatAgentId}/messages`, {
        method: "POST",
        body: JSON.stringify({
          text: text, // Manteniendo la variable text
          agent: agent.name, // Agregando la variable agent
          typeChat: "agentConfiguration",
          file: file,
          tone: agent.tone,
          answer: agent.answer,
          description: agent.description,
          language: user?.language,

        }),
        headers: {
          "Content-Type": "application/octet-stream",
          Authorization: `Bearer ${token}`,
        },
      }).then((response) => {
        setIsLoadBot(false);

        if (response.ok) {
          const reader = response.body.getReader();
          const decoder = new TextDecoder();
          let accumulatedChunks = "";
          let accumulatedText = "";

          const insertMessageBot = ({
            text,
            isGraph = false,
            isApi = false,
          }) => {
            setMessages((prevMessages) => {
              const newMessages = [...prevMessages];
              // console.log('eeee', text)
              accumulatedText += text;

              if (
                newMessages.length > 0 &&
                newMessages[newMessages.length - 1].type === "bot"
              ) {
                newMessages[newMessages.length - 1].text = accumulatedText;
                newMessages[newMessages.length - 1].isGraph = isGraph;
                newMessages[newMessages.length - 1].isApi = isApi;
              } else {
                newMessages.push({
                  // text: content,
                  text: accumulatedText,
                  type: "bot",
                  isGraph: isGraph,
                  isApi: isApi,
                });
              }
              return newMessages;
            });
          };

          const processStream = async () => {
            while (true) {
              const { done, value } = await reader.read();
              if (done) break;

              const chunk = decoder.decode(value, { stream: true });
              accumulatedChunks += chunk;

              let lines = accumulatedChunks.split("\n");
              accumulatedChunks = lines.pop();

              for (const line of lines) {
                if (line.trim()) {
                  try {
                    const chunk = JSON.parse(line);
                    // const text = chunk.data.text;
                    const { text, type } = chunk.data;
                    console.log("data", chunk);

                    // Verificar si es un gráfico
                    if (type === "graph") {
                      console.log("chunk type", text, type);
                      const mermaidCode = `pie
                      title ${text.title || "Distribución"}
                  ${text.slices
                          .map(
                            (slice) =>
                              `    "${slice.name || slice.label}" : ${slice.value || slice.count}`
                          )
                          .join("\n")}`;

                      console.log("Mermaid code generado:", mermaidCode); // Para depurar

                      // Crear un ID único para el div del gráfico
                      const graphId = `mermaid-${Date.now()}`;

                      try {
                        // Renderizar el gráfico
                        const { svg } = await mermaid.render(
                          graphId,
                          mermaidCode
                        );
                        insertMessageBot({
                          text: `<div class="${styles.mermaidGraph}">${svg}</div>`,
                          isGraph: true,
                        });
                      } catch (mermaidError) {
                        console.error(
                          "Error renderizando gráfico:",
                          mermaidError
                        );
                        console.log("Código Mermaid:", mermaidCode);
                        insertMessageBot({
                          text: `Error en el gráfico`,
                        });
                      }
                    } else if (type === "api") {
                      insertMessageBot({ text, isApi: true });
                    } else {
                      // Mensaje normal de texto
                      insertMessageBot({ text });
                    }
                  } catch (error) {
                    console.error("Failed to parse JSON:", error);
                  }
                }
              }
            }
          };
          processStream()
            .then(() => { })
            .catch(console.error);
        }
      });
    } catch (error) {
      console.log("error handleSendMessage", error);
    }
  };
  const handleChat = (action) => {
    if (action.id == 0) {
      navigate(`/admin/panel`);
    } else if (action.id == 1) {
      navigate(`/admin/home`);
    } else if (action.id == 5) {
      navigate(`/contact`);
    } else if (!action.id) {
      // handleSendMessage(action.text, userData, action.file);
      handleSendMessage(action.text, localAgent, action.file);
    };
  }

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
    // console.log(userData.name);
    // if (userData.name == "" || userData.name == undefined) {
    //   setShowCorporativeModal(true);
    //   setCorporativeTitle(t("nameIsRequiredForAgent"));
    //   setCorporativeMessage(t("enterValidName"));

    //   return;
    // }
    console.log('localAgentlocalAgent', localAgent)
    if (localAgent.name == "" || localAgent.name == undefined) {
      setShowCorporativeModal(true);
      setCorporativeTitle(t("nameIsRequiredForAgent"));
      setCorporativeMessage(t("enterValidName"));

      return;
    }
    // const updatedUserData = {
    //   ...userData,
    //   Capabilities: [tempCapabilities],
    //   chatId: chatAgentId,
    // };
    const updatedUserData = {
      ...localAgent,
      Capabilities: [tempCapabilities],
      chatId: chatAgentId,
    };

    if (localAgentId) {
      // await updateAgent(idSelectedAgent, userData )
      await dispatch(
        updateAgent({ agentId: localAgentId, agentData: updatedUserData })
      );
      console.log('esta entrando en el primer iffffffffffffffffffffffffff')
      console.log(fatherNewAgent)
      // setShowNewAgent ? setShowNewAgent(false): fatherNewAgent === 'chat' ? navigate(`/admin/chat`):navigate(`/admin/chat/${id}`)
    } else {

      console.log('creando con esta informacion: ', updatedUserData)
      const responseCreateAgent = await dispatch(createAgent({ userData: updatedUserData }));
      console.log('responseCreateAgentresponseCreateAgent', responseCreateAgent)
      // setSelectedAgent && setSelectedAgent({
      //   _id: responseCreateAgent?.payload?.agent._id,
      //   img: responseCreateAgent?.payload?.agent.img,
      //   name: responseCreateAgent?.payload?.agent.name,
      //   pinned: responseCreateAgent?.payload?.agent.pinned,
      //   instructions: responseCreateAgent?.payload?.agent.instructions,
      // });

      // setLocalAgentId(responseCreateAgent?.payload?.agent._id,)
      dispatch(setSelectedAgentSlice({
        _id: responseCreateAgent?.payload?.agent._id,
        img: responseCreateAgent?.payload?.agent.img,
        name: responseCreateAgent?.payload?.agent.name,
        pinned: responseCreateAgent?.payload?.agent.pinned,
        instructions: responseCreateAgent?.payload?.agent.instructions,
      }))
      navigate(`/admin/chat/${responseCreateAgent.payload.agent._id}`)
    }
    dispatch(getAgents({}));
  };

  useEffect(() => {
    if (localAgentId) {
      const fetchAgentData = async () => {
        console.log("editando");

        dispatch(getAgentById({ localAgentId, setUserData, setlanguage }));

        const responseImage = await dispatch(getImagesAgents({ agentIds: localAgentId }));
        console.log('responseImage', responseImage.payload.images[0].image);

        const agentImage = responseImage.payload.images[0].image;

        if (agentImage) {
          // setUserData((prevData) => ({
          //   ...prevData,
          //   image: agentImage, // Actualiza el campo image con la imagen obtenida
          // }));
          setLocalAgent((prevData) => ({
            ...prevData,
            image: agentImage, // Actualiza el campo image con la imagen obtenida
          }));
        }
      };

      fetchAgentData(); // Llama la función async
    }
  },
    // [localAgentId, userData._id]
    [localAgentId, localAgent._id]
  );
  // Solo se ejecuta cuando idSelectedAgent cambia
  const { userAutomations } = useSelector((state) => state.automate);

  const filteredData = userAutomations.filter((item) => {
    // if (selectedType === "all") return true;
    // if (selectedType === "input") return item.inputType;
    // if (selectedType === "output") return !item.inputType;
    return true;
  });

  const handleConnectApp = (app) => {
    // setUserData((prevUserData) => ({
    //   ...prevUserData,
    //   connectedApps: [...(prevUserData.connectedApps || []), app], // Agrega la aplicación conectada
    // }));
    setLocalAgent((prevUserData) => ({
      ...prevUserData,
      connectedApps: [...(prevUserData.connectedApps || []), app], // Agrega la aplicación conectada
    }));
  };
  const [editLanguage, setEditLanguage] = useState(false);
  const [editCode, setEditCode] = useState(false);
  const [editInstructions, setEditInstructions] = useState(false);
  const [editAIModel, setEditAIModel] = useState(false);
  const { currentChat, loading } = useSelector((state) => state.chat);
  useEffect(() => {
    // console.log("buscando chat por el nombre:", userData.name);
    const search = async () => {
      // const res = await dispatch(getChatAgents({ agentName: userData.name }));
      const res = await dispatch(getChatAgents({ agentName: localAgent.name }));
      console.log("resultados de la busqueda del chat", res);
      setMessages(res.payload.messages || []);
    };
    search();
  },
    // [userData]
    [localAgent]
  );

  useEffect(() => {
    console.log("currentChat!1", currentChat);
    if (currentChat.messages.length > 0) {
      setMessages(currentChat.messages);
    } else {
      setMessages([]);
    }
  }, [currentChat]);

  const handleDelete = async () => {
    await dispatch(
      deleteAgent({
        // agentId: userData._id,
        agentId: localAgent._id,
      })
    );

    setShowNewAgent ? setShowNewAgent(false) :
      fatherNewAgent === 'chat' ? navigate(`/admin/chat`) : navigate(`/admin/chat/${id}`)
    setSelectedAgent && setSelectedAgent(null)
    dispatch(getAgents({}))
  };

  const handleRestart = async () => {
    await dispatch(
      deleteChatAgent({
        // name: userData.name,
        name: localAgent.name,
      })
    );
    setMessages([]);
    // setShowNewAgent(false)
    // setSelectedAgent(null)
    dispatch(getAgents({}));
  };
  console.log("agenteeeeee", userData);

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


  const verifyCode = () => {
    console.log("verificando");

    const foundItem = dataCodes.find((item) => item.code === inputCode);

    if (foundItem) {
      console.log("Objeto encontrado:", foundItem);
      setLocalAgent((prev) => ({
        ...prev,
        inputCode: foundItem,
      }));
      setSearchStatus("success");
    } else {
      console.log("No se encontró ningún objeto con ese código.");
      setLocalAgent((prev) => ({
        ...prev,
        inputCode: null,
      }));
      setSearchStatus("error");
    }
  };

  const [initialAgent, setInitialAgent] = useState(null);
  const [hasAgentChanged, setHasAgentChanged] = useState(false);
  // Guarda el valor inicial solo cuando localAgent cambia por primera vez (o si quieres resetear)
  // Guarda el agente inicial una sola vez cuando llega por primera vez
  useEffect(() => {
    if (localAgent?.name && !initialAgent) {
      console.log('Estableciendo initialAgent con', localAgent);
      setInitialAgent(localAgent);
    }
  }, [localAgent, initialAgent]);

  // Compara cambios solo si initialAgent ya fue seteado
  useEffect(() => {
    if (initialAgent && localAgent) {
      const hasChanged = JSON.stringify(localAgent) !== JSON.stringify(initialAgent);
      setHasAgentChanged(hasChanged);
      console.log('JSON.stringify(localAgent)', JSON.stringify(localAgent))
      console.log('JSON.stringify(initialAgent)', JSON.stringify(initialAgent))
      console.log(hasChanged ? 'hay cambios' : 'no hay cambios');
    }
  }, [localAgent, initialAgent]);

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
    <div>
    
      <div className={styles.NewAgentContainer}>
       
        {/* Columna derecha */}
        <div className={styles.infoAgentSection}>    
          {/* antiguo */}
          <div>
            <div className={styles.agentOptions}>
              {messages.length > 0 && localAgentId && (
                <div className={styles.restartContact} onClick={handleRestart}>
                  {/* <RedTrash className={styles.icon} /> */}
                  {t("restartChat")}
                </div>
              )}
              {localAgentId && (
                <div className={styles.deleteContact} onClick={handleDelete}>
                  <RedTrash className={styles.icon} /> {t("deleteAgent")}
                </div>
              )}
            </div>

            <div className={styles.NewAgentContainer}>
              <div className={styles.infoAgentSection}>
                <div className={styles.newAgentSection}>
                  <div
                    className={`
                    ${styles.typeContact}

                      `}
                  >
                    <button
                      className={localAgent.type == "public" && styles.selected}
                      onClick={() =>
                        setLocalAgent((prev) => ({ ...prev, type: "public" }))
                      }
                      type="button"
                    // disabled={!inputsEditing.name}
                    >
                      {t("public")}
                    </button>
                    <button
                      className={localAgent.type == "private" && styles.selected}
                      onClick={() =>
                        setLocalAgent((prev) => ({ ...prev, type: "private" }))
                      }
                      type="button"
                    // disabled={!inputsEditing.name}
                    >
                      {t("private")}
                    </button>
                    <button
                      className={localAgent.type == "key" && styles.selected}
                      onClick={() =>
                        setLocalAgent((prev) => ({ ...prev, type: "key" }))
                      }
                      type="button"
                    // disabled={!inputsEditing.name}
                    >
                      {t("key")}
                    </button>


                  </div>
                  <EditableInput
                    label={t("name")}
                    // value={userData.name}
                    value={localAgent.name}
                    name="name"
                    onSave={handleChange}
                    placeholder={t("nameYourGpt")}
                  />
                  <EditableInput
                    label={t("description")}
                    // value={userData.description}
                    value={localAgent.description}
                    name="description"
                    isTextarea={true}
                    onSave={handleChange}
                    placeholder={t("addShortDescription")}
                  />
                  <div className={styles.sectionContainer}>
                    <div className={styles.headerSectionOption}>
                      <p>{t("language")}</p>
                      <Button
                        type="button"
                        action={() => setEditLanguage((prev) => !prev)}
                      >
                        {editLanguage ? t("save") : t("edit")}
                      </Button>
                    </div>
                    <DropdownFlags
                      selectedCountry={language}
                      setSelectedCountry={handleSelectLanguage}
                      textMode={true}
                      type="language"
                      editing={editLanguage}
                      customStyles={{
                        minHeight: "21px",
                        padding: "8px 0",
                      }}
                    />
                  </div>

                  <div className={styles.sectionContainer}>
                    <div className={styles.headerSectionOption}>
                      <p>{t("instructions")}</p>
                      <Button
                        type="button"
                        action={() => setEditInstructions((prev) => !prev)}
                      >
                        {editInstructions ? t("save") : t("edit")}
                      </Button>
                    </div>
                    <div
                      className={`${styles.instructionsWrapper} ${!editInstructions && styles.instructionsWrapperDisabled}`}
                    >
                      <textarea
                        value={tempInstruction}
                        onChange={(e) => setTempInstruction(e.target.value)} // Actualiza el estado temporal
                        placeholder={t("whatDoesThisGpt")}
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
                        {/* {userData?.instructions &&
                    userData?.instructions.map((instruction, index) => (
                      <div key={index} className={styles.instructionTag}>
                        {instruction}
                      </div>
                    ))} */}
                        {localAgent?.instructions &&
                          localAgent?.instructions.map((instruction, index) => (
                            <div key={index} className={styles.instructionTag}>
                              {instruction}
                            </div>
                          ))}
                      </div>
                    </div>
                  </div>

                  <div>
                    <div className={styles.headerSectionOption}>
                      <p>{t("aiModel")}</p>

                      <Button
                        type="button"
                        action={() => setEditAIModel((prev) => !prev)}
                      >
                        {editAIModel ? t("save") : t("edit")}
                      </Button>
                    </div>


                    {localAgent.aiModel === true ? (
                      ""
                    ) : (
                      <>
                        {Array.isArray(localAgent?.aiModel) && localAgent.aiModel.length >= 1 && (
                          <div className={styles.flagsAiModelContainer}>
                            {localAgent?.aiModel && localAgent.aiModel.map((ai) => (
                              <div className={styles.flagsAiModel}>
                                {ai}
                                <DeleteButton
                                  disabled={!editAIModel}
                                  action={() => {
                                    if (!editAIModel) return;
                                    setLocalAgent((prev) => {
                                      const currentModels = Array.isArray(
                                        prev.aiModel
                                      )
                                        ? prev.aiModel
                                        : [];

                                      // Si la opción no está, no hacer nada
                                      if (!currentModels.includes(ai)) return prev;

                                      return {
                                        ...prev,
                                        aiModel: currentModels.filter(
                                          (model) => model !== ai
                                        ), // quitamos la opción
                                      };
                                    });
                                  }}
                                />
                              </div>
                            ))}
                          </div>
                        )}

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
                          textStyles={{
                            color: "#757575",
                            fontSize: "14px",
                            fontWeight: "400",
                            fontFamily: "Inter, sans-serif",
                          }}
                          placeholder={t("selectAModel")}
                          selectedOption={localAgent?.aiModel}
                          setSelectedOption={(option) => {
                            setLocalAgent((prev) => {
                              const currentModels = Array.isArray(prev.aiModel)
                                ? prev.aiModel
                                : [];

                              if (currentModels.includes(option)) return prev;

                              return {
                                ...prev,
                                aiModel: [...currentModels, option],
                              };
                            });
                          }}
                          CustomDropdownOptionStyles={styles.padding}
                          AIModels={true}
                          editable={editAIModel}
                          setSelectedColor={() => console.log("hola")}
                        // textStyles={{
                        //   fontWeight: 300,
                        //   color: "#1E0045",
                        // }}
                        />
                      </>
                    )}
                    <CheckboxWithText
                      state={localAgent.aiModel === true}
                      disabled={!editAIModel}
                      setState={(checked) =>
                        setLocalAgent((prev) => ({
                          ...prev,
                          aiModel: checked,
                        }))
                      }
                      text={t("selectAllAimodels")}
                    />
                  </div>
                  <div>
                    <p>{t("instructions")}</p>
                    {/* {userData?.instructions && (
                <div className={styles.instructionsWrapper}>
                  {userData?.instructions.map((instruction, index) => (
                    <div key={index}>{instruction}</div>
                  ))}
                </div>
              )} */}
                    {localAgent?.instructions && (
                      <div className={styles.instructionsWrapper}>
                        {localAgent?.instructions.map((instruction, index) => (
                          <div key={index}>{instruction}</div>
                        ))}
                      </div>
                    )}
                  </div>
                  <div className={styles.sectionContainer}>
                    <div className={styles.headerSectionOption}>
                      <p>{t("editCode")}</p>

                      <Button
                        type="button"
                        action={() => {
                          setEditCode((prev) => !prev);

                          if (editCode) {
                            verifyCode();
                          }
                        }}
                      >
                        {editCode ? t("verify") : t("edit")}
                      </Button>
                    </div>

                    <input
                      type="text"
                      value={inputCode}
                      onChange={(e) => setInputCode(e.target.value)}
                      onKeyDown={(e) => {
                        if (e.key === "Enter" && editCode) {
                          verifyCode();
                        }
                      }}
                      disabled={!editCode}
                      style={{ marginRight: "8px" }}
                    />

                    {/* Mensajes de resultado */}
                    {searchStatus === "success" && (
                      <p style={{ color: "green" }}>{t('codeFounded')}</p>
                    )}
                    {searchStatus === "error" && (
                      <p style={{ color: "red" }}>{t('codeNotFounded')}</p>
                    )}

                    {/* Información del código si fue encontrado */}
                    {userData?.inputCode && (
                      <div>
                        <p><strong>{t('code')}:</strong> {userData.inputCode.code}</p>
                        <p><strong>{t('title')}:</strong> {userData.inputCode.title}</p>
                        <p><strong>{t('description')}:</strong> {userData.inputCode.description}</p>
                      </div>
                    )}
                  </div>
                  <div>
                    <div>
                      <p>{t("tone")} (1-5)</p>
                      <div className={styles.rowQuantity}>
                        <button
                          onClick={(e) => {
                            // console.log(userData.tone); // Verifica qué tipo de dato es

                            // const toneNumber = Number(userData.tone); // Asegura que sea un número
                            const toneNumber = Number(localAgent.tone); // Asegura que sea un número

                            if (toneNumber <= 5 && toneNumber > 0) {
                              handleChange({
                                name: "tone",
                                newValue: toneNumber - 1, // Suma en vez de concatenar
                              });
                            }
                          }}
                        >
                          {" "}
                          <MoreCasualGreenIcon /> {t("moreCasual")}
                        </button>
                        <input
                          type="number"
                          min={1}
                          max={5}
                          // value={userData.tone || 1}
                          value={localAgent.tone || 1}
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
                            // console.log(userData.tone); // Verifica qué tipo de dato es
                            console.log(userData); // Verifica qué tipo de dato es

                            // const toneNumber = Number(userData.tone); // Asegura que sea un número
                            const toneNumber = Number(localAgent.tone); // Asegura que sea un número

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
                          <MoreFormalGreenIcon /> {t("moreFormal")}
                        </button>
                      </div>
                    </div>
                    <div>
                      <p>{t("answer")} (1-5)</p>
                      <div className={styles.rowQuantity}>
                        <button
                          onClick={(e) => {
                            // console.log(userData.answer); // Verifica qué tipo de dato es

                            // const answerNumber = Number(userData.answer); // Asegura que sea un número
                            const answerNumber = Number(localAgent.answer); // Asegura que sea un número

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
                          <ResumeGreenIcon /> {t("resume")}
                        </button>
                        <input
                          type="number"
                          min={1}
                          max={5}
                          // value={userData.answer || 1}
                          value={localAgent.answer || 1}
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
                            // console.log(userData.answer); // Verifica qué tipo de dato es

                            // const answerNumber = Number(userData.answer); // Asegura que sea un número
                            const answerNumber = Number(localAgent.answer); // Asegura que sea un número

                            if (answerNumber < 5 && answerNumber >= 0) {
                              console.log("incrementando");

                              handleChange({
                                name: "answer",
                                newValue: answerNumber + 1, // Suma en vez de concatenar
                              });
                            }
                          }}
                        >
                          <DetailGreenIcon /> {t("detail")}
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
                {/* <ScheduledResponses setUserData={setUserData} userData={userData}/> */}
                <ScheduledResponses setUserData={setLocalAgent} userData={localAgent} />

                <div className={styles.newAgentSection}>
                  <div className={styles.rowHeaderCapacities}>
                    <p>{t("capabilities")}</p>
                    <span>{t("comingSoon")}</span>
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
                        <span>{t("webSearch")}</span>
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
                        <span>{t("dalleImageGeneration")}</span>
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
                        <span>{t("facturaGptCodeInterpreter")}</span>
                      </div>
                    </div>

                    <Button
                      type="white"
                      headerStyle={{
                        borderRadius: "999px",
                        width: "fit-content",
                        margin: "10px 0px",
                      }}
                      disabledOption={true}
                    >
                      <ConnectedAppsSettingIcon />
                      {t("connectedApps")}
                    </Button>
                    {/* <div className={styles.automates}>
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
                          <p>{t("tokenId")}</p>{" "}
                        </div>
                      </div>
                      {!isConnected ? (
                        <Button
                          headerStyle={{ fontSize: "9px", padding: "4px 2px" }}
                          action={() => handleConnectApp(filteredAutomation)}
                          disabledOption={true}
                        >
                          {t("conect")}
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
                          {t("added")}
                        </Button>
                      )}
                    </div>
                  );
                })}
              </div> */}

                    <div className={styles.Knowledge}>
                      <p>{t("knowledge")}</p>
                      <span>{t("ifYouUplaodFiles")}</span>
                    </div>
                    <Button
                      type="white"
                      headerStyle={{ borderRadius: "999px", width: "fit-content" }}
                      disabledOption={true}
                    >
                      {t("uploadFiles")}
                    </Button>
                  </div>
                </div>
              </div>
              {/* <div className={styles.chatSection}>
                <ChatBody
                  handleChat={handleChat}
                  messages={messages}
                  inputValue={inputValue}
                  setInputValue={setInputValue}
                  isTokenValid={isTokenValid}
                  isAgentPopup={true}
                  // userData={userData}
                  userData={localAgent}
                  isAgentModal={true}
                />
              </div> */}
            </div>

            {showCorporativeModal && (
              <CorporativeModalText
                title={corporativeTitle}
                message={corporativeMessage}
                setState={setShowCorporativeModal}
              />
            )}
          </div>
        </div>
      </div>

    </div>
  );
};

export default Formulario
