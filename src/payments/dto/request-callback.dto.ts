import { ApiProperty } from '@nestjs/swagger';
import { IsBoolean, IsString } from 'class-validator';

export class RequestCallbackDto {
  @ApiProperty({
    description: 'Order ID',
    example: 'order-123',
    type: 'string',
  })
  @IsString()
  orderId: string;

  @ApiProperty({ description: 'Success', example: true, type: 'boolean' })
  @IsBoolean()
  success: boolean;
}
