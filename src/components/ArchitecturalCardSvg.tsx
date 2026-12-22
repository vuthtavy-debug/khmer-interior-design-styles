import { useEffect, useState } from 'react';
import { ColorRulePalette, InteriorStyle } from '../types/interior';

interface ArchitecturalCardSvgProps {
  motif: InteriorStyle['svgMotif'];
  palette: ColorRulePalette;
  titleKm: string;
}

export function ArchitecturalCardSvg({
  motif,
  palette,
}: ArchitecturalCardSvgProps) {
  const c60 = palette.dominant60.hex;
  const c30 = palette.secondary30.hex;
  const c10 = palette.accent10.hex;

  return (
    <div
      className="relative w-full h-full overflow-hidden flex items-center justify-center"
      style={{ backgroundColor: c60 }}
    >
      <svg
        viewBox="0 0 400 300"
        className="w-full h-full"
        aria-hidden="true"
        preserveAspectRatio="xMidYMid slice"
      >
        <defs>
          <linearGradient id={`light-${palette.id}`} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.28" />
            <stop offset="100%" stopColor="#000000" stopOpacity="0.06" />
          </linearGradient>
        </defs>

        <rect width="400" height="300" fill={c60} />
        <rect width="400" height="300" fill={`url(#light-${palette.id})`} />
        <rect x="0" y="218" width="400" height="82" fill={c30} fillOpacity="0.18" />
        <line x1="0" y1="218" x2="400" y2="218" stroke={c30} strokeOpacity="0.35" strokeWidth="1.5" />

        {motif === 'modern-industrial' && (
          <>
            {/* Concrete ceiling & exposed black pipes */}
            <rect x="0" y="0" width="400" height="24" fill="#292524" fillOpacity="0.14" />
            <line x1="20" y1="16" x2="380" y2="16" stroke={c10} strokeWidth="3" />
            <line x1="115" y1="16" x2="115" y2="70" stroke={c10} strokeWidth="2" />
            <line x1="285" y1="16" x2="285" y2="70" stroke={c10} strokeWidth="2" />
            <circle cx="115" cy="76" r="10" fill={c10} />
            <circle cx="285" cy="76" r="10" fill={c10} />
            {/* Exposed brick wall feature */}
            <rect x="24" y="42" width="128" height="176" fill={c30} fillOpacity="0.25" stroke={c30} strokeOpacity="0.4" strokeWidth="1.5" />
            <line x1="24" y1="86" x2="152" y2="86" stroke={c30} strokeOpacity="0.35" strokeWidth="1" />
            <line x1="24" y1="130" x2="152" y2="130" stroke={c30} strokeOpacity="0.35" strokeWidth="1" />
            <line x1="24" y1="174" x2="152" y2="174" stroke={c30} strokeOpacity="0.35" strokeWidth="1" />
            {/* Steel grid window */}
            <rect x="256" y="42" width="118" height="152" fill="#FAFAF9" fillOpacity="0.7" stroke={c10} strokeWidth="3" />
            <line x1="315" y1="42" x2="315" y2="194" stroke={c10} strokeWidth="2" />
            <line x1="256" y1="118" x2="374" y2="118" stroke={c10} strokeWidth="2" />
            {/* Heavy leather/timber sofa */}
            <rect x="78" y="164" width="194" height="50" rx="8" fill={c30} />
            <rect x="88" y="144" width="174" height="26" rx="6" fill={c30} fillOpacity="0.9" />
            <rect x="104" y="152" width="28" height="22" rx="4" fill={c10} />
            <line x1="94" y1="214" x2="94" y2="232" stroke={c10} strokeWidth="4" />
            <line x1="256" y1="214" x2="256" y2="232" stroke={c10} strokeWidth="4" />
          </>
        )}

        {motif === 'modern-coastal' && (
          <>
            {/* Mediterranean arched window overlooking sea */}
            <path d="M68 190 V96 A56 56 0 0 1 180 96 V190 Z" fill="#E0F2FE" stroke={c30} strokeWidth="2.5" />
            <path d="M68 152 Q124 142 180 152 V190 H68 Z" fill={c30} fillOpacity="0.45" />
            {/* Breezy linen curtains */}
            <rect x="48" y="40" width="24" height="178" rx="3" fill="#FFFFFF" fillOpacity="0.88" />
            <rect x="176" y="40" width="24" height="178" rx="3" fill="#FFFFFF" fillOpacity="0.88" />
            {/* Light timber sofa & coastal cushions */}
            <rect x="148" y="168" width="206" height="48" rx="12" fill="#FFFFFF" stroke={c30} strokeWidth="2" />
            <rect x="162" y="146" width="178" height="28" rx="8" fill={c30} fillOpacity="0.32" />
            <rect x="174" y="152" width="32" height="26" rx="5" fill={c30} />
            <rect x="292" y="152" width="32" height="26" rx="5" fill={c10} />
            {/* Terracotta / coral ceramic vase */}
            <path d="M350 218 L355 186 L373 186 L378 218 Z" fill={c10} />
          </>
        )}

        {motif === 'japandi-zen' && (
          <>
            {/* Shoji sliding screen & wooden slats */}
            <rect x="34" y="34" width="128" height="184" fill="#FAF8F5" stroke={c30} strokeWidth="2.5" />
            <line x1="98" y1="34" x2="98" y2="218" stroke={c30} strokeWidth="2" />
            <line x1="34" y1="80" x2="162" y2="80" stroke={c30} strokeWidth="1.2" />
            <line x1="34" y1="126" x2="162" y2="126" stroke={c30} strokeWidth="1.2" />
            <line x1="34" y1="172" x2="162" y2="172" stroke={c30} strokeWidth="1.2" />
            {/* Slatted wood wall feature */}
            {[210, 224, 238, 252, 266, 280].map((x) => (
              <line key={x} x1={x} y1="34" x2={x} y2="218" stroke={c30} strokeWidth="4" strokeOpacity="0.55" />
            ))}
            {/* Low zen platform & tea table */}
            <rect x="188" y="182" width="166" height="26" rx="4" fill={c30} />
            <rect x="228" y="160" width="84" height="22" rx="3" fill={c60} stroke={c30} strokeWidth="1.5" />
            <circle cx="270" cy="152" r="10" fill={c10} />
            <rect x="316" y="148" width="26" height="34" rx="13" fill={c10} fillOpacity="0.8" />
          </>
        )}

        {motif === 'futuristic-minimal' && (
          <>
            {/* Recessed LED architectural ceiling & wall strips */}
            <rect x="28" y="28" width="344" height="190" rx="22" fill={c60} stroke={c30} strokeOpacity="0.35" strokeWidth="1.5" />
            <path d="M56 54 H344" stroke={c10} strokeWidth="3.5" strokeLinecap="round" />
            <path d="M56 54 H344" stroke={c10} strokeOpacity="0.28" strokeWidth="10" strokeLinecap="round" />
            {/* Sleek smoked glass & monolithic island */}
            <rect x="64" y="88" width="110" height="130" rx="14" fill={c30} fillOpacity="0.25" stroke={c30} strokeWidth="1.5" />
            <rect x="148" y="166" width="200" height="44" rx="22" fill={c30} />
            <rect x="174" y="152" width="148" height="16" rx="8" fill="#FFFFFF" fillOpacity="0.7" />
            {/* Floating LED plinth */}
            <line x1="158" y1="214" x2="338" y2="214" stroke={c10} strokeWidth="3" />
          </>
        )}

        {motif === 'cottagecore' && (
          <>
            {/* Cottage arched window with warm country panes */}
            <rect x="50" y="42" width="110" height="136" rx="55" fill="#FFFBEB" stroke={c30} strokeWidth="3" />
            <line x1="105" y1="42" x2="105" y2="178" stroke={c30} strokeWidth="1.5" />
            <line x1="50" y1="112" x2="160" y2="112" stroke={c30} strokeWidth="1.5" />
            {/* Vintage floral frame & fresh vase */}
            <rect x="218" y="54" width="76" height="94" rx="8" fill="#FFFFFF" stroke={c30} strokeWidth="2.5" />
            <circle cx="256" cy="96" r="18" fill={c10} fillOpacity="0.75" />
            <circle cx="244" cy="110" r="10" fill={c30} />
            {/* Cozy armchair & wooden side table */}
            <rect x="148" y="164" width="164" height="52" rx="16" fill={c30} />
            <rect x="172" y="150" width="38" height="28" rx="8" fill={c10} />
            <rect x="254" y="150" width="38" height="28" rx="8" fill="#FFFFFF" fillOpacity="0.85" />
            <rect x="326" y="176" width="46" height="42" rx="4" fill={c30} fillOpacity="0.8" />
            <circle cx="349" cy="162" r="12" fill={c10} />
          </>
        )}

        {motif === 'eco-luxury' && (
          <>
            {/* Reclaimed bamboo/timber screen & solar skylight */}
            <polygon points="90,0 240,0 205,40 125,40" fill="#FEFCE8" fillOpacity="0.85" />
            {[42, 60, 78, 96].map((x) => (
              <rect key={x} x={x} y="36" width="8" height="182" rx="4" fill={c30} fillOpacity="0.7" />
            ))}
            {/* Stone console & living forest greenery */}
            <rect x="136" y="164" width="184" height="50" rx="10" fill={c30} />
            <rect x="150" y="148" width="156" height="20" rx="6" fill="#FFFFFF" fillOpacity="0.75" />
            <circle cx="338" cy="128" r="30" fill={c10} fillOpacity="0.85" />
            <circle cx="356" cy="148" r="22" fill={c10} />
            <rect x="334" y="170" width="24" height="48" rx="4" fill={c30} />
          </>
        )}

        {(motif === 'scandinavian' || motif === 'mid-century' || motif === 'default') && (
          <>
            <rect x="28" y="34" width="102" height="148" rx="4" fill="#FFFFFF" fillOpacity="0.82" stroke={c30} strokeWidth="2" />
            <rect x="150" y="168" width="186" height="44" rx="10" fill={c30} />
            <rect x="174" y="154" width="26" height="22" rx="4" fill={c10} />
          </>
        )}
      </svg>
    </div>
  );
}

interface ResilientStyleImageProps {
  imageUrl?: string;
  motif: InteriorStyle['svgMotif'];
  palette: ColorRulePalette;
  alt: string;
  className?: string;
}

export function ResilientStyleImage({
  imageUrl,
  motif,
  palette,
  alt,
  className = '',
}: ResilientStyleImageProps) {
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    setFailed(false);
  }, [imageUrl]);

  if (!imageUrl || failed) {
    return (
      <div className={`w-full h-full ${className}`}>
        <ArchitecturalCardSvg motif={motif} palette={palette} titleKm={alt} />
      </div>
    );
  }

  return (
    <img
      src={imageUrl}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className={`w-full h-full object-cover object-center ${className}`}
    />
  );
}
