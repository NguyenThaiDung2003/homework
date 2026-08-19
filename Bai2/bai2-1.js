const EventEmitter = require('events');

// Tạo class OrderService kế thừa từ EventEmitter
class OrderService extends EventEmitter {}

const service = new OrderService();

// Lắng nghe sự kiện mỗi lần emit (dùng .on)
service.on('order:created', (order) => {
  console.log(`[EMAIL] Đã gửi email xác nhận cho đơn hàng #${order.id}`);
});

// Lắng nghe sự kiện chỉ đúng 1 lần duy nhất (dùng .once)
service.once('order:created', () => {
  console.log('[SYSTEM] Đơn hàng đầu tiên đã được khởi tạo trong hệ thống');
});

// Code test với 3 đơn hàng mẫu
const orders = [
  { id: 1, total: 100000 },
  { id: 2, total: 250000 },
  { id: 3, total: 750000 }
];

orders.forEach((order) => {
  service.emit('order:created', order);
});