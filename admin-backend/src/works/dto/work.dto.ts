import { PartialType } from '@nestjs/mapped-types';
import { Type } from 'class-transformer';
import {
  ArrayMaxSize,
  IsArray,
  IsBoolean,
  IsIn,
  IsInt,
  IsUUID,
  IsNotEmpty,
  IsOptional,
  IsString,
  IsUrl,
  Matches,
  Max,
  MaxLength,
  Min,
  ValidateIf,
  ValidateNested,
} from 'class-validator';
import { PLACEHOLDER_ARTS, WORK_CATEGORIES } from '../../common/constants';

export class WorkImageDto {
  @IsUUID()
  fileId: string;

  @IsOptional()
  @IsString()
  @MaxLength(200)
  alt?: string;
}

export class CreateWorkDto {
  @IsString()
  @IsNotEmpty()
  @MaxLength(90)
  title: string;

  // Optional: generated from the title when empty.
  @IsOptional()
  @IsString()
  @MaxLength(80)
  @Matches(/^$|^[a-z0-9]+(?:-[a-z0-9]+)*$/, { message: 'Page address may only use lowercase letters, numbers and dashes' })
  slug?: string;

  @IsIn(WORK_CATEGORIES)
  category: string;

  @IsString()
  @IsNotEmpty()
  @MaxLength(200)
  summary: string;

  @IsOptional()
  @IsString()
  @MaxLength(20000)
  body?: string;

  @IsOptional()
  @ValidateNested()
  @Type(() => WorkImageDto)
  coverImage?: WorkImageDto | null;

  @IsOptional()
  @IsArray()
  @ArrayMaxSize(30)
  @ValidateNested({ each: true })
  @Type(() => WorkImageDto)
  gallery?: WorkImageDto[];

  @IsOptional()
  @IsString()
  @MaxLength(120)
  client?: string;

  // Optional link to the finished project, e.g. the client's website. Empty = no link.
  @ValidateIf((o: { link?: string }) => o.link !== undefined && o.link !== '')
  @IsUrl({ protocols: ['http', 'https'], require_protocol: true }, { message: 'Project link must be a full web address, e.g. https://example.com' })
  @MaxLength(500)
  link?: string;

  // How long the project took, as text, e.g. "3 months".
  @IsOptional()
  @IsString()
  @MaxLength(60)
  duration?: string;

  @IsOptional()
  @IsInt()
  @Min(1990)
  @Max(2100)
  year?: number | null;

  @IsOptional()
  @IsArray()
  @ArrayMaxSize(20)
  @IsString({ each: true })
  @MaxLength(60, { each: true })
  services?: string[];

  @IsOptional()
  @IsBoolean()
  featured?: boolean;

  @IsOptional()
  @IsBoolean()
  largeTile?: boolean;

  @IsOptional()
  @IsInt()
  @Min(0)
  @Max(100000)
  order?: number;

  @IsOptional()
  @IsIn(PLACEHOLDER_ARTS)
  placeholderArt?: string;

  @IsOptional()
  @IsBoolean()
  published?: boolean;
}

export class UpdateWorkDto extends PartialType(CreateWorkDto) {}
