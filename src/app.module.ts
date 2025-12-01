import {
  MiddlewareConsumer,
  Module,
  NestModule,
  RequestMethod,
} from '@nestjs/common';
import { PaymentsModule } from './payments/payments.module';
import { LoggingConnectMiddleware } from './middleware/logging-connect.middleware';

@Module({
  imports: [PaymentsModule],
})
export class AppModule implements NestModule {
  configure(consumer: MiddlewareConsumer) {
    consumer
      .apply(LoggingConnectMiddleware)
      .forRoutes({ path: '*', method: RequestMethod.ALL });
  }
}
