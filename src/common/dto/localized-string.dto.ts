import { IsOptional, IsString } from 'class-validator';

/**
 * DTO counterpart of the LocalizedString embedded schema.
 * Both languages are optional so partial updates stay convenient.
 */
export class LocalizedStringDto {
  @IsOptional()
  @IsString()
  th?: string;

  @IsOptional()
  @IsString()
  en?: string;
}
