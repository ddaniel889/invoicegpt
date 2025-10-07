import React, { createContext, useContext } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { useState, useRef, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { v4 as uuidv4 } from 'uuid';

import styles from './ChatViewInterface.module.css';

import {
  clonePlugin
} from '../../../../actions/plugins';

import {
  getPlugins,
  getPlugin,
  postPlugin,
} from '../../../../actions/plugins';

import {
  setWs,
  setWsConnected,
  setWsError,
  setWsPingMs,
  setWsQuality,
  setAuth,
  setTypingUsers,
  setConnections,
  setPluginChats,
  setMessage,
  setMessages,
  setUis,
  setActions,
  setView,
  setLogs,
  setStates,
  setStatus,
} from '../../../../slices/pluginsSlices';

export const WrapperChatContext = createContext(null);

export const useWrapperChat = () => useContext(WrapperChatContext);

const WrapperChatView = ({ children, ...props }) => {
  const { pluginId, chat } = useParams();

  const dispatch = useDispatch();

  const { user } = useSelector((state) => state.user);
  const { workspaceSelected } = useSelector((state) => state.workspace);
  const {
    ws,
    wsConnected,
    wsError,
    wsPingMs,
    wsQuality,
    auth,
    typingUsers,
    connections,
    pluginChats,
    message,
    messages,
    uis,
    actions,
    view,
    logs,
    states,
    status,
  } = useSelector((state) => state.plugins);

  const navigate = useNavigate();

  const clientIdRef = useRef(null);
  if (!clientIdRef.current) {
    try {
      const key = `fgpt_client_id_${pluginId}`;
      let cid = sessionStorage.getItem(key);
      if (!cid) {
        cid = uuidv4();
        sessionStorage.setItem(key, cid);
      }
      clientIdRef.current = cid;
    } catch (e) {
      clientIdRef.current = `${Date.now()}-${Math.random().toString(36).slice(2)}`;
    }
  }
  const clientUser = {
    id: user?.id,
    name: user?.nombre,
    email: '',
    agent: typeof navigator !== 'undefined' ? navigator.userAgent : '',
    clientId: clientIdRef.current,
  };
  const workspaceId = (workspaceSelected && (workspaceSelected._id || workspaceSelected.id)) || user?.id || 'default';

  const wsMessageIdsRef = useRef(new Set());
  const typingUsersMapRef = useRef(new Map());
  const isTypingRef = useRef(false);
  const typingTimeoutRef = useRef(null);
  const currentRoomIdRef = useRef(null);
  const isApplyingRemoteUpdateRef = useRef(false);
  const initializedRef = useRef(false);
  const pingTimerRef = useRef(null);
  const lastPingAtRef = useRef(null);


  const presenceMapRef = useRef(new Map());
  const pendingMessagesRef = useRef([]);
  const messagesRef = useRef(messages);
  const connectionsRef = useRef(connections);

  const MAX_CLIENT_SEEN = 2000;

  useEffect(() => { messagesRef.current = messages; }, [messages]);
  useEffect(() => { connectionsRef.current = connections; }, [connections]);

  const rememberMessageId = (messageId) => {
    const set = wsMessageIdsRef.current;
    set.add(messageId);
    if (set.size > MAX_CLIENT_SEEN) {
      const trimmed = Array.from(set).slice(Math.floor(MAX_CLIENT_SEEN / 2));
      wsMessageIdsRef.current = new Set(trimmed);
    }
  };

  const emitBotUpdate = (payload) => {
    if (!ws || !wsConnected || !pluginId) return;
    if (isApplyingRemoteUpdateRef.current) return;
    try {
      ws.send(JSON.stringify({ type: 'bot_update', roomId: pluginId, payload, user: clientUser }));
    } catch (e) { }
  };


  const handleClone = async () => {
    try {
      if (!workspaceId || !pluginId) return;
      if (data && data.newId) {
        navigate(`/admin/ide/${data.newId}`);
      }
    } catch (e) { }
  }

  const handleDownload = () => {
    dispatch(setActions([...actions, ...actions]));
    dispatch(setMessages([...messages, ...messages]));
  }

  const handleDelete = async () => {
    try {
      if (!workspaceId || !pluginId) return;
      await fetch(`/api/ide/${workspaceId}/chats/${pluginId}`, { method: 'DELETE' });
    } catch (e) { }
    dispatch(setActions([]));
    dispatch(setMessages([]));
    try {
      navigate('/admin/ide');
    } catch (_) { }
  }




  const listChatsFromDB = async () => {
    try {
      const action = await dispatch(getPlugins({}));
      const data = action?.payload || {};
      const list = Array.isArray(data?.plugins) ? data.plugins : [];
      dispatch(setPluginChats(list));
      return list;
    } catch (e) { return []; }
  };

  const loadChatFromDB = async () => {
    try {
      if (!pluginId) return;
      const action = await dispatch(getPlugin({ pluginId }));
      const data = action?.payload || {};
      if (Array.isArray(data?.messages)) dispatch(setMessages(data.messages));
      if (data?.logs) dispatch(setLogs(data.logs));
    } catch (e) { }
  };

  const saveChatToDB = async (nextMessages, nextLogs) => {
    try {
      if (!pluginId) return;
      await dispatch(postPlugin({ pluginId, messages: Array.isArray(nextMessages) ? nextMessages : [], logs: nextLogs || {} }));
    } catch (e) { }
  };

  const openChatIdFromList = (id) => {
    if (!id) return;
    navigate(`/admin/ide/${id}`);
  };

  const cloneChatIdFromList = async (id) => {
    try {
      if (!workspaceId || !id) return;
      alert('cloneChatIdFromList')
      // const data = await res.json();
      if (data?.newId) navigate(`/admin/ide/${data.newId}`);
    } catch (e) { }
  };

  const deleteChatIdFromList = async (id) => {
    try {
      if (!workspaceId || !id) return;
      alert('deleteChatIdFromList')
      // await fetch(`/api/ide/${workspaceId}/chats/${id}`, { method: 'DELETE' });
      // await listChatsFromDB();
      if (id === pluginId) navigate('/admin/ide');
    } catch (e) { }
  };



  // Emit typing: send once on start, extend timer with each keystroke, stop after 3000ms inactivity
  const emitTyping = () => {
    if (!ws || !wsConnected || !pluginId) return;
    const wasTyping = isTypingRef.current === true;
    if (!wasTyping) {
      isTypingRef.current = true;
      try { ws.send(JSON.stringify({ type: 'typing', roomId: pluginId, user: clientUser })); } catch (e) { }
      // immediately reflect local typing in UI
      try {
        const key = clientUser.id || clientUser.name || clientUser.clientId || 'anon';
        const map = typingUsersMapRef.current;
        map.set(key, clientUser.name || 'Usuario');
        dispatch(setTypingUsers(Array.from(map.values())));
        {
          const tMap = typingUsersMapRef.current;
          const prevConns = Array.isArray(connectionsRef.current) ? connectionsRef.current : [];
          const nextConns = prevConns.map(c => {
            const cKey = c.userId || c.userName || c.connectionId || 'anon';
            return { ...c, typing: !!(c.typing || tMap.has(cKey)) };
          });
          dispatch(setConnections(nextConns));
          connectionsRef.current = nextConns;
        }
      } catch (_) { }
    }
    clearTimeout(typingTimeoutRef.current);
    typingTimeoutRef.current = setTimeout(() => {
      isTypingRef.current = false;
      try { ws.send(JSON.stringify({ type: 'stop_typing', roomId: pluginId, user: clientUser })); } catch (e) { }
      try {
        const key = clientUser.id || clientUser.name || clientUser.clientId || 'anon';
        const map = typingUsersMapRef.current;
        map.delete(key);
        dispatch(setTypingUsers(Array.from(map.values())));
        {
          const tMap = typingUsersMapRef.current;
          const prevConns = Array.isArray(connectionsRef.current) ? connectionsRef.current : [];
          const nextConns = prevConns.map(c => {
            const cKey = c.userId || c.userName || c.connectionId || 'anon';
            return { ...c, typing: !!(c.typing || tMap.has(cKey)) };
          });
          dispatch(setConnections(nextConns));
          connectionsRef.current = nextConns;
        }
      } catch (_) { }
    }, 3000);
  };


  /* */

  const handleSendTextMessage = (props) => {
    console.log('handleSendTextMessage-ws', ws, wsConnected, pluginId)
    console.log('handleSendTextMessage', message)

    let sendMessage = message;
    if (props) {
      console.log('handleSendTextMessage-props', props)
      sendMessage = props;
    }

    try {
      const match = (sendMessage || '').toString().match(/@\[(.+?)\]/);
      if (match && match[1]) {
        const titleOrLabel = match[1].trim();
        handleSendUI(titleOrLabel);
        dispatch(setMessage(''));
        return;
      }
    } catch (_) { }

    const messageId = `${Date.now()}-${Math.random().toString(36).slice(2)}`;
    const now = Date.now();
    const payload = { text: sendMessage || 'not-found', timestamp: now, userId: clientUser.id, userName: clientUser.name };
    const localEcho = {
      ...payload,
      messageId,
      userId: clientUser.id,
      userName: clientUser.name,
      status: 'sent',
      local: true,
    };

    {
      const prevList = Array.isArray(messagesRef.current) ? messagesRef.current : [];
      const next = [...prevList, localEcho];
      try { saveChatToDB(next, logs); } catch (_) { }
      dispatch(setMessages(next));
      messagesRef.current = next;
    }
    try {
      if (ws && wsConnected && pluginId) {
        ws.send(JSON.stringify({ type: 'message', roomId: pluginId, messageId, payload, user: clientUser }));
      } else {
        pendingMessagesRef.current.push({ messageId, payload });
      }
    } catch (_) {
      try { pendingMessagesRef.current.push({ messageId, payload }); } catch (_) { }
    }
    dispatch(setMessage(''));
  };

  const handleSendUI = (uiOrLabel) => {
    if (!ws || !wsConnected || !pluginId) return;
    const escapeRegExp = (s) => (s || '').toString().replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    const parseJsonSafe = (text) => {
      if (!text || typeof text !== 'string') return {};
      try { return JSON.parse(text); } catch { return {}; }
    };
    const applyTemplate = (html, varsObj) => {
      let out = (html || '').toString();
      const vars = varsObj && typeof varsObj === 'object' ? varsObj : {};
      for (const key of Object.keys(vars)) {
        const pattern = new RegExp(`\\[${escapeRegExp(key)}\\]`, 'g');
        out = out.replace(pattern, `${vars[key] ?? ''}`);
      }
      return out;
    };
    const findBy = (val) => (val || '').toString().trim().toLowerCase();
    const pick = (item) => item && typeof item === 'object' ? item : null;
    let item = null;
    if (uiOrLabel && typeof uiOrLabel === 'object') {
      item = pick(uiOrLabel);
    } else {
      const key = findBy(uiOrLabel);
      item = (uis || []).find(u => findBy(u.title) === key || findBy(u.label) === key) || null;
    }
    if (!item) return;
    const varsText = typeof item.variablesJson === 'string'
      ? item.variablesJson
      : (item.variables ? JSON.stringify(item.variables, null, 2) : '');
    const varsObj = parseJsonSafe(varsText);
    const htmlToSend = applyTemplate(item.html, varsObj);
    const messageId = `${Date.now()}-${Math.random().toString(36).slice(2)}`;
    const now = Date.now();
    const payload = {
      text: `[ui:${item.label}]`,
      timestamp: now,
      userId: clientUser.id,
      userName: clientUser.name,
      type: 'ui',
      ui: { title: item.title, label: item.label, html: htmlToSend }
    };
    const localEcho = { ...payload, messageId, status: 'sent', local: true };
    {
      const prevList = Array.isArray(messagesRef.current) ? messagesRef.current : [];
      const next = [...prevList, localEcho];
      try { saveChatToDB(next, logs); } catch (_) { }
      dispatch(setMessages(next));
      messagesRef.current = next;
    }
    ws.send(JSON.stringify({ type: 'message', roomId: pluginId, messageId, payload, user: clientUser }));
  };

  const handleSendAction = (actionOrPayload) => {
    if (!ws || !wsConnected || !pluginId) return;
    const actionObj = actionOrPayload && typeof actionOrPayload === 'object' ? actionOrPayload : { key: String(actionOrPayload || 'action'), scripts: [] };
    const messageId = `${Date.now()}-${Math.random().toString(36).slice(2)}`;
    const now = Date.now();
    const payload = {
      text: `[action:${actionObj.key}]`,
      timestamp: now,
      userId: clientUser.id,
      userName: clientUser.name,
      type: 'action',
      action: {
        key: actionObj.key,
        scripts: Array.isArray(actionObj.scripts) ? actionObj.scripts.map(s => ({ name: s.name, code: s.code })) : []
      }
    };
    const localEcho = { ...payload, messageId, status: 'sent', local: true };
    {
      const prevList = Array.isArray(messagesRef.current) ? messagesRef.current : [];
      const next = [...prevList, localEcho];
      try { saveChatToDB(next, logs); } catch (_) { }
      dispatch(setMessages(next));
      messagesRef.current = next;
    }
    try {
      ws.send(JSON.stringify({ type: 'message', roomId: pluginId, messageId, payload, user: clientUser }));
    } catch (_) { }
  };

  const handleSendRealMessage = () => {
    if (!ws || !wsConnected || !pluginId) return;
    const messageId = `${Date.now()}-${Math.random().toString(36).slice(2)}`;
    const payload = { text: message || 'Hello, world!', timestamp: Date.now(), userId: clientUser.id, userName: clientUser.name };
    ws.send(JSON.stringify({ type: 'message', roomId: pluginId, messageId, payload, user: clientUser }));
  };




  const removeLogin = () => {
    try {
      if (ws && wsConnected && pluginId) {
        ws.send(JSON.stringify({ type: 'logout', roomId: pluginId, user: clientUser }));
      }
    } catch (_) { }
    try { ws && ws.close(4001, 'logout'); } catch (_) { }
    dispatch(setAuth({ authorized: false, reason: 'logout' }));
  };

  const handleSendConnectionMessage = (text) => {
    if (!ws || !wsConnected || !pluginId) return;
    const messageId = `${Date.now()}-${Math.random().toString(36).slice(2)}`;
    const now = Date.now();
    const payload = { text: text || '', timestamp: now, userId: clientUser.id, userName: clientUser.name, type: 'connection', meta: { scope: 'ide_connection' } };
    const localEcho = { ...payload, messageId, status: 'sent', local: true };
    {
      const prevList = Array.isArray(messagesRef.current) ? messagesRef.current : [];
      const next = [...prevList, localEcho];
      try { saveChatToDB(next, logs); } catch (_) { }
      dispatch(setMessages(next));
      messagesRef.current = next;
    }
    try {
      ws.send(JSON.stringify({ type: 'message', roomId: pluginId, messageId, payload, user: clientUser }));
    } catch (_) { }
  };

  const handleClearChat = async () => {
    try {
      await saveChatToDB([], logs);
    } catch (_) { }
    dispatch(setMessages([]));
  };


  const handleView = (viewKey) => {
    const keys = Object.keys(view || {});
    const next = keys.reduce((acc, key) => ({ ...acc, [key]: false }), {});
    next[viewKey] = true;
    dispatch(setView(next));
  };



  useEffect(() => {
    const idFromRoute = pluginId || chat;
    console.log('idFromRoute', idFromRoute)
    if (!idFromRoute) {
      let newId = uuidv4();
      alert(`/admin/ide/${newId}`)
      navigate(`/admin/ide/${newId}`);
      return;
    }
    // setChatId(idFromRoute);
  }, [pluginId]);


  /* */
  useEffect(() => {
    if (!pluginId) return;
    if (initializedRef.current) return;
    initializedRef.current = true;
    console.log('useEffect-chatId', pluginId)
    // const protocol = window.location.protocol === 'https:' ? 'wss' : 'ws';
    // const socketUrl = `${protocol}://${window.location.host}/ws`;
    // const socket = new WebSocket(socketUrl);
    const socket = new WebSocket('ws://212.47.251.48:3004/ws');
    console.log('socket', socket)
    dispatch(setWs(socket));


    socket.onmessage = (event) => {
      let data = null;
      try { data = JSON.parse(event.data); } catch (e) { return; }
      if (!data || !data.type) return;

      if (data.type === 'pong') {
        const clientAt = Number(data.clientAt) || 0;
        const now = Date.now();
        const rtt = clientAt ? Math.max(0, now - clientAt) : null;
        if (typeof rtt === 'number' && isFinite(rtt) && rtt < 60000) {
          dispatch(setWsPingMs(rtt));
          const q = (!ws || !wsConnected) ? 'desconectada' : (rtt <= 100 ? 'buena' : rtt <= 250 ? 'mediana' : 'mala');
          dispatch(setWsQuality(q));
        }
        return;
      }

      if (data.type === 'unauthorized' || data.type === 'forbidden' || data.code === 401 || data.code === 403) {
        dispatch(setAuth({ authorized: false, reason: data.reason || 'unauthorized' }));
        return;
      }

      if (data.type === 'typing' || data.type === 'stop_typing') {
        const userObj = data.user || data.payload?.user || {};
        const tUserId = data.userId || userObj.id || userObj.userId || userObj.clientId || data.clientId || data.connectionId;
        const tUserName = data.userName || userObj.name || userObj.userName || 'Usuario';
        const key = tUserId || tUserName || 'anon';
        const map = typingUsersMapRef.current;
        if (data.type === 'typing') {
          map.set(key, tUserName);
        } else {
          map.delete(key);
        }
        dispatch(setTypingUsers(Array.from(map.values())));
        {
          const tMap = typingUsersMapRef.current;
          const prevConns = Array.isArray(connectionsRef.current) ? connectionsRef.current : [];
          const nextConns = prevConns.map(c => {
            const cKey = c.userId || c.userName || c.connectionId || 'anon';
            return { ...c, typing: !!(c.typing || tMap.has(cKey)) };
          });
          dispatch(setConnections(nextConns));
          connectionsRef.current = nextConns;
        }
        {
          const tMap = typingUsersMapRef.current;
          const prevConns = Array.isArray(connectionsRef.current) ? connectionsRef.current : [];
          const nextConns = prevConns.map(c => {
            const cKey = c.userId || c.userName || c.connectionId || 'anon';
            return { ...c, typing: !!(c.typing || tMap.has(cKey)) };
          });
          dispatch(setConnections(nextConns));
          connectionsRef.current = nextConns;
        }
        return;
      }
      if (data.type === 'presence_snapshot' || data.type === 'presence_update') {
        const list = Array.isArray(data.connections) ? data.connections : [];
        const map = presenceMapRef.current;
        list.forEach(item => {
          if (!item || !item.connectionId) return;
          map.set(item.connectionId, item);
        });
        let all = Array.from(map.values());
        const tMap = typingUsersMapRef.current;
        all = all.map(c => {
          const cKey = c.userId || c.userName || c.connectionId || 'anon';
          return { ...c, typing: !!(c.typing || tMap.has(cKey)) };
        });
        const statusRank = { active: 0, pending: 1, inactive: 2 };
        all.sort((a, b) => {
          const ra = statusRank[a.status] ?? 3;
          const rb = statusRank[b.status] ?? 3;
          if (ra !== rb) return ra - rb;
          if (!!b.typing - !!a.typing) return (b.typing ? 1 : 0) - (a.typing ? 1 : 0);
          if (!!b.visible - !!a.visible) return (b.visible ? 1 : 0) - (a.visible ? 1 : 0);
          return (b.lastSeenAt || 0) - (a.lastSeenAt || 0);
        });
        dispatch(setConnections(all));
        return;
      }

      if (data.type === 'message') {
        const { messageId, payload } = data;
        if (messageId && wsMessageIdsRef.current.has(messageId)) return;
        if (messageId) rememberMessageId(messageId);
        if (!payload) return;
        const incomingTimestamp = payload?.timestamp;
        const enriched = {
          ...payload,
          messageId,
          userId: data.userId,
          userName: data.userName,
          serverTimestamp: data.serverTimestamp,
          status: 'delivered',
        };
        {
          const prev = Array.isArray(messagesRef.current) ? messagesRef.current : [];
          const idx = messageId ? prev.findIndex(m => m.messageId === messageId) : -1;
          if (idx >= 0) {
            const copy = [...prev];
            copy[idx] = { ...copy[idx], ...enriched, status: 'delivered' };
            try { saveChatToDB(copy, logs); } catch (_) { }
            dispatch(setMessages(copy));
            messagesRef.current = copy;
          } else {
            if (!(incomingTimestamp && prev.some(m => m.timestamp === incomingTimestamp && m.text === payload?.text))) {
              const next = [...prev, enriched];
              emitBotUpdate(enriched);
              try { saveChatToDB(next, logs); } catch (_) { }
              dispatch(setMessages(next));
              messagesRef.current = next;
            }
          }
        }
        try {
          if (data.userId !== clientUser.id && !document.hidden) {
            ws && ws.send(JSON.stringify({ type: 'read', roomId: pluginId, messageId, user: clientUser }));
          }
        } catch (_) { }
        return;
      }

      if (data.type === 'delivered') {
        const { messageId } = data;
        if (!messageId) return;
        {
          const prev = Array.isArray(messagesRef.current) ? messagesRef.current : [];
          const idx = prev.findIndex(m => m.messageId === messageId);
          if (idx !== -1) {
            const copy = [...prev];
            copy[idx] = { ...copy[idx], status: 'delivered' };
            try { saveChatToDB(copy, logs); } catch (_) { }
            dispatch(setMessages(copy));
            messagesRef.current = copy;
          }
        }
        return;
      }

      if (data.type === 'read') {
        const { messageId } = data;
        if (!messageId) return;
        {
          const prev = Array.isArray(messagesRef.current) ? messagesRef.current : [];
          const idx = prev.findIndex(m => m.messageId === messageId);
          if (idx !== -1) {
            const copy = [...prev];
            copy[idx] = { ...copy[idx], status: 'read', readAt: Date.now() };
            try { saveChatToDB(copy, logs); } catch (_) { }
            dispatch(setMessages(copy));
            messagesRef.current = copy;
          }
        }
        return;
      }

      if (data.type === 'bot_update') {
        const { payload } = data;
        if (!payload) return;
        isApplyingRemoteUpdateRef.current = true;
        {
          const prev = Array.isArray(messagesRef.current) ? messagesRef.current : [];
          const idx = payload?.timestamp ? prev.findIndex(m => m.timestamp === payload.timestamp) : -1;
          const next = idx >= 0 ? (() => { const copy = [...prev]; copy[idx] = { ...copy[idx], ...payload }; return copy; })() : [...prev, payload];
          dispatch(setMessages(next));
          messagesRef.current = next;
        }
        setTimeout(() => { isApplyingRemoteUpdateRef.current = false; }, 0);
        try { saveChatToDB(messagesRef.current, logs); } catch (_) { }
        return;
      }
    };

    socket.onopen = () => {
      console.log('socket.onopen')
      dispatch(setWsConnected(true));
      dispatch(setWsError(null));
      try { dispatch(setWsQuality('mediana')); } catch (_) {}
      try {
        if (pluginId) {
          currentRoomIdRef.current = pluginId;
          socket.send(JSON.stringify({ type: 'join', roomId: pluginId, user: clientUser }));
        }
      } catch (e) { }
      try {
        if (pingTimerRef.current) { clearInterval(pingTimerRef.current); pingTimerRef.current = null; }
        const sendPing = () => {
          try {
            lastPingAtRef.current = Date.now();
            socket.send(JSON.stringify({ type: 'ping', roomId: pluginId, payload: { at: lastPingAtRef.current }, user: clientUser }));
          } catch (_) {}
        };
        sendPing();
        pingTimerRef.current = setInterval(sendPing, 5000);
      } catch (_) {}
      try {
        socket.send(JSON.stringify({ type: 'visibility', roomId: pluginId, payload: { visible: !document.hidden }, user: clientUser }));
      } catch (e) { }
      try {
        const pending = pendingMessagesRef.current || [];
        if (pending.length > 0) {
          pending.forEach(({ messageId, payload }) => {
            socket.send(JSON.stringify({ type: 'message', roomId: pluginId, messageId, payload, user: clientUser }));
          });
          pendingMessagesRef.current = [];
        }
      } catch (_) { }
      try { loadChatFromDB(); } catch (_) { }
      try { listChatsFromDB(); } catch (_) { }
    };

    socket.onerror = (error) => {
      console.log('socket.onerror', error)
      dispatch(setWsConnected(false));
      dispatch(setWsError(error));
      try { if (pingTimerRef.current) { clearInterval(pingTimerRef.current); pingTimerRef.current = null; } } catch (_) {}
      try { dispatch(setWsPingMs(null)); dispatch(setWsQuality('desconectada')); } catch (_) {}
      console.error('WebSocket error:', error);
    };

    socket.onclose = (evt) => {
      console.log('WebSocket close:', { code: evt.code, reason: evt.reason, wasClean: evt.wasClean });

      dispatch(setWsConnected(false));
      try { if (pingTimerRef.current) { clearInterval(pingTimerRef.current); pingTimerRef.current = null; } } catch (_) {}
      try { dispatch(setWsPingMs(null)); dispatch(setWsQuality('desconectada')); } catch (_) {}
      if ([4001, 4003, 4401, 4403, 1008].includes(evt.code)) {
        dispatch(setAuth({ authorized: false, reason: evt.reason || 'unauthorized' }));
      }
    };

    return () => socket.close();
  }, [pluginId]);

  useEffect(() => {
    if (!pluginId) return;
    loadChatFromDB();
    listChatsFromDB();
  }, [pluginId]);

  useEffect(() => {
    if (!pluginId) return;
    try {
      const key = `fgpt_ui_${pluginId}`;
      const raw = localStorage.getItem(key);
      if (!raw) return;
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed)) {
        dispatch(setUis(parsed));
      }
    } catch (_) { }
  }, [pluginId, dispatch]);

  useEffect(() => {
    if (!pluginId) return;
    try {
      const key = `fgpt_ui_${pluginId}`;
      localStorage.setItem(key, JSON.stringify(Array.isArray(uis) ? uis : []));
    } catch (_) { }
  }, [pluginId, uis]);

  useEffect(() => {
    if (!pluginId) return;
    try {
      const key = `fgpt_actions_${pluginId}`;
      const raw = localStorage.getItem(key);
      if (!raw) return;
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed)) {
        dispatch(setActions(parsed));
      }
    } catch (_) { }
  }, [pluginId, dispatch]);

  useEffect(() => {
    if (!pluginId) return;
    try {
      const key = `fgpt_actions_${pluginId}`;
      localStorage.setItem(key, JSON.stringify(Array.isArray(actions) ? actions : []));
    } catch (_) { }
  }, [pluginId, actions]);

  useEffect(() => {
    const onVisibility = () => {
      if (!ws || !wsConnected || !pluginId) return;
      try {
        ws.send(JSON.stringify({ type: 'visibility', roomId: pluginId, payload: { visible: !document.hidden }, user: clientUser }));
      } catch (e) { }
    };
    document.addEventListener('visibilitychange', onVisibility);
    return () => document.removeEventListener('visibilitychange', onVisibility);
  }, [ws, wsConnected, pluginId]);




  const contextValue = {
    handleView,
    view,
    setView,
    logs,
    actions,
    message,
    setMessage,
    messages,
    setMessages,
    ws,
    wsConnected,
    wsError,
    wsPingMs,
    wsQuality,
    typingUsers,
    connections,
    emitTyping,
    auth,
    removeLogin,
    pluginChats,
    refreshChats: listChatsFromDB,
    openChatId: openChatIdFromList,
    cloneChatId: cloneChatIdFromList,
    deleteChatId: deleteChatIdFromList,
    handleSendTextMessage,
    handleSendRealMessage,
    handleSendConnectionMessage,
    handleClone,
    handleDownload,
    handleDelete,
    handleClearChat,
    uis,
    handleSendUI,
    handleSendAction,
    pluginId,
    states,
    status,
  };

  return (
    <WrapperChatContext.Provider value={contextValue}>
      <div
        {...props}
        className={styles.wrapperChatView}
      >
        {children}
      </div>
    </WrapperChatContext.Provider>
  );
};

export default WrapperChatView;