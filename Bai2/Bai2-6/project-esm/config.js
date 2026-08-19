import dotenv from 'dotenv';
import path from 'path';
import { fileURLToPath } from 'url';

// Xử lý __dirname trong ESM để đọc file .env chính xác
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

dotenv.config({ path: path.resolve(__dirname, '.env') });

export default {
  PROCESSING_DELAY_MS: Number(process.env.PROCESSING_DELAY_MS) || 2000,
  LOG_TIMEZONE: process.env.LOG_TIMEZONE || 'UTC'
};