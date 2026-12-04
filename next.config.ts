import type { NextConfig } from "next";
// PREVIEW=1 builds with relative asset paths so the export can be opened from any sub-folder.
const nextConfig: NextConfig = {
  output: "export",
  images: { unoptimized: true },
  ...(process.env.PREVIEW ? { assetPrefix: "." } : {}),
};
export default nextConfig;
