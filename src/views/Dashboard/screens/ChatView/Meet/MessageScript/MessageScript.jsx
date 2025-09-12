import React, { useState, useEffect, useRef } from 'react';
import styles from './MessageScript.module.css';
import { AutomateDataComponent } from "../../../../components/Automate/utils/automatesJson.js";
import IconFacturagpt from "../../../../assets/icon/facturagpt.png";

const MessageScript = ({ message, messageContainerRef }) => {
    
    
    const automateData = AutomateDataComponent();
    
    const [messages, setMessages] = useState([]);
    const [currentMessageIndex, setCurrentMessageIndex] = useState(0);
    const [isTyping, setIsTyping] = useState(false);
    const [currentBot, setCurrentBot] = useState('');
    const chatContainerRef = useRef(null);
    const [fastForward, setFastForward] = useState(false);

    const THRESHOLD_MS = 30 * 1000; // 30 seconds

  
    const scriptData = message?.text?.data || message?.data?.data || message?.data;
    const allMessages = scriptData?.conversation || [];
    const interlocutors = scriptData?.interlocutors || [];


    const getDefaultAgent = (name) => {
        const index = automateData.findIndex(agent => agent.type === name);

        if (index !== -1) {
            return {
                color: automateData[index]?.color,
                avatar: automateData[index]?.image
            } 
        } else {
            return {
                color: '#6c757d',
                avatar: automateData[0]?.image
            }
        }
    }


    const interlocutorsMap = interlocutors.reduce((acc, interlocutor) => {
        acc[interlocutor.name] = {
            name: interlocutor.name,
            role: interlocutor.role,
            temperature: interlocutor.temperature,
            personality: interlocutor.personality,
            ...getDefaultAgent(interlocutor.name),
        };
        return acc;
    }, {});


   
    const scrollToBottom = () => {
        if (messageContainerRef && messageContainerRef.current) {
            messageContainerRef.current.scrollTop = messageContainerRef.current.scrollHeight;
        }
    };

    useEffect(() => {
        scrollToBottom();
    }, [messages]);

    function normalizeTimestampToMs(ts) {
        if (!ts) return null;
        if (typeof ts === 'number') {
            return ts < 1e12 ? ts * 1000 : ts;
        }
        const parsed = Date.parse(ts);
        return isNaN(parsed) ? null : parsed;
    }

    function shouldSkipAnimation(msg) {
        const candidates = [msg?.timestamp, msg?.text?.timestamp, msg?.data?.timestamp];
        for (const candidate of candidates) {
            const ms = normalizeTimestampToMs(candidate);
            if (ms) {
                return (Date.now() - ms) > THRESHOLD_MS;
            }
        }
        return false;
    }

    useEffect(() => {
        if (!allMessages || allMessages.length === 0) {
            setFastForward(false);
            return;
        }

        const skip = shouldSkipAnimation(message);
        setFastForward(skip);

        if (skip) {
            const initialMessages = allMessages.map((m, idx) => ({
                id: idx,
                bot: m.speaker,
                text: m.text,
                emotion: m.emotion,
                timestamp: formatTimestamp(m.timestamp),
                originalTimestamp: m.timestamp
            }));
            setMessages(initialMessages);
            setCurrentMessageIndex(allMessages.length);
            setIsTyping(false);
            setCurrentBot('');
        } else {
            setMessages([]);
            setCurrentMessageIndex(0);
            setIsTyping(false);
            setCurrentBot('');
        }
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [message, allMessages]);

    useEffect(() => {
        if (fastForward) return;
        if (currentMessageIndex >= allMessages.length || allMessages.length === 0) {
            return;
        }

        const currentMessage = allMessages[currentMessageIndex];
        const speakerName = currentMessage.speaker;

        setCurrentBot(speakerName);
        setIsTyping(true);


        const typingTimer = setTimeout(() => {
            setIsTyping(false);
            
            const newMessage = {
                id: currentMessageIndex,
                bot: speakerName,
                text: currentMessage.text,
                emotion: currentMessage.emotion,
                timestamp: formatTimestamp(currentMessage.timestamp),
                originalTimestamp: currentMessage.timestamp
            };

            setMessages(prev => [...prev, newMessage]);

            const messageTimer = setTimeout(() => {
                setCurrentMessageIndex(prev => prev + 1);
            }, calculateMessageDelay(currentMessage.text));

            return () => clearTimeout(messageTimer);
        }, 1500);

        return () => clearTimeout(typingTimer);
    }, [fastForward, currentMessageIndex, allMessages.length]);

    function calculateMessageDelay(text) {
        const wordsCount = text.split(' ').length;
        return Math.max(1000, wordsCount * 200); 
    }

    function formatTimestamp(timestamp) {
        if (typeof timestamp === 'number') {
            const minutes = Math.floor(timestamp / 60);
            const seconds = timestamp % 60;
            return `${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`;
        }
        return new Date().toLocaleTimeString('es-ES', { 
            hour: '2-digit', 
            minute: '2-digit' 
        });
    }

    const renderMessage = (message) => {
        const bot = interlocutorsMap[message.bot] || {
            name: message.bot,
            color: '#6c757d',
            avatar: IconFacturagpt
        };
        
        return (
            <div key={message.id} className={`${styles.message} ${styles.visible}`}>
                <div 
                    className={styles.avatar}
                    style={{ backgroundColor: bot.color }}
                >
                    {/* {bot.avatar} */}
                    <img
                        src={bot.avatar}
                        alt={bot.name}
                    />
                </div>
                <div className={styles.messageContent}>
                    <div className={`${styles.messageBubble} ${styles[message.emotion] || ''}`}>
                        {message.text}
                    </div>
                    <div className={styles.messageHeader}>
                        <span className={styles.botName}>{bot.name}</span>
                        <span className={styles.messageTime}>{message.timestamp}</span>
                    </div>
                </div>
            </div>
        );
    };

    const renderTypingIndicator = () => {
        if (!isTyping) return null;

        const bot = interlocutorsMap[currentBot] || {
            name: currentBot,
            color: '#6c757d',
            avatar: IconFacturagpt
        };
        
        return (
            <div className={styles.message}>
                <div 
                    className={styles.avatar}
                    style={{ backgroundColor: bot.color }}
                >
                    <img
                        src={bot.avatar}
                        alt={bot.name}
                    />
                </div>
                <div className={styles.typingIndicator}>
                    <div className={styles.typingDot}></div>
                    <div className={styles.typingDot}></div>
                    <div className={styles.typingDot}></div>
                </div>
            </div>
        );
    };

    const progressPercentage = allMessages.length > 0 ? (currentMessageIndex / allMessages.length) * 100 : 0;
    const currentStep = allMessages.length > 0 ? 
        `` : 
        scriptData ? 'Procesando conversación...' : 'Cargando script...';

    return (
        <div className={styles.messageApi}>
            <div className={styles.chatHeader}>
            
                {!scriptData && (
                    <div style={{padding: '10px', background: '#f8f9fa', margin: '10px 0', fontSize: '12px'}}>
                        <strong>Debug Info:</strong><br/>
                        Message exists: {message ? 'Yes' : 'No'}<br/>
                        Message.text exists: {message?.text ? 'Yes' : 'No'}<br/>
                        Message.text.data exists: {message?.text?.data ? 'Yes' : 'No'}<br/>
                        Message.data exists: {message?.data ? 'Yes' : 'No'}<br/>
                        ScriptData: {scriptData ? 'Found' : 'Not found'}<br/>
                        AllMessages length: {allMessages.length}
                    </div>
                )}
            </div>
            
            <div className={styles.chatContainer} ref={chatContainerRef}>
                {messages.map(renderMessage)}
                {renderTypingIndicator()}
            </div>
            
            <div className={styles.progressContainer}>
                <div className={styles.progressBar}>
                    <div 
                        className={styles.progressFill}
                        style={{ width: `${progressPercentage}%` }}
                    ></div>
                </div>
                <div className={styles.currentStep}>
                    {currentStep}
                    {Math.round(progressPercentage)}% completado
                </div>
            </div>
        </div>
    );
};

export default MessageScript;