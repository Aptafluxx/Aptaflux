type ServiceIllustrationProps = {
  className?: string;
};

export function ServicePlatform({ className = "" }: ServiceIllustrationProps) {
  return (
    <svg aria-hidden="true" className={`h-24 w-full ${className}`} fill="none" preserveAspectRatio="xMidYMid meet" viewBox="0 0 180 96">
      <rect x="15" y="12" width="97" height="70" rx="4" fill="rgb(var(--bg-raised))" stroke="rgb(var(--line))" strokeWidth="1" />
      <rect x="31" y="47" width="18" height="14" rx="3" fill="rgb(var(--brand))" />
      <rect x="63" y="37" width="39" height="6" rx="3" fill="rgb(var(--fg))" />
      <rect x="63" y="49" width="30" height="4" rx="2" fill="rgb(var(--muted))" />
      <rect x="63" y="59" width="39" height="12" rx="3" fill="rgb(var(--brand))" />
      <rect x="123" y="27" width="42" height="59" rx="8" fill="rgb(var(--fg))" />
      <rect x="129" y="35" width="30" height="43" rx="3" fill="rgb(var(--bg-raised))" stroke="rgb(var(--line))" strokeWidth="1" />
      <path d="M136 48h16M136 55h11M136 66h16" stroke="rgb(var(--fg))" strokeLinecap="round" strokeWidth="2" />
    </svg>
  );
}
