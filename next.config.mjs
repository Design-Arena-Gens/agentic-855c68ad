import { createRequire } from "module";

const require = createRequire(import.meta.url);

/** @type {import('next').NextConfig} */
const nextConfig = {
  eslint: {
    dirs: ["app", "components", "lib", "pages"],
  },
  transpilePackages: ["firebase"],
  webpack: (config) => {
    config.resolve = config.resolve ?? {};
    config.resolve.alias = {
      ...(config.resolve.alias ?? {}),
      "firebase/app": require.resolve("firebase/app"),
      "firebase/auth": require.resolve("firebase/auth"),
      "firebase/firestore": require.resolve("firebase/firestore"),
    };
    config.resolve.extensions = Array.from(
      new Set([...(config.resolve.extensions ?? []), ".mjs"]),
    );
    return config;
  },
};

export default nextConfig;
