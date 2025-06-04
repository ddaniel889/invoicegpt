import React, { useState, useEffect } from "react";
import { apiUrl } from "../../../../apiBackend";
import HeaderCard from "../HeaderCard/HeaderCard";
import dataCodes from "./codes.json";
import Button from "../Button/Button";
import EditableInput from "../AccountSettings/EditableInput/EditableInput";
import DropdownFlags from "../GeneralSettings/components/DropdownFlags/DropdownFlags";
import ModalBlackBgTemplate from "../ModalBlackBgTemplate/ModalBlackBgTemplate";
import styles from "./NewAgentComponent.module.css";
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
import Formulario from "./Formulario";
import Title from "./Ttitle";
import Tab from "./Tab";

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


  const valueToPercentage = (value) => {
    return ((value - 1) / 4) * 100; // (valor-1) / (max-min) * 100
  };

  const percentageToValue = (percentage) => {
    return Math.round((percentage / 100) * 4) + 1; // (porcentaje/100) * (max-min) + min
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
        <Button type="white" action={handleExit}>
          {t("cancel")}
        </Button>
        {(!localAgentId || (localAgentId && hasAgentChanged)) && (
          <Button action={handleSaveOrUpdate}>
            {localAgentId ? t("update") : t("save")}
          </Button>
        )}
      </HeaderCard>

      <div className={styles.NewAgentContainer}>
        {/* Columna izquierda */}
        <div className={styles.ProfileImageContainer}>
          <Button action={() => { }} type="white" headerStyle={{ width: "100%" }}>
            <PlayIcon width={18} height={18} style={{ color: "#B0B0B0" }} />
            <span style={{ fontSize: '14px' }}>Probar agente</span>
          </Button>

          <ItemNavigation items={[
            { id: "contactIdentification", label: 'Información General' },
            { id: "billingDetails", label: 'Instrucciones' },
            { id: "temperature", label: 'Temperatura' },
          ]} />

          <Button
            action={() => { }}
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

          {/* <ParametersLabel
            parameters={contactData.parameters}
            setContactDataInputs={setContactData}
            editingIndices={editingIndices}
            setEditingIndices={setEditingIndices}
            showCreateParameter={showCreateParameter}
            setShowCreateParameter={setShowCreateParameter}
          /> */}
        </div>

        {/* Columna derecha */}
        <div className={styles.infoAgentSection}>
          {/* Imagen del agente */}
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

            {/* Tipo de agente */}
            <div className={styles.content}>
              <div className={`${styles.typeContact}`}>
                <Tab
                  className={localAgent.type == "public" && styles.selected}
                  setLocalAgent={() =>
                    setLocalAgent((prev) => ({ ...prev, type: "public" }))
                  }
                  title={t("public")}
                />

                <Tab
                  className={localAgent.type == "private" && styles.selected}
                  setLocalAgent={() =>
                    setLocalAgent((prev) => ({ ...prev, type: "private" }))
                  }
                  title={t("private")}
                />

                <Tab
                  className={localAgent.type == "key" && styles.selected}
                  setLocalAgent={() =>
                    setLocalAgent((prev) => ({ ...prev, type: "key" }))
                  }
                  title={t("key")}
                />
              </div>

              {/* Seleccionar tipo de archivo */}
              <div className={styles.newAgentSection}>
                <CustomDropdown
                  placeholder={"Categoría"}
                  options={fileTypes}
                  selectedOption={selectedTypes}
                  height="31px"
                  textStyles={{
                    display: "flex",
                    fontWeight: 300,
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

          {/* Información General */}
          <Title value="Información General" />
          <div className={styles.newAgentSection}>

            <InputWithTitle
              value={localAgent.name}
              onChange={(e) => handleChange({name:'name',newValue:e.target.value})}
              bgColor="#F4F4F4"
              titleColor="#18181B"
              placeholder={"Name your GPT"}
              textStyles={{
                display: "flex",
                gap: "5px",
                fontWeight: 500,
                color: "#3d3c42",
                marginLeft: "6px",
                userSelect: "none",
              }}
              inputHeight="31px"
              title="Name"
            />

            <InputWithTitle
              value={localAgent.description}
              onSave={handleChange}
              bgColor="#F4F4F4"
              titleColor="#18181B"
              placeholder={"Add a short description about what this GPT does"}
              textStyles={{
                display: "flex",
                gap: "5px",
                fontWeight: 500,
                color: "#3d3c42",
                marginLeft: "6px",
                userSelect: "none",
              }}
              inputHeight="31px"
              title="Description"
            />

            <InputWithTitle
              bgColor="#F4F4F4"
              titleColor="#18181B"
              placeholder={"Add #short code"}
              textStyles={{
                display: "flex",
                gap: "5px",
                fontWeight: 500,
                color: "#3d3c42",
                marginLeft: "6px",
                userSelect: "none",
              }}
              inputHeight="31px"
              title="# Subir documentación"
            />

            <p className={styles.subTitle}>AI Model</p>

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

            <CustomDropdown
              placeholder={t("selectAModel")}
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
              selectedOption={localAgent?.aiModel}
              height="31px"
              textStyles={{
                display: "flex",
                fontWeight: 300,
                marginLeft: "6px",
                userSelect: "none",
              }}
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
            />
          </div>

          {/* Instrucciones */}
          <Title value="Instrucciones" />
          <div className={styles.newAgentSection}>

            <div className={styles.listAgents}>
              {
                AgentTypes.map((agentType, index) => (
                  <Button
                    key={index}
                    action={() => { }}
                    type="white"
                    headerStyle={{
                      borderRadius: "100px",
                      width: "fit-content",
                      fontSize: "12px",
                      padding: "5px",
                      fontWeight: 400,
                    }}
                  >
                    {agentType.name}
                  </Button>
                ))
              }
            </div>

            <EditableInput
              // value={userData.description}
              value={localAgent.description}
              name="description"
              isTextarea={true}
              onSave={handleChange}
              placeholder={t("addShortDescription")}
            />
          </div>

          {/* Temperatura */}
          <Title value="Temperatura" />
          <div className={styles.newAgentSection}>
            <p className={styles.subTitle}>Tono (1-5)</p>
            <div style={{ display: "flex", gap: "10px", alignItems: "center" }}>
              <Button
                action={() => {
                  const newValue = Math.max(1, (localAgent.tone || 1) - 1); // Asegurar mínimo 1
                  handleChange({
                    name: "tone",
                    newValue: newValue,
                  });
                }}
                type="border"
                headerStyle={{
                  flexBasis: "120px", // o cualquier ancho que desees
                  flexShrink: 0,
                  fontSize: "12px",
                }}
              >
                <MoreCasualGreenIcon /> {t("moreCasual")}
              </Button>

              <div style={{ flex: 1, height: "20px" }}>
                <VolumeSlider
                  value={valueToPercentage(localAgent.tone || 1)}
                  onChange={(percentage) => {
                    const newValue = percentageToValue(percentage); // Convertir 0-100% a 1-5
                    handleChange({
                      name: "tone",
                      newValue: newValue,
                    });
                  }}
                />
              </div>

              <Button
                action={() => {
                  const newValue = Math.min(5, (localAgent.tone || 1) + 1); // Asegurar máximo 5
                  handleChange({
                    name: "tone",
                    newValue: newValue,
                  });
                }}
                type="border"
                headerStyle={{
                  flexBasis: "120px",
                  flexShrink: 0,
                  fontSize: "12px",
                }}
              >
                <MoreFormalGreenIcon /> {t("moreFormal")}
              </Button>
            </div>

            <p className={styles.subTitle}>Respuesta (1-5)</p>
            <div style={{ display: "flex", gap: "10px", alignItems: "center" }}>
              <Button
                action={() => {
                  const newValue = Math.max(1, (localAgent.answer || 1) - 1); // Asegurar mínimo 1
                  handleChange({
                    name: "answer",
                    newValue: newValue,
                  });
                }}
                type="border"
                headerStyle={{
                  flexBasis: "120px",
                  flexShrink: 0,
                  fontSize: "12px",
                }}
              >
                <ResumeGreenIcon /> {t("resume")}
              </Button>

              <div style={{
                flex: 1,
                height: "20px",
              }}>
                <VolumeSlider
                  value={valueToPercentage(localAgent.answer || 1)}
                  onChange={(percentage) => {
                    const newValue = percentageToValue(percentage); // Convertir 0-100% a 1-5
                    handleChange({
                      name: "answer",
                      newValue: newValue,
                    });
                  }}
                />
              </div>

              <Button
                action={() => {
                  const newValue = Math.min(5, (localAgent.answer || 1) + 1); // Asegurar máximo 5
                  handleChange({
                    name: "answer",
                    newValue: newValue,
                  });
                }}
                type="border"
                headerStyle={{
                  flexBasis: "120px", // o cualquier ancho que desees
                  flexShrink: 0,
                  fontSize: "12px",
                }}
              >
                <DetailGreenIcon /> {t("detail")}
              </Button>
            </div>
          </div>

          {/* Respuestas programadas */}
          <ScheduledResponses setUserData={setLocalAgent} userData={localAgent} />

          {/* Capacidades */}
          <Title value="Capacidades" />
          <div className={styles.newAgentSection}>
            <CheckboxWithText
              state={allFiles}
              setState={setAllFiles}
              text={"Usar los contactos registrados en facturaGPT"}
            />

            <CheckboxWithText
              state={allFiles}
              setState={setAllFiles}
              text={"Usar los documentos registrados en facturaGPT"}
            />

            <CheckboxWithText
              state={allFiles}
              setState={setAllFiles}
              text={"Usar los assets registrados en facturaGPT"}
            />

            <CheckboxWithText
              state={allFiles}
              setState={setAllFiles}
              text={"Utilizar el centro de ayuda integrado de FacturaGPT"}
            />

            <div className={styles.Knowledge}>
              <p className={styles.subTitle}>{t("knowledge")}</p>
              <span className={styles.span}>{t("ifYouUplaodFiles")}</span>
            </div>

            <Button
              type="white"
              headerStyle={{
                borderRadius: "999px",
                width: "fit-content",
                fontSize: "14px",
                fontWeight: 400,
                padding: "15px 15px",
              }}
            >
              <ConnectedAppsSettingIcon /> Connected apps
            </Button>
          </div>

          {/* antiguo */}
          {/* <Formulario
            setShowNewAgent={setShowNewAgent}
            idSelectedAgent={idSelectedAgent}
            setUserData={setUserData}
            userData={userData}
            chatAgentId={chatAgentId}
            setSelectedAgent={setSelectedAgent}
          /> */}
        </div>
      </div>

    </ModalBlackBgTemplate>
  );
};

export default NewAgentComponent
