// Import logger để khởi tạo listener trước khi gọi service
require('./logger');
const orderService = require('./orderService');

// Tạo 2 đơn hàng liên tiếp
orderService.createOrder({ id: 101, item: 'Laptop' });
orderService.createOrder({ id: 102, item: 'Phone' });