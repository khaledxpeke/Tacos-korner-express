import type { NextConfig } from "next";

// Beside the dashboard the site stays under /order.
// LOYALTY_ROOT=1 is the fidelite.layafood.com build: no /order prefix.
const loyaltyRoot = process.env.LOYALTY_ROOT === "1";
const basePath = loyaltyRoot ? "" : "/order";

const nextConfig: NextConfig = {
  ...(basePath ? { basePath } : {}),
  env: {
    NEXT_PUBLIC_BASE_PATH: basePath,
    NEXT_PUBLIC_LOYALTY_ROOT: loyaltyRoot ? "1" : "",
  },
  images: {
    loader: "custom",
    loaderFile: "./src/lib/image-loader.ts",
    remotePatterns: [
      { protocol: "https", hostname: "images.unsplash.com" },
      { protocol: "https", hostname: "i.pravatar.cc" },
      { protocol: "https", hostname: "www.themealdb.com", pathname: "/images/ingredients/**" },
    ],
  },
};

export default nextConfig;
