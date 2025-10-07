import { useDispatch, useSelector } from 'react-redux';
import React, { useState, useEffect } from 'react';
import styles from './Device.module.css';
import apiBackend from "@src/apiBackend.js";
import { useTranslation } from 'react-i18next';
import { IoRemoveCircle } from "react-icons/io5";
import { ReactComponent as IconArrowDown } from './assets/icon-arrow-down.svg';
import { ReactComponent as IconDesktop } from './assets/icon-desktop.svg';
import { ReactComponent as IconLaptop } from './assets/icon-laptop.svg';
import { ReactComponent as IconMobile } from './assets/icon-mobile.svg';
import { ReactComponent as IconTablet } from './assets/icon-tablet.svg';
import { ReactComponent as IconVerify } from './assets/icon-verify.svg';
import { deviceInformation, logoutUser } from '../../../../../../../actions/user';

import { updateSubscription, deleteSubscription, addSubscription } from '../../../../../../../actions/notifications';
import i18n from "../../../../../../../i18";

function urlBase64ToUint8Array(base64String) {
    const padding = '='.repeat((4 - base64String.length % 4) % 4);
    const base64 = (base64String + padding)
        .replace(/\-/g, '+')
        .replace(/_/g, '/');
    const rawData = window.atob(base64);
    const outputArray = new Uint8Array(rawData.length);
    for (let i = 0; i < rawData.length; ++i) {
        outputArray[i] = rawData.charCodeAt(i);
    }
    return outputArray;
}


export const registerPushNotifications = async (userId, token) => {
    try {
        if (!('serviceWorker' in navigator) || !('PushManager' in window)) {
            console.warn('Notificaciones push no soportadas');
            return null;
        }

        const workerRegistration = await navigator.serviceWorker.register('/worker.js');

        const permission = await Notification.requestPermission();
        if (permission !== 'granted') {
            return null;
        }

        const subscription = await workerRegistration.pushManager.subscribe({
            userVisibleOnly: true,
            applicationServerKey: urlBase64ToUint8Array(
                'BDULC8Zkoa2EVdJZn-CMkJAYbPWDzAhON8l00yvhOIQLyx7auPzCptaVZFz9ZabWq7SFT_oIWbTWe3Cj31bbENQ'
            )
        });



        const response = {}

        if (response.ok) {
            return subscription;
        } else {
            console.error('Error al guardar token en backend');
            return null;
        }
    } catch (err) {
        console.error('Error en registerPushNotifications:', err);
        return null;
    }
};

const Device = () => {
    const [t] = useTranslation("accountSetting");

    const dispatch = useDispatch();
    const { user } = useSelector((state) => state.user);

    const [lastSignIn, setLastSignIn] = useState('');
    const [sessions, setSessions] = useState(user.sessions);

    const [browserName, setBrowserName] = useState('');

    const [permission, setPermission] = useState(Notification.permission);
    const [loading, setLoading] = useState(false);
    const [subscription, setSubscription] = useState({});
    const [isExpanded, setIsExpanded] = useState(true);
    const [selectedDevices, setSelectedDevices] = useState([]);
    const [hoveredItem, setHoveredItem] = useState(null);

    const toggleDeviceSelection = (index) => {
        setSelectedDevices(prev =>
            prev.includes(index)
                ? prev.filter(i => i !== index)
                : [...prev, index]
        );
    };
    const toggleExpand = () => {
        setIsExpanded(!isExpanded);
    }


    useEffect(() => {
        const fn = async () => {
            dispatch(deviceInformation())
        }
        fn()
    }, []);


    const demoNotifications = [
        {
            title: "Nueva Factura",
            body: "Se ha generado una nueva factura #F-2024-001",
            icon: "https://cdn-icons-png.flaticon.com/512/1024/1024914.png"
        },
        {
            title: "Recordatorio de Pago",
            body: "Tienes un pago pendiente que vence mañana",
            icon: "https://cdn-icons-png.flaticon.com/512/2489/2489756.png"
        },
        {
            title: "Documento Procesado",
            body: "Tu documento ha sido procesado exitosamente",
            icon: "https://cdn-icons-png.flaticon.com/512/3767/3767084.png"
        }
    ];


    const [swRegistration, setSwRegistration] = useState(null);



    function urlBase64ToUint8Array(base64String) {
        const padding = '='.repeat((4 - base64String.length % 4) % 4);
        const base64 = (base64String + padding)
            .replace(/-/g, '+')
            .replace(/_/g, '/');

        const rawData = window.atob(base64);
        const outputArray = new Uint8Array(rawData.length);

        for (let i = 0; i < rawData.length; ++i) {
            outputArray[i] = rawData.charCodeAt(i);
        }
        return outputArray;
    }


    const handleAddSubscription = async () => {
        try {
            if ('serviceWorker' in navigator) {
                const registration = await navigator.serviceWorker.register('/worker.js');
                setSwRegistration(registration);

                navigator.serviceWorker.ready.then(registration => {
                    registration.active.postMessage({
                        type: 'GET_LOGS'
                    });
                });


                const res = await apiBackend.get("/notifications/vapidPublicKey");
                const vapidPublicKey = res.data;                
                const convertedVapidKey = urlBase64ToUint8Array(vapidPublicKey);


                let subscription = await registration.pushManager.getSubscription();
                const isVapidKeyMatch = (sub, currentKey) => {
                    if (!sub?.options?.applicationServerKey) return false;
                    const existingKey = new Uint8Array(sub.options.applicationServerKey);
                    return existingKey.toString() === currentKey.toString();
                };


                if (!subscription || !isVapidKeyMatch(subscription, convertedVapidKey)) {
                    if (subscription) await subscription.unsubscribe();
                    const newSubscription = await registration.pushManager.subscribe({
                        userVisibleOnly: true,
                        applicationServerKey: convertedVapidKey
                    });
                    subscription = newSubscription;
                }


                const getBrowser = () => {
                    const userAgent = navigator.userAgent;
                    if (/Firefox/i.test(userAgent)) return 'Firefox';
                    if (/Safari/i.test(userAgent) && !/Chrome/i.test(userAgent)) return 'Safari';
                    if (/Edge/i.test(userAgent)) return 'Edge';
                    if (/Opera|OPR/i.test(userAgent)) return 'Opera';
                    if (/Chrome/i.test(userAgent)) return 'Chrome';
                    return 'Unknown';
                };
                const browser = getBrowser();
                setBrowserName(browser);

                const deviceInfo = {
                    type: /Mobi|Android|iPhone|iPad/i.test(navigator.userAgent) ? 'Mobile' : 'Desktop',
                    brand: (() => {
                        if (/iPhone|iPad/i.test(navigator.userAgent)) return 'Apple';
                        if (/Android/i.test(navigator.userAgent)) return 'Android';
                        if (/Windows/i.test(navigator.userAgent)) return 'Windows';
                        if (/Macintosh/i.test(navigator.userAgent)) return 'Mac';
                        return 'Unknown';
                    })(),
                    browser: browser
                };

                setSubscription(subscription);

                const response = await dispatch(updateSubscription({
                    subscription,
                    deviceInfo
                }));

                showNotification();
            }
        } catch (error) {
            console.error('Error registrando SW:', error);
        }
    };

    useEffect(() => {
        const getBrowser = () => {
            const userAgent = navigator.userAgent;
            if (/Firefox/i.test(userAgent)) return 'Firefox';
            if (/Safari/i.test(userAgent) && !/Chrome/i.test(userAgent)) return 'Safari';
            if (/Edge/i.test(userAgent)) return 'Edge';
            if (/Opera|OPR/i.test(userAgent)) return 'Opera';
            if (/Chrome/i.test(userAgent)) return 'Chrome';
            if (/Brave/i.test(userAgent)) return 'Brave';
            return 'Unknown';
        };
        const browser = getBrowser();
        setBrowserName(browser);

        const deviceInfo = {
            type: /Mobi|Android|iPhone|iPad/i.test(navigator.userAgent) ? 'Mobile' : 'Desktop',
            brand: (() => {
                if (/iPhone|iPad/i.test(navigator.userAgent)) return 'Apple';
                if (/Android/i.test(navigator.userAgent)) return 'Android';
                if (/Windows/i.test(navigator.userAgent)) return 'Windows';
                if (/Macintosh/i.test(navigator.userAgent)) return 'Mac';
                return 'Unknown';
            })(),
            browser: browser
        };
    }, []);



    const showNotification = async (notification) => {
        try {
            const testData = {
                title: 'Test Notification',
                body: 'Esta es una notificación de prueba',
                timestamp: Date.now(),
                id: Math.random().toString(36).substr(2, 9)
            };


            const response = await dispatch(addSubscription(testData))
        } catch (error) {
            alert('Error: ' + error.message);
        }
    };


    const handleDeleteSubscription = async (endpoint) => {
        const response = await dispatch(deleteSubscription(endpoint))

    }

    function handleLogoutSession(device, index){
        const user = localStorage.getItem("user");
        const userJson = JSON.parse(user);
        const token = userJson.accessToken;

        dispatch(logoutUser(device.id));
        setSessions(prev => prev.filter((_, i) => i !== index));

        if(token === device.token)
            window.location.href = "/login";
    }

    const languageMap = {
        Español: "es",
        English: "en",
        日本語: "ja",
        普通话: "zh",
        Deutsch: "de",
        Français: "fr",
        Italiano: "it",
        Português: "pt",
    };

    const langCode = languageMap[i18n.language] || "es";

    const currentLang = i18n.language;
    const date = new Date();
    const formattedDate = date.toLocaleDateString(langCode, {
        year: 'numeric',
        month: 'long',
        day: 'numeric'
    });
    const formattedTime = date.toLocaleTimeString(langCode, {
        hour: '2-digit',
        minute: '2-digit'
    });
    useEffect(() => {

        const completeDate = `${formattedDate}, ${formattedTime}`;
        setLastSignIn(completeDate);

    }, [formattedDate, formattedTime]);


    return (
        <div className={styles.container}>
            <div className={styles.panel}>
                <div className={styles.lastSignIn}>
                    <b>
                        {t("lastSignIn")}
                    </b>
                    <p>
                        {lastSignIn}, Safary 198.123.23.23
                    </p>
                </div>
                <div className={styles.totalActiveSessions}>
                    <div className={styles.totalActiveSessionsTitle}>
                        {t("totalActiveSessions")}

                        <div className={styles.totalActiveSessionsCount} onClick={toggleExpand}>
                            {
                                loading ? 'Cargando...' : `(${sessions.length.toString()})`}
                            <IconArrowDown
                                style={{
                                    transform: isExpanded ? 'rotate(180deg)' : 'rotate(0deg)'
                                }} />
                        </div>
                    </div>
                    {isExpanded && (
                        <ul className={styles.totalActiveSessionsList}>
                            {Array.isArray(sessions) && sessions.map((device, index) => {
                                const deviceType = device?.deviceInformation?.type;
                                
                                const browser = device?.deviceInformation?.browser;

                                let deviceIcon;
                                switch (deviceType) {
                                    case 'Desktop':
                                        deviceIcon = <IconDesktop />;
                                        break;
                                    case 'Laptop':
                                        deviceIcon = <IconLaptop />;
                                        break;
                                    case 'Tablet':
                                        deviceIcon = <IconTablet />;
                                        break;
                                    case 'Mobile':
                                        deviceIcon = <IconMobile />;
                                        break;
                                    default:
                                        deviceIcon = <IconMobile />;
                                }
                                return (
                                    <li 
                                        className={styles.totalActiveSessionsItem} 
                                        key={index}
                                        onMouseLeave={() => setHoveredItem(null)}
                                        onMouseEnter={() => setHoveredItem(index)}
                                    >
                                        <div className={styles.totalActiveSessionsItemIcon}>
                                            {deviceIcon}
                                        </div>
                                        <div className={styles.totalActiveSessionsItemInfo}>
                                            <div className={styles.totalActiveSessionsItemInfoTitle}>
                                                <b>
                                                    Desktop-6ITIC5G
                                                </b>
                                                <label />
                                                <p className={styles.totalActiveSessionsItemInfoLocation}>
                                                    {device.city}-{device.country}
                                                </p>
                                            </div>
                                            <div className={styles.totalActiveSessionsItemInfoBrowser}>
                                                <b>
                                                    {browser}
                                                </b>
                                                <label />
                                                <p>
                                                    {device.activeSession ? (
                                                        <span style={{ color: '#00B74A', fontWeight: '500' }}>Activo ahora</span>
                                                    ) : (
                                                        new Date(device.lastSession).toLocaleDateString(langCode, {
                                                            year: 'numeric',
                                                            month: 'short',
                                                            day: 'numeric',
                                                            hour: '2-digit',
                                                            minute: '2-digit'
                                                        })
                                                    )}
                                                </p>
                                            </div>
                                        </div>
                                        {hoveredItem === index && (
                                            <button className={styles.btnCloseSession} onClick={() => handleLogoutSession(device, index)}>
                                                <IoRemoveCircle color="#c5221f" size="1.5rem"/>
                                            </button>
                                        )}
                                        <div className={styles.totalActiveSessionsItemVerify}
                                            onClick={() => toggleDeviceSelection(index)}
                                            style={{ cursor: 'pointer' }}
                                            title="Seleccionar/deseleccionar dispositivo"
                                        >
                                            <div
                                                style={{
                                                    width: '20px',
                                                    height: '20px',
                                                    border: '2px solid #ccc',
                                                    borderRadius: '4px',
                                                    display: 'flex',
                                                    alignItems: 'center',
                                                    justifyContent: 'center',
                                                    backgroundColor: selectedDevices.includes(index) ? '#007bff' : 'transparent',
                                                    color: 'white',
                                                    transition: 'all 0.2s ease'
                                                }}
                                            >
                                                {selectedDevices.includes(index) && <IconVerify />}
                                            </div>
                                        </div>
                                    </li>
                                );
                            })}
                            <button onClick={() => handleAddSubscription()}>Test Notificacion</button>
                        </ul>
                    )}
                    {sessions.length === 0 && <span className={styles.textNoActiveSessions}>No active sessions</span>}
                </div>
            </div>
        </div>
    );
}

export default Device;