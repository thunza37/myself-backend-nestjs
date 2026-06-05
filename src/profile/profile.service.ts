import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { CloudinaryService } from '../cloudinary/cloudinary.service';
import { CloudinaryFolder } from '../cloudinary/cloudinary.constants';
import { UpdateProfileDto } from './dto/update-profile.dto';
import { Profile, ProfileDocument } from './schemas/profile.schema';

@Injectable()
export class ProfileService {
  constructor(
    @InjectModel(Profile.name)
    private readonly profileModel: Model<ProfileDocument>,
    private readonly cloudinaryService: CloudinaryService,
  ) {}

  /**
   * The portfolio owns exactly one profile document. Fetch it, lazily
   * creating an empty one on first run so the public GET never 404s.
   */
  async getProfile(): Promise<ProfileDocument> {
    const existing = await this.profileModel.findOne().exec();
    if (existing) return existing;
    return this.profileModel.create({});
  }

  /**
   * Upserts the singleton profile. An optional avatar file is uploaded to
   * Cloudinary (myself/profile) and its URL stored on `avatarImage`.
   */
  async updateProfile(
    dto: UpdateProfileDto,
    avatar?: Express.Multer.File,
  ): Promise<ProfileDocument> {
    const update: Record<string, unknown> = { ...dto };

    if (avatar) {
      update.avatarImage = await this.cloudinaryService.uploadImageUrl(
        avatar,
        CloudinaryFolder.PROFILE,
      );
    }

    return this.profileModel
      .findOneAndUpdate({}, { $set: update }, { new: true, upsert: true })
      .exec();
  }
}
