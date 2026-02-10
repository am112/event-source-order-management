import { Injectable } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';

@Injectable()
export class AppService {
  constructor(private readonly configService: ConfigService) {}

  index(): { version: string; name: string; description: string } {
    return {
      version: this.configService.get<string>('APP_VERSION') ?? '' + ' dev',
      name: this.configService.get<string>('APP_NAME') ?? '',
      description: this.configService.get<string>('APP_DESCRIPTION') ?? '',
    };
  }
}
