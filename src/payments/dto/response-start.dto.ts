import { ApiProperty } from '@nestjs/swagger';
import { IsString } from 'class-validator';

export class ResponseStartDto {
  @ApiProperty({
    description: 'Redirect URL',
    example: 'https://example.com/pay?orderId=order-123',
    type: 'string',
  })
  @IsString()
  redirectUrl: string;
}
