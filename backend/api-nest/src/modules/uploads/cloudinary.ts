import { BadGatewayException, Logger } from '@nestjs/common';
import { createHash } from 'crypto';

/**
 * Armazenamento de uploads no Cloudinary (usado em deploy).
 *
 * Ativa-se automaticamente quando existem credenciais no ambiente:
 *   - CLOUDINARY_URL=cloudinary://<api_key>:<api_secret>@<cloud_name>
 *   - ou CLOUDINARY_CLOUD_NAME + CLOUDINARY_API_KEY + CLOUDINARY_API_SECRET
 *
 * UPLOAD_STORAGE permite forçar o modo: "local" (disco) ou "cloudinary".
 * Sem credenciais e sem UPLOAD_STORAGE, os uploads ficam no disco (uploads/).
 *
 * O upload usa a API REST assinada do Cloudinary, sem dependências extra.
 */

export type CloudinaryConfig = {
  cloudName: string;
  apiKey: string;
  apiSecret: string;
  folder: string;
};

export type CloudinaryUploadResult = {
  public_id: string;
  secure_url: string;
  bytes: number;
  format: string;
};

export function getCloudinaryConfig(): CloudinaryConfig | null {
  const mode = process.env.UPLOAD_STORAGE?.trim().toLowerCase();
  if (mode === 'local') return null;

  let cloudName = process.env.CLOUDINARY_CLOUD_NAME?.trim();
  let apiKey = process.env.CLOUDINARY_API_KEY?.trim();
  let apiSecret = process.env.CLOUDINARY_API_SECRET?.trim();

  const url = process.env.CLOUDINARY_URL?.trim();
  if (url) {
    try {
      const parsed = new URL(url);
      cloudName = parsed.hostname || cloudName;
      apiKey = decodeURIComponent(parsed.username) || apiKey;
      apiSecret = decodeURIComponent(parsed.password) || apiSecret;
    } catch {
      throw new Error(
        'CLOUDINARY_URL inválido. Formato: cloudinary://<api_key>:<api_secret>@<cloud_name>',
      );
    }
  }

  if (!cloudName || !apiKey || !apiSecret) {
    if (mode === 'cloudinary') {
      throw new Error(
        'UPLOAD_STORAGE=cloudinary, mas faltam as credenciais do Cloudinary no ambiente.',
      );
    }
    return null;
  }

  return {
    cloudName,
    apiKey,
    apiSecret,
    folder: process.env.CLOUDINARY_FOLDER?.trim() || 'jaqueline-portfolio',
  };
}

export const isCloudinaryEnabled = () => getCloudinaryConfig() !== null;

/** Assinatura exigida pela API do Cloudinary: sha1("a=1&b=2" + api_secret). */
function sign(params: Record<string, string>, apiSecret: string) {
  const payload = Object.keys(params)
    .sort()
    .map((key) => `${key}=${params[key]}`)
    .join('&');
  return createHash('sha1').update(payload + apiSecret).digest('hex');
}

export async function uploadToCloudinary(
  config: CloudinaryConfig,
  file: Express.Multer.File,
  subfolder: string,
): Promise<CloudinaryUploadResult> {
  const params: Record<string, string> = {
    folder: `${config.folder}/${subfolder}`,
    timestamp: String(Math.floor(Date.now() / 1000)),
  };

  const form = new FormData();
  form.append(
    'file',
    new Blob([new Uint8Array(file.buffer)], { type: file.mimetype }),
    file.originalname,
  );
  for (const [key, value] of Object.entries(params)) form.append(key, value);
  form.append('api_key', config.apiKey);
  form.append('signature', sign(params, config.apiSecret));

  const resourceType = file.mimetype.startsWith('video/') ? 'video' : 'image';
  let response: Response;
  try {
    response = await fetch(
      `https://api.cloudinary.com/v1_1/${config.cloudName}/${resourceType}/upload`,
      { method: 'POST', body: form },
    );
  } catch (error) {
    Logger.error(`Falha de rede ao enviar para o Cloudinary: ${error}`, 'Uploads');
    throw new BadGatewayException('Não foi possível contactar o Cloudinary');
  }

  const data = (await response.json().catch(() => ({}))) as Partial<
    CloudinaryUploadResult & { error: { message: string } }
  >;

  if (!response.ok || !data.secure_url) {
    const message = data.error?.message ?? `HTTP ${response.status}`;
    Logger.error(`Cloudinary recusou o upload: ${message}`, 'Uploads');
    throw new BadGatewayException(`Cloudinary: ${message}`);
  }

  return data as CloudinaryUploadResult;
}
