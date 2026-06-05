import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { CloudinaryFolder } from '../cloudinary/cloudinary.constants';
import { CloudinaryService } from '../cloudinary/cloudinary.service';
import { CreatePortfolioDto } from './dto/create-portfolio.dto';
import { UpdatePortfolioDto } from './dto/update-portfolio.dto';
import { Portfolio, PortfolioDocument } from './schemas/portfolio.schema';

export interface PortfolioFiles {
  cover?: Express.Multer.File[];
  gallery?: Express.Multer.File[];
}

@Injectable()
export class PortfolioService {
  constructor(
    @InjectModel(Portfolio.name)
    private readonly portfolioModel: Model<PortfolioDocument>,
    private readonly cloudinaryService: CloudinaryService,
  ) {}

  /** Public list, ordered by `order` then most-recent first. */
  findAll(): Promise<PortfolioDocument[]> {
    return this.portfolioModel.find().sort({ order: 1, createdAt: -1 }).exec();
  }

  /** Public single project by id. */
  async findOne(id: string): Promise<PortfolioDocument> {
    const portfolio = await this.portfolioModel.findById(id).exec();
    if (!portfolio) {
      throw new NotFoundException(`Portfolio ${id} not found`);
    }
    return portfolio;
  }

  /** Creates a project, uploading any cover/gallery files to Cloudinary. */
  async create(
    dto: CreatePortfolioDto,
    files: PortfolioFiles,
  ): Promise<PortfolioDocument> {
    const coverImage = await this.resolveCover(dto.coverImage, files);
    const galleryImages = await this.resolveGallery(dto.galleryImages, files);

    return this.portfolioModel.create({
      ...dto,
      coverImage,
      galleryImages,
    });
  }

  /** Updates a project; new uploads replace the cover / extend the gallery. */
  async update(
    id: string,
    dto: UpdatePortfolioDto,
    files: PortfolioFiles,
  ): Promise<PortfolioDocument> {
    const portfolio = await this.findOne(id);

    const update: Record<string, unknown> = { ...dto };

    if (files.cover?.length) {
      // Replace cover — clean up the previous asset.
      await this.deleteByUrl(portfolio.coverImage);
      update.coverImage = await this.cloudinaryService.uploadImageUrl(
        files.cover[0],
        CloudinaryFolder.PORTFOLIO_COVERS,
      );
    }

    if (files.gallery?.length) {
      const uploaded = await this.cloudinaryService.uploadImages(
        files.gallery,
        CloudinaryFolder.PORTFOLIO_GALLERIES,
      );
      // Keep whatever the client decided to retain (dto.galleryImages) and
      // append the newly uploaded ones.
      const kept = dto.galleryImages ?? portfolio.galleryImages;
      update.galleryImages = [...kept, ...uploaded];
    }

    const updated = await this.portfolioModel
      .findByIdAndUpdate(id, { $set: update }, { new: true })
      .exec();

    // findOne already guaranteed existence, but keep TS happy.
    if (!updated) throw new NotFoundException(`Portfolio ${id} not found`);
    return updated;
  }

  /** Deletes a project and its Cloudinary assets. */
  async remove(id: string): Promise<{ deleted: true; id: string }> {
    const portfolio = await this.findOne(id);

    await this.deleteByUrl(portfolio.coverImage);
    await Promise.all(
      (portfolio.galleryImages ?? []).map((url) => this.deleteByUrl(url)),
    );

    await this.portfolioModel.findByIdAndDelete(id).exec();
    return { deleted: true, id };
  }

  // --- helpers -------------------------------------------------------------

  private async resolveCover(
    existing: string | undefined,
    files: PortfolioFiles,
  ): Promise<string> {
    if (files.cover?.length) {
      return this.cloudinaryService.uploadImageUrl(
        files.cover[0],
        CloudinaryFolder.PORTFOLIO_COVERS,
      );
    }
    return existing ?? '';
  }

  private async resolveGallery(
    existing: string[] | undefined,
    files: PortfolioFiles,
  ): Promise<string[]> {
    const kept = existing ?? [];
    if (files.gallery?.length) {
      const uploaded = await this.cloudinaryService.uploadImages(
        files.gallery,
        CloudinaryFolder.PORTFOLIO_GALLERIES,
      );
      return [...kept, ...uploaded];
    }
    return kept;
  }

  private async deleteByUrl(url?: string): Promise<void> {
    const publicId = this.cloudinaryService.getPublicIdFromUrl(url ?? '');
    if (publicId) await this.cloudinaryService.deleteImage(publicId);
  }
}
