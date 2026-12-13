import type { SVGProps } from "react";

/** Gold station-building mark used in the header, footer and favicon. */
export function BrandMark({ title, ...props }: SVGProps<SVGSVGElement> & { title?: string }) {
  return (
    <svg viewBox="0 0 32 32" fill="none" role={title ? "img" : undefined} aria-hidden={title ? undefined : true} {...props}>
      {title && <title>{title}</title>}
      <defs>
        <linearGradient id="bm-gold" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#f0c77e" />
          <stop offset="1" stopColor="#b9853c" />
        </linearGradient>
      </defs>
      <g fill="url(#bm-gold)">
        {/* clock tower */}
        <path d="M14 3.2h4l.8 2.3H13.2z" />
        <rect x="13.6" y="5.5" width="4.8" height="5" rx=".4" />
        <circle cx="16" cy="8" r="1.45" fill="#11100f" />
        <path d="M16 7.1v1h.8" stroke="url(#bm-gold)" strokeWidth=".45" strokeLinecap="round" />
        {/* roof */}
        <path d="M3.5 15 16 9.8 28.5 15v1.6h-25z" />
        {/* body */}
        <rect x="5.2" y="16.6" width="21.6" height="9" />
        {/* ground / platform */}
        <rect x="3" y="25.6" width="26" height="1.6" rx=".5" />
        <rect x="2" y="27.9" width="28" height="1.2" rx=".5" />
      </g>
      {/* doors + windows */}
      <g fill="#11100f">
        <path d="M14 25.6v-4.6a2 2 0 0 1 4 0v4.6z" />
        <rect x="7.3" y="18.6" width="2.6" height="3.6" rx=".4" />
        <rect x="10.8" y="18.6" width="2.2" height="3.6" rx=".4" />
        <rect x="19" y="18.6" width="2.2" height="3.6" rx=".4" />
        <rect x="22.1" y="18.6" width="2.6" height="3.6" rx=".4" />
      </g>
    </svg>
  );
}
