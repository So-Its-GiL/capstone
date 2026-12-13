/* Antique-brass line illustrations + faint blueprint drawings for the Explore section. */
import type { SVGProps } from "react";

function Brass({ id }: { id: string }) {
  return (
    <defs>
      <linearGradient id={id} x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" stopColor="#f6dca0" />
        <stop offset="0.45" stopColor="#d4a359" />
        <stop offset="1" stopColor="#8a6430" />
      </linearGradient>
    </defs>
  );
}

export function LocomotiveArt(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 180 110" fill="none" aria-hidden {...props}>
      <Brass id="br-loco" />
      <g stroke="url(#br-loco)" strokeWidth="2" strokeLinejoin="round" strokeLinecap="round">
        {/* steam */}
        <path d="M44 22c-6-2-7-10 0-12 2-7 12-7 14-1 7-1 10 7 5 10" opacity=".55" />
        <path d="M30 14c-4-1-5-6 0-8 2-4 8-3 9 1" opacity=".35" />
        {/* smokestack */}
        <path d="M40 30h20l-4 12H44z" fill="url(#br-loco)" fillOpacity=".25" />
        <path d="M45 42h10v8H45z" />
        {/* boiler */}
        <rect x="22" y="50" width="86" height="26" rx="12" fill="url(#br-loco)" fillOpacity=".18" />
        <path d="M40 50v26M60 50v26M80 50v26" opacity=".6" />
        {/* dome + bell */}
        <path d="M68 50c0-8 12-8 12 0" fill="url(#br-loco)" fillOpacity=".3" />
        <path d="M92 50v-6h6v6" />
        {/* headlamp */}
        <rect x="16" y="42" width="12" height="10" rx="2" fill="url(#br-loco)" fillOpacity=".35" />
        <circle cx="16" cy="47" r="2.5" fill="#f6dca0" stroke="none" />
        {/* cab */}
        <path d="M108 34h36v42h-36z" fill="url(#br-loco)" fillOpacity=".14" />
        <path d="M104 34h44" strokeWidth="3" />
        <rect x="116" y="42" width="20" height="14" rx="2" />
        {/* frame */}
        <path d="M14 78h136" strokeWidth="3" />
        {/* cowcatcher */}
        <path d="M14 78l-8 14h20" />
        <path d="M10 85h12M8 89h16" opacity=".6" />
        {/* wheels */}
        <circle cx="40" cy="90" r="12" />
        <circle cx="72" cy="90" r="12" />
        <circle cx="128" cy="92" r="9" />
        {[40, 72].map((cx) => (
          <g key={cx} opacity=".7">
            <path d={`M${cx - 12} 90h24M${cx} 78v24M${cx - 8.5} 81.5l17 17M${cx + 8.5} 81.5l-17 17`} strokeWidth="1.2" />
            <circle cx={cx} cy="90" r="2.5" fill="url(#br-loco)" />
          </g>
        ))}
        <path d="M40 90h32" strokeWidth="3" />
        {/* rails */}
        <path d="M2 103h176" opacity=".5" />
      </g>
    </svg>
  );
}

export function ArPhoneArt(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 140 130" fill="none" aria-hidden {...props}>
      <Brass id="br-ar" />
      <defs>
        <radialGradient id="ar-glow" cx="0.5" cy="0.5" r="0.5">
          <stop offset="0" stopColor="#d4a359" stopOpacity=".55" />
          <stop offset="1" stopColor="#d4a359" stopOpacity="0" />
        </radialGradient>
      </defs>
      <ellipse cx="70" cy="44" rx="56" ry="26" fill="url(#ar-glow)" />
      <g stroke="url(#br-ar)" strokeWidth="2" strokeLinejoin="round" strokeLinecap="round">
        {/* holographic platform */}
        <path d="M70 34l44 16-44 16-44-16z" fill="url(#br-ar)" fillOpacity=".12" />
        <path d="M26 50v4l44 16 44-16v-4" opacity=".6" />
        {/* mini locomotive on platform */}
        <g transform="translate(46 20)">
          <rect x="6" y="14" width="30" height="10" rx="5" fill="url(#br-ar)" fillOpacity=".35" />
          <path d="M12 8h8l-2 6h-4z" />
          <path d="M36 6h12v18H36z" fill="url(#br-ar)" fillOpacity=".25" />
          <circle cx="14" cy="28" r="4" />
          <circle cx="28" cy="28" r="4" />
          <circle cx="42" cy="28" r="3" />
        </g>
        {/* AR beams */}
        <path d="M58 76l-8-18M82 76l8-18" strokeDasharray="2 4" opacity=".7" />
        {/* phone */}
        <rect x="48" y="74" width="44" height="52" rx="7" fill="#1a1917" />
        <rect x="52" y="80" width="36" height="38" rx="3" fill="url(#br-ar)" fillOpacity=".15" />
        <path d="M64 77h12" />
        <circle cx="70" cy="122" r="1.6" fill="url(#br-ar)" />
        {/* AR corner marks */}
        <path d="M18 18v-8h8M122 18v-8h-8M18 70v8h8M122 70v8h-8" opacity=".55" />
      </g>
      <circle cx="70" cy="110" r="3.2" fill="#9b1627" />
    </svg>
  );
}

export function TicketsArt(props: SVGProps<SVGSVGElement>) {
  const ticket = (label: string, id: string) => (
    <g>
      <path
        d="M0 0h96v14a6 6 0 0 0 0 12v14H0V26a6 6 0 0 0 0-12z"
        fill={`url(#${id}-fill)`}
        stroke={`url(#${id})`}
        strokeWidth="1.8"
      />
      <path d="M72 4v32" stroke="#6e4f22" strokeWidth="1.2" strokeDasharray="2 3" />
      <rect x="6" y="6" width="60" height="28" rx="2" stroke="#6e4f22" strokeWidth="1" opacity=".7" />
      <text x="36" y="25" textAnchor="middle" fontFamily="Georgia, serif" fontWeight="700" fontSize="12" letterSpacing="1.5" fill="#4a3415">
        {label}
      </text>
      <path d="M80 14l2 4 4 .5-3 3 .8 4-3.8-2-3.8 2 .8-4-3-3 4-.5z" fill="#6e4f22" />
    </g>
  );
  return (
    <svg viewBox="0 0 150 110" fill="none" aria-hidden {...props}>
      <defs>
        <linearGradient id="tk" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#f6dca0" />
          <stop offset="1" stopColor="#8a6430" />
        </linearGradient>
        <linearGradient id="tk-fill" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#f3d89c" />
          <stop offset="0.55" stopColor="#d4a359" />
          <stop offset="1" stopColor="#a87b3c" />
        </linearGradient>
      </defs>
      <g transform="translate(22 14) rotate(-12)">{ticket("TICKET", "tk")}</g>
      <g transform="translate(40 52) rotate(8)">{ticket("TRIVIA", "tk")}</g>
    </svg>
  );
}

/** Faint technical drawing of a station shed (left) */
export function BlueprintStation(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 520 300" fill="none" aria-hidden {...props}>
      <g stroke="#7a5a2e" strokeWidth="1">
        <path d="M20 260h480" />
        <path d="M40 260V150M480 260V150" />
        <path d="M40 150Q260 20 480 150" />
        <path d="M60 150Q260 40 460 150" />
        {Array.from({ length: 11 }, (_, i) => {
          const x = 60 + i * 40;
          return <path key={x} d={`M${x} 260V150`} opacity=".7" />;
        })}
        {Array.from({ length: 10 }, (_, i) => {
          const x = 80 + i * 36;
          return <path key={x} d={`M${x} 150L${x + 18} ${110 - Math.abs(4.5 - i) * -6}`} opacity=".5" />;
        })}
        <path d="M40 150h440M40 170h440" />
        <path d="M200 260v-60a60 60 0 0 1 120 0v60" />
        <path d="M120 260v-40a24 24 0 0 1 48 0v40M352 260v-40a24 24 0 0 1 48 0v40" />
        <path d="M20 280h480M40 276v8M480 276v8M260 276v8" strokeDasharray="4 4" />
        <path d="M500 40v220M496 40h8M496 260h8" strokeDasharray="4 4" />
      </g>
    </svg>
  );
}

/** Faint technical drawing of a locomotive + platform plan (right) */
export function BlueprintLoco(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 520 260" fill="none" aria-hidden {...props}>
      <g stroke="#7a5a2e" strokeWidth="1">
        <path d="M20 40h480M20 60h480M20 40v20M500 40v20" />
        {Array.from({ length: 12 }, (_, i) => (
          <path key={i} d={`M${40 + i * 40} 40v20`} opacity=".6" />
        ))}
        <path d="M60 200h300" />
        <rect x="80" y="140" width="190" height="44" rx="22" />
        <path d="M110 140v-30h24l-4 30M190 140c0-14 22-14 22 0" />
        <path d="M270 110h70v74h-70zM262 110h86" />
        <rect x="286" y="122" width="38" height="24" />
        <circle cx="120" cy="214" r="20" />
        <circle cx="176" cy="214" r="20" />
        <circle cx="312" cy="216" r="16" />
        <path d="M120 214h56M60 200l-16 24h40" />
        <path d="M60 244h300M60 240v8M360 240v8" strokeDasharray="4 4" />
        <path d="M400 100h90v120h-90zM400 130h90M400 160h90M400 190h90M430 100v120M460 100v120" opacity=".7" />
      </g>
    </svg>
  );
}
