const webpush = require('web-push');

export default function handler(req, res) {
  try {
    const vapidKeys = webpush.generateVAPIDKeys();
    res.status(200).json({
      message: "Copy the keys below and add them as Environment Variables on Vercel.",
      NEXT_PUBLIC_VAPID_KEY: vapidKeys.publicKey,
      VAPID_PRIVATE_KEY: vapidKeys.privateKey
    });
  } catch (e) {
    res.status(500).json({ error: e.message });
  }
}
