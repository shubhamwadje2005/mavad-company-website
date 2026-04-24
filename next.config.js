// /** @type {import('next').NextConfig} */
// const nextConfig = {
//   output: 'export',
//   eslint: {
//     ignoreDuringBuilds: true,
//   },
//   images: { 
//     unoptimized: true,
//     domains: ['images.pexels.com', 'www.pexels.com'],
//     formats: ['image/webp', 'image/avif'],
//     minimumCacheTTL: 60,
//   },
//   experimental: {
//     optimizePackageImports: ['lucide-react', 'framer-motion'],
//     webVitalsAttribution: ['CLS', 'LCP'],
//   },
//   compiler: {
//     removeConsole: process.env.NODE_ENV === 'production',
//   },
//   headers: async () => {
//     return [
//       {
//         source: '/(.*)',
//         headers: [
//           {
//             key: 'X-Frame-Options',
//             value: 'DENY',
//           },
//           {
//             key: 'X-Content-Type-Options',
//             value: 'nosniff',
//           },
//           {
//             key: 'Referrer-Policy',
//             value: 'strict-origin-when-cross-origin',
//           },
//           {
//             key: 'X-XSS-Protection',
//             value: '1; mode=block',
//           },
//           {
//             key: 'Permissions-Policy',
//             value: 'camera=(), microphone=(), geolocation=()',
//           },
//           {
//             key: 'Content-Security-Policy',
//             value: `
//               default-src 'self';
//               script-src 'self' 'unsafe-eval' 'unsafe-inline' https://www.googletagmanager.com https://www.google-analytics.com;
//               style-src 'self' 'unsafe-inline' https://fonts.googleapis.com;
//               font-src 'self' https://fonts.gstatic.com;
//               img-src 'self' data: https://images.pexels.com https://www.pexels.com https://www.google-analytics.com;
//               connect-src 'self' https://www.google-analytics.com https://analytics.google.com;
//               frame-src https://www.google.com;
//             `.replace(/\s+/g, ' ').trim(),
//           },
//         ],
//       },
//     ];
//   },
//   redirects: async () => {
//   };
// }

// module.exports = nextConfig;



// /** @type {import('next').NextConfig} */
// const nextConfig = {
//   output: 'export',
//   eslint: {
//     ignoreDuringBuilds: true,
//   },
//   images: {
//     unoptimized: true,
//     domains: ['images.pexels.com', 'www.pexels.com'],
//     formats: ['image/webp', 'image/avif'],
//     minimumCacheTTL: 60,
//   },
//   experimental: {
//     optimizePackageImports: ['lucide-react', 'framer-motion'],
//     webVitalsAttribution: ['CLS', 'LCP'],
//   },
//   compiler: {
//     removeConsole: process.env.NODE_ENV === 'production',
//   },
// }

// module.exports = nextConfig;



/** @type {import('next').NextConfig} */
const nextConfig = {
  // Do NOT use output: 'export' for SSR/App Router
  eslint: {
    ignoreDuringBuilds: true, // skip ESLint errors during build
  },
  images: {
    unoptimized: true, // disable Next.js image optimization (good for Vercel)
    domains: ['images.pexels.com', 'www.pexels.com'], // allowed image domains
    formats: ['image/webp', 'image/avif'],
    minimumCacheTTL: 60,
  },
  experimental: {
    optimizePackageImports: ['lucide-react', 'framer-motion'], // optimize bundle
    webVitalsAttribution: ['CLS', 'LCP'],
  },
  compiler: {
    removeConsole: process.env.NODE_ENV === 'production', // remove console logs in production
  },

}

module.exports = nextConfig;
