import { Body, Controller, HttpStatus, Post, Get, Param } from '@nestjs/common';
import { ApiOperation, ApiResponse, ApiTags, ApiParam } from '@nestjs/swagger';
import { PaymentsService } from './payments.service';
import { ResponseCallbackDto } from './dto/response-callback.dto';
import { RequestCallbackDto } from './dto/request-callback.dto';
import { RequestStartDto } from './dto/request-start.dto';
import { ResponseStartDto } from './dto/response-start.dto';
import { PaymentDto } from './dto/payment.dto';

@Controller('payments')
@ApiTags('Payments')
export class PaymentsController {
  constructor(private readonly paymentsService: PaymentsService) {}

  @Post('start')
  @ApiOperation({ summary: 'Сохранение платежа' })
  @ApiResponse({
    status: HttpStatus.CREATED,
    description: 'Платеж добавлен успешно',
    type: ResponseStartDto,
  })
  async startPayment(@Body() rec: RequestStartDto) {
    return await this.paymentsService.startPayment(rec);
  }

  @Post('callback')
  @ApiOperation({ summary: 'Поиск платежа по orderId' })
  @ApiResponse({
    status: HttpStatus.OK,
    description: 'Данные получены успешно',
    type: ResponseCallbackDto,
  })
  handleCallback(@Body() rec: RequestCallbackDto) {
    return this.paymentsService.handleCallback(rec);
  }

  @Get('status/:orderId')
  @ApiOperation({ summary: 'Найти платеж по orderId' })
  @ApiResponse({
    status: HttpStatus.OK,
    description: 'Запись получена успешно',
    type: PaymentDto,
  })
  @ApiParam({
    name: 'orderId',
    required: true,
    type: 'string',
    description: 'Идентификатор платежа',
  })
  async getStatus(@Param('orderId') orderId: string) {
    return this.paymentsService.getStatus(orderId);
  }
}
