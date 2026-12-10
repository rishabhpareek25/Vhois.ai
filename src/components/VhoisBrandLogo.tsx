import { COMPANY } from "../data/company";

const BRAND_ASSET_VERSION = "vhois-brand-6";

export type BrandLogoVariant = "full" | "compact";
export type BrandLogoTone = "light" | "dark" | "auto";

interface VhoisBrandLogoProps {
  variant?: BrandLogoVariant;
  tone?: BrandLogoTone;
  height?: number;
  className?: string;
}

function withVersion(path: string) {
  return `${path}?v=${BRAND_ASSET_VERSION}`;
}

export default function VhoisBrandLogo({
  variant = "full",
  tone = "light",
  height,
  className = "",
}: VhoisBrandLogoProps) {
  const isFull = variant === "full";
  const computedHeight = height ?? (isFull ? 36 : 32);

  const lightSrc = withVersion(
    isFull ? "/brand-assets/vhois-mark-trimmed.png" : "/brand-assets/vhois-thumb-128.png"
  );
  const darkSrc = withVersion(
    isFull ? "/brand-assets/vhois-mark-white.png" : "/brand-assets/vhois-thumb-dark-128.png"
  );

  const lightSrcSet = isFull
    ? undefined
    : `${withVersion("/brand-assets/vhois-thumb-128.png")} 1x, ${withVersion("/brand-assets/vhois-thumb-256.png")} 2x`;
  const darkSrcSet = isFull
    ? undefined
    : `${withVersion("/brand-assets/vhois-thumb-dark-128.png")} 1x, ${withVersion("/brand-assets/vhois-thumb-dark-256.png")} 2x`;

  const imgStyle = isFull
    ? { height: `${computedHeight}px` }
    : { height: `${computedHeight}px`, width: `${computedHeight}px` };

  const baseImgClass = isFull
    ? "w-auto object-contain select-none"
    : "object-contain select-none";

  if (tone === "light") {
    return (
      <span className={`inline-flex items-center select-none ${className}`}>
        <img
          src={lightSrc}
          srcSet={lightSrcSet}
          alt={`${COMPANY.name} — Enterprise Conversation Intelligence Platform`}
          style={imgStyle}
          className={`block ${baseImgClass}`}
          loading="eager"
          decoding="async"
        />
      </span>
    );
  }

  if (tone === "dark") {
    return (
      <span className={`inline-flex items-center select-none ${className}`}>
        <img
          src={darkSrc}
          srcSet={darkSrcSet}
          alt={`${COMPANY.name} — Enterprise Conversation Intelligence Platform`}
          style={imgStyle}
          className={`block ${baseImgClass}`}
          loading="eager"
          decoding="async"
        />
      </span>
    );
  }

  return (
    <span className={`inline-flex items-center select-none ${className}`}>
      <img
        src={lightSrc}
        srcSet={lightSrcSet}
        alt={`${COMPANY.name} — Enterprise Conversation Intelligence Platform`}
        style={imgStyle}
        className={`block dark:hidden ${baseImgClass}`}
        loading="eager"
        decoding="async"
      />
      <img
        src={darkSrc}
        srcSet={darkSrcSet}
        alt={`${COMPANY.name} — Enterprise Conversation Intelligence Platform`}
        style={imgStyle}
        className={`hidden dark:block ${baseImgClass}`}
        loading="eager"
        decoding="async"
      />
    </span>
  );
}
