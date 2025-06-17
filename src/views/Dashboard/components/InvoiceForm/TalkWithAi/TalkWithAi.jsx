import React, { useEffect, useRef, useState } from "react";
import { ChatBody } from "../../../screens/ChatView/ChatView";
import CorporativeModalText from "../../CorporativeModalText/CorporativeModalText";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate, useParams } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { fetchByChat, getAgentById, getChatAgents } from "../../../../../actions/chat";
import { apiUrl } from "../../../../../apiBackend.js";
import { getAgents } from "../../../../../actions/agents.js";
import { v4 as uuidv4 } from "uuid";
const TalkWithAi = ({ stateDoc }) => {
  const [t] = useTranslation("ChatView");

  const [tempInstruction, setTempInstruction] = useState("");
  const [language, setlanguage] = useState("");
  const [filePayload, setFilePayload] = useState(null);
  const [tokenInput, setTokenInput] = useState(0)
  const { user } = useSelector((state) => state.user);
  const dispatch = useDispatch();
  const [isLoadBot, setIsLoadBot] = useState(false);
  const { id } = useParams();
  const [finishedResponseBot,setFinishedResponseBot] = useState(false)
  const [localAgentId, setLocalAgentId] = useState(stateDoc._id);
  const [autoClear, setAutoClear] = useState(false)
  const [localAgent, setLocalAgent] = useState(
   {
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


  useEffect(() => {
    stateDoc._id ? setLocalAgentId(stateDoc._id) : setLocalAgentId(id);
    if (!agents.length > 0) {
      const fn = async () => {
        let agents = await dispatch(getAgents({}));
        agents.payload;

        if (
          agents.payload &&
          agents.payload.agents &&
          Array.isArray(agents.payload.agents)
        ) {
          if (stateDoc._id || id) {
            const selectedAgent = stateDoc._id
              ? agents.payload.agents.find(
                  (agent) => agent._id === stateDoc._id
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
      if (stateDoc._id || id) {
        const selectedAgent = stateDoc._id
          ? agents.agents.find((agent) => agent._id === stateDoc._id)
          : agents.agents.find((agent) => agent._id === id);

        if (selectedAgent) {
          setLocalAgent(selectedAgent);
        }
      }
    }
  }, []);

  const [searchStatus, setSearchStatus] = useState(null);

  useEffect(() => {
if(stateDoc._id ) {
  dispatch(fetchByChat({ chatId: stateDoc._id }));
  console.log('obteniendo el chat')
}
}, [ dispatch,stateDoc._id]);

  // console.log('localAgent',localAgent)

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




  const [tokenOutput, setTokenOutput] = useState(0)
  const [timeToFinishResponse, setTimeToFinishResponse] = useState(0)
  const [showInfoMessage, setShowInfoMessage] = useState(false)
  const [messages, setMessages] = useState([]);
  
  const [isPaused, setIsPaused] = useState(false);

  const isPausedRef = useRef(false);

  useEffect(() => {
    isPausedRef.current = isPaused;
  }, [isPaused]);
  

  const waitWhilePaused = async () => {
    while (isPausedRef.current) {
      console.log('pausando desde la funcion')
      await new Promise(resolve => setTimeout(resolve, 200));
    }
  };



console.log('mensajes',messages)
  const handleSendMessage = async (
    text = false,
    agentInfo,
    agentName,
    agentId,
    file,
    newChat
  ) => {
// console.log('text',text)
// console.log('agentInfo',agentInfo)
// console.log('agentName',agentName)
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
        const startTime = Date.now();
        // action agent
        const frontendTime = Date.now();
        await fetch(`${apiUrl}/api/chat/${stateDoc._id}/messages`, {
          method: "POST",
          body: JSON.stringify({
            text: text, // Manteniendo la variable text
            agent: agentName, // Agregando la variable agent
            tone: agentInfo.tone,
            answer: agentInfo.answer,
            description: agentInfo.description,
            contactId: agentInfo.contactId,
            docId: agentInfo._id,
            file: file,
            language: user?.language,
            typeChat:'docConfiguration'

          }),
          headers: {
            "Content-Type": "application/octet-stream",
            Authorization: `Bearer ${token}`,
          },
        }).then((response) => {
          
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
              isTable = false,
              isAutomate = false,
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
                  newMessages[newMessages.length - 1].isTable = isTable;
                  newMessages[newMessages.length - 1].isAutomate = isAutomate;
                } else {
                  newMessages.push({
                    // text: content,
                    text: accumulatedText,
                    type: "bot",
                    isGraph: isGraph,
                    isApi: isApi,
                    isAction: isAction,
                    isTable: isTable,
                    isAutomate: isAutomate,
                  });
                }
                return newMessages;
              });
              // }
            };

            const processStream = async () => {
             
              while (true) {
                await waitWhilePaused();

                const { done, value } = await reader.read();
                if (done) {
                  setFinishedResponseBot(true)
                  setIsLoadBot(false);
                  break;
                }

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
                      // setTokenInput(chunk?.data?.input.token)
                      setTokenOutput(chunk?.data?.output.token)
                      setShowInfoMessage(true)
            
                      // ✅ Calcula tiempo desde que se mandó hasta que empieza a responder
                      const firstBackendResponseTime = Date.now();
                      const timeDiffMs = firstBackendResponseTime - startTime;
            
                      // 🔁 Solo establecer la primera vez
                      setTimeToFinishResponse(timeDiffMs);
                      // if (!timeAlreadySet) {
                      //   setTimeToFinishResponse(timeDiffMs);
                      //   timeAlreadySet = true;
                      // }
            

                      // Verificar si es un
                      if (type === "graph") {
                        let mermaidCode = '';

                        // Define corporate colors using Mermaid's supported colors
                        const corporateColors = {
                          primary: 'green',      // Main brand color
                          secondary: 'teal',     // Secondary brand color
                          accent: 'darkgreen',   // Accent color
                          light: 'lightgreen',   // Light variant
                          dark: 'darkgreen',     // Dark variant
                          neutral: 'grey'        // Neutral color
                        };

                        switch (text.style) {
                          case 'pie':
                            mermaidCode = `pie
                            title "${text.data.title || "Distribución"}"
                            ${text.data.slices
                                .map(slice => `"${slice.label}" : ${slice.value}`)
                                .join("\n")}`;
                            break;

                          case 'bar':
                            mermaidCode = `xychart-beta
                            title "${text.data.title || "Valores"}"
                            x-axis [${text.data.bars.map(bar => `"${bar.label}"`).join(", ")}]
                            y-axis "Valores" 0 --> ${Math.max(...text.data.bars.map(bar => bar.value))}
                            bar [${text.data.bars.map(bar => bar.value).join(", ")}]`;
                            break;

                          case 'flow':
                            mermaidCode = `flowchart TD
                            ${text.data.nodes
                                .map(node => `${node.id}["${node.label}"]`)
                                .join("\n")}
                            ${text.data.edges
                                .map(edge => `${edge.from} --> ${edge.to}`)
                                .join("\n")}`;
                            break;

                          case 'sequence':
                            mermaidCode = `sequenceDiagram
                            participant A as "${text.data.participants[0]}"
                            participant B as "${text.data.participants[1]}"
                            ${text.data.messages
                                .map(msg => `${msg.from}->>+${msg.to}: ${msg.text}`)
                                .join("\n")}`;
                            break;

                          default:
                            mermaidCode = `pie
                            title "Sin datos"
                            "Sin datos" : 100`;
                        }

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
                      } else if (type == "table") {
                        accumulatedText = ""
                        insertMessageBot({ text, isTable: true });
                      } else if (type === "automate") {
                        insertMessageBot({ text, isAutomate: true });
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
      handleSendMessage(action.text, stateDoc, stateDoc.documentTitle,action.file);
  };

  const navigate = useNavigate();

  const [inputValue, setInputValue] = useState("");

  const [isTokenValid, setIsTokenValid] = useState(false);


  const [showCorporativeModal, setShowCorporativeModal] = useState(false);
  const [corporativeTitle, setCorporativeTitle] = useState("");
  const [corporativeMessage, setCorporativeMessage] = useState("");

  // useEffect(
  //   () => {
  //     if (localAgentId) {
  //       const fetchAgentData = async () => {
  //         dispatch(getAgentById({ localAgentId, setUserData, setlanguage }));

  //         const responseImage = await dispatch(
  //           getImagesAgents({ agentIds: localAgentId })
  //         );

  //         const agentImage = responseImage.payload.images[0].image;

  //         if (agentImage) {
  //           // setUserData((prevData) => ({
  //           //   ...prevData,
  //           //   image: agentImage, // Actualiza el campo image con la imagen obtenida
  //           // }));
  //           setLocalAgent((prevData) => ({
  //             ...prevData,
  //             image: agentImage, // Actualiza el campo image con la imagen obtenida
  //           }));
  //         }
  //       };

  //       fetchAgentData(); // Llama la función async
  //     }
  //   },
  //   // [localAgentId, userData._id]
  //   [localAgentId, localAgent._id]
  // );
  // Solo se ejecuta cuando stateDoc._id cambia
  const { userAutomations } = useSelector((state) => state.automate);

  const filteredData = userAutomations.filter((item) => {
    // if (selectedType === "all") return true;
    // if (selectedType === "input") return item.inputType;
    // if (selectedType === "output") return !item.inputType;
    return true;
  });


  useEffect(
    () => {
      const search = async () => {
        const res = await dispatch(
          getChatAgents({ agentName: stateDoc.documentTitle ,type:'docConfiguration'})
        );
        console.log('esta es la busqueda de chat por agente',res)
        setMessages(res.payload.messages || []);
        setAutoClear(res.payload.autoClear)
      };
      search();
    },
    // [userData]
    [stateDoc]
  );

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





  // const dispatch = useDispatch();
  // const navigate = useNavigate();
  // const [showCorporativeModal, setShowCorporativeModal] = useState(false);
  // const [corporativeTitle, setCorporativeTitle] = useState("");
  // const [corporativeMessage, setCorporativeMessage] = useState("");
  // const { currentChat } = useSelector((state) => state.chat);
  // const { user: userSelector } = useSelector((state) => state.user);

  // const handleSendMessage = async (text = false, agent, file) => {
  //   if (agent == "" || agent == undefined) {
  //     setShowCorporativeModal(true);
  //     setCorporativeTitle(t("itIsNecessarySelectAgent"));
  //     setCorporativeMessage(t("selectAgentToEnableMessage"));

  //     return;
  //   }
  //   try {
  //     if (text) {
  //       setMessages([
  //         ...messages,
  //         {
  //           text: text,
  //           type: "me",
  //           agent: agent,
  //           fileName: file?.name,
  //           fileType: file?.type,
  //         },
  //       ]);
  //       setInputValue("");
  //     }

  //     // const chatId = user._id.split('_').pop()
  //     const user = localStorage.getItem("user");
  //     const userJson = JSON.parse(user);
  //     const token = userJson.accessToken;

  //     await fetch(`${apiUrl}/api/chat/${stateDoc?._id}/messages`, {
  //       method: "POST",
  //       body: JSON.stringify({
  //         text: text, // Manteniendo la variable text
  //         agent: agent.name, // Agregando la variable agent
  //         typeChat: "agentConfiguration",
  //         file: file,
  //         language: userSelector?.language,
  //       }),
  //       headers: {
  //         "Content-Type": "application/octet-stream",
  //         Authorization: `Bearer ${token}`,
  //       },
  //     }).then((response) => {
  //       if (response.ok) {
  //         const reader = response.body.getReader();
  //         const decoder = new TextDecoder();
  //         let accumulatedChunks = "";
  //         let accumulatedText = "";

  //         const insertMessageBot = ({
  //           text,
  //           isGraph = false,
  //           isApi = false,
  //         }) => {
  //           setMessages((prevMessages) => {
  //             const newMessages = [...prevMessages];
  //             accumulatedText += text;

  //             if (
  //               newMessages.length > 0 &&
  //               newMessages[newMessages.length - 1].type === "bot"
  //             ) {
  //               newMessages[newMessages.length - 1].text = accumulatedText;
  //               newMessages[newMessages.length - 1].isGraph = isGraph;
  //               newMessages[newMessages.length - 1].isApi = isApi;
  //             } else {
  //               newMessages.push({
  //                 // text: content,
  //                 text: accumulatedText,
  //                 type: "bot",
  //                 isGraph: isGraph,
  //                 isApi: isApi,
  //               });
  //             }
  //             return newMessages;
  //           });
  //         };

  //         const processStream = async () => {
  //           while (true) {
  //             const { done, value } = await reader.read();
  //             if (done) break;

  //             const chunk = decoder.decode(value, { stream: true });
  //             accumulatedChunks += chunk;

  //             let lines = accumulatedChunks.split("\n");
  //             accumulatedChunks = lines.pop();

  //             for (const line of lines) {
  //               if (line.trim()) {
  //                 try {
  //                   const chunk = JSON.parse(line);
  //                   // const text = chunk.data.text;
  //                   const { text, type } = chunk.data;

  //                   // Verificar si es un gráfico
  //                   if (type === "graph") {
  //                     const mermaidCode = `pie
  //                       title ${text.title || "Distribución"}
  //                   ${text.slices
  //                     .map(
  //                       (slice) =>
  //                         `    "${slice.name || slice.label}" : ${slice.value || slice.count}`
  //                     )
  //                     .join("\n")}`;


  //                     // Crear un ID único para el div del gráfico
  //                     const graphId = `mermaid-${Date.now()}`;

  //                     try {
  //                       // Renderizar el gráfico
  //                       const { svg } = await mermaid.render(
  //                         graphId,
  //                         mermaidCode
  //                       );
  //                       insertMessageBot({
  //                         text: `<div class="${styles.mermaidGraph}">${svg}</div>`,
  //                         isGraph: true,
  //                       });
  //                     } catch (mermaidError) {
  //                       console.error(
  //                         "Error renderizando gráfico:",
  //                         mermaidError
  //                       );
  //                       insertMessageBot({
  //                         text: `Error en el gráfico`,
  //                       });
  //                     }
  //                   } else if (type === "api") {
  //                     insertMessageBot({ text, isApi: true });
  //                   } else {
  //                     // Mensaje normal de texto
  //                     insertMessageBot({ text });
  //                   }
  //                 } catch (error) {
  //                   console.error("Failed to parse JSON:", error);
  //                 }
  //               }
  //             }
  //           }
  //         };
  //         processStream()
  //           .then(() => {})
  //           .catch(console.error);
  //       }
  //     });
  //   } catch (error) {
  //     console.error("error handleSendMessage", error);
  //   }
  // };
  // const handleChat = (action) => {
  //   if (action.id == 0) {
  //     navigate(`/admin/panel`);
  //   } else if (action.id == 1) {
  //     navigate(`/admin/home`);
  //   } else if (action.id == 5) {
  //     navigate(`/contact`);
  //   } else if (!action.id) {
  //     // handleSendMessage(action.text, userData, action.file);
  //     handleSendMessage(
  //       action.text,
  //       {
  //         name: `chatPanel${stateDoc?._id}`,
  //       },
  //       stateDoc?._id,
  //       action.file
  //     );
  //   }
  // };

  // const [messages, setMessages] = useState([]);
  // const [inputValue, setInputValue] = useState("");

  // const [isTokenValid, setIsTokenValid] = useState(false);

  // useEffect(
  //   () => {
  //     const search = async () => {
  //       const res = await dispatch(
  //         getChatAgents({ agentName: `chatPanel${stateDoc?._id}` })
  //       );
  //       setMessages(res.payload.messages || []);
  //     };
  //     search();
  //   },
  //   // [userData]
  //   []
  // );

  // useEffect(() => {
  //   if (currentChat.messages.length > 0) {
  //     setMessages(currentChat.messages);
  //   } else {
  //     setMessages([]);
  //   }
  // }, [currentChat]);

  return (
    <div>

{/* <ChatBody
        handleChat={handleChat}
        messages={messages}
        inputValue={inputValue}
        setInputValue={setInputValue}
        isTokenValid={isTokenValid}
        isAgentPopup={true}
        proptText={t('prompt1')}
        // userData={userData}
        // userData={localAgent}
        isAgentModal={true}
      /> */}

        <ChatBody
                  handleChat={handleChat}
                  messages={messages}
                  inputValue={inputValue}
                  setInputValue={setInputValue}
                  isTokenValid={isTokenValid}
                  // isAgentPopup={true}
                  // userData={userData}
                  userData={localAgent}
                  isAgentModal={true}
                  setShowInfoMessage={() =>{}}
                  parseText={parseText}
                  filePayload={filePayload} setFilePayload={setFilePayload}
                  setIsPaused={setIsPaused}
                  setTokenInput={setTokenInput}
                  tokenInput={tokenInput}
                  tokenOutput={tokenOutput}
                  timeToFinishResponse={timeToFinishResponse}
                  showInfoMessage={showInfoMessage}
                  isAgentPopup={false}
                  agentId={stateDoc._id}
                  chatId={id}
                />
      {showCorporativeModal && (
        <CorporativeModalText
          title={corporativeTitle}
          message={corporativeMessage}
          setState={setShowCorporativeModal}
        />
      )}
    </div>
  );
};

export default TalkWithAi;
