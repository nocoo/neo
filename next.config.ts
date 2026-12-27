import path from "node:path";
import withSerwistInit from "@serwist/next";
import type { NextConfig } from "next";

interface WebpackConfig {
  ignoreWarnings?: Array<{ module?: RegExp; message?: RegExp }>;
  resolve?: {
    alias?: Record<string, string>;
  };
}

const nextConfig: NextConfig = {
  output: "standalone",
  distDir: process.env.NEXT_DIST_DIR ?? ".next",
  cacheMaxMemorySize: 0,
  images: {
    unoptimized: true,
  },
  allowedDevOrigins: ["neo.dev.hexly.ai"],
  experimental: {
    optimizePackageImports: ["@nocoo/basalt/icons"],
  },
  // Suppress Edge Runtime warnings from next-auth's jose dependency.
  // The CompressionStream/DecompressionStream APIs are not actually used
  // at runtime (JWE compression is disabled by default), but Next.js
  // still emits warnings during static analysis.
  webpack: (config: WebpackConfig, { isServer }: { isServer: boolean }): WebpackConfig => {
    if (isServer) {
      config.ignoreWarnings = [
        ...(config.ignoreWarnings ?? []),
        {
          module: /jose.*deflate\.js/,
          message: /CompressionStream|DecompressionStream/,
        },
      ];
    }
    // TS 7.0.2 removed `baseUrl` (TS5102), which caused Next's tsconfig
    // loader to drop `paths` on load — leaving the JsConfigPathsPlugin
    // empty for the webpack builder. Wire the `@/*` alias explicitly here
    // so `--webpack` build/dev keeps resolving project imports.
    config.resolve = {
      ...(config.resolve ?? {}),
      alias: {
        ...(config.resolve?.alias ?? {}),
        "@": path.resolve(__dirname),
      },
    };
    return config;
  },
};

// Only apply Serwist webpack plugin for production builds.
// In dev mode (Turbopack), skip it to avoid the webpack/turbopack mismatch warning.
const isDev = process.env.NODE_ENV === "development";

const withSerwist = withSerwistInit({
  swSrc: "app/sw.ts",
  swDest: "public/sw.js",
  disable: isDev,
});

export default isDev ? nextConfig : withSerwist(nextConfig);
