import dotenv from 'dotenv';

dotenv.config();

const config = {
  port: process.env.PORT || 4000,
  databaseUrl: process.env.DATABASE_URL as string,
  // Using standard API_KEY env var
  geminiApiKey: process.env.GEMINI_API_KEY || process.env.API_KEY,
  jwt: {
    accessSecret: process.env.JWT_SECRET || 'default_dev_secret',
    refreshSecret: process.env.JWT_REFRESH_SECRET || 'default_dev_refresh',
    accessExpiration: '15m',
    refreshExpiration: '7d',
  },
};

export default config;
