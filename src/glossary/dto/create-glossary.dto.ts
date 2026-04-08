import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { IsArray, IsNotEmpty, IsOptional, IsString, Length } from 'class-validator';

export class CreateGlossaryDto {
  @IsNotEmpty()
  @IsString()
  @Length(1, 150)
  @ApiProperty({ example: 'API', description: 'Glossary term (unique)' })
  readonly term: string;

  @IsNotEmpty()
  @IsString()
  @ApiProperty({
    example: 'Application Programming Interface — a set of protocols for building software.',
    description: 'Definition text',
  })
  readonly definition: string;

  @IsNotEmpty()
  @IsString()
  @Length(1, 150)
  @ApiProperty({ example: 'api', description: 'URL-safe slug (unique)' })
  readonly slug: string;

  @IsOptional()
  @IsArray()
  @ApiPropertyOptional({ example: [2, 5], description: 'IDs of related glossary terms' })
  readonly relatedTermIds?: number[];
}
