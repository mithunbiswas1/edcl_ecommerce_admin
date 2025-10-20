/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    // Add all external domains you use for images
    remotePatterns: [
      {
        protocol: "https",
        hostname: "example.com",
      },
      {
        hostname:"www.pexels.com",
        protocol:"https",
        port:"",
        pathname:"/photo/**"
      }
    ],
  },
};

export default nextConfig;
