import { KeyboardEvent } from 'react';
import { ColorRulePalette } from '../types/interior';

interface LivingRoom603010PreviewProps {
  palette: ColorRulePalette;
  activeLayer?: '60' | '30' | '10' | null;
  onSelectLayer?: (layer: '60' | '30' | '10') => void;
}

export function LivingRoom603010Preview({
  palette,
  activeLayer,
  onSelectLayer,
}: LivingRoom603010PreviewProps) {
  const c60 = palette.dominant60.hex;
  const c30 = palette.secondary30.hex;
  const c10 = palette.accent10.hex;

  const lineInk = '#2B2623';

  const handleLayerKeyDown = (
    e: KeyboardEvent<SVGGElement>,
    layer: '60' | '30' | '10'
  ) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      onSelectLayer?.(layer);
    }
  };

  return (
    <div className="relative w-full overflow-hidden rounded-2xl border border-stone-200 bg-white">
      <svg
        viewBox="0 0 800 500"
        className="w-full h-auto block select-none"
        role="img"
        aria-label="រូបភាពស្ថាបត្យកម្មបន្ទប់គំរូក្បួនពណ៌ ៦០-៣០-១០"
      >
        <defs>
          {/* Soft Daylight Window Gradient */}
          <linearGradient id="arch-window-sky" x1="0" y1="0" x2="0.8" y2="1">
            <stop offset="0%" stopColor="#F5FAFC" />
            <stop offset="60%" stopColor="#E4EFF5" />
            <stop offset="100%" stopColor="#D7E6EE" />
          </linearGradient>

          {/* Natural Sunlight Wash Across Floor & Bed */}
          <linearGradient id="arch-sunbeam" x1="0" y1="0.2" x2="1" y2="0.8">
            <stop offset="0%" stopColor="#FFFDF7" stopOpacity="0.34" />
            <stop offset="60%" stopColor="#FFFDF7" stopOpacity="0.1" />
            <stop offset="100%" stopColor="#FFFDF7" stopOpacity="0" />
          </linearGradient>

          {/* Subtle Warm Sconce Glow */}
          <radialGradient id="arch-sconce-glow" cx="0.5" cy="0.5" r="0.5">
            <stop offset="0%" stopColor="#FDE68A" stopOpacity="0.45" />
            <stop offset="100%" stopColor="#FDE68A" stopOpacity="0" />
          </radialGradient>
        </defs>

        {/* ============================================================
            60% DOMINANT: Walls, Ceiling, Architectural Molding,
            Built-in Floor-to-Ceiling Cabinets, Hardwood Floor & Base Rug
           ============================================================ */}
        <g
          role="button"
          tabIndex={0}
          aria-label="ស្រទាប់ ៦០% ពណ៌គោល៖ ជញ្ជាំង ទូធំ និងកម្រាល"
          onClick={() => onSelectLayer?.('60')}
          onKeyDown={(e) => handleLayerKeyDown(e, '60')}
          className="cursor-pointer transition-opacity duration-200 focus:outline-none"
          opacity={activeLayer && activeLayer !== '60' ? 0.62 : 1}
        >
          {/* Back Wall */}
          <rect x="120" y="54" width="560" height="276" fill={c60} />

          {/* Ceiling Plane */}
          <polygon points="0,0 800,0 680,54 120,54" fill={c60} />
          <polygon
            points="0,0 800,0 680,54 120,54"
            fill="#FFFFFF"
            fillOpacity="0.28"
          />

          {/* Left Perspective Wall */}
          <polygon points="0,0 120,54 120,330 0,415" fill={c60} />
          <polygon
            points="0,0 120,54 120,330 0,415"
            fill="#000000"
            fillOpacity="0.04"
          />

          {/* Right Perspective Wall */}
          <polygon points="800,0 680,54 680,330 800,415" fill={c60} />
          <polygon
            points="800,0 680,54 680,330 800,415"
            fill="#000000"
            fillOpacity="0.06"
          />

          {/* Recessed Ceiling Cove & Molding Linework */}
          <polygon
            points="44,18 756,18 680,54 120,54"
            fill="none"
            stroke={lineInk}
            strokeOpacity="0.22"
            strokeWidth="1.2"
          />
          <rect
            x="120"
            y="54"
            width="560"
            height="10"
            fill="#000000"
            fillOpacity="0.05"
            stroke={lineInk}
            strokeOpacity="0.32"
            strokeWidth="1.2"
          />

          {/* Architectural Wall Paneling Behind Bed (Wainscoting & Frames) */}
          <rect
            x="156"
            y="84"
            width="342"
            height="170"
            fill="none"
            stroke={lineInk}
            strokeOpacity="0.22"
            strokeWidth="1.3"
          />
          <rect
            x="166"
            y="94"
            width="322"
            height="150"
            fill="none"
            stroke={lineInk}
            strokeOpacity="0.14"
            strokeWidth="1"
          />

          {/* Perspective Corner & Baseboard Lines */}
          <line
            x1="0"
            y1="0"
            x2="120"
            y2="54"
            stroke={lineInk}
            strokeOpacity="0.35"
            strokeWidth="1.4"
          />
          <line
            x1="800"
            y1="0"
            x2="680"
            y2="54"
            stroke={lineInk}
            strokeOpacity="0.35"
            strokeWidth="1.4"
          />
          <line
            x1="120"
            y1="54"
            x2="120"
            y2="330"
            stroke={lineInk}
            strokeOpacity="0.35"
            strokeWidth="1.4"
          />
          <line
            x1="680"
            y1="54"
            x2="680"
            y2="330"
            stroke={lineInk}
            strokeOpacity="0.35"
            strokeWidth="1.4"
          />

          {/* Baseboard Trim */}
          <rect
            x="120"
            y="318"
            width="560"
            height="12"
            fill="#000000"
            fillOpacity="0.06"
            stroke={lineInk}
            strokeOpacity="0.3"
            strokeWidth="1.2"
          />
          <polygon
            points="0,400 120,318 120,330 0,415"
            fill="#000000"
            fillOpacity="0.07"
            stroke={lineInk}
            strokeOpacity="0.28"
            strokeWidth="1.2"
          />
          <polygon
            points="800,400 680,318 680,330 800,415"
            fill="#000000"
            fillOpacity="0.08"
            stroke={lineInk}
            strokeOpacity="0.28"
            strokeWidth="1.2"
          />

          {/* Built-in Floor-to-Ceiling Cabinets on Right (60%) */}
          <g>
            {/* Outer Built-in Carcass */}
            <rect
              x="524"
              y="64"
              width="152"
              height="266"
              fill={c60}
              stroke={lineInk}
              strokeOpacity="0.65"
              strokeWidth="1.6"
            />
            <rect
              x="524"
              y="64"
              width="152"
              height="266"
              fill="#000000"
              fillOpacity="0.03"
            />
            {/* Upper Overhead Cabinet Doors */}
            <rect
              x="530"
              y="70"
              width="68"
              height="52"
              fill={c60}
              stroke={lineInk}
              strokeOpacity="0.45"
              strokeWidth="1.2"
            />
            <rect
              x="602"
              y="70"
              width="68"
              height="52"
              fill={c60}
              stroke={lineInk}
              strokeOpacity="0.45"
              strokeWidth="1.2"
            />
            {/* Open Recessed Display Niche (Left half of built-in) */}
            <rect
              x="530"
              y="128"
              width="68"
              height="108"
              fill="#000000"
              fillOpacity="0.08"
              stroke={lineInk}
              strokeOpacity="0.45"
              strokeWidth="1.2"
            />
            {/* Shelf inside niche */}
            <line
              x1="530"
              y1="184"
              x2="598"
              y2="184"
              stroke={lineInk}
              strokeOpacity="0.5"
              strokeWidth="1.5"
            />
            {/* Lower Cabinet Doors below Niche */}
            <rect
              x="530"
              y="242"
              width="68"
              height="78"
              fill={c60}
              stroke={lineInk}
              strokeOpacity="0.45"
              strokeWidth="1.2"
            />
            {/* Full-Height Wardrobe Door (Right half) */}
            <rect
              x="602"
              y="128"
              width="68"
              height="192"
              fill={c60}
              stroke={lineInk}
              strokeOpacity="0.45"
              strokeWidth="1.2"
            />
            {/* Inner Shaker Panel Details */}
            <rect
              x="610"
              y="138"
              width="52"
              height="172"
              fill="none"
              stroke={lineInk}
              strokeOpacity="0.2"
              strokeWidth="1"
            />
            {/* Minimal Architectural Door Pulls */}
            <line
              x1="592"
              y1="104"
              x2="592"
              y2="114"
              stroke={lineInk}
              strokeOpacity="0.6"
              strokeWidth="2"
              strokeLinecap="round"
            />
            <line
              x1="608"
              y1="104"
              x2="608"
              y2="114"
              stroke={lineInk}
              strokeOpacity="0.6"
              strokeWidth="2"
              strokeLinecap="round"
            />
            <line
              x1="592"
              y1="252"
              x2="592"
              y2="274"
              stroke={lineInk}
              strokeOpacity="0.6"
              strokeWidth="2"
              strokeLinecap="round"
            />
            <line
              x1="608"
              y1="196"
              x2="608"
              y2="232"
              stroke={lineInk}
              strokeOpacity="0.6"
              strokeWidth="2"
              strokeLinecap="round"
            />
            {/* Toe-kick shadow base */}
            <rect
              x="524"
              y="322"
              width="152"
              height="8"
              fill="#000000"
              fillOpacity="0.16"
            />
          </g>

          {/* Architectural Floor Surface */}
          <polygon
            points="0,415 120,330 680,330 800,415 800,500 0,500"
            fill={c60}
          />
          <polygon
            points="0,415 120,330 680,330 800,415 800,500 0,500"
            fill="#2B2623"
            fillOpacity="0.09"
          />
          {/* Perspective Wood Plank Lines */}
          {[
            [180, 330, 88, 500],
            [270, 330, 215, 500],
            [360, 330, 345, 500],
            [450, 330, 475, 500],
            [540, 330, 605, 500],
            [620, 330, 725, 500],
          ].map(([x1, y1, x2, y2], idx) => (
            <line
              key={idx}
              x1={x1}
              y1={y1}
              x2={x2}
              y2={y2}
              stroke={lineInk}
              strokeOpacity="0.12"
              strokeWidth="1"
            />
          ))}
          <line
            x1="120"
            y1="330"
            x2="0"
            y2="415"
            stroke={lineInk}
            strokeOpacity="0.35"
            strokeWidth="1.4"
          />
          <line
            x1="680"
            y1="330"
            x2="800"
            y2="415"
            stroke={lineInk}
            strokeOpacity="0.35"
            strokeWidth="1.4"
          />
          <line
            x1="120"
            y1="330"
            x2="680"
            y2="330"
            stroke={lineInk}
            strokeOpacity="0.35"
            strokeWidth="1.4"
          />
        </g>

        {/* ============================================================
            DAYLIGHT WINDOW ON LEFT WALL (Neutral Architectural Glass)
           ============================================================ */}
        <g pointerEvents="none">
          {/* Outer Window Frame */}
          <polygon
            points="22,42 104,74 104,312 22,358"
            fill="url(#arch-window-sky)"
            stroke={lineInk}
            strokeOpacity="0.7"
            strokeWidth="1.8"
            strokeLinejoin="round"
          />
          {/* Subtle Foliage Silhouette Outside Window */}
          <path
            d="M28,280 Q44,240 62,256 Q78,225 98,246 L98,310 L28,350 Z"
            fill="#6E8971"
            fillOpacity="0.22"
          />
          {/* Window Mullions */}
          <line
            x1="63"
            y1="58"
            x2="63"
            y2="335"
            stroke={lineInk}
            strokeOpacity="0.45"
            strokeWidth="1.4"
          />
          <line
            x1="22"
            y1="196"
            x2="104"
            y2="192"
            stroke={lineInk}
            strokeOpacity="0.45"
            strokeWidth="1.4"
          />
          {/* Window Sill */}
          <polygon
            points="18,358 106,312 110,318 18,366"
            fill="#F5F3EE"
            stroke={lineInk}
            strokeOpacity="0.55"
            strokeWidth="1.2"
          />
          {/* Natural Sunlight Wash */}
          <polygon
            points="104,74 490,260 550,490 22,358"
            fill="url(#arch-sunbeam)"
          />
        </g>

        {/* ============================================================
            30% SECONDARY: Curtains, Woven Area Rug, Bed Frame & Duvet,
            Nightstands & Lounge Chair
           ============================================================ */}
        <g
          role="button"
          tabIndex={0}
          aria-label="ស្រទាប់ ៣០% ពណ៌បន្ទាប់បន្សំ៖ គ្រែ វាំងនន ទូក្បាលគ្រែ និងកម្រាលព្រំ"
          onClick={() => onSelectLayer?.('30')}
          onKeyDown={(e) => handleLayerKeyDown(e, '30')}
          className="cursor-pointer transition-opacity duration-200 focus:outline-none"
          opacity={activeLayer && activeLayer !== '30' ? 0.55 : 1}
        >
          {/* Large Woven Area Rug (30% Secondary Base + Border) */}
          <polygon
            points="110,342 542,342 630,478 46,478"
            fill={c30}
            fillOpacity="0.32"
            stroke={lineInk}
            strokeOpacity="0.55"
            strokeWidth="1.5"
            strokeLinejoin="round"
          />
          {/* Rug Woven Inner Border */}
          <polygon
            points="126,352 526,352 604,466 68,466"
            fill="none"
            stroke={c30}
            strokeOpacity="0.85"
            strokeWidth="3.5"
          />
          <polygon
            points="126,352 526,352 604,466 68,466"
            fill="none"
            stroke={lineInk}
            strokeOpacity="0.3"
            strokeWidth="1"
          />

          {/* Sheer Inner Curtain Panel (Soft Daylight Filter) */}
          <polygon
            points="38,44 96,67 96,320 38,358"
            fill="#FFFFFF"
            fillOpacity="0.48"
            stroke={lineInk}
            strokeOpacity="0.22"
            strokeWidth="1"
          />

          {/* Pleated Side Curtains Flanking Window (30%) */}
          <line
            x1="10"
            y1="28"
            x2="116"
            y2="64"
            stroke={lineInk}
            strokeOpacity="0.8"
            strokeWidth="2.4"
            strokeLinecap="round"
          />
          {/* Front Left Curtain Panel */}
          <polygon
            points="10,30 40,42 40,368 10,394"
            fill={c30}
            stroke={lineInk}
            strokeOpacity="0.7"
            strokeWidth="1.4"
            strokeLinejoin="round"
          />
          <line
            x1="20"
            y1="34"
            x2="20"
            y2="385"
            stroke={lineInk}
            strokeOpacity="0.32"
            strokeWidth="1.1"
          />
          <line
            x1="30"
            y1="38"
            x2="30"
            y2="376"
            stroke={lineInk}
            strokeOpacity="0.32"
            strokeWidth="1.1"
          />

          {/* Inner Right Curtain Panel */}
          <polygon
            points="92,62 115,70 115,326 92,338"
            fill={c30}
            stroke={lineInk}
            strokeOpacity="0.7"
            strokeWidth="1.4"
            strokeLinejoin="round"
          />
          <line
            x1="100"
            y1="65"
            x2="100"
            y2="334"
            stroke={lineInk}
            strokeOpacity="0.32"
            strokeWidth="1.1"
          />
          <line
            x1="108"
            y1="68"
            x2="108"
            y2="330"
            stroke={lineInk}
            strokeOpacity="0.32"
            strokeWidth="1.1"
          />

          {/* Left Nightstand (30%) */}
          <g>
            <rect
              x="146"
              y="264"
              width="52"
              height="44"
              rx="2"
              fill={c30}
              stroke={lineInk}
              strokeOpacity="0.75"
              strokeWidth="1.4"
            />
            <line
              x1="146"
              y1="286"
              x2="198"
              y2="286"
              stroke={lineInk}
              strokeOpacity="0.45"
              strokeWidth="1.2"
            />
            {/* Minimal Drawer Knobs */}
            <circle cx="172" cy="275" r="2" fill={lineInk} fillOpacity="0.65" />
            <circle cx="172" cy="297" r="2" fill={lineInk} fillOpacity="0.65" />
            {/* Tapered Legs */}
            <line
              x1="154"
              y1="308"
              x2="151"
              y2="334"
              stroke={lineInk}
              strokeOpacity="0.8"
              strokeWidth="2.4"
              strokeLinecap="round"
            />
            <line
              x1="190"
              y1="308"
              x2="193"
              y2="334"
              stroke={lineInk}
              strokeOpacity="0.8"
              strokeWidth="2.4"
              strokeLinecap="round"
            />
          </g>

          {/* Right Nightstand (30%) */}
          <g>
            <rect
              x="452"
              y="264"
              width="52"
              height="44"
              rx="2"
              fill={c30}
              stroke={lineInk}
              strokeOpacity="0.75"
              strokeWidth="1.4"
            />
            <line
              x1="452"
              y1="286"
              x2="504"
              y2="286"
              stroke={lineInk}
              strokeOpacity="0.45"
              strokeWidth="1.2"
            />
            <circle cx="478" cy="275" r="2" fill={lineInk} fillOpacity="0.65" />
            <circle cx="478" cy="297" r="2" fill={lineInk} fillOpacity="0.65" />
            <line
              x1="460"
              y1="308"
              x2="457"
              y2="334"
              stroke={lineInk}
              strokeOpacity="0.8"
              strokeWidth="2.4"
              strokeLinecap="round"
            />
            <line
              x1="496"
              y1="308"
              x2="499"
              y2="334"
              stroke={lineInk}
              strokeOpacity="0.8"
              strokeWidth="2.4"
              strokeLinecap="round"
            />
          </g>

          {/* Centerpiece Upholstered Bed Frame & Tailored Duvet (30%) */}
          <g>
            {/* Bed Platform Legs */}
            <line
              x1="196"
              y1="406"
              x2="196"
              y2="424"
              stroke={lineInk}
              strokeOpacity="0.85"
              strokeWidth="4"
              strokeLinecap="round"
            />
            <line
              x1="454"
              y1="406"
              x2="454"
              y2="424"
              stroke={lineInk}
              strokeOpacity="0.85"
              strokeWidth="4"
              strokeLinecap="round"
            />

            {/* Bed Side & Front Upholstered Platform Base */}
            <rect
              x="184"
              y="374"
              width="282"
              height="34"
              rx="4"
              fill={c30}
              stroke={lineInk}
              strokeOpacity="0.75"
              strokeWidth="1.5"
            />
            <rect
              x="184"
              y="374"
              width="282"
              height="34"
              rx="4"
              fill="#000000"
              fillOpacity="0.14"
            />

            {/* Crisp White Fitted Sheet / Top Mattress Plane */}
            <polygon
              points="218,248 432,248 462,374 188,374"
              fill="#FAF8F4"
              stroke={lineInk}
              strokeOpacity="0.7"
              strokeWidth="1.5"
              strokeLinejoin="round"
            />

            {/* Main Duvet / Comforter Cover (30%) */}
            <polygon
              points="204,294 446,294 468,382 182,382"
              fill={c30}
              stroke={lineInk}
              strokeOpacity="0.75"
              strokeWidth="1.5"
              strokeLinejoin="round"
            />
            {/* Top Folded Duvet Cuff */}
            <polygon
              points="204,294 446,294 450,310 200,310"
              fill="#FAF8F4"
              stroke={lineInk}
              strokeOpacity="0.55"
              strokeWidth="1.2"
              strokeLinejoin="round"
            />
            {/* Subtle Architectural Quilt Seam Lines */}
            <line
              x1="276"
              y1="312"
              x2="268"
              y2="380"
              stroke={lineInk}
              strokeOpacity="0.2"
              strokeWidth="1.1"
            />
            <line
              x1="374"
              y1="312"
              x2="382"
              y2="380"
              stroke={lineInk}
              strokeOpacity="0.2"
              strokeWidth="1.1"
            />
          </g>

          {/* Sculptural Accent Armchair on Right Foreground (30%) */}
          <g>
            {/* Chair Legs */}
            <line
              x1="600"
              y1="398"
              x2="594"
              y2="430"
              stroke={lineInk}
              strokeOpacity="0.85"
              strokeWidth="2.8"
              strokeLinecap="round"
            />
            <line
              x1="678"
              y1="398"
              x2="684"
              y2="430"
              stroke={lineInk}
              strokeOpacity="0.85"
              strokeWidth="2.8"
              strokeLinecap="round"
            />
            {/* Chair Curved Backrest */}
            <path
              d="M594,364 C594,322 686,322 686,364 L686,398 L594,398 Z"
              fill={c30}
              stroke={lineInk}
              strokeOpacity="0.75"
              strokeWidth="1.5"
            />
            {/* Chair Seat Cushion */}
            <rect
              x="588"
              y="374"
              width="102"
              height="26"
              rx="10"
              fill={c30}
              stroke={lineInk}
              strokeOpacity="0.75"
              strokeWidth="1.5"
            />
            <rect
              x="588"
              y="374"
              width="102"
              height="26"
              rx="10"
              fill="#FFFFFF"
              fillOpacity="0.1"
            />
          </g>
        </g>

        {/* ============================================================
            10% ACCENT: Statement Headboard, Accent Pillows, Bed Runner,
            Framed Wall Art, Bedside Sconces, Vase & Decor
           ============================================================ */}
        <g
          role="button"
          tabIndex={0}
          aria-label="ស្រទាប់ ១០% ពណ៌លេចធ្លោ៖ ក្បាលគ្រែ ខ្នើយ អំពូល និងគ្រឿងតុបតែង"
          onClick={() => onSelectLayer?.('10')}
          onKeyDown={(e) => handleLayerKeyDown(e, '10')}
          className="cursor-pointer transition-opacity duration-200 focus:outline-none"
          opacity={activeLayer && activeLayer !== '10' ? 0.48 : 1}
        >
          {/* Statement Upholstered Headboard (10% Accent) */}
          <g>
            <path
              d="M210,250 L210,186 Q210,172 224,172 L426,172 Q440,172 440,186 L440,250 Z"
              fill={c10}
              stroke={lineInk}
              strokeOpacity="0.8"
              strokeWidth="1.6"
            />
            {/* Vertical Fluted Channel Linework */}
            {[242, 274, 306, 344, 376, 408].map((x) => (
              <line
                key={x}
                x1={x}
                y1="173"
                x2={x}
                y2="248"
                stroke={lineInk}
                strokeOpacity="0.28"
                strokeWidth="1.1"
              />
            ))}
          </g>

          {/* Back Crisp White Sleeping Pillows (Neutral Contrast) */}
          <rect
            x="230"
            y="214"
            width="88"
            height="42"
            rx="8"
            fill="#FFFFFF"
            stroke={lineInk}
            strokeOpacity="0.6"
            strokeWidth="1.3"
          />
          <rect
            x="332"
            y="214"
            width="88"
            height="42"
            rx="8"
            fill="#FFFFFF"
            stroke={lineInk}
            strokeOpacity="0.6"
            strokeWidth="1.3"
          />

          {/* Front Accent Cushions (10%) */}
          <rect
            x="248"
            y="230"
            width="62"
            height="36"
            rx="7"
            fill={c10}
            stroke={lineInk}
            strokeOpacity="0.7"
            strokeWidth="1.4"
          />
          <rect
            x="340"
            y="230"
            width="62"
            height="36"
            rx="7"
            fill={c10}
            stroke={lineInk}
            strokeOpacity="0.7"
            strokeWidth="1.4"
          />
          {/* Center Lumbar Cushion */}
          <rect
            x="294"
            y="242"
            width="62"
            height="28"
            rx="6"
            fill={c10}
            stroke={lineInk}
            strokeOpacity="0.75"
            strokeWidth="1.4"
          />
          <rect
            x="294"
            y="242"
            width="62"
            height="28"
            rx="6"
            fill="#FFFFFF"
            fillOpacity="0.14"
          />

          {/* Folded Bed Runner / Throw Blanket at Foot of Bed (10%) */}
          <polygon
            points="190,342 460,342 466,372 184,372"
            fill={c10}
            stroke={lineInk}
            strokeOpacity="0.75"
            strokeWidth="1.4"
            strokeLinejoin="round"
          />
          <line
            x1="194"
            y1="357"
            x2="456"
            y2="357"
            stroke="#FFFFFF"
            strokeOpacity="0.22"
            strokeWidth="1.1"
          />

          {/* Framed Architectural Artwork Above Headboard (10% Accent) */}
          <g>
            <rect
              x="278"
              y="98"
              width="94"
              height="62"
              rx="2"
              fill="#FFFFFF"
              stroke={lineInk}
              strokeOpacity="0.75"
              strokeWidth="1.5"
            />
            <rect
              x="286"
              y="106"
              width="78"
              height="46"
              fill={c60}
              stroke={lineInk}
              strokeOpacity="0.25"
              strokeWidth="1"
            />
            <circle cx="314" cy="129" r="15" fill={c10} />
            <path
              d="M326,148 Q340,120 356,148 Z"
              fill={c30}
              fillOpacity="0.85"
            />
          </g>

          {/* Left & Right Architectural Wall Sconces (10%) */}
          {[226, 424].map((cx) => (
            <g key={cx}>
              <circle cx={cx} cy="154" r="24" fill="url(#arch-sconce-glow)" />
              <line
                x1={cx}
                y1="142"
                x2={cx}
                y2="162"
                stroke={lineInk}
                strokeOpacity="0.75"
                strokeWidth="1.6"
              />
              <path
                d={`M${cx - 12},144 L${cx + 12},144 L${cx + 8},128 L${cx - 8},128 Z`}
                fill={c10}
                stroke={lineInk}
                strokeOpacity="0.75"
                strokeWidth="1.3"
                strokeLinejoin="round"
              />
              <circle
                cx={cx}
                cy="163"
                r="3.5"
                fill={c10}
                stroke={lineInk}
                strokeOpacity="0.7"
                strokeWidth="1"
              />
            </g>
          ))}

          {/* Left Nightstand Table Lamp & Books (10%) */}
          <g>
            <rect
              x="156"
              y="258"
              width="24"
              height="6"
              rx="1"
              fill={c10}
              stroke={lineInk}
              strokeOpacity="0.7"
              strokeWidth="1.1"
            />
            <line
              x1="176"
              y1="246"
              x2="176"
              y2="264"
              stroke={lineInk}
              strokeOpacity="0.75"
              strokeWidth="1.8"
            />
            <path
              d="M164,246 L188,246 L184,228 L168,228 Z"
              fill={c10}
              stroke={lineInk}
              strokeOpacity="0.75"
              strokeWidth="1.3"
              strokeLinejoin="round"
            />
          </g>

          {/* Right Nightstand Ceramic Vase & Botanical Stem (10%) */}
          <g>
            <path
              d="M470,264 L473,242 L485,242 L488,264 Z"
              fill={c10}
              stroke={lineInk}
              strokeOpacity="0.75"
              strokeWidth="1.3"
              strokeLinejoin="round"
            />
            <path
              d="M479,242 C474,226 468,218 464,212"
              fill="none"
              stroke="#4B664E"
              strokeWidth="1.4"
              strokeLinecap="round"
            />
            <path
              d="M479,242 C484,224 490,218 494,210"
              fill="none"
              stroke="#4B664E"
              strokeWidth="1.4"
              strokeLinecap="round"
            />
            <ellipse
              cx="464"
              cy="212"
              rx="4.5"
              ry="2.5"
              transform="rotate(-30 464 212)"
              fill="#5D7E60"
            />
            <ellipse
              cx="494"
              cy="210"
              rx="4.5"
              ry="2.5"
              transform="rotate(30 494 210)"
              fill="#5D7E60"
            />
          </g>

          {/* Built-in Niche Decorative Vessel & Books (10%) */}
          <g>
            <rect
              x="540"
              y="158"
              width="7"
              height="26"
              fill={c10}
              stroke={lineInk}
              strokeOpacity="0.65"
              strokeWidth="1"
            />
            <rect
              x="548"
              y="162"
              width="7"
              height="22"
              fill={c30}
              stroke={lineInk}
              strokeOpacity="0.65"
              strokeWidth="1"
            />
            <path
              d="M568,184 Q564,162 576,162 Q588,162 584,184 Z"
              fill={c10}
              stroke={lineInk}
              strokeOpacity="0.7"
              strokeWidth="1.2"
            />
            <rect
              x="544"
              y="222"
              width="34"
              height="7"
              rx="1"
              fill={c10}
              stroke={lineInk}
              strokeOpacity="0.65"
              strokeWidth="1"
            />
            <rect
              x="548"
              y="216"
              width="26"
              height="6"
              rx="1"
              fill="#FFFFFF"
              stroke={lineInk}
              strokeOpacity="0.55"
              strokeWidth="1"
            />
          </g>

          {/* Chair Accent Cushion & Planter (10%) */}
          <rect
            x="618"
            y="352"
            width="42"
            height="24"
            rx="6"
            fill={c10}
            stroke={lineInk}
            strokeOpacity="0.75"
            strokeWidth="1.3"
          />
          <g>
            {/* Floor Planter Pot beside Wardrobe */}
            <path
              d="M684,364 L690,326 L722,326 L728,364 Z"
              fill={c10}
              stroke={lineInk}
              strokeOpacity="0.75"
              strokeWidth="1.4"
              strokeLinejoin="round"
            />
            {/* Architectural Indoor Plant Leaves */}
            <path
              d="M706,326 C694,296 680,282 672,268 C688,274 700,292 706,326 Z"
              fill="#4E6F52"
              stroke={lineInk}
              strokeOpacity="0.45"
              strokeWidth="1"
            />
            <path
              d="M706,326 C704,290 704,268 708,250 C714,270 714,294 706,326 Z"
              fill="#5D8462"
              stroke={lineInk}
              strokeOpacity="0.45"
              strokeWidth="1"
            />
            <path
              d="M706,326 C720,296 734,284 742,272 C730,290 718,304 706,326 Z"
              fill="#46654A"
              stroke={lineInk}
              strokeOpacity="0.45"
              strokeWidth="1"
            />
          </g>
        </g>
      </svg>

      {/* Interactive Layer Legend Strip */}
      <div className="grid grid-cols-3 border-t border-stone-200 divide-x divide-stone-200 bg-stone-50/90">
        {[
          {
            key: '60' as const,
            pct: '60%',
            label: palette.dominant60.nameKm,
            hex: c60,
          },
          {
            key: '30' as const,
            pct: '30%',
            label: palette.secondary30.nameKm,
            hex: c30,
          },
          {
            key: '10' as const,
            pct: '10%',
            label: palette.accent10.nameKm,
            hex: c10,
          },
        ].map((item) => {
          const isSelected = activeLayer === item.key;
          return (
            <button
              key={item.key}
              type="button"
              onClick={() => onSelectLayer?.(item.key)}
              className={`min-h-[50px] px-2 @sm:px-3 py-2 flex items-center gap-2 text-left transition-colors ${
                isSelected ? 'bg-amber-50' : 'hover:bg-stone-100'
              }`}
            >
              <span
                className="w-5 h-5 rounded-md border border-stone-300 shrink-0"
                style={{ backgroundColor: item.hex }}
              />
              <span className="min-w-0 flex-1">
                <span className="block text-[11px] font-bold text-stone-900 tabular-nums leading-[1.4]">
                  {item.pct}
                </span>
                <span className="block text-[11px] text-stone-600 leading-[1.55] break-words">
                  {item.label}
                </span>
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
