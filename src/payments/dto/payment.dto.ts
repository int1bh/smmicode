import { ApiProperty } from '@nestjs/swagger';
import { IsEnum, IsNumber, IsString } from 'class-validator';

enum PaymentStatus {
  pending = 'pending',
  successed = 'successed',
  failed = 'failed',
}

export class PaymentDto {
  @ApiProperty({ description: 'Order ID', example: '123', type: 'string' })
  @IsString()
  orderId: string;

  @ApiProperty({ description: 'Amount', example: 100, type: 'number' })
  @IsNumber()
  amount?: number;

  @ApiProperty({
    description: 'Status',
    example: 'pending',
    enum: PaymentStatus,
  })
  @IsEnum(PaymentStatus)
  status: 'pending' | 'successed' | 'failed';
}
