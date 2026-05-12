/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'tcktywjoziqtrfzrorcs.supabase.co',
        port: '',
        pathname: '/storage/v1/object/public/**',
      },
    ],
    unoptimized: true,
  },
  pageExtensions: ['js', 'jsx', 'ts', 'tsx']
};

module.exports = nextConfig; 