import type { NextConfig } from 'next';

// Export estático: o nginx entrega a pasta out/. O único código que roda em produção é o do formulário (server/).
const nextConfig: NextConfig = {
  output: 'export',
  images: { unoptimized: true },
  turbopack: { root: import.meta.dirname },
  devIndicators: false,
};

export default nextConfig;
