import { Body, Controller, HttpCode, Post } from '@nestjs/common';
import { ApiBadRequestResponse, ApiOkResponse, ApiOperation, ApiTags, ApiUnauthorizedResponse } from '@nestjs/swagger';
import { Auth } from '../decorators/auth.decorator.js';
import { GetUser } from '../decorators/get-user.decorator.js';
import { User } from '../entities/user.entity.js';
import { TwoFactorCode } from './two-factor-code.dto.js';
import { TwoFactorSetupResponse, TwoFactorStatusResponse } from './two-factor.responses.js';
import { TwoFactorService } from './two-factor.service.js';

@ApiTags('Two factor authentication')
@ApiUnauthorizedResponse({ description: 'Missing or invalid token' })
@Controller('user/2fa')
export class TwoFactorController {
  constructor(private readonly twoFactorService: TwoFactorService) {}

  @Post('setup')
  @HttpCode(200)
  @Auth()
  @ApiOperation({ summary: 'Start 2FA setup', description: 'Generates a TOTP secret and its QR code. 2FA stays disabled until /enable' })
  @ApiOkResponse({ type: TwoFactorSetupResponse })
  @ApiBadRequestResponse({ description: '2FA is already enabled' })
  setup(@GetUser() user: User) {
    return this.twoFactorService.setup(user.id);
  }

  @Post('enable')
  @HttpCode(200)
  @Auth()
  @ApiOperation({ summary: 'Enable 2FA', description: 'Confirms the setup with a code from the authenticator app' })
  @ApiOkResponse({ type: TwoFactorStatusResponse })
  @ApiBadRequestResponse({ description: 'Invalid code, setup not started or already enabled' })
  enable(@GetUser() user: User, @Body() { code }: TwoFactorCode) {
    return this.twoFactorService.enable(user.id, code);
  }

  @Post('disable')
  @HttpCode(200)
  @Auth()
  @ApiOperation({ summary: 'Disable 2FA', description: 'Requires a valid code; removes the secret' })
  @ApiOkResponse({ type: TwoFactorStatusResponse })
  @ApiBadRequestResponse({ description: 'Invalid code or 2FA not enabled' })
  disable(@GetUser() user: User, @Body() { code }: TwoFactorCode) {
    return this.twoFactorService.disable(user.id, code);
  }
}
