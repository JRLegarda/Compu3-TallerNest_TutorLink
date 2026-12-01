import { ApiProperty } from '@nestjs/swagger';

export class TwoFactorSetupResponse {
  @ApiProperty({ example: 'JBSWY3DPEHPK3PXPJBSWY3DPEHPK3PXP', description: 'Base32 secret, to type it manually in the authenticator app' })
  secret: string;

  @ApiProperty({ example: 'otpauth://totp/TutorLink:ana%40example.com?secret=...&issuer=TutorLink' })
  otpauthUrl: string;

  @ApiProperty({ example: 'data:image/png;base64,iVBORw0KGgo...', description: 'QR code of otpauthUrl as a data URL' })
  qrCode: string;
}

export class TwoFactorStatusResponse {
  @ApiProperty({ example: true })
  twoFactorEnabled: boolean;
}
