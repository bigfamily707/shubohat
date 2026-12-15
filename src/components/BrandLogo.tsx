import React from 'react';

interface BrandLogoProps {
  className?: string;
  showWordmark?: boolean;
  label?: string;
}

export const BrandLogo: React.FC<BrandLogoProps> = ({
  className = '',
  showWordmark = true,
  label = 'شُبُهات',
}) => {
  return (
    <span className={`inline-flex items-center gap-2.5 whitespace-nowrap shrink-0 ${className}`}>
      <svg
        width="28"
        height="28"
        viewBox="0 0 36 36"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className="shrink-0"
      >
        {/* Outer octagonal geometric frame representing intellectual rigor */}
        <path
          d="M18 2L29.3137 6.68629L34 18L29.3137 29.3137L18 34L6.68629 29.3137L2 18L6.68629 6.68629L18 2Z"
          stroke="currentColor"
          strokeWidth="1.5"
          className="text-[#C3A46A]"
        />
        {/* Inner prism aperture converging dispersed inquiry into clarity */}
        <path
          d="M18 7.5L26.5 18L18 28.5L9.5 18L18 7.5Z"
          stroke="currentColor"
          strokeWidth="1.5"
          className="text-[#277A65]"
        />
        {/* Central beacon of evidence */}
        <circle cx="18" cy="18" r="2.75" fill="#C3A46A" />
      </svg>
      {showWordmark && (
        <span className="font-editorial text-xl font-bold tracking-tight whitespace-nowrap shrink-0">
          {label}
        </span>
      )}
    </span>
  );
};
