// /** @type {import('next').NextConfig} */
// const nextConfig = {
//   output: 'export',
//   eslint: {
//     ignoreDuringBuilds: true,
//   },
//   images: {
//     unoptimized: true,
//   },
//   trailingSlash: true,
//   experimental: {
//     optimizePackageImports: ['lucide-react'],
//   },
// };
//
// module.exports = nextConfig;

/** @type {import('next').NextConfig} */
const nextConfig = {
    eslint: {
        ignoreDuringBuilds: true,
    },
    images: {
        unoptimized: true,
    },
    trailingSlash: true,
    experimental: {
        appDir: true,
        optimizePackageImports: ['lucide-react'],
    },
};

module.exports = nextConfig;
