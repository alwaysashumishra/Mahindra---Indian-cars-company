/**
 * Authentic sculpted chrome-silver Mahindra Twin Peaks emblem.
 * Uses transparent PNG extracted from the official mark, with no wordmark
 * underneath and a subtle animated metallic reflection sweep masked to the emblem.
 */
export function TwinPeaksLogo({ className = 'h-7 md:h-8 w-auto' }) {
  return (
    <div className={`relative inline-flex items-center justify-center select-none ${className}`}>
      <img
        src="/images/mahindra-logo.png"
        alt="Mahindra"
        draggable={false}
        className="h-full w-auto object-contain drop-shadow-[0_4px_14px_rgba(0,0,0,0.7)]"
      />

      {/* Subtle animated metallic sheen clipped cleanly to the logo silhouette */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 overflow-hidden"
        style={{
          WebkitMaskImage: "url('/images/mahindra-logo.png')",
          maskImage: "url('/images/mahindra-logo.png')",
          WebkitMaskSize: 'contain',
          maskSize: 'contain',
          WebkitMaskRepeat: 'no-repeat',
          maskRepeat: 'no-repeat',
          WebkitMaskPosition: 'center',
          maskPosition: 'center',
        }}
      >
        <div
          className="chrome-sheen-anim h-full w-1/2"
          style={{
            background:
              'linear-gradient(90deg, rgba(255,255,255,0) 0%, rgba(255,255,255,0.75) 50%, rgba(255,255,255,0) 100%)',
          }}
        />
      </div>
    </div>
  );
}
