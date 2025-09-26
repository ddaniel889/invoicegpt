import React, { useState, useRef, useEffect } from 'react';
import styles from './ChatViewInterface.module.css';

import Footer from './Footer';


const ChatViewInterface = () => {

  const chatId = '123';

  const [view, setView] = useState({
    buttonGeneral: true,
    buttonSetting: true,
    logs: true,
    pluginActions: true,
    pluginStates: true,
    pluginStatus: true,
    pluginUI: true,
  });


  const [logs, setLogs] = useState({
    messages: 0,
    responses: 0,
    errors: 0,
    uses: 0,
    downloads: 0,
    tests: 0,
    documentation: 0,
  })



  const [actions, setActions] = useState([{
    action: 'action 1',
    message: 'Action 1',
    timestamp: new Date().toISOString(),
  }, {
    action: 'action 2',
  }]);


  const [status, setStatus] = useState([{
    status: 'connected',
    message: 'Connected to the websocket',
    timestamp: new Date().toISOString(),
  }, {
    status: 'disconnected',
    message: 'Disconnected from the websocket',
    timestamp: new Date().toISOString(),
  }, {
    status: 'error',
    message: 'Error connecting to the websocket',
    timestamp: new Date().toISOString(),
  }, {
    status: 'typing',
    message: 'Typing',
    timestamp: new Date().toISOString(),
  }, {
    status: 'stopped typing',
    message: 'Stopped typing',
    timestamp: new Date().toISOString(),
  }, {
    status: 'bot_update',
    message: 'Bot update',
    timestamp: new Date().toISOString(),
  }, {
    status: 'join',
    message: 'Join',
    timestamp: new Date().toISOString(),
  }, {
    status: 'leave',
    message: 'Leave',
    timestamp: new Date().toISOString(),
  }, {
    status: 'send text message',
    message: 'Send text message',
    timestamp: new Date().toISOString(),
  }, {
    status: 'send real message',
    message: 'Send real message',
    timestamp: new Date().toISOString(),
  }]);



  const [states, setStates] = useState([{
    variable: 'variable 1',
    value: 'value 1',
  }, {
    variable: 'variable 2',
    value: 'value 2',
  }]);




  //

  const [ws, setWs] = useState(null);
  const [wsConnected, setWsConnected] = useState(false);
  const [wsError, setWsError] = useState(null);
  const [wsMessages, setWsMessages] = useState([]);



  const wsMessageIdsRef = useRef(new Set());
  const typingUsersMapRef = useRef(new Map());
  const [typingUsers, setTypingUsers] = useState([]);
  const isTypingRef = useRef(false);
  const typingTimeoutRef = useRef(null);
  const currentRoomIdRef = useRef(null);
  const isApplyingRemoteUpdateRef = useRef(false);


  const MAX_CLIENT_SEEN = 2000;



  const rememberMessageId = (messageId) => {
    const set = wsMessageIdsRef.current;
    set.add(messageId);
    if (set.size > MAX_CLIENT_SEEN) {
      const trimmed = Array.from(set).slice(Math.floor(MAX_CLIENT_SEEN / 2));
      wsMessageIdsRef.current = new Set(trimmed);
    }
  };

  const emitBotUpdate = (payload) => {
    if (!ws || !wsConnected || !chatId) return;
    if (isApplyingRemoteUpdateRef.current) return;
    try {
      ws.send(JSON.stringify({ type: 'bot_update', roomId: chatId, payload }));
    } catch (e) { }
  };



  const handleClean = () => {
    setLogs({
      messages: 0,
      responses: 0,
      errors: 0,
      uses: 0,
      downloads: 0,
      tests: 0,
      documentation: 0,
    });
    setActions([]);
    setStates([]);
    setWsMessages([]);
  }

  const handleClone = () => {
    setActions([...actions, ...actions]);
    setStates([...states, ...states]);
    setWsMessages([...wsMessages, ...wsMessages]);
  }

  const handleDownload = () => {
    setActions([...actions, ...actions]);
    setStates([...states, ...states]);
    setWsMessages([...wsMessages, ...wsMessages]);
  }

  const handleDelete = () => {
    setActions([]);
    setStates([]);
    setWsMessages([]);
  }




  const handleOpenUI = () => {
    alert(1);
  }



  /* */


  useEffect(() => {
    console.log(view);
    const socket = new WebSocket("wss://facturagpt.com/ws");
    setWs(socket);


    socket.onmessage = (event) => {
      let data = null;
      try { data = JSON.parse(event.data); } catch (e) { return; }
      if (!data || !data.type) return;

      if (data.type === 'typing' || data.type === 'stop_typing') {
        const { userId: tUserId, userName: tUserName } = data;
        const map = typingUsersMapRef.current;
        if (data.type === 'typing') {
          map.set(tUserId || tUserName || 'anon', tUserName || 'Usuario');
        } else {
          map.delete(tUserId || tUserName || 'anon');
        }
        setTypingUsers(Array.from(map.values()));
        return;
      }

      if (data.type === 'message') {
        const { messageId, payload } = data;
        if (messageId && wsMessageIdsRef.current.has(messageId)) return;
        if (messageId) rememberMessageId(messageId);
        if (!payload) return;
        const incomingTimestamp = payload?.timestamp;
        setWsMessages(prev => {
          if (incomingTimestamp && prev.some(m => m.timestamp === incomingTimestamp)) {
            return prev;
          }
          const next = [...prev, payload];
          emitBotUpdate(payload);
          return next;
        });
        return;
      }

      if (data.type === 'bot_update') {
        const { payload } = data;
        if (!payload) return;
        isApplyingRemoteUpdateRef.current = true;
        setWsMessages(prev => {
          const idx = payload?.timestamp ? prev.findIndex(m => m.timestamp === payload.timestamp) : -1;
          if (idx >= 0) {
            const copy = [...prev];
            copy[idx] = { ...copy[idx], ...payload };
            return copy;
          }
          return [...prev, payload];
        });
        setTimeout(() => { isApplyingRemoteUpdateRef.current = false; }, 0);
        return;
      }
    };

    socket.onopen = () => {
      setWsConnected(true);
      setWsError(null);
      try {
        if (chatId) {
          currentRoomIdRef.current = chatId;
          socket.send(JSON.stringify({
            type: 'join',
            roomId: chatId,
            user: {
              id: user.id,
              name: user.nombre,
              email: user.email,
            }
          }));
        }
      } catch (e) { }
    };

    socket.onerror = (error) => {
      setWsConnected(false);
      setWsError(error);
      console.error('WebSocket error:', error);
    };

    socket.onclose = () => {
      setWsConnected(false);
    };

    return () => socket.close();
  }, []);


  /* */

  const handleSendTextMessage = () => {
    if (!ws || !wsConnected || !chatId) return;
    ws.send(JSON.stringify({ type: 'message', roomId: chatId, message: 'Hello, world!' }));
  };

  const handleSendRealMessage = () => {
    if (!ws || !wsConnected || !chatId) return;
    ws.send(JSON.stringify({ type: 'message', roomId: chatId, message: 'Hello, world!' }));
  };


  return (
    <div>

      <div className={styles.status}>
        <div>
          Revisar si esta conectado con el websocket
        </div>
        setWs: {JSON.stringify(setWs)}
        setWsConnected: {JSON.stringify(setWsConnected)}
        setWsError: {JSON.stringify(setWsError)}
        setWsMessages: {JSON.stringify(setWsMessages)}
      </div>
      <div className={styles.textarea}>
        <textarea />
        <div>
          <button onClick={() => handleSendTextMessage()}>
            handleSendTextMessage
          </button>
        </div>
        <div>
          <button onClick={() => handleSendRealMessage()}>
            handleSendRealMessage
          </button>
        </div>
      </div>
      <div className={styles.status}>
        <p>
          Esta interfaz es especial
        </p>
        <div>
          <p>
            Quiero revisar que no haya un concepto parecido
            chatgpt, flowgpt, dynamic, alegant, etc..
          </p>
          <p>
            La idea de esta interfaz es que haya un chat que pueda programar el chat principal de @ChatView.
          </p>
          <p>
            Además hacer un buen resumen de las funcionalidades que habrá
            - Crear funcion del chat automaticamente
            - Organizar y escalar de forma horizontal y automatica
            - Mejora la conectividad y colaboracion del chat usando el polling para estabilidad
            - Conectar la plataforma como API para crear anteprecedentes de datos
            - Exportar e individualizar el chat para crear plugins
            - Crear una portabilidad de creación Magica con el movil connected e AI
            - Dar soporte a los plugins que hay ya creados y futuros
          </p>
          <p>
            Este se componete con unas funciones llamadas @meet que tienen diversas funcuncionalidades
          </p>
        </div>
      </div>
      
      {view.logs && (
        <div className={styles.status}>
          <label>
            Mensajes en el chat: {logs.messages || 0}
          </label>
          <label>
            Respuestas programadas: {logs.responses || 0}
          </label>
          <label>
            Errores: {logs.errors || 0}
          </label>
          <label>
            Usos: {logs.uses || 0}
          </label>
          <label>
            Descargadas: {logs.downloads || 0}
          </label>
          <label>
            Tests: {logs.tests || 0}
          </label>
          <label>
            Documentacion: {logs.documentation || 0}
          </label>
        </div>
      )}

 
      <div className={styles.labels}>
      {view.buttonGeneral && (
        <div className={styles.tabs}>
          <label>
            Standard
          </label>
          <button onClick={() => handleSendTextMessage()}>
            SendTextMessage
          </button>
          <button onClick={() => handleSendRealMessage()}>
            SendRealMessage
          </button>
        </div>
      )}
      {view.buttonSetting && (
        <div className={styles.tabs}>
          <label>
            Pro
          </label>
          <button onClick={() => handleClean()}>
            Clean
          </button>
          <button onClick={() => handleClone()}>
            Clonar
          </button>
          <button onClick={() => handleDownload()}>
            Descargar
          </button>
          <button onClick={() => handleDelete()}>
            Borrar
          </button>
        </div>
      )}
      {view.pluginActions && (
        <div className={styles.tabs}>
          <label>
            Plugin - Actions
          </label>
          {actions.map((item) => (
            <button key={item}>
              action ${JSON.stringify(item)}
            </button>
          ))}
        </div>
      )}
      {view.pluginStates && (
        <div className={styles.tabs}>
          <label>
            Plugin - States
          </label>
          {states.map((item) => (
            <button key={item}>
              state ${JSON.stringify(item)}
            </button>
          ))}
        </div>
      )}
      {view.pluginStatus && (
        <div className={styles.tabs}>
          <label>
            Plugin - Status
          </label>
          {status.map((item) => (
            <button key={item}>
              status ${JSON.stringify(item)}
            </button>
          ))}
        </div>
      )}
      {view.pluginUI && (
        <div className={styles.tabs}>
          <label>
            Plugin - UI
          </label>
          {[1, 2, 3].map((item) => (
            <button
              key={item}
              onClick={() => handleOpenUI()}
            >
              ui ${JSON.stringify(item)}
            </button>
          ))}
        </div>
      )}
      </div>

      <Footer />



      !!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!
      !!!!!!!!!!!!!!!!!!!!!!!!!!!!!

      facturagpt: 1.1.0
      info:
         title: NWS API
         description: description API
         version: 1.1.0
      servers: 
          url: https:/api.weather.gov
          description: description API
      paths:
          /points/{latitude},{longitude}:
              get:
                  summary: Returns the nearest weather station
                  description: Returns the nearest weather station
                  parameters:
                      name: office
                      in: path
                      required: true
                      schema:
                          type: string
                      description: Weather



https://chat.openai.com/aip/[id]/oauth/callback

-----
preguntar
https://platform.openai.com/docs/actions/getting-started



1. Acceda a una API para recuperar datos en función de una búsuqeda
2. Acceda a una base de datos relacional
3. Aceda a una base de datos vectorial

    </div>
  );
};

export default ChatViewInterface;




const RenderUI = () => {
  return (
    <div>

      Developer message (mensaje del bot)

      - Instrucciones
      - Capacidades
      - Actions de facturagpt..



      Checklist
       - 
       - 
       - 
       - 


      icon chat
      reasoing behing change:
      Rewrote


      Publisighing
    </div>
  )
}



const MCPUi = () => {
  return (
    <div>
      Conectores facturagpt

      para integraciones de API

      Protocolo de contexto del modelo
      es un protocolo abierto para ampliar modelos
      IA con herramientas y conocimientos adicioales

      Los servivodres MCP se construyen para poner a disposicion
      información, servicios y herramientas a la IA

      Los usuarios PRO y PLUS pueden 
      - configurar
      - conectar
      
    </div>
  )
}