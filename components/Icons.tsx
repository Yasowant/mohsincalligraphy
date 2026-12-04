type P = { className?: string };

export const WhatsAppIcon = ({ className }: P) => (
  <svg viewBox="0 0 24 24" className={className} fill="currentColor" aria-hidden="true">
    <path d="M17.47 14.38c-.3-.15-1.75-.86-2.02-.96-.27-.1-.47-.15-.67.15-.2.3-.77.96-.94 1.16-.17.2-.35.22-.64.07-.3-.15-1.25-.46-2.38-1.47-.88-.79-1.47-1.76-1.65-2.05-.17-.3-.02-.46.13-.6.13-.14.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.03-.52-.07-.15-.67-1.6-.92-2.2-.24-.58-.49-.5-.67-.5h-.57c-.2 0-.52.07-.8.37-.27.3-1.04 1.02-1.04 2.48s1.07 2.88 1.21 3.08c.15.2 2.1 3.2 5.08 4.49.71.3 1.27.49 1.7.63.72.23 1.37.2 1.88.12.57-.09 1.75-.72 2-1.41.25-.7.25-1.29.17-1.41-.07-.13-.27-.2-.57-.35M12.05 21.5h-.01a9.4 9.4 0 0 1-4.8-1.32l-.34-.2-3.57.94.95-3.48-.22-.36a9.4 9.4 0 0 1-1.44-5.02c0-5.2 4.23-9.43 9.44-9.43a9.38 9.38 0 0 1 9.43 9.44c0 5.2-4.24 9.43-9.44 9.43m8.03-17.47A11.28 11.28 0 0 0 12.05.7C5.79.7.7 5.79.7 12.04c0 2 .52 3.95 1.52 5.67L.6 23.3l5.7-1.5a11.3 11.3 0 0 0 5.74 1.47h.01c6.25 0 11.34-5.09 11.35-11.35 0-3.03-1.18-5.88-3.32-8.02" />
  </svg>
);

export const PhoneIcon = ({ className }: P) => (
  <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
    <path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1.9.4 1.8.7 2.7a2 2 0 0 1-.5 2.1L8 9.8a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.7.7a2 2 0 0 1 1.7 2z" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

export const PinIcon = ({ className }: P) => (
  <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
    <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0z" />
    <circle cx="12" cy="10" r="3" />
  </svg>
);

export const ClockIcon = ({ className }: P) => (
  <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
    <circle cx="12" cy="12" r="10" />
    <path d="M12 6v6l4 2" strokeLinecap="round" />
  </svg>
);

export const StarIcon = ({ className }: P) => (
  <svg viewBox="0 0 24 24" className={className} fill="currentColor" aria-hidden="true">
    <path d="M12 2l3.1 6.3 6.9 1-5 4.9 1.2 6.8L12 17.8 5.8 21l1.2-6.8-5-4.9 6.9-1z" />
  </svg>
);

export const ServiceIcon = ({ name, className }: P & { name: string }) => {
  const common = { className, fill: "none", stroke: "currentColor", strokeWidth: 1.3, viewBox: "0 0 48 48", "aria-hidden": true } as const;
  switch (name) {
    case "rings":
      return (
        <svg {...common}>
          <circle cx="18" cy="28" r="10" />
          <circle cx="30" cy="28" r="10" />
          <path d="M15 12l3-4 3 4-3 3z" />
        </svg>
      );
    case "pen":
      return (
        <svg {...common}>
          <path d="M10 38l4-12L32 8l8 8-18 18z" />
          <path d="M14 26l8 8M28 12l8 8" />
          <path d="M6 42c6-2 10-1 14 1" strokeLinecap="round" />
        </svg>
      );
    case "star":
      return (
        <svg {...common}>
          <rect x="8" y="8" width="32" height="32" rx="4" />
          <path d="M24 15l2.8 5.6 6.2.9-4.5 4.4 1 6.1-5.5-2.9-5.5 2.9 1-6.1-4.5-4.4 6.2-.9z" />
        </svg>
      );
    case "script":
      return (
        <svg {...common}>
          <path d="M8 30c6-10 12 6 18-4s10-8 14-2" strokeLinecap="round" />
          <circle cx="20" cy="18" r="1.5" fill="currentColor" />
          <path d="M10 38h28" strokeLinecap="round" />
        </svg>
      );
    case "certificate":
      return (
        <svg {...common}>
          <rect x="6" y="8" width="36" height="26" rx="2" />
          <path d="M12 16h24M12 22h16" strokeLinecap="round" />
          <circle cx="33" cy="32" r="5" />
          <path d="M30 36l-2 7 5-3 5 3-2-7" />
        </svg>
      );
    case "class":
      return (
        <svg {...common}>
          <rect x="6" y="8" width="36" height="24" rx="2" />
          <path d="M11 22c4-6 7 4 11-2s7-4 10 0" strokeLinecap="round" />
          <path d="M16 32l-4 9M32 32l4 9M24 32v6" strokeLinecap="round" />
        </svg>
      );
    case "gift":
      return (
        <svg {...common}>
          <rect x="8" y="18" width="32" height="22" rx="2" />
          <path d="M6 18h36v-6H6zM24 12v28" />
          <path d="M24 12c-4-6-12-6-10 0M24 12c4-6 12-6 10 0" />
        </svg>
      );
    default:
      return (
        <svg {...common}>
          <path d="M24 6v8M24 34v8M6 24h8M34 24h8M11 11l6 6M31 31l6 6M37 11l-6 6M17 31l-6 6" strokeLinecap="round" />
          <circle cx="24" cy="24" r="4" />
        </svg>
      );
  }
};
