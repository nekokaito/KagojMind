import Image from "next/image";

type KagojMindLogoProps = {
  size?: number;
  className?: string;
  alt?: string;
};

export function KagojMindLogo({
  size = 24,
  className = "",
  alt = "",
}: KagojMindLogoProps) {
  return (
    <Image
      src="/brand/kagojmind-mascot.webp"
      alt={alt}
      width={size}
      height={size}
      unoptimized
      className={`block shrink-0 object-contain ${className}`}
    />
  );
}
