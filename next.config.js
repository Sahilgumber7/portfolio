/** @type {import('next').NextConfig} */
const nextConfig = {
  serverExternalPackages: ['@react-email/render'],
  async redirects() {
    return [
      { source: '/hero.png', destination: '/', permanent: true },
      { source: '/og-image.png', destination: '/og-card.png', permanent: true },
    ];
  },
}

module.exports = nextConfig
