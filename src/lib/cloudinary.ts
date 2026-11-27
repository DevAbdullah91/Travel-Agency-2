import crypto from 'crypto';
import path from 'path';
import { v2 as cloudinary, type UploadApiOptions, type UploadApiResponse } from 'cloudinary';

export class CloudinaryConfigError extends Error {
  readonly code = 'CLOUDINARY_NOT_CONFIGURED';

  constructor(message?: string) {
    super(
      message ||
        'Cloudinary is not configured. Add CLOUDINARY_CLOUD_NAME, CLOUDINARY_API_KEY, and CLOUDINARY_API_SECRET (or CLOUDINARY_URL) to .env.local.'
    );
    this.name = 'CloudinaryConfigError';
  }
}

interface ParsedCloudinaryCreds {
  cloudName: string;
  apiKey: string;
  apiSecret: string;
}

function isPlaceholder(val?: string): boolean {
  if (!val) return true;
  const trimmed = val.trim();
  return (
    !trimmed ||
    trimmed.includes('<') ||
    trimmed.includes('>') ||
    trimmed.startsWith('YOUR_') ||
    trimmed.startsWith('your_')
  );
}

function resolveCloudinaryCredentials(): ParsedCloudinaryCreds | null {
  const cloudinaryUrl = process.env.CLOUDINARY_URL?.trim();
  if (cloudinaryUrl && !isPlaceholder(cloudinaryUrl)) {
    try {
      const parsed = new URL(cloudinaryUrl);
      if (parsed.protocol === 'cloudinary:' && parsed.hostname && parsed.username && parsed.password) {
        return {
          cloudName: decodeURIComponent(parsed.hostname),
          apiKey: decodeURIComponent(parsed.username),
          apiSecret: decodeURIComponent(parsed.password),
        };
      }
    } catch {
      // Fall through to discrete variables
    }
  }

  const cloudName = process.env.CLOUDINARY_CLOUD_NAME?.trim();
  const apiKey = process.env.CLOUDINARY_API_KEY?.trim();
  const apiSecret = process.env.CLOUDINARY_API_SECRET?.trim();

  if (isPlaceholder(cloudName) || isPlaceholder(apiKey) || isPlaceholder(apiSecret)) {
    return null;
  }

  return {
    cloudName: cloudName!,
    apiKey: apiKey!,
    apiSecret: apiSecret!,
  };
}

export function isCloudinaryConfigured(): boolean {
  return resolveCloudinaryCredentials() !== null;
}

export interface CloudinaryUploadResult {
  url: string;
  publicId: string;
  resourceType: string;
  bytes: number;
}

/**
 * Streams a file buffer to Cloudinary and returns a public HTTPS URL.
 * PDFs use resource_type "raw" with an explicit .pdf public_id so browsers receive a direct public PDF link.
 */
export async function uploadBufferToCloudinary(
  buffer: Buffer,
  options: { originalFilename: string; ext: string }
): Promise<CloudinaryUploadResult> {
  const creds = resolveCloudinaryCredentials();
  if (!creds) {
    throw new CloudinaryConfigError();
  }

  cloudinary.config({
    cloud_name: creds.cloudName,
    api_key: creds.apiKey,
    api_secret: creds.apiSecret,
    secure: true,
  });

  const ext = options.ext.toLowerCase();
  const isPdf = ext === '.pdf';
  const safeBase =
    path
      .basename(options.originalFilename || 'package-asset', ext)
      .toLowerCase()
      .replace(/[^a-z0-9-]+/g, '-')
      .replace(/^-+|-+$/g, '')
      .slice(0, 48) || 'package-asset';
  const suffix = crypto.randomBytes(4).toString('hex');

  const uploadOptions: UploadApiOptions = isPdf
    ? {
        resource_type: 'raw',
        type: 'upload',
        access_mode: 'public',
        folder: 'columbus-travel/packages/brochures',
        public_id: `${safeBase}-${suffix}.pdf`,
        overwrite: false,
      }
    : {
        resource_type: 'image',
        type: 'upload',
        access_mode: 'public',
        folder: 'columbus-travel/packages/images',
        public_id: `${safeBase}-${suffix}`,
        overwrite: false,
      };

  const result = await new Promise<UploadApiResponse>((resolve, reject) => {
    const stream = cloudinary.uploader.upload_stream(uploadOptions, (error, res) => {
      if (error || !res) {
        reject(error || new Error('Empty response from Cloudinary.'));
        return;
      }
      resolve(res);
    });
    stream.end(buffer);
  });

  return {
    url: result.secure_url,
    publicId: result.public_id,
    resourceType: result.resource_type,
    bytes: result.bytes,
  };
}
