import { kv } from '@vercel/kv';
export default async function handler(req, res) {
  if (req.method === 'POST') {
    const subscription = req.body;
    await kv.set('tuyet_subscription', subscription);
    res.status(201).json({ success: true });
  } else {
    res.status(405).end('Method Not Allowed');
  }
}
