/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  images: {
    unoptimized: true, // simplified for now, can be removed if deploying to Vercel/Node with image optimization
  },
};

export default nextConfig;
