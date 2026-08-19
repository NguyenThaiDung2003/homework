const EventEmitter = require('events');

// 1. Khai báo NotificationCenter extends EventEmitter
class NotificationCenter extends EventEmitter {}

const notifier = new NotificationCenter();

// 2. Lắng nghe sự kiện 'error' của EventEmitter (bắt buộc để tránh crash ứng dụng khi throw error)
notifier.on('error', (err) => {
  console.log(`[ERROR HANDLER] Đã bắt được lỗi: ${err.message}`);
});

// 3. Đăng ký 2 listener độc lập cho 'user:registered'
notifier.on('user:registered', (data) => {
  console.log(`[EMAIL] Gửi email chào mừng người dùng: ${data.name}`);
});

notifier.on('user:registered', (data) => {
  console.log(`[STATS] Cập nhật số lượng người dùng mới: +1 (${data.name})`);
});

// 4. Đăng ký 2 listener độc lập cho 'order:created'
notifier.on('order:created', (data) => {
  console.log(`[EMAIL] Gửi xác nhận đơn #${data.id}`);
});

notifier.on('order:created', (data) => {
  console.log(`[STATS] Cập nhật doanh thu: +${data.total}`);
});

// 5. Đăng ký 2 listener độc lập cho 'order:cancelled'
notifier.on('order:cancelled', (data) => {
  console.log(`[EMAIL] Gửi thông báo hủy đơn #${data.id}`);
});

// Listener cố tình kiểm tra và phát sự kiện 'error' khi total > 1000000
notifier.on('order:cancelled', (data) => {
  if (data.total > 1000000) {
    notifier.emit('error', new Error(`Giá trị đơn hủy #${data.id} quá lớn (${data.total})`));
    return;
  }
  console.log(`[STATS] Trừ doanh thu đơn hủy #${data.id}: -${data.total}`);
});

// 6. Kịch bản test: Emit tối thiểu 5 sự kiện (có 1 sự kiện gây lỗi)
console.log('=== BẮT ĐẦU CHẠY KỊCH BẢN TEST ===\n');

// Sự kiện 1: User đăng ký
notifier.emit('user:registered', { name: 'Nguyen Van A' });

// Sự kiện 2: Tạo đơn hàng thành công
notifier.emit('order:created', { id: 101, total: 500000 });

// Sự kiện 3: Hủy đơn hàng hợp lệ
notifier.emit('order:cancelled', { id: 102, total: 200000 });

// Sự kiện 4: Hủy đơn hàng GÂY LỖI (total > 1000000)
notifier.emit('order:cancelled', { id: 103, total: 2000000 });

// Sự kiện 5: Tạo đơn hàng tiếp theo (Chứng minh chương trình KHÔNG bị crash)
notifier.emit('order:created', { id: 104, total: 300000 });

console.log('\n=== KẾT THÚC KỊCH BẢN TEST (CHƯƠNG TRÌNH VẪN CHẠY BÌNH THƯỜNG) ===');