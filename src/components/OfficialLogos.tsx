import React, { useState } from 'react';

/**
 * Official K.J. Educational Institutes (KJEI) Logo
 * Strictly renders the user's authentic provided KJEI crest emblem.
 */
export const KjeiLogoImg: React.FC<{ className?: string; alt?: string }> = ({
  className = 'w-12 h-14',
  alt = "KJ's Educational Institutes Logo",
}) => {
  const [hasImgError, setHasImgError] = useState(false);

  return (
    <img
      src={hasImgError ? '/logo.svg' : '/logo.png'}
      alt={alt}
      onError={() => setHasImgError(true)}
      className={`${className} object-contain`}
      referrerPolicy="no-referrer"
    />
  );
};

/**
 * Official E-Cell TAE Logo in circular format
 * Strictly renders the user's authentic provided E-Cell TAE brand emblem.
 */
export const ECellTaeCircleLogo: React.FC<{ className?: string; alt?: string }> = ({
  className = 'w-12 h-12',
  alt = 'E-Cell TAE Logo',
}) => {
  const [hasImgError, setHasImgError] = useState(false);

  return (
    <div
      className={`relative rounded-full overflow-hidden bg-black flex items-center justify-center p-1 shadow-sm border-2 border-amber-500/50 flex-shrink-0 ${className}`}
    >
      <img
        src={hasImgError ? '/ecell-logo.svg' : '/ecell-logo.png'}
        alt={alt}
        onError={() => setHasImgError(true)}
        className="w-full h-full object-contain"
        referrerPolicy="no-referrer"
      />
    </div>
  );
};

/**
 * Raw E-Cell TAE Logo (for dark or light backgrounds)
 */
export const ECellTaeRawImg: React.FC<{ className?: string; alt?: string; darkTheme?: boolean }> = ({
  className = 'w-12 h-12',
  alt = 'E-Cell TAE Logo',
  darkTheme = false,
}) => {
  const [hasImgError, setHasImgError] = useState(false);

  return (
    <img
      src={
        hasImgError
          ? darkTheme
            ? '/ecell-logo.svg'
            : '/ecell-logo-dark-ink.svg'
          : darkTheme
          ? '/ecell-logo.png'
          : '/ecell-logo-dark-ink.svg'
      }
      alt={alt}
      onError={() => setHasImgError(true)}
      className={`${className} object-contain`}
      referrerPolicy="no-referrer"
    />
  );
};

