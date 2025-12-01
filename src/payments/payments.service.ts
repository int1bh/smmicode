import { HttpException, HttpStatus, Injectable, Logger } from '@nestjs/common';
import { PaymentDto } from './dto/payment.dto';
import { RequestCallbackDto } from './dto/request-callback.dto';
import { ResponseCallbackDto } from './dto/response-callback.dto';
import { ResponseStartDto } from './dto/response-start.dto';
import { RequestStartDto } from './dto/request-start.dto';
import { HttpService } from '@nestjs/axios';
import { catchError, firstValueFrom } from 'rxjs';
import { AxiosError } from 'axios';

const paymentsDb: PaymentDto[] = [];

@Injectable()
export class PaymentsService {
  constructor(private readonly httpService: HttpService) {}

  async startPayment(req: RequestStartDto) {
    const payment: PaymentDto = {
      orderId: req.orderId,
      amount: req.amount,
      status: 'pending',
    };
    paymentsDb.push(payment);

    console.log(await this.getDataFromApi());

    return {
      redirectUrl: `https://example.com/pay?orderId=${payment.orderId}`,
    } as ResponseStartDto;
  }

  handleCallback(request: RequestCallbackDto) {
    const finded = paymentsDb.find((item) => item.orderId === request.orderId);

    if (finded) {
      return { message: 'OK' } as ResponseCallbackDto;
    }
    throw new HttpException(
      'По данному orderId платеж не найден',
      HttpStatus.NOT_FOUND,
    );
  }

  getStatus(orderId: string) {
    const payment = paymentsDb.find((item) => item.orderId === orderId);
    if (payment) {
      return { ...payment, status: 'successed' } as PaymentDto;
    }
    throw new HttpException(
      'По данному orderId платеж не найден',
      HttpStatus.NOT_FOUND,
    );
  }

  private async getDataFromApi(): Promise<any> {
    const { data } = await firstValueFrom(
      this.httpService.get('https://jsonplaceholder.typicode.com/todos/1').pipe(
        catchError((error: AxiosError) => {
          Logger.log(error);
          throw 'An error happened!';
        }),
      ),
    );
    return data;
  }
}
