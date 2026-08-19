import './logger.js';
import orderService from './orderService.js';

orderService.createOrder({ id: 101, item: 'Laptop' });
orderService.createOrder({ id: 102, item: 'Phone' });