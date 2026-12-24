import type { NextConfig } from "next";
import { withSerwist } from "@serwist/turbopack";
import { remoteImagePatterns, remoteImageHosts } from "./src/config/images";

const nextConfig: NextConfig = {
  allowedDevOrigins: process.env.ALLOWED_DEV_ORIGINS
    ? process.env.ALLOWED_DEV_ORIGINS.split(",")
    : [],
  cacheComponents: true,
  partialPrefetching: true,
  env: { IMAGE_HOSTS: remoteImageHosts.join(",") },
  images: {
    loader: "custom",
    loaderFile: "./src/lib/image-loader.ts",
    remotePatterns: remoteImagePatterns,
  },
};

export default withSerwist(nextConfig);
