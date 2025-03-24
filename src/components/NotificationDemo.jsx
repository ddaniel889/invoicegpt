import { useState, useEffect } from 'react';
import styles from './NotificationDemo.module.css';

export function NotificationDemo() {
  const [permission, setPermission] = useState(Notification.permission);
  const [loading, setLoading] = useState(false);
  const [subscription, setSubscription] = useState(null);

  const demoNotifications = [
    {
      title: "Nueva Factura",
      body: "Se ha generado una nueva factura #F-2024-001",
      icon: "https://cdn-icons-png.flaticon.com/512/1024/1024914.png" // Icono de factura
    },
    {
      title: "Recordatorio de Pago",
      body: "Tienes un pago pendiente que vence mañana",
      icon: "https://cdn-icons-png.flaticon.com/512/2489/2489756.png" // Icono de pago
    },
    {
      title: "Documento Procesado",
      body: "Tu documento ha sido procesado exitosamente",
      icon: "https://cdn-icons-png.flaticon.com/512/3767/3767084.png" // Icono de documento
    }
  ];


  const [swRegistration, setSwRegistration] = useState(null);



  // Añadir esta función al inicio del archivo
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



  useEffect(() => {
    // Registrar el service worker al cargar el componente
    const registerSW = async () => {
      try {
        if ('serviceWorker' in navigator) {
          const registration = await navigator.serviceWorker.register('/worker.js');
          console.log('Service Worker registrado:', registration);
          setSwRegistration(registration);

          // Esperar a que el SW esté activo
          // await navigator.serviceWorker.ready;
          // console.log('Service Worker está listo');
          navigator.serviceWorker.ready.then(registration => {
            registration.active.postMessage({
              type: 'GET_LOGS'
            });
          });


          const subscription = await registration.pushManager.getSubscription();
          if (!subscription) {
            // Si no hay suscripción, crear una nueva
            const response = await fetch('/api/notifications/vapidPublicKey');
            console.log('vapid', response)
            const vapidPublicKey = await response.text();
            
            const convertedVapidKey = urlBase64ToUint8Array(vapidPublicKey);
            
            await registration.pushManager.subscribe({
              userVisibleOnly: true,
              applicationServerKey: convertedVapidKey
            });
          }
        }
      } catch (error) {
        console.error('Error registrando SW:', error);
      }
    };
    registerSW();
  }, []);

  const showNotification = async (notification) => {
    try {

      // Verificar si tenemos el SW registrado
      if (!swRegistration) {
        throw new Error('Service Worker no registrado');
      }

      // Solicitar permiso
      const permission = await Notification.requestPermission();
      if (permission !== 'granted') {
        throw new Error('Permiso denegado');
      }


      const testData = {
        title: 'Test Notification',
        body: 'Esta es una notificación de prueba',
        timestamp: Date.now(),
        id: Math.random().toString(36).substr(2, 9)
      };

      console.log('[Componente] Enviando notificación:', testData);

      // Enviar mensaje al Service Worker
      swRegistration.active.postMessage({
        type: 'NOTIFICATION_SENT',
        data: testData
      });


      await swRegistration.showNotification(testData.title, {
        body: testData.body,
        data: testData,
        requireInteraction: true
      });


      console.log('Notificación enviada');
    } catch (error) {
      console.log('Error mostrando notificación:', error);
      alert('Error: ' + error.message);
    }
  };

  // const sendTestNotification = async () => {
  //   try {
  //     // Primero obtenemos la suscripción
  //     if ('serviceWorker' in navigator) {
  //       const registration = await navigator.serviceWorker.register('/worker.js');
  //       console.log('Service Worker registrado:', registration);
  //       setSwRegistration(registration);


  //       if (!sub) {
  //         // Si no hay suscripción, creamos una nueva
  //         // const response = await fetch('/api/notifications/vapidPublicKey');
  //         // const vapidPublicKey = await response.text();

  //         const response = await fetch('/api/notifications/vapidPublicKey');
  //         const vapidPublicKey = await response.text();

  //         const convertedVapidKey = urlBase64ToUint8Array(vapidPublicKey);


  //         await registration.pushManager.subscribe({
  //           userVisibleOnly: true,
  //           applicationServerKey: convertedVapidKey
  //         });


  //         // sub = await registration.pushManager.subscribe({
  //         //   userVisibleOnly: true,
  //         //   applicationServerKey: vapidPublicKey
  //         // });

  //         // setSubscription(sub);
  //       }

  //       // Enviamos la notificación de prueba
  //       await fetch('/api/notifications/send-test', {
  //         method: 'POST',
  //         headers: {
  //           'Content-Type': 'application/json',
  //         },
  //         body: JSON.stringify({
  //           subscription: sub,
  //           title: "¡Prueba de Notificación!",
  //           body: "Esta es una notificación de prueba desde FacturaGPT",
  //           icon: "/logo192.png"
  //         })
  //       });
  //     }
  //   } catch (error) {
  //     console.error('Error enviando notificación:', error);
  //     alert('Error al enviar la notificación');
  //   }
  // };

  // Verificar permisos
  console.log('Estado de permisos:', Notification.permission);

  // Verificar registro del Service Worker
  navigator.serviceWorker.getRegistration().then(reg => {
    console.log('Service Worker registrado:', reg);
  });

  return (
    <div className={styles.container}>
      <h2>Demo de Notificaciones</h2>
      {permission} ||| permission?·?$
      {permission !== 'granted' && (
        <div className={styles.permissionSection}>
          <p>Para ver las demos, necesitamos tu permiso para mostrar notificaciones</p>
          <button
            onClick={() => showNotification({
              title: 'Prueba de Notificación',
              body: 'Esta es una notificación de prueba',
              icon: '/logo192.png'
            })}
            disabled={permission === 'denied'}
            className={styles.permissionButton}
          >
            {permission === 'denied'
              ? 'Notificaciones bloqueadas'
              : 'Permitir Notificaciones'}
          </button>
        </div>
      )}

      {permission === 'granted' && (
        <div className={styles.demoSection}>
          <p>!!Haz clic en cualquier ejemplo para ver la notificación:</p>
          <div className={styles.notificationGrid}>
            {demoNotifications.map((notification, index) => (
              <button
                key={index}
                onClick={() => showNotification(notification)}
                disabled={loading}
                className={styles.demoButton}
              >
                <img src={notification.icon} alt="" className={styles.demoIcon} />
                <h3>{notification.title}</h3>
                <p>{notification.body}</p>
              </button>
            ))}
          </div>
        </div>
      )}

      {/* <div>
        <button onClick={sendTestNotification}>
          Enviar Notificación de Prueba
        </button>
      </div> */}
    </div>
  );
} 