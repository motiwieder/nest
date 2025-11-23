import { MiddlewareConsumer, Module, NestModule } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { KillersModule } from './killers/killers.module';
import { KillersService } from './killers/killers.service';
import { LoggerMiddleware } from './logger.middleware';

@Module({
  imports: [KillersModule],
  controllers: [AppController],
  providers: [AppService, KillersService],
})
export class AppModule implements NestModule {
  configure(consumer: MiddlewareConsumer) {
    consumer.apply(LoggerMiddleware).forRoutes('killers');
  }
} 