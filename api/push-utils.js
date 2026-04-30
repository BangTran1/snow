const webpush = require('web-push');
const publicVapidKey = process.env.NEXT_PUBLIC_VAPID_KEY || process.env.VAPID_PUBLIC_KEY;
const privateVapidKey = process.env.VAPID_PRIVATE_KEY;
if (publicVapidKey && privateVapidKey) {
  try {
    webpush.setVapidDetails('mailto:test@example.com', publicVapidKey, privateVapidKey);
  } catch(e) { console.error('Error setting VAPID', e); }
}
module.exports = webpush;
