import { TypeOrmModuleOptions } from '@nestjs/typeorm';
import { ConfigService } from '@nestjs/config';
import { DatabaseConfig } from 'src/config/database-config.interface';

export const typeOrmOptionsFactory = (
  config: ConfigService,
): TypeOrmModuleOptions => {
  const db = config.get<DatabaseConfig>('database');

  if (!db) {
    throw new Error('Database config is not defined');
  }

  return {
    type: 'mysql',
    host: db.host,
    port: db.port,
    username: db.username,
    password: db.password,
    database: db.name,
    autoLoadEntities: true,
    synchronize: false,
  };
};
