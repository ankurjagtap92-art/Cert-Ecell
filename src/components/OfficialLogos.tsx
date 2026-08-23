import React, { useState } from 'react';
import { KjeiLogo, ECellTaeLogo } from './CertificateLogos';

/**
 * Official K.J. Educational Institutes (KJEI) Logo
 * Uses the uploaded image path with high-fidelity vector SVG fallback so it never renders broken.
 */
export const KjeiLogoImg: React.FC<{ className?: string; alt?: string }> = ({
  className = 'w-12 h-14',
  alt = "KJ's Educational Institutes Logo",
}) => {
  const [hasImgError, setHasImgError] = useState(false);

  if (hasImgError) {
    return <KjeiLogo className={className} />;
  }

  return (
    <img
      src="/logo.png"
      alt={alt}
      onError={() => setHasImgError(true)}
      className={`${className} object-contain`}
      referrerPolicy="no-referrer"
    />
  );
};

/**
 * Official E-Cell TAE Logo in circular black format
 * Uses the uploaded image with seamless circular dark presentation and vector fallback.
 */
export const ECellTaeCircleLogo: React.FC<{ className?: string; alt?: string }> = ({
  className = 'w-12 h-12',
  alt = 'E-Cell TAE Logo',
}) => {
  const [hasImgError, setHasImgError] = useState(false);

  return (
    <div
      className={`relative rounded-full overflow-hidden bg-black flex items-center justify-center p-1.5 shadow-sm border border-slate-900/10 flex-shrink-0 ${className}`}
    >
      {hasImgError ? (
        <ECellTaeLogo className="w-full h-full" darkTheme={true} />
      ) : (
        <img
          src="/ecell-logo.png"
          alt={alt}
          onError={() => setHasImgError(true)}
          className="w-full h-full object-contain"
          referrerPolicy="no-referrer"
        />
      )}
    </div>
  );
};

/**
 * Raw E-Cell TAE Logo with SVG fallback
 */
export const ECellTaeRawImg: React.FC<{ className?: string; alt?: string }> = ({
  className = 'w-12 h-12',
  alt = 'E-Cell TAE Logo',
}) => {
  const [hasImgError, setHasImgError] = useState(false);

  if (hasImgError) {
    return <ECellTaeLogo className={className} />;
  }

  return (
    <img
      src="/ecell-logo.png"
      alt={alt}
      onError={() => setHasImgError(true)}
      className={`${className} object-contain`}
      referrerPolicy="no-referrer"
    />
  );
};
