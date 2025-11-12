import dotenv from 'dotenv';

dotenv.config();

export interface EnvironmentConfig {
  mongodbUri: string;
  port: number;
  nodeEnv: 'development' | 'test' | 'production';
  logging: boolean;
}

export type AppConfig = Record<'development' | 'test' | 'production', EnvironmentConfig>;

const config: AppConfig = {
  development: {
    mongodbUri: process.env.MONGODB_URI || 'mongodb://localhost:27017/myapp_dev',
    port: Number(process.env.PORT) || 3000,
    nodeEnv: 'development',
    logging: true,
  },
  test: {
    mongodbUri: process.env.MONGODB_URI || 'mongodb://localhost:27017/myapp_test',
    port: Number(process.env.PORT) || 3000,
    nodeEnv: 'test',
    logging: false,
  },
  production: {
    mongodbUri: process.env.MONGODB_URI || 'mongodb://localhost:27017/myapp_prod',
    port: Number(process.env.PORT) || 3000,
    nodeEnv: 'production',
    logging: false,
  },
};

export default config;
