import { kv } from '@vercel/kv';
import webpush from './push-utils';
export default async function handler(req, res) {
  try {
    const subscription = await kv.get('tuyet_subscription');
    if (!subscription) return res.status(404).json({ message: 'No sub' });
    const morningWishes = [
      "Chúc em một ngày mới thật bình yên và nhẹ nhàng. Đừng quên ăn sáng nhé!",
      "Ngày mới rực rỡ nhé cô gái bé nhỏ của anh. Anh luôn ủng hộ em từ xa.",
      "Mở mắt ra và mỉm cười nhé, mọi muộn phiền rồi sẽ qua thôi. Chào buổi sáng!",
      "Nếu hôm qua có mệt mỏi, hãy bỏ lại phía sau. Hôm nay là một khởi đầu mới. Thương em.",
      "Nhớ mặc đủ ấm khi ra ngoài nhé. Anh mong ngày hôm nay sẽ dịu dàng với em.",
      "Bất luận hôm nay thế nào, em vẫn là điều quý giá nhất. Buổi sáng an lành!",
      "Hôm nay hãy cứ là một đám mây tự do bay lượn trên bầu trời nhé em."
    ];
    const randomBody = morningWishes[Math.floor(Math.random() * morningWishes.length)];
    const payload = JSON.stringify({ title: 'Chào buổi sáng Tuyết ☀️', body: randomBody });
    await webpush.sendNotification(subscription, payload);
    res.status(200).json({ message: 'Sent' });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
}
