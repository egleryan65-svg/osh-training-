import type { NextConfig } from "next";

// If you plan to define these functions, import or define them above.
// Example:
// import { measurePerformance, preloadCriticalResources } from './utils';

const nextConfig: NextConfig = {
  // Enable static optimization
  output: 'standalone',
  trailingSlash: false,
  poweredByHeader: false,

  // Image optimization
  images: {
    domains: ['www.oshtrainings.uk'],
    formats: ['image/webp', 'image/avif'],
    deviceSizes: [640, 750, 828, 1080, 1200, 1920],
    imageSizes: [16, 32, 48, 64, 96, 128, 256, 384],
    minimumCacheTTL: 31536000, // 1 year
  },

  // Compression
  compress: true,

  // Experimental features for performance
  experimental: {
    optimizeCss: true,
    scrollRestoration: true,
  },

  // Security and SEO headers
  async headers() {
    return [
      {
        source: '/(.*)',
        headers: [
          { key: 'X-DNS-Prefetch-Control', value: 'on' },
          { key: 'X-Content-Type-Options', value: 'nosniff' },
          { key: 'X-Frame-Options', value: 'DENY' },
          { key: 'X-XSS-Protection', value: '1; mode=block' },
          { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
          { key: 'Permissions-Policy', value: 'camera=(), microphone=(), geolocation=()' },
        ],
      },
      {
        source: '/images/(.*)',
        headers: [
          {
            key: 'Cache-Control',
            value: 'public, max-age=31536000, immutable',
          },
        ],
      },
      // {
      //   source: '/(.*)',
      //   headers: [
      //     {
      //       key: 'Cache-Control',
      //       value: 'public, max-age=31536000, immutable',
      //     },
      //   ],
      // },
    ];
  },

  // SEO redirects
  async redirects() {
    return [
      { source: '/about', destination: '/aboutUs', permanent: true },
      { source: '/courses', destination: '/qualifications', permanent: true },
      { source: '/training', destination: '/qualifications', permanent: true },
      { source: '/contact-us', destination: '/contact', permanent: true },
      {
        source: '/(.*?)/',
        destination: '/$1',
        permanent: true,
      },
    ];
  },

  // Clean URL rewrites
  async rewrites() {
    return [
      {
        source: '/qualification/:slug',
        destination: '/qualifications/:slug',
      },
      {
        source: '/course/:slug',
        destination: '/qualifications/:slug',
      },
    ];
  },
};

// Export the config
export default nextConfig;
