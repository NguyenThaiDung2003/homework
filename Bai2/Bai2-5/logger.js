const orderService = require('./orderService');

// Đăng ký lắng nghe sự kiện order:created
orderService.on('order:created', (order) => {
  const timestamp = new Date().toISOString();
  console.log(`[${timestamp}] Đơn hàng #${order.id} - created`);
});

// Đăng ký lắng nghe sự kiện order:processed
orderService.on('order:processed', (order) => {
  const timestamp = new Date().toISOString();
  console.log(`[${timestamp}] Đơn hàng #${order.id} - processed`);
});