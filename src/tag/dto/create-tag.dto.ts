import { ApiProperty } from '@nestjs/swagger';
import { IsNotEmpty, IsString, Length } from 'class-validator';

export class CreateTagDto {
  @IsNotEmpty()
  @IsString()
  @Length(1, 50)
  @ApiProperty({ example: 'JavaScript', description: 'Tag name (unique)' })
  readonly name: string;

  @IsNotEmpty()
  @IsString()
  @Length(1, 50)
  @ApiProperty({ example: 'javascript', description: 'URL-safe slug (unique)' })
  readonly slug: string;
}
