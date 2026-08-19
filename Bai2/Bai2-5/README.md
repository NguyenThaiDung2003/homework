# Mini Hệ Thống Xử Lý Đơn Hàng

## Chuẩn Module được chọn
Dự án sử dụng chuẩn **CommonJS (CJS)**.

## Lý do chọn CommonJS
1. **Tính ổn định & Tương thích:** CommonJS là chuẩn module mặc định và lâu đời của Node.js, tương thích hoàn hảo với các thư viện như `dotenv` mà không cần thêm cấu hình `"type": "module"` trong `package.json`.
2. **Cơ chế Singleton Native:** CJS tự động lưu kết quả nạp module vào `require.cache`. Việc này giúp `orderService` duy trì đúng một thể hiện (instance) duy nhất của `EventEmitter` xuyên suốt các file `logger.js` và `index.js`, đảm bảo các listener bắt đúng sự kiện được emit.

## Hướng dẫn chạy dự án
1. Cài đặt thư viện: `npm install dotenv`
2. Chạy ứng dụng: `node index.js`