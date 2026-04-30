export default function handler(req, res) {
  res.status(200).json({ publicKey: process.env.NEXT_PUBLIC_VAPID_KEY || process.env.VAPID_PUBLIC_KEY });
}
