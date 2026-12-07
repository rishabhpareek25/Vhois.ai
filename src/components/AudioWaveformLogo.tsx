import { motion } from "framer-motion";
import VhoisBrandLogo, { type BrandLogoTone, type BrandLogoVariant } from "./VhoisBrandLogo";

interface AudioWaveformLogoProps {
  variant?: BrandLogoVariant;
  tone?: BrandLogoTone;
  height?: number;
}

export default function AudioWaveformLogo({
  variant = "compact",
  tone = "light",
  height = 36,
}: AudioWaveformLogoProps) {
  return (
    <motion.div
      className="relative inline-flex items-center"
      whileHover={{ scale: 1.04 }}
      transition={{ duration: 0.2 }}
      style={{ cursor: "pointer" }}
    >
      <VhoisBrandLogo variant={variant} tone={tone} height={height} />
    </motion.div>
  );
}
