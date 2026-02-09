import 'dotenv/config';
import { Test, TestingModule } from '@nestjs/testing';
import { AppController } from './app.controller';
import { AppService } from './app.service';

describe('AppController', () => {
  let appController: AppController;

  beforeEach(async () => {
    const app: TestingModule = await Test.createTestingModule({
      controllers: [AppController],
      providers: [AppService],
    }).compile();

    appController = app.get<AppController>(AppController);
  });

  describe('root', () => {
    it('should return app version and name', () => {
      expect(appController.index()).toBe({
        version: process.env.APP_VERSION,
        name: process.env.APP_NAME,
        description: process.env.APP_DESCRIPTION,
      });
    });
  });
});
