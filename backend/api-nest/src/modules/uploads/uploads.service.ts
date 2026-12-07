import { BadRequestException, Injectable } from '@nestjs/common';
import { Request } from 'express';
import { getCloudinaryConfig, uploadToCloudinary } from './cloudinary';

@Injectable()
export class UploadsService {
  /**
   * Devolve sempre o mesmo formato de resposta, seja o ficheiro guardado
   * no disco (testes locais) ou no Cloudinary (deploy). O front usa `url`.
   */
  async buildResponse(
    file: Express.Multer.File,
    folder: string,
    request: Request,
  ) {
    if (!file) {
      throw new BadRequestException('File is required');
    }

    const cloudinary = getCloudinaryConfig();

    if (cloudinary) {
      const result = await uploadToCloudinary(cloudinary, file, folder);
      return {
        filename: result.public_id,
        original_name: file.originalname,
        mimetype: file.mimetype,
        size: result.bytes ?? file.size,
        path: result.secure_url,
        url: result.secure_url,
        storage: 'cloudinary' as const,
      };
    }

    const path = `/uploads/${folder}/${file.filename}`;
    const baseUrl = `${request.protocol}://${request.get('host')}`;

    return {
      filename: file.filename,
      original_name: file.originalname,
      mimetype: file.mimetype,
      size: file.size,
      path,
      url: `${baseUrl}${path}`,
      storage: 'local' as const,
    };
  }
}
