import type { NextConfig } from "next";
const nextConfig: NextConfig = {
  poweredByHeader: false,
  images: {
    imageSizes: [32, 48, 64, 96, 128, 132, 144, 198, 256, 264, 384],
  },
  async redirects() {
    return [{ source: "/contact", destination: "/about#connect", permanent: true }];
  },
  async headers() {
    return [{ source: "/:path*", headers: [
      { key: "X-Content-Type-Options", value: "nosniff" },
      { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
      { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
      { key: "X-Frame-Options", value: "DENY" },
    ] }, {
      source: "/brand/:path*",
      headers: [{ key: "Cache-Control", value: "public, max-age=604800" }],
    }, {
      source: "/brand/grain-v2.webp",
      headers: [{ key: "Cache-Control", value: "public, max-age=31536000, immutable" }],
    }];
  },
};
export default nextConfig;
