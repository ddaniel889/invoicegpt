import React, { useState, useRef, useEffect } from "react";
import HeaderCard from "../../HeaderCard/HeaderCard";
import styles from "./ChatVoice.module.css";
import SelectAgentModal from "../../../screens/ChatView/SelectAgentModal/SelectAgentModal";
import { useNavigate } from "react-router-dom";
import Button from "../../Button/Button";

const ChatVoice = ({ voiceChat, setVoicechat, customPosition }) => {
    const [finalTranscript, setFinalTranscript] = useState("");
    const [interimTranscript, setInterimTranscript] = useState("");
    const recognitionRef = useRef(null);
    const silenceTimeoutRef = useRef(null);
    const [showSelectAgent, setShowSelectAgent] = useState(false);
    const [selectedAgent, setSelectedAgent] = useState({});
    const [isRecording, setIsRecording] = useState(false);
  
    const navigate = useNavigate();
  
    useEffect(() => {
      if (selectedAgent?._id) {
        navigate(`/admin/chat/${selectedAgent._id}`, {
          state: {
            rowId: finalTranscript,
            selectedAgentState:selectedAgent
          },
        });
      }
    }, [selectedAgent]);
  
    const handleClickOutside = (e) => {
      if (e.target === e.currentTarget) {
        setVoicechat(false);
        stopListening();
      }
    };
  
    const handleRecordingEnd = () => {
      setIsRecording(false);
      setShowSelectAgent(true);
    };
  
    const startListening = () => {
      if (isRecording) {
        // Si ya se está grabando y se vuelve a hacer clic
        stopListening();
        handleRecordingEnd();
        return;
      }
  
      setIsRecording(true);
      const SpeechRecognition =
        window.SpeechRecognition || window.webkitSpeechRecognition;
      if (!SpeechRecognition) {
        alert("Tu navegador no soporta reconocimiento de voz.");
        return;
      }
  
      const recognition = new SpeechRecognition();
      recognitionRef.current = recognition;
      recognition.lang = "es-ES";
      recognition.continuous = true;
      recognition.interimResults = true;
  
      const resetSilenceTimer = () => {
        clearTimeout(silenceTimeoutRef.current);
        silenceTimeoutRef.current = setTimeout(() => {
          stopListening();
          console.log("Silencio detectado. Reconocimiento detenido.");
          handleRecordingEnd();
        }, 3000); // 3 segundos
      };
  
      recognition.onresult = (event) => {
        resetSilenceTimer();
  
        let interim = "";
        let final = "";
  
        for (let i = event.resultIndex; i < event.results.length; ++i) {
          const result = event.results[i];
          if (result.isFinal) {
            final += result[0].transcript + " ";
          } else {
            interim += result[0].transcript;
          }
        }
  
        if (final) {
          setFinalTranscript((prev) => prev + final);
          setInterimTranscript("");
        } else {
          setInterimTranscript(interim);
        }
      };
  
      recognition.onend = () => {
        clearTimeout(silenceTimeoutRef.current);
        recognitionRef.current = null;
        setIsRecording(false);
      };
  
      recognition.start();
      resetSilenceTimer();
    };
  
    const stopListening = () => {
      recognitionRef.current?.stop();
      clearTimeout(silenceTimeoutRef.current);
    };
  
    return (
      <div className={styles.fabContainer}>
        {voiceChat && (
          <div className={styles.overlay} onClick={handleClickOutside}>
            <div
              className={`${styles.menuContainer} ${styles.menuOpen}`}
              style={customPosition}
            >
              <Button action={startListening} className={styles.listenButton}>
                {isRecording ? "Detener Grabación" : "Iniciar Grabación"}
              </Button>
              {finalTranscript && (
                <p className={styles.transcriptText}>
                  {finalTranscript + interimTranscript}
                </p>
              )}
            </div>
          </div>
        )}
        {showSelectAgent && (
          <SelectAgentModal
            setState={setShowSelectAgent}
            setSelectedAgent={setSelectedAgent}
          />
        )}
      </div>
    );
  };
  

export default ChatVoice;
