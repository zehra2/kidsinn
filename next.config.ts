import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "standalone",
  // cPanel deploy builds into .next-new and swaps it in only on success,
  // so a failed server build can never take the live site down.
  distDir: process.env.BUILD_DIST_DIR || ".next",
  // The shared host has a low worker-thread/memory ceiling (EAGAIN);
  // its deploy sets CPANEL_BUILD=1 to build with a single worker.
  ...(process.env.CPANEL_BUILD ? { experimental: { cpus: 1 } } : {}),
  async redirects() {
    return [
      // "Free Downloads" menu link -> the printables hub (one canonical URL;
      // the short link is what goes in every "download for free" caption)
      {
        source: "/free-downloads",
        destination: "/printables",
        permanent: true,
      },
      // www -> non-www (canonical host is bestkidbooks.online)
      {
        source: "/:path*",
        has: [{ type: "host", value: "www.bestkidbooks.online" }],
        destination: "https://bestkidbooks.online/:path*",
        permanent: true,
      },
      // HTTP -> HTTPS (cPanel proxies set x-forwarded-proto; the same
      // redirect also lives in .htaccess for Apache-served requests)
      {
        source: "/:path*",
        has: [{ type: "header", key: "x-forwarded-proto", value: "http" }],
        destination: "https://bestkidbooks.online/:path*",
        permanent: true,
      },
    ];
  },
  async headers() {
    return [
      {
        source: "/:path*",
        headers: [
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "X-Frame-Options", value: "SAMEORIGIN" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          {
            key: "Strict-Transport-Security",
            value: "max-age=63072000; includeSubDomains; preload",
          },
        ],
      },
      {
        source: "/downloads/:path*",
        headers: [
          {
            key: "Cache-Control",
            value: "public, max-age=31536000, immutable",
          },
        ],
      },
      {
        source: "/images/:path*",
        headers: [
          {
            key: "Cache-Control",
            value: "public, max-age=31536000, immutable",
          },
        ],
      },
    ];
  },
};

export default nextConfig;
