import React, { useId } from "react";

interface IconProps {
  className?: string;
}

/**
 * Shared realistic metallic-gold & obsidian-glass SVG material definitions,
 * matched directly to the Strong 8K logo (strong-8k.PNG):
 * #FFDD88 -> #F2BF5F -> #E6AE4C -> #D08E2C -> #AF6819
 */
function RealisticDefs({ id }: { id: string }) {
  return (
    <defs>
      {/* Brushed Liquid Gold (Logo Primary Ramp) */}
      <linearGradient id={`${id}-gold`} x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stopColor="#FFE6A3" />
        <stop offset="28%" stopColor="#F5C76B" />
        <stop offset="58%" stopColor="#E6AE4C" />
        <stop offset="85%" stopColor="#C98524" />
        <stop offset="100%" stopColor="#9E5B12" />
      </linearGradient>

      {/* Specular Champagne Bevel */}
      <linearGradient id={`${id}-rim`} x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stopColor="#FFF6DA" />
        <stop offset="45%" stopColor="#F2BF5F" />
        <stop offset="100%" stopColor="#AF6819" />
      </linearGradient>

      {/* Deep Obsidian OLED Glass Housing */}
      <linearGradient id={`${id}-obsidian`} x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stopColor="#2A2318" />
        <stop offset="52%" stopColor="#16120C" />
        <stop offset="100%" stopColor="#090705" />
      </linearGradient>

      {/* Glossy Screen Diagonal Reflection */}
      <linearGradient id={`${id}-sheen`} x1="0%" y1="0%" x2="80%" y2="100%">
        <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.32" />
        <stop offset="45%" stopColor="#FFDD88" stopOpacity="0.08" />
        <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0" />
      </linearGradient>

      {/* Soft Gold Ambient Glow */}
      <radialGradient id={`${id}-glow`} cx="50%" cy="35%" r="65%">
        <stop offset="0%" stopColor="#FFDD88" stopOpacity="0.45" />
        <stop offset="60%" stopColor="#E6AE4C" stopOpacity="0.12" />
        <stop offset="100%" stopColor="#E6AE4C" stopOpacity="0" />
      </radialGradient>
    </defs>
  );
}

/**
 * Tactile squircle base housing used by feature & hardware icons
 */
function IconTileShell({
  id,
  children,
  className = "h-12 w-12",
}: {
  id: string;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <svg
      viewBox="0 0 48 48"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      <RealisticDefs id={id} />
      {/* Outer squircle metallic rim */}
      <rect
        x="1.5"
        y="1.5"
        width="45"
        height="45"
        rx="13"
        fill={`url(#${id}-obsidian)`}
        stroke={`url(#${id}-rim)`}
        strokeWidth="1.25"
      />
      {/* Ambient gold core illumination */}
      <rect
        x="2"
        y="2"
        width="44"
        height="44"
        rx="12.5"
        fill={`url(#${id}-glow)`}
      />
      {/* Top glass specular highlight arc */}
      <path
        d="M8 3.5H40"
        stroke="#FFF4D2"
        strokeOpacity="0.38"
        strokeWidth="1"
        strokeLinecap="round"
      />
      {children}
    </svg>
  );
}

export function IconStreamQuality({ className = "h-12 w-12" }: IconProps) {
  const id = useId();
  return (
    <IconTileShell id={id} className={className}>
      {/* Realistic 8K OLED Display Bezel */}
      <rect
        x="9.5"
        y="12"
        width="29"
        height="18.5"
        rx="3.2"
        fill="#0D0B08"
        stroke={`url(#${id}-gold)`}
        strokeWidth="1.6"
      />
      {/* Diagonal glass screen reflection */}
      <path
        d="M11 13.5H27L19 29H11V13.5Z"
        fill={`url(#${id}-sheen)`}
      />
      {/* Brushed Gold Pedestal Stand */}
      <path
        d="M24 30.5V35.5M17.5 35.5H30.5"
        stroke={`url(#${id}-gold)`}
        strokeWidth="2"
        strokeLinecap="round"
      />
      {/* Crisp 8K Gold Badge inside screen */}
      <rect
        x="15.5"
        y="16.5"
        width="17"
        height="9.5"
        rx="2.2"
        fill={`url(#${id}-gold)`}
      />
      <text
        x="24"
        y="23.4"
        textAnchor="middle"
        fill="#14110B"
        fontSize="7.4"
        fontWeight="800"
        fontFamily="system-ui, sans-serif"
      >
        8K
      </text>
    </IconTileShell>
  );
}

export function IconLibrary({ className = "h-12 w-12" }: IconProps) {
  const id = useId();
  return (
    <IconTileShell id={id} className={className}>
      {/* Back stacked media card */}
      <rect
        x="14"
        y="10"
        width="23"
        height="16"
        rx="3"
        fill="#1E1910"
        stroke={`url(#${id}-rim)`}
        strokeOpacity="0.65"
        strokeWidth="1.2"
      />
      {/* Front cinema screen card */}
      <rect
        x="10"
        y="15"
        width="25"
        height="19"
        rx="3.5"
        fill="#0E0C08"
        stroke={`url(#${id}-gold)`}
        strokeWidth="1.6"
      />
      <path d="M11.5 16.5H25L18.5 32.5H11.5V16.5Z" fill={`url(#${id}-sheen)`} />
      {/* 3D Glossy Gold Play Disc */}
      <circle cx="22.5" cy="24.5" r="5.8" fill={`url(#${id}-gold)`} />
      <path d="M21 21.8L25.6 24.5L21 27.2V21.8Z" fill="#14110B" />
    </IconTileShell>
  );
}

export function IconAntiFreeze({ className = "h-12 w-12" }: IconProps) {
  const id = useId();
  return (
    <IconTileShell id={id} className={className}>
      {/* 3D Metallic Gold Shield Crest */}
      <path
        d="M24 9.5L35.5 14V23.2C35.5 30.2 30.6 35.6 24 38.2C17.4 35.6 12.5 30.2 12.5 23.2V14L24 9.5Z"
        fill="#13100A"
        stroke={`url(#${id}-gold)`}
        strokeWidth="1.8"
        strokeLinejoin="round"
      />
      {/* Stabilized Smooth Stream Waveform */}
      <path
        d="M15.5 24H19.2L21.6 18.5L25.2 29L27.8 22L29.5 24H32.5"
        stroke={`url(#${id}-gold)`}
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle cx="31.5" cy="24" r="2" fill="#FFDD88" />
    </IconTileShell>
  );
}

export function IconEpgCatchup({ className = "h-12 w-12" }: IconProps) {
  const id = useId();
  return (
    <IconTileShell id={id} className={className}>
      {/* Glass EPG Schedule Card */}
      <rect
        x="10"
        y="12"
        width="26"
        height="23"
        rx="3.5"
        fill="#0F0D09"
        stroke={`url(#${id}-gold)`}
        strokeWidth="1.5"
      />
      {/* Brushed Gold Top Schedule Header */}
      <path
        d="M10 15.5C10 13.57 11.57 12 13.5 12H32.5C34.43 12 36 13.57 36 15.5V18H10V15.5Z"
        fill={`url(#${id}-gold)`}
      />
      {/* EPG Programme Bars */}
      <rect x="14" y="21.5" width="11" height="2.6" rx="1.3" fill={`url(#${id}-gold)`} />
      <rect x="14" y="26.2" width="16" height="2.4" rx="1.2" fill="#F2BF5F" fillOpacity="0.45" />
      <rect x="14" y="30.5" width="9" height="2.4" rx="1.2" fill="#F2BF5F" fillOpacity="0.3" />
      {/* 7-Day Catch-Up Gold Chronometer Badge */}
      <circle
        cx="33"
        cy="31"
        r="5.5"
        fill={`url(#${id}-gold)`}
        stroke="#0F0D09"
        strokeWidth="1.2"
      />
      <path
        d="M33 28.2V31.2L35 32.4"
        stroke="#14110B"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
    </IconTileShell>
  );
}

export function IconEasySetup({ className = "h-12 w-12" }: IconProps) {
  const id = useId();
  return (
    <IconTileShell id={id} className={className}>
      {/* 3 Tactile Mixer Tracks */}
      <line x1="12" y1="15.5" x2="36" y2="15.5" stroke="#4A3D28" strokeWidth="2.2" strokeLinecap="round" />
      <line x1="12" y1="24" x2="36" y2="24" stroke="#4A3D28" strokeWidth="2.2" strokeLinecap="round" />
      <line x1="12" y1="32.5" x2="36" y2="32.5" stroke="#4A3D28" strokeWidth="2.2" strokeLinecap="round" />
      {/* Active Gold Fill Segments */}
      <line x1="12" y1="15.5" x2="22" y2="15.5" stroke={`url(#${id}-gold)`} strokeWidth="2.4" strokeLinecap="round" />
      <line x1="12" y1="24" x2="30" y2="24" stroke={`url(#${id}-gold)`} strokeWidth="2.4" strokeLinecap="round" />
      <line x1="12" y1="32.5" x2="19" y2="32.5" stroke={`url(#${id}-gold)`} strokeWidth="2.4" strokeLinecap="round" />
      {/* 3D Brushed Gold Slider Knobs */}
      <circle cx="22" cy="15.5" r="3.4" fill={`url(#${id}-gold)`} stroke="#FFF5D6" strokeWidth="0.8" />
      <circle cx="30" cy="24" r="3.4" fill={`url(#${id}-gold)`} stroke="#FFF5D6" strokeWidth="0.8" />
      <circle cx="19" cy="32.5" r="3.4" fill={`url(#${id}-gold)`} stroke="#FFF5D6" strokeWidth="0.8" />
    </IconTileShell>
  );
}

export function IconFlexiblePlans({ className = "h-12 w-12" }: IconProps) {
  const id = useId();
  return (
    <IconTileShell id={id} className={className}>
      {/* Back angled card */}
      <rect
        x="12"
        y="12"
        width="26"
        height="17"
        rx="3.2"
        transform="rotate(-7 12 12)"
        fill="#241D12"
        stroke={`url(#${id}-rim)`}
        strokeWidth="1.1"
      />
      {/* Front Metallic Gold VIP Subscription Pass */}
      <rect
        x="10"
        y="16"
        width="28"
        height="18.5"
        rx="3.5"
        fill={`url(#${id}-gold)`}
      />
      {/* Dark magnetic/header accent + embossed chip */}
      <rect x="10" y="20" width="28" height="3.2" fill="#14110B" fillOpacity="0.82" />
      <rect x="14" y="26.2" width="5.5" height="4.2" rx="1" fill="#14110B" fillOpacity="0.85" />
      <line x1="23" y1="28.3" x2="33.5" y2="28.3" stroke="#14110B" strokeWidth="1.8" strokeLinecap="round" />
    </IconTileShell>
  );
}

export function IconMultiDevice({ className = "h-12 w-12" }: IconProps) {
  const id = useId();
  return (
    <IconTileShell id={id} className={className}>
      {/* Widescreen Smart TV */}
      <rect
        x="9"
        y="12"
        width="24"
        height="16"
        rx="2.5"
        fill="#0F0D09"
        stroke={`url(#${id}-gold)`}
        strokeWidth="1.5"
      />
      <path d="M10.5 13.5H23L17 26.5H10.5V13.5Z" fill={`url(#${id}-sheen)`} />
      <path d="M16.5 31H24.5" stroke={`url(#${id}-gold)`} strokeWidth="1.8" strokeLinecap="round" />
      {/* Overlapping Realistic Smartphone with Gold Frame */}
      <rect
        x="28"
        y="19.5"
        width="11"
        height="18"
        rx="2.4"
        fill="#14110B"
        stroke={`url(#${id}-gold)`}
        strokeWidth="1.6"
      />
      <circle cx="33.5" cy="22" r="0.8" fill="#FFDD88" />
      <line x1="31.5" y1="34.8" x2="35.5" y2="34.8" stroke="#FFDD88" strokeWidth="1.2" strokeLinecap="round" />
    </IconTileShell>
  );
}

export function IconSupport({ className = "h-12 w-12" }: IconProps) {
  const id = useId();
  return (
    <IconTileShell id={id} className={className}>
      {/* Brushed Gold Headband Arc */}
      <path
        d="M13 25V22C13 15.92 17.92 11 24 11C30.08 11 35 15.92 35 22V25"
        stroke={`url(#${id}-gold)`}
        strokeWidth="2.4"
        strokeLinecap="round"
      />
      {/* Cushioned 3D Earcups */}
      <rect x="10" y="22.5" width="5.5" height="9.5" rx="2.75" fill={`url(#${id}-gold)`} />
      <rect x="32.5" y="22.5" width="5.5" height="9.5" rx="2.75" fill={`url(#${id}-gold)`} />
      {/* Boom Microphone */}
      <path
        d="M35 31.5C35 34.8 32.3 36.8 28 36.8H24.5"
        stroke={`url(#${id}-gold)`}
        strokeWidth="1.8"
        strokeLinecap="round"
      />
      <rect x="21" y="35" width="5" height="3.4" rx="1.7" fill="#FFDD88" />
    </IconTileShell>
  );
}

export function IconFirestick({ className = "h-12 w-12" }: IconProps) {
  const id = useId();
  return (
    <IconTileShell id={id} className={className}>
      {/* Realistic Matte Streaming Stick Body */}
      <rect
        x="9.5"
        y="17"
        width="21.5"
        height="14"
        rx="3"
        fill="#15120C"
        stroke={`url(#${id}-gold)`}
        strokeWidth="1.5"
      />
      {/* Brushed Gold Male HDMI Connector Plug */}
      <rect x="31" y="19.8" width="7.5" height="8.4" rx="1.4" fill={`url(#${id}-gold)`} />
      <line x1="33.5" y1="22.2" x2="36.5" y2="22.2" stroke="#14110B" strokeWidth="1.2" />
      <line x1="33.5" y1="25.8" x2="36.5" y2="25.8" stroke="#14110B" strokeWidth="1.2" />
      {/* Status LED & Grip Arc */}
      <circle cx="14.5" cy="24" r="1.8" fill="#FFDD88" />
      <path d="M21 21.2C23.5 22.6 23.5 25.4 21 26.8" stroke={`url(#${id}-gold)`} strokeWidth="1.6" strokeLinecap="round" />
    </IconTileShell>
  );
}

export function IconAndroidPhone({ className = "h-12 w-12" }: IconProps) {
  const id = useId();
  return (
    <IconTileShell id={id} className={className}>
      <rect
        x="15"
        y="9"
        width="18"
        height="30"
        rx="3.8"
        fill="#0D0B08"
        stroke={`url(#${id}-gold)`}
        strokeWidth="1.6"
      />
      <path d="M16.5 10.5H27L21 37.5H16.5V10.5Z" fill={`url(#${id}-sheen)`} />
      <circle cx="24" cy="12.2" r="1" fill="#FFDD88" />
      {/* Mini Gold App Tiles */}
      <rect x="18.5" y="16.5" width="4.5" height="4.5" rx="1.2" fill={`url(#${id}-gold)`} />
      <rect x="25" y="16.5" width="4.5" height="4.5" rx="1.2" fill="#F2BF5F" fillOpacity="0.45" />
      <rect x="18.5" y="23" width="11" height="6" rx="1.4" fill="#F2BF5F" fillOpacity="0.22" stroke={`url(#${id}-gold)`} strokeWidth="0.9" />
      <line x1="21" y1="35.8" x2="27" y2="35.8" stroke="#FFDD88" strokeWidth="1.4" strokeLinecap="round" />
    </IconTileShell>
  );
}

export function IconTvBox({ className = "h-12 w-12" }: IconProps) {
  const id = useId();
  return (
    <IconTileShell id={id} className={className}>
      {/* Realistic Shield / Android 4K Set-Top Box */}
      <path
        d="M11 20L24 14L37 20V28.5L24 34.5L11 28.5V20Z"
        fill="#13100B"
        stroke={`url(#${id}-gold)`}
        strokeWidth="1.6"
        strokeLinejoin="round"
      />
      {/* Glowing Gold Diagonal Light Accent across top deck */}
      <path d="M16 17.8L31.5 25.2" stroke="#FFDD88" strokeWidth="2" strokeLinecap="round" />
      <path d="M11 20L24 26L37 20" stroke={`url(#${id}-rim)`} strokeOpacity="0.55" strokeWidth="1.1" />
      <circle cx="16.5" cy="28" r="1.3" fill="#FFDD88" />
    </IconTileShell>
  );
}

export function IconSmartTv({ className = "h-12 w-12" }: IconProps) {
  const id = useId();
  return (
    <IconTileShell id={id} className={className}>
      <rect
        x="8.5"
        y="12"
        width="31"
        height="19.5"
        rx="2.8"
        fill="#0D0B08"
        stroke={`url(#${id}-gold)`}
        strokeWidth="1.6"
      />
      <path d="M10 13.5H27L20 30H10V13.5Z" fill={`url(#${id}-sheen)`} />
      {/* Play Emblem on TV */}
      <circle cx="24" cy="21.7" r="4.8" fill={`url(#${id}-gold)`} />
      <path d="M22.8 19.6L26.5 21.7L22.8 23.8V19.6Z" fill="#14110B" />
      {/* Realistic V-Pedestal Legs */}
      <path
        d="M18.5 31.5L15 36M29.5 31.5L33 36"
        stroke={`url(#${id}-gold)`}
        strokeWidth="2"
        strokeLinecap="round"
      />
    </IconTileShell>
  );
}

export function IconRoku({ className = "h-12 w-12" }: IconProps) {
  const id = useId();
  return (
    <IconTileShell id={id} className={className}>
      {/* Streaming Remote Silhouette */}
      <rect
        x="16.5"
        y="8.5"
        width="15"
        height="31"
        rx="6"
        fill="#13100B"
        stroke={`url(#${id}-gold)`}
        strokeWidth="1.6"
      />
      {/* Tactile Gold Directional D-Pad */}
      <path
        d="M24 15.5V23.5M20 19.5H28"
        stroke={`url(#${id}-gold)`}
        strokeWidth="2.8"
        strokeLinecap="round"
      />
      <circle cx="21.5" cy="29" r="1.4" fill="#FFDD88" />
      <circle cx="26.5" cy="29" r="1.4" fill="#E6AE4C" />
      <circle cx="21.5" cy="33.5" r="1.4" fill="#E6AE4C" />
      <circle cx="26.5" cy="33.5" r="1.4" fill="#FFDD88" />
    </IconTileShell>
  );
}

export function IconAppleDevice({ className = "h-12 w-12" }: IconProps) {
  const id = useId();
  return (
    <IconTileShell id={id} className={className}>
      {/* Sleek iPad / Apple TV Hardware Pair */}
      <rect
        x="10"
        y="11.5"
        width="22"
        height="25"
        rx="3.2"
        fill="#0D0B08"
        stroke={`url(#${id}-gold)`}
        strokeWidth="1.5"
      />
      <path d="M11.5 13H23L17.5 35H11.5V13Z" fill={`url(#${id}-sheen)`} />
      {/* Overlapping Apple TV Puck */}
      <rect
        x="25"
        y="24"
        width="13.5"
        height="13.5"
        rx="4"
        fill={`url(#${id}-gold)`}
        stroke="#14110B"
        strokeWidth="1.2"
      />
      <text
        x="31.7"
        y="32.8"
        textAnchor="middle"
        fill="#14110B"
        fontSize="6.4"
        fontWeight="800"
        fontFamily="system-ui, sans-serif"
      >
        TV
      </text>
    </IconTileShell>
  );
}

export function IconDesktopLaptop({ className = "h-12 w-12" }: IconProps) {
  const id = useId();
  return (
    <IconTileShell id={id} className={className}>
      {/* Laptop Lid & Glossy Display */}
      <rect
        x="11.5"
        y="13"
        width="25"
        height="17"
        rx="2.2"
        fill="#0D0B08"
        stroke={`url(#${id}-gold)`}
        strokeWidth="1.5"
      />
      <path d="M13 14.5H27L21 28.5H13V14.5Z" fill={`url(#${id}-sheen)`} />
      {/* Unibody Brushed Gold Base Deck */}
      <path
        d="M7.5 30.5H40.5L38.5 34.2C38.1 34.8 37.4 35.2 36.6 35.2H11.4C10.6 35.2 9.9 34.8 9.5 34.2L7.5 30.5Z"
        fill={`url(#${id}-gold)`}
      />
    </IconTileShell>
  );
}

export function IconStbMag({ className = "h-12 w-12" }: IconProps) {
  const id = useId();
  return (
    <IconTileShell id={id} className={className}>
      {/* MAG / Formuler Set-Top Receiver */}
      <rect
        x="8.5"
        y="18"
        width="31"
        height="13.5"
        rx="3"
        fill="#120F0A"
        stroke={`url(#${id}-gold)`}
        strokeWidth="1.6"
      />
      {/* Front Digital Display Window */}
      <rect x="12" y="21.5" width="14" height="6.5" rx="1.4" fill="#070604" stroke="#3E3220" strokeWidth="1" />
      <text
        x="19"
        y="26.6"
        textAnchor="middle"
        fill="#FFDD88"
        fontSize="5.8"
        fontWeight="800"
        fontFamily="monospace"
      >
        8K
      </text>
      <circle cx="31" cy="24.8" r="1.5" fill="#FFDD88" />
      <circle cx="35" cy="24.8" r="1.5" fill="#D08E2C" />
    </IconTileShell>
  );
}

export function IconReceiver({ className = "h-12 w-12" }: IconProps) {
  const id = useId();
  return (
    <IconTileShell id={id} className={className}>
      {/* Dual Gold Rabbit-Ear / Tuner Antennas echoing Strong 8K Logo! */}
      <path
        d="M19 20L13.5 11.5M28 20L34.5 9.5"
        stroke={`url(#${id}-gold)`}
        strokeWidth="1.8"
        strokeLinecap="round"
      />
      <circle cx="13.5" cy="11.5" r="2" fill="#FFDD88" />
      <circle cx="34.5" cy="9.5" r="2.2" fill="#FFDD88" />
      {/* Enigma2 Receiver Chassis */}
      <rect
        x="9"
        y="20"
        width="30"
        height="14"
        rx="3"
        fill="#120F0A"
        stroke={`url(#${id}-gold)`}
        strokeWidth="1.6"
      />
      <rect x="13" y="24.5" width="12" height="5" rx="1.2" fill={`url(#${id}-gold)`} />
      <circle cx="33" cy="27" r="1.8" fill="#FFDD88" />
    </IconTileShell>
  );
}

export function IconResellerPanel({ className = "h-12 w-12" }: IconProps) {
  const id = useId();
  return (
    <IconTileShell id={id} className={className}>
      <rect
        x="9.5"
        y="11"
        width="29"
        height="26"
        rx="3.5"
        fill="#0E0C08"
        stroke={`url(#${id}-gold)`}
        strokeWidth="1.5"
      />
      <line x1="9.5" y1="17" x2="38.5" y2="17" stroke={`url(#${id}-gold)`} strokeWidth="1.3" />
      <circle cx="13.5" cy="14" r="1" fill="#FFDD88" />
      <circle cx="17" cy="14" r="1" fill="#E6AE4C" />
      {/* Rising Metallic Gold Reseller Growth Columns */}
      <rect x="14.5" y="27.5" width="4.2" height="5.5" rx="1" fill="#D08E2C" />
      <rect x="21.8" y="24" width="4.2" height="9" rx="1" fill="#E6AE4C" />
      <rect x="29.1" y="20" width="4.2" height="13" rx="1" fill={`url(#${id}-gold)`} />
    </IconTileShell>
  );
}

export function IconTrialClock({ className = "h-12 w-12" }: IconProps) {
  const id = useId();
  return (
    <IconTileShell id={id} className={className}>
      <circle
        cx="24"
        cy="25"
        r="12.5"
        fill="#0E0C08"
        stroke={`url(#${id}-gold)`}
        strokeWidth="1.8"
      />
      <path d="M21 9.5H27" stroke={`url(#${id}-gold)`} strokeWidth="2.2" strokeLinecap="round" />
      <path
        d="M24 18.5V25.2L28.5 27.8"
        stroke="#FFDD88"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </IconTileShell>
  );
}

/**
 * Compact 3D Metallic Gold Medallion Checkmark (20x20) for Plan Cards & Value Lists
 */
export function IconGoldCheck({ className = "h-5 w-5" }: IconProps) {
  const id = useId();
  return (
    <svg
      viewBox="0 0 20 20"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      <defs>
        <linearGradient id={`${id}-chk`} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#FFE49C" />
          <stop offset="52%" stopColor="#E6AE4C" />
          <stop offset="100%" stopColor="#B8711A" />
        </linearGradient>
      </defs>
      <circle cx="10" cy="10" r="9" fill={`url(#${id}-chk)`} />
      <path
        d="M6.2 10.3L8.8 12.9L14 7.5"
        stroke="#14110B"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
