type IconProps = { className?: string };

const common = {
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.75,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
};

export function HouseIcon({ className }: IconProps) {
  return (
    <svg className={className} {...common}>
      <path d="M4 10.5 12 4l8 6.5V19a1 1 0 0 1-1 1h-4v-6H9v6H5a1 1 0 0 1-1-1v-8.5Z" />
    </svg>
  );
}

export function BuildingIcon({ className }: IconProps) {
  return (
    <svg className={className} {...common}>
      <rect x="5" y="3.5" width="14" height="17" rx="1.5" />
      <path d="M9 7.5h1.5M13.5 7.5H15M9 11.5h1.5M13.5 11.5H15M9 15.5h1.5M13.5 15.5H15M10 20.5v-3h4v3" />
    </svg>
  );
}

export function CarIcon({ className }: IconProps) {
  return (
    <svg className={className} {...common}>
      <path d="M4 16v-3.2a1 1 0 0 1 .06-.34l1.4-3.86A2 2 0 0 1 7.34 7.2h9.32a2 2 0 0 1 1.88 1.6l1.4 3.86a1 1 0 0 1 .06.34V16" />
      <path d="M4 16a1 1 0 0 0 1 1h1a1 1 0 0 0 1-1v-1H4v1Zm16 0a1 1 0 0 1-1 1h-1a1 1 0 0 1-1-1v-1h3v1Z" />
      <path d="M4 13h16" />
      <circle cx="8" cy="13" r=".01" />
      <circle cx="16" cy="13" r=".01" />
    </svg>
  );
}
