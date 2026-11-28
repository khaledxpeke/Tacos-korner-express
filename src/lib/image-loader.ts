const base = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

/**
 * The site is served under /order. Next's optimizer fetches the path in `url`
 * as-is, so a public file must be requested as /order/images/... or the
 * dashboard answers with HTML and the logo fails.
 */
export default function imageLoader({
  src,
  width,
  quality,
}: {
  src: string;
  width: number;
  quality?: number;
}) {
  const value = src.startsWith("/") && base && !src.startsWith(`${base}/`) ? `${base}${src}` : src;
  const params = new URLSearchParams({
    url: value,
    w: String(width),
    q: String(quality ?? 75),
  });
  return `${base}/_next/image?${params.toString()}`;
}
