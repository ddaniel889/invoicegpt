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
import { v4 as uuidv4 } from "uuid";
import ImageEmpty from "../../assets/ImageEmpty.svg";
import { ReactComponent as SearchGray } from "../../assets/searchGray.svg";
import { ReactComponent as ArrowDown } from "../../assets/arrowDownBold.svg";
import { ReactComponent as ConnectedAppsSettingIcon } from "../../assets/ConnectedAppsSettingIcon.svg";
import { ReactComponent as PlayIcon } from "../../assets/PlayIcon.svg";
import { ReactComponent as Pencil } from "../../assets/pencilEdit.svg";
import { ReactComponent as ClosedEyeIcon } from "../../assets/ClosedEyeIcon.svg";
import { ReactComponent as WorldIcon } from "../../assets/WorldIcon.svg";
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
  fetchByChat,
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
import SliderRangeControl, { SliderRangeControlWithoutButtons } from "./SliderRangeControl/SliderRangeControl";
import DeleteButton from "../DeleteButton/DeleteButton";
import OptionsSwitchComponent from "../OptionsSwichComponent/OptionsSwitchComponent";
import NavigationPopups from "../NavigationPopups/NavigationPopups";
import KnowledgeAndSkills from "./KnowledgeAndSkills/KnowledgeAndSkills";
import Instructions from "./Instructions/Instructions";
import { languageFlags } from "../../../../utils/flags";
import { getVariable } from "../../../../actions/user";
import AddDiscount from "../AddDiscount/AddDiscount";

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
  idSelectedAgent, //cambie todos los idSelectedAteng por localAgentId
  userData, // los cambie por localAgent
  setUserData, // los cambie por setLocalAgent
  chatAgentId,
  setSelectedAgent,
}) => {
  const data = AutomateDataComponent();
  const [t] = useTranslation("ChatView");
const [showTestAgent,setShowTestAgent] = useState(false)
  const [tempInstruction, setTempInstruction] = useState("");
  const [language, setlanguage] = useState("");
  const [filePayload, setFilePayload] = useState(null);
  const [inputCode, setInputCode] = useState("");
  const [discountState, setDiscountState] = useState(false);
  const [isAnimatingModal, setIsAnimatingModal] = useState(false);
  const [retention, setRetention] = useState(false);
  const { user } = useSelector((state) => state.user);
  const dispatch = useDispatch();
  const [isLoadBot, setIsLoadBot] = useState(false);
  const { id } = useParams();
  const [localAgentId, setLocalAgentId] = useState(idSelectedAgent);
  const [localAgent, setLocalAgent] = useState(
    userData
      ? userData
      : {
          Capabilities: [],
          pinned: false,
          tone: 50,
          answer: 50,
          workspaces:[],
          type:"private",
          typePay:"singlePayment"
        }
  );
  const { agents, fatherNewAgent, idFatherNewAgent } = useSelector(
    (state) => state.agents
  );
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

  useEffect(() => {
    idSelectedAgent ? setLocalAgentId(idSelectedAgent) : setLocalAgentId(id);
    if (!agents.length > 0) {
      const fn = async () => {
        let agents = await dispatch(getAgents({}));
        agents.payload;

        if (
          agents.payload &&
          agents.payload.agents &&
          Array.isArray(agents.payload.agents)
        ) {
          if (idSelectedAgent || id) {
            const selectedAgent = idSelectedAgent
              ? agents.payload.agents.find(
                  (agent) => agent._id === idSelectedAgent
                )
              : agents.payload.agents.find((agent) => agent._id === id);

            if (selectedAgent) {
              setLocalAgent(selectedAgent);
            }
          }
        }
      };
      fn();
    }

    if (agents && agents.agents && Array.isArray(agents.agents)) {
      if (idSelectedAgent || id) {
        const selectedAgent = idSelectedAgent
          ? agents.agents.find((agent) => agent._id === idSelectedAgent)
          : agents.agents.find((agent) => agent._id === id);

        if (selectedAgent) {
          setLocalAgent(selectedAgent);
        }
      }
    }
  }, []);

  const [searchStatus, setSearchStatus] = useState(null);

  useEffect(() => {
if(localAgent._id ) {
  dispatch(fetchByChat({ chatId: localAgent._id }));
  console.log('obteniendo el chat')
}
}, [ dispatch,localAgent._id]);

  console.log('localAgent',localAgent)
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
      setLocalAgent(updatedData);
    } else {
      // Si no es uno de esos valores especiales, solo actualizamos el valor normal
      const updatedData = { ...localAgent, [name]: newValue };
      setLocalAgent(updatedData);
    }
  };

  const handleSelectLanguage = (selectedLanguage) => {
    setlanguage(selectedLanguage);
    setLocalAgent((prevUserData) => ({
      ...prevUserData,
      selectedLanguage: selectedLanguage, // Solo actualiza el valor de 'text'
    }));
  };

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

  const handleSendMessage = async (
    text = false,
    agentInfo,
    agentName,
    agentId,
    file,
    newChat
  ) => {
console.log('text',text)
console.log('agentInfo',agentInfo)
console.log('agentName',agentName)
    // if(true){
    //   const texto = new SpeechSynthesisUtterance("Hola, este es un ejemplo de texto a voz desde el navegador.");
    //   texto.lang = "es-ES"; // Español
    //   window.speechSynthesis.speak(texto);
    // }



    
    try {
      setIsLoadBot(true);
    console.log('enviando mensaje')
      if (text) {
        setMessages((prevMessages) => {
          const newMessages = [
            ...prevMessages,
            {
              text: text,
              type: "me",
              agent: agentName,
              fileName: file?.name,
              fileType: file?.type,
            },
          ];

          // Recalcular los mensajes agrupados aquí
          const groupedMessages = newMessages.reduce((acc, message) => {
            let date = new Date(message.timestamp);
            if (isNaN(date.getTime())) {
              date = new Date(); // Establecer la fecha a "Hoy" si es inválida
            }
            const dayKey = date.toDateString(); // Agrupa por día (e.g., "Fri Apr 11 2025")

            if (!acc[dayKey]) {
              acc[dayKey] = [];
            }
            acc[dayKey].push(message);
            return acc;
          }, {});


          return newMessages; // Devolver los nuevos mensajes
        });

        setInputValue("");
      }

      // const chatId = user._id.split('_').pop()
      const userStorage = localStorage.getItem("user");

      const userJson = JSON.parse(userStorage);
      const token = userJson.accessToken;
      const new_id = uuidv4();
      let selectedChat;
       selectedChat = new_id;
      // else selectedChat = chatId;

      // navigate(`/admin/chat/${agentId}/${selectedChat}`);

      if (newChat) {
        setIsLoadBot(false);
        setMessages("");
      } else {
        // action agent
        const frontendTime = Date.now();
        await fetch(`${apiUrl}/api/chat/${localAgent._id}/messages`, {
          method: "POST",
          body: JSON.stringify({
            text: text, // Manteniendo la variable text
            agent: agentName, // Agregando la variable agent
            tone: agentInfo.tone,
            answer: agentInfo.answer,
            description: agentInfo.description,
            file: file,
            language: user?.language,
            typeChat:'agentConfiguration'
            
            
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
              isAction = false,
            }) => {
              // if (newChat) setMessages("");
              // else {
              setMessages((prevMessages) => {
                const newMessages = [...prevMessages];

                if (isAction) {
                  accumulatedText = JSON.parse(text);
                } else {
                  accumulatedText += text;
                }

                if (
                  newMessages.length > 0 &&
                  newMessages[newMessages.length - 1].type === "bot"
                ) {
                  newMessages[newMessages.length - 1].text = accumulatedText;
                  newMessages[newMessages.length - 1].isGraph = isGraph;
                  newMessages[newMessages.length - 1].isApi = isApi;
                  newMessages[newMessages.length - 1].isAction = isAction;
                } else {
                  newMessages.push({
                    // text: content,
                    text: accumulatedText,
                    type: "bot",
                    isGraph: isGraph,
                    isApi: isApi,
                    isAction: isAction,
                  });
                }
                return newMessages;
              });
              // }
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

                      console.log('esta es la informacion del chunk',chunk)
                      const backendTime = chunk?.finishedAt;
                      const diff = frontendTime - backendTime;
                      // Verificar si es un
                      if (type === "graph") {
                        const mermaidCode = `pie
                      title ${text.title || "Distribución"}
                  ${text.slices
                            .map(
                              (slice) =>
                                `    "${slice.name || slice.label}" : ${slice.value || slice.count}`
                            )
                            .join("\n")}`;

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
                          insertMessageBot({
                            text: `Error en el gráfico`,
                          });
                        }
                      } else if (type === "api") {
                        insertMessageBot({ text, isApi: true });
                      } else if (type == "voice") {
                        accumulatedText = ""
                        insertMessageBot({ text, isVoice: true });
                        const texto = new SpeechSynthesisUtterance(text);
                        texto.lang = "es-ES";
                        window.speechSynthesis.speak(texto);
                      } else if (type == "action") {
                        accumulatedText = ""
                        insertMessageBot({ text, isAction: true });
                      } else if (type == "pause") {
                        accumulatedText = ""
                        setMessages((prevMessages) => {
                          const newMessages = [...prevMessages];
                          newMessages.push({ text: "parar el mensaje", type: "pause" });
                          return newMessages;
                        });
                        // insertMessageBot({ text, isPause: true });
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
      }
    } catch (error) {
      console.error("error handleSendMessage", error);
    }
  };

  const handleChat = (action) => {
  
      // handleSendMessage(action.text, userData, action.file);
      handleSendMessage(action.text, localAgent, localAgent.name,action.file);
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
      // setShowNewAgent ? setShowNewAgent(false): fatherNewAgent === 'chat' ? navigate(`/admin/chat`):navigate(`/admin/chat/${id}`)
    } else {
      const responseCreateAgent = await dispatch(
        createAgent({ userData: updatedUserData })
      );
      // setSelectedAgent && setSelectedAgent({
      //   _id: responseCreateAgent?.payload?.agent._id,
      //   img: responseCreateAgent?.payload?.agent.img,
      //   name: responseCreateAgent?.payload?.agent.name,
      //   pinned: responseCreateAgent?.payload?.agent.pinned,
      //   instructions: responseCreateAgent?.payload?.agent.instructions,
      // });

      // setLocalAgentId(responseCreateAgent?.payload?.agent._id,)
      dispatch(
        setSelectedAgentSlice({
          _id: responseCreateAgent?.payload?.agent._id,
          img: responseCreateAgent?.payload?.agent.img,
          name: responseCreateAgent?.payload?.agent.name,
          pinned: responseCreateAgent?.payload?.agent.pinned,
          instructions: responseCreateAgent?.payload?.agent.instructions,
        })
      );
      navigate(`/admin/chat/${responseCreateAgent.payload.agent._id}`);
    }
    dispatch(getAgents({}));
  };

  useEffect(
    () => {
      if (localAgentId) {
        const fetchAgentData = async () => {
          dispatch(getAgentById({ localAgentId, setUserData, setlanguage }));

          const responseImage = await dispatch(
            getImagesAgents({ agentIds: localAgentId })
          );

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
  useEffect(
    () => {
      const search = async () => {
        const res = await dispatch(
          getChatAgents({ agentName: localAgent.name })
        );
        console.log('esta es la busqueda de chat por agente',res)
        setMessages(res.payload.messages || []);
      };
      search();
    },
    // [userData]
    [localAgent]
  );
// console.log('estos son los mensajes: ')
//   useEffect(() => {
//     console.log('chat actual',currentChat)
//     if (currentChat.messages.length > 0) {
//       setMessages(currentChat.messages);
//       console.log('si hay mensajes')
//     } else {
//       console.log('no hay mensajes')
//       setMessages([]);
//     }
//   }, [currentChat]);

  const handleDelete = async () => {
    await dispatch(
      deleteAgent({
        // agentId: userData._id,
        agentId: localAgent._id,
      })
    );

    setShowNewAgent
      ? setShowNewAgent(false)
      : fatherNewAgent === "chat"
        ? navigate(`/admin/chat`)
        : navigate(`/admin/chat/${id}`);
    setSelectedAgent && setSelectedAgent(null);
    dispatch(getAgents({}));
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
    const foundItem = dataCodes.find((item) => item.code === inputCode);

    if (foundItem) {
      setLocalAgent((prev) => ({
        ...prev,
        inputCode: foundItem,
      }));
      setSearchStatus("success");
    } else {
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
      setInitialAgent(localAgent);
    }
  }, [localAgent, initialAgent]);

  // Compara cambios solo si initialAgent ya fue seteado
  useEffect(() => {
    if (initialAgent && localAgent) {
      const hasChanged =
        JSON.stringify(localAgent) !== JSON.stringify(initialAgent);
      setHasAgentChanged(hasChanged);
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

  const [containsArroba, setContainsArroba] = useState(null)
  const [arrobaCount, setArrobaCount] = useState(0)
  const [selectItemCount, setSelectItemCount] = useState(0)
  const [showMiniProfileModal, setShowMiniProfileModal] = useState()
  const [itemsSelected, setItemsSelected] = useState([])

  const { rowId, selectedAgentState } = location.state || {}; // Obtener la variable que pasaste

  useEffect(() => {
    if (inputValue.includes("@")) {
      const countArroba = (text) => text.split('@').length - 1;
      const currentCount = countArroba(inputValue)
      if (currentCount < arrobaCount) {
        setSelectItemCount(selectItemCount - 1)
        setArrobaCount(arrobaCount)
        let newItemsSelected = [...itemsSelected]
        newItemsSelected = newItemsSelected.slice(0, -1)
        setItemsSelected([...newItemsSelected])
      }
      setArrobaCount(currentCount)
      if (currentCount > selectItemCount) {
        setContainsArroba(true)
      } else setContainsArroba(false)
    } else {
      setSelectItemCount(0)
      setItemsSelected([])
      setContainsArroba(false)
    }
  }, [inputValue])


  const handleSelectItem = (item) => {
    const prev = inputValue.split("@").slice(0, -1).join("@")
    setInputValue(`${prev}@${item.name ? item.name : item.contactName ? item.contactName : "not found"}`)
    setSelectItemCount(selectItemCount + 1)
    setItemsSelected([...itemsSelected, item])
  }


  const parseText = (text) => {
    const regex = /(@\w+)/g;
    const parts = text.split(regex);
    return parts.map((part, index) => {
      if (part.startsWith('@')) {
        return (
          <span onMouseEnter={() => { if (part != "@not" && !containsArroba) setShowMiniProfileModal(((index + 1) / 2) - 1) }}
            onMouseLeave={() => setShowMiniProfileModal(false)} key={index} className={styles.mentionWrapper}>

            <span
              key={index}
              className={styles.arrobaText}
              onClick={() => {
                if (part != "@not" && !containsArroba) {
                  if ("name" in itemsSelected[((index + 1) / 2) - 1]) {
                    dispatch(setAsset(itemsSelected[((index + 1) / 2) - 1]));
                    navigate(`/admin/assets/${itemsSelected[((index + 1) / 2) - 1]._id}`, { state: { backgroundLocation: location } });
                  } else if ("contactName" in itemsSelected[((index + 1) / 2) - 1]) {
                    dispatch(setContact(itemsSelected[((index + 1) / 2) - 1]));
                    navigate(`/admin/contacts/${itemsSelected[((index + 1) / 2) - 1]._id}`, { state: { backgroundLocation: location } });
                  }
                }
              }}
            >
              {part}
            </span>
            {showMiniProfileModal === ((index + 1) / 2) - 1 &&
              <MiniProfileModal item={itemsSelected[((index + 1) / 2) - 1]} showMiniProfileModal={showMiniProfileModal} index={((index + 1) / 2) - 1} name={itemsSelected[((index + 1) / 2) - 1]?.name ? itemsSelected[((index + 1) / 2) - 1].name : itemsSelected[((index + 1) / 2) - 1]?.contactName ? itemsSelected[((index + 1) / 2) - 1].contactName : ""}
                email={itemsSelected[((index + 1) / 2) - 1]?.companyEmail ? itemsSelected[((index + 1) / 2) - 1].companyEmail : itemsSelected[((index + 1) / 2) - 1]?.description ? itemsSelected[((index + 1) / 2) - 1].description : ""}
                imageUrl={itemsSelected[((index + 1) / 2) - 1]?.image ? itemsSelected[((index + 1) / 2) - 1].image : ImageEmpty} />}
          </span>
        );
      }
      return part;
    });
  };

  const [seeResponses,setSeeResponses] = useState(false)
  const handleAddScheduledResponse = () => {
    const newEntry = {
      id: Date.now(),
      title: "",
      whenuseraskabout: "",
      responses: [""],
      frequency: ''
    };
    setLocalAgent((prev) => ({
      ...prev,
      scheduledResponses: [...(prev.scheduledResponses || []), newEntry],
    }));
    setSeeResponses(true)

  };


  const variables = useSelector((state) => state.variables.variables);
  useEffect(() => {
    dispatch(getVariable({ type: 'category' }));
  }, []);


  const handleDiscountQuantityChange = (newDiscountQuantity) => {
    setLocalAgent((prev) => ({ ...prev, DiscountQuantity: newDiscountQuantity.quantity }));
  };

  return (
 <>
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
    
        {/* <div className={styles.ProfileImageContainer}>
          <Button
            action={() => {
              if(localAgent._id) {
                setShowTestAgent(true)
              }else{
                console.log('no se puede probar agente')
              }
            }}
            type="white"
            headerStyle={{ width: "100%" }}
          >
            <PlayIcon width={18} height={18} style={{ color: "#B0B0B0" }} />
            Probar agente
          </Button>

          <ItemNavigation
            items={[
              { id: "generalInformation", label: t("generalInformation") },
              { id: "instructions", label: "instructions" },
              { id: "temperature", label: "temperature" },
            ]}
          />

          <Button
            action={() => {}}
            type="white"
            headerStyle={{
              borderRadius: "999px",
              width: "fit-content",
              fontSize: "12px",
              padding: "10px 10px",
            }}
          >
            {t("newScheduledResponse")}
          </Button>

       
        </div> */}
        <div className={styles.leftSide}>


<NavigationPopups
                type={"agent"}
                setParameters={setLocalAgent}
                parameters={localAgent.scheduledResponses}
                data={localAgent}
                // newContact={newContactProp}
                // handleDelete={handleDelete}
                text={t("agent")}
                // showCreateParameter={showCreateParameter}
                // setShowCreateParameter={setShowCreateParameter}
                setShowTestAgent={setShowTestAgent}
                handleAddScheduledResponse={handleAddScheduledResponse}
                />
                </div>
    
        <div className={styles.infoAgentSection}  id="scrollContainer">
        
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
            

              {/* Seleccionar tipo de archivo */}
              <div className={styles.newAgentSection}>
            <InputWithTitle
              value={localAgent.name}
              onChange={(e) =>
                handleChange({ name: "name", newValue: e.target.value })
              }
              bgColor="var(--f4-background)"
              titleColor="var(--_18181b-color)"
              placeholder={"Name your GPT"}
              textStyles={{
                display: "flex",
                gap: "5px",
                fontWeight: 500,
                color: "var(--black-color)",
                marginLeft: "6px",
                userSelect: "none",
              }}
              inputHeight="31px"
              title={t('name')}
            />

            <InputWithTitle
              value={localAgent.description}
              onSave={handleChange}
              bgColor="var(--f4-background)"
              titleColor="var(--_18181b-color)"
              placeholder={"Add a short description about what this GPT does"}
              textStyles={{
                display: "flex",
                gap: "5px",
                fontWeight: 500,
                color: "var(--black-color)",
                marginLeft: "6px",
                userSelect: "none",
              }}
              inputHeight="31px"
              title={t('description')}
            />
            </div>
            </div>
          </div>

          {/* Información General */}
          <Title value={t('generalInformation')} id={'generalInformation'} />
          <div className={styles.newAgentSection}>
          
{/*           
            <InputWithTitle
              value={localAgent.name}
              onChange={(e) =>
                handleChange({ name: "name", newValue: e.target.value })
              }
              bgColor="var(--f4-background)"
              titleColor="var(--_18181b-color)"
              placeholder={"Name your GPT"}
              textStyles={{
                display: "flex",
                gap: "5px",
                fontWeight: 500,
                color: "var(--black-color)",
                marginLeft: "6px",
                userSelect: "none",
              }}
              inputHeight="31px"
              title={t('name')}
            />

            <InputWithTitle
              value={localAgent.description}
              onSave={handleChange}
              bgColor="var(--f4-background)"
              titleColor="var(--_18181b-color)"
              placeholder={"Add a short description about what this GPT does"}
              textStyles={{
                display: "flex",
                gap: "5px",
                fontWeight: 500,
                color: "var(--black-color)",
                marginLeft: "6px",
                userSelect: "none",
              }}
              inputHeight="31px"
              title={t('description')}
            /> */}

            <InputWithTitle
              bgColor="var(--f4-background)"
              titleColor="var(--_18181b-color)"
              placeholder={"Add #short code"}
              textStyles={{
                display: "flex",
                gap: "5px",
                fontWeight: 500,
                color: "var(--black-color)",
                marginLeft: "6px",
                userSelect: "none",
              }}
              inputHeight="31px"
              title={`# ${t('uploadDocumentation')}`}
            />

            <p className={styles.subTitle}>AI Model</p>

            <CheckboxWithText
              state={localAgent.aiModelChecked}
              // disabled={!editAIModel}
              setState={(checked) =>
                setLocalAgent((prev) => ({
                  ...prev,
                  aiModelChecked: checked,
                }))
              }
              text={t("selectAllAimodels")}
            />
            {localAgent.aiModelChecked && (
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
            )}
              <div className={`${styles.typeContact}`}>
              <Tab
                  className={localAgent.type == "private" && styles.selected}
                  setLocalAgent={() =>
                    setLocalAgent((prev) => ({ ...prev, type: "private" }))
                  }
                  title={<><ClosedEyeIcon className={`${styles.typeIcon} ${localAgent.type == 'private' && styles.selectedTypeicon}`}/> {t("private")}</>}
                />

                <Tab
                  className={localAgent.type == "public" && styles.selected}
                  setLocalAgent={() =>
                    setLocalAgent((prev) => ({ ...prev, type: "public" }))
                  }
                  title={<><WorldIcon className={`${styles.typeIcon} ${localAgent.type == 'public' && styles.selectedTypeicon}`}/> {t("public")}</>}
                />

{/*                
                <Tab
                  className={localAgent.type == "key" && styles.selected}
                  setLocalAgent={() =>
                    setLocalAgent((prev) => ({ ...prev, type: "key" }))
                  }
                  title={t("key")}
                /> */}
              </div>
              {(localAgent.type === "private" || localAgent.type === "public")  && (

         <>

         {/* type "pricing" */}
                <CustomDropdown
                placeholder={"Categoría"}
                options={(variables?.data ?? []).map((variable) => variable.title)}

                  selectedOption={localAgent?.category}
                  height="31px"
                  textStyles={{
                    display: "flex",
                    fontWeight: 300,
                    marginLeft: "6px",
                    userSelect: "none",
                  }}
                  setSelectedOption={(selected) =>
                    setLocalAgent((prev) => ({
                      ...prev,
                      category:selected
                    }))
                  }
                  />
{localAgent.type === "private" && (

  <InputWithTitle
  bgColor="var(--f4-background)"
                  titleColor="var(--_18181b-color)"
                  placeholder={"Clave"}
                  textStyles={{
                    display: "flex",
                    gap: "5px",
                    fontWeight: 500,
                    color: "var(--black-color)",
                    marginLeft: "6px",
                    userSelect: "none",
                  }}
                  inputHeight="31px"
                  title=""
                  />
                )}
                  </>
                )}
                {localAgent.type == "public" && (
<>
<div className={`${styles.typeContact}`}>

                  <Tab
                    className={localAgent.typePay == "free" && styles.selected}
                    setLocalAgent={() =>
                      setLocalAgent((prev) => ({ ...prev, typePay: "free" }))
                    }
                    title={t("free")}
                  />

                  <Tab
                    className={
                      localAgent.typePay == "singlePayment" && styles.selected
                    }
                    setLocalAgent={() =>
                      setLocalAgent((prev) => ({
                        ...prev,
                        typePay: "singlePayment",
                      }))
                    }
                    title={t("singlePayment")}
                  />

                  <Tab
                    className={
                      localAgent.typePay == "monthlyPayment" && styles.selected
                    }
                    setLocalAgent={() =>
                      setLocalAgent((prev) => ({
                        ...prev,
                        typePay: "monthlyPayment",
                      }))
                    }
                    title={t("monthlyPayment")}
                  />
                </div>
                {localAgent.typePay != "free" && (
                    <div className={styles.customLabel}>
                    <Button
                      type="transparent"
                      action={() => setDiscountState(true)}
                      headerStyle={{
                        borderRadius: "3.2px",
                        border: " 1px solid #CED4DA",
                        background: "#FAFAFA",
                        width: "100%",
                        justifyContent: "start",
                      }}
                    >
                      {t("addPricing")}
                    </Button>
                    <div className={styles.infoCustomLabel}>
                      {!retention ? (
                        <span>{localAgent?.DiscountQuantity}</span>
                      ) : (
                        <input
                          type="number"
                          value={localAgent?.DiscountQuantity }
                          onChange={(e) => {
                            if (
                              e.target.value >= 0 &&
                              e.target.value <= 100
                            ) {
                              setLocalAgent({
                                ...localAgent,
                                DiscountQuantity: e.target.value,
                              });
                            }
                          }}
                          min={0}
                          max={100}
                          disabled={!retention}
                        />
                      )}

                      <div className={styles.btnContainer}>
                        <Button
                          type="button"
                          action={() => setRetention((prev) => !prev)}
                        >
                          {/* {retention ? t("save") : t("edit")} */}
                          <Pencil />
                        </Button>
                      </div>
                    </div>
                  </div>
    
                  // <InputWithTitle
                  // bgColor="var(--f4-background)"
                  // titleColor="var(--_18181b-color)"
                  // placeholder={t("price")}
                  // textStyles={{
                  //   display: "flex",
                  //   gap: "5px",
                  //   fontWeight: 500,
                  //   color: "var(--black-color)",
                  //   marginLeft: "6px",
                  //   userSelect: "none",
                  // }}
                  // inputHeight="31px"
                  // title=""
                  // />
                ) 
                }
                </>
                )}
              


          </div>

          {/* Instrucciones */}
          <Title value={t('instructions')} id={'instructions'} rightSide={<>
       <div>
       <CustomDropdown
  placeholder={t('detectAutomatically')}
  options={languageFlags.map(item => item.text)} // ← aquí extraemos solo los `text`
  selectedOption={localAgent?.language}
  height="31px"
  textStyles={{
    display: "flex",
    fontWeight: 300,
    marginLeft: "6px",
    userSelect: "none",
  }}
  setSelectedOption={(selected) =>
 setLocalAgent((prev) => ({
  ...prev,
  language:selected
 }))
  }
/>
       </div>

            </>}/>
        <Instructions localAgent={localAgent} setTempInstruction={setTempInstruction} tempInstruction={tempInstruction} handleEnterPress={handleEnterPress} setLocalAgent={setLocalAgent} />

          {/* Temperatura */}
          <Title value={t("temperature")} id={'temperature'}/>
          <div className={styles.newAgentSection}>
            <SliderRangeControlWithoutButtons
              subtitle={t("tone")}
              desc={t('toneDesc')}
              fieldName="tone"
              value={localAgent.tone}
              onChange={handleChange}
              leftButtonText={t("moreCasual")}
              rightButtonText={t("moreFormal")}
              LeftIcon={MoreCasualGreenIcon}
              RightIcon={MoreFormalGreenIcon}
            />
            <SliderRangeControlWithoutButtons
              subtitle={t("answer")}
              desc={t('answerDesc')}
              fieldName="answer"
              value={localAgent.answer}
              onChange={handleChange}
              leftButtonText={t("resume")}
              rightButtonText={t("detail")}
              LeftIcon={MoreCasualGreenIcon}
              RightIcon={MoreFormalGreenIcon}
            />
            <SliderRangeControlWithoutButtons
              subtitle={t("ageOfInterlocutor")}
              desc={t('ageOfInterlocutorDesc')}
              fieldName="ageOfInterlocutor"
              value={localAgent.ageOfInterlocutor}
              onChange={handleChange}
              leftButtonText={t("younger")}
              rightButtonText={t("moreAdult")}
              LeftIcon={MoreCasualGreenIcon}
              RightIcon={MoreFormalGreenIcon}
            />
            <SliderRangeControlWithoutButtons
              subtitle={t("availability")}
              desc={t('availabilityDesc')}
              fieldName="availability"
              value={localAgent.availability}
              onChange={handleChange}
              leftButtonText={t("lessAvailable")}
              rightButtonText={t("moreAvailable")}
              LeftIcon={MoreCasualGreenIcon}
              RightIcon={MoreFormalGreenIcon}
            />
            <SliderRangeControlWithoutButtons
              subtitle={t("useOfEmojis")}
              desc={t('useOfEmojisDesc')}
              fieldName="useOfEmojis"
              value={localAgent.useOfEmojis}
              onChange={handleChange}
              leftButtonText={t("noEmojis")}
              rightButtonText={t("withEmojis")}
              LeftIcon={MoreCasualGreenIcon}
              RightIcon={MoreFormalGreenIcon}
            />
            <SliderRangeControlWithoutButtons
              subtitle={t("inclusiveLanguage")}
              desc={t('inclusiveLanguageDesc')}
              fieldName="inclusiveLanguage"
              value={localAgent.inclusiveLanguage}
              onChange={handleChange}
              leftButtonText={t("lessInclusive")}
              rightButtonText={t("moreInclusive")}
              LeftIcon={MoreCasualGreenIcon}
              RightIcon={MoreFormalGreenIcon}
            />
            <SliderRangeControlWithoutButtons
              subtitle={t("formality")}
              desc={t('formalityDesc')}
              fieldName="formality"
              value={localAgent.formality}
              onChange={handleChange}
              leftButtonText={t("informal")}
              rightButtonText={t("formal")}
              LeftIcon={MoreCasualGreenIcon}
              RightIcon={MoreFormalGreenIcon}
            />
            <SliderRangeControlWithoutButtons
              subtitle={t("presicion")}
              desc={t('presicionDesc')}
              fieldName="presicion"
              value={localAgent.presicion}
              onChange={handleChange}
              leftButtonText={t("General")}
              rightButtonText={t("accurate")}
              LeftIcon={MoreCasualGreenIcon}
              RightIcon={MoreFormalGreenIcon}
            />
            <SliderRangeControlWithoutButtons
              subtitle={t("coherence")}
              desc={t('coherenceDesc')}
              fieldName="coherence"
              value={localAgent.coherence}
              onChange={handleChange}
              leftButtonText={t("relaxed")}
              rightButtonText={t("veryCoherent")}
              LeftIcon={MoreCasualGreenIcon}
              RightIcon={MoreFormalGreenIcon}
            />
            <SliderRangeControlWithoutButtons
              subtitle={t("emotionalLanguage")}
              desc={t('emotionalLanguageDesc')}
              fieldName="emotionalLanguage"
              value={localAgent.emotionalLanguage}
              onChange={handleChange}
              leftButtonText={t("Neutral")}
              rightButtonText={t("emotional")}
              LeftIcon={MoreCasualGreenIcon}
              RightIcon={MoreFormalGreenIcon}
            />

            {/* <p className={styles.subTitle}>Respuesta (1-5)</p>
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

              <div
                style={{
                  flex: 1,
                  height: "20px",
                }}
              >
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
            </div> */}
          </div>

          {/* Respuestas programadas */}
          <ScheduledResponses
            setUserData={setLocalAgent}
            userData={localAgent}
            setSeeResponses={setSeeResponses}
            seeResponses={seeResponses}
            handleAddScheduledResponse={handleAddScheduledResponse}
          />

          <Title value={t("knowledgeAndSkills")} id={'knowledgeAndSkills'}/>
    <KnowledgeAndSkills setLocalAgent={setLocalAgent} localAgent={localAgent}/>
          {/* Capacidades */}
          {/* <Title value="Capacidades" />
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
          </div> */}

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

    {discountState && (
        <AddDiscount
          setShowDiscountModal={setDiscountState}
          isAnimating={isAnimatingModal}
          setIsAnimating={setIsAnimatingModal}
          setDiscountQuantity={handleDiscountQuantityChange}
          fatherSelectedDiscount={localAgent.DiscountQuantity}
          typeVariable="pricing"
        />
      )}
{showTestAgent && (
  
  <ModalBlackBgTemplate>
        <HeaderCard
        setState={setShowTestAgent}
        title={localAgent.name || t('testingAgent')}
      >
        <Button type="white" >
          {t("update")}
        </Button>
        <Button type="white" >
          {t("clearChat")}
        </Button>
    
      </HeaderCard>

            <div className={styles.chatSection}>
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
                  setShowInfoMessage={() =>{}}
                  parseText={parseText}
                  filePayload={filePayload} setFilePayload={setFilePayload}
                />
              </div>
</ModalBlackBgTemplate>
)}
 </>
  );
};

export default NewAgentComponent;
