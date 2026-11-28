import { useState } from 'react';
import { Leaf } from 'lucide-react';

interface OptimizedImageProps {
  src: string;
  alt: string;
  className?: string;
  priority?: boolean;
  objectPosition?: string;
}

export function OptimizedImage({
  src,
  alt,
  className = '',
  priority = false,
  objectPosition = 'object-center',
}: OptimizedImageProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError || !src) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex flex-col items-center justify-center bg-gradient-to-br from-jute-subtle to-surface-container text-secondary p-4 ${className}`}
      >
        <Leaf className="w-7 h-7 opacity-60 mb-2" aria-hidden="true" />
        <span className="text-xs font-medium text-center text-on-surface-variant line-clamp-2 max-w-[16ch]">
          {alt}
        </span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      loading={priority ? 'eager' : 'lazy'}
      decoding="async"
      referrerPolicy="no-referrer"
      onError={() => setHasError(true)}
      className={`${objectPosition} ${className}`}
    />
  );
}
