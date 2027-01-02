import { NextResponse } from 'next/server';
import fs from 'fs';
import path from 'path';
import p0 from './p0';
import p1 from './p1';
import p2 from './p2';
import p3 from './p3';
import p4 from './p4';
import p5 from './p5';
import p6 from './p6';

const fixedP3 = p3.replace(
  'KKKAEooooAKKKKAEooooAKKKKACiiigBaKKK',
  'KKKAEooooAKKKKACiiigAooooAKKKKACiiigBaKKK'
);
const fixedP5 =
  p5.slice(0, 3960) + 'AUUUUAFFFFAC0tNpaAFpaSigBaKSloAM0tJRTAdRS';
const HERO_IMAGE_BASE64 = p0 + p1 + p2 + fixedP3 + p4 + fixedP5 + p6;

export async function GET() {
  const customPath = path.join(process.cwd(), 'public', 'images', 'hero-banner-3d.png');
  if (fs.existsSync(customPath)) {
    const fileBuffer = fs.readFileSync(customPath);
    return new NextResponse(fileBuffer, {
      status: 200,
      headers: {
        'Content-Type': 'image/png',
        'Cache-Control': 'public, max-age=3600, stale-while-revalidate=86400',
      },
    });
  }

  const imageBuffer = Buffer.from(HERO_IMAGE_BASE64, 'base64');
  return new NextResponse(imageBuffer, {
    status: 200,
    headers: {
      'Content-Type': 'image/jpeg',
      'Cache-Control': 'public, max-age=3600, stale-while-revalidate=86400',
    },
  });
}
