import { kv } from '@vercel/kv';
import webpush from './push-utils';
export default async function handler(req, res) {
  if (req.method !== 'POST') return res.status(405).end('Method Not Allowed');
  const { message, secret } = req.body;
  if (secret !== 'yeutuyet') return res.status(403).json({ error: 'Unauthorized' });
  try {
    const subscription = await kv.get('tuyet_subscription');
    if (!subscription) return res.status(404).json({ message: 'No sub' });
    const payload = JSON.stringify({ title: 'Tin nhắn từ Anh 💌', body: message });
    await webpush.sendNotification(subscription, payload);
    res.status(200).json({ success: true });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
}
