require('dotenv').config();

// Biến đếm số lần module được nạp
let initCount = 0;
initCount++; // Đặt ngoài các hàm export, tăng lên 1 khi module load lần đầu

// Thứ tự độ ưu tiên: info (0) < warn (1) < error (2)
const LEVELS = {
  info: 0,
  warn: 1,
  error: 2
};

// Đọc LOG_LEVEL từ biến môi trường, mặc định là 'info' nếu không khai báo
const currentLevelName = (process.env.LOG_LEVEL || 'info').toLowerCase();
const currentLevel = LEVELS[currentLevelName] !== undefined ? LEVELS[currentLevelName] : LEVELS.info;

function info(msg) {
  if (LEVELS.info >= currentLevel) {
    console.log(`[INFO] ${msg}`);
  }
}

function warn(msg) {
  if (LEVELS.warn >= currentLevel) {
    console.log(`[WARN] ${msg}`);
  }
}

function error(msg) {
  if (LEVELS.error >= currentLevel) {
    console.log(`[ERROR] ${msg}`);
  }
}

// Export 3 hàm log và thuộc tính getter để truy cập initCount
module.exports = {
  info,
  warn,
  error,
  get initCount() {
    return initCount;
  }
};