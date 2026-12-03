/** @type {import('next').NextConfig} */
const nextConfig = {
  eslint: {
    ignoreDuringBuilds: true,
  },
  typescript: {
    ignoreBuildErrors: true,
  },
  images: {
    unoptimized: true,
  },
  // a stray ~/package-lock.json otherwise makes Next pick the home folder as root
  turbopack: {
    root: import.meta.dirname,
  },
}

export default nextConfig
