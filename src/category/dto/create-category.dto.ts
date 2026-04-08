import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { IsNotEmpty, IsOptional, IsString, Length } from 'class-validator';

export class CreateCategoryDto {
  @IsNotEmpty()
  @IsString()
  @Length(1, 100)
  @ApiProperty({ example: 'Technology', description: 'Category name' })
  readonly name: string;

  @IsNotEmpty()
  @IsString()
  @Length(1, 100)
  @ApiProperty({ example: 'technology', description: 'URL-safe slug (unique)' })
  readonly slug: string;

  @IsOptional()
  @ApiPropertyOptional({ example: 1, description: 'Parent category ID for subcategories' })
  readonly parentId?: number;
}
