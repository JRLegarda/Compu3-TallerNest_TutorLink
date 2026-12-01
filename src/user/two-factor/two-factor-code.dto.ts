import { IsString, Matches } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class TwoFactorCode {
  @ApiProperty({ example: '123456', description: '6-digit code shown by the authenticator app' })
  @IsString()
  @Matches(/^\d{6}$/, { message: 'code must have exactly 6 digits' })
  code: string;
}
