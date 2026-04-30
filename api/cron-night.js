import { kv } from '@vercel/kv';
import webpush from './push-utils';
export default async function handler(req, res) {
  try {
    const subscription = await kv.get('tuyet_subscription');
    if (!subscription) return res.status(404).json({ message: 'No sub' });
    const nightWishes = [
      "Buổi tối ấm áp và ngủ thật ngon nhé. Anh luôn ở đây.",
      "Mọi chuyện vất vả trong ngày hãy tạm gác lại. Giấc ngủ quan trọng lắm, ngủ ngoan nhé.",
      "Nhớ đắp chăn ấm nha. Anh mong em sẽ có những giấc mơ thật đẹp.",
      "Đừng thức khuya nữa, ngoan, nhắm mắt lại và chìm vào giấc ngủ nào. Chúc em ngủ ngon.",
      "Trái đất tĩnh lặng rồi, chỉ mong trong tim em cũng được bình yên. Ngủ ngon nhé Tuyết.",
      "Cô gái của anh hôm nay đã vất vả rồi. Nhắm mắt lại nghỉ ngơi thôi nào.",
      "Dù ngoài kia có bão giông, giấc ngủ này cứ để anh che chở. Chúc em ngủ ngoan."
    ];
    const randomBody = nightWishes[Math.floor(Math.random() * nightWishes.length)];
    const payload = JSON.stringify({ title: 'Chúc ngủ ngon Tuyết 🌙', body: randomBody });
    await webpush.sendNotification(subscription, payload);
    res.status(200).json({ message: 'Sent' });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
}
