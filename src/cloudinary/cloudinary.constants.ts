export const CLOUDINARY = 'CLOUDINARY';

/**
 * Allowed upload destinations on Cloudinary.
 * Keeping these centralised avoids typo'd folder names scattered around.
 */
export const CloudinaryFolder = {
  PROFILE: 'myself/profile',
  PORTFOLIO_COVERS: 'myself/portfolios/covers',
  PORTFOLIO_GALLERIES: 'myself/portfolios/galleries',
} as const;

export type CloudinaryFolderValue =
  (typeof CloudinaryFolder)[keyof typeof CloudinaryFolder];
