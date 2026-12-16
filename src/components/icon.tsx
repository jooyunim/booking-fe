import Image from 'next/image';

type IconProps = {
  src: string;
  width: number;
  height: number;
  alt?: string;
  className?: string;
};

export function Icon({ src, width, height, alt = '', className }: IconProps) {
  return (
    <Image src={src} alt={alt} width={width} height={height} className={className} unoptimized />
  );
}
