import React, { useEffect, useRef, useState } from 'react';

export type RevealVariant = 'up' | 'down' | 'left' | 'right' | 'scale' | 'blur';

interface RevealProps {
  children: React.ReactNode;
  variant?: RevealVariant;
  delay?: number;
  duration?: number;
  immediate?: boolean;
  className?: string;
}

const ObservedReveal: React.FC<RevealProps> = ({
  children,
  variant = 'up',
  delay = 0,
  duration = 720,
  immediate = false,
  className = '',
}) => {
  const ref = useRef<HTMLDivElement>(null);
  const [shown, setShown] = useState(false);


  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    if (typeof IntersectionObserver === 'undefined') {
      setShown(true);
      return;
    }

    const rect = el.getBoundingClientRect();
    if (rect.top < window.innerHeight * 0.96) {
      setShown(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          setShown(true);
          observer.disconnect();
        }
      },
      {
        threshold: 0.08,
        rootMargin: '0px 0px -60px 0px',
      }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [immediate]);

  return (
    <div
      ref={ref}
      data-reveal={variant}
      data-shown={shown ? 'true' : 'false'}
      style={{
        transitionDelay: `${delay}ms`,
        transitionDuration: `${duration}ms`,
      }}
      className={`rw-reveal ${className}`}
    >
      {children}
    </div>
  );
};

// Açılıştaki öğeler (immediate) JavaScript yüklenmeden saf CSS ile belirir; ilk boyama gecikmez
export const Reveal: React.FC<RevealProps> = (props) => {
  const { children, variant = 'up', delay = 0, duration = 720, immediate = false, className = '' } = props;
  if (immediate) {
    return (
      <div
        data-reveal={variant}
        style={{ animationDelay: `${delay}ms`, animationDuration: `${duration}ms` }}
        className={`rw-reveal-auto ${className}`}
      >
        {children}
      </div>
    );
  }
  return <ObservedReveal {...props} />;
};

export const ScrollProgressBar: React.FC = () => {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const update = () => {
      const scrollTop = window.scrollY;
      const docHeight =
        document.documentElement.scrollHeight - window.innerHeight;
      if (docHeight <= 0) {
        setProgress(0);
        return;
      }
      setProgress(Math.min(100, Math.max(0, (scrollTop / docHeight) * 100)));
    };

    update();
    window.addEventListener('scroll', update, { passive: true });
    window.addEventListener('resize', update, { passive: true });
    return () => {
      window.removeEventListener('scroll', update);
      window.removeEventListener('resize', update);
    };
  }, []);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-x-0 top-0 z-[65] h-[2px] bg-transparent"
    >
      <div
        className="h-full bg-gradient-to-r from-[#FF6B1E] via-[#FF8F4C] to-[#FF6B1E] shadow-[0_0_12px_rgba(255,107,30,0.75)] transition-[width] duration-75 ease-out"
        style={{ width: `${progress}%` }}
      />
    </div>
  );
};
