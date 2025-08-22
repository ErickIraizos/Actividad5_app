/** @type {import('next').NextConfig} */
const nextConfig = {
  // Configuración para funcionar con Expo
  experimental: {
    esmExternals: false,
  },
  // Configuración para PWA
  async headers() {
    return [
      {
        source: '/(.*)',
        headers: [
          {
            key: 'Cross-Origin-Embedder-Policy',
            value: 'require-corp',
          },
        ],
      },
    ];
  },
};

export default nextConfig;
