# Dự đoán và kiểm chứng thứ tự Event Loop

## 1. Dự đoán

Thứ tự xuất hiện của 6 dòng output theo dự đoán:

1. `A: Bắt đầu`
2. `B: Kết thúc đồng bộ`
3. `nextTick`
4. `Promise`
5. `setTimeout`
6. `setImmediate`

## 2. Kết quả thực tế

Kết quả sau khi chạy câu lệnh `node order.js`:

```text
A: Bắt đầu
B: Kết thúc đồng bộ
nextTick
Promise
setTimeout
setImmediate

## 3. Giải thích

Code đồng bộ được ưu tiên chạy ngay lập tức trên Call Stack, nên `A: Bắt đầu` và `B: Kết thúc đồng bộ` xuất hiện đầu tiên. Sau khi Call Stack trống, Node.js sẽ giải quyết toàn bộ Microtask Queue trước khi chuyển sang các tác vụ Macrotask, trong đó callback của `process.nextTick` luôn được ưu tiên xử lý trước callback của `Promise.then` (in ra `nextTick` rồi đến `Promise`). Cuối cùng, Event Loop tiến hành xử lý Macrotask Queue: callback của `setTimeout(..., 0)` tại pha Timers đã đủ thời gian chờ nên được thực thi, sau đó mới tới callback của `setImmediate` nằm ở pha Check.