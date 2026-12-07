import { BadRequestException } from '@nestjs/common';
import { randomUUID } from 'crypto';
import { mkdirSync } from 'fs';
import { diskStorage, memoryStorage, type StorageEngine } from 'multer';
import { join } from 'path';
import { isCloudinaryEnabled } from './cloudinary';

const ALLOWED_MIME_TYPES = [
  'image/jpeg',
  'image/png',
  'image/webp',
  'image/gif',
];

const MIME_EXTENSIONS: Record<string, string> = {
  'image/jpeg': '.jpg',
  'image/png': '.png',
  'image/webp': '.webp',
  'image/gif': '.gif',
  'video/mp4': '.mp4',
  'video/webm': '.webm',
  'video/quicktime': '.mov',
};

const PROJECT_MEDIA_TYPES = [
  ...ALLOWED_MIME_TYPES,
  'video/mp4',
  'video/webm',
  'video/quicktime',
];

export const MAX_UPLOAD_SIZE = 5 * 1024 * 1024;

/**
 * Escolhe o armazenamento em cada pedido:
 *  - local (testes): grava em uploads/<pasta> no disco;
 *  - deploy com Cloudinary: mantém o ficheiro em memória para o enviar
 *    ao Cloudinary no UploadsService.
 */
function createStorage(folder: string): StorageEngine {
  const disk = diskStorage({
    destination: (_request, _file, callback) => {
      const destination = join(process.cwd(), 'uploads', folder);
      mkdirSync(destination, { recursive: true });
      callback(null, destination);
    },
    filename: (_request, file, callback) => {
      const extension = MIME_EXTENSIONS[file.mimetype];
      callback(null, `${randomUUID()}${extension}`);
    },
  });
  const memory = memoryStorage();
  const pick = () => (isCloudinaryEnabled() ? memory : disk);

  return {
    _handleFile: (request, file, callback) =>
      pick()._handleFile(request, file, callback),
    _removeFile: (request, file, callback) =>
      pick()._removeFile(request, file, callback),
  };
}

function createUploadOptions(
  folder: string,
  allowedMimeTypes: string[],
  allowedTypesMessage: string,
) {
  return {
    storage: createStorage(folder),
    limits: {
      fileSize: MAX_UPLOAD_SIZE,
    },
    fileFilter: (
      _request: unknown,
      file: Express.Multer.File,
      callback: (error: Error | null, acceptFile: boolean) => void,
    ) => {
      if (!allowedMimeTypes.includes(file.mimetype)) {
        callback(new BadRequestException(allowedTypesMessage), false);
        return;
      }

      callback(null, true);
    },
  };
}

export function createImageUploadOptions(folder: string) {
  return createUploadOptions(
    folder,
    ALLOWED_MIME_TYPES,
    'Only JPEG, PNG, WEBP or GIF images are allowed',
  );
}

export function createProjectUploadOptions(folder: string) {
  return createUploadOptions(
    folder,
    PROJECT_MEDIA_TYPES,
    'Project uploads must be JPEG, PNG, WEBP, GIF, MP4, WEBM or MOV files',
  );
}
