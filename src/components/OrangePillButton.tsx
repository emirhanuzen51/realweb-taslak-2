import React from 'react';
import { ArrowRight } from 'lucide-react';

interface OrangePillButtonProps {
  children: React.ReactNode;
  href?: string;
  onClick?: () => void;
  className?: string;
}

/**
 * Exact replica of realwebtasarim.com's signature .btn-style-one:
 * Vibrant #FF6B1E pill with dual sliding circular arrows on hover.
 */
export const OrangePillButton: React.FC<OrangePillButtonProps> = ({
  children,
  href,
  onClick,
  className = '',
}) => {
  const inner = (
    <>
      <span className="arrow-left" aria-hidden="true">
        <ArrowRight className="h-4 w-4" />
      </span>
      <span className="relative z-10">{children}</span>
      <span className="arrow-right" aria-hidden="true">
        <ArrowRight className="h-4 w-4" />
      </span>
    </>
  );

  if (href) {
    return (
      <a href={href} className={`rw-btn-one ${className}`}>
        {inner}
      </a>
    );
  }

  return (
    <button
      type="button"
      onClick={onClick}
      className={`rw-btn-one ${className}`}
    >
      {inner}
    </button>
  );
};

export const SparkleStar: React.FC<{ className?: string }> = ({
  className = 'h-4 w-4 text-[#FF6B1E]',
}) => (
  <svg
    viewBox="0 0 24 24"
    fill="currentColor"
    className={className}
    aria-hidden="true"
  >
    <path d="M12 1L14.6 9.4L23 12L14.6 14.6L12 23L9.4 14.6L1 12L9.4 9.4L12 1Z" />
  </svg>
);
