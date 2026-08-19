const EventEmitter = require('events');
const config = require('./config');

class OrderService extends EventEmitter {
  createOrder(order) {
    // Emit sự kiện order:created ngay lập tức
    this.emit('order:created', order);

    // Dùng setTimeout mô phỏng xử lý bất đồng bộ
    setTimeout(() => {
      this.emit('order:processed', order);
    }, config.PROCESSING_DELAY_MS);
  }
}

module.exports = new OrderService();