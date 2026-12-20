// The design's sticker image (MIT), as a plain <img> instead of next/image.
import type { CSSProperties } from "react";

const STICKER_DIMENSIONS = {
  "sun-burst": { width: 256, height: 256 },
  starfish: { width: 256, height: 256 },
  "flower-red": { width: 256, height: 256 },
  "pink-dino": { width: 256, height: 256 },
  "flower-yellow": { width: 256, height: 256 },
  "red-crab": { width: 256, height: 256 },
  spiral: { width: 256, height: 256 },
  asterisk: { width: 256, height: 256 },
} as const;

export type SiteStickerName = keyof typeof STICKER_DIMENSIONS;

export function SiteSticker({
  name,
  size,
  loading = "lazy",
  className,
  style,
}: {
  name: SiteStickerName;
  size: number;
  loading?: "eager" | "lazy";
  className?: string;
  style?: CSSProperties;
}) {
  return (
    <img
      alt=""
      src={`/images/stickers/${name}.svg`}
      width={size}
      height={size}
      loading={loading}
      decoding="async"
      draggable={false}
      aria-hidden="true"
      className={["inline-block select-none object-contain", className].filter(Boolean).join(" ")}
      style={{ width: size, height: size, ...style }}
    />
  );
}

export { Star } from "lucide-react";
