type IconProps = { className?: string };

const common = {
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.75,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
};

export function FoamIcon({ className }: IconProps) {
  return (
    <svg className={className} {...common}>
      <circle cx="9" cy="14" r="4.5" />
      <circle cx="15.5" cy="10.5" r="3" />
      <circle cx="16" cy="16.5" r="1.8" />
    </svg>
  );
}

export function MicrofibreIcon({ className }: IconProps) {
  return (
    <svg className={className} {...common}>
      <path d="M4.5 4.5h11a2 2 0 0 1 2 2v9.5a2.5 2.5 0 0 1-2.5 2.5H7a2.5 2.5 0 0 1-2.5-2.5v-11.5Z" />
      <path d="M17.5 8.5c1.4.3 2 1.3 2 2.7s-.9 2.5-2 2.8" />
      <path d="M8 9h5M8 12.5h5" />
    </svg>
  );
}

export function BatteryVacuumIcon({ className }: IconProps) {
  return (
    <svg className={className} {...common}>
      <rect x="3" y="7" width="15" height="10" rx="2" />
      <path d="M18 10.5h2a1 1 0 0 1 1 1v1a1 1 0 0 1-1 1h-2" />
      <path d="M11 9.5 8.5 12.6h2.4L9.4 15.5" />
    </svg>
  );
}

export function GaugeIcon({ className }: IconProps) {
  return (
    <svg className={className} {...common}>
      <path d="M4 15a8 8 0 1 1 16 0" />
      <path d="M12 15 15.2 9.8" />
      <path d="M12 15h.01" />
    </svg>
  );
}

export function TyreIcon({ className }: IconProps) {
  return (
    <svg className={className} {...common}>
      <circle cx="12" cy="12" r="8" />
      <circle cx="12" cy="12" r="2.75" />
      <path d="M12 4v3.5M12 16.5V20M4 12h3.5M16.5 12H20" />
    </svg>
  );
}

export function DashFoamIcon({ className }: IconProps) {
  return (
    <svg className={className} {...common}>
      <path d="M9 8.5V5.5a1.5 1.5 0 0 1 1.5-1.5h1a1.5 1.5 0 0 1 1.5 1.5v1" />
      <path d="M8 8.5h6l1.5 2.2V19a1.5 1.5 0 0 1-1.5 1.5h-6A1.5 1.5 0 0 1 6.5 19V10.7L8 8.5Z" />
      <path d="M16.5 6.5h2M17.7 4.7l1 1M17.7 8.3l1-1" />
    </svg>
  );
}

export function JetSprayIcon({ className }: IconProps) {
  return (
    <svg className={className} {...common}>
      <path d="M5 8a2.5 2.5 0 0 1 2.5-2.5h9A2.5 2.5 0 0 1 19 8" />
      <path d="M5 8h14" />
      <path d="M8 12l-1 3M12 12l-1 4M16 12l-1 3" />
    </svg>
  );
}
