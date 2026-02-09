import 'dotenv/config';
import { DataSource } from 'typeorm';
import databaseConfig from '../config/database.config';

const db = databaseConfig();

export const AppDataSource = new DataSource({
  type: 'mysql',
  host: db.host,
  port: db.port,
  username: db.username,
  password: db.password,
  database: db.name,
  entities: ['src/**/*.entity.ts'],
  migrations: ['src/database/migrations/*.ts'],
  synchronize: false,
});
