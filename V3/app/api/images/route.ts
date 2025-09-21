import { promises as fs } from 'fs';
import path from 'path';
import { NextResponse } from 'next/server';
import sharp from 'sharp';

export interface ImageData {
  src: string;
  width: number;
  height: number;
  blurDataURL?: string;
}

export async function GET() {
  try {
    const imagesDir = path.join(process.cwd(), 'public', 'images');
    const files = await fs.readdir(imagesDir);

    // Only allow supported image formats
    const supportedExtensions = /\.(jpe?g|png|webp|avif|gif)$/i;
    const imageFiles = files.filter(file => supportedExtensions.test(file));

    const images: ImageData[] = await Promise.all(
      imageFiles.map(async (file) => {
        const filePath = path.join(imagesDir, file);
        
        const { width, height } = await sharp(filePath).metadata();

        let base64 = '';
        try {
          const resizedBuffer = await sharp(filePath)
            .resize(20)
            .toFormat('webp')
            .toBuffer();
          
          base64 = resizedBuffer.toString('base64');
        } catch (e) {
          console.warn(`Could not generate blur for ${file}`, e);
        }

        return {
          src: `/images/${file}`,
          width: width || 600,
          height: height || 800,
          blurDataURL: base64 ? `data:image/webp;base64,${base64}` : undefined,
        };
      })
    );

    const validImages = images.filter(img => img.width && img.height);
    return NextResponse.json(validImages);
    
  } catch (error) {
    console.error('Error processing images:', error);
    return NextResponse.json(
      { error: 'Failed to load gallery images' },
      { status: 500 }
    );
  }
}
