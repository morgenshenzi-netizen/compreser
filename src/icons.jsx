const S = { fill: "none", stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round" };

export const UploadIcon = () => (
  <svg width="44" height="44" viewBox="0 0 44 44" fill="none">
    <rect x="6" y="3" width="26" height="34" rx="3" fill="#D2DBFA" />
    <rect x="3" y="3" width="26" height="34" rx="3" fill="#A8B4DB" />
    <rect x="9" y="10" width="14" height="2" rx="1" fill="#8A96BF" />
    <rect x="9" y="16" width="14" height="2" rx="1" fill="#8A96BF" />
    <rect x="9" y="22" width="10" height="2" rx="1" fill="#8A96BF" />
    <circle cx="32" cy="31" r="10" fill="#476EF7" />
    <path d="M32 36v-9m0 0l-4 4m4-4l4 4" stroke="#fff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

export const QualityIcon = () => (
  <svg width="26" height="26" viewBox="0 0 24 24" {...S} strokeWidth="1.8">
    <rect x="3" y="5" width="16" height="13" rx="2" />
    <path d="M3 15l4-4 4 4 3-3 5 5" />
    <circle cx="9" cy="9.5" r="1.3" />
    <path d="M21 8v10a2 2 0 0 1-2 2H7" />
  </svg>
);

export const ListIcon = ({ size = 24 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" {...S}><path d="M4 7h16M4 12h16M4 17h16" /></svg>
);
export const ArrowRight = ({ size = 22 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" {...S}><path d="M5 12h14M13 6l6 6-6 6" /></svg>
);
export const ChevronDown = ({ size = 16 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" {...S}><path d="M6 9l6 6 6-6" /></svg>
);
export const ChevronRight = ({ size = 22 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" {...S}><path d="M9 5l7 7-7 7" /></svg>
);
export const TrashIcon = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor"><path d="M9 3h6l1 2h4v2H4V5h4l1-2zM6 9h12l-1 11a2 2 0 0 1-2 2H9a2 2 0 0 1-2-2L6 9z" /></svg>
);
export const DownloadIcon = ({ size = 30 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" {...S}><path d="M12 3v12m0 0l-4-4m4 4l4-4M4 20h16" /></svg>
);
export const CloseIcon = ({ size = 26 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" {...S} strokeWidth="2.6"><path d="M6 6l12 12M18 6L6 18" /></svg>
);
export const SunIcon = () => (
  <svg width="38" height="38" viewBox="0 0 24 24" {...S} strokeWidth="1.6">
    <circle cx="12" cy="12" r="4" />
    <path d="M12 2v2M12 20v2M2 12h2M20 12h2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" />
  </svg>
);
export const MoonIcon = () => (
  <svg width="34" height="34" viewBox="0 0 24 24" {...S} strokeWidth="1.6"><path d="M20 14.5A8 8 0 0 1 9.5 4 8 8 0 1 0 20 14.5z" /></svg>
);
export const CheckIcon = ({ size = 22 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" {...S} strokeWidth="3"><path d="M5 12.5l4.5 4.5L19 7.5" /></svg>
);
export const LockIcon = ({ locked = true }) => (
  <svg width="22" height="22" viewBox="0 0 24 24" {...S} strokeWidth="2">
    {locked ? (<><path d="M10 14a4 4 0 0 0 5.7 0l3-3a4 4 0 0 0-5.7-5.7l-1 1" /><path d="M14 10a4 4 0 0 0-5.7 0l-3 3a4 4 0 0 0 5.7 5.7l1-1" /></>)
    : (<><path d="M9 15l-2.7 2.7a3.2 3.2 0 0 1-4.5-4.5L4.5 10.5" /><path d="M15 9l2.7-2.7a3.2 3.2 0 0 1 4.5 4.5L19.5 13.5" /><path d="M3 3l18 18" /></>)}
  </svg>
);

/* big hero icons */
export const ConvertIcon = ({ size = 110, withVideo = false }) => (
  <svg width={size} height={size} viewBox="0 0 110 110" fill="none" stroke="#fff" strokeWidth="9" strokeLinecap="round" strokeLinejoin="round">
    <path d="M22 52a33 33 0 0 1 56-20" />
    <path d="M80 12v22H58" />
    <path d="M88 58a33 33 0 0 1-56 20" />
    <path d="M30 98V76h22" />
    {withVideo && (
      <g transform="translate(78,70)">
        <rect x="0" y="0" width="30" height="24" rx="6" strokeWidth="5" />
        <path d="M12 7l8 5-8 5z" fill="#fff" strokeWidth="2" />
      </g>
    )}
  </svg>
);
export const ResizeHeroIcon = ({ size = 104 }) => (
  <svg width={size} height={size} viewBox="0 0 104 104" fill="none">
    <rect width="104" height="104" rx="26" fill="#2b62b0" />
    <g stroke="#fff" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round">
      <path d="M24 38V28a4 4 0 0 1 4-4h40a4 4 0 0 1 4 4v36" />
      <rect x="26" y="34" width="52" height="46" rx="4" transform="translate(-2,-2)" />
      <path d="M26 66l14-14 12 12 8-8 14 14" />
      <circle cx="42" cy="48" r="4" fill="#fff" />
    </g>
  </svg>
);

/* small icons used in tabs */
export const PhotoTab = () => (
  <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor">
    <path d="M4 4h16a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2zm1 13h14l-4.5-6-3.5 4.5-2.5-3L5 17zm3-8.5a1.5 1.5 0 1 0 0 3 1.5 1.5 0 0 0 0-3z" />
  </svg>
);
export const VideoTab = () => (
  <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor">
    <path d="M3 4h18a1 1 0 0 1 1 1v14a1 1 0 0 1-1 1H3a1 1 0 0 1-1-1V5a1 1 0 0 1 1-1zm0 2v2h18V6H3zm7 4.5v7l6-3.5-6-3.5z" />
  </svg>
);
export const CropIcon = ({ size = 30 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="square">
    <path d="M6 2v14a2 2 0 0 0 2 2h14M2 6h14a2 2 0 0 1 2 2v14" />
  </svg>
);
export const SlidersIcon = () => (
  <svg width="22" height="22" viewBox="0 0 24 24" {...S} strokeWidth="1.8">
    <rect x="3" y="4" width="18" height="16" rx="2" /><path d="M7 9h10M7 13h6M7 17h8" />
  </svg>
);
export const BoxIcon = () => (
  <svg width="22" height="22" viewBox="0 0 24 24" {...S} strokeWidth="1.8">
    <path d="M12 3l8 4.5v9L12 21l-8-4.5v-9L12 3z" /><circle cx="12" cy="12" r="2.4" />
  </svg>
);
export const ConvertSmall = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" {...S} strokeWidth="2.4">
    <path d="M20 8a8 8 0 0 0-14-2L4 8M4 4v4h4M4 16a8 8 0 0 0 14 2l2-2M20 20v-4h-4" />
  </svg>
);

/* Tools menu icons (white on blue tile) */
const ToolSvg = ({ children }) => (
  <svg width="26" height="26" viewBox="0 0 24 24" {...S} stroke="#fff" strokeWidth="1.9">{children}</svg>
);
export const ToolImage = () => (<ToolSvg><rect x="3" y="3" width="18" height="18" rx="3" fill="#fff" stroke="none" /><path d="M5 18l5-6 3.5 4 2.5-3 3 5" stroke="#2863a3" /><circle cx="9" cy="8.5" r="1.6" fill="#2863a3" stroke="none" /></ToolSvg>);
export const ToolVideo = () => (<ToolSvg><rect x="2.5" y="4" width="19" height="16" rx="2" /><path d="M2.5 8h19" /><path d="M10 11.5v5l4.5-2.5z" fill="#fff" stroke="none" /></ToolSvg>);
export const ToolList = () => (<ToolSvg><path d="M9 6h12M9 12h12M9 18h12" /><circle cx="4.5" cy="6" r="1" fill="#fff" /><circle cx="4.5" cy="12" r="1" fill="#fff" /><circle cx="4.5" cy="18" r="1" fill="#fff" /></ToolSvg>);
export const ToolResize = () => (<ToolSvg><rect x="3" y="3" width="18" height="18" rx="2.5" /><path d="M3 12h9v9H5.5A2.5 2.5 0 0 1 3 18.5V12z" fill="#fff" stroke="none" /></ToolSvg>);

/* social */
export const LinkedIn = () => (
  <svg width="38" height="38" viewBox="0 0 24 24" fill="#fff"><path d="M4 2h16a2 2 0 0 1 2 2v16a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2zm1.6 7.2V19h3V9.2h-3zm1.5-4.6a1.8 1.8 0 1 0 0 3.6 1.8 1.8 0 0 0 0-3.6zM10.8 9.2V19h3v-5.2c0-1.5.8-2.2 1.9-2.2s1.6.7 1.6 2.1V19h3v-5.7c0-2.7-1.4-4.3-3.6-4.3-1.3 0-2.3.6-2.9 1.5V9.2h-3z" /></svg>
);
export const Facebook = () => (
  <svg width="38" height="38" viewBox="0 0 24 24" fill="#fff"><path d="M4 2h16a2 2 0 0 1 2 2v16a2 2 0 0 1-2 2h-4.3v-7.6h2.6l.4-3h-3V9.5c0-.9.3-1.5 1.5-1.5h1.6V5.3c-.3 0-1.2-.1-2.3-.1-2.3 0-3.8 1.4-3.8 3.9v2.3H9v3h2.7V22H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2z" /></svg>
);

/* format chip icons */
export const FmtJpg = () => (<svg width="30" height="30" viewBox="0 0 30 30"><path d="M6 2h13l7 7v17a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2z" fill="#4aa3f8" /><path d="M19 2l7 7h-5a2 2 0 0 1-2-2V2z" fill="#a9d3fb" /><path d="M7 24l5-6 3 3.5 3-4 4 6.5z" fill="#1d5fb8" /><circle cx="11" cy="13" r="2" fill="#fff" /></svg>);
export const FmtPng = () => (<svg width="30" height="30" viewBox="0 0 30 30"><path d="M6 2h13l7 7v17a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2z" fill="#3ecb6a" /><path d="M19 2l7 7h-5a2 2 0 0 1-2-2V2z" fill="#a6ebbd" /><text x="15" y="24" fontSize="7" fontWeight="700" textAnchor="middle" fill="#0b6b2c" fontFamily="Inter, sans-serif">PNG</text></svg>);
export const FmtWebp = () => (<svg width="30" height="30" viewBox="0 0 30 30"><rect x="3" y="3" width="24" height="24" rx="3" fill="#e3ebfa" /><rect x="3" y="3" width="24" height="6" rx="3" fill="#1e86ee" /><rect x="3" y="7" width="24" height="2" fill="#1e86ee" /></svg>);
export const FmtAvif = () => (<svg width="30" height="30" viewBox="0 0 30 30"><path d="M6 2h13l7 7v17a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2z" fill="#f2475f" /><path d="M19 2l7 7h-5a2 2 0 0 1-2-2V2z" fill="#f9a3af" /><rect x="9" y="15" width="12" height="2.4" rx="1.2" fill="#fff" /><rect x="9" y="20" width="12" height="2.4" rx="1.2" fill="#fff" /></svg>);
export const FmtGif = () => (<svg width="30" height="30" viewBox="0 0 30 30"><rect x="3" y="3" width="24" height="24" rx="7" fill="#f35be0" /><text x="15" y="19" fontSize="8" fontWeight="700" textAnchor="middle" fill="#fff" fontFamily="Inter, sans-serif">GIF</text></svg>);

export const GearIcon = ({ size = 28 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" {...S} strokeWidth="1.8">
    <circle cx="12" cy="12" r="3" />
    <path d="M19.4 15a1.7 1.7 0 0 0 .3 1.8l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.7 1.7 0 0 0-1.8-.3 1.7 1.7 0 0 0-1 1.5V21a2 2 0 1 1-4 0v-.1a1.7 1.7 0 0 0-1.1-1.5 1.7 1.7 0 0 0-1.8.3l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1a1.7 1.7 0 0 0 .3-1.8 1.7 1.7 0 0 0-1.5-1H3a2 2 0 1 1 0-4h.1a1.7 1.7 0 0 0 1.5-1.1 1.7 1.7 0 0 0-.3-1.8l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1a1.7 1.7 0 0 0 1.8.3H9a1.7 1.7 0 0 0 1-1.5V3a2 2 0 1 1 4 0v.1a1.7 1.7 0 0 0 1 1.5 1.7 1.7 0 0 0 1.8-.3l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.7 1.7 0 0 0-.3 1.8V9a1.7 1.7 0 0 0 1.5 1H21a2 2 0 1 1 0 4h-.1a1.7 1.7 0 0 0-1.5 1z" />
  </svg>
);

export const RocketIcon = ({ size = 70 }) => (
  <svg width={size} height={size} viewBox="0 0 64 64" fill="none" aria-hidden="true">
    <g transform="rotate(45 32 32)">
      <path d="M32 3 C43 12 47 27 41 42 L23 42 C17 27 21 12 32 3 Z" fill="#15529a" />
      <circle cx="32" cy="22" r="5.5" fill="#8eaedb" />
      <path d="M23 33 L11 47 L24 45 Z" fill="#15529a" />
      <path d="M41 33 L53 47 L40 45 Z" fill="#15529a" />
      <path d="M27 44 L32 60 L37 44 Z" fill="#15529a" />
    </g>
  </svg>
);

export const MenuIcon = ({ size = 28 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" {...S} strokeWidth="2.2"><path d="M4 7h16M4 12h16M4 17h16" /></svg>
);
