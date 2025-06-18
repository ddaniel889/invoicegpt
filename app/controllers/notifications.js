const webpush = require('web-push');
const {connectDB} = require("./utils");

// const VAPID_PUBLIC_KEY = 'TU_CLAVE_PUBLICA_VAPID';
// const VAPID_PRIVATE_KEY = 'TU_CLAVE_PRIVADA_VAPID';

// Public Key:
// BKyvE1esLMUvLrYRB7c2oQ9dOb96-UARL6Z-FD-Wa0_J92UREJ-Q5We3BHFAHywpFz2TEoBYW5Ah_L2ZfNDBvck

// Private Key:
// y53UHwcZskwbvWJvu5_Sh1m7JhfQ-NR_EaFbtNfJ5U0

// const webpush = require('web-push');

// Generar las claves VAPID
const vapidKeys = webpush.generateVAPIDKeys();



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

      // const payload = JSON.stringify({
      //   title,
      //   body,
      //   icon,
      //   data: {
      //     dateOfArrival: Date.now(),
      //     primaryKey: 1
      //   },
      //   actions: [
      //     {
      //       action: 'explore',
      //       title: 'Ver más'
      //     },
      //     {
      //       action: 'close',
      //       title: 'Cerrar'
      //     }
      //   ]
      // });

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

      if(docNotifications?.status === 'viewed') {
          res.status(200).json({success: true, message: 'Notificación ya ha sido actualizada' });
          return;
      }
      const dataNew = {
          ...docNotifications,
          status: 'viewed',
          viewTime: new Date().toISOString()
      }

      await dbNotifications.insert(dataNew);

      res.status(200).json({success: true, message: 'Notificación vista' });
    } catch (error) {
      // console.error('Error:', error);
      res.status(500).json({success: false,error: error.message, code: '255'});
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

    }catch (error) {
        console.error('Error:', error);
        res.status(500).json({success: false, error: error.message, code: '256'});
    }
}



module.exports = {
  sendTestNotification,
  getVapidPublicKey,
  updateViewNotification,
    getNotificationsStatusNotViewed,

};
