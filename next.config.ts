import type { NextConfig } from "next";

/**
 * تصاویر آپلودشده در پنل مدیریت لاراول از دامنهٔ بک‌اند سرو می‌شوند.
 * به‌صورت پیش‌فرض localhost:8000 مجاز است؛ در استقرار واقعی، آدرس بک‌اند را
 * در متغیر محیطی BACKEND_API_URL بگذارید تا دامنهٔ آن خودکار به remotePatterns اضافه شود.
 */
function backendPatterns(): NonNullable<NextConfig["images"]>["remotePatterns"] {
  const patterns: NonNullable<NextConfig["images"]>["remotePatterns"] = [
    { protocol: "http", hostname: "localhost", port: "8000", pathname: "/uploads/**" },
    { protocol: "http", hostname: "127.0.0.1", port: "8000", pathname: "/uploads/**" },
  ];

  try {
    const api = new URL(process.env.BACKEND_API_URL ?? "http://localhost:8000/api");
    if (!["localhost", "127.0.0.1"].includes(api.hostname)) {
      patterns.push({
        protocol: api.protocol === "https:" ? "https" : "http",
        hostname: api.hostname,
        port: api.port,
        pathname: "/uploads/**",
      });
    }
  } catch {
    // آدرس نامعتبر؛ همان الگوهای پیش‌فرض کافی است
  }

  return patterns;
}

const nextConfig: NextConfig = {
  experimental: {
    agentFeedback: true,
  },
  cacheComponents: true,
  partialPrefetching: true,
  images: {
    remotePatterns: backendPatterns(),
    formats: ["image/webp"],
  },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
