import { ApiProperty } from '@nestjs/swagger';
import { IsString } from 'class-validator';

export class ResponseCallbackDto {
  @ApiProperty({ description: 'message', example: 'OK', type: 'string' })
  @IsString()
  message: string;
}
