import { IsEmail, IsOptional, IsString, Matches, MaxLength, MinLength } from "class-validator";
import { ApiProperty, ApiPropertyOptional } from "@nestjs/swagger";

export class Login {
    
    @ApiProperty({ example: "ana@example.com", description: "User email", format: "email" })
    @IsString()
    @IsEmail()
    email:string;
    
    @ApiProperty({ example: "Secreta123", description: "User password", minLength: 8, maxLength: 16 })
    @IsString()
    @MinLength(8)
    @MaxLength(16)
    password:string;

    @ApiPropertyOptional({ example: "123456", description: "6-digit TOTP code. Required only if the account has 2FA enabled" })
    @IsOptional()
    @IsString()
    @Matches(/^\d{6}$/, { message: "twoFactorCode must have exactly 6 digits" })
    twoFactorCode?:string;
}
