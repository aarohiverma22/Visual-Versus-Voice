// app/api/videos/route.ts
import { promises as fs } from 'fs';
import path from 'path';
import { NextResponse } from 'next/server';

export async function GET() {
  try {
    const videosDir = path.join(process.cwd(), 'public', 'videos');
    const files = await fs.readdir(videosDir);

    const videoUrls = files
      .filter(file => file.endsWith('.mp4'))
      .map(file => `/videos/${file}`);

    return NextResponse.json(videoUrls);
  } catch (error) {
    console.error('Error fetching videos:', error);
    return NextResponse.json({ error: 'Failed to load videos' }, { status: 500 });
  }
}
