import { Module } from '@nestjs/common';
import { ObserveModule } from './observe.js';

import { AppController } from './app.controller.js';
import { AppService } from './app.service.js';
import { CatModule } from './cat/cat.module.js';
import { DogModule } from './dog/dog.module.js';

@Module({
  imports: [
    ObserveModule.forRoot({
      enabled: process.env.NODE_ENV === 'production',
      appKey: process.env.OBSERVE_APP_KEY ?? '',
      appSecret: process.env.OBSERVE_APP_SECRET ?? '',
      serviceId: 'zoo-api',
    }),
    CatModule,
    DogModule,
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
