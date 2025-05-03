import React, { useEffect, useState } from "react";
import { ChatBody } from "../../../screens/ChatView/ChatView";
import CorporativeModalText from "../../CorporativeModalText/CorporativeModalText";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate, useParams } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { getChatAgents } from "../../../../../actions/chat";
import { apiUrl } from "../../../../../apiBackend.js";

const TalkWithAi = ({ stateDoc }) => {
  const [t] = useTranslation("ChatView");
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const [showCorporativeModal, setShowCorporativeModal] = useState(false);
  const [corporativeTitle, setCorporativeTitle] = useState("");
  const [corporativeMessage, setCorporativeMessage] = useState("");
  const { currentChat } = useSelector((state) => state.chat);
  const { user: userSelector } = useSelector((state) => state.user);

  const handleSendMessage = async (text = false, agent, file) => {
    if (agent == "" || agent == undefined) {
      setShowCorporativeModal(true);
      setCorporativeTitle(t("itIsNecessarySelectAgent"));
      setCorporativeMessage(t("selectAgentToEnableMessage"));

      return;
    }
    try {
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
      const user = localStorage.getItem("user");
      const userJson = JSON.parse(user);
      const token = userJson.accessToken;

      await fetch(`${apiUrl}/api/chat/${stateDoc?._id}/messages`, {
        method: "POST",
        body: JSON.stringify({
          text: text, // Manteniendo la variable text
          agent: agent.name, // Agregando la variable agent
          typeChat: "agentConfiguration",
          file: file,
          language: userSelector?.language,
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
            .then(() => {})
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
      handleSendMessage(
        action.text,
        {
          name: `chatPanel${stateDoc?._id}`,
        },
        stateDoc?._id,
        action.file
      );
    }
  };

  const [messages, setMessages] = useState([]);
  const [inputValue, setInputValue] = useState("");

  const [isTokenValid, setIsTokenValid] = useState(false);

  useEffect(
    () => {
      // console.log("buscando chat por el nombre:", userData.name);
      const search = async () => {
        // const res = await dispatch(getChatAgents({ agentName: userData.name }));
        const res = await dispatch(
          getChatAgents({ agentName: `chatPanel${stateDoc?._id}` })
        );
        console.log("resultados de la busqueda del chat", res);
        setMessages(res.payload.messages || []);
      };
      search();
    },
    // [userData]
    []
  );

  useEffect(() => {
    console.log("currentChat!1", currentChat);
    if (currentChat.messages.length > 0) {
      setMessages(currentChat.messages);
    } else {
      setMessages([]);
    }
  }, [currentChat]);

  return (
    <div>
      <ChatBody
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
