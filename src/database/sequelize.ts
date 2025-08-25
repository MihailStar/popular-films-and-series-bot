import { Sequelize } from 'sequelize';
import { configuration } from '../common/configuration.js';

const { POSTGRES_URL, isDevelopment } = configuration;

export const sequelize = new Sequelize(
  POSTGRES_URL,
  isDevelopment ? {} : { logging: false },
);
