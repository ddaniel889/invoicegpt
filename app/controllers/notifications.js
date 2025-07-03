const webpush = require('web-push');
const { connectDB } = require("./utils");

const { catchedAsync } = require("../utils/err");

// const VAPID_PUBLIC_KEY = 'TU_CLAVE_PUBLICA_VAPID';
// const VAPID_PRIVATE_KEY = 'TU_CLAVE_PRIVADA_VAPID';

// Public Key:
// BKyvE1esLMUvLrYRB7c2oQ9dOb96-UARL6Z-FD-Wa0_J92UREJ-Q5We3BHFAHywpFz2TEoBYW5Ah_L2ZfNDBvck

// Private Key:
// y53UHwcZskwbvWJvu5_Sh1m7JhfQ-NR_EaFbtNfJ5U0

// const webpush = require('web-push');

// Generar las claves VAPID
// const vapidKeys = webpush.generateVAPIDKeys();

const vapidKeys = {
    publicKey: 'BDULC8Zkoa2EVdJZn-CMkJAYbPWDzAhON8l00yvhOIQLyx7auPzCptaVZFz9ZabWq7SFT_oIWbTWe3Cj31bbENQ',
    privateKey: 'b3daa92zFnWZ24xuid8pdGV-hQ3MveFmKaiJ9oqgOFE'
}
console.log('\n\nvapidKeys', vapidKeys)


webpush.setVapidDetails(
  'mailto:tu@email.com',
  // 'BKyvE1esLMUvLrYRB7c2oQ9dOb96-UARL6Z-FD-Wa0_J92UREJ-Q5We3BHFAHywpFz2TEoBYW5Ah_L2ZfNDBvck',
  // 'y53UHwcZskwbvWJvu5_Sh1m7JhfQ-NR_EaFbtNfJ5U0'
  vapidKeys.publicKey,
  vapidKeys.privateKey
);

const sendTestNotification = async (req, res) => {
  try {
    const { subscription, title, body, icon } = req.body;

    const payload = JSON.stringify({
      title: 'Test Notification',
      body: 'This is a test notification'
    });


    await webpush.sendNotification(subscription, payload);
    res.status(200).json({ message: 'Notificación enviada' });
  } catch (error) {
    console.error('Error:', error);
    res.status(500).json({ error: error.message });
  }
};

const getVapidPublicKey = (req, res) => {
  res.send(vapidKeys.publicKey);
};

const updateViewNotification = async (req, res) => {
  try {
    const { user } = req;
    const { notificationId } = req.body;
    const id = user._id.split("_").pop();
    const dbNotifications = await connectDB(`db_${id}_notifications`);
    const docNotifications = await dbNotifications.get(notificationId);

    if (docNotifications?.status === 'viewed') {
      res.status(200).json({ success: true, message: 'Notificación ya ha sido actualizada' });
      return;
    }
    const dataNew = {
      ...docNotifications,
      status: 'viewed',
      viewTime: new Date().toISOString()
    }

    await dbNotifications.insert(dataNew);

    res.status(200).json({ success: true, message: 'Notificación vista' });
  } catch (error) {
    // console.error('Error:', error);
    res.status(500).json({ success: false, error: error.message, code: '255' });
  }
};

const getNotificationsStatusNotViewed = async (req, res) => {
  try {
    const { user } = req;
    const id = user._id.split("_").pop();
    const dbNotifications = await connectDB(`db_${id}_notifications`);
    const notifications = await dbNotifications.find({
      selector: {
        $or: [
          { status: { $ne: 'viewed' } },
          { status: { $exists: false } }
        ]
      }
    });

    res.status(200).json({ success: true, notifications });

  } catch (error) {
    console.error('Error:', error);
    res.status(500).json({ success: false, error: error.message, code: '256' });
  }
}












const updateSubscriptionController = async (req, res) => {
  try {
    const user = req.user;
    // const id = user._id.split("_").pop();
    const { subscription, deviceInfo } = req.body;
    console.log('\n\nsubscription', subscription)
    console.log('\n\ndeviceInfo', deviceInfo)
    console.log('\n\nuser', user)

    const db = await connectDB(`db_accounts`);

    const account = await db.get(user._id);

    if (!account) {
      return res.status(404).json({
        success: false,
        message: "Cuenta no encontrada"
      });
    }

    console.log('\n\naccount.subscription', account)

    if (!account.subscription) {
      account.subscription = [];
    }

    const index = account.subscription.findIndex(item => item.keys.endpoint === subscription.endpoint);

    console.log('\n\nindex', index)
    if (index !== -1) {
      // account.subscription[index] = subscription;
      return res.status(200).json({
        success: false,
        message: "Suscripción ya existe"
      });
    }



    account.subscription.push({ keys: subscription, deviceInfo });

    // account.subscription = subscription;
    // await db.insert(account);

    console.log('\n\naccount', account)

    // return res.status(200).json({ 
    //   success: true, 
    //   message: "Suscripción actualizada correctamente" 
    // });

    const result = await db.insert(account);
    console.log('\n\nresult', result)

    return res.status(200).json({
      success: true,
      message: "Suscripción actualizada correctamente"
    });
  } catch (error) {
    console.error("Error actualizando la suscripción:", error);
    return res.status(500).json({
      success: false,
      message: "Error al actualizar la suscripción"
    });
  }
};


const deleteSubscriptionController = async (req, res) => {
  try {
    const user = req.user;
    const { endpoint } = req.body;

    const db = await connectDB(`db_accounts`);

    const account = await db.get(user._id);

    if (!account) {
      return res.status(404).json({
        success: false,
        message: "Cuenta no encontrada"
      });
    }

    const index = account.subscription.findIndex(item => item.keys.endpoint === endpoint);

    console.log('\n\nindex', index)

    if (index === -1) {
      return res.status(404).json({
        success: false,
        message: "Suscripción no encontrada"
      });
    }

    let newSubscription = account.subscription.filter(item => item.keys.endpoint !== endpoint);

    console.log('\n\nnewSubscription', newSubscription)

    account.subscription = newSubscription;

    const result = await db.insert(account);

    return res.status(200).json({
      success: true,
      message: "Suscripción eliminada correctamente"
    });
  } catch (error) {
    console.error("Error al eliminar la suscripción:", error);
    return res.status(500).json({
      success: false,
      message: "Error al eliminar la suscripción"
    });
  }
};


const addSubscriptionController = async (req, res) => {
  try {
    const user = req.user;

    const { title, message } = req.body;

    // const payload = JSON.stringify({
    //   title: "123456",
    //   message: "error"
    // });
    const payload = JSON.stringify({
      title: "¡Hola!",
      body: "Tienes una nueva notificación",
      icon: "/icon.png",
      data: { url: 'https://tusitio.com/ofertas' }
    });

    console.log('\n\npayload', payload)

    const db = await connectDB(`db_accounts`);

    const account = await db.get(user._id);

    if (!account) {
      return res.status(404).json({
        success: false,
        message: "Cuenta no encontrada"
      });
    }

    for (const sub of account.subscription) {
      console.log('\n\nsub', sub)
      const resp = await webpush.sendNotification(sub.keys, payload);
      console.log('\n\nres', resp)
    }

    return res.status(200).json({
      success: true,
      message: "Suscripción agregada correctamente"
    });
  } catch (error) {
    console.error("Error al agregar la suscripción:", error);
    return res.status(500).json({
      success: false,
      message: "Error al agregar la suscripción"
    });
  }
};



module.exports = {
  sendTestNotification: sendTestNotification,
  getVapidPublicKey: getVapidPublicKey,
  updateViewNotification: updateViewNotification,
  getNotificationsStatusNotViewed: getNotificationsStatusNotViewed,

  updateSubscriptionController: updateSubscriptionController,
  deleteSubscriptionController: deleteSubscriptionController,
  addSubscriptionController: addSubscriptionController,

};
