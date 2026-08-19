require('dotenv').config();

const config = {
  PROCESSING_DELAY_MS: Number(process.env.PROCESSING_DELAY_MS) || 2000,
  LOG_TIMEZONE: process.env.LOG_TIMEZONE || 'UTC'
};

module.exports = config;