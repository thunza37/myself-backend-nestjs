import {
  Body,
  Controller,
  Get,
  Post,
  Put,
  UploadedFile,
  UseGuards,
  UseInterceptors,
} from '@nestjs/common';
import { FileInterceptor } from '@nestjs/platform-express';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import { CloudinaryFolder } from '../cloudinary/cloudinary.constants';
import { CloudinaryService } from '../cloudinary/cloudinary.service';
import { UpdateProfileDto } from './dto/update-profile.dto';
import { ProfileService } from './profile.service';

@Controller('profile')
export class ProfileController {
  constructor(
    private readonly profileService: ProfileService,
    private readonly cloudinaryService: CloudinaryService,
  ) {}

  /** GET /api/profile — public. */
  @Get()
  getProfile() {
    return this.profileService.getProfile();
  }

  /** PUT /api/profile — protected. Accepts JSON (avatarImage as a URL). */
  @Put()
  @UseGuards(JwtAuthGuard)
  updateProfile(@Body() dto: UpdateProfileDto) {
    return this.profileService.updateProfile(dto);
  }

  /**
   * POST /api/profile/avatar — protected. Uploads a profile photo to the
   * `myself/profile` folder, persists the URL, and returns it.
   */
  @Post('avatar')
  @UseGuards(JwtAuthGuard)
  @UseInterceptors(FileInterceptor('image'))
  async uploadAvatar(@UploadedFile() image: Express.Multer.File) {
    const url = await this.cloudinaryService.uploadImageUrl(
      image,
      CloudinaryFolder.PROFILE,
    );
    await this.profileService.updateProfile({ avatarImage: url });
    return { avatarImage: url };
  }
}
