import { Injectable } from '@nestjs/common';
import * as fs from 'fs';
import * as path from 'path';
import { parse } from 'dotenv';
import { ConfigKey } from './config.key';

@Injectable()
export class ConfigService {
  private readonly envConfig: Record<string, string>;

  constructor() {
    const isDevelopmentEnv = process.env.NODE_ENV !== 'production';

    const envFilePath = isDevelopmentEnv
      ? path.resolve(__dirname, '../../.env.development')
      : path.resolve(__dirname, '../../.env.production');

    if (!fs.existsSync(envFilePath)) {
      console.error(`No existe el archivo: ${envFilePath}`);
      process.exit(0);
    }

    this.envConfig = parse(fs.readFileSync(envFilePath));
  }

  get(key: ConfigKey): string {
    return this.envConfig[key];
  }
}