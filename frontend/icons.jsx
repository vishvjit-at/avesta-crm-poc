// icons.jsx — inline stroke icons (Lucide-style). Exposed on window.
const Icon = ({ d, size = 18, sw = 1.7, fill = "none", children, ...rest }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill={fill}
       stroke="currentColor" strokeWidth={sw} strokeLinecap="round"
       strokeLinejoin="round" {...rest}>
    {d ? <path d={d} /> : children}
  </svg>
);

const IconSearch  = (p) => <Icon {...p}><circle cx="11" cy="11" r="7.5" /><path d="M20 20l-3.6-3.6" /></Icon>;
const IconBell    = (p) => <Icon {...p}><path d="M18 8.5a6 6 0 1 0-12 0c0 6-2 7-2 7h16s-2-1-2-7" /><path d="M13.7 19a2 2 0 0 1-3.4 0" /></Icon>;
const IconPlus    = (p) => <Icon {...p}><path d="M12 5v14M5 12h14" /></Icon>;
const IconMail    = (p) => <Icon {...p}><rect x="3" y="5" width="18" height="14" rx="2.5" /><path d="M3.5 6.5 12 12.5l8.5-6" /></Icon>;
const IconPhone   = (p) => <Icon {...p}><path d="M5 4h3.2l1.4 4-2 1.4a12 12 0 0 0 5.6 5.6l1.4-2 4 1.4V20a1.6 1.6 0 0 1-1.7 1.6A15.5 15.5 0 0 1 3.4 6.7 1.6 1.6 0 0 1 5 4z" /></Icon>;
const IconEdit    = (p) => <Icon {...p}><path d="M4 20h4l10-10a2.1 2.1 0 0 0-3-3L5 17z" /><path d="M14.5 6.5l3 3" /></Icon>;
const IconSend    = (p) => <Icon {...p}><path d="M21 4 3 11l7 2.5L13 21l3-9z" /><path d="M10 13.5 21 4" /></Icon>;
const IconMore    = (p) => <Icon {...p}><circle cx="6" cy="12" r="1.3" fill="currentColor" stroke="none" /><circle cx="12" cy="12" r="1.3" fill="currentColor" stroke="none" /><circle cx="18" cy="12" r="1.3" fill="currentColor" stroke="none" /></Icon>;
const IconChat    = (p) => <Icon {...p}><path d="M4 5h16a1 1 0 0 1 1 1v9a1 1 0 0 1-1 1H9l-4 3.5V16H4a1 1 0 0 1-1-1V6a1 1 0 0 1 1-1z" /></Icon>;
const IconArrowL  = (p) => <Icon {...p}><path d="M20 12H4M10 6l-6 6 6 6" /></Icon>;
const IconArrowR  = (p) => <Icon {...p}><path d="M4 12h16M14 6l6 6-6 6" /></Icon>;
const IconApps    = (p) => <Icon {...p}><circle cx="5" cy="5" r="1.6" fill="currentColor" stroke="none"/><circle cx="12" cy="5" r="1.6" fill="currentColor" stroke="none"/><circle cx="19" cy="5" r="1.6" fill="currentColor" stroke="none"/><circle cx="5" cy="12" r="1.6" fill="currentColor" stroke="none"/><circle cx="12" cy="12" r="1.6" fill="currentColor" stroke="none"/><circle cx="19" cy="12" r="1.6" fill="currentColor" stroke="none"/><circle cx="5" cy="19" r="1.6" fill="currentColor" stroke="none"/><circle cx="12" cy="19" r="1.6" fill="currentColor" stroke="none"/><circle cx="19" cy="19" r="1.6" fill="currentColor" stroke="none"/></Icon>;
const IconFilterList = (p) => <Icon {...p}><path d="M4 6h16M7 12h10M10 18h4" /></Icon>;
const IconChevDown= (p) => <Icon {...p}><path d="M5 9l7 7 7-7" /></Icon>;
const IconChevL   = (p) => <Icon {...p}><path d="M15 5l-7 7 7 7" /></Icon>;
const IconChevR   = (p) => <Icon {...p}><path d="M9 5l7 7-7 7" /></Icon>;
const IconX       = (p) => <Icon {...p}><path d="M6 6l12 12M18 6 6 18" /></Icon>;
const IconFilter  = (p) => <Icon {...p}><path d="M3 5h18l-7 8v5l-4 2v-7z" /></Icon>;
const IconMapPin  = (p) => <Icon {...p}><path d="M12 21s7-5.6 7-11a7 7 0 1 0-14 0c0 5.4 7 11 7 11z" /><circle cx="12" cy="10" r="2.5" /></Icon>;
const IconCheck   = (p) => <Icon {...p}><path d="M5 12.5l4.5 4.5L19 7" /></Icon>;
const IconUsers   = (p) => <Icon {...p}><circle cx="9" cy="8" r="3.2" /><path d="M3.5 19a5.5 5.5 0 0 1 11 0" /><path d="M16 5.2a3.2 3.2 0 0 1 0 6" /><path d="M17 13.5a5.5 5.5 0 0 1 3.5 5.1" /></Icon>;
const IconGrid    = (p) => <Icon {...p}><rect x="3.5" y="3.5" width="7" height="7" rx="1.5" /><rect x="13.5" y="3.5" width="7" height="7" rx="1.5" /><rect x="3.5" y="13.5" width="7" height="7" rx="1.5" /><rect x="13.5" y="13.5" width="7" height="7" rx="1.5" /></Icon>;
const IconDeals   = (p) => <Icon {...p}><path d="M3 7.5 12 3l9 4.5-9 4.5z" /><path d="M3 7.5v9L12 21l9-4.5v-9" /><path d="M12 12v9" /></Icon>;
const IconReport  = (p) => <Icon {...p}><path d="M5 21V5a2 2 0 0 1 2-2h7l5 5v13z" /><path d="M14 3v5h5" /><path d="M9 13h6M9 17h6M9 9h2" /></Icon>;
const IconSettings= (p) => <Icon {...p}><circle cx="12" cy="12" r="3" /><path d="M19.4 13.5a1.7 1.7 0 0 0 .3 1.9l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.7 1.7 0 0 0-2.9 1.2V21a2 2 0 0 1-4 0v-.2a1.7 1.7 0 0 0-2.9-1.2l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1a1.7 1.7 0 0 0-1.2-2.9H3a2 2 0 0 1 0-4h.2a1.7 1.7 0 0 0 1.2-2.9l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1a1.7 1.7 0 0 0 1.9.3 1.7 1.7 0 0 0 1-1.5V3a2 2 0 0 1 4 0v.2a1.7 1.7 0 0 0 2.9 1.2l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.7 1.7 0 0 0-.3 1.9 1.7 1.7 0 0 0 1.5 1H21a2 2 0 0 1 0 4h-.2a1.7 1.7 0 0 0-1.4 1z" /></Icon>;
const IconInbox   = (p) => <Icon {...p}><path d="M3 12h5l1.5 3h5L21 12" /><path d="M5 5h14l2 7v5a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-5z" /></Icon>;
const IconCal     = (p) => <Icon {...p}><rect x="3.5" y="5" width="17" height="16" rx="2.5" /><path d="M3.5 9.5h17M8 3v4M16 3v4" /></Icon>;
const IconBuilding= (p) => <Icon {...p}><rect x="5" y="3" width="14" height="18" rx="1.5" /><path d="M9 7h2M13 7h2M9 11h2M13 11h2M9 15h2M13 15h2" /><path d="M9 21v-3h6v3" /></Icon>;
const IconSliders = (p) => <Icon {...p}><path d="M4 8h10M18 8h2M4 16h2M10 16h10" /><circle cx="16" cy="8" r="2" /><circle cx="8" cy="16" r="2" /></Icon>;
const IconUserSm  = (p) => <Icon {...p}><circle cx="12" cy="8" r="3.4" /><path d="M5 20a7 7 0 0 1 14 0" /></Icon>;
const IconInboxEmpty = (p) => <Icon {...p}><circle cx="11" cy="11" r="7" /><path d="M20 20l-3.5-3.5" /><path d="M8 11h6" /></Icon>;
const IconColumns   = (p) => <Icon {...p}><rect x="3" y="3" width="5" height="18" rx="1.5" /><rect x="9.5" y="3" width="5" height="18" rx="1.5" /><rect x="16" y="3" width="5" height="18" rx="1.5" /></Icon>;
const IconMenu      = (p) => <Icon {...p}><path d="M4 6h16M4 12h16M4 18h16" /></Icon>;
const IconPanelLeft = (p) => <Icon {...p}><rect x="3" y="3" width="18" height="18" rx="2.5" /><path d="M9 3v18" /></Icon>;

Object.assign(window, {
  IconSearch, IconBell, IconPlus, IconMail, IconPhone, IconEdit, IconSend, IconMore,
  IconChevDown, IconChevL, IconChevR, IconX, IconFilter, IconMapPin, IconCheck, IconUsers,
  IconGrid, IconDeals, IconReport, IconSettings, IconInbox, IconCal, IconBuilding,
  IconSliders, IconUserSm, IconInboxEmpty, IconChat, IconArrowL, IconArrowR, IconApps, IconFilterList,
  IconColumns, IconMenu, IconPanelLeft,
});
