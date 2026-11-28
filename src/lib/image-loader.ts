const base = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

/**
 * Local files live under /order on the menu site. A custom loader cannot call
 * /_next/image, because Next disables that route unless the loader is "default".
 * Serve the file directly. Remote URLs are already absolute and stay as they are.
 */
export default function imageLoader({ src }: { src: string; width: number; quality?: number }) {
  if (src.startsWith("/") && base && !src.startsWith(`${base}/`)) return `${base}${src}`;
  return src;
}
