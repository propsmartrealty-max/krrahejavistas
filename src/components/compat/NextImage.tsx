import React from 'react';

interface NextImageProps extends React.ImgHTMLAttributes<HTMLImageElement> {
  src: string;
  alt?: string;
  width?: number;
  height?: number;
  className?: string;
  priority?: boolean;
  fill?: boolean;
  quality?: number;
  sizes?: string;
}

export default function NextImage({
  src,
  alt = '',
  width,
  height,
  className = '',
  priority = false,
  fill = false,
  quality: _quality,
  sizes: _sizes,
  ...props
}: NextImageProps) {
  void _quality;
  void _sizes;

  const finalClass = fill
    ? `absolute inset-0 w-full h-full object-cover ${className}`
    : className;

  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={src}
      alt={alt}
      width={fill ? undefined : width}
      height={fill ? undefined : height}
      loading={priority ? 'eager' : 'lazy'}
      decoding="async"
      className={finalClass}
      {...props}
    />
  );
}
