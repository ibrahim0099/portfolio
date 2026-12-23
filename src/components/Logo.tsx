import { tagline } from "../content";

/**
 * "iR" monogram. The dot of the i is a small spark: the AI part sits on top of
 * a plain, solid build. Same drawing as public/favicon.svg.
 */
export function LogoMark({ size = 36, className }: { size?: number; className?: string }) {
  return (
    <svg width={size} height={size} viewBox="0 0 40 40" aria-hidden="true" className={className}>
      <rect width="40" height="40" rx="11" fill="#1F3FBF" />
      <g transform="translate(0 1.2)">
        <path
          className="logo-spark"
          d="M12.5 7.2l1.15 2.65 2.65 1.15-2.65 1.15-1.15 2.65-1.15-2.65-2.65-1.15 2.65-1.15z"
          fill="#F6F3EE"
        />
        <rect x="10.5" y="17" width="4" height="13" rx="2" fill="#F6F3EE" />
        <rect x="18.5" y="10" width="4" height="20" rx="2" fill="#F6F3EE" />
        <path d="M20.5 12h4.25a4.75 4.75 0 0 1 0 9.5H20.5" fill="none" stroke="#F6F3EE" strokeWidth="4" strokeLinejoin="round" />
        <path d="M24.6 21.5l5 7.4" stroke="#F6F3EE" strokeWidth="4" strokeLinecap="round" />
      </g>
    </svg>
  );
}

export default function Logo() {
  return (
    <span className="flex items-center gap-2.5">
      <LogoMark size={34} className="shrink-0" />
      <span className="leading-tight max-[379px]:sr-only">
        <span className="block text-[1rem] font-bold tracking-[-0.02em]">Ibrahim Ramzan</span>
        <span className="sr-only">, </span>
        <span className="hidden text-[0.75rem] font-medium text-muted min-[480px]:block">{tagline}</span>
      </span>
    </span>
  );
}
