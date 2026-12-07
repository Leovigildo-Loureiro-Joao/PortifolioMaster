"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.isCloudinaryEnabled = void 0;
exports.getCloudinaryConfig = getCloudinaryConfig;
exports.uploadToCloudinary = uploadToCloudinary;
const common_1 = require("@nestjs/common");
const crypto_1 = require("crypto");
function getCloudinaryConfig() {
    const mode = process.env.UPLOAD_STORAGE?.trim().toLowerCase();
    if (mode === 'local')
        return null;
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
        }
        catch {
            throw new Error('CLOUDINARY_URL inválido. Formato: cloudinary://<api_key>:<api_secret>@<cloud_name>');
        }
    }
    if (!cloudName || !apiKey || !apiSecret) {
        if (mode === 'cloudinary') {
            throw new Error('UPLOAD_STORAGE=cloudinary, mas faltam as credenciais do Cloudinary no ambiente.');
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
const isCloudinaryEnabled = () => getCloudinaryConfig() !== null;
exports.isCloudinaryEnabled = isCloudinaryEnabled;
function sign(params, apiSecret) {
    const payload = Object.keys(params)
        .sort()
        .map((key) => `${key}=${params[key]}`)
        .join('&');
    return (0, crypto_1.createHash)('sha1').update(payload + apiSecret).digest('hex');
}
async function uploadToCloudinary(config, file, subfolder) {
    const params = {
        folder: `${config.folder}/${subfolder}`,
        timestamp: String(Math.floor(Date.now() / 1000)),
    };
    const form = new FormData();
    form.append('file', new Blob([new Uint8Array(file.buffer)], { type: file.mimetype }), file.originalname);
    for (const [key, value] of Object.entries(params))
        form.append(key, value);
    form.append('api_key', config.apiKey);
    form.append('signature', sign(params, config.apiSecret));
    let response;
    try {
        response = await fetch(`https://api.cloudinary.com/v1_1/${config.cloudName}/image/upload`, { method: 'POST', body: form });
    }
    catch (error) {
        common_1.Logger.error(`Falha de rede ao enviar para o Cloudinary: ${error}`, 'Uploads');
        throw new common_1.BadGatewayException('Não foi possível contactar o Cloudinary');
    }
    const data = (await response.json().catch(() => ({})));
    if (!response.ok || !data.secure_url) {
        const message = data.error?.message ?? `HTTP ${response.status}`;
        common_1.Logger.error(`Cloudinary recusou o upload: ${message}`, 'Uploads');
        throw new common_1.BadGatewayException(`Cloudinary: ${message}`);
    }
    return data;
}
//# sourceMappingURL=cloudinary.js.map