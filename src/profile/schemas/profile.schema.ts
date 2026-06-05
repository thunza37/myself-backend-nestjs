import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { HydratedDocument } from 'mongoose';
import {
  LocalizedString,
  LocalizedStringSchema,
} from '../../common/schemas/localized-string.schema';

export type ProfileDocument = HydratedDocument<Profile>;

/** A single education entry (school + period + localized degree). */
@Schema({ _id: false })
export class Education {
  @Prop({ type: LocalizedStringSchema, default: () => ({}) })
  institution: LocalizedString;

  @Prop({ type: LocalizedStringSchema, default: () => ({}) })
  degree: LocalizedString;

  @Prop({ type: LocalizedStringSchema, default: () => ({}) })
  field: LocalizedString;

  @Prop({ type: String, default: '' })
  startYear: string;

  @Prop({ type: String, default: '' })
  endYear: string;
}
export const EducationSchema = SchemaFactory.createForClass(Education);

/** A skill category, e.g. "Frontend" with a list of skills. */
@Schema({ _id: false })
export class SkillGroup {
  @Prop({ type: LocalizedStringSchema, default: () => ({}) })
  category: LocalizedString;

  @Prop({ type: [String], default: [] })
  skills: string[];
}
export const SkillGroupSchema = SchemaFactory.createForClass(SkillGroup);

/** Contact / social channels. */
@Schema({ _id: false })
export class Contact {
  @Prop({ type: String, default: '' })
  email: string;

  @Prop({ type: String, default: '' })
  phone: string;

  @Prop({ type: String, default: '' })
  location: string;

  @Prop({ type: String, default: '' })
  github: string;

  @Prop({ type: String, default: '' })
  linkedin: string;

  @Prop({ type: String, default: '' })
  facebook: string;
}
export const ContactSchema = SchemaFactory.createForClass(Contact);

@Schema({ timestamps: true })
export class Profile {
  @Prop({ type: LocalizedStringSchema, default: () => ({}) })
  fullName: LocalizedString;

  @Prop({ type: LocalizedStringSchema, default: () => ({}) })
  jobTitle: LocalizedString;

  @Prop({ type: LocalizedStringSchema, default: () => ({}) })
  bio: LocalizedString;

  @Prop({ type: String, default: '' })
  avatarImage: string;

  @Prop({ type: [SkillGroupSchema], default: [] })
  skills: SkillGroup[];

  @Prop({ type: [String], default: [] })
  softSkills: string[];

  @Prop({ type: [EducationSchema], default: [] })
  education: Education[];

  @Prop({ type: ContactSchema, default: () => ({}) })
  contact: Contact;
}

export const ProfileSchema = SchemaFactory.createForClass(Profile);
