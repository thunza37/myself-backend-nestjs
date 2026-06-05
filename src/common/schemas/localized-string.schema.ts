import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';

/**
 * Re-usable embedded document for any text that needs to be
 * available in both Thai and English.
 *
 * Stored in Mongo as: { th: '...', en: '...' }
 */
@Schema({ _id: false })
export class LocalizedString {
  @Prop({ type: String, default: '' })
  th: string;

  @Prop({ type: String, default: '' })
  en: string;
}

export const LocalizedStringSchema = SchemaFactory.createForClass(LocalizedString);
