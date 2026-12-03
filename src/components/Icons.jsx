const common = {
  viewBox: '0 0 24 24',
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: 1.75,
  strokeLinecap: 'round',
  strokeLinejoin: 'round',
  'aria-hidden': true,
};

const paths = {
  community: (
    <>
      <path d="M16 20v-1.5a3.5 3.5 0 0 0-3.5-3.5h-5A3.5 3.5 0 0 0 4 18.5V20" />
      <circle cx="9" cy="8" r="3" />
      <path d="M20 20v-1.5a3.5 3.5 0 0 0-2.5-3.3" />
      <path d="M16 5.1a3 3 0 0 1 0 5.8" />
    </>
  ),
  cash: (
    <>
      <rect x="3" y="6" width="18" height="12" rx="2" />
      <path d="M3 10h18" />
      <path d="M7 14.5h4" />
    </>
  ),
  strategy: (
    <>
      <path d="M3.5 20.5h17" />
      <path d="M3.5 16.5 9 10.5l4 4 7-9" />
      <path d="M14 5.5h6v6" />
    </>
  ),
  retirement: (
    <>
      <path d="M3 17h18" />
      <path d="M12 17a5 5 0 1 0 0-10 5 5 0 0 0 0 10z" />
      <path d="M12 3.5V5M5.2 6.2 6.4 7.4M18.8 6.2 17.6 7.4" />
    </>
  ),
  health: (
    <>
      <rect x="6" y="3.5" width="12" height="17" rx="2" />
      <path d="M9 3.5h6V6H9z" />
      <path d="M8.5 12.5h7M8.5 16h4.5" />
    </>
  ),
  video: (
    <>
      <rect x="3" y="6" width="18" height="12" rx="2" />
      <path d="m10 9 5 3-5 3z" />
    </>
  ),
  library: (
    <>
      <path d="M4 5.5h11a2 2 0 0 1 2 2V19H6.5A2.5 2.5 0 0 1 4 16.5z" />
      <path d="M17 8.5h2.5A1.5 1.5 0 0 1 21 10v9h-4" />
      <path d="M8 9h5M8 12.5h5" />
    </>
  ),
  chat: (
    <>
      <path d="M5 16.5 3.5 20.5 8 19a8 8 0 1 0-3-2.5z" />
      <path d="M8.5 11h7M8.5 14h4" />
    </>
  ),
  spark: <path d="M12 3.5 13.8 8.8 19 10.2 13.8 11.6 12 17 10.2 11.6 5 10.2 10.2 8.8z" />,
};

export default function FeatureIcon({ name, className }) {
  return (
    <svg {...common} className={className}>
      {paths[name]}
    </svg>
  );
}

export function PhoneIcon() {
  return (
    <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true">
      <path
        d="M6.6 3.5h-2a1.5 1.5 0 0 0-1.5 1.6 16.5 16.5 0 0 0 15.8 15.8 1.5 1.5 0 0 0 1.6-1.5v-2a1.5 1.5 0 0 0-1.2-1.5l-3.1-.7a1.5 1.5 0 0 0-1.4.4l-1.3 1.3a12 12 0 0 1-5.2-5.2l1.3-1.3a1.5 1.5 0 0 0 .4-1.4L8.1 4.7a1.5 1.5 0 0 0-1.5-1.2z"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.75"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function LockIcon() {
  return (
    <svg viewBox="0 0 16 16" width="16" height="16" aria-hidden="true">
      <rect x="3" y="7" width="10" height="7" rx="1.5" fill="none" stroke="currentColor" strokeWidth="1.5" />
      <path d="M5.5 7V5a2.5 2.5 0 0 1 5 0v2" fill="none" stroke="currentColor" strokeWidth="1.5" />
    </svg>
  );
}
