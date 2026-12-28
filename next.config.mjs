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
  // The "about me" page existed for a few days and its address went out in social profiles.
  async redirects() {
    return [
      { source: "/michal", destination: "/", permanent: false },
      { source: "/en/michal", destination: "/en", permanent: false },
    ]
  },
}

export default nextConfig