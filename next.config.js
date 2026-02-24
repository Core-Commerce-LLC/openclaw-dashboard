/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  swcMinify: true,
  // Allow reading files from the OpenClaw workspace
  async redirects() {
    return [
      {
        source: '/api/:path*',
        destination: 'http://localhost:18789/:path*',
        permanent: false,
      },
    ];
  },
}

module.exports = nextConfig