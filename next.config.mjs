/** @type {import('next').NextConfig} */
const year = 'public, max-age=31536000, immutable';
const nextConfig = {
  // Images are pre-sized WebP files, so Vercel's image optimiser is never used.
  images: { unoptimized: true },
  poweredByHeader: false,
  // Static assets keep their names until the image changes (then it gets a new name),
  // so browsers and the CDN can cache them for a year without revalidating.
  async headers() {
    return [
      { source: '/img/:path*', headers: [{ key: 'Cache-Control', value: year }] },
      { source: '/brand/:path*', headers: [{ key: 'Cache-Control', value: year }] },
      { source: '/shapes/:path*', headers: [{ key: 'Cache-Control', value: year }] },
      { source: '/menus/:path*', headers: [{ key: 'Cache-Control', value: 'public, max-age=604800' }] },
    ];
  },
};

export default nextConfig;
