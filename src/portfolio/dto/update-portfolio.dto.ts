import { IsArray, IsNumber, IsOptional, IsString } from 'class-validator';
import { LocalizedStringDto } from '../../common/dto/localized-string.dto';
import { ParseJson } from '../../common/transforms/parse-json.transform';
import { IsLocalizedString } from '../../common/validators/is-localized-string.validator';

/** Every field optional — used by PUT /api/portfolios/:id. */
export class UpdatePortfolioDto {
  @IsOptional()
  @ParseJson()
  @IsLocalizedString()
  title?: LocalizedStringDto;

  @IsOptional()
  @ParseJson()
  @IsLocalizedString()
  description?: LocalizedStringDto;

  @IsOptional()
  @ParseJson()
  @IsArray()
  @IsString({ each: true })
  techStacks?: string[];

  @IsOptional()
  @IsString()
  year?: string;

  @IsOptional()
  @IsString()
  projectUrl?: string;

  @IsOptional()
  @IsString()
  repoUrl?: string;

  @IsOptional()
  @ParseJson()
  @IsNumber()
  order?: number;

  @IsOptional()
  @ParseJson()
  @IsArray()
  @IsString({ each: true })
  galleryImages?: string[];

  @IsOptional()
  @IsString()
  coverImage?: string;
}
