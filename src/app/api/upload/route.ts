import path from 'path';
import { NextResponse } from 'next/server';
import { isAdminAuthenticated } from '@/lib/auth';
import { CloudinaryConfigError, uploadBufferToCloudinary } from '@/lib/cloudinary';

export const runtime = 'nodejs';

const ALLOWED_EXTS = new Set(['.jpg', '.jpeg', '.png', '.webp', '.pdf']);

export async function POST(request: Request) {
  const session = await isAdminAuthenticated();
  if (!session.authenticated) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  try {
    const formData = await request.formData();
    const file = formData.get('file');
    if (!(file instanceof File)) {
      return NextResponse.json({ error: 'No file provided.' }, { status: 400 });
    }

    const ext = path.extname(file.name || '').toLowerCase();
    if (!ALLOWED_EXTS.has(ext)) {
      return NextResponse.json(
        { error: 'Only .jpg, .jpeg, .png, .webp images and .pdf brochures are supported.' },
        { status: 400 }
      );
    }

    if (file.size > 10 * 1024 * 1024) {
      return NextResponse.json({ error: 'File must be under 10 MB.' }, { status: 400 });
    }

    const buffer = Buffer.from(await file.arrayBuffer());
    const uploaded = await uploadBufferToCloudinary(buffer, {
      originalFilename: file.name,
      ext,
    });

    return NextResponse.json(
      {
        url: uploaded.url,
        publicId: uploaded.publicId,
        resourceType: uploaded.resourceType,
        bytes: uploaded.bytes,
        storage: 'cloudinary',
      },
      { status: 201 }
    );
  } catch (err) {
    if (err instanceof CloudinaryConfigError) {
      return NextResponse.json({ error: err.message, code: err.code }, { status: 503 });
    }
    const message = err instanceof Error ? err.message : 'Cloudinary upload failed.';
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
