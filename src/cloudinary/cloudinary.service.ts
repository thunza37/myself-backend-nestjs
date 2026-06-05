import { BadRequestException, Injectable } from '@nestjs/common';
import type { UploadApiErrorResponse, UploadApiResponse } from 'cloudinary';
import { v2 as cloudinary } from 'cloudinary';
import * as streamifier from 'streamifier';
import type { CloudinaryFolderValue } from './cloudinary.constants';

@Injectable()
export class CloudinaryService {
  /**
   * Streams a single in-memory file (from Multer) to a given Cloudinary folder
   * and resolves with the uploaded image metadata.
   */
  uploadImage(
    file: Express.Multer.File,
    folder: CloudinaryFolderValue,
  ): Promise<UploadApiResponse> {
    if (!file?.buffer) {
      throw new BadRequestException('No file provided for upload');
    }

    return new Promise<UploadApiResponse>((resolve, reject) => {
      const uploadStream = cloudinary.uploader.upload_stream(
        { folder, resource_type: 'image' },
        (error: UploadApiErrorResponse | undefined, result?: UploadApiResponse) => {
          if (error) return reject(error);
          if (!result) return reject(new Error('Cloudinary returned no result'));
          resolve(result);
        },
      );

      streamifier.createReadStream(file.buffer).pipe(uploadStream);
    });
  }

  /** Uploads several files in parallel and returns their secure URLs in order. */
  async uploadImages(
    files: Express.Multer.File[],
    folder: CloudinaryFolderValue,
  ): Promise<string[]> {
    if (!files?.length) return [];
    const results = await Promise.all(
      files.map((file) => this.uploadImage(file, folder)),
    );
    return results.map((r) => r.secure_url);
  }

  /** Convenience wrapper returning just the secure URL of one upload. */
  async uploadImageUrl(
    file: Express.Multer.File,
    folder: CloudinaryFolderValue,
  ): Promise<string> {
    const result = await this.uploadImage(file, folder);
    return result.secure_url;
  }

  /**
   * Best-effort deletion by public id. Failures are swallowed because a
   * dangling asset should never block a Mongo write in this personal app.
   */
  async deleteImage(publicId: string): Promise<void> {
    if (!publicId) return;
    try {
      await cloudinary.uploader.destroy(publicId);
    } catch {
      // ignore — cleanup is non-critical
    }
  }

  /**
   * Extracts the Cloudinary public id (incl. folder, excl. extension)
   * from a secure URL, e.g.
   *   https://res.cloudinary.com/x/image/upload/v1700/myself/profile/abc.jpg
   *   -> myself/profile/abc
   */
  getPublicIdFromUrl(url: string): string | null {
    if (!url) return null;
    const match = url.match(/\/upload\/(?:v\d+\/)?(.+)\.[a-zA-Z]+$/);
    return match ? match[1] : null;
  }
}
