/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    // Cloudinary is the image optimiser, so `next/image` delegates its width
    // and quality parameters to Cloudinary transformations instead of
    // re-encoding through the Next.js image server.
    loader: "custom",
    loaderFile: "./lib/cloudinary-loader.ts",
    remotePatterns: [
      {
        protocol: "https",
        hostname: "res.cloudinary.com",
      },
    ],
  },
};

export default nextConfig;
