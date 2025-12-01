import { Catch, ArgumentsHost, HttpStatus, Logger } from '@nestjs/common';
import { BaseExceptionFilter } from '@nestjs/core';

/**
 * Переопределение всех Exception чтобы вывести их в log
 */

@Catch()
export class AllExceptionsFilter extends BaseExceptionFilter {
  catch(exception: any, host: ArgumentsHost) {
    const ctx = host.switchToHttp();
    const response = ctx.getResponse();

    let status = HttpStatus.INTERNAL_SERVER_ERROR;

    let message =
      exception instanceof Error ? exception.message : exception.message.error;

    if (exception.status === HttpStatus.NOT_FOUND) {
      status = HttpStatus.NOT_FOUND;
    }

    if (exception.status === HttpStatus.FORBIDDEN) {
      status = HttpStatus.FORBIDDEN;
    }

    if (exception.status === HttpStatus.SERVICE_UNAVAILABLE) {
      status = HttpStatus.SERVICE_UNAVAILABLE;
    }

    if (exception.status === HttpStatus.NOT_ACCEPTABLE) {
      status = HttpStatus.NOT_ACCEPTABLE;
    }

    if (exception.status === HttpStatus.EXPECTATION_FAILED) {
      status = HttpStatus.EXPECTATION_FAILED;
    }

    if (exception.status === HttpStatus.BAD_REQUEST) {
      status = HttpStatus.BAD_REQUEST;
    }

    if (status === HttpStatus.INTERNAL_SERVER_ERROR) {
      // если ошибка на сервере, то покажем в лог
      if (message.indexOf('duplicate key') > 0) {
        message = `Уже есть запись с подобными реквизитами`;
        status = HttpStatus.BAD_REQUEST;
      } else {
        Logger.error(exception);
      }
      response.status(status).json({
        statusCode: status,
        success: false,
        error: message,
        message: 'Sorry we are experiencing technical problems.',
      });
    } else {
      return super.catch(exception, host);
    }
  }
}
