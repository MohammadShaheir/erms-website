import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  experimental: {
    // Admin uploads (photos, PDFs) go through Server Actions. Vercel caps a
    // request at 4.5 MB, so allow up to 4 MB instead of the 1 MB default.
    serverActions: { bodySizeLimit: "4mb" },
  },
};

export default nextConfig;
