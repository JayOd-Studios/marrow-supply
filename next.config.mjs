/** @type {import('next').NextConfig} */
const nextConfig = {
  output: "export",
  basePath: "/marrow-supply",
  trailingSlash: true,
  agentRules: false,
  experimental: {
    agentUpgrade: false
  },
  images: {
    unoptimized: true
  }
};

export default nextConfig;
