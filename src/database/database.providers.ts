import { DataSource } from 'typeorm';
import { ConfigService } from '../config/config.service';
import { ConfigKey } from '../config/config.key';

export const databaseProviders = [
  {
    provide: 'DATA_SOURCE',
    inject: [ConfigService],
    useFactory: async (configService: ConfigService) => {
      const dataSource = new DataSource({
        type: 'postgres',
        host: configService.get(ConfigKey.DB_HOST),
        port: Number(configService.get(ConfigKey.DB_PORT)),
        username: configService.get(ConfigKey.DB_USERNAME),
        password: configService.get(ConfigKey.DB_PASSWORD),
        database: configService.get(ConfigKey.DB_DATABASE),
        entities: [__dirname + '/../**/*.entity{.ts,.js}'],
        synchronize: true,
      });

      return dataSource.initialize();
    },
  },
];