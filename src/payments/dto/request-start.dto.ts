import { ApiProperty } from '@nestjs/swagger';
import { IsNumber, IsString } from 'class-validator';

export class RequestStartDto {
  @ApiProperty({ description: 'Amount', example: 100, type: 'number' })
  @IsNumber()
  amount: number;

  @ApiProperty({ description: 'Order ID', example: '123', type: 'string' })
  @IsString()
  orderId: string;
}
