import { Injectable, Logger, NestMiddleware } from '@nestjs/common';
import { Response } from 'express';

/**
 * вывести в лог информацию о пришедшем запросе
 */

@Injectable()
export class LoggingConnectMiddleware implements NestMiddleware {
  use(req: any, res: Response, next: () => void) {
    Logger.log(
      `Получили запрос со следующими данными: ` +
        `Method: "${req.method ? req.method : '-'}" ` +
        `Url: "${req.originalUrl ? req.originalUrl : req.url}" ` +
        `Host: "${req.headers ? (req.headers.host ? req.headers.host : '-') : '-'}" ` +
        `User-agent: "${req.headers ? (req.headers['user-agent'] ? req.headers['user-agent'] : '-') : '-'}" ` +
        `RemoteAddress: "${req.connection && req.connection.remoteAddress ? req.connection.remoteAddress : '-'}"`,
    );
    next();
  }
}
