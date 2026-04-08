import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import {
  IsArray,
  IsEnum,
  IsNotEmpty,
  IsOptional,
  IsString,
  Length,
} from 'class-validator';
import { ArticleStatus } from 'src/generated/prisma/enums';

export class CreateArticleDto {
  @IsNotEmpty()
  @IsString()
  @Length(1, 255)
  @ApiProperty({ example: 'Introduction to Node.js', description: 'Article title' })
  readonly title: string;

  @IsNotEmpty()
  @IsString()
  @Length(1, 255)
  @ApiProperty({ example: 'introduction-to-nodejs', description: 'URL-safe slug (unique)' })
  readonly slug: string;

  @IsNotEmpty()
  @IsString()
  @ApiProperty({ example: '<p>Node.js is a runtime...</p>', description: 'Rich text / HTML content' })
  readonly content: string;

  @IsOptional()
  @ApiPropertyOptional({ example: 1, description: 'Category ID' })
  readonly categoryId?: number;

  @IsOptional()
  @IsEnum(ArticleStatus)
  @ApiPropertyOptional({
    example: ArticleStatus.DRAFT,
    enum: ArticleStatus,
    description: 'Article status (DRAFT | REVIEW | PUBLISHED)',
  })
  readonly status?: ArticleStatus;

  @IsOptional()
  @IsString()
  @ApiPropertyOptional({ example: 'Best Node.js Guide 2026', description: 'SEO title' })
  readonly seoTitle?: string;

  @IsOptional()
  @IsString()
  @ApiPropertyOptional({ example: 'Learn Node.js from scratch...', description: 'SEO description' })
  readonly seoDescription?: string;

  @IsOptional()
  @IsString()
  @ApiPropertyOptional({ example: 'https://cdn.example.com/image.jpg', description: 'Featured image URL' })
  readonly featuredImage?: string;

  @IsOptional()
  @IsArray()
  @ApiPropertyOptional({ example: [1, 2], description: 'Array of Tag IDs to connect' })
  readonly tagIds?: number[];
}
