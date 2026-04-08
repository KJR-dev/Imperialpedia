import { ApiProperty } from '@nestjs/swagger';
import {
  IsEmail,
  IsEnum,
  IsNotEmpty,
  IsOptional,
  IsString,
  Length,
} from 'class-validator';
import { Role, UserStatus } from 'src/generated/prisma/enums';

export class UpdateUserDto {
  @IsOptional()
  @IsString()
  @Length(1, 100)
  @ApiProperty({ example: 'Jitendra Sahoo', description: 'Name of the entity' })
  readonly name?: string;

  @IsOptional()
  @IsString()
  @IsEmail()
  @Length(1, 100)
  @ApiProperty({
    example: 'user@example.com',
    description: 'Email address',
    format: 'email',
  })
  readonly email?: string;

  @IsOptional()
  @IsEnum(UserStatus)
  @ApiProperty({
    example: UserStatus.ACTIVE,
    enum: UserStatus,
    description: 'Status of the user (ACTIVE | INACTIVE)',
  })
  readonly status?: UserStatus;

  @IsOptional()
  @IsEnum(Role)
  @ApiProperty({
    example: Role.ADMIN,
    enum: Role,
    description: 'Role of the user (SUPER_ADMIN | ADMIN | EDITOR | WRITER)',
  })
  readonly role?: Role;
}
