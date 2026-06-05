import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { HydratedDocument } from 'mongoose';
import {
  LocalizedString,
  LocalizedStringSchema,
} from '../../common/schemas/localized-string.schema';

export type PortfolioDocument = HydratedDocument<Portfolio>;

@Schema({ timestamps: true })
export class Portfolio {
  @Prop({ type: LocalizedStringSchema, default: () => ({}) })
  title: LocalizedString;

  @Prop({ type: LocalizedStringSchema, default: () => ({}) })
  description: LocalizedString;

  /** Tech stack tags, e.g. ['ReactJS', 'Tailwind', 'MongoDB']. */
  @Prop({ type: [String], default: [] })
  techStacks: string[];

  /** Project year, e.g. '2025'. Kept as string for ranges like '2025–2026'. */
  @Prop({ type: String, default: '' })
  year: string;

  /** Optional external links. */
  @Prop({ type: String, default: '' })
  projectUrl: string;

  @Prop({ type: String, default: '' })
  repoUrl: string;

  /** Cloudinary secure URL of the cover image. */
  @Prop({ type: String, default: '' })
  coverImage: string;

  /** Cloudinary secure URLs of the gallery images. */
  @Prop({ type: [String], default: [] })
  galleryImages: string[];

  /** Controls ordering on the public site (lower = first). */
  @Prop({ type: Number, default: 0 })
  order: number;
}

export const PortfolioSchema = SchemaFactory.createForClass(Portfolio);
