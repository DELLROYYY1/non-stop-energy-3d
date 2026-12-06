import { withBase, type FlavorEmblemType } from '../../data/drinks';

interface FlavorEmblemProps {
  emblem: FlavorEmblemType;
  customLogoPath?: string;
  accentColor: string;
  secondaryColor: string;
  isActive: boolean;
}

function renderVectorEmblem(emblem: FlavorEmblemType) {
  switch (emblem) {
    case 'stalker':
      // Tactical radiation trefoil inside a notched targeting ring
      return (
        <>
          <circle cx="12" cy="12" r="9.5" stroke="currentColor" strokeWidth="1.2" strokeDasharray="3 2" opacity="0.65" />
          <path d="M12 2.5v2M12 19.5v2M2.5 12h2M19.5 12h2" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" opacity="0.8" />
          <circle cx="12" cy="12" r="1.7" fill="currentColor" />
          <path
            d="M12 9.2L9.3 4.8a6.2 6.2 0 0 1 5.4 0L12 9.2zm-2.4 4.2l-5.2.1a6.2 6.2 0 0 0 2.7 4.7l2.5-4.8zm4.8 0l2.5 4.8a6.2 6.2 0 0 0 2.7-4.7l-5.2-.1z"
            fill="currentColor"
          />
        </>
      );
    case 'original':
      // High-voltage double lightning bolt
      return (
        <>
          <path
            d="M13.5 2.5L5.5 13h5.2l-1.7 8.5 9.5-11h-5.3l.3-8z"
            fill="currentColor"
          />
          <path
            d="M17.5 4.5l-2 3M6.5 19.5l2-3"
            stroke="currentColor"
            strokeWidth="1.4"
            strokeLinecap="round"
            opacity="0.6"
          />
        </>
      );
    case 'jungle':
      // Sharp tropical leaf + claw slash
      return (
        <>
          <path
            d="M19.5 4.5C13 4.5 7 7.8 5.2 14.2c-.6 2.1-.2 4.1-.2 4.1s2.1.4 4.2-.2C15.6 16.3 19.5 11 19.5 4.5z"
            stroke="currentColor"
            strokeWidth="1.6"
            strokeLinejoin="round"
            fill="currentColor"
            fillOpacity="0.22"
          />
          <path
            d="M4.5 19.5L15 9M10.5 13.5l3.5.5M12.5 11.5l-.5-3.5"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
          />
        </>
      );
    case 'zero':
      // Faceted ice crystal with zero-sugar ring
      return (
        <>
          <polygon
            points="12,2.5 18.5,8.5 16,20.5 8,20.5 5.5,8.5"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinejoin="round"
            fill="currentColor"
            fillOpacity="0.18"
          />
          <path
            d="M12 2.5v18M5.5 8.5h13M8 20.5l4-7.5 4 7.5"
            stroke="currentColor"
            strokeWidth="1.2"
            strokeLinejoin="round"
            opacity="0.85"
          />
        </>
      );
    case 'boost':
      // Turbo tachometer arc with redline needle & flame spark
      return (
        <>
          <path
            d="M4.5 16.5a8.5 8.5 0 1 1 15 0"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
            fill="none"
          />
          <path
            d="M12 14l4.8-4.8"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
          />
          <circle cx="12" cy="14" r="1.8" fill="currentColor" />
          <path
            d="M12 18.5c1.5 0 2.5-1 2.5-2.3 0-.8-.5-1.5-1.2-2-.1.9-.6 1.3-1.3 1.3s-1.2-.4-1.3-1.3c-.7.5-1.2 1.2-1.2 2 0 1.3 1 2.3 2.5 2.3z"
            fill="currentColor"
            opacity="0.75"
          />
        </>
      );
    case 'zoom':
      // Precision optical zoom reticle with watermelon pulse core
      return (
        <>
          <path
            d="M4.5 8.5V5.5a1 1 0 0 1 1-1h3M15.5 4.5h3a1 1 0 0 1 1 1v3M19.5 15.5v3a1 1 0 0 1-1 1h-3M8.5 19.5h-3a1 1 0 0 1-1-1v-3"
            stroke="currentColor"
            strokeWidth="1.6"
            strokeLinecap="round"
          />
          <circle
            cx="12"
            cy="12"
            r="4.2"
            stroke="currentColor"
            strokeWidth="1.5"
            fill="currentColor"
            fillOpacity="0.2"
          />
          <circle cx="12" cy="12" r="1.5" fill="currentColor" />
        </>
      );
    case 'splash':
      // Dynamic citrus/fruit splash droplet with radiating burst
      return (
        <>
          <path
            d="M12 3.2C9 7.8 6.2 11 6.2 14.4a5.8 5.8 0 0 0 11.6 0C17.8 11 15 7.8 12 3.2z"
            stroke="currentColor"
            strokeWidth="1.6"
            strokeLinejoin="round"
            fill="currentColor"
            fillOpacity="0.22"
          />
          <path
            d="M10 15.2a2.4 2.4 0 0 0 3.4 1.6M4.2 8.2l1.8 1M19.8 8.2l-1.8 1"
            stroke="currentColor"
            strokeWidth="1.4"
            strokeLinecap="round"
          />
        </>
      );
    case 'spark':
      // Four-point pineapple/golden spark star with orbital ring
      return (
        <>
          <circle
            cx="12"
            cy="12"
            r="8.8"
            stroke="currentColor"
            strokeWidth="1.2"
            strokeDasharray="2.5 2.5"
            opacity="0.6"
          />
          <path
            d="M12 3.2l2.1 6.7L20.8 12l-6.7 2.1L12 20.8l-2.1-6.7L3.2 12l6.7-2.1L12 3.2z"
            fill="currentColor"
          />
        </>
      );
    case 'stalkerRed':
      // Crimson Zone anomaly emblem: bio-hazard / artifact diamond inside target ring
      return (
        <>
          <circle cx="12" cy="12" r="9.2" stroke="currentColor" strokeWidth="1.3" opacity="0.6" />
          <polygon
            points="12,4.5 18.2,12 12,19.5 5.8,12"
            stroke="currentColor"
            strokeWidth="1.6"
            strokeLinejoin="round"
            fill="currentColor"
            fillOpacity="0.24"
          />
          <circle cx="12" cy="12" r="2.2" fill="currentColor" />
        </>
      );
    case 'shotOriginal':
      // Concentrated x2 lightning capsule
      return (
        <>
          <rect
            x="7"
            y="4"
            width="10"
            height="16"
            rx="3.5"
            stroke="currentColor"
            strokeWidth="1.5"
            fill="currentColor"
            fillOpacity="0.16"
          />
          <path
            d="M13 6.5L9.2 12.2h2.8l-.8 5.3 4.2-6h-2.8l.4-5z"
            fill="currentColor"
          />
        </>
      );
    case 'shotOrange':
      // Concentrated citrus-spice shot flame
      return (
        <>
          <circle
            cx="12"
            cy="12"
            r="8.8"
            stroke="currentColor"
            strokeWidth="1.5"
            fill="currentColor"
            fillOpacity="0.14"
          />
          <path
            d="M12.6 5.2c.2 2.4-1.3 3.6-2.4 4.9-1 1.2-1.4 2.3-1.4 3.4a3.2 3.2 0 1 0 6.4 0c0-2-1.1-3.3-2-4.4-.5-.6-.6-2-.6-3.9z"
            fill="currentColor"
          />
        </>
      );
    case 'shotTropic':
      // Concentrated tropical sun + palm wave
      return (
        <>
          <circle
            cx="12"
            cy="10"
            r="4.2"
            fill="currentColor"
            fillOpacity="0.25"
            stroke="currentColor"
            strokeWidth="1.5"
          />
          <path
            d="M12 3v1.8M6.2 5.4l1.3 1.3M17.8 5.4l-1.3 1.3M4.5 15.5c2-1.8 4-1.8 6 0s4 1.8 6 0c1-.9 2-1.3 3-1.3"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
          />
        </>
      );
    case 'twentyYears':
      // Anniversary confetti crest with bold "20" badge
      return (
        <>
          <path
            d="M4.5 7l2-2M17.5 5l2 2M5 17.5l2 1.5M17 19l2-1.5"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
            opacity="0.7"
          />
          <path
            d="M5.5 9.5a2.3 2.3 0 0 1 4.5.7c0 1.7-2.2 2.9-4.5 4.8h4.7"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
            fill="none"
          />
          <rect
            x="12.5"
            y="7.8"
            width="5.2"
            height="7.4"
            rx="2.6"
            stroke="currentColor"
            strokeWidth="1.8"
            fill="currentColor"
            fillOpacity="0.18"
          />
        </>
      );
  }
}

/**
 * 32x32px neon medallion capsule rendering a flavor-specific vector emblem
 * (or customLogoPath image when provided), synchronized with Bouncing Dot landing.
 */
export function FlavorEmblem({
  emblem,
  customLogoPath,
  accentColor,
  secondaryColor,
  isActive,
}: FlavorEmblemProps) {
  return (
    <div
      className={`relative flex h-8 w-8 shrink-0 items-center justify-center rounded-[10px] border transition-all duration-300 ${
        isActive
          ? 'animate-emblem-charge'
          : 'border-white/10 bg-white/[0.03] group-hover:scale-105 group-hover:border-white/25'
      }`}
      style={
        isActive
          ? {
              borderColor: `${accentColor}88`,
              background: `radial-gradient(circle at 35% 30%, ${accentColor}30 0%, ${secondaryColor}18 65%, rgba(10, 12, 18, 0.9) 100%)`,
              boxShadow: `0 0 14px -3px ${accentColor}66, inset 0 1px 0 rgba(255,255,255,0.14)`,
            }
          : undefined
      }
    >
      {customLogoPath ? (
        <img
          src={
            customLogoPath.startsWith('http') ||
            customLogoPath.startsWith(import.meta.env.BASE_URL)
              ? customLogoPath
              : withBase(customLogoPath)
          }
          alt={emblem}
          className={`h-5 w-5 object-contain transition-all duration-300 ${
            isActive ? 'opacity-100 scale-105' : 'opacity-65 group-hover:opacity-95'
          }`}
          style={
            isActive
              ? { filter: `drop-shadow(0 0 6px ${accentColor})` }
              : undefined
          }
        />
      ) : (
        <svg
          viewBox="0 0 24 24"
          fill="none"
          aria-hidden="true"
          className={`h-5 w-5 transition-all duration-300 ${
            isActive ? 'opacity-100' : 'opacity-65 group-hover:opacity-95'
          }`}
          style={{
            color: isActive ? accentColor : accentColor,
            filter: isActive
              ? `drop-shadow(0 0 6px ${accentColor})`
              : 'none',
          }}
        >
          {renderVectorEmblem(emblem)}
        </svg>
      )}
    </div>
  );
}
