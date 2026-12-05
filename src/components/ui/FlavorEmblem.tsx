import type { FlavorEmblemType } from '../../data/drinks';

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
    case 'moonlight':
      // Crescent moon with glowing electro-artifact orb inside
      return (
        <>
          <path
            d="M15.8 18.8A7.5 7.5 0 0 1 9.5 5.2a7.5 7.5 0 1 0 9.3 12.1 7.4 7.4 0 0 1-3 1.5z"
            fill="currentColor"
          />
          <circle cx="15.5" cy="9" r="2.2" fill="currentColor" opacity="0.9" />
          <path
            d="M15.5 4.8v1.3M15.5 11.9v1.3M11.3 9h1.3M18.4 9h1.3"
            stroke="currentColor"
            strokeWidth="1.3"
            strokeLinecap="round"
            opacity="0.75"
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
    case 'evolution':
      // Cybernetic hexagon with neural core & nodes
      return (
        <>
          <polygon
            points="12,2.8 19.8,7.3 19.8,16.7 12,21.2 4.2,16.7 4.2,7.3"
            stroke="currentColor"
            strokeWidth="1.5"
            fill="currentColor"
            fillOpacity="0.14"
          />
          <circle cx="12" cy="12" r="2.3" fill="currentColor" />
          <path
            d="M12 6.5v3.2M12 14.3v3.2M7.2 9.2l2.8 1.6M14 13.2l2.8 1.6M16.8 9.2L14 10.8M10 13.2l-2.8 1.6"
            stroke="currentColor"
            strokeWidth="1.3"
            strokeLinecap="round"
          />
        </>
      );
    case 'ultra':
      // Faceted ice crystal (Zero Sugar purity)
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
    case 'day':
      // Geometric solar crown / dawn burst
      return (
        <>
          <circle cx="12" cy="12" r="4.2" fill="currentColor" />
          <path
            d="M12 2.5v3M12 18.5v3M2.5 12h3M18.5 12h3M5.3 5.3l2.1 2.1M16.6 16.6l2.1 2.1M18.7 5.3l-2.1 2.1M7.4 16.6l-2.1 2.1"
            stroke="currentColor"
            strokeWidth="1.7"
            strokeLinecap="round"
          />
        </>
      );
    case 'night':
      // Four-point midnight star with orbital ring
      return (
        <>
          <ellipse
            cx="12"
            cy="12"
            rx="9.5"
            ry="4.2"
            transform="rotate(-28 12 12)"
            stroke="currentColor"
            strokeWidth="1.2"
            fill="none"
            opacity="0.65"
          />
          <path
            d="M12 3l2.1 6.9L21 12l-6.9 2.1L12 21l-2.1-6.9L3 12l6.9-2.1L12 3z"
            fill="currentColor"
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
          src={customLogoPath}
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
