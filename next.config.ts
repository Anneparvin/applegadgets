import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      // ImageBB
      {
        protocol: "https",
        hostname: "i.ibb.co",
      },

      // Cloudinary
      {
        protocol: "https",
        hostname: "res.cloudinary.com",
      },

      // Firebase Storage
      {
        protocol: "https",
        hostname: "firebasestorage.googleapis.com",
      },

      // Supabase Storage
      {
        protocol: "https",
        hostname: "*.supabase.co",
      },

      // GitHub images
      {
        protocol: "https",
        hostname: "github.com",
      },
      {
        protocol: "https",
        hostname: "raw.githubusercontent.com",
      },

      // Vercel Blob
      {
        protocol: "https",
        hostname: "blob.vercel-storage.com",
      },

      // Unsplash
      {
        protocol: "https",
        hostname: "images.unsplash.com",
      },

      // Google images
      {
        protocol: "https",
        hostname: "lh3.googleusercontent.com",
      },

      // Google Fonts images
      {
        protocol: "https",
        hostname: "fonts.gstatic.com",
      },
    ],
  },
};

export default nextConfig;