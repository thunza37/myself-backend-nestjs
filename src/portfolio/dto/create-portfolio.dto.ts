import { IsArray, IsNumber, IsOptional, IsString } from 'class-validator';
import { LocalizedStringDto } from '../../common/dto/localized-string.dto';
import { ParseJson } from '../../common/transforms/parse-json.transform';
import { IsLocalizedString } from '../../common/validators/is-localized-string.validator';

export class CreatePortfolioDto {
  @ParseJson()
  @IsLocalizedString()
  title: LocalizedStringDto;

  @ParseJson()
  @IsLocalizedString()
  description: LocalizedStringDto;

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

  /**
   * Existing gallery URLs to keep (used by the backoffice when editing).
   * Newly uploaded files are appended on top of these.
   */
  @IsOptional()
  @ParseJson()
  @IsArray()
  @IsString({ each: true })
  galleryImages?: string[];

  /** Allows setting/keeping a cover URL without re-uploading a file. */
  @IsOptional()
  @IsString()
  coverImage?: string;
}
